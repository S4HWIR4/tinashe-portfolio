import { CrudPage } from "@/components/admin/CrudPage";

const AdminTestimonials = () => (
  <CrudPage
    config={{
      table: "testimonials",
      title: "Voices",
      description: "Customer testimonials. Mark one as featured to show it on the homepage.",
      hasVisible: true,
      hasFeatured: true,
      hasSortOrder: true,
      listColumns: [
        { name: "author", label: "Author" },
        { name: "role", label: "Role" },
        { name: "company", label: "Company" },
        { name: "featured", label: "Featured" },
      ],
      fields: [
        { name: "quote", label: "Quote", type: "textarea" },
        { name: "author", label: "Author" },
        { name: "role", label: "Role" },
        { name: "company", label: "Company" },
        { name: "avatar_url", label: "Avatar", type: "image", folder: "avatars" },
      ],
    }}
  />
);
export default AdminTestimonials;
