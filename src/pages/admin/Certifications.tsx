import { CrudPage } from "@/components/admin/CrudPage";

const AdminCertifications = () => (
  <CrudPage
    config={{
      table: "certifications",
      title: "Certifications",
      description: "Certifications shown in the About section.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "title", label: "Title" },
        { name: "issuer", label: "Issuer" },
        { name: "year_range", label: "Year(s)" },
        { name: "status", label: "Status" },
      ],
      fields: [
        { name: "title", label: "Title" },
        { name: "issuer", label: "Issuer" },
        { name: "year_range", label: "Year(s)", placeholder: "2024" },
        { name: "status", label: "Status", placeholder: "Completed / In progress" },
      ],
    }}
  />
);
export default AdminCertifications;