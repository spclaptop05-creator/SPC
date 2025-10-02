import { Card } from "@/components/ui/card";
import { MapPin, Navigation } from "lucide-react";

export function LiveTrackingMap() {
  return (
    <Card className="overflow-hidden h-[400px] md:h-[500px]" data-testid="card-live-tracking">
      <div className="relative w-full h-full bg-accent/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="relative inline-block">
              <MapPin className="h-16 w-16 text-primary" />
              <div className="absolute inset-0 animate-ping">
                <div className="h-16 w-16 rounded-full bg-primary/30" />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Live Tracking Active</p>
              <p className="text-xs text-muted-foreground">Technician location updates in real-time</p>
            </div>
          </div>
        </div>
        
        <div className="absolute top-4 left-4 right-4">
          <Card className="backdrop-blur-lg bg-card/80 border-card-border">
            <div className="p-4 flex items-center gap-3">
              <Navigation className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">Estimated Arrival</p>
                <p className="text-xs text-muted-foreground">15 minutes away</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Card>
  );
}
