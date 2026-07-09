import { methodRouter } from "@/lib/api";
import { listAdmins, grantAdmin } from "@/lib/admin-routes";

export default methodRouter({
  GET: listAdmins,
  POST: grantAdmin,
});
