import { getPriceUSD } from "./formatPrice";

export function filterVehicles(vehicles, filters) {
  const query = (filters.q || "").trim().toLowerCase();
  return vehicles
    .filter((vehicle) => vehicle.status !== "Hidden")
    .filter((vehicle) =>
      `${vehicle.brand} ${vehicle.model} ${vehicle.year}`.toLowerCase().includes(query) &&
      (!filters.brand || vehicle.brand === filters.brand) &&
      (!filters.model || vehicle.model.toLowerCase().includes(filters.model.toLowerCase())) &&
      (!filters.fuel || vehicle.fuel === filters.fuel) &&
      (!filters.transmission || vehicle.transmission === filters.transmission) &&
      (!filters.condition || vehicle.condition === filters.condition) &&
      (!filters.bodyType || vehicle.bodyType === filters.bodyType) &&
      (!filters.location || vehicle.location === filters.location) &&
      (!filters.min || getPriceUSD(vehicle) >= Number(filters.min)) &&
      (!filters.max || getPriceUSD(vehicle) <= Number(filters.max)) &&
      (!filters.yearFrom || vehicle.year >= Number(filters.yearFrom)) &&
      (!filters.yearTo || vehicle.year <= Number(filters.yearTo)),
    )
    .sort((a, b) =>
      filters.sort === "price-low"
        ? getPriceUSD(a) - getPriceUSD(b)
        : filters.sort === "price-high"
          ? getPriceUSD(b) - getPriceUSD(a)
          : b.year - a.year || b.id.localeCompare(a.id),
    );
}
