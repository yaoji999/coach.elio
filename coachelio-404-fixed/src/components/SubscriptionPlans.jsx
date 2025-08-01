import React, { useState } from 'react';

const SubscriptionPlans = ({ userProfile, onSubscriptionSuccess, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: 9.99,
      currency: 'EUR',
      interval: 'month',
      features: [
        'Personalized nutrition plans',
        'Basic goal tracking',
        'Email support'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 19.99,
      currency: 'EUR',
      interval: 'month',
      features: [
        'Everything from Basic plan',
        'Advanced AI coaching',
        'Detailed analytics',
        'Priority support',
        'Personalized recipes'
      ],
      recommended: true
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      price: 29.99,
      currency: 'EUR',
      interval: 'month',
      features: [
        'Everything from Premium plan',
        'Nutritionist consultations',
        'Personalized workout plans',
        'Beta features access',
        'API integrations'
      ]
    }
  ];

  const handleSubscribe = async (planName, price) => {
    try {
      setLoading(true);
      setSelectedPlan(planName);
      
      // For demo purposes, simulate successful subscription
      console.log(`Subscribing to ${planName} plan for €${price}`);
      
      // Simulate payment processing
      const subscriptionData = {
        planName,
        price,
        subscriptionId: `sub_${Date.now()}`,
        status: 'active',
        startDate: new Date().toISOString(),
      };

      // Call the success callback after a short delay to simulate processing
      setTimeout(() => {
        if (onSubscriptionSuccess) {
          onSubscriptionSuccess(subscriptionData);
        }
        setLoading(false);
        setSelectedPlan(null);
      }, 2000);

    } catch (error) {
      console.error('Subscription error:', error);
      setLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="flex justify-start mb-6">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            Choose Your ELIO Plan
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Start your journey to a healthier life with our flexible subscription plans
          </p>
          {userProfile && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg inline-block">
              <p className="text-sm text-green-700">
                Hello {userProfile.name || 'user'}! Here are our plans tailored to your goals.
              </p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-lg border-2 p-8 ${
                plan.recommended 
                  ? 'border-green-600 transform scale-105' 
                  : 'border-gray-200 hover:shadow-xl'
              } transition-all duration-300`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Recommended
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}€</span>
                  <span className="text-gray-500">/{plan.interval}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.name, plan.price)}
                disabled={loading}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                  loading && selectedPlan === plan.name
                    ? 'bg-gray-400 cursor-not-allowed text-white'
                    : plan.recommended
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
              >
                {loading && selectedPlan === plan.name ? 'Processing...' : 'Choose This Plan'}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">
            All plans include a 3-day free trial and 30-day money-back guarantee
          </p>
          <div className="flex justify-center space-x-8 text-sm text-gray-400">
            <span>✓ Cancel anytime</span>
            <span>✓ Secure payment</span>
            <span>✓ 24/7 support</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;