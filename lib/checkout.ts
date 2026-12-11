export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export const PAYMENT_METHODS = ['credit_card', 'paypal', 'cash_on_delivery'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

// Used by the checkout page for display and by the createOrder server action
// for the amount actually charged, so both always agree.
export function calculateTotals(cartTotal: number) {
  const subtotal = cartTotal;
  const tax = subtotal * 0.1;
  const shipping = subtotal >= 299 ? 0 : 29.99;
  const total = subtotal + tax + shipping;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    shipping: parseFloat(shipping.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };
}
