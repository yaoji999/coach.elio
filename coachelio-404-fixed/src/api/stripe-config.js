// Stripe configuration for ELIO app
// In a real application, these would be environment variables

export const STRIPE_CONFIG = {
  // Replace with your actual Stripe keys
  publishableKey: 'pk_test_your_stripe_publishable_key_here',
  secretKey: 'sk_test_your_stripe_secret_key_here', // This should be on backend only
  
  // Price IDs from your Stripe dashboard
  prices: {
    basic: 'price_basic_monthly',
    premium: 'price_premium_monthly', 
    pro: 'price_pro_monthly'
  },
  
  // Webhook endpoint secret
  webhookSecret: 'whsec_your_webhook_secret_here'
};

// Sample API endpoints that would be implemented on your backend
export const API_ENDPOINTS = {
  createCheckoutSession: '/api/create-checkout-session',
  createBillingPortalSession: '/api/create-billing-portal-session',
  getSubscription: '/api/subscription',
  cancelSubscription: '/api/cancel-subscription',
  webhook: '/api/stripe-webhook'
};

// Sample implementation for checkout session creation
// This would typically be implemented on your backend server
export const createCheckoutSession = async (priceId) => {
  // This is just a mock implementation
  // In reality, this would make a request to your backend
  return {
    id: 'cs_test_mock_session_id',
    url: 'https://checkout.stripe.com/pay/cs_test_mock_session_id'
  };
};

// Instructions for Stripe integration:
/*
1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe dashboard
3. Create products and prices in your Stripe dashboard
4. Replace the placeholder keys and price IDs above
5. Implement the backend endpoints for:
   - Creating checkout sessions
   - Managing subscriptions
   - Handling webhooks
6. Set up webhook endpoints to handle subscription events
7. Test with Stripe's test mode before going live
*/