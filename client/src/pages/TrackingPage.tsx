import { LiveTrackingMap } from "@/components/LiveTrackingMap";
import { TechnicianCard } from "@/components/TechnicianCard";
import { NotificationToast } from "@/components/NotificationToast";
import technicianAvatar from "@assets/generated_images/Technician_avatar_male_2a65fce1.png";

export default function TrackingPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Track Your Technician</h1>
          <p className="text-lg text-muted-foreground">
            Real-time location and status updates
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <LiveTrackingMap />
          </div>
          
          <div className="space-y-6">
            <TechnicianCard
              name="Mike Johnson"
              avatar={technicianAvatar}
              status="on-the-way"
              eta="15 mins"
              distance="2.3 mi"
            />
            
            <div className="space-y-4">
              <h3 className="font-semibold">Recent Updates</h3>
              <NotificationToast
                type="info"
                title="Technician Dispatched"
                message="Mike is on the way to your location"
              />
              <NotificationToast
                type="success"
                title="Service Confirmed"
                message="Your appointment is scheduled for today at 2:00 PM"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
