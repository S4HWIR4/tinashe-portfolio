import { methodRouter } from "@/lib/api";
import { createProjectBySlugHandler } from "@/lib/public-routes";

export default methodRouter({
  GET: createProjectBySlugHandler(),
});
