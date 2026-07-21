module.exports = {
  root: true,

  parserOptions: {
    ecmaVersion: 2021,
  },

  env: {
    node: true,
    browser: true,
  },

  extends: [
    "eslint:recommended",
    "plugin:vue/vue3-essential",
    "prettier",
  ],

  plugins: ["vue"],

  globals: {
    ga: "readonly",
    cordova: "readonly",
    __statics: "readonly",
    __QUASAR_SSR__: "readonly",
    __QUASAR_SSR_SERVER__: "readonly",
    __QUASAR_SSR_CLIENT__: "readonly",
    __QUASAR_SSR_PWA__: "readonly",
    process: "readonly",
    Capacitor: "readonly",
    chrome: "readonly",
  },

  rules: {
    "prefer-promise-reject-errors": "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "error" : "off",
    // Desactivado en el monolito legacy: ~120 avisos de imports/vars muertos
    // no aportan seguridad y saturan vite-plugin-checker. Reactivar por carpeta
    // cuando se limpien módulos (utils/, services/, stores/).
    "no-unused-vars": "off",
    "no-undef": "error",
    "vue/multi-word-component-names": "off",
    "vue/no-v-html": "off",
  },

  overrides: [
    {
      files: ["src-pwa/**/*.js"],
      globals: {
        serviceWorkerOption: "readonly",
        workbox: "readonly",
      },
    },
    {
      files: ["**/*.{spec,test}.{js,ts}", "src/test/**/*.js"],
      globals: {
        describe: "readonly",
        it: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
        vi: "readonly",
      },
    },
  ],
};
