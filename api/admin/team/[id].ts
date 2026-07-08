import { methodRouter } from "../../../src/lib/api.ts";
import { revokeAdmin } from "../../../src/lib/admin-routes.ts";

export default methodRouter({
  DELETE: revokeAdmin,
});
