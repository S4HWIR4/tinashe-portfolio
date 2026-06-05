import { CrudPage } from "@/components/admin/CrudPage";

const AdminBrands = () => (
  <CrudPage
    config={{
      table: "trusted_brands",
      title: "Trusted Brands",
      description: "Companies shown in the marquee on the homepage.",
      hasVisible: true,
      hasSortOrder: true,
      listColumns: [
        { name: "name", label: "Name" },
        { name: "website_url", label: "Website" },
      ],
      fields: [
        { name: "name", label: "Name" },
        { name: "logo_url", label: "Logo", type: "image", folder: "brands" },
        { name: "website_url", label: "Website URL (optional)", type: "url" },
      ],
    }}
  />
);
export default AdminBrands;
