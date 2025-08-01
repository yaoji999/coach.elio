import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';

const LanguageSwitch = () => {
  const { language, setLanguage } = useLanguage();
  
  return (
    <button
      onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
      className="text-luxury-charcoal/70 hover:text-luxury-sage transition-colors font-medium tracking-wide"
    >
      {language === 'fr' ? 'EN' : 'FR'}
    </button>
  );
};

const StyledLandingPage = ({ onGetStarted, onViewPlans }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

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
    }
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: language === 'fr' ? 'Utilisatrice Premium' : 'Premium User',
      content: language === 'fr' 
        ? 'ELIO a transformé ma relation avec la nutrition. L\'IA comprend parfaitement mes besoins !'
        : 'ELIO transformed my relationship with nutrition. The AI perfectly understands my needs!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80'
    },
    {
      name: 'Alex K.',
      role: language === 'fr' ? 'Coach Fitness' : 'Fitness Coach',
      content: language === 'fr'
        ? 'Je recommande ELIO à tous mes clients. Les résultats parlent d\'eux-mêmes.'
        : 'I recommend ELIO to all my clients. The results speak for themselves.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-luxury-cream transition-all duration-500">
      {/* Elegant Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full opacity-10 bg-luxury-sage blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full opacity-5 bg-luxury-accent blur-3xl"></div>
      </div>

      {/* Elegant Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/90 backdrop-blur-sm border-b border-luxury-soft shadow-soft">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <h1 className="text-3xl font-elegant font-semibold text-luxury-charcoal tracking-tight">
                ELIO
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              <a href="#features" className="text-luxury-charcoal/70 hover:text-luxury-sage transition-colors font-medium tracking-wide">
                {language === 'fr' ? 'Fonctionnalités' : 'Features'}
              </a>
              <a href="#about" className="text-luxury-charcoal/70 hover:text-luxury-sage transition-colors font-medium tracking-wide">
                {language === 'fr' ? 'À propos' : 'About'}
              </a>
              <LanguageSwitch />
              <button
                onClick={onGetStarted}
                className="btn-luxury"
              >
                {language === 'fr' ? 'Commencer' : 'Get Started'}
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-luxury-charcoal hover:text-luxury-sage transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" 
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-luxury-soft bg-white/95 backdrop-blur-sm">
              <div className="px-6 py-4 space-y-4">
                <a href="#features" className="block text-luxury-charcoal/70 hover:text-luxury-sage transition-colors font-medium">
                  {language === 'fr' ? 'Fonctionnalités' : 'Features'}
                </a>
                <a href="#about" className="block text-luxury-charcoal/70 hover:text-luxury-sage transition-colors font-medium">
                  {language === 'fr' ? 'À propos' : 'About'}
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-30 pb-20 px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-elegant font-medium leading-tight text-luxury-charcoal tracking-tight">
                  Transform Your 
                  <span className="text-gradient block">
                    Wellness Journey
                  </span>
                </h1>
                <p className="text-xl leading-relaxed text-luxury-charcoal/70 font-light">
                  {language === 'fr' 
                    ? 'Découvrez un programme personnalisé de nutrition et fitness conçu pour transformer votre style de vie durablement.'
                    : 'Discover a personalized nutrition and fitness program designed to transform your lifestyle sustainably.'
                  }
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  onClick={onGetStarted}
                  className="btn-luxury text-lg px-10 py-5"
                >
                  {language === 'fr' ? 'Commencer Maintenant' : 'Start Now'}
                </button>
                <button
                  onClick={onViewPlans}
                  className="btn-outline text-lg px-10 py-5"
                >
                  {language === 'fr' ? 'Voir les Plans' : 'View Plans'}
                </button>
              </div>
            </div>
            
            {/* Hero Image Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-luxury-sage/20 to-luxury-accent/20 rounded-3xl backdrop-blur-sm border border-white/40 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-luxury-sage/30 rounded-2xl flex items-center justify-center mx-auto">
                    <span className="text-4xl">🌿</span>
                  </div>
                  <p className="text-luxury-charcoal/60 font-light">
                    {language === 'fr' ? 'Wellness Premium' : 'Premium Wellness'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 lg:px-8 bg-luxury-warm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-elegant font-medium mb-6 text-luxury-charcoal tracking-tight">
              {language === 'fr' ? 'Fonctionnalités Premium' : 'Premium Features'}
            </h2>
            <p className="text-xl text-luxury-charcoal/60 font-light max-w-2xl mx-auto">
              {language === 'fr' 
                ? 'Découvrez les outils sophistiqués qui transformeront votre approche du bien-être.'
                : 'Discover sophisticated tools that will transform your approach to wellness.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-luxury p-8 text-center transition-all duration-300 hover:shadow-elegant hover:-translate-y-2">
                <div className="text-4xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-elegant font-medium mb-4 text-luxury-charcoal">{feature.title}</h3>
                <p className="text-luxury-charcoal/70 font-light leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-elegant font-medium mb-6 text-luxury-charcoal tracking-tight">
              {language === 'fr' ? 'Témoignages' : 'Testimonials'}
            </h2>
          </div>
          
          <div className="card-luxury p-12 text-center">
            <blockquote className="text-2xl font-light text-luxury-charcoal mb-8 leading-relaxed">
              "{testimonials[activeTestimonial].content}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <img 
                src={testimonials[activeTestimonial].avatar} 
                alt={testimonials[activeTestimonial].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-luxury-sage shadow-soft"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiNGNUYyRUQiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIyNCIgcj0iMTAiIGZpbGw9IiM5Q0FGOEI4Ii8+CjxwYXRoIGQ9Ik0xMiA0OUMxMiAzOS4wNTg5IDIwLjA1ODkgMzEgMzAgMzFIMzRDNDMuOTQxMSAzMSA1MiAzOS4wNTg5IDUyIDQ5VjY0SDEyVjQ5WiIgZmlsbD0iIzlDQUY4OCI+Cjwvc3ZnPgo=';
                }}
              />
              <div>
                <p className="font-medium text-luxury-charcoal text-lg">{testimonials[activeTestimonial].name}</p>
                <p className="text-luxury-charcoal/60 text-sm font-light">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 border-t border-luxury-soft bg-luxury-warm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl font-elegant font-semibold text-luxury-charcoal mb-6 tracking-tight">
              ELIO
            </h1>
            <p className="text-luxury-charcoal/60 font-light mb-8">
              {language === 'fr' 
                ? 'Votre partenaire premium pour une transformation wellness durable.'
                : 'Your premium partner for sustainable wellness transformation.'
              }
            </p>
            <div className="text-sm text-luxury-charcoal/40 font-light">
              © 2024 ELIO. {language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StyledLandingPage;