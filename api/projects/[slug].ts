import { methodRouter } from "../../src/lib/api.ts";
import { createProjectBySlugHandler } from "../../src/lib/public-routes.ts";

export default methodRouter({
  GET: createProjectBySlugHandler(),
});
