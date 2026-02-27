import { useState, useRef, useEffect } from 'react';
import { Languages, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../constants/localization';

export function SharedNavbar({ variant = 'default' }: { variant?: 'default' | 'compact' }) {
  const { selectedLanguage, setSelectedLanguage } = useLanguage();
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'te', label: 'తెలుగు' },
  ];

  const handleLanguageChange = (newLang: Language) => {
    setSelectedLanguage(newLang);
    setIsLanguageDropdownOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    }

    if (isLanguageDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isLanguageDropdownOpen]);

  if (variant === 'compact') {
    return (
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between h-12">
            {/* Empty space for layout balance */}
            <div className="w-8" />

            {/* Language Switcher - Compact */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="
                  flex items-center gap-1.5 px-3 py-1.5
                  rounded-lg bg-gray-50 hover:bg-gray-100
                  border border-gray-200
                  text-sm font-medium text-gray-700
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-red-600
                "
              >
                <Languages size={16} className="text-red-600" />
                <span className="hidden sm:inline">
                  {languages.find(l => l.code === selectedLanguage)?.label}
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${isLanguageDropdownOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {isLanguageDropdownOpen && (
                <div
                  className="
                    absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg
                    border border-gray-200 overflow-hidden z-50
                    animate-[scaleIn_0.2s_ease-out_forwards]
                  "
                >
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`
                        w-full text-left px-4 py-2.5 transition-colors duration-150
                        ${selectedLanguage === lang.code
                          ? 'bg-red-50 text-red-700 font-semibold border-l-3 border-red-600'
                          : 'text-gray-700 hover:bg-gray-50'
                        }
                      `}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="border-b border-gray-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-gray-900 text-lg">spasht</span>
          </div>

          {/* Language Switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="
                flex items-center gap-2 px-4 py-2
                rounded-lg bg-gray-50 hover:bg-gray-100
                border border-gray-300
                text-sm font-medium text-gray-700
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-red-600
              "
              title="Change language"
            >
              <Languages size={18} className="text-red-600" />
              <span>{languages.find(l => l.code === selectedLanguage)?.label}</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${isLanguageDropdownOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {isLanguageDropdownOpen && (
              <div
                className="
                  absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl
                  border border-gray-200 overflow-hidden z-50
                  animate-[scaleIn_0.2s_ease-out_forwards]
                "
              >
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`
                      w-full text-left px-4 py-2.5 transition-colors duration-150
                      ${selectedLanguage === lang.code
                        ? 'bg-red-50 text-red-700 font-semibold border-l-3 border-red-600'
                        : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
