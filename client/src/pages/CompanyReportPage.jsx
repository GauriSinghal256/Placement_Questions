import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCompanyReport } from "../api/companyApi.js";
import { EmptyState } from "../components/common/EmptyState.jsx";
import { LoadingState } from "../components/common/LoadingState.jsx";
import { ExperienceList } from "../components/reports/ExperienceList.jsx";
import { QuestionTable } from "../components/reports/QuestionTable.jsx";
import { exportCompanyReportPdf } from "../utils/pdf.js";

export function CompanyReportPage() {
  const { companyId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCompanyReport(companyId)
      .then(setReport)
      .finally(() => setLoading(false));
  }, [companyId]);

  if (loading) return <LoadingState />;
  if (!report) return <EmptyState title="Report not found" message="This company report could not be loaded." />;

  return (
    <div className="page">
      <header className="page-header report-header">
        <div>
          <h1>{report.company.name}</h1>
          <p>{report.questions.length} unique questions collected from {report.experiences.length} experiences.</p>
        </div>
        <button className="primary-button" onClick={() => exportCompanyReportPdf(report)}>
          <Download size={18} />
          Export PDF
        </button>
      </header>

      <section className="report-section">
        <h2>Question Bank</h2>
        {report.questions.length ? (
          <QuestionTable questions={report.questions} />
        ) : (
          <EmptyState title="No questions" message="No questions have been added for this company." />
        )}
      </section>

      <section className="report-section">
        <h2>Student Experiences</h2>
        {report.experiences.length ? (
          <ExperienceList experiences={report.experiences} />
        ) : (
          <EmptyState title="No experiences" message="No experience entries have been added for this company." />
        )}
      </section>
    </div>
  );
}
