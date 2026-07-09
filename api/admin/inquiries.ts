import { methodRouter } from "@/lib/api";
import { listInquiries } from "@/lib/admin-routes";

export default methodRouter({
  GET: listInquiries,
});
