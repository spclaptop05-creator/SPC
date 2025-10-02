import { TechnicianCard } from "../TechnicianCard";
import technicianAvatar from "@assets/generated_images/Technician_avatar_male_2a65fce1.png";

export default function TechnicianCardExample() {
  return (
    <div className="p-8 max-w-md space-y-4">
      <TechnicianCard
        name="Mike Johnson"
        avatar={technicianAvatar}
        status="on-the-way"
        eta="15 mins"
        distance="2.3 mi"
      />
      <TechnicianCard
        name="Sarah Williams"
        avatar={technicianAvatar}
        status="in-progress"
      />
    </div>
  );
}
