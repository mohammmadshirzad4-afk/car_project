import { ArrowRight, ArrowUpRight, Fuel, Gauge, Settings2, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice, getPriceUSD } from "../../utils/formatPrice";
import Badge from "../common/Badge";
import { useLanguage } from "../../context/LanguageContext";

const words = {
  Available: ["\u0645\u0648\u062c\u0648\u062f", "Available"], Reserved: ["\u0631\u0632\u0631\u0648 \u0634\u062f\u0647", "Reserved"], Sold: ["\u0641\u0631\u0648\u062e\u062a\u0647 \u0634\u062f\u0647", "Sold"],
  Automatic: ["\u0627\u062a\u0648\u0645\u0627\u062a\u06cc\u06a9", "Automatic"], Manual: ["\u062f\u0633\u062a\u06cc", "Manual"], Petrol: ["\u0628\u0646\u0632\u06cc\u0646\u06cc", "Petrol"],
  Diesel: ["\u062f\u06cc\u0632\u0644\u06cc", "Diesel"], Hybrid: ["\u0647\u06cc\u0628\u0631\u06cc\u062f\u06cc", "Hybrid"], Electric: ["\u0628\u0631\u0642\u06cc", "Electric"],
};
const placeholder = "/images/vehicle-placeholder.svg";

export default function VehicleCard({ vehicle }) {
  const { isPersian, currency } = useLanguage();
  const label = (value) => words[value]?.[isPersian ? 0 : 1] || value;
  const image = vehicle.images?.[0] || vehicle.image || placeholder;
  return (
    <article className="car-card">
      <Link to={`/cars/${vehicle.id}`} className="car-image">
        <img src={image} alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder; }} />
        <Badge>{label(vehicle.status)}</Badge>
        <span className="image-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="car-card-info">
        <div className="car-kicker">{vehicle.brand} <span>·</span> {vehicle.year}</div>
        <Link to={`/cars/${vehicle.id}`} className="car-title">{vehicle.model}</Link>
        <div className="car-meta">
          <span><Gauge size={14} />{Number(vehicle.mileage).toLocaleString(isPersian ? "fa-IR" : "en-US")} {isPersian ? "\u06a9\u06cc\u0644\u0648\u0645\u062a\u0631" : "km"}</span>
          <span><Settings2 size={14} />{label(vehicle.transmission)}</span>
          <span><Fuel size={14} />{label(vehicle.fuel)}</span>
          <span><MapPin size={14} />{vehicle.location || (isPersian ? "\u06a9\u0627\u0628\u0644" : "Kabul")}</span>
        </div>
        <div className="car-price">
          <strong>{formatPrice(getPriceUSD(vehicle), currency, isPersian ? "fa-IR" : "en-US")}</strong>
          <Link to={`/cars/${vehicle.id}`} aria-label={`${isPersian ? "\u0645\u0634\u0627\u0647\u062f\u0647" : "View details"} ${vehicle.model}`}>
            {isPersian ? "\u062c\u0632\u0626\u06cc\u0627\u062a" : "View details"} <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
