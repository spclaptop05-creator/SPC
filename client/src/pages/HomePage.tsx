import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { Bug, Rat, Shield, Bed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSeedData } from "@/hooks/use-seed-data";

export default function HomePage() {
  useSeedData();
  const services = [
    {
      icon: Bug,
      title: "Termite Control",
      description: "Complete termite inspection and treatment to protect your property from structural damage.",
      borderColor: "border-l-[#f59e0b]"
    },
    {
      icon: Rat,
      title: "Rodent Control",
      description: "Safe and effective rodent removal with preventive measures for long-term protection.",
      borderColor: "border-l-[#a855f7]"
    },
    {
      icon: Shield,
      title: "Cockroach Control",
      description: "Comprehensive cockroach elimination and prevention for a cleaner, healthier home.",
      borderColor: "border-l-[#f97316]"
    },
    {
      icon: Bed,
      title: "Bedbug Treatment",
      description: "Thorough bedbug detection and treatment for complete peace of mind.",
      borderColor: "border-l-[#ef4444]"
    }
  ];

  return (
    <div>
      <Hero />
      
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional pest control solutions tailored to your needs with instant quotes and real-time service tracking.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <ServiceCard
                key={idx}
                icon={service.icon}
                title={service.title}
                description={service.description}
                borderColor={service.borderColor}
                onClick={() => console.log(`${service.title} clicked`)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose PestGuard Pro?</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Experience the future of pest control with real-time tracking and instant service reports.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Licensed & Insured</h3>
                <p className="text-muted-foreground">Certified professionals with full insurance coverage</p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Bug className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Eco-Friendly Solutions</h3>
                <p className="text-muted-foreground">Safe treatments that protect your family and pets</p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Rat className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Satisfaction Guaranteed</h3>
                <p className="text-muted-foreground">100% satisfaction or we'll re-treat at no cost</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
