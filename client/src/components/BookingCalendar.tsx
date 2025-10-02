import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export function BookingCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <Card data-testid="card-booking-calendar">
      <CardHeader>
        <CardTitle>Schedule Your Service</CardTitle>
        <CardDescription>Select a date and time for your pest control service</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            disabled={(date) => date < new Date()}
          />
        </div>
        
        {date && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Available Time Slots</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTime(time)}
                  data-testid={`button-timeslot-${time.replace(/[:\s]/g, '-').toLowerCase()}`}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        )}
        
        {date && selectedTime && (
          <div className="p-4 bg-accent/50 rounded-lg">
            <p className="text-sm font-medium mb-2">Selected Appointment:</p>
            <p className="text-sm text-muted-foreground">
              {date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {selectedTime}
            </p>
            <Button className="w-full mt-4" data-testid="button-confirm-booking">
              Confirm Booking
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
