import React, { useState, useEffect } from "react";

export default function TouristDashboard({ token, onBack }) {
  const API = import.meta.env.VITE_API_URL;
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [formData, setFormData] = useState({
    pnr: "",
    kycId: "",
    arrival: "",
    departure: ""
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  // Fetch profile on load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Simulate loading delay like in HTML version
        await new Promise(r => setTimeout(r, 900));
        
        const res = await fetch(`${API}/tourist/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        // Fallback demo data like HTML version
        setProfile({
          name: 'Traveler Name',
          email: 'traveler@example.com',
          idValid: false
        });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [API, token]);

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2000);
  };

  const validateForm = () => {
    const { pnr, kycId, arrival, departure } = formData;
    
    if (!pnr || !kycId || !arrival || !departure) {
      setFormError('Please fill all fields.');
      return false;
    }
    if (pnr.length < 6) {
      setFormError('PNR should be at least 6 characters.');
      return false;
    }
    if (new Date(arrival) >= new Date(departure)) {
      setFormError('Departure must be after arrival.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      // Simulate API delay
      await new Promise(r => setTimeout(r, 800));
      
      const res = await fetch(`${API}/tourist/digital-id`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      // Generate demo ID like HTML version
      const digitalId = 'ID-' + formData.pnr.toUpperCase();
      const expiry = new Date(Date.now() + 30 * 24 * 3600 * 1000);
      
      setProfile(prev => ({
        ...prev,
        digitalId,
        digitalIdExpiry: expiry,
        idValid: true,
        pnr: formData.pnr,
        kycId: formData.kycId,
        arrival: formData.arrival,
        departure: formData.departure
      }));
      
      setShowForm(false);
      showToast('✅ Digital ID generated successfully');
    } catch (err) {
      console.error("Error creating Digital ID:", err);
      showToast('❌ Error generating Digital ID');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegenerate = async () => {
    setRegenerating(true);
    await new Promise(r => setTimeout(r, 700));
    
    const newId = profile.digitalId + '-' + Math.random().toString(36).slice(2,5).toUpperCase();
    const newExpiry = new Date(Date.now() + 30 * 24 * 3600 * 1000);
    
    setProfile(prev => ({
      ...prev,
      digitalId: newId,
      digitalIdExpiry: newExpiry
    }));
    
    setRegenerating(false);
    showToast('🔄 New Digital ID generated');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15">
              <div className="flex items-center justify-center py-16">
                <div className="flex items-center gap-3 text-white/90">
                  <div className="h-3 w-3 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: '-0.2s' }}></div>
                  <div className="h-3 w-3 rounded-full bg-white/80 animate-bounce"></div>
                  <div className="h-3 w-3 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <span className="ml-3">Loading your profile...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased">
      {/* Toast */}
      {toast.show && (
        <div className="fixed inset-x-0 top-4 flex justify-center px-4 z-50">
          <div className="bg-white text-slate-800 rounded-xl shadow-lg px-4 py-3 text-sm font-medium animate-bounce">
            {toast.message}
          </div>
        </div>
      )}

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-white/15 border border-white/20 grid place-items-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3a4 4 0 0 0-4 4v2H6.5A1.5 1.5 0 0 0 5 10.5v7A1.5 1.5 0 0 0 6.5 19h11A1.5 1.5 0 0 0 19 17.5v-7A1.5 1.5 0 0 0 17.5 9H16V7a4 4 0 0 0-4-4Z" stroke="white" strokeWidth="1.5"/>
                  <path d="M12 12l4-1.5L14.5 15 10 16.5 12 12Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold leading-tight">SafarSecure</h1>
                <p className="text-white/80 text-sm">Tourist Digital ID</p>
              </div>
            </div>
            <button 
              onClick={onBack}
              className="rounded-xl bg-white/15 text-white px-4 py-2 font-medium hover:bg-white/25 active:scale-[0.98] transition"
            >
              ← Back
            </button>
          </div>

          {/* Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15 animate-in slide-in-from-bottom-4 duration-300">
            {/* Profile summary */}
            <div className="rounded-2xl bg-white/10 border border-white/15 p-5 flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-white/15 grid place-items-center text-2xl">🙂</div>
              <div className="flex-1">
                <p className="text-sm text-white/80">Lakshy</p>
                <h2 className="text-lg font-semibold">{profile?.name || '—'}</h2>
                <p className="text-white/80 text-sm">{profile?.email || '—'}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border {
                profile?.idValid 
                  ? 'border-emerald-300 text-emerald-200' 
                  : 'border-white/20'
              }`}>
                {profile?.idValid ? 'Digital ID Active' : 'No Digital ID'}
              </span>
            </div>

            {/* If ID valid */}
            {profile?.idValid ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-white text-slate-800 p-6 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-full bg-indigo-600/10 grid place-items-center">
                      <svg viewBox="0 0 24 24" width="44" height="44" fill="#4338CA" aria-hidden="true">
                        <circle cx="12" cy="8" r="4"></circle>
                        <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="#4338CA" opacity="0.2"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{profile.name}</h3>
                      <p className="text-slate-600">Digital ID: <b>{profile.digitalId}</b></p>
                      <p className="text-sm text-slate-500">
                        Expiry: <span>{new Date(profile.digitalIdExpiry).toLocaleDateString()}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button 
                    onClick={handleRegenerate}
                    disabled={regenerating}
                    className={`mt-3 rounded-xl bg-indigo-600 text-white px-4 py-2 font-semibold hover:bg-indigo-500 active:scale-[0.98] transition ${
                      regenerating ? 'opacity-80 cursor-wait' : ''
                    }`}
                  >
                    Generate New ID
                  </button>
                </div>
              </div>
            ) : (
              /* If no ID */
              <div className="space-y-4">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="rounded-xl bg-white text-indigo-700 px-4 py-3 font-semibold hover:bg-white/90 active:scale-[0.98] transition"
                >
                  {showForm ? 'Hide Form' : 'Generate Digital ID'}
                </button>

                {/* Form */}
                {showForm && (
                  <div className="bg-white/95 rounded-xl p-5 text-slate-800 space-y-4 animate-in slide-in-from-top-4 duration-300">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block text-sm text-slate-700">PNR</label>
                        <input 
                          value={formData.pnr}
                          onChange={(e) => setFormData({...formData, pnr: e.target.value})}
                          placeholder="6-character PNR" 
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-sm text-slate-700">KYC ID</label>
                        <input 
                          value={formData.kycId}
                          onChange={(e) => setFormData({...formData, kycId: e.target.value})}
                          placeholder="Passport / Aadhaar" 
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-sm text-slate-700">Arrival</label>
                        <input 
                          value={formData.arrival}
                          onChange={(e) => setFormData({...formData, arrival: e.target.value})}
                          type="datetime-local" 
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-sm text-slate-700">Departure</label>
                        <input 
                          value={formData.departure}
                          onChange={(e) => setFormData({...formData, departure: e.target.value})}
                          type="datetime-local" 
                          className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition" 
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button 
                        type="button" 
                        onClick={() => setShowForm(false)}
                        className="rounded-lg bg-slate-100 text-slate-700 px-4 py-2 font-medium hover:bg-slate-200 active:scale-[0.98] transition"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSubmit}
                        disabled={submitting}
                        className={`rounded-lg bg-emerald-600 text-white px-5 py-2 font-semibold hover:bg-emerald-500 active:scale-[0.98] transition ${
                          submitting ? 'opacity-80 cursor-wait' : ''
                        }`}
                      >
                        Save & Generate
                      </button>
                    </div>
                    
                    {formError && (
                      <p className="text-sm text-red-600 bg-red-100 border border-red-200 rounded-lg px-3 py-2 animate-pulse">
                        {formError}
                      </p>
                    )}
                  </div>
                )}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}