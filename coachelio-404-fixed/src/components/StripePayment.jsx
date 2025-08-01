import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const StripePayment = ({ userProfile, onPaymentSuccess }) => {
  const { isDark } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('monthly');
  const [isStripeLoaded, setIsStripeLoaded] = useState(false);

  // Simulate Stripe loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsStripeLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const subscriptionPlans = {
    monthly: {
      price: 29.99,
      duration: 'mensuel',
      savings: 0,
      description: 'Accès complet au programme ELIO'
    },
    quarterly: {
      price: 79.99,
      duration: 'trimestriel',
      savings: 10,
      description: 'Économisez 10€ sur le plan trimestriel'
    },
    yearly: {
      price: 299.99,
      duration: 'annuel',
      savings: 60,
      description: 'Meilleure offre - Économisez 60€'
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate Stripe payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment
      const paymentResult = {
        success: true,
        subscriptionId: 'sub_' + Math.random().toString(36).substr(2, 9),
        plan: paymentMethod,
        amount: subscriptionPlans[paymentMethod].price
      };

      onPaymentSuccess && onPaymentSuccess(paymentResult);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isStripeLoaded) {
    return (
      <div className={`rounded-2xl backdrop-blur-sm border transition-all duration-300 ${
        isDark ? 'bg-gray-800/40 border-gray-700/50' : 'bg-white/70 border-white/50'
      } shadow-xl p-6 text-center`}>
        <div className="animate-spin w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          Chargement du système de paiement sécurisé...
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl backdrop-blur-sm border transition-all duration-300 ${
      isDark ? 'bg-gray-800/40 border-gray-700/50' : 'bg-white/70 border-white/50'
    } shadow-xl p-6`}>
      
      {/* Payment Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">💳</span>
        </div>
        <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
          Finaliser votre Abonnement
        </h2>
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Choisissez votre plan et commencez votre transformation avec ELIO
        </p>
      </div>

      {/* Subscription Plans */}
      <div className="space-y-3 mb-6">
        {Object.entries(subscriptionPlans).map(([key, plan]) => (
          <div
            key={key}
            onClick={() => setPaymentMethod(key)}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
              paymentMethod === key
                ? `${isDark ? 'border-green-500 bg-green-500/10' : 'border-green-500 bg-green-50'}`
                : `${isDark ? 'border-gray-600 bg-gray-700/30' : 'border-gray-200 bg-white/50'}`
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                  Plan {plan.duration}
                </h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                  {plan.price}€
                </div>
                {plan.savings > 0 && (
                  <div className={`text-xs ${isDark ? 'text-green-300' : 'text-green-600'}`}>
                    Économie: {plan.savings}€
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Security Info */}
      <div className={`p-4 rounded-xl mb-6 ${
        isDark ? 'bg-blue-900/20 border border-blue-700/30' : 'bg-blue-50/80 border border-blue-200/40'
      }`}>
        <div className="flex items-center mb-2">
          <span className="text-lg mr-2">🔒</span>
          <h4 className={`font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            Paiement 100% Sécurisé
          </h4>
        </div>
        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Vos données sont protégées par le cryptage SSL et traitées par Stripe, 
          leader mondial des paiements en ligne. Aucune information bancaire n'est stockée sur nos serveurs.
        </p>
      </div>

      {/* Payment Button */}
      <button
        onClick={handlePayment}
        disabled={isProcessing}
        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
          isProcessing
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transform hover:-translate-y-1 shadow-lg hover:shadow-xl'
        } text-white`}
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
            Traitement en cours...
          </div>
        ) : (
          <>Commencer mon Programme - {subscriptionPlans[paymentMethod].price}€</>
        )}
      </button>

      {/* Terms */}
      <p className={`text-xs text-center mt-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
        En confirmant, vous acceptez nos{' '}
        <a href="#" className="text-green-500 hover:underline">Conditions d'utilisation</a>
        {' '}et notre{' '}
        <a href="#" className="text-green-500 hover:underline">Politique de confidentialité</a>.
        Annulation possible à tout moment.
      </p>
    </div>
  );
};

export default StripePayment;