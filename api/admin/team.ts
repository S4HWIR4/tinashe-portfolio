import { methodRouter } from "../../src/lib/api.js";
import { listAdmins, grantAdmin } from "../../src/lib/admin-routes.js";

export default methodRouter({
  GET: listAdmins,
  POST: grantAdmin,
});
