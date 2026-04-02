'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Globe } from 'lucide-react';

import { useAppContext, INDIAN_LANGUAGES } from '../AppProvider';

export function Navbar() {
  const { darkMode, setDarkMode, selectedLanguage, setSelectedLanguage, t } = useAppContext();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const currentLanguage = INDIAN_LANGUAGES.find(lang => lang.code === selectedLanguage);

  if (!isMounted) {
    return null;
  }

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-xl transition-colors duration-500 border-b ${darkMode ? 'bg-black/90 border-white/10' : 'bg-[#fafcff]/80 border-indigo-50 shadow-sm'}`}>
      <div className="px-4 md:px-6 py-3">
        {/* CSS Grid Layout - 7 Columns */}
        <div className="grid grid-cols-7 gap-4 items-center max-w-full">

          {/* 1st Grid: Logo Section */}
          <div className="col-span-1 flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${darkMode ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'}`}>
                T
              </div>
              <span className={`text-sm font-bold tracking-tight hidden sm:inline-block ${darkMode ? 'text-white' : 'text-black'}`}>
                tasmi
              </span>
            </div>
          </div>

          {/* 2nd & 3rd Grid: Spacer (empty for balance) */}
          <div className="col-span-4" />

          {/* 4th Grid: Mode Toggle Button */}
          <div className="col-span-1 flex justify-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all duration-300 flex items-center justify-center ${darkMode
                ? 'bg-white/10 hover:bg-white/20 text-yellow-400'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              aria-label="Toggle dark mode"
              title={darkMode ? t('nav.light') : t('nav.dark')}
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* 5th Grid: Language Selection Dropdown */}
          <div className="col-span-1 flex justify-end">
            <div className="relative w-full md:w-auto">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`w-full md:w-auto px-3 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium ${darkMode
                  ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300'
                  }`}
                aria-label="Language selector"
                title={t('nav.select')}
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{currentLanguage?.label.split(' ')[0]}</span>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  className={`absolute top-full right-0 mt-2 w-56 rounded-lg shadow-2xl border transition-all duration-200 z-50 ${darkMode
                    ? 'bg-gray-900 border-white/20'
                    : 'bg-white border-gray-200'
                    }`}
                >
                  <div className="max-h-64 overflow-y-auto">
                    {INDIAN_LANGUAGES.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => {
                          setSelectedLanguage(language.code);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors duration-150 flex items-center justify-between hover:${darkMode ? 'bg-white/10' : 'bg-gray-100'
                          } ${selectedLanguage === language.code
                            ? darkMode
                              ? 'bg-indigo-600/20 text-indigo-400'
                              : 'bg-indigo-100 text-indigo-700'
                            : darkMode
                              ? 'text-gray-300'
                              : 'text-gray-700'
                          }`}
                      >
                        <span className="font-medium">{language.name}</span>
                        <span className="text-xs opacity-70">({language.label})</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </nav>
  );
}
