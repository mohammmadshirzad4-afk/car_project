import { useEffect, useState } from "react";
import { VehicleContext } from "./vehicleStore";
import { loadVehicles, saveVehicles } from "../services/storageService";

export default function VehicleProvider({ children }) {
  const [vehicles, setVehicles] = useState(loadVehicles);

  useEffect(() => {
    saveVehicles(vehicles);
  }, [vehicles]);

  return (
    <VehicleContext.Provider value={{ vehicles, setVehicles }}>
      {children}
    </VehicleContext.Provider>
  );
}
