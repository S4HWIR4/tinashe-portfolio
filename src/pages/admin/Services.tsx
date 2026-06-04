import { CrudPage } from "@/components/admin/CrudPage";

const AdminServices = () => (
  <CrudPage
    config={{
      table: "service_areas",
      title: "Service Areas",
      description: "Capability areas shown on the Services page.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "name", label: "Name" },
        { name: "description", label: "Description" },
      ],
      fields: [
        { name: "name", label: "Name" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "outcomes", label: "Outcomes (one per line)", type: "array" },
      ],
    }}
  />
);
export default AdminServices;
