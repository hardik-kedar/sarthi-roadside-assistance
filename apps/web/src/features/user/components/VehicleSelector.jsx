import { Bike, Car, Truck } from "lucide-react";

const vehicles = [
  { value: "bike", label: "Bike", icon: Bike },
  { value: "car", label: "Car", icon: Car },
  { value: "truck", label: "Truck", icon: Truck },
];

export default function VehicleSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {vehicles.map((vehicle) => {
        const Icon = vehicle.icon;
        const active = value === vehicle.value;

        return (
          <button
            key={vehicle.value}
            type="button"
            onClick={() => onChange(vehicle.value)}
            className={`rounded-2xl border p-4 text-left transition ${
              active ? "border-[#FF9F0A] bg-[#FF9F0A]/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
            }`}
          >
            <Icon className={active ? "text-[#FF9F0A]" : "text-white/45"} size={22} />
            <span className="mt-3 block text-sm font-bold">{vehicle.label}</span>
          </button>
        );
      })}
    </div>
  );
}
