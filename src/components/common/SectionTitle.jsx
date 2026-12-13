import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SectionTitle({ eyebrow, title, link, to = "/cars" }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link className="text-link" to={to}>
          {link}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
