import { CrudPage } from "@/components/admin/CrudPage";

const AdminHighlights = () => (
  <CrudPage
    config={{
      table: "about_highlights",
      title: "About Highlights",
      description: "Short bullets shown next to your bio in the About section.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [{ name: "label", label: "Label" }],
      fields: [{ name: "label", label: "Label" }],
    }}
  />
);
export default AdminHighlights;