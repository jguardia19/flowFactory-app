import { describe, it, expect } from "vitest";
import {
  createAdminChildren,
  createOperacionesChildren,
} from "src/router/roleRouteFactory";

describe("roleRouteFactory", () => {
  it("Admin incluye home Admin y extras de finanzas", () => {
    const children = createAdminChildren();
    const names = children.map((c) => c.name);

    expect(names).toContain("Admin");
    expect(names).toContain("admin-productos");
    expect(names).toContain("admin-ingresos");
    expect(names).toContain("admin-registro-merma");
    expect(children.every((c) => c.meta?.auth === true)).toBe(true);
  });

  it("Operaciones no incluye rutas solo-Admin", () => {
    const children = createOperacionesChildren();
    const names = children.map((c) => c.name);

    expect(names).toContain("Operaciones");
    expect(names).toContain("operaciones-productos");
    expect(names).not.toContain("admin-ingresos");
    expect(names).not.toContain("operaciones-ingresos");
  });

  it("Admin y Operaciones comparten la misma cantidad de rutas base + extras Admin", () => {
    const admin = createAdminChildren();
    const operaciones = createOperacionesChildren();
    // 28 shared + 6 admin extra = 34; operaciones = 28
    expect(operaciones.length).toBe(28);
    expect(admin.length).toBe(34);
  });
});
