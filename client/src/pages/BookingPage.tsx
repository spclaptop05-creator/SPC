import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export default function BookingPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [propertySize, setPropertySize] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [address, setAddress] = useState("");
  const [quote, setQuote] = useState<number | null>(null);

  const { data: services } = useQuery<any[]>({
    queryKey: ["/api/services"],
  });

  const calculateQuoteMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("/api/services/quote", {
        method: "POST",
        body: JSON.stringify({ serviceId, propertySize }),
      });
      return response.json();
    },
    onSuccess: (data) => {
      setQuote(parseFloat(data.amount));
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: async () => {
      if (!date || !selectedTime) throw new Error("Please select a date and time");

      const scheduledDateTime = new Date(date);
      const [time, period] = selectedTime.split(" ");
      const [hours, minutes] = time.split(":");
      let hour = parseInt(hours);
      if (period === "PM" && hour !== 12) hour += 12;
      if (period === "AM" && hour === 12) hour = 0;
      scheduledDateTime.setHours(hour, parseInt(minutes || "0"), 0, 0);

      const response = await apiRequest("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId,
          scheduledDate: scheduledDateTime.toISOString(),
          propertySize: parseInt(propertySize),
          address,
          totalAmount: quote?.toString(),
        }),
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed!",
        description: "Your pest control service has been scheduled.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings/my"] });
      setLocation("/dashboard");
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCalculateQuote = () => {
    if (serviceId && propertySize) {
      calculateQuoteMutation.mutate();
    }
  };

  const handleConfirmBooking = () => {
    if (!date || !selectedTime || !serviceId || !address) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    createBookingMutation.mutate();
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Book Your Service</h1>
          <p className="text-lg text-muted-foreground">
            Schedule your pest control service and get an instant quote
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
            </CardContent>
          </Card>

          <Card data-testid="card-quote-calculator">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Service Details & Quote
              </CardTitle>
              <CardDescription>Provide details to calculate your service cost</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service-type">Service Type</Label>
                <Select value={serviceId} onValueChange={setServiceId}>
                  <SelectTrigger id="service-type" data-testid="select-service-type">
                    <SelectValue placeholder="Select pest type" />
                  </SelectTrigger>
                  <SelectContent>
                    {services?.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="property-size">Property Size (sq ft)</Label>
                <Input
                  id="property-size"
                  type="number"
                  placeholder="e.g., 2000"
                  value={propertySize}
                  onChange={(e) => setPropertySize(e.target.value)}
                  data-testid="input-property-size"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Service Address</Label>
                <Input
                  id="address"
                  placeholder="123 Main St, City, State"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  data-testid="input-address"
                />
              </div>
              
              <Button 
                className="w-full" 
                onClick={handleCalculateQuote}
                disabled={!propertySize || !serviceId || calculateQuoteMutation.isPending}
                data-testid="button-calculate-quote"
              >
                {calculateQuoteMutation.isPending ? "Calculating..." : "Calculate Quote"}
              </Button>
              
              {quote !== null && (
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">Estimated Cost</p>
                  <p className="text-3xl font-bold text-primary" data-testid="text-quote-amount">${quote.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mt-2">Final price may vary based on inspection</p>
                </div>
              )}

              {date && selectedTime && quote !== null && (
                <div className="pt-4 border-t">
                  <div className="p-4 bg-accent/50 rounded-lg mb-4">
                    <p className="text-sm font-medium mb-2">Booking Summary:</p>
                    <p className="text-sm text-muted-foreground">
                      {date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {selectedTime}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{address}</p>
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={handleConfirmBooking}
                    disabled={createBookingMutation.isPending}
                    data-testid="button-confirm-booking"
                  >
                    {createBookingMutation.isPending ? "Confirming..." : "Confirm Booking"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
