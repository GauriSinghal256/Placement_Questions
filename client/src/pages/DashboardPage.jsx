import { useEffect, useState } from "react";
import { getCompanies } from "../api/companyApi.js";
import { CompanyCard } from "../components/dashboard/CompanyCard.jsx";
import { EmptyState } from "../components/common/EmptyState.jsx";
import { LoadingState } from "../components/common/LoadingState.jsx";

export function DashboardPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCompanies()
      .then(setCompanies)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Company Question Dashboard</h1>
          <p>Questions are automatically grouped by company and repeated questions increase the count.</p>
        </div>
      </header>
      {companies.length ? (
        <div className="company-grid">
          {companies.map((company) => (
            <CompanyCard company={company} key={company._id} />
          ))}
        </div>
      ) : (
        <EmptyState title="No company data yet" message="Submit the first interview experience to build the question bank." />
      )}
    </div>
  );
}
