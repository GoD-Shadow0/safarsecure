import React, { useState } from "react";

export default function EmergencyPage({ token, onBack }) {
  const API = import.meta.env.VITE_API_URL;
  const [type, setType] = useState("Theft");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sendAlert = async () => {
    if (!message.trim()) {
      alert("Please describe the problem");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/api/alerts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type,
          message,
          latitude: 13.0827, // 👈 can replace with real geolocation later
          longitude: 80.2707,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("🚨 Emergency alert sent successfully!");
        onBack();
      } else {
        alert(`❌ Failed: ${data.message}`);
      }
    } catch (err) {
      console.error("❌ Alert error:", err);
      alert("❌ Failed to send alert");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>🚨 Emergency Alert</h2>
      <label>Type of Emergency</label>
      <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: "100%", padding: "8px", margin: "10px 0" }}>
        <option>Theft</option>
        <option>Medical</option>
        <option>Lost</option>
        <option>Accident</option>
        <option>Other</option>
      </select>

      <label>Short Description</label>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Describe the issue..."
        style={{ width: "100%", padding: "8px", height: "80px", marginBottom: "15px" }}
      />

      <button onClick={sendAlert} disabled={loading} style={{
        padding: "12px",
        background: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "6px",
        width: "100%",
        cursor: "pointer"
      }}>
        {loading ? "Sending..." : "🚨 Send Alert"}
      </button>

      <button onClick={onBack} style={{
        marginTop: "10px",
        padding: "10px",
        width: "100%",
        border: "1px solid #ccc",
        borderRadius: "6px",
        background: "white",
        cursor: "pointer"
      }}>
        ← Back
      </button>
    </div>
  );
}
