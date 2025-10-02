import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle2, AlertCircle, Info } from "lucide-react";

type NotificationType = "success" | "warning" | "info";

interface NotificationToastProps {
  type: NotificationType;
  title: string;
  message: string;
}

const iconConfig = {
  success: { Icon: CheckCircle2, color: "text-green-600 dark:text-green-400" },
  warning: { Icon: AlertCircle, color: "text-amber-600 dark:text-amber-400" },
  info: { Icon: Info, color: "text-blue-600 dark:text-blue-400" },
};

export function NotificationToast({ type, title, message }: NotificationToastProps) {
  const { Icon, color } = iconConfig[type];
  
  return (
    <Card className="p-4 shadow-lg border-card-border" data-testid="notification-toast">
      <div className="flex gap-3">
        <Icon className={`h-5 w-5 ${color} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <p className="font-semibold text-sm mb-1" data-testid="notification-title">{title}</p>
          <p className="text-sm text-muted-foreground" data-testid="notification-message">{message}</p>
        </div>
      </div>
    </Card>
  );
}
