import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const UserProfileSetup = ({ onBack, onComplete }) => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    dietType: '',
    activityPreference: {
      muscleTraining: false,
      yoga: false,
      meditation: false
    },
    level: '',
    goal: '',
    duration: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'muscleTraining' || name === 'yoga' || name === 'meditation') {
      setFormData(prev => ({
        ...prev,
        activityPreference: {
          ...prev.activityPreference,
          [name]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    if (onComplete) {
      onComplete(formData);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.age;
      case 2:
        return formData.weight && formData.height && formData.dietType;
      case 3:
        return formData.level && formData.goal && formData.duration;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const totalSteps = 4;
  const progressPercentage = (currentStep / totalSteps) * 100;

  // Profile completion progress
  const getCompletionPercentage = () => {
    const totalSteps = 4;
    return Math.round((currentStep / totalSteps) * 100);
  };

  // Step icons and colors
  const stepIcons = {
    1: '🎯', 2: '🍽️', 3: '💪', 4: '📊'
  };

  const stepColors = {
    1: 'from-blue-500 to-cyan-500',
    2: 'from-green-500 to-emerald-500', 
    3: 'from-purple-500 to-pink-500',
    4: 'from-orange-500 to-red-500'
  };

  // Get user profile summary for display
  const getProfileSummary = () => {
    return {
      goal: formData.goal || 'Not set',
      dietType: formData.dietType || 'Not selected',
      fitnessLevel: formData.level || 'Not assessed',
      activities: Object.keys(formData.activityPreference || {}).filter(key => formData.activityPreference[key]).length
    };
  };

  const stepTitles = {
    1: language === 'fr' ? 'Informations personnelles' : 'Personal Information',
    2: language === 'fr' ? 'Profil physique' : 'Physical Profile',
    3: language === 'fr' ? 'Objectifs et préférences' : 'Goals & Preferences',
    4: language === 'fr' ? 'Activités préférées' : 'Preferred Activities'
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDark ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
             : 'bg-gradient-to-br from-gray-50 via-white to-green-50'
    }`}>
      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex justify-start mb-8">
            <button 
              onClick={onBack}
              className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                isDark ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                       : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {language === 'fr' ? 'Retour' : 'Back'}
            </button>
          </div>

          {/* Enhanced Progress Header with Visual Appeal */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              ELIO
            </h1>
            <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {language === 'fr' ? 'Personnalisez Votre Parcours Santé' : 'Customize Your Health Journey'}
            </h2>
            
            {/* Premium Visual Progress Steps */}
            <div className="max-w-4xl mx-auto mb-12">
              <div className="flex justify-center items-center space-x-4 mb-8">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`relative flex items-center justify-center w-16 h-16 rounded-2xl font-bold text-lg transition-all duration-500 ${
                      step <= currentStep
                        ? `bg-gradient-to-br ${stepColors[step]} text-white shadow-lg transform scale-110`
                        : isDark 
                          ? 'bg-gray-700 text-gray-400 border-2 border-gray-600'
                          : 'bg-gray-100 text-gray-400 border-2 border-gray-300'
                    }`}>
                      <span className="text-2xl">{stepIcons[step]}</span>
                      {step <= currentStep && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 mx-2 rounded-full transition-all duration-500 ${
                        step < currentStep 
                          ? `bg-gradient-to-r ${stepColors[step]}`
                          : isDark ? 'bg-gray-700' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Enhanced Progress Bar */}
              <div className="max-w-md mx-auto">
                <div className={`flex justify-between items-center mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  <span className="text-sm font-semibold">
                    {language === 'fr' ? 'Progression Globale' : 'Overall Progress'}
                  </span>
                  <span className="text-sm font-bold text-green-600">{getCompletionPercentage()}%</span>
                </div>
                <div className={`h-4 rounded-full overflow-hidden shadow-inner ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div 
                    className={`h-full bg-gradient-to-r ${stepColors[currentStep]} rounded-full transition-all duration-700 ease-out shadow-lg relative`}
                    style={{ width: `${getCompletionPercentage()}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Current Step Indicator */}
            <div className={`inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-sm shadow-xl ${
              isDark ? 'bg-gray-800/50 border border-gray-700' : 'bg-white/80 border border-gray-200'
            }`}>
              <span className="text-2xl mr-3">{stepIcons[currentStep]}</span>
              <span className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fr' ? `Étape ${currentStep} de 4` : `Step ${currentStep} of 4`}
              </span>
            </div>
          </div>
        </div>

        {/* Premium User Profile Summary */}
        {currentStep > 1 && (
          <div className={`rounded-3xl p-8 mb-8 shadow-xl backdrop-blur-sm transition-all duration-500 ${
            isDark ? 'bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 border border-blue-700/30' 
                   : 'bg-gradient-to-br from-blue-50/80 via-purple-50/80 to-pink-50/80 border border-blue-200/50'
          }`}>
            <div className="text-center mb-6">
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {language === 'fr' ? 'Votre Profil Santé' : 'Your Health Profile'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} backdrop-blur-sm`}>
                  <div className="text-2xl mb-2">🎯</div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {language === 'fr' ? 'Objectif' : 'Goal'}
                  </div>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {getProfileSummary().goal}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} backdrop-blur-sm`}>
                  <div className="text-2xl mb-2">🍽️</div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {language === 'fr' ? 'Régime' : 'Diet'}
                  </div>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {getProfileSummary().dietType}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} backdrop-blur-sm`}>
                  <div className="text-2xl mb-2">💪</div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {language === 'fr' ? 'Niveau' : 'Fitness'}
                  </div>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {getProfileSummary().fitnessLevel}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${isDark ? 'bg-gray-800/50' : 'bg-white/70'} backdrop-blur-sm`}>
                  <div className="text-2xl mb-2">🎨</div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {language === 'fr' ? 'Activités' : 'Activities'}
                  </div>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {getProfileSummary().activities} {language === 'fr' ? 'sélectionnées' : 'selected'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area - Enhanced */}
        <div className={`relative rounded-3xl p-10 shadow-2xl backdrop-blur-sm transition-all duration-500 overflow-hidden ${
          isDark ? 'bg-gradient-to-br from-gray-800/90 via-gray-800/80 to-gray-900/90 border border-gray-700/50' 
                 : 'bg-gradient-to-br from-white/90 via-white/80 to-gray-50/90 border border-gray-200/50'
        }`}>
          {/* Elegant top accent */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stepColors[currentStep]}`}></div>
          <div className="p-8">
            <form onSubmit={handleSubmit}>
              {/* Step Header */}
              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {stepTitles[currentStep]}
                </h3>
                <div className={`h-px w-20 mx-auto bg-gradient-to-r from-green-500 to-emerald-600`} />
              </div>

              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {language === 'fr' ? 'Nom complet' : 'Full Name'}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                          isDark 
                            ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-green-500 focus:bg-gray-700' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                        } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                        placeholder={language === 'fr' ? 'Votre nom' : 'Your name'}
                        required
                      />
                    </div>

                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {language === 'fr' ? 'Âge' : 'Age'}
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                          isDark 
                            ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-green-500 focus:bg-gray-700' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                        } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                        placeholder="25"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Physical Profile */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {language === 'fr' ? 'Poids (kg)' : 'Weight (kg)'}
                      </label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                          isDark 
                            ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-green-500 focus:bg-gray-700' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                        } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                        placeholder="70"
                        required
                      />
                    </div>

                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                        {language === 'fr' ? 'Taille (cm)' : 'Height (cm)'}
                      </label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                          isDark 
                            ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:border-green-500 focus:bg-gray-700' 
                            : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                        } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                        placeholder="175"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {language === 'fr' ? 'Préférences alimentaires' : 'Dietary Preferences'}
                    </label>
                    <select
                      name="dietType"
                      value={formData.dietType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                        isDark 
                          ? 'bg-gray-700/50 border-gray-600 text-white focus:border-green-500 focus:bg-gray-700' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                      } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                      required
                    >
                      <option value="">{language === 'fr' ? 'Sélectionnez votre régime' : 'Select your diet type'}</option>
                      <option value="standard">{language === 'fr' ? 'Standard (Aucune restriction)' : 'Standard (No restrictions)'}</option>
                      <option value="vegetarian">{language === 'fr' ? 'Végétarien' : 'Vegetarian'}</option>
                      <option value="vegan">{language === 'fr' ? 'Végan' : 'Vegan'}</option>
                      <option value="keto">Keto</option>
                      <option value="halal">Halal</option>
                      <option value="gluten-free">{language === 'fr' ? 'Sans gluten' : 'Gluten-Free'}</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Goals & Preferences */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div>
                    <label className={`block text-sm font-semibold mb-4 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {language === 'fr' ? 'Niveau de forme physique' : 'Fitness Level'}
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { value: 'beginner', label: language === 'fr' ? 'Débutant' : 'Beginner' },
                        { value: 'normal', label: language === 'fr' ? 'Normal' : 'Normal' },
                        { value: 'advanced', label: language === 'fr' ? 'Avancé' : 'Advanced' },
                        { value: 'pro', label: language === 'fr' ? 'Expert' : 'Expert' }
                      ].map((level) => (
                        <label key={level.value} className="cursor-pointer">
                          <input
                            type="radio"
                            name="level"
                            value={level.value}
                            checked={formData.level === level.value}
                            onChange={handleChange}
                            className="sr-only"
                            required
                          />
                          <div className={`p-4 rounded-xl text-center transition-all duration-200 border-2 ${
                            formData.level === level.value
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                              : isDark
                                ? 'border-gray-600 bg-gray-700/30 text-gray-300 hover:border-gray-500'
                                : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-400'
                          }`}>
                            <span className="font-medium text-sm">{level.label}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {language === 'fr' ? 'Objectif principal' : 'Primary Goal'}
                    </label>
                    <select
                      name="goal"
                      value={formData.goal}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                        isDark 
                          ? 'bg-gray-700/50 border-gray-600 text-white focus:border-green-500 focus:bg-gray-700' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                      } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                      required
                    >
                      <option value="">{language === 'fr' ? 'Sélectionnez votre objectif' : 'Select your goal'}</option>
                      <option value="weight-loss">{language === 'fr' ? 'Perte de poids' : 'Weight Loss'}</option>
                      <option value="muscle-gain">{language === 'fr' ? 'Prise de muscle' : 'Muscle Gain'}</option>
                      <option value="stay-fit">{language === 'fr' ? 'Maintien de la forme' : 'Stay Fit'}</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {language === 'fr' ? 'Durée du programme' : 'Program Duration'}
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                        isDark 
                          ? 'bg-gray-700/50 border-gray-600 text-white focus:border-green-500 focus:bg-gray-700' 
                          : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-green-500 focus:bg-white'
                      } focus:outline-none focus:ring-2 focus:ring-green-500/20`}
                      required
                    >
                      <option value="">{language === 'fr' ? 'Sélectionnez la durée' : 'Select duration'}</option>
                      <option value="1-week">{language === 'fr' ? '1 Semaine' : '1 Week'}</option>
                      <option value="1-month">{language === 'fr' ? '1 Mois' : '1 Month'}</option>
                      <option value="3-months">{language === 'fr' ? '3 Mois' : '3 Months'}</option>
                      <option value="6-months">{language === 'fr' ? '6 Mois' : '6 Months'}</option>
                      <option value="1-year">{language === 'fr' ? '1 Année' : '1 Year'}</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 4: Preferred Activities */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div>
                    <label className={`block text-sm font-semibold mb-4 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                      {language === 'fr' ? 'Activités préférées (optionnel)' : 'Preferred Activities (optional)'}
                    </label>
                    <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {language === 'fr' 
                        ? 'Sélectionnez les activités que vous aimeriez inclure dans votre programme' 
                        : 'Select activities you\'d like to include in your program'}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { name: 'muscleTraining', label: language === 'fr' ? 'Musculation' : 'Strength Training' },
                        { name: 'yoga', label: 'Yoga' },
                        { name: 'meditation', label: language === 'fr' ? 'Méditation' : 'Meditation' }
                      ].map((activity) => (
                        <label key={activity.name} className="cursor-pointer">
                          <input
                            type="checkbox"
                            name={activity.name}
                            checked={formData.activityPreference[activity.name]}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <div className={`p-4 rounded-xl text-center transition-all duration-200 border-2 ${
                            formData.activityPreference[activity.name]
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                              : isDark
                                ? 'border-gray-600 bg-gray-700/30 text-gray-300 hover:border-gray-500'
                                : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-400'
                          }`}>
                            <span className="font-medium">{activity.label}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    currentStep === 1
                      ? 'opacity-50 cursor-not-allowed bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      : isDark
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {language === 'fr' ? 'Précédent' : 'Previous'}
                </button>

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      canProceed()
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg'
                        : 'opacity-50 cursor-not-allowed bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {language === 'fr' ? 'Suivant' : 'Next'}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg"
                  >
                    {language === 'fr' ? 'Générer Mon Programme' : 'Generate My Program'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileSetup;