import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Image as ImageIcon, CheckCircle2 } from "lucide-react";

interface ServiceReportProps {
  serviceName: string;
  date: string;
  technician: string;
  notes: string;
  chemicals: string[];
  status: "completed" | "pending";
}

export function ServiceReport({ serviceName, date, technician, notes, chemicals, status }: ServiceReportProps) {
  return (
    <Card data-testid="card-service-report">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="flex-1">
          <CardTitle className="text-xl">{serviceName}</CardTitle>
          <CardDescription>{date} • {technician}</CardDescription>
        </div>
        <Badge 
          className={status === "completed" ? "bg-green-500/10 text-green-700 dark:text-green-400 border-0" : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0"}
          data-testid="badge-report-status"
        >
          {status === "completed" ? "Completed" : "In Progress"}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <h4 className="text-sm font-medium">Service Notes</h4>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{notes}</p>
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            <h4 className="text-sm font-medium">Treatments Applied</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {chemicals.map((chemical, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-chemical-${idx}`}>
                {chemical}
              </Badge>
            ))}
          </div>
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ImageIcon className="h-4 w-4 text-muted-foreground" />
            <h4 className="text-sm font-medium">Service Photos</h4>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2].map((idx) => (
              <div key={idx} className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <ImageIcon className="h-8 w-8 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
