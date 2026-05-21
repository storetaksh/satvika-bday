"use client";

import React, { useState, useEffect } from 'react';

export default function RSVPForm({ weddingData }: { weddingData: any }) {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    let message = "";
    if (attendance === "yes") {
      message = `Hi! I'm delighted to confirm my presence for Kaushiki Satvika's Birthday Celebration. 🎉\nWarm regards,\n${name}`;
    } else {
      message = `Hi! Thank you so much for the invitation. Unfortunately, I won't be able to attend Kaushiki Satvika's Birthday Celebration.\nWith best wishes,\n${name}`;
    }

    const phoneNumber = weddingData?.contact?.whatsapp || "919097785207";
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    setWhatsappUrl(url);
    setIsRedirecting(true);
    setCountdown(3);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRedirecting && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isRedirecting && countdown === 0) {
      window.open(whatsappUrl, '_blank');
      setIsRedirecting(false); // Reset after opening
    }
    return () => clearTimeout(timer);
  }, [isRedirecting, countdown, whatsappUrl]);

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-white/40 border border-[#c69a53]/30 rounded-xl backdrop-blur-md shadow-lg relative overflow-hidden">
      {isRedirecting && (
        <div className="absolute inset-0 z-50 bg-white/95 flex flex-col items-center justify-center p-6 text-center transition-all duration-500">
          <div className="w-12 h-12 rounded-full border-4 border-[#c69a53]/30 border-t-[#c69a53] animate-spin mb-4"></div>
          <h3 className="font-serif text-[#9c2b2e] text-xl font-bold mb-2">Sending RSVP...</h3>
          <p className="font-sans text-stone-600 text-sm mb-6">Redirecting to WhatsApp in <span className="font-bold text-[#9c2b2e] text-lg">{countdown}</span>...</p>
          <button 
            onClick={() => {
              window.open(whatsappUrl, '_blank');
              setIsRedirecting(false);
            }}
            className="px-6 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold bg-[#25D366] text-white hover:bg-[#1ebd5a] transition-colors shadow-md"
          >
            Open WhatsApp Now
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label className="block text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase mb-2 text-[#9c2b2e] font-bold">Your Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-white/50 border border-[#c69a53]/40 rounded-lg px-4 py-3 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#c69a53]/50 transition-all font-sans text-sm shadow-inner"
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label className="block text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase mb-2 text-[#9c2b2e] font-bold">Will you attend?</label>
          <div className="relative">
            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className="w-full bg-white/50 border border-[#c69a53]/40 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#c69a53]/50 transition-all appearance-none font-sans text-sm shadow-inner"
            >
              <option value="yes">Joyfully Accept</option>
              <option value="no">Regretfully Decline</option>
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-[#c69a53]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="w-full mt-6 bg-gradient-to-r from-[#9c2b2e] to-[#7a2224] text-white hover:from-[#802225] hover:to-[#5e191b] rounded-lg py-3.5 uppercase tracking-[0.2em] font-bold text-[10px] md:text-xs transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>Send RSVP</span>
        </button>
      </form>
    </div>
  );
}
