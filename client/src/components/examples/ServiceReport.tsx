import { ServiceReport } from "../ServiceReport";

export default function ServiceReportExample() {
  return (
    <div className="p-8 max-w-2xl">
      <ServiceReport
        serviceName="Termite Treatment"
        date="October 2, 2025"
        technician="Mike Johnson"
        notes="Completed thorough inspection of property perimeter and foundation. Applied liquid termiticide barrier treatment around entire structure. Identified and treated active termite colony in southeast corner of property. Recommended follow-up inspection in 6 months."
        chemicals={["Termidor SC", "Premise 75", "Boric Acid"]}
        status="completed"
      />
    </div>
  );
}
