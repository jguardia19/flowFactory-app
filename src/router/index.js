import { route } from "quasar/wrappers";
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from "vue-router";
import routes from "./routes";
import { useLoginStore } from "src/core/auth/login-store";
import {
  isAuthenticated,
  getRol,
  clearAuthSession,
  ROLE_ALLOWED_PREFIXES,
  resolveAuthNavigation,
} from "src/core/auth/authSession";

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === "history"
    ? createWebHistory
    : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to, from, next) => {
    const loginStore = useLoginStore();
    loginStore.hydrateFromSession();

    const autenticado = isAuthenticated();
    const rol = getRol() || loginStore.rol;
    const needsAuth = to.matched.some(
      (record) => record.meta.auth || record.meta.requiresAuth
    );

    // Sesión corrupta (token sin rol conocido)
    if (autenticado && !(rol && ROLE_ALLOWED_PREFIXES[rol])) {
      clearAuthSession();
      loginStore.clearUserState();
    }

    const redirect = resolveAuthNavigation({
      toPath: to.fullPath,
      toName: to.name,
      autenticado: isAuthenticated(),
      rol: getRol() || loginStore.rol,
      needsAuth,
    });

    if (redirect) {
      next(redirect);
      return;
    }

    next();
  });

  return Router;
});
