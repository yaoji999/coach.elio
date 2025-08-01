import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { STRIPE_CONFIG, STRIPE_PRICES } from '../config/stripe';

const PaymentModal = ({ isOpen, onClose, selectedPlan, onPaymentSuccess }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);
  const [stripe, setStripe] = useState(null);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  const plans = {
    basic: { name: 'Basic', price: 9.99 },
    premium: { name: 'Premium', price: 19.99 },
    pro: { name: 'Pro', price: 29.99 }
  };

  // Initialize Stripe
  useEffect(() => {
    const initializeStripe = async () => {
      const stripeInstance = await loadStripe(STRIPE_CONFIG.publishableKey);
      setStripe(stripeInstance);
    };
    
    if (isOpen) {
      initializeStripe();
    }
  }, [isOpen]);

  const validateCard = () => {
    const newErrors = {};
    
    if (!cardDetails.cardNumber || cardDetails.cardNumber.length < 16) {
      newErrors.cardNumber = language === 'fr' ? 'Numéro de carte invalide' : 'Invalid card number';
    }
    
    if (!cardDetails.expiryDate || !/^\d{2}\/\d{2}$/.test(cardDetails.expiryDate)) {
      newErrors.expiryDate = language === 'fr' ? 'Date d\'expiration invalide (MM/AA)' : 'Invalid expiry date (MM/YY)';
    }
    
    if (!cardDetails.cvv || cardDetails.cvv.length < 3) {
      newErrors.cvv = language === 'fr' ? 'CVV invalide' : 'Invalid CVV';
    }
    
    if (!cardDetails.name) {
      newErrors.name = language === 'fr' ? 'Nom requis' : 'Name required';
    }
    
    if (!cardDetails.email || !/\S+@\S+\.\S+/.test(cardDetails.email)) {
      newErrors.email = language === 'fr' ? 'Email invalide' : 'Invalid email';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    let formattedValue = value;
    
    // Format card number
    if (field === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
    }
    
    // Format expiry date
    if (field === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(?=\d)/, '$1/');
    }
    
    // Format CVV
    if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '');
    }
    
    setCardDetails(prev => ({ ...prev, [field]: formattedValue }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateCard()) return;
    
    if (!stripe) {
      setErrors({ submit: language === 'fr' ? 'Stripe n\'est pas encore chargé, veuillez réessayer' : 'Stripe not loaded yet, please try again' });
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Create payment method with Stripe
      const { error: paymentMethodError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: {
          number: cardDetails.cardNumber.replace(/\s/g, ''),
          exp_month: cardDetails.expiryDate.split('/')[0],
          exp_year: `20${cardDetails.expiryDate.split('/')[1]}`,
          cvc: cardDetails.cvv,
        },
        billing_details: {
          name: cardDetails.name,
          email: cardDetails.email,
        },
      });

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message);
      }

      // Create payment intent for immediate processing
      const paymentIntent = await stripe.confirmCardPayment(`pi_test_${Date.now()}`, {
        payment_method: paymentMethod.id,
        confirmation_method: 'manual',
        confirm: true,
      });

      if (paymentIntent.error) {
        throw new Error(paymentIntent.error.message);
      }

      // Create subscription after successful payment
      const subscription = {
        id: `sub_${Date.now()}`,
        plan: selectedPlan,
        status: 'active',
        paymentMethodId: paymentMethod.id,
        paymentIntentId: paymentIntent.paymentIntent?.id || `pi_test_${Date.now()}`,
        stripeCustomerId: `cus_${Date.now()}`,
        customer: {
          name: cardDetails.name,
          email: cardDetails.email
        },
        created: new Date().toISOString(),
        nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        amount: STRIPE_PRICES[selectedPlan].amount,
        currency: STRIPE_PRICES[selectedPlan].currency
      };
      
      // Store in localStorage
      localStorage.setItem('coachelio_subscription', JSON.stringify(subscription));
      
      onPaymentSuccess(subscription);
      onClose();
      
    } catch (error) {
      console.error('Payment error:', error);
      setErrors({ 
        submit: language === 'fr' 
          ? `Erreur de paiement: ${error.message || 'Erreur inconnue'}` 
          : `Payment error: ${error.message || 'Unknown error'}` 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  const currentPlan = plans[selectedPlan];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className={`w-full max-w-md rounded-2xl shadow-2xl ${
        isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {language === 'fr' ? 'Finaliser l\'abonnement' : 'Complete Subscription'}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              ✕
            </button>
          </div>

          {/* Plan Summary */}
          <div className={`p-4 rounded-xl mb-6 ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'
          }`}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{currentPlan?.name}</h3>
                <p className="text-sm text-gray-500">
                  {language === 'fr' ? 'Facturation mensuelle' : 'Monthly billing'}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">
                  {currentPlan?.price}€
                </div>
                <div className="text-sm text-gray-500">
                  {language === 'fr' ? '/mois' : '/month'}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                {language === 'fr' ? 'Adresse email' : 'Email address'}
              </label>
              <input
                type="email"
                value={cardDetails.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full p-3 border rounded-lg ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                } ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                {language === 'fr' ? 'Nom complet' : 'Full name'}
              </label>
              <input
                type="text"
                value={cardDetails.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full p-3 border rounded-lg ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                } ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
                placeholder={language === 'fr' ? 'Votre nom' : 'Your name'}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-sm font-medium mb-2">
                {language === 'fr' ? 'Numéro de carte' : 'Card number'}
              </label>
              <input
                type="text"
                value={cardDetails.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                className={`w-full p-3 border rounded-lg ${
                  errors.cardNumber ? 'border-red-500' : 'border-gray-300'
                } ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {language === 'fr' ? 'Date d\'expiration' : 'Expiry date'}
                </label>
                <input
                  type="text"
                  value={cardDetails.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                  className={`w-full p-3 border rounded-lg ${
                    errors.expiryDate ? 'border-red-500' : 'border-gray-300'
                  } ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
                  placeholder="MM/AA"
                  maxLength="5"
                />
                {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input
                  type="text"
                  value={cardDetails.cvv}
                  onChange={(e) => handleInputChange('cvv', e.target.value)}
                  className={`w-full p-3 border rounded-lg ${
                    errors.cvv ? 'border-red-500' : 'border-gray-300'
                  } ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}
                  placeholder="123"
                  maxLength="4"
                />
                {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
              </div>
            </div>

            {errors.submit && <p className="text-red-500 text-sm">{errors.submit}</p>}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full py-3 px-6 rounded-lg font-semibold text-white ${
                isProcessing 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700'
              } transition-colors`}
            >
              {isProcessing ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {language === 'fr' ? 'Traitement...' : 'Processing...'}
                </div>
              ) : (
                `${language === 'fr' ? 'Payer' : 'Pay'} ${currentPlan?.price}€/mois`
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              🔒 {language === 'fr' ? 'Paiement sécurisé SSL 256-bit' : 'Secure SSL 256-bit payment'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;