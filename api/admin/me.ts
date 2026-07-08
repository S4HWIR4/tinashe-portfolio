import { methodRouter, getSession, json, ApiError, ensureAdminRole, type ApiRequest, type ApiResponse } from "../../src/lib/api.ts";

async function me(req: ApiRequest, res: ApiResponse) {
  const session = await getSession(req);
  if (!session) throw new ApiError("Unauthorized", 401);

  const admin = await ensureAdminRole(session.user.id);
  json(res, {
    admin,
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      image: session.user.image,
    },
  });
}

export default methodRouter({
  GET: me,
});
