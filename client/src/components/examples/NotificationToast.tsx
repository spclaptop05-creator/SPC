import { NotificationToast } from "../NotificationToast";

export default function NotificationToastExample() {
  return (
    <div className="p-8 space-y-4 max-w-md">
      <NotificationToast
        type="success"
        title="Technician Assigned"
        message="Mike Johnson is on the way to your location"
      />
      <NotificationToast
        type="warning"
        title="Service Reminder"
        message="Your quarterly pest control service is due next week"
      />
      <NotificationToast
        type="info"
        title="Appointment Confirmed"
        message="Your booking for Oct 5, 2:00 PM has been confirmed"
      />
    </div>
  );
}
