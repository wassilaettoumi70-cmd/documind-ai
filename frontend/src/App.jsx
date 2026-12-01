import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Recents from "./pages/Recents";
import AllDocuments from "./pages/AllDocuments";
import ProjectPage from "./pages/ProjectPage";
import DocumentPage from "./pages/DocumentPage";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
        <Route path="/recents" element={<Recents />} />
        <Route path="/documents" element={<AllDocuments />} />
        <Route path="/documents/:id" element={<DocumentPage />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/" element={<Home />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;