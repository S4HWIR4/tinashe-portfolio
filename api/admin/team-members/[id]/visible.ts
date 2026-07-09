import { methodRouter } from "@/lib/api";
import { toggleVisible } from "@/lib/admin-routes";

export default methodRouter({
  PATCH: toggleVisible,
});
