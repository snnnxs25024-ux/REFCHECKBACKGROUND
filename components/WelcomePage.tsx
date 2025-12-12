import React, { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { AdminLoginModal } from './AdminLoginModal';

interface WelcomePageProps {
  onStart: () => void;
  onAdminLoginSuccess: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onStart, onAdminLoginSuccess }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden font-inter text-slate-900">
      
      {/* Background Elements for "Elegance" */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-100 rounded-full blur-[100px] opacity-40"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full max-w-4xl">
        
        {/* Animated Logo Container */}
        <div className="mb-10 relative group cursor-pointer" onClick={onStart}>
          {/* Glowing Aura behind logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
          
          {/* The Logo */}
          <img 
            src="https://i.imgur.com/Lf2IC1Z.png" 
            alt="Logo PT SWAPRO" 
            className="w-56 md:w-72 h-auto relative drop-shadow-2xl animate-float transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Text Content */}
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            E-Recruitment
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-light tracking-wide max-w-lg mx-auto">
            Portal Administrasi & Background Checking <br/> PT Swapro International
          </p>
        </div>

        {/* The "Gate" Button */}
        <div className="mt-12 animate-fade-in-up delay-100">
          <button 
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-slate-900 text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 hover:-translate-y-1"
          >
            <span className="relative font-semibold tracking-wider text-sm md:text-base">MASUK PORTAL</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Footer with Secret Trigger */}
        <div className="mt-20 flex items-center gap-2 text-xs text-slate-400 tracking-widest uppercase select-none">
          <span>&copy; 2024 PT Swapro International</span>
          
          {/* THE SECRET GHOST LOCK */}
          <span 
            onDoubleClick={() => setShowLoginModal(true)}
            className="cursor-default opacity-20 hover:opacity-50 transition-opacity p-1"
            title="Secure Connection"
          >
            <Lock size={10} />
          </span>
        </div>
      </div>

      {/* Admin Login Modal */}
      <AdminLoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={onAdminLoginSuccess}
      />

      {/* Custom Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.4; transform: translate(-50%, -50%) scale(1.1); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
          transform: translateY(20px);
        }
        .delay-100 {
          animation-delay: 0.2s;
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};