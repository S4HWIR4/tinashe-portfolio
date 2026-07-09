import { methodRouter } from "../../../../src/lib/api.js";
import { toggleVisible } from "../../../../src/lib/admin-routes.js";

export default methodRouter({
  PATCH: toggleVisible,
});
