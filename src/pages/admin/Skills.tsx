import { CrudPage } from "@/components/admin/CrudPage";

const AdminSkills = () => (
  <CrudPage
    config={{
      table: "skills",
      title: "Skills",
      description: "Skill bars shown in the About section.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "name", label: "Skill" },
        { name: "percent", label: "Level" },
      ],
      fields: [
        { name: "name", label: "Name" },
        { name: "percent", label: "Level (0–100)", type: "number" },
        { name: "icon_url", label: "Icon", type: "image", folder: "icons" },
      ],
    }}
  />
);
export default AdminSkills;