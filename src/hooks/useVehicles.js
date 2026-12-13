import { useContext } from "react";
import { VehicleContext } from "../context/vehicleStore";

export function useVehicles() {
  const context = useContext(VehicleContext);

  if (!context) {
    throw new Error("useVehicles must be used within a VehicleProvider");
  }

  return context;
}
