import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { siteTheme } from "./theme/siteTheme";
import { SiteLayout } from "./layout/SiteLayout";
import { Home } from "./pages/Home";
import { Sobre } from "./pages/Sobre";
import { Habilidades } from "./pages/Habilidades";
import { Projetos } from "./pages/Projetos";
import { Contato } from "./pages/Contato";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminRoute } from "./pages/admin/AdminRoute";
import { AdminThemeProvider } from "./pages/admin/AdminThemeProvider";
import { ExperiencesAdmin } from "./pages/admin/ExperiencesAdmin";
import { ProjectsAdmin } from "./pages/admin/ProjectsAdmin";
import { SkillsAdmin } from "./pages/admin/SkillsAdmin";
import { ServicesAdmin, FaqAdmin, ProcessAdmin } from "./pages/admin/ServicesAdmin";
import { UserAdmin } from "./pages/admin/UserAdmin";
import { AnalyticsAdmin } from "./pages/admin/AnalyticsAdmin";

const AdminShell = () => (
  <AdminThemeProvider>
    <Outlet />
  </AdminThemeProvider>
);

const AdminGuard = () => (
  <AdminRoute>
    <Outlet />
  </AdminRoute>
);

export default function App() {
  return (
    <ThemeProvider theme={siteTheme}>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/habilidades" element={<Habilidades />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/contato" element={<Contato />} />
          </Route>

          <Route path="/admin" element={<AdminShell />}>
            <Route path="login" element={<AdminLogin />} />
            <Route element={<AdminGuard />}>
              <Route index element={<AdminDashboard />} />
              <Route path="experiences" element={<ExperiencesAdmin />} />
              <Route path="projects" element={<ProjectsAdmin />} />
              <Route path="skills" element={<SkillsAdmin />} />
              <Route path="services" element={<ServicesAdmin />} />
              <Route path="process" element={<ProcessAdmin />} />
              <Route path="faq" element={<FaqAdmin />} />
              <Route path="user" element={<UserAdmin />} />
              <Route path="analytics" element={<AnalyticsAdmin />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
