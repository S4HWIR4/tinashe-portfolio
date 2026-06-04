import { CrudPage } from "@/components/admin/CrudPage";

const AdminProcess = () => (
  <CrudPage
    config={{
      table: "process_steps",
      title: "Process Steps",
      description: "How a Mudenga engagement runs.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "step_number", label: "#" },
        { name: "title", label: "Title" },
        { name: "week", label: "Week" },
      ],
      fields: [
        { name: "step_number", label: "Step number", placeholder: "01" },
        { name: "title", label: "Title" },
        { name: "week", label: "Week range", placeholder: "Week 0-1" },
        { name: "body", label: "Body", type: "textarea" },
      ],
    }}
  />
);
export default AdminProcess;
