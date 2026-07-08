import { methodRouter } from "../src/lib/api.ts";
import { createListHandler } from "../src/lib/public-routes.ts";

export default methodRouter({
  GET: createListHandler("trusted_brands"),
});
