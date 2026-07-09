import { CrudPage } from "@/components/admin/CrudPage";

const AdminProjects = () => (
  <CrudPage
    config={{
      table: "projects",
      title: "Case Studies",
      description: "Manage published case studies. Use the metrics field as JSON: [{label, value}].",
      hasSortOrder: true,
      listColumns: [
        { name: "client", label: "Client" },
        { name: "industry", label: "Industry" },
        { name: "year", label: "Year" },
        { name: "metric", label: "Headline metric" },
        { name: "project_url", label: "Live URL" },
        { name: "published", label: "Published" },
      ],
      fields: [
        { name: "slug", label: "Slug (URL)", placeholder: "helix-labs" },
        { name: "client", label: "Client" },
        { name: "industry", label: "Industry" },
        { name: "title", label: "Title" },
        { name: "tagline", label: "Tagline" },
        { name: "metric", label: "Headline metric", placeholder: "+62% throughput" },
        { name: "year", label: "Year", placeholder: "2025" },
        { name: "duration", label: "Duration", placeholder: "14 weeks" },
        { name: "team", label: "Team", placeholder: "4 engineers · 1 designer" },
        { name: "services", label: "Services (one per line)", type: "array" },
        { name: "stack", label: "Stack (one per line)", type: "array" },
        { name: "summary", label: "Summary", type: "textarea" },
        { name: "challenge", label: "Challenge", type: "textarea" },
        { name: "approach", label: "Approach steps (one per line)", type: "array" },
        { name: "outcome", label: "Outcome", type: "textarea" },
        { name: "quote_text", label: "Quote text", type: "textarea" },
        { name: "quote_author", label: "Quote author" },
        { name: "quote_role", label: "Quote role" },
        { name: "next_slug", label: "Next case study slug" },
        { name: "cover_image", label: "Cover Image", type: "image", folder: "projects" },
        { name: "project_url", label: "Live project URL (optional)", type: "url", placeholder: "https://example.com" },
        { name: "published", label: "Published", type: "boolean" },
      ],
      defaultValues: { published: true, metrics: [] },
    }}
  />
);
export default AdminProjects;
