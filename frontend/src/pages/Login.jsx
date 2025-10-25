import React, { useState, useRef } from 'react';

export default function Login({ role, onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const errorBoxRef = useRef(null);
  
  const API = import.meta.env.VITE_API_URL;

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 1800);
  };

  const setErrorWithShake = (msg) => {
    setError(msg);
    if (errorBoxRef.current) {
      errorBoxRef.current.classList.remove('shake');
      // Force reflow
      void errorBoxRef.current.offsetWidth;
      errorBoxRef.current.classList.add('shake');
    }
  };

  const clearError = () => {
    setError(null);
  };

  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      submit(e);
    }
  };

  const submit = async (e) => {
    if (e) e.preventDefault();
    clearError();

    if (!email.trim() || !password) {
      setErrorWithShake('Please enter both email and password.');
      return;
    }

    if (!isEmailValid(email.trim())) {
      setErrorWithShake('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      // Choose correct endpoint based on role
      const endpoint = role === 'tourist'
        ? `${API}/api/auth/login-tourist`
        : `${API}/api/auth/login-authority`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = await res.json();
      
      if (res.ok && data.token) {
        showToastMessage(`Signed in as ${email.trim()} (${role})`);
        setTimeout(() => {
          onLogin(data.token, data.role);
        }, 900);
      } else {
        if (data.errors) {
          setErrorWithShake(data.errors.map(e => e.msg).join(', '));
        } else {
          setErrorWithShake(data.message || 'Login failed');
        }
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      setErrorWithShake("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          .fade-in { animation: fadeIn 420ms ease-out both; }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          .shake { animation: shake 350ms ease-in-out; }
          @keyframes shake {
            10%, 90% { transform: translateX(-2px); }
            20%, 80% { transform: translateX(4px); }
            30%, 50%, 70% { transform: translateX(-6px); }
            40%, 60% { transform: translateX(6px); }
          }
          .toast-enter {
            opacity: 0;
            transition: opacity 250ms ease;
          }
          .toast-show {
            opacity: 1;
          }
        `
      }} />
      
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased overflow-auto">
        <div className="min-h-full flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15 fade-in">
              <header className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-white/20 border border-white/30 grid place-items-center">
                  {/* Compass-lock icon */}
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
                  <p className="text-white/80 text-sm">Role-based login</p>
                </div>
              </header>

              {/* Login View */}
              <section className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold">Login as {role}</h2>
                    <p className="text-white/90 mt-1">
                      {role === 'tourist' 
                        ? 'Access your traveler dashboard.' 
                        : 'Access the authority portal.'
                      }
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 border border-white/20">
                    {role}
                  </span>
                </div>

                {/* Error Box */}
                {error && (
                  <div 
                    ref={errorBoxRef}
                    className="rounded-lg bg-red-500/15 border border-red-400/40 text-red-100 px-4 py-3 text-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm text-white/90">Email</label>
                    <input 
                      type="email" 
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm text-white/90">Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition" 
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button 
                      type="button" 
                      onClick={onBack}
                      className="inline-flex items-center justify-center rounded-xl bg-white/20 text-white px-4 py-3 font-medium hover:bg-white/30 active:scale-[0.98] transition"
                    >
                      ← Back
                    </button>
                    <button 
                      type="button" 
                      onClick={submit}
                      disabled={loading}
                      className={`inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white px-5 py-3 font-semibold shadow hover:bg-emerald-400 hover:shadow-md active:scale-[0.98] transition ${loading ? 'opacity-80 cursor-wait' : ''}`}
                    >
                      {loading ? 'Signing in...' : 'Login'}
                    </button>
                  </div>
                </div>
              </section>

              {/* Toast */}
              {showToast && (
                <div className="pointer-events-none fixed inset-x-0 top-4 flex justify-center px-4 z-50">
                  <div className={`bg-white text-slate-800 rounded-xl shadow-lg px-4 py-3 text-sm font-medium toast-enter ${showToast ? 'toast-show' : ''}`}>
                    <span>{toastMessage}</span>
                  </div>
                </div>
              )}
            </div>


          </div>
        </div>
      </div>
    </>
  );
}