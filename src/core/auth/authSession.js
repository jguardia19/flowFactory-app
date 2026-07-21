/**
 * Fuente única de sesión de autenticación.
 * Usa sessionStorage (se limpia al cerrar la pestaña).
 * Limpia también claves legacy en localStorage al escribir/borrar.
 */

const KEYS = {
  autenticado: "autenticado",
  token: "token",
  rol: "rol",
  id_type: "id_type",
  id_user: "id_user",
  user: "user",
  nameUser: "nameUser",
  lastName: "lastName",
};

/** Prefijos de ruta permitidos por rol (coinciden con routes.js). */
export const ROLE_ALLOWED_PREFIXES = {
  Admin: ["/Admin", "/configuraciones"],
  Operaciones: ["/Operaciones"],
  Vendedora: ["/Vendedora"],
  Almacen: ["/Almacen"],
  Produccion: ["/Produccion"],
  AlmacenDespacho: ["/AlmacenDespacho"],
  Despacho: ["/Despacho"],
};

const LEGACY_KEYS = [
  "autenticado",
  "token",
  "rol",
  "auth_token",
  "id_type",
  "id_user",
  "user",
  "nameUser",
  "lastName",
];

function read(key) {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(key) ?? localStorage.getItem(key);
}

export function getToken() {
  return read(KEYS.token) || read("auth_token");
}

export function getRol() {
  return read(KEYS.rol);
}

export function isAuthenticated() {
  const flag = read(KEYS.autenticado);
  const token = getToken();
  return Boolean(token && (flag === "true" || flag === true || flag === "1"));
}

export function getAuthUser() {
  return {
    token: getToken() || "",
    rol: getRol() || "",
    id_type: read(KEYS.id_type) || "",
    id_user: read(KEYS.id_user) || "",
    user: read(KEYS.user) || "",
    nameUser: read(KEYS.nameUser) || "",
    lastName: read(KEYS.lastName) || "",
  };
}

export function setAuthSession({
  token,
  rol,
  id_type,
  id_user,
  user,
  nameUser,
  lastName,
}) {
  if (typeof window === "undefined") return;

  sessionStorage.setItem(KEYS.autenticado, "true");
  sessionStorage.setItem(KEYS.token, token || "");
  sessionStorage.setItem(KEYS.rol, rol || "");
  sessionStorage.setItem(KEYS.id_type, String(id_type ?? ""));
  sessionStorage.setItem(KEYS.id_user, String(id_user ?? ""));
  sessionStorage.setItem(KEYS.user, user || "");
  sessionStorage.setItem(KEYS.nameUser, nameUser || "");
  sessionStorage.setItem(KEYS.lastName, lastName || "");

  LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;

  Object.values(KEYS).forEach((key) => {
    sessionStorage.removeItem(key);
    localStorage.removeItem(key);
  });
  localStorage.removeItem("auth_token");
}

export function canAccessPath(rol, path) {
  if (!rol || !path) return false;
  const prefixes = ROLE_ALLOWED_PREFIXES[rol];
  if (!prefixes) return false;
  return prefixes.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  );
}

export function getHomeRouteForRol(rol) {
  if (rol === "AlmacenDespacho") {
    return { name: "despacho" };
  }
  if (rol && ROLE_ALLOWED_PREFIXES[rol]) {
    return { name: rol };
  }
  return { name: "login" };
}

/**
 * Decide la siguiente navegación del guard (puro, testeable).
 * @returns {{ name?: string, query?: object } | null} null = permitir next()
 */
export function resolveAuthNavigation({
  toPath,
  toName,
  autenticado,
  rol,
  needsAuth,
}) {
  const isLoginRoute = toName === "login" || toPath === "/";
  const rolValido = Boolean(rol && ROLE_ALLOWED_PREFIXES[rol]);

  if (autenticado && !rolValido) {
    return isLoginRoute ? null : { name: "login" };
  }

  if (isLoginRoute && autenticado && rolValido) {
    return getHomeRouteForRol(rol);
  }

  if (needsAuth && !autenticado) {
    return { name: "login", query: { from: toPath } };
  }

  if (needsAuth && autenticado && !canAccessPath(rol, toPath)) {
    return getHomeRouteForRol(rol);
  }

  return null;
}
