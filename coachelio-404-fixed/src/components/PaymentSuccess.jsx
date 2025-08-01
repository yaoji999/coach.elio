import React from 'react';

const PaymentSuccess = ({ subscription, userProfile, onManageAccount, onBackToHome }) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border-2 border-green-100 p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600">
            Welcome to the ELIO family! Your subscription has been activated successfully.
          </p>
        </div>

        {subscription && (
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-green-800 mb-2">Subscription Details:</h3>
            <p className="text-sm text-green-700">Plan: {subscription.planName}</p>
            <p className="text-sm text-green-700">Price: €{subscription.price}/month</p>
            <p className="text-sm text-green-700">Status: Active</p>
          </div>
        )}

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">Next Steps:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>✓ Your account has been activated</li>
            <li>✓ Confirmation email sent</li>
            <li>✓ Full access to all features</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => onManageAccount ? onManageAccount() : window.location.href = '#dashboard'}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200"
          >
            Go to Dashboard
          </button>
          <button
            onClick={onBackToHome}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 px-6 rounded-lg font-medium transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>

        {userProfile && (
          <p className="text-xs text-gray-500 mt-6">
            Hello {userProfile.name || 'user'}, enjoy your ELIO journey!
          </p>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;