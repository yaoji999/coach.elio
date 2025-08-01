import React, { useState } from 'react';
import StyledLandingPage from './components/StyledLandingPage';
import UserProfileSetup from './components/UserProfileSetup';
import NutritionPlan from './components/NutritionPlan';
import CompleteProgramme from './components/CompleteProgramme';
import Dashboard from './components/Dashboard';
import StripePayment from './components/StripePayment';
import ExerciseVideos from './components/ExerciseVideos';
import SubscriptionPlans from './components/SubscriptionPlans';
import PaymentSuccess from './components/PaymentSuccess';
import AccountManagement from './components/AccountManagement';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AIProvider } from './contexts/AIContext';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userProfile, setUserProfile] = useState(null);
  const [subscription, setSubscription] = useState(null);

  const navigateToPage = (page) => {
    setCurrentPage(page);
  };

  const handleProfileComplete = (profile) => {
    setUserProfile(profile);
    setCurrentPage('nutrition');
  };

  const handleSubscriptionSuccess = (subscriptionData) => {
    setSubscription(subscriptionData);
    setCurrentPage('success');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <StyledLandingPage 
            onGetStarted={() => navigateToPage('profile')}
            onViewPlans={() => navigateToPage('subscription')}
          />
        );
      case 'profile':
        return (
          <UserProfileSetup 
            onComplete={handleProfileComplete}
            onBack={() => navigateToPage('landing')}
          />
        );
      case 'nutrition':
        return (
          <NutritionPlan 
            userProfile={userProfile}
            onBack={() => navigateToPage('profile')}
            onNext={() => navigateToPage('programme')}
          />
        );
      case 'programme':
        return (
          <CompleteProgramme 
            userProfile={userProfile}
            onBack={() => navigateToPage('nutrition')}
            onNext={() => navigateToPage('subscription')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            userProfile={userProfile}
            onNavigate={navigateToPage}
          />
        );
      case 'exercises':
        return (
          <ExerciseVideos 
            userProfile={userProfile}
            onBack={() => navigateToPage('dashboard')}
          />
        );
      case 'subscription':
        return (
          <SubscriptionPlans 
            userProfile={userProfile}
            onSubscriptionSuccess={handleSubscriptionSuccess}
            onBack={() => navigateToPage('nutrition')}
          />
        );
      case 'payment':
        return (
          <StripePayment 
            userProfile={userProfile} 
            onPaymentSuccess={(result) => {
              setSubscription(result);
              navigateToPage('dashboard');
            }}
          />
        );
      case 'success':
        return (
          <PaymentSuccess 
            subscription={subscription}
            userProfile={userProfile}
            onManageAccount={() => navigateToPage('account')}
            onBackToHome={() => navigateToPage('landing')}
          />
        );
      case 'account':
        return (
          <AccountManagement 
            subscription={subscription}
            userProfile={userProfile}
            onBack={() => navigateToPage('success')}
          />
        );
      case 'about':
        return (
          <CompleteProgramme 
            userProfile={userProfile}
            onBack={() => navigateToPage('dashboard')}
            onNext={() => navigateToPage('subscription')}
          />
        );
      default:
        return <StyledLandingPage onGetStarted={() => navigateToPage('profile')} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AIProvider>
          <div className="App bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
            {renderCurrentPage()}
          </div>
        </AIProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;