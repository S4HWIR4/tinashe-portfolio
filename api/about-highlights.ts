import { methodRouter } from "../src/lib/api.js";
import { createListHandler } from "../src/lib/public-routes.js";

export default methodRouter({
  GET: createListHandler("about_highlights"),
});
