import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { SubmitExperiencePage } from "./pages/SubmitExperiencePage.jsx";
import { CompanyReportPage } from "./pages/CompanyReportPage.jsx";

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/submit" element={<SubmitExperiencePage />} />
        <Route path="/companies/:companyId" element={<CompanyReportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
