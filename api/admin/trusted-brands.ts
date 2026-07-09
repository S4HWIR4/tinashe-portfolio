import { methodRouter } from "../../src/lib/api.js";
import { listTable, createRecord } from "../../src/lib/admin-routes.js";

export default methodRouter({
  GET: listTable,
  POST: createRecord,
});
