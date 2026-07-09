import { methodRouter } from "../../src/lib/api.js";
import { createProjectBySlugHandler } from "../../src/lib/public-routes.js";

export default methodRouter({
  GET: createProjectBySlugHandler(),
});
