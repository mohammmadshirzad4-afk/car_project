import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

const statusLabels = {
  Available: ["\u0645\u0648\u062c\u0648\u062f", "Available"],
  Reserved: ["\u0631\u0632\u0631\u0648 \u0634\u062f\u0647", "Reserved"],
  Sold: ["\u0641\u0631\u0648\u062e\u062a\u0647 \u0634\u062f\u0647", "Sold"],
  Hidden: ["\u063a\u06cc\u0631\u0641\u0639\u0627\u0644", "Hidden"],
};
const placeholder = "/images/vehicle-placeholder.svg";

export default function VehicleGallery({ vehicle }) {
  const { isPersian } = useLanguage();
  const photos = vehicle.images?.length ? vehicle.images : [vehicle.image || placeholder];
  const [photo, setPhoto] = useState(photos[0]);
  return (
    <>
      <div className="detail-main-photo">
        <img src={photo} alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder; }} />
        <span>{statusLabels[vehicle.status]?.[isPersian ? 0 : 1] || vehicle.status}</span>
      </div>
      {photos.length > 1 && <div className="thumbs">{photos.map((item, index) => (
        <button type="button" onClick={() => setPhoto(item)} key={item} className={photo === item ? "active" : ""} aria-label={isPersian ? `\u062a\u0635\u0648\u06cc\u0631 ${index + 1}` : `View vehicle photo ${index + 1}`}>
          <img src={item} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder; }} />
        </button>
      ))}</div>}
      {vehicle.imageSource && <a className="image-credit" href={vehicle.imageSource} target="_blank" rel="noreferrer">{isPersian ? "\u0645\u0646\u0628\u0639 \u062a\u0635\u0648\u06cc\u0631" : "Image source"}: {vehicle.imageCredit || "Wikimedia Commons"}</a>}
    </>
  );
}
