import { CrudPage } from "@/components/admin/CrudPage";

const AdminTestimonials = () => (
  <CrudPage
    config={{
      table: "testimonials",
      title: "References",
      description: "Project references shown on the homepage. Use verified client/project context instead of invented personal quotes.",
      hasVisible: true,
      hasFeatured: true,
      hasSortOrder: true,
      listColumns: [
        { name: "author", label: "Reference" },
        { name: "role", label: "Context" },
        { name: "company", label: "Region / sector" },
        { name: "featured", label: "Featured" },
      ],
      fields: [
        { name: "quote", label: "Reference note", type: "textarea" },
        { name: "author", label: "Reference / client" },
        { name: "role", label: "Context" },
        { name: "company", label: "Region / sector" },
        { name: "avatar_url", label: "Avatar", type: "image", folder: "avatars" },
      ],
    }}
  />
);
export default AdminTestimonials;
