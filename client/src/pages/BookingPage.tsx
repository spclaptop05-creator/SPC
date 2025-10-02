import { BookingCalendar } from "@/components/BookingCalendar";
import { QuoteCalculator } from "@/components/QuoteCalculator";

export default function BookingPage() {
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
          <BookingCalendar />
          <QuoteCalculator />
        </div>
      </div>
    </div>
  );
}
