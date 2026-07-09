import { methodRouter } from "../../../src/lib/api.js";
import { updateInquiryStatus, deleteInquiry } from "../../../src/lib/admin-routes.js";

export default methodRouter({
  PATCH: updateInquiryStatus,
  DELETE: deleteInquiry,
});
