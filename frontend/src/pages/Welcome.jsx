import React from 'react';

export default function Welcome({ onChoose }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white antialiased">
      <style dangerouslySetInnerHTML={{__html: `
        .fade-in { animation: fadeIn 500ms ease-out both; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px) scale(0.99); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(16px);
          border-radius: 1rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 2rem;
        }
        .center {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .card h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: white;
        }
        .card button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.75rem;
          font-weight: 600;
          padding: 0.75rem 1.25rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
          font-size: 0.875rem;
          min-width: 140px;
        }
        .card button:first-of-type {
          background: white;
          color: #4338ca;
        }
        .card button:first-of-type:hover {
          background: rgba(255, 255, 255, 0.9);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
        }
        .card button:first-of-type:active {
          transform: scale(0.98);
        }
        .card button:last-of-type {
          background: #6366f1;
          color: white;
        }
        .card button:last-of-type:hover {
          background: #818cf8;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.15);
        }
        .card button:last-of-type:active {
          transform: scale(0.98);
        }
        @media (max-width: 640px) {
          .button-container {
            flex-direction: column !important;
          }
          .card button {
            width: 100%;
          }
        }
      `}} />
      
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* App Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 border border-white/15 fade-in">
            <header className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center">
                {/* Simple lock+compass style icon */}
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
                <p className="text-white/80 text-sm">Simple, secure access</p>
              </div>
            </header>

            <div className="card center">
              <h2>Welcome to SafarSecure</h2>
              <p className="text-white/90 mb-6">Choose an option to continue.</p>
              <div className="button-container" style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button onClick={() => onChoose('register')}>New User</button>
                <button onClick={() => onChoose('login')}>Already Registered</button>
              </div>
            </div>
          </div>

          {/* Footer mini */}
        </div>
      </div>
    </div>
  );
}