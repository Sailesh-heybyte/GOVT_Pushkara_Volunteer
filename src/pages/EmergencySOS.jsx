import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import { emergencyChime } from "@/utils/audio";
import apEmblem from "@/assets/ap-emblem.svg";
import mapImage from "@/assets/map.png";

function EmergencySOS() {
  const [isSOS, setIsSOS] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [visualPulse, setVisualPulse] = useState(false);

  // Exact coordinates decoded from the system tracking logs
  const pilgrimLatitude = 16.9890;
  const pilgrimLongitude = 81.7820;

  // Handles deep linking directly into the device's native Google Maps app
  const handleGetDirections = () => {
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${pilgrimLatitude},${pilgrimLongitude}`;
    window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    if (isSOS && !isAccepted) {
      emergencyChime.start(() => {
        setVisualPulse(true);
        const timer = setTimeout(() => setVisualPulse(false), 300);
        return () => clearTimeout(timer);
      });
    } else {
      emergencyChime.stop();
    }

    return () => emergencyChime.stop();
  }, [isSOS, isAccepted]);

  const triggerMockSOS = () => {
    setIsSOS(true);
    setIsAccepted(false);
  };

  const handleAccept = () => {
    setIsAccepted(true);
    emergencyChime.stop();
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  const resetSimulator = () => {
    setIsSOS(false);
    setIsAccepted(false);
  };

  const handleHeaderBack = () => {
    if (isAccepted) {
      setIsAccepted(false);
    } else if (isSOS) {
      setIsSOS(false);
    }
  };

  return (
    <div className="w-full h-[100dvh] flex flex-col overflow-hidden bg-[#f4f7fa] select-none antialiased font-sans relative">
      {/* Immersive Edge Alert Pulse */}
      {isSOS && !isAccepted && (
        <div
          className={clsx(
            "absolute inset-0 border-[12px] pointer-events-none transition-all duration-300 z-50",
            visualPulse ? "border-red-600/100 shadow-[inset_0_0_40px_rgba(220,38,38,0.5)]" : "border-red-600/30"
          )}
        />
      )}

      {/* Fixed Top Header */}
      <header className="sticky top-0 left-0 right-0 z-50 w-full bg-white border-b border-slate-200/80 px-5 pt-[calc(env(safe-area-inset-top)+12px)] pb-3.5 flex items-center gap-3 shrink-0">
        {/* Left Action Button (Menu or Back Arrow) */}
        {isSOS ? (
          <button
            onClick={handleHeaderBack}
            className="w-12 h-12 bg-[#f4f6f9] hover:bg-[#e9ecf0] rounded-[18px] flex items-center justify-center transition-colors active:scale-95 shrink-0"
            aria-label="Go Back"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        ) : (
          <button
            className="w-12 h-12 bg-[#f4f6f9] hover:bg-[#e9ecf0] rounded-[18px] flex items-center justify-center transition-colors active:scale-95 shrink-0"
            aria-label="Menu"
          >
            <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}

        {/* Emblem */}
        <img
          src={apEmblem}
          alt="Government of Andhra Pradesh Emblem"
          className="w-12 h-12 object-contain shrink-0"
        />

        {/* Title & Subtitle */}
        <div className="flex flex-col min-w-0">
          <h1 className="text-[20px] font-bold text-[#0c2440] leading-none tracking-tight">
            AP Pushkara Volunteer
          </h1>
          <span className="text-[10px] font-extrabold text-[#5a718f] tracking-wider uppercase mt-1 leading-none">
            GOVERNMENT OF ANDHRA PRADESH
          </span>
        </div>
      </header>

      {/* STATE 0: IDLE MONITORING TERMINAL */}
      {!isSOS && (
        <div className="flex-1 flex flex-col overflow-hidden bg-white">
          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 border border-slate-200 text-slate-400">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">AP Pushkara Volunteer</h2>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              Testing-Phase
            </p>
          </div>

          {/* Docked Action Footer */}
          <div className="sticky bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 p-4 pb-[calc(env(safe-area-inset-bottom)+16px)] shrink-0">
            <button
              onClick={triggerMockSOS}
              className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all duration-200 active:scale-95 shadow-lg shadow-red-600/20"
            >
              Simulate Incoming SOS Alert
            </button>
          </div>
        </div>
      )}

      {/* STATE 1: INCOMING SOS DISPATCH SCREEN */}
      {isSOS && !isAccepted && (
        <div className="flex-1 flex flex-col overflow-hidden bg-white">
          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto flex flex-col">
            <div>
              <div className="bg-red-600 h-2 w-full" />
              <div className="flex items-center justify-center gap-2 py-3 border-b border-slate-100">
                <div className="h-[1px] w-8 bg-red-400" />
                <span className="text-[11px] font-black tracking-widest text-red-600 uppercase">
                  TOP-PRIORITY · IMMEDIATE RESPONSE
                </span>
                <div className="h-[1px] w-8 bg-red-400" />
              </div>
            </div>

            <div className="px-5 py-6 flex-1 flex flex-col justify-top">
              <div className="border border-indigo-100 bg-[#f8faff] rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#4a63b3] flex items-center justify-center text-white font-bold text-base tracking-wider shadow-sm">
                      RK
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1e2a53]">Ravi Kumar</h3>
                      <span className="inline-block px-2 py-0.5 bg-slate-200/70 text-[#4a63b3] text-[11px] font-bold rounded-md mt-0.5">
                        PG-2027-04821
                      </span>
                    </div>
                  </div>
                  <div className="bg-red-600 text-white px-3 py-1.5 rounded-xl flex items-center gap-1 text-xs font-black tracking-wider system-alert">
                    SOS
                  </div>
                </div>

                <div className="py-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="text-rose-500 mt-0.5 shrink-0">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase font-bold tracking-wider text-slate-400">Location</h4>
                      <p className="text-sm font-bold text-slate-700 leading-tight">Ghat Rd, near Pushkar Ghat 4, Rajahmundry</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="text-slate-500 mt-0.5 shrink-0">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase font-bold tracking-wider text-slate-400">Triggered</h4>
                      <p className="text-sm font-bold text-slate-600">Just now · 10:34 AM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="text-indigo-500 mt-0.5 shrink-0">
                      <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.128l1.41-.513M5.106 17.785l1.15-.827m11.379-8.16l1.15-.827M8.14 21.27l.707-1.03m7.430-10.825l.707-1.03M12 3v1.5m0 15V21m4.743-10l-1.149.827M7.63 19.102l-1.15.828m8.38-14.807l-.707 1.03M9.797 19.943l-.707 1.03" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase font-bold tracking-wider text-slate-400">Emergency type</h4>
                      <p className="text-sm font-bold text-red-600">Generic SOS</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="bg-[#eef9f1] border border-[#d2f0da] rounded-2xl p-3 text-center">
                    <span className="text-2xl font-black text-[#1b7333] block">120m</span>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Distance</span>
                  </div>
                  <div className="bg-[#fff9ec] border border-[#fbe9c7] rounded-2xl p-3 text-center">
                    <span className="text-2xl font-black text-[#d97706] block">~2 min</span>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Est. arrival</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Docked Action Footer */}
          <div className="sticky bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 p-4 pb-[calc(env(safe-area-inset-bottom)+16px)] shrink-0">
            <SwipeToAccept onSwipeComplete={handleAccept} />
          </div>
        </div>
      )}

      {/* STATE 2: ACTIVE EN ROUTE TRACKING */}
      {isSOS && isAccepted && (
        <div className="flex-1 flex flex-col overflow-hidden bg-[#f4f7fa]">
          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto flex flex-col">
            {/* Tracking Status Header */}
            <div className="bg-[#1d3b6a] text-white p-4 flex items-center justify-between shadow-md shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-[#f59e0b] p-2 rounded-xl transform rotate-45 text-white shadow-inner shrink-0">
                  <svg className="w-4 h-4 fill-current transform -rotate-45" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-sm font-black tracking-wider uppercase">En Route to Pilgrim</h2>
                  <p className="text-[11px] text-slate-300 font-medium">Live tracking active</p>
                </div>
              </div>
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse border border-emerald-400 shadow-sm" />
            </div>

            {/* Live Tracking Map Component */}
            <div className="h-48 w-full overflow-hidden border-b border-slate-300 shrink-0 relative bg-slate-100">
              <img
                src={mapImage}
                alt="Live Tracking Map"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Core Action Workspace */}
            <div className="p-4 space-y-3.5">
              <button
                onClick={handleGetDirections}
                className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2.5 transition-all duration-150 active:scale-[0.98] shadow-md shadow-blue-600/20 text-sm border border-blue-500"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                Get Directions (Open Google Maps)
              </button>

              {/* Real-time Telemetry Metrics Dashboard */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-1.5 mb-3 text-slate-400">
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-[10px] uppercase font-black tracking-widest">Live Tracking</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-100 text-center">
                  <div>
                    <span className="text-2xl font-black text-[#d97706] block">~2 min</span>
                    <span className="text-[11px] font-bold text-slate-400">min ETA</span>
                  </div>
                  <div>
                    <span className="text-2xl font-black text-[#1b7333] block">850 metres</span>
                    <span className="text-[11px] font-bold text-slate-400">Distance</span>
                  </div>
                </div>
              </div>

              {/* Verification Details */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#4a63b3] flex items-center justify-center text-white font-bold text-sm">
                      RK
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">Ravi Kumar</h3>
                      <span className="text-[11px] text-slate-400 font-mono">PG-2027-04821</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-orange-50 text-orange-600 border border-orange-100 text-[10px] font-black rounded-md tracking-wider">
                    ACTIVE SOS
                  </span>
                </div>
                <div className="bg-[#f0f4f9] border border-slate-100 rounded-xl p-3 flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-slate-400 shrink-0 mt-0.5 fill-current" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-xs text-slate-600 font-bold leading-tight">
                    Ghat Rd, near Pushkar Ghat 4, Rajahmundry
                  </p>
                </div>
              </div>

              {/* Secondary Utility Controls */}
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-[#edf2fa] hover:bg-[#deebf7] border border-indigo-100 text-[#2a52be] font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-sm shadow-sm">
                  Call Pilgrim
                </button>
                <button className="bg-[#fff7ed] hover:bg-[#ffedd5] border border-amber-100 text-[#c2410c] font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 text-sm shadow-sm">
                  Escalate
                </button>
              </div>
            </div>
          </div>

          {/* Docked Action Footer */}
          <div className="sticky bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 p-4 pb-[calc(env(safe-area-inset-bottom)+16px)] shrink-0">
            <button
              onClick={resetSimulator}
              className="w-full bg-[#1b5e20] hover:bg-[#144718] text-white py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] shadow-md"
            >
              I've Arrived at Pilgrim
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmergencySOS;

const SwipeToAccept = ({ onSwipeComplete }) => {
  const containerRef = useRef(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const getEventX = (e) => {
    return e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleStart = (e) => {
    setIsDragging(true);
    startXRef.current = getEventX(e);
  };

  const handleMove = (e) => {
    if (!isDragging) return;
    const currentX = getEventX(e);
    const deltaX = currentX - startXRef.current;
    
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const handleWidth = 48; // w-12 is 48px
      const maxDragX = containerWidth - handleWidth - 8; // margins (left-1, etc.)
      
      const newDragX = Math.max(0, Math.min(deltaX, maxDragX));
      setDragX(newDragX);
    }
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const handleWidth = 48;
      const maxDragX = containerWidth - handleWidth - 8;
      
      if (dragX >= maxDragX * 0.9) {
        setDragX(maxDragX);
        onSwipeComplete();
      } else {
        setDragX(0);
      }
    }
  };

  useEffect(() => {
    if (isDragging) {
      const onMove = (e) => handleMove(e);
      const onEnd = () => handleEnd();
      
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onEnd);
      window.addEventListener("touchmove", onMove);
      window.addEventListener("touchend", onEnd);
      
      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onEnd);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchend", onEnd);
      };
    }
  }, [isDragging, dragX]);

  const containerWidth = containerRef.current ? containerRef.current.clientWidth : 300;
  const handleWidth = 48;
  const maxDrag = containerWidth - handleWidth - 8;
  const opacity = 1 - (dragX / (maxDrag || 1));

  return (
    <div 
      ref={containerRef}
      className="w-full h-14 bg-red-50 border border-red-200 rounded-2xl relative flex items-center justify-center overflow-hidden select-none"
    >
      <div 
        className="absolute left-0 top-0 bottom-0 bg-red-100/60 pointer-events-none"
        style={{ width: `${dragX + handleWidth + 4}px` }}
      />
      
      <span 
        className="text-red-700 font-bold text-sm tracking-wide pointer-events-none z-10 select-none transition-opacity duration-75"
        style={{ opacity }}
      >
        Swipe to Accept & Navigate
      </span>

      <div
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        className="absolute left-1 top-1 bottom-1 w-12 bg-red-600 hover:bg-red-700 rounded-xl flex items-center justify-center cursor-grab active:cursor-grabbing shadow-md text-white z-20 transition-transform duration-75 ease-out select-none"
        style={{ transform: `translateX(${dragX}px)` }}
      >
        <svg className="w-5 h-5 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};