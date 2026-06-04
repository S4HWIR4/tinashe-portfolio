import { CrudPage } from "@/components/admin/CrudPage";

const AdminExperiences = () => (
  <CrudPage
    config={{
      table: "experiences",
      title: "Experience",
      description: "Work history shown in the About section.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "role", label: "Role" },
        { name: "company", label: "Company" },
        { name: "period", label: "Period" },
      ],
      fields: [
        { name: "role", label: "Role" },
        { name: "company", label: "Company" },
        { name: "period", label: "Period", placeholder: "2023 — Present" },
        { name: "description", label: "Description", type: "textarea" },
      ],
    }}
  />
);
export default AdminExperiences;