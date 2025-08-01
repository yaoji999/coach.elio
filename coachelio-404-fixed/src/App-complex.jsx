import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import StripeProvider from './components/StripeProvider.jsx';
import StyledLandingPage from './components/StyledLandingPage.jsx';
import UserProfileSetup from './components/UserProfileSetup.jsx';
import SubscriptionPlans from './components/SubscriptionPlans.jsx';
import PaymentSuccess from './components/PaymentSuccess.jsx';
import AccountManagement from './components/AccountManagement.jsx';

function App() {
  return (
    <StripeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<StyledLandingPage />} />
            <Route path="/profile-setup" element={<UserProfileSetup />} />
            <Route path="/subscription-plans" element={<SubscriptionPlans />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/account" element={<AccountManagement />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </StripeProvider>
  );
}

// Simple Dashboard component for demonstration
const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8">
          Tableau de bord ELIO
        </h1>
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <p className="text-gray-600 mb-4">
            Bienvenue dans votre espace personnel ELIO ! 
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Plan nutritionnel</h3>
              <p className="text-green-600">Vos repas personnalisés sont prêts</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Objectifs</h3>
              <p className="text-blue-600">Suivez vos progrès quotidiens</p>
            </div>
          </div>
          <div className="mt-6 space-x-4">
            <a 
              href="/account" 
              className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Gérer mon compte
            </a>
            <a 
              href="/profile-setup" 
              className="inline-block bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
            >
              Modifier mon profil
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
