import { methodRouter } from "../../src/lib/api.ts";
import { getAnalytics } from "../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: getAnalytics,
});
