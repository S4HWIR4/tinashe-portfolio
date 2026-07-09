import { methodRouter } from "@/lib/api";
import { getRecord, updateRecord, deleteRecord } from "@/lib/admin-routes";

export default methodRouter({
  GET: getRecord,
  PUT: updateRecord,
  DELETE: deleteRecord,
});
