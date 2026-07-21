import { boot } from "quasar/wrappers";
import vFocus from "src/directives/v-focus";

export default boot(({ app }) => {
  app.directive("focus", vFocus);
});
