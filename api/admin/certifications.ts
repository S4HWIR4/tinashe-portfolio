import { methodRouter } from "@/lib/api";
import { listTable, createRecord } from "@/lib/admin-routes";

export default methodRouter({
  GET: listTable,
  POST: createRecord,
});
