import { ServiceCard } from "../ServiceCard";
import { Bug, Rat, Shield, Bed } from "lucide-react";

export default function ServiceCardExample() {
  return (
    <div className="p-8 space-y-4 max-w-md">
      <ServiceCard
        icon={Bug}
        title="Termite Control"
        description="Complete termite inspection and treatment to protect your property from structural damage."
        borderColor="border-l-[#f59e0b]"
        onClick={() => console.log("Termite service clicked")}
      />
      <ServiceCard
        icon={Rat}
        title="Rodent Control"
        description="Safe and effective rodent removal with preventive measures for long-term protection."
        borderColor="border-l-[#a855f7]"
        onClick={() => console.log("Rodent service clicked")}
      />
    </div>
  );
}
