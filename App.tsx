import React, { useState, useEffect, useRef } from 'react';
import { generateRomanticMessage } from './services/geminiService.ts';
import MapDisplay from './components/MapDisplay.tsx';
import CameraDisplay from './components/CameraDisplay.tsx';
import { LocationData } from './types.ts';

const App: React.FC = () => {
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [romanticQuote, setRomanticQuote] = useState<string>("Memuat cinta...");
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'moments' | 'notes'>('home');
  const [isLoading, setIsLoading] = useState(false);
  
  // State untuk mode rahasia
  const [isSecretMode, setIsSecretMode] = useState(false);
  const clickCount = useRef(0);
  const lastClickTime = useRef(0);

  const handleSecretTrigger = () => {
    const now = Date.now();
    if (now - lastClickTime.current < 500) {
      clickCount.current += 1;
    } else {
      clickCount.current = 1;
    }
    lastClickTime.current = now;

    if (clickCount.current >= 5) {
      setIsSecretMode(!isSecretMode);
      clickCount.current = 0;
      // Berikan feedback getaran kecil jika didukung
      if (navigator.vibrate) navigator.vibrate(50);
    }
  };

  const fetchQuote = async () => {
    setIsLoading(true);
    const quote = await generateRomanticMessage();
    setRomanticQuote(quote);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchQuote();
    
    if ("geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            timestamp: position.timestamp
          });
        },
        (error) => console.error("Error watching location:", error),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Header - Area pemicu rahasia */}
      <header 
        className="p-6 text-center bg-white border-b border-rose-100 cursor-pointer select-none active:bg-rose-50 transition-colors"
        onClick={handleSecretTrigger}
      >
        <h1 className="romantic-font text-4xl text-rose-600 font-bold">EternalBond</h1>
        <p className={`text-[10px] mt-1 uppercase tracking-widest font-semibold transition-colors ${isSecretMode ? 'text-rose-600' : 'text-rose-400'}`}>
          {isSecretMode ? 'Mode Terkoneksi Aktif' : 'Terkoneksi Dalam Cinta'}
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 pb-28">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-rose-100 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <svg className="w-20 h-20 text-rose-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <p className="romantic-font text-2xl text-rose-800 leading-relaxed mb-6 italic">
                "{romanticQuote}"
              </p>
              <button 
                onClick={fetchQuote}
                disabled={isLoading}
                className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 disabled:opacity-50 shadow-md"
              >
                {isLoading ? 'Mengirim Cinta...' : 'Pesan Baru Untukmu'}
              </button>
            </div>

            <div className="bg-rose-100 rounded-2xl p-4 flex items-center space-x-4 border border-rose-200">
              <div className="w-12 h-12 rounded-full bg-rose-400 border-2 border-white flex-shrink-0 flex items-center justify-center text-white font-bold shadow-inner text-xl">I</div>
              <div>
                <p className="text-sm font-bold text-rose-900 leading-tight">Istri Tercinta</p>
                <p className="text-xs text-rose-700">Status: {currentLocation ? 'Terhubung' : 'Mencari Sinyal...'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Lokasi - Hanya bisa diakses jika mode rahasia aktif */}
        {activeTab === 'map' && isSecretMode && (
          <div className="space-y-4 animate-in slide-in-from-right duration-300">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Jejak Langkah Cinta
            </h2>
            <MapDisplay location={currentLocation} />
            <div className="bg-white p-4 rounded-xl shadow-sm border border-rose-100 text-center">
              <p className="text-xs text-gray-400">Lokasi diperbarui secara otomatis secara real-time</p>
            </div>
          </div>
        )}

        {/* Tab Momen - Hanya bisa diakses jika mode rahasia aktif */}
        {activeTab === 'moments' && isSecretMode && (
          <div className="space-y-4 animate-in slide-in-from-bottom duration-300">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Momen Bersama (Live Cam)
            </h2>
            <CameraDisplay />
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-4 animate-in slide-in-from-left duration-300">
            <h2 className="text-lg font-bold text-gray-800">Catatan Hati</h2>
            <div className="space-y-3">
              <div className="flex justify-start">
                <div className="max-w-[80%] p-3 rounded-2xl shadow-sm bg-white text-gray-800 border border-rose-100 rounded-tl-none">
                  <p className="text-sm">Jangan lupa makan siang ya sayang ❤️</p>
                  <span className="text-[10px] mt-1 block text-gray-400">10:30</span>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[80%] p-3 rounded-2xl shadow-sm bg-rose-500 text-white rounded-tr-none">
                  <p className="text-sm">Iya sayang, kamu juga ya. Hati-hati di jalan.</p>
                  <span className="text-[10px] mt-1 block text-rose-200">10:45</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation - Dinamis berdasarkan isSecretMode */}
      <nav className="fixed bottom-4 left-4 right-4 max-w-md mx-auto bg-white/95 backdrop-blur-md border border-rose-100 rounded-2xl shadow-2xl flex justify-around p-3 z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center space-y-1 ${activeTab === 'home' ? 'text-rose-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          <span className="text-[10px] font-bold">Beranda</span>
        </button>
        
        {isSecretMode && (
          <>
            <button onClick={() => setActiveTab('map')} className={`flex flex-col items-center space-y-1 ${activeTab === 'map' ? 'text-rose-600' : 'text-gray-400'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <span className="text-[10px] font-bold">Lokasi</span>
            </button>
            <button onClick={() => setActiveTab('moments')} className={`flex flex-col items-center space-y-1 ${activeTab === 'moments' ? 'text-rose-600' : 'text-gray-400'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              <span className="text-[10px] font-bold">Momen</span>
            </button>
          </>
        )}

        <button onClick={() => setActiveTab('notes')} className={`flex flex-col items-center space-y-1 ${activeTab === 'notes' ? 'text-rose-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
          <span className="text-[10px] font-bold">Pesan</span>
        </button>
      </nav>
    </div>
  );
};

export default App;