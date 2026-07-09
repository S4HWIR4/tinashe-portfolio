import { methodRouter } from "../../src/lib/api.js";
import { listInquiries } from "../../src/lib/admin-routes.js";

export default methodRouter({
  GET: listInquiries,
});
