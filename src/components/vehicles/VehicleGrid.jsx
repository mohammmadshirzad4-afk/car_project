import VehicleCard from "./VehicleCard";

export default function VehicleGrid({ vehicles, className = "car-grid" }) {
  return (
    <div className={className}>
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}
