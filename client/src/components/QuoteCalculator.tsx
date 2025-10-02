import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";

export function QuoteCalculator() {
  const [propertySize, setPropertySize] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [quote, setQuote] = useState<number | null>(null);

  const calculateQuote = () => {
    const size = parseInt(propertySize) || 0;
    const baseRates: Record<string, number> = {
      "termite": 0.5,
      "rodent": 0.3,
      "cockroach": 0.2,
      "bedbug": 0.4,
    };
    
    const rate = baseRates[serviceType] || 0.3;
    const calculatedQuote = Math.max(size * rate, 99);
    setQuote(calculatedQuote);
  };

  return (
    <Card data-testid="card-quote-calculator">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Get Instant Quote
        </CardTitle>
        <CardDescription>Calculate the cost for your pest control service</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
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
          <Label htmlFor="service-type">Service Type</Label>
          <Select value={serviceType} onValueChange={setServiceType}>
            <SelectTrigger id="service-type" data-testid="select-service-type">
              <SelectValue placeholder="Select pest type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="termite">Termite Control</SelectItem>
              <SelectItem value="rodent">Rodent Control</SelectItem>
              <SelectItem value="cockroach">Cockroach Control</SelectItem>
              <SelectItem value="bedbug">Bedbug Control</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          className="w-full" 
          onClick={calculateQuote}
          disabled={!propertySize || !serviceType}
          data-testid="button-calculate-quote"
        >
          Calculate Quote
        </Button>
        
        {quote !== null && (
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm text-muted-foreground mb-1">Estimated Cost</p>
            <p className="text-3xl font-bold text-primary" data-testid="text-quote-amount">${quote.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-2">Final price may vary based on inspection</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
