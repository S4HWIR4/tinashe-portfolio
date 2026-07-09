import { methodRouter } from "../../../src/lib/api.js";
import { getSetting, updateSetting } from "../../../src/lib/admin-routes.js";

export default methodRouter({
  GET: getSetting,
  PUT: updateSetting,
});
