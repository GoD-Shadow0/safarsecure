import React, { useState, useEffect } from "react";

export default function AuthorityDashboard({ token, onBack }) {
  const API = import.meta.env.VITE_API_URL;

  // State management
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });
  const [verifyInput, setVerifyInput] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [broadcasts, setBroadcasts] = useState([]);
  const [newBroadcast, setNewBroadcast] = useState({ title: "", message: "" });
  const [loading, setLoading] = useState({
    alerts: false,
    verify: false,
    broadcast: false,
    resolve: null
  });
  const [errors, setErrors] = useState({
    verify: "",
    broadcast: ""
  });
  const [toast, setToast] = useState({ show: false, message: "" });

  // Toast functionality
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2000);
  };

  // Time formatting helper
  const timeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now - past) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    const minutes = Math.floor(diffInSeconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  // API calls
  const fetchAlerts = async () => {
    try {
      setLoading(prev => ({ ...prev, alerts: true }));
      const res = await fetch(`${API}/api/authority/alerts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setAlerts(data);
      } else {
        console.error("❌ Alerts fetch failed:", data);
      }
    } catch (err) {
      console.error("❌ Alerts fetch error:", err);
    } finally {
      setLoading(prev => ({ ...prev, alerts: false }));
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${API}/api/authority/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setStats(data);
      }
    } catch (err) {
      console.error("❌ Analytics fetch error:", err);
    }
  };

  const fetchBroadcasts = async () => {
    try {
      const res = await fetch(`${API}/api/authority/broadcasts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setBroadcasts(data);
    } catch (err) {
      console.error("❌ Broadcasts fetch error:", err);
    }
  };

  const resolveAlert = async (id) => {
    try {
      setLoading(prev => ({ ...prev, resolve: id }));
      const res = await fetch(`${API}/api/authority/alerts/${id}/resolve`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
        fetchAnalytics();
        showToast("✅ Alert resolved!");
      } else {
        showToast(`❌ Failed: ${data.message}`);
      }
    } catch (err) {
      console.error("❌ Resolve error:", err);
      showToast("❌ Error resolving alert");
    } finally {
      setLoading(prev => ({ ...prev, resolve: null }));
    }
  };

  const searchTourist = async () => {
    if (!verifyInput.trim()) {
      setErrors(prev => ({ ...prev, verify: "Please enter an email or PNR." }));
      return;
    }

    try {
      setLoading(prev => ({ ...prev, verify: true }));
      setErrors(prev => ({ ...prev, verify: "" }));
      
      const res = await fetch(
        `${API}/api/authority/tourists/search?query=${encodeURIComponent(verifyInput)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      if (res.ok) {
        setVerifyResult(data);
        showToast("Search complete");
      } else {
        setErrors(prev => ({ ...prev, verify: `Not found: ${data.message}` }));
        setVerifyResult(null);
      }
    } catch (err) {
      console.error("❌ Search error:", err);
      setErrors(prev => ({ ...prev, verify: "Search failed. Please try again." }));
    } finally {
      setLoading(prev => ({ ...prev, verify: false }));
    }
  };

  const verifyTourist = async (id) => {
    try {
      setLoading(prev => ({ ...prev, verify: true }));
      const res = await fetch(`${API}/api/authority/tourists/${id}/verify`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setVerifyResult(prev => ({ ...prev, verified: true }));
        showToast("✅ Tourist verified!");
      } else {
        showToast(`❌ Failed: ${data.message}`);
      }
    } catch (err) {
      console.error("❌ Verify error:", err);
      showToast("❌ Verification failed");
    } finally {
      setLoading(prev => ({ ...prev, verify: false }));
    }
  };

  const createBroadcast = async () => {
    if (!newBroadcast.title.trim() || !newBroadcast.message.trim()) {
      setErrors(prev => ({ ...prev, broadcast: "Please provide both title and message." }));
      return;
    }

    try {
      setLoading(prev => ({ ...prev, broadcast: true }));
      setErrors(prev => ({ ...prev, broadcast: "" }));
      
      const res = await fetch(`${API}/api/authority/broadcasts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: newBroadcast.title,
          message: newBroadcast.message,
          severity: "normal"
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewBroadcast({ title: "", message: "" });
        fetchBroadcasts();
        showToast("📣 Broadcast sent!");
      } else {
        setErrors(prev => ({ ...prev, broadcast: `Failed: ${data.message}` }));
      }
    } catch (err) {
      console.error("❌ Broadcast error:", err);
      setErrors(prev => ({ ...prev, broadcast: "Broadcast failed. Please try again." }));
    } finally {
      setLoading(prev => ({ ...prev, broadcast: false }));
    }
  };

  const refreshAlerts = async () => {
    setLoading(prev => ({ ...prev, alerts: true }));
    await fetchAlerts();
    await fetchAnalytics();
    showToast("Alerts refreshed");
  };

  // Initial data fetch
  useEffect(() => {
    fetchAlerts();
    fetchAnalytics();
    fetchBroadcasts();
    
    const interval = setInterval(() => {
      fetchAlerts();
      fetchAnalytics();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-600 text-white antialiased">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed inset-x-0 top-4 flex justify-center px-4 z-50">
          <div className="bg-white text-slate-800 rounded-xl shadow-lg px-4 py-3 text-sm font-medium animate-pulse">
            {toast.message}
          </div>
        </div>
      )}

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-7xl space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-white/15 border border-white/20 grid place-items-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-3Z" stroke="white" strokeWidth="1.5"/>
                  <path d="M12 12l4-1.5L14.5 15 10 16.5 12 12Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-semibold leading-tight">SafarSecure</h1>
                <p className="text-white/80 text-sm">Authority Dashboard</p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="rounded-xl bg-white/15 text-white px-4 py-2 font-medium hover:bg-white/25 active:scale-[0.98] transition"
            >
              ← Back
            </button>
          </div>

          {/* Main Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 border border-white/15 space-y-8">
            {/* Analytics + Tourist Verification */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Analytics */}
              <section className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/15 p-6 space-y-4 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Analytics</h2>
                  <span className="bg-gradient-to-r from-white/20 to-white/10 px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                    Live Data
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-white/10 border border-white/15 p-4">
                    <p className="text-sm text-white/80">Total Alerts</p>
                    <p className="text-2xl font-bold mt-1">{stats.total || 0}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-4">
                    <p className="text-sm text-white/80">Resolved</p>
                    <p className="text-2xl font-bold mt-1">{stats.resolved || 0}</p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-4">
                    <p className="text-sm text-white/80">Pending</p>
                    <p className="text-2xl font-bold mt-1">{stats.pending || 0}</p>
                  </div>
                </div>
              </section>

              {/* Tourist Verification */}
              <section className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/15 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Tourist Verification</h2>
                  <span className="bg-gradient-to-r from-white/20 to-white/10 px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                    Live
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm text-white/90">Search by Email or PNR</label>
                    <div className="flex gap-2">
                      <input
                        value={verifyInput}
                        onChange={(e) => setVerifyInput(e.target.value)}
                        placeholder="e.g., alex@example.com or ABC123"
                        className="flex-1 rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-4 py-3 outline-none focus:ring-4 ring-indigo-300 transition"
                        onKeyPress={(e) => e.key === 'Enter' && searchTourist()}
                      />
                      <button
                        onClick={searchTourist}
                        disabled={loading.verify}
                        className="rounded-xl bg-white text-indigo-700 px-4 py-3 font-semibold hover:bg-white/90 active:scale-[0.98] transition disabled:opacity-60"
                      >
                        {loading.verify ? "..." : "Search"}
                      </button>
                    </div>
                  </div>

                  {verifyResult && (
                    <div className="rounded-xl bg-white/10 border border-white/15 p-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm text-white/80">Tourist</p>
                          <p className="font-semibold">{verifyResult.name || verifyResult.email}</p>
                          <p className="text-sm text-white/80">{verifyResult.email}</p>
                          <p className="text-sm text-white/80">ID: {verifyResult.id}</p>
                        </div>
                        <div className="text-right space-y-2">
                          <span className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-lg bg-white/10 border border-white/20">
                            <span className={`w-2 h-2 rounded-full ${verifyResult.verified ? 'bg-emerald-300' : 'bg-amber-300'}`}></span>
                            {verifyResult.verified ? 'Verified' : 'Pending'}
                          </span>
                          {!verifyResult.verified && (
                            <button
                              onClick={() => verifyTourist(verifyResult.id)}
                              disabled={loading.verify}
                              className="block rounded-xl bg-emerald-500 text-white px-4 py-2 font-semibold hover:bg-emerald-400 active:scale-[0.98] transition disabled:opacity-60"
                            >
                              {loading.verify ? "..." : "Verify"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {errors.verify && (
                    <p className="text-sm text-red-200 bg-red-500/15 border border-red-400/40 rounded-lg px-3 py-2">
                      {errors.verify}
                    </p>
                  )}
                </div>
              </section>
            </div>

            {/* Alerts + Broadcasts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Alerts */}
              <section className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/15 p-6 space-y-4 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Live Alerts</h2>
                  <div className="flex items-center gap-2">
                    <span className="bg-gradient-to-r from-white/20 to-white/10 px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                      {alerts.length}
                    </span>
                    <button
                      onClick={refreshAlerts}
                      disabled={loading.alerts}
                      className="rounded-xl bg-white/15 text-white px-3 py-2 text-sm font-medium hover:bg-white/25 active:scale-[0.98] transition disabled:opacity-60"
                    >
                      {loading.alerts ? "..." : "Refresh"}
                    </button>
                  </div>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {alerts.length === 0 ? (
                    <p className="text-center text-white/70 py-8">No alerts at the moment</p>
                  ) : (
                    alerts
                      .sort((a, b) => new Date(b.createdAt || b.timestamp) - new Date(a.createdAt || a.timestamp))
                      .map((alert) => (
                        <div key={alert.id} className="rounded-xl bg-white/10 border border-white/15 p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 rounded bg-white/10 text-xs font-semibold ${
                                  alert.type === 'PANIC' ? 'text-red-200' : 'text-amber-200'
                                }`}>
                                  {alert.type || 'Alert'}
                                </span>
                                <span className="text-xs text-white/70">
                                  {timeAgo(alert.createdAt || alert.timestamp || Date.now())}
                                </span>
                              </div>
                              <p className="mt-2 font-medium">{alert.message}</p>
                              <p className="text-sm text-white/80 mt-1">
                                Tourist #{alert.touristId} — Location: {alert.latitude}, {alert.longitude}
                              </p>
                            </div>
                            <div className="text-right space-y-2">
                              <span className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-lg bg-white/10 border border-white/20">
                                <span className={`w-2 h-2 rounded-full ${alert.resolved ? 'bg-emerald-300' : 'bg-amber-300'}`}></span>
                                {alert.resolved ? 'Resolved' : 'Open'}
                              </span>
                              {!alert.resolved && (
                                <button
                                  onClick={() => resolveAlert(alert.id)}
                                  disabled={loading.resolve === alert.id}
                                  className="rounded-xl bg-emerald-500 text-white px-4 py-2 font-semibold hover:bg-emerald-400 active:scale-[0.98] transition disabled:opacity-60"
                                >
                                  {loading.resolve === alert.id ? "..." : "Resolve"}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </section>

              {/* Broadcasts */}
              <section className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/15 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Broadcasts</h2>
                  <button
                    onClick={fetchBroadcasts}
                    className="rounded-xl bg-white/15 text-white px-3 py-2 text-sm font-medium hover:bg-white/25 active:scale-[0.98] transition"
                  >
                    Refresh
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-sm text-white/90">Title</label>
                    <input
                      value={newBroadcast.title}
                      onChange={(e) => setNewBroadcast(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Weather Advisory"
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm text-white/90">Message</label>
                    <textarea
                      rows={3}
                      value={newBroadcast.message}
                      onChange={(e) => setNewBroadcast(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Short message for all tourists..."
                      className="w-full rounded-xl bg-white/95 text-slate-800 placeholder-slate-400 px-3 py-2 outline-none focus:ring-4 ring-indigo-300 transition"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={createBroadcast}
                      disabled={loading.broadcast}
                      className="rounded-xl bg-indigo-500 text-white px-4 py-2 font-semibold hover:bg-indigo-400 active:scale-[0.98] transition disabled:opacity-60"
                    >
                      {loading.broadcast ? "Sending..." : "Send Broadcast"}
                    </button>
                  </div>
                  {errors.broadcast && (
                    <p className="text-sm text-red-200 bg-red-500/15 border border-red-400/40 rounded-lg px-3 py-2">
                      {errors.broadcast}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-2 max-h-64 overflow-y-auto">
                  {broadcasts.length === 0 ? (
                    <p className="text-sm text-white/70">No broadcasts yet.</p>
                  ) : (
                    broadcasts
                      .sort((a, b) => new Date(b.createdAt || b.timestamp) - new Date(a.createdAt || a.timestamp))
                      .map((broadcast) => (
                        <div key={broadcast.id} className="rounded-xl bg-white/10 border border-white/15 p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold">{broadcast.title}</p>
                              <p className="text-sm text-white/80 mt-1">{broadcast.message}</p>
                              <p className="text-xs text-white/60 mt-1">
                                {timeAgo(broadcast.createdAt || broadcast.timestamp || Date.now())}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </section>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-white/80 text-xs">
            © {new Date().getFullYear()} SafarSecure — Authority Dashboard
          </div>
        </div>
      </div>
    </div>
  );
}