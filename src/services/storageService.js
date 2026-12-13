import { initialVehicles } from "../data/vehicles";

const VEHICLES_KEY = "autohub-cars";

export function loadVehicles() {
  const savedVehicles = localStorage.getItem(VEHICLES_KEY);
  if (!savedVehicles) return initialVehicles;

  try {
    const vehicles = JSON.parse(savedVehicles);
    if (!Array.isArray(vehicles)) return initialVehicles;
    const savedIds = new Set(vehicles.map((vehicle) => vehicle.id));
    return [...vehicles, ...initialVehicles.filter((vehicle) => !savedIds.has(vehicle.id))];
  } catch (error) {
    if (error instanceof SyntaxError) return initialVehicles;
    throw error;
  }
}

export function saveVehicles(vehicles) {
  localStorage.setItem(VEHICLES_KEY, JSON.stringify(vehicles));
}
