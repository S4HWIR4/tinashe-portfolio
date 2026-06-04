import { CrudPage } from "@/components/admin/CrudPage";

const AdminEducation = () => (
  <CrudPage
    config={{
      table: "education",
      title: "Education",
      description: "Academic background shown in the About section.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "qualification", label: "Qualification" },
        { name: "institution", label: "Institution" },
        { name: "period", label: "Period" },
      ],
      fields: [
        { name: "qualification", label: "Qualification" },
        { name: "institution", label: "Institution" },
        { name: "period", label: "Period" },
        { name: "description", label: "Description", type: "textarea" },
      ],
    }}
  />
);
export default AdminEducation;