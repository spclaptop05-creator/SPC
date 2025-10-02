import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";
import heroImage from "@assets/generated_images/Professional_pest_control_technician_7dfa35da.png";

export function Hero() {
  return (
    <div className="relative h-[70vh] md:h-[70vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional pest control service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/60 via-teal-900/40 to-teal-900/70" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Professional Pest Control You Can Trust
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            Real-time technician tracking, instant booking, and expert pest elimination services. Protect your home with PestGuard Pro.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              variant="outline"
              className="backdrop-blur-lg bg-white/20 text-white border-white/40 hover:bg-white/30"
              data-testid="button-book-service"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book Service Now
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="backdrop-blur-lg bg-white/20 text-white border-white/40 hover:bg-white/30"
              data-testid="button-track-technician"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Track Technician
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
