import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  borderColor: string;
  onClick?: () => void;
}

export function ServiceCard({ icon: Icon, title, description, borderColor, onClick }: ServiceCardProps) {
  return (
    <Card className={`hover-elevate cursor-pointer border-l-4 ${borderColor}`} onClick={onClick} data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardFooter>
        <Button variant="ghost" className="w-full" data-testid={`button-get-quote-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          Get Instant Quote
        </Button>
      </CardFooter>
    </Card>
  );
}
