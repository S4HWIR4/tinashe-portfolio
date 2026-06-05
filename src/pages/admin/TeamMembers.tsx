import { CrudPage } from "@/components/admin/CrudPage";

const AdminTeamMembers = () => (
  <CrudPage
    config={{
      table: "team_members",
      title: "Team Members",
      description: "People at Mudenga, shown on About / Company sections.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "name", label: "Name" },
        { name: "role", label: "Role" },
      ],
      fields: [
        { name: "name", label: "Name" },
        { name: "role", label: "Role" },
        { name: "bio", label: "Bio", type: "textarea" },
        { name: "avatar_url", label: "Avatar", type: "image", folder: "avatars" },
        { name: "linkedin_url", label: "LinkedIn URL", type: "url" },
        { name: "github_url", label: "GitHub URL", type: "url" },
      ],
    }}
  />
);
export default AdminTeamMembers;
