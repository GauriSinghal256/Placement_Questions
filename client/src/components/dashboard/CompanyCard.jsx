import { Link } from "react-router-dom";
import { ArrowRight, Building2, HelpCircle, Repeat2 } from "lucide-react";

export function CompanyCard({ company }) {
  return (
    <Link className="company-card" to={`/companies/${company._id}`}>
      <div className="company-card__title">
        <Building2 size={20} />
        <h3>{company.name}</h3>
      </div>
      <div className="company-card__stats">
        <span>
          <HelpCircle size={16} />
          {company.questionCount} unique questions
        </span>
        <span>
          <Repeat2 size={16} />
          {company.totalOccurrences || 0} total repeats
        </span>
      </div>
      <span className="company-card__link">
        View report <ArrowRight size={16} />
      </span>
    </Link>
  );
}
