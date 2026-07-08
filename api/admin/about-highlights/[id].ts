import { methodRouter } from "../../../src/lib/api.ts";
import { getRecord, updateRecord, deleteRecord } from "../../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: getRecord,
  PUT: updateRecord,
  DELETE: deleteRecord,
});
