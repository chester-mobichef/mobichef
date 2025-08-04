"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Shield,
  CheckCircle,
  AlertCircle,
  DollarSign
} from "lucide-react";
import { formatPrice, calculatePlatformFee, calculateChefPayout } from "@/lib/stripe";

interface PaymentIntent {
  id: string;
  amount: number;
  status: string;
  created: number;
}

interface PaymentFormProps {
  bookingDetails: {
    chefName: string;
    date: string;
    time: string;
    guests: number;
    hours: number;
    hourlyRate: number;
  };
  onPaymentSuccess: (paymentIntent: PaymentIntent) => void;
  onCancel: () => void;
}

export function PaymentForm({ bookingDetails, onPaymentSuccess, onCancel }: PaymentFormProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
    zipCode: ""
  });

  const subtotal = bookingDetails.hourlyRate * bookingDetails.hours;
  const platformFee = calculatePlatformFee(subtotal);
  const total = subtotal + platformFee;
  const chefPayout = calculateChefPayout(subtotal);

  const handleInputChange = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentError(null);

    try {
      // In a real implementation, you would use Stripe Elements
      // This is a demo simulation
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate successful payment
      const mockPaymentIntent: PaymentIntent = {
        id: `pi_${Date.now()}`,
        amount: total * 100,
        status: 'succeeded',
        created: Date.now(),
      };

      onPaymentSuccess(mockPaymentIntent);
    } catch (error) {
      setPaymentError("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCardNumber = (value: string) => {
    // Remove all non-digits
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');

    // Add spaces every 4 digits
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="space-y-6">
      {/* Booking Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 mobichef-green" />
            Booking Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Chef:</span>
            <span className="font-medium">{bookingDetails.chefName}</span>
          </div>
          <div className="flex justify-between">
            <span>Date & Time:</span>
            <span>{bookingDetails.date} at {bookingDetails.time}</span>
          </div>
          <div className="flex justify-between">
            <span>Guests:</span>
            <span>{bookingDetails.guests} people</span>
          </div>
          <div className="flex justify-between">
            <span>Duration:</span>
            <span>{bookingDetails.hours} hours</span>
          </div>
          <div className="flex justify-between">
            <span>Hourly Rate:</span>
            <span>{formatPrice(bookingDetails.hourlyRate)}/hr</span>
          </div>
        </CardContent>
      </Card>

      {/* Payment Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2 mobichef-green" />
            Payment Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Chef Services ({bookingDetails.hours} hrs)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Platform Fee (10%)</span>
            <span>{formatPrice(platformFee)}</span>
          </div>
          <div className="border-t pt-3 flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span className="mobichef-green">{formatPrice(total)}</span>
          </div>
          <div className="text-xs text-muted-foreground">
            Chef receives: {formatPrice(chefPayout)} after platform fee
          </div>
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2 mobichef-green" />
            Payment Information
          </CardTitle>
          <CardDescription>
            Your payment information is secure and encrypted.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label htmlFor="nameOnCard" className="block text-sm font-medium mb-2">
                Name on Card
              </label>
              <input
                id="nameOnCard"
                type="text"
                value={cardDetails.nameOnCard}
                onChange={(e) => handleInputChange("nameOnCard", e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium mb-2">
                Card Number
              </label>
              <input
                id="cardNumber"
                type="text"
                value={cardDetails.cardNumber}
                onChange={(e) => handleInputChange("cardNumber", formatCardNumber(e.target.value))}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="expiryDate" className="block text-sm font-medium mb-2">
                  Expiry
                </label>
                <input
                  id="expiryDate"
                  type="text"
                  value={cardDetails.expiryDate}
                  onChange={(e) => handleInputChange("expiryDate", formatExpiryDate(e.target.value))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>
              <div>
                <label htmlFor="cvv" className="block text-sm font-medium mb-2">
                  CVV
                </label>
                <input
                  id="cvv"
                  type="text"
                  value={cardDetails.cvv}
                  onChange={(e) => handleInputChange("cvv", e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  placeholder="123"
                  maxLength={4}
                  required
                />
              </div>
              <div>
                <label htmlFor="zipCode" className="block text-sm font-medium mb-2">
                  ZIP Code
                </label>
                <input
                  id="zipCode"
                  type="text"
                  value={cardDetails.zipCode}
                  onChange={(e) => handleInputChange("zipCode", e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  placeholder="12345"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {paymentError && (
              <div className="flex items-center p-3 bg-destructive/20 text-destructive rounded-md">
                <AlertCircle className="h-4 w-4 mr-2" />
                {paymentError}
              </div>
            )}

            <div className="flex items-center p-3 bg-mobichef-green/20 text-mobichef-green rounded-md">
              <Shield className="h-4 w-4 mr-2" />
              <span className="text-sm">
                Secured by Stripe. Your payment information is encrypted and protected.
              </span>
            </div>

            <div className="flex space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isProcessing}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-mobichef-green hover:bg-mobichef-green/90"
              >
                {isProcessing ? "Processing..." : `Pay ${formatPrice(total)}`}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>
          By completing your purchase, you agree to our{" "}
          <a href="/terms" className="mobichef-green hover:underline">Terms of Service</a>{" "}
          and{" "}
          <a href="/privacy" className="mobichef-green hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
