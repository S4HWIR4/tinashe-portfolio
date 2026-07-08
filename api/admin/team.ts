import { methodRouter } from "../../src/lib/api.ts";
import { listAdmins, grantAdmin } from "../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: listAdmins,
  POST: grantAdmin,
});
