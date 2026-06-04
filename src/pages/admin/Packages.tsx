import { CrudPage } from "@/components/admin/CrudPage";

const AdminPackages = () => (
  <CrudPage
    config={{
      table: "packages",
      title: "Pricing Packages",
      description: "Manage Sprint, Build, Scale, Audit and any custom packages.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "name", label: "Name" },
        { name: "price", label: "Price" },
        { name: "cadence", label: "Cadence" },
        { name: "duration", label: "Duration" },
      ],
      fields: [
        { name: "slug", label: "Slug", placeholder: "sprint" },
        { name: "name", label: "Name" },
        { name: "tagline", label: "Tagline" },
        { name: "price", label: "Price", placeholder: "$24k or from $85k" },
        { name: "cadence", label: "Cadence", placeholder: "fixed fee / per month" },
        { name: "duration", label: "Duration", placeholder: "2-3 weeks" },
        { name: "best_for", label: "Best for", type: "textarea" },
        { name: "features", label: "Features (one per line)", type: "array" },
        { name: "highlight", label: "Highlight as 'Most chosen'", type: "boolean" },
      ],
    }}
  />
);
export default AdminPackages;
