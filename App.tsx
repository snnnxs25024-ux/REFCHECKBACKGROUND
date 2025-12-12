import React, { useState } from 'react';
import { BackgroundCheckForm } from './components/BackgroundCheckForm';
import { WelcomePage } from './components/WelcomePage';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 font-inter text-slate-900">
      {showWelcome ? (
        <WelcomePage onStart={() => setShowWelcome(false)} />
      ) : (
        <div className="py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
          <BackgroundCheckForm onBack={() => setShowWelcome(true)} />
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