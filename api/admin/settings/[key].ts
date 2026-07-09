import { methodRouter } from "@/lib/api";
import { getSetting, updateSetting } from "@/lib/admin-routes";

export default methodRouter({
  GET: getSetting,
  PUT: updateSetting,
});
