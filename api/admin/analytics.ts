import { methodRouter } from "../../src/lib/api.js";
import { getAnalytics } from "../../src/lib/admin-routes.js";

export default methodRouter({
  GET: getAnalytics,
});
