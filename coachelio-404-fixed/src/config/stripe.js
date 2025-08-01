// Stripe Configuration
export const STRIPE_CONFIG = {
  publishableKey: 'pk_test_51LmJHkIf8UULM7g5gPguHh9gz08yq8ZFLh6Wn42nYLLzSVNeqtE3awkn4ERIriups29RK0UUXXiBUycqHtAPXXGb00apTR2H9i',
  // Note: Secret key should be handled by backend for security
  // This is just for demo purposes
  testMode: true
};

// Price configurations for subscriptions
export const STRIPE_PRICES = {
  basic: {
    id: 'price_basic_test',
    amount: 999, // 9.99 EUR in cents
    currency: 'eur',
    interval: 'month'
  },
  premium: {
    id: 'price_premium_test', 
    amount: 1999, // 19.99 EUR in cents
    currency: 'eur',
    interval: 'month'
  },
  pro: {
    id: 'price_pro_test',
    amount: 2999, // 29.99 EUR in cents
    currency: 'eur',
    interval: 'month'
  }
};