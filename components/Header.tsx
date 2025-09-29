
import React from 'react';
import { Translation, Language } from '../types';

interface HeaderProps {
  t: Translation;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ t, language, setLanguage }) => {
  return (
    <header className="bg-green-700 text-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <i className="fa-solid fa-leaf text-2xl"></i>
            <h1 className="text-xl font-bold">{t.appName}</h1>
        </div>
        <div className="flex items-center space-x-2 bg-green-800 rounded-full p-1 text-sm">
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full transition-colors duration-300 ${language === 'en' ? 'bg-white text-green-700 font-semibold' : 'text-white'}`}
            >
                {t.langSwitchToEnglish}
            </button>
            <button
                onClick={() => setLanguage('ml')}
                className={`px-3 py-1 rounded-full transition-colors duration-300 ${language === 'ml' ? 'bg-white text-green-700 font-semibold' : 'text-white'}`}
            >
                {t.langSwitchToMalayalam}
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
