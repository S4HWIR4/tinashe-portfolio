import { methodRouter } from "../../../src/lib/api.ts";
import { updateInquiryStatus, deleteInquiry } from "../../../src/lib/admin-routes.ts";

export default methodRouter({
  PATCH: updateInquiryStatus,
  DELETE: deleteInquiry,
});
