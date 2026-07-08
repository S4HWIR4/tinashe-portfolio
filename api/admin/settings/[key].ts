import { methodRouter } from "../../../src/lib/api.ts";
import { getSetting, updateSetting } from "../../../src/lib/admin-routes.ts";

export default methodRouter({
  GET: getSetting,
  PUT: updateSetting,
});
