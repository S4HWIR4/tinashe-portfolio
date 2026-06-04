import { Navigate } from "react-router-dom";

// Inline editing happens in the Projects list via the drawer.
// This page just redirects back.
const AdminProjectEdit = () => <Navigate to="/admin/projects" replace />;
export default AdminProjectEdit;
