import { methodRouter } from "@/lib/api";
import { createListHandler } from "@/lib/public-routes";

export default methodRouter({
  GET: createListHandler("about_highlights"),
});
