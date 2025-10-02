import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Clock } from "lucide-react";

type TechnicianStatus = "on-the-way" | "arrived" | "in-progress" | "completed";

interface TechnicianCardProps {
  name: string;
  avatar: string;
  status: TechnicianStatus;
  eta?: string;
  distance?: string;
}

const statusConfig = {
  "on-the-way": { label: "On the Way", color: "bg-blue-500/10 text-blue-700 dark:text-blue-400" },
  "arrived": { label: "Arrived", color: "bg-green-500/10 text-green-700 dark:text-green-400" },
  "in-progress": { label: "Service Started", color: "bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  "completed": { label: "Completed", color: "bg-green-500/10 text-green-700 dark:text-green-400" },
};

export function TechnicianCard({ name, avatar, status, eta, distance }: TechnicianCardProps) {
  const config = statusConfig[status];
  
  return (
    <Card className="hover-elevate" data-testid="card-technician">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-base" data-testid="text-technician-name">{name}</h3>
            <Badge className={`mt-1 ${config.color} border-0`} data-testid="badge-technician-status">
              {config.label}
            </Badge>
          </div>
        </div>
        {(eta || distance) && (
          <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
            {eta && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span data-testid="text-eta">{eta}</span>
              </div>
            )}
            {distance && (
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span data-testid="text-distance">{distance}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
