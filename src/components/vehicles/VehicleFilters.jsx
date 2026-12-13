import { useLanguage } from "../../context/LanguageContext";

export default function VehicleFilters({ filters, brands, models, locations, onChange, onClear, open }) {
  const { isPersian } = useLanguage();
  const tx = (fa, en) => (isPersian ? fa : en);
  const field = (faLabel, enLabel, key, options, faAll, enAll) => (
    <label key={key}>
      {tx(faLabel, enLabel)}
      <select value={filters[key] || ""} onChange={(event) => onChange(key, event.target.value)}>
        <option value="">{tx(faAll, enAll)}</option>
        {options.map((option) => <option value={option} key={option}>{option}</option>)}
      </select>
    </label>
  );
  return (
    <div className={`filter-panel ${open ? "filter-open" : ""}`}>
      {field("\u0628\u0631\u0646\u062f", "Brand", "brand", brands, "\u0647\u0645\u0647 \u0628\u0631\u0646\u062f\u0647\u0627", "All brands")}
      {field("\u0645\u062f\u0644", "Model", "model", models, "\u0647\u0645\u0647 \u0645\u062f\u0644\u200c\u0647\u0627", "All models")}
      <label>{tx("\u062d\u062f\u0627\u0642\u0644 \u0642\u06cc\u0645\u062a (USD)", "Min price (USD)")}<input type="number" min="0" placeholder="Any" value={filters.min} onChange={(e) => onChange("min", e.target.value)} /></label>
      <label>{tx("\u062d\u062f\u0627\u06a9\u062b\u0631 \u0642\u06cc\u0645\u062a (USD)", "Max price (USD)")}<input type="number" min="0" placeholder="Any" value={filters.max} onChange={(e) => onChange("max", e.target.value)} /></label>
      <label>{tx("\u0627\u0632 \u0633\u0627\u0644", "Year from")}<input type="number" min="1990" max="2026" placeholder="Any" value={filters.yearFrom} onChange={(e) => onChange("yearFrom", e.target.value)} /></label>
      <label>{tx("\u062a\u0627 \u0633\u0627\u0644", "Year to")}<input type="number" min="1990" max="2026" placeholder="Any" value={filters.yearTo} onChange={(e) => onChange("yearTo", e.target.value)} /></label>
      {field("\u0633\u0648\u062e\u062a", "Fuel", "fuel", ["Petrol", "Diesel", "Hybrid", "Electric"], "\u0647\u0645\u0647 \u0633\u0648\u062e\u062a\u200c\u0647\u0627", "All fuels")}
      {field("\u06af\u06cc\u0631\u0628\u06a9\u0633", "Transmission", "transmission", ["Automatic", "Manual"], "\u0647\u0645\u0647", "Any")}
      {field("\u0628\u062f\u0646\u0647", "Body type", "bodyType", ["Sedan", "SUV", "Hatchback", "Pickup"], "\u0647\u0645\u0647 \u0627\u0646\u0648\u0627\u0639", "All body types")}
      {field("\u0648\u0636\u0639\u06cc\u062a", "Condition", "condition", ["Used", "New"], "\u0647\u0645\u0647 \u0648\u0636\u0639\u06cc\u062a\u200c\u0647\u0627", "Any condition")}
      {field("\u0645\u0648\u0642\u0639\u06cc\u062a", "Location", "location", locations, "\u0647\u0645\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a\u200c\u0647\u0627", "All locations")}
      <button type="button" className="clear-button" onClick={onClear}>{tx("\u067e\u0627\u06a9 \u06a9\u0631\u062f\u0646 \u0647\u0645\u0647 \u0641\u06cc\u0644\u062a\u0631\u0647\u0627", "Clear all filters")}</button>
    </div>
  );
}
