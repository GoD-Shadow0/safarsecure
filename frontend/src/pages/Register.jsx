import React, { useState } from 'react';

export default function Register({ role, onRegister, onBack }) {
  // State management
  const [currentRole] = useState(role || 'tourist'); // 'tourist' | 'authority'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    kycId: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const API = import.meta.env?.VITE_API_URL || 'http://localhost:3000';

  // Toast functionality
  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  // Form validation
  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const { name, email, password, phone, kycId } = formData;
    
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in name, email, and password.');
      return false;
    }
    if (!isEmailValid(email)) {
      setError('Please use a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (currentRole === 'tourist') {
      if (!phone.trim()) {
        setError('Please provide your phone number.');
        return false;
      }
      if (!kycId.trim()) {
        setError('Please provide your KYC ID (Passport/Aadhaar).');
        return false;
      }
    }
    return true;
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError(''); // Clear error when user starts typing
  };

  // Handle form submission
  const handleSubmit = async () => {
    setError('');
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const endpoint = currentRole === 'tourist'
        ? `${API}/api/auth/register-tourist`
        : `${API}/api/auth/register-authority`;

      const body = currentRole === 'tourist'
        ? {
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password,
            phone: formData.phone.trim(),
            kycId: formData.kycId.trim()
          }
        : {
            name: formData.name.trim(),
            email: formData.email.trim(),
            password: formData.password
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      
      if (res.ok) {
        showToastMessage("✅ Registration successful! Please login.");
        setTimeout(() => {
          if (onRegister) onRegister();
        }, 1000);
      } else {
        if (data.errors) {
          setError(data.errors.map(e => e.msg).join(', '));
        } else {
          setError(data.message || 'Registration failed');
        }
      }
    } catch (err) {
      console.error("❌ Registration error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle back navigation
  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };


  
  return (
    <>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shake {
          10%, 90% { transform: translateX(-2px); }
          20%, 80% { transform: translateX(4px); }
          30%, 50%, 70% { transform: translateX(-6px); }
          40%, 60% { transform: translateX(6px); }
        }
        .fade-in { animation: fadeIn 420ms ease-out both; }
        .shake { animation: shake 350ms ease-in-out; }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          {/* Main Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15 fade-in">
            
            {/* Header */}
            <header className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-white/20 border border-white/30 grid place-items-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3a4 4 0 0 0-4 4v2H6.5A1.5 1.5 0 0 0 5 10.5v7A1.5 1.5 0 0 0 6.5 19h11A1.5 1.5 0 0 0 19 17.5v-7A1.5 1.5 0 0 0 17.5 9H16V7a4 4 0 0 0-4-4Z" stroke="white" strokeWidth="1.5"/>
                  <path d="M12 12l4-1.5L14.5 15 10 16.5 12 12Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold leading-tight">SafarSecure</h1>
                <p className="text-white/80 text-sm">Register</p>
              </div>
            </header>

            {/* Registration Form */}
            <section className="space-y-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold">Register as {currentRole}</h2>
                  <p className="text-white/90 mt-1">
                    {currentRole === 'tourist' 
                      ? 'Fill in your details to get started as a traveler.'
                      : 'Create your authority access.'
                    }
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/15 border border-white/20">
                  {currentRole}
                </span>
              </div>

              {/* Error Display */}
              {error && (
                <div className="rounded-lg bg-red-500/15 border border-red-400/40 text-red-100 px-4 py-3 text-sm shake">
                  {error}
                </div>
              )}

              {/* Form Fields */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-2 sm:col-span-2">
                    <label className="block text-sm text-white/90">Full Name</label>
                    <input
                      type="text"
                      placeholder="Lakshy Pandey"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition-all duration-200"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-sm text-white/90">Email</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition-all duration-200"
                    />
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <label className="block text-sm text-white/90">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition-all duration-200"
                    />
                  </div>

                  {/* Tourist-only fields */}
                  {currentRole === 'tourist' && (
                    <>
                      <div className="space-y-2 sm:col-span-1">
                        <label className="block text-sm text-white/90">Phone</label>
                        <input
                          type="tel"
                          placeholder="+91"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition-all duration-200"
                        />
                      </div>
                      <div className="space-y-2 sm:col-span-1">
                        <label className="block text-sm text-white/90">KYC ID (Passport/Aadhaar)</label>
                        <input
                          type="text"
                          placeholder="Passport / Aadhaar"
                          value={formData.kycId}
                          onChange={(e) => handleInputChange('kycId', e.target.value)}
                          className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition-all duration-200"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    onClick={handleBack}
                    className="inline-flex items-center justify-center rounded-xl bg-white/20 text-white px-4 py-3 font-medium hover:bg-white/30 active:scale-[0.98] transition-all duration-200"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white px-5 py-3 font-semibold shadow hover:bg-emerald-400 hover:shadow-md active:scale-[0.98] transition-all duration-200 ${
                      isSubmitting ? 'opacity-80 cursor-wait' : ''
                    }`}
                  >
                    {isSubmitting ? 'Registering...' : 'Register'}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="fixed inset-x-0 top-4 flex justify-center px-4 pointer-events-none z-50">
            <div className="bg-white text-slate-800 rounded-xl shadow-lg px-4 py-3 text-sm font-medium fade-in">
              {toastMessage}
            </div>
          </div>
        )}
      </div>
    </>
  );
}