
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ResourceForm from "./pages/ResourceForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/resources/:id" element={<ResourceDetails />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/resource/add" element={<ResourceForm />} />
      <Route path="/admin/resource/edit/:id" element={<ResourceForm />} />
    </Routes>
  );
}

export default App;
