import { methodRouter } from "../../../../src/lib/api.ts";
import { toggleVisible } from "../../../../src/lib/admin-routes.ts";

export default methodRouter({
  PATCH: toggleVisible,
});
