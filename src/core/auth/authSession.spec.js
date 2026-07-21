import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  canAccessPath,
  getHomeRouteForRol,
  resolveAuthNavigation,
  ROLE_ALLOWED_PREFIXES,
  setAuthSession,
  clearAuthSession,
  isAuthenticated,
  getToken,
  getRol,
} from "src/core/auth/authSession";

describe("authSession", () => {
  beforeEach(() => {
    clearAuthSession();
  });

  afterEach(() => {
    clearAuthSession();
  });

  it("setAuthSession guarda token y rol legibles", () => {
    setAuthSession({
      token: "abc123",
      rol: "Admin",
      id_type: 1,
      id_user: 9,
      user: "a@b.com",
      nameUser: "Ana",
      lastName: "Pérez",
    });

    expect(isAuthenticated()).toBe(true);
    expect(getToken()).toBe("abc123");
    expect(getRol()).toBe("Admin");
  });

  it("clearAuthSession limpia la sesión", () => {
    setAuthSession({ token: "x", rol: "Admin" });
    clearAuthSession();
    expect(isAuthenticated()).toBe(false);
    expect(getToken()).toBeFalsy();
  });

  it("canAccessPath respeta prefijos por rol", () => {
    expect(canAccessPath("Admin", "/Admin/productos")).toBe(true);
    expect(canAccessPath("Admin", "/configuraciones/usuarios")).toBe(true);
    expect(canAccessPath("Admin", "/Vendedora/ventas")).toBe(false);
    expect(canAccessPath("Vendedora", "/Vendedora/ventas")).toBe(true);
    expect(canAccessPath("Despacho", "/Despacho/1")).toBe(true);
  });

  it("getHomeRouteForRol usa names conocidos", () => {
    expect(getHomeRouteForRol("Admin")).toEqual({ name: "Admin" });
    expect(getHomeRouteForRol("AlmacenDespacho")).toEqual({ name: "despacho" });
    expect(getHomeRouteForRol("Desconocido")).toEqual({ name: "login" });
  });

  it("ROLE_ALLOWED_PREFIXES cubre roles de negocio", () => {
    expect(Object.keys(ROLE_ALLOWED_PREFIXES)).toEqual(
      expect.arrayContaining([
        "Admin",
        "Operaciones",
        "Vendedora",
        "Almacen",
        "Produccion",
        "AlmacenDespacho",
        "Despacho",
      ])
    );
  });
});

describe("resolveAuthNavigation", () => {
  it("redirige a login si la ruta requiere auth y no hay sesión", () => {
    expect(
      resolveAuthNavigation({
        toPath: "/Admin",
        toName: "Admin",
        autenticado: false,
        rol: "",
        needsAuth: true,
      })
    ).toEqual({ name: "login", query: { from: "/Admin" } });
  });

  it("manda al home del rol si está en login autenticado", () => {
    expect(
      resolveAuthNavigation({
        toPath: "/",
        toName: "login",
        autenticado: true,
        rol: "Vendedora",
        needsAuth: false,
      })
    ).toEqual({ name: "Vendedora" });
  });

  it("bloquea acceso a rutas de otro rol", () => {
    expect(
      resolveAuthNavigation({
        toPath: "/Admin/productos",
        toName: "admin-productos",
        autenticado: true,
        rol: "Almacen",
        needsAuth: true,
      })
    ).toEqual({ name: "Almacen" });
  });

  it("permite acceso válido", () => {
    expect(
      resolveAuthNavigation({
        toPath: "/Almacen/pedidos",
        toName: "almacen-pedidos",
        autenticado: true,
        rol: "Almacen",
        needsAuth: true,
      })
    ).toBeNull();
  });
});
