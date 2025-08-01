import React, { useState, useEffect } from 'react';

const AccountManagement = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptionDetails();
  }, []);

  const fetchSubscriptionDetails = async () => {
    try {
      // In a real app, this would fetch from your backend
      const response = await fetch('/api/subscription', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setSubscription(data);
      }
    } catch (error) {
      console.error('Error fetching subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!confirm('Êtes-vous sûr de vouloir annuler votre abonnement ?')) {
      return;
    }

    try {
      const response = await fetch('/api/cancel-subscription', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        alert('Votre abonnement a été annulé avec succès.');
        fetchSubscriptionDetails();
      }
    } catch (error) {
      console.error('Error canceling subscription:', error);
      alert('Erreur lors de l\'annulation de l\'abonnement.');
    }
  };

  const handleUpdatePaymentMethod = async () => {
    try {
      const response = await fetch('/api/create-billing-portal-session', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      const session = await response.json();
      window.location.href = session.url;
    } catch (error) {
      console.error('Error creating billing portal session:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre compte...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8">
          Gestion du compte
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Subscription Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Détails de l'abonnement
            </h2>
            
            {subscription ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">Plan actuel:</span>
                  <span className="font-medium text-gray-900">{subscription.planName}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">Prix:</span>
                  <span className="font-medium text-gray-900">{subscription.amount}€/{subscription.interval}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">Statut:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    subscription.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {subscription.status === 'active' ? 'Actif' : 'Inactif'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Prochaine facturation:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(subscription.nextBilling).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">Aucun abonnement actif</p>
            )}
          </div>

          {/* Account Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Actions du compte
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={handleUpdatePaymentMethod}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200"
              >
                Gérer le mode de paiement
              </button>
              
              <button
                onClick={() => window.location.href = '/subscription-plans'}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200"
              >
                Changer de plan
              </button>
              
              {subscription && subscription.status === 'active' && (
                <button
                  onClick={handleCancelSubscription}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  Annuler l'abonnement
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Historique de facturation
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 text-gray-600">Date</th>
                  <th className="text-left py-2 px-4 text-gray-600">Description</th>
                  <th className="text-left py-2 px-4 text-gray-600">Montant</th>
                  <th className="text-left py-2 px-4 text-gray-600">Statut</th>
                </tr>
              </thead>
              <tbody>
                {/* Sample billing history - in real app, this would come from API */}
                <tr className="border-b">
                  <td className="py-2 px-4 text-gray-900">15/01/2024</td>
                  <td className="py-2 px-4 text-gray-600">Plan Premium - Mensuel</td>
                  <td className="py-2 px-4 text-gray-900">19,99€</td>
                  <td className="py-2 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      Payé
                    </span>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-4 text-gray-900">15/12/2023</td>
                  <td className="py-2 px-4 text-gray-600">Plan Premium - Mensuel</td>
                  <td className="py-2 px-4 text-gray-900">19,99€</td>
                  <td className="py-2 px-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      Payé
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;