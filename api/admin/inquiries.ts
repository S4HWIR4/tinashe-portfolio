import { methodRouter } from "../../src/lib/api.ts";
import { listInquiries } from "../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: listInquiries,
});
