import React, { useState } from 'react';

export default function RoleSelect({ onChoose, onBack }) {
  const [view, setView] = useState('role'); // 'role' | 'confirm'
  const [currentRole, setCurrentRole] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2000);
  };

  const handleRoleSelect = (role) => {
    setCurrentRole(role);
    setView('confirm');
  };

  const handleConfirmBack = () => {
    setCurrentRole(null);
    setView('role');
  };

  const handleContinue = () => {
    if (!currentRole) {
      showToast('Please pick a role first');
      return;
    }
    showToast(`Continuing as ${currentRole} — Demo`);
    onChoose(currentRole);
  };

  const roleData = {
    tourist: { emoji: '🌍', label: 'Tourist', description: 'You can proceed to the traveler dashboard.' },
    authority: { emoji: '🛡️', label: 'Authority', description: 'You can proceed to the authority portal.' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased">
      <style dangerouslySetInnerHTML={{__html: `
        .fade-in { animation: fadeIn 420ms ease-out both; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .press { transform: translateY(0); transition: transform 120ms ease; }
        .press:active { transform: translateY(1px); }
        .card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 1.5rem 2rem;
        }
        .center {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
      `}} />
      
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15 fade-in">
            <header className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-white/20 border border-white/30 grid place-items-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path 
                    d="M12 3a4 4 0 0 0-4 4v2H6.5A1.5 1.5 0 0 0 5 10.5v7A1.5 1.5 0 0 0 6.5 19h11A1.5 1.5 0 0 0 19 17.5v-7A1.5 1.5 0 0 0 17.5 9H16V7a4 4 0 0 0-4-4Z" 
                    stroke="white" 
                    strokeWidth="1.5"
                  />
                  <path d="M12 12l4-1.5L14.5 15 10 16.5 12 12Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold leading-tight">SafarSecure</h1>      
              </div>
            </header>

            {/* Role Selection View */}
            {view === 'role' && (
              <section className="space-y-6 fade-in">
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Select Login Type</h2>
                  <p className="text-white/90 mt-2">Choose how you want to continue.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button 
                    onClick={() => handleRoleSelect('tourist')}
                    className="press group rounded-xl bg-white text-indigo-700 font-semibold px-5 py-4 shadow hover:shadow-md hover:bg-white/90 active:scale-[0.98] transition flex items-center justify-center gap-2"
                  >
                    <span>Tourist</span>
                    <span className="opacity-80 group-hover:opacity-100">🌍</span>
                  </button>
                  <button 
                    onClick={() => handleRoleSelect('authority')}
                    className="press group rounded-xl bg-indigo-500 text-white font-semibold px-5 py-4 shadow hover:shadow-md hover:bg-indigo-400 active:scale-[0.98] transition flex items-center justify-center gap-2"
                  >
                    <span>Authority</span>
                    <span className="opacity-90 group-hover:opacity-100">🛡️</span>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button 
                    onClick={onBack}
                    className="press inline-flex items-center justify-center rounded-xl bg-white/15 text-white px-4 py-3 font-medium hover:bg-white/25 active:scale-[0.98] transition"
                  >
                    ← Back
                  </button>
                </div>
              </section>
            )}

            {/* Confirmation View */}
            {view === 'confirm' && currentRole && (
              <section className="space-y-6 fade-in">
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Role Selected</h2>
                  <p className="text-white/90 mt-2">
                    You chose {roleData[currentRole].label}. {roleData[currentRole].description}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 border border-white/20 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-white/15 grid place-items-center text-lg">
                        {roleData[currentRole].emoji}
                      </div>
                      <div>
                        <p className="text-sm text-white/80">Selected role</p>
                        <p className="font-semibold">{roleData[currentRole].label}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 border border-white/20">
                      {currentRole}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button 
                    onClick={handleConfirmBack}
                    className="press inline-flex items-center justify-center rounded-xl bg-white/15 text-white px-4 py-3 font-medium hover:bg-white/25 active:scale-[0.98] transition"
                  >
                    ← Back
                  </button>
                  <button 
                    onClick={handleContinue}
                    className="press inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white px-5 py-3 font-semibold shadow hover:bg-emerald-400 hover:shadow-md active:scale-[0.98] transition"
                  >
                    Continue
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast.show && (
        <div className="pointer-events-none fixed inset-x-0 top-4 flex justify-center px-4 z-50">
          <div className={`bg-white text-slate-800 rounded-xl shadow-lg px-4 py-3 text-sm font-medium transition-opacity duration-250 ${toast.show ? 'opacity-100' : 'opacity-0'}`}>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}