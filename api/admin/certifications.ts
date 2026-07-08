import { methodRouter } from "../../src/lib/api.ts";
import { listTable, createRecord } from "../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: listTable,
  POST: createRecord,
});
