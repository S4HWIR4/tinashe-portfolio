import { methodRouter } from "@/lib/api";
import { updateInquiryStatus, deleteInquiry } from "@/lib/admin-routes";

export default methodRouter({
  PATCH: updateInquiryStatus,
  DELETE: deleteInquiry,
});
