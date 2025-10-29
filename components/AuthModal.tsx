
import React from 'react';
import { Role } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (role: Role) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 w-full max-w-md m-4 transform transition-all duration-300 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome to ProjectHub</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
            This is a demo application. Please select a role to simulate logging in. No actual account is created.
        </p>
        
        <div className="space-y-4">
          <button 
            onClick={() => onLogin(Role.Buyer)} 
            className="w-full text-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform hover:scale-105"
          >
            Login as Buyer
          </button>
          <button 
            onClick={() => onLogin(Role.Seller)} 
            className="w-full text-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform hover:scale-105"
          >
            Login as Seller
          </button>
          <button 
            onClick={() => onLogin(Role.Admin)} 
            className="w-full text-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-transform hover:scale-105"
          >
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
