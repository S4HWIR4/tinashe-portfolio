import { methodRouter } from "../../../src/lib/api.js";
import { getRecord, updateRecord, deleteRecord } from "../../../src/lib/admin-routes.js";

export default methodRouter({
  GET: getRecord,
  PUT: updateRecord,
  DELETE: deleteRecord,
});
