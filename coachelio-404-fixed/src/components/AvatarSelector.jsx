import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const AvatarSelector = ({ selectedAvatar, onAvatarChange, className = '' }) => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  // Predefined avatar options
  const avatarOptions = [
    { id: 'avatar1', emoji: '🧑‍💼', name: 'Professionnel', color: '#3B82F6' },
    { id: 'avatar2', emoji: '🏃‍♂️', name: 'Sportif', color: '#10B981' },
    { id: 'avatar3', emoji: '🧘‍♀️', name: 'Zen', color: '#8B5CF6' },
    { id: 'avatar4', emoji: '🎨', name: 'Créatif', color: '#F59E0B' },
    { id: 'avatar5', emoji: '🌟', name: 'Étoile', color: '#EF4444' },
    { id: 'avatar6', emoji: '🦸‍♂️', name: 'Héros', color: '#06B6D4' },
    { id: 'avatar7', emoji: '🌱', name: 'Nature', color: '#84CC16' },
    { id: 'avatar8', emoji: '🔥', name: 'Passion', color: '#DC2626' },
    { id: 'avatar9', emoji: '🎯', name: 'Focus', color: '#7C3AED' },
    { id: 'avatar10', emoji: '💎', name: 'Premium', color: '#1F2937' },
    { id: 'avatar11', emoji: '🚀', name: 'Ambition', color: '#059669' },
    { id: 'avatar12', emoji: '⚡', name: 'Énergie', color: '#D97706' }
  ];

  // Custom color generator based on user initials
  const generateCustomAvatar = (name) => {
    if (!name) return null;
    
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    const colorIndex = name.length % colors.length;
    
    return {
      id: 'custom',
      initials,
      color: colors[colorIndex],
      name: 'Personnalisé'
    };
  };

  const handleAvatarSelect = (avatar) => {
    onAvatarChange(avatar);
    setIsOpen(false);
  };

  const selectedAvatarData = avatarOptions.find(a => a.id === selectedAvatar) || avatarOptions[0];

  return (
    <div className={`relative ${className}`}>
      {/* Avatar Display */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 shadow-lg"
        style={{ backgroundColor: selectedAvatarData.color }}
      >
        {selectedAvatarData.emoji ? (
          <span className="text-2xl">{selectedAvatarData.emoji}</span>
        ) : (
          <span className="text-white font-bold text-lg">{selectedAvatarData.initials}</span>
        )}
      </div>

      {/* Avatar Options Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl border dark:border-gray-700 p-4 min-w-64">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
            {t('chooseAvatar') || 'Choose Avatar'}
          </h3>
          
          <div className="grid grid-cols-4 gap-3">
            {avatarOptions.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => handleAvatarSelect(avatar)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                  selectedAvatar === avatar.id 
                    ? 'ring-2 ring-green-500 ring-offset-2 dark:ring-offset-gray-800' 
                    : ''
                }`}
                style={{ backgroundColor: avatar.color }}
                title={avatar.name}
              >
                <span className="text-lg">{avatar.emoji}</span>
              </button>
            ))}
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            {t('close') || 'Close'}
          </button>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default AvatarSelector;