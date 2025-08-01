import React from 'react';

// Simplified provider without Stripe integration to avoid errors
const StripeProvider = ({ children }) => {
  return (
    <div>
      {children}
    </div>
  );
};

export default StripeProvider;