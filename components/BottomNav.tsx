import React from 'react';
import { Page, Translation } from '../types';

interface BottomNavProps {
  t: Translation;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center flex-1 pt-2 pb-1 transition-colors duration-200 ${
      isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'
    }`}
    aria-label={label}
  >
    <i className={`fa-solid ${icon} text-xl`}></i>
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ t, currentPage, setCurrentPage }) => {
  const navItems = [
    { page: 'dashboard', label: t.dashboard, icon: 'fa-house-chimney' },
    { page: 'market', label: t.market, icon: 'fa-arrow-trend-up' },
    { page: 'knowledge', label: t.knowledge, icon: 'fa-book-open' },
    { page: 'chat', label: t.chat, icon: 'fa-comments' },
    { page: 'community', label: t.community, icon: 'fa-users' },
    { page: 'profile', label: t.profile, icon: 'fa-user' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg flex justify-around z-10">
      {navItems.map((item) => (
        <NavItem
          key={item.page}
          label={item.label}
          icon={item.icon}
          isActive={currentPage === item.page}
          onClick={() => setCurrentPage(item.page)}
        />
      ))}
    </nav>
  );
};

export default BottomNav;