import { methodRouter } from "../../../src/lib/api.js";
import { revokeAdmin } from "../../../src/lib/admin-routes.js";

export default methodRouter({
  DELETE: revokeAdmin,
});
