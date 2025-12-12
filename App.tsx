import React, { useState } from 'react';
import { BackgroundCheckForm } from './components/BackgroundCheckForm';
import { WelcomePage } from './components/WelcomePage';
import { Dashboard } from './components/Dashboard';

type ViewState = 'welcome' | 'form' | 'dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('welcome');

  const handleStartForm = () => {
    setCurrentView('form');
  };

  const handleBackToWelcome = () => {
    setCurrentView('welcome');
  };

  const handleAdminLogin = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-inter text-slate-900">
      {currentView === 'welcome' && (
        <WelcomePage 
          onStart={handleStartForm} 
          onAdminLoginSuccess={handleAdminLogin} 
        />
      )}
      
      {currentView === 'form' && (
        <div className="py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
          <BackgroundCheckForm onBack={handleBackToWelcome} />
        </div>
      )}

      {currentView === 'dashboard' && (
        <div className="animate-fade-in">
          <Dashboard onLogout={handleBackToWelcome} />
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}