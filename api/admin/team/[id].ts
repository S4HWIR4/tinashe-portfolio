import { methodRouter } from "@/lib/api";
import { revokeAdmin } from "@/lib/admin-routes";

export default methodRouter({
  DELETE: revokeAdmin,
});
