
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onNavigate: (page: 'home' | 'dashboard' | 'ai') => void;
  currentPage: 'home' | 'dashboard' | 'ai';
}

const NavLink: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
      isActive
        ? 'text-white bg-brand-primary'
        : 'text-gray-400 hover:text-white hover:bg-gray-700'
    }`}
  >
    {label}
  </button>
);


const Header: React.FC<HeaderProps> = ({ user, onLoginClick, onLogout, onNavigate, currentPage }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <svg className="w-8 h-8 text-brand-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <h1 className="text-xl font-bold text-white tracking-wider">ProjectHub</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-2">
                <NavLink label="Marketplace" isActive={currentPage === 'home'} onClick={() => onNavigate('home')} />
                <NavLink label="AI Recommender" isActive={currentPage === 'ai'} onClick={() => onNavigate('ai')} />
                {user && <NavLink label="Dashboard" isActive={currentPage === 'dashboard'} onClick={() => onNavigate('dashboard')} />}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                 <div className="text-right">
                    <p className="text-white text-sm font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-xs">{user.role}</p>
                 </div>
                <img src={user.avatar} alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-brand-primary" />
                <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors">Logout</button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-md hover:opacity-90 transition-opacity">
                Login / Signup
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
