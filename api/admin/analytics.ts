import { methodRouter } from "@/lib/api";
import { getAnalytics } from "@/lib/admin-routes";

export default methodRouter({
  GET: getAnalytics,
});
