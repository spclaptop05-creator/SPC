import { ServiceReport } from "@/components/ServiceReport";
import { TechnicianCard } from "@/components/TechnicianCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, Clock } from "lucide-react";
import technicianAvatar from "@assets/generated_images/Technician_avatar_male_2a65fce1.png";
import technicianAvatarFemale from "@assets/generated_images/Technician_avatar_female_ca726dcd.png";

export default function DashboardPage() {
  const upcomingAppointments = [
    { date: "Oct 15, 2025", time: "2:00 PM", service: "Quarterly Inspection", technician: "Sarah Williams" },
    { date: "Nov 3, 2025", time: "10:00 AM", service: "Rodent Control", technician: "Mike Johnson" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">My Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Track your services, appointments, and service history
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Service Reports
              </h2>
              <div className="space-y-6">
                <ServiceReport
                  serviceName="Termite Treatment"
                  date="October 2, 2025"
                  technician="Mike Johnson"
                  notes="Completed thorough inspection of property perimeter and foundation. Applied liquid termiticide barrier treatment around entire structure. Identified and treated active termite colony in southeast corner of property. Recommended follow-up inspection in 6 months."
                  chemicals={["Termidor SC", "Premise 75", "Boric Acid"]}
                  status="completed"
                />
                
                <ServiceReport
                  serviceName="Quarterly Pest Inspection"
                  date="September 15, 2025"
                  technician="Sarah Williams"
                  notes="General pest inspection completed. No active infestations found. Applied preventive treatments around entry points and perimeter. Property is in good condition."
                  chemicals={["Cypermethrin", "Fipronil Gel"]}
                  status="completed"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <Card data-testid="card-upcoming-appointments">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Appointments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.map((apt, idx) => (
                  <div key={idx} className="p-4 rounded-lg border border-card-border hover-elevate" data-testid={`appointment-${idx}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{apt.service}</p>
                        <p className="text-sm text-muted-foreground">{apt.technician}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">Scheduled</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{apt.date} at {apt.time}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            
            <Card data-testid="card-your-technicians">
              <CardHeader>
                <CardTitle>Your Technicians</CardTitle>
                <CardDescription>Trusted professionals serving you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <TechnicianCard
                  name="Mike Johnson"
                  avatar={technicianAvatar}
                  status="completed"
                />
                <TechnicianCard
                  name="Sarah Williams"
                  avatar={technicianAvatarFemale}
                  status="completed"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
