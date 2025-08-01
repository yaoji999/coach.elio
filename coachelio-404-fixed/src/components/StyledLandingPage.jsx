import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';
import PaymentModal from './PaymentModal';

const StyledLandingPage = ({ onGetStarted }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [subscription, setSubscription] = useState(null);

  const features = [
    {
      icon: '🤖',
      title: language === 'fr' ? 'IA Personnalisée' : 'AI Personalization',
      description: language === 'fr' 
        ? 'Notre IA s\'adapte à vos préférences et objectifs pour créer des plans sur mesure.'
        : 'Our AI adapts to your preferences and goals to create personalized plans.'
    },
    {
      icon: '📊',
      title: language === 'fr' ? 'Suivi Intelligent' : 'Smart Tracking',
      description: language === 'fr'
        ? 'Analyses avancées et insights pour optimiser votre progression.'
        : 'Advanced analytics and insights to optimize your progress.'
    },
    {
      icon: '🍎',
      title: language === 'fr' ? 'Nutrition Optimisée' : 'Optimized Nutrition',
      description: language === 'fr'
        ? 'Plans nutritionnels personnalisés basés sur vos besoins spécifiques.'
        : 'Personalized nutrition plans based on your specific needs.'
    },
    {
      icon: '💪',
      title: language === 'fr' ? 'Exercices Adaptatifs' : 'Adaptive Workouts',
      description: language === 'fr'
        ? 'Routines d\'exercices qui évoluent avec votre niveau de fitness.'
        : 'Exercise routines that evolve with your fitness level.'
    },
    {
      icon: '🎯',
      title: language === 'fr' ? 'Objectifs Personnalisés' : 'Custom Goals',
      description: language === 'fr'
        ? 'Définissez et atteignez vos objectifs avec notre système de coaching.'
        : 'Set and achieve your goals with our coaching system.'
    },
    {
      icon: '🔔',
      title: language === 'fr' ? 'Rappels Intelligents' : 'Smart Reminders',
      description: language === 'fr'
        ? 'Notifications personnalisées pour maintenir votre motivation.'
        : 'Personalized notifications to keep you motivated.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: language === 'fr' ? 'Utilisatrice Premium' : 'Premium User',
      content: language === 'fr' 
        ? 'CoachELIO a transformé ma relation avec la nutrition. L\'IA comprend parfaitement mes besoins !'
        : 'CoachELIO transformed my relationship with nutrition. The AI perfectly understands my needs!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80'
    },
    {
      name: 'Alex K.',
      role: language === 'fr' ? 'Coach Fitness' : 'Fitness Coach',
      content: language === 'fr'
        ? 'Je recommande CoachELIO à tous mes clients. Les résultats parlent d\'eux-mêmes.'
        : 'I recommend CoachELIO to all my clients. The results speak for themselves.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80'
    },
    {
      name: 'Marie L.',
      role: language === 'fr' ? 'Nutritionniste' : 'Nutritionist',
      content: language === 'fr'
        ? 'Une approche révolutionnaire du bien-être. L\'interface est intuitive et efficace.'
        : 'A revolutionary approach to wellness. The interface is intuitive and effective.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&h=1470&q=80'
    }
  ];

  const faqs = [
    {
      question: language === 'fr' ? 'Comment fonctionne l\'IA de CoachELIO ?' : 'How does CoachELIO\'s AI work?',
      answer: language === 'fr'
        ? 'Notre IA analyse vos préférences, objectifs et progression pour créer des recommandations personnalisées qui évoluent avec vous.'
        : 'Our AI analyzes your preferences, goals and progress to create personalized recommendations that evolve with you.'
    },
    {
      question: language === 'fr' ? 'Puis-je changer de plan à tout moment ?' : 'Can I change my plan anytime?',
      answer: language === 'fr'
        ? 'Oui, vous pouvez upgrade ou downgrade votre abonnement à tout moment depuis votre profil.'
        : 'Yes, you can upgrade or downgrade your subscription anytime from your profile.'
    },
    {
      question: language === 'fr' ? 'Y a-t-il un essai gratuit ?' : 'Is there a free trial?',
      answer: language === 'fr'
        ? 'Tous nos plans incluent un essai gratuit de 3 jours, sans engagement ni carte bancaire requise.'
        : 'All our plans include a 3-day free trial, no commitment or credit card required.'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Check for existing subscription
  useEffect(() => {
    const savedSubscription = localStorage.getItem('coachelio_subscription');
    if (savedSubscription) {
      setSubscription(JSON.parse(savedSubscription));
    }
  }, []);

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (subscriptionData) => {
    setSubscription(subscriptionData);
    // Here you would typically redirect to dashboard or show success message
    alert(language === 'fr' 
      ? 'Abonnement activé avec succès ! Bienvenue dans CoachELIO !' 
      : 'Subscription activated successfully! Welcome to CoachELIO!');
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    }`}>
      {/* Header */}
      <header className={`fixed w-full top-0 z-50 backdrop-blur-lg ${
        isDark ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'
      } border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-3xl font-black bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
                CoachELIO
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-green-600 transition-colors font-medium">
                {language === 'fr' ? 'Fonctionnalités' : 'Features'}
              </a>
              <a href="#about" className="hover:text-green-600 transition-colors font-medium">
                {language === 'fr' ? 'À propos' : 'About'}
              </a>
              <a href="#pricing" className="hover:text-green-600 transition-colors font-medium">
                {language === 'fr' ? 'Tarifs' : 'Pricing'}
              </a>
              <a href="#faq" className="hover:text-green-600 transition-colors font-medium">FAQ</a>
            </nav>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {language === 'fr' ? 'Commencer' : 'Get Started'}
              </button>
              
              <button 
                className="md:hidden p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className={`md:hidden border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#features" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md font-medium">
                  {language === 'fr' ? 'Fonctionnalités' : 'Features'}
                </a>
                <a href="#about" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md font-medium">
                  {language === 'fr' ? 'À propos' : 'About'}
                </a>
                <a href="#pricing" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md font-medium">
                  {language === 'fr' ? 'Tarifs' : 'Pricing'}
                </a>
                <a href="#faq" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md font-medium">FAQ</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-sm font-medium mb-8">
              <span className="mr-2">🚀</span>
              {language === 'fr' ? 'IA révolutionnaire pour votre bien-être' : 'Revolutionary AI for your wellness'}
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-8 leading-tight">
              {language === 'fr' ? (
                <>Votre <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent font-black">Coach IA</span><br /><span className="text-emerald-600 dark:text-emerald-400">Révolutionnaire</span></>
              ) : (
                <>Your <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent font-black">AI Wellness</span><br /><span className="text-emerald-600 dark:text-emerald-400">Revolution</span></>
              )}
            </h1>
            
            <p className={`text-xl sm:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {language === 'fr' 
                ? 'Transformez votre bien-être avec une intelligence artificielle qui s\'adapte à vos besoins uniques.'
                : 'Transform your wellness journey with AI that adapts to your unique needs and guides you toward your goals.'}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {language === 'fr' ? '🚀 Essai Gratuit 3 Jours' : '🚀 Start Free 3-Day Trial'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">15k+</div>
                <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                  {language === 'fr' ? 'Utilisateurs Actifs' : 'Active Users'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
                <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                  {language === 'fr' ? 'Satisfaction' : 'Satisfaction Rate'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
                <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                  {language === 'fr' ? 'Support IA' : 'AI Support'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-20 px-4 sm:px-6 lg:px-8 ${
        isDark ? 'bg-gray-800/50' : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-6">
              {language === 'fr' ? (
                <>Fonctionnalités <span className="text-emerald-600 dark:text-emerald-400">Ultra-Intelligentes</span></>
              ) : (
                <>Game-Changing <span className="text-emerald-600 dark:text-emerald-400">Smart Features</span></>
              )}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className={`p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'
              }`}>
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${
        isDark ? 'bg-gray-800/50' : 'bg-gray-50'
      }`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              {language === 'fr' ? 'Ce que disent nos utilisateurs' : 'What our users say'}
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-2xl text-center ${
              isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white shadow-xl'
            }`}>
              <p className="text-2xl italic mb-8">"{testimonials[activeTestimonial].content}"</p>
              <div className="flex items-center justify-center space-x-4">
                <div className="flex-shrink-0">
                  <img 
                    src={testimonials[activeTestimonial].avatar} 
                    alt={testimonials[activeTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-green-500 shadow-lg"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiNFNUU3RUIiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIyNCIgcj0iMTAiIGZpbGw9IiM2QjcyODAiLz4KPHBhdGggZD0iTTEyIDQ5QzEyIDM5LjA1ODkgMjAuMDU4OSAzMSAzMCAzMUgzNEM0My45NDExIDMxIDUyIDM5LjA1ODkgNTIgNDlWNjRIMTJWNDlaIiBmaWxsPSIjNkI3MjgwIi8+Cjwvc3ZnPgo=';
                    }}
                  />
                </div>
                <div>
                  <p className="font-bold text-lg">{testimonials[activeTestimonial].name}</p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              {language === 'fr' ? 'Plans Simples et Transparents' : 'Simple and Transparent Pricing'}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Basic', price: '9.99' },
              { name: 'Premium', price: '19.99', recommended: true },
              { name: 'Pro', price: '29.99' }
            ].map((plan, index) => (
              <div key={index} className={`relative p-8 rounded-2xl border-2 ${
                plan.recommended ? 'border-green-500' : isDark ? 'border-gray-700' : 'border-gray-200'
              } ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      {language === 'fr' ? 'Recommandé' : 'Recommended'}
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price}€</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>/mois</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => handlePlanSelect(plan.name.toLowerCase())}
                  className="w-full py-3 px-6 rounded-lg font-semibold bg-green-500 hover:bg-green-600 text-white transition-colors"
                >
                  {subscription ? 
                    (language === 'fr' ? 'Changer de plan' : 'Change Plan') :
                    (language === 'fr' ? 'Choisir ce plan' : 'Choose Plan')
                  }
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className={`py-20 px-4 sm:px-6 lg:px-8 ${
        isDark ? 'bg-gray-800/50' : 'bg-gray-50'
      }`}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              {language === 'fr' ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className={`rounded-2xl border ${
                isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <button
                  className="w-full text-left p-6"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <span className="text-2xl">{openFaq === index ? '−' : '+'}</span>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className={`py-12 px-4 sm:px-6 lg:px-8 border-t ${
        isDark ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="text-center mb-8">
              <div className="text-6xl font-black bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
                CoachELIO
              </div>
            </div>
            
            <p className={`text-lg font-semibold mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              🚀 {language === 'fr' ? 'Révolutionnez votre bien-être avec CoachELIO' : 'Transform your wellness journey with CoachELIO'}
            </p>
            
            <div className="flex justify-center space-x-8 mb-8">
              <a href="#features" className="hover:text-green-600 transition-colors font-semibold">
                {language === 'fr' ? 'Fonctionnalités' : 'Features'}
              </a>
              <a href="#pricing" className="hover:text-green-600 transition-colors font-semibold">
                {language === 'fr' ? 'Tarifs' : 'Pricing'}
              </a>
              <a href="#faq" className="hover:text-green-600 transition-colors font-semibold">FAQ</a>
            </div>
            
            <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              © 2024 CoachELIO. {language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
            </div>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        selectedPlan={selectedPlan}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default StyledLandingPage;