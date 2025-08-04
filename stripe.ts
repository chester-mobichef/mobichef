import { loadStripe, Stripe } from '@stripe/stripe-js';

// Replace with your actual Stripe publishable key
const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_demo_key';

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(stripePublishableKey);
  }
  return stripePromise;
};

// Define types for booking details
interface BookingDetails {
  chefName: string;
  date: string;
  time: string;
  guests: number;
  hours: number;
  hourlyRate: number;
  location: string;
  specialRequests?: string;
}

// Utility functions for Stripe integration
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const createPaymentIntent = async (amount: number, chefId: string, bookingDetails: BookingDetails) => {
  try {
    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amount * 100, // Convert to cents
        chefId,
        bookingDetails,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create payment intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
};

export const processChefPayout = async (chefId: string, amount: number, bookingId: string) => {
  try {
    const response = await fetch('/api/process-payout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chefId,
        amount: amount * 100, // Convert to cents
        bookingId,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to process payout');
    }

    return await response.json();
  } catch (error) {
    console.error('Error processing payout:', error);
    throw error;
  }
};

// Calculate MobiChef platform fee (e.g., 10%)
export const calculatePlatformFee = (amount: number): number => {
  return Math.round(amount * 0.10 * 100) / 100;
};

// Calculate chef payout after platform fee
export const calculateChefPayout = (amount: number): number => {
  return amount - calculatePlatformFee(amount);
};
