
import React, { useEffect, useRef, useState } from 'react';

const CameraDisplay: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' }, 
          audio: false 
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Gagal mengakses kamera:", err);
        setError("Izin kamera diperlukan untuk berbagi momen ❤️");
      }
    }

    setupCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-full aspect-square max-w-sm overflow-hidden rounded-[2rem] border-8 border-rose-200 shadow-2xl bg-black">
        {error ? (
          <div className="flex items-center justify-center h-full p-6 text-center text-rose-300 font-medium bg-rose-900/20">
            {error}
          </div>
        ) : (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 border-[16px] border-rose-100/20 pointer-events-none rounded-[1.5rem]"></div>
      </div>
      <p className="text-sm text-rose-600 font-medium italic">"Melihat senyummu adalah bahagiaku"</p>
    </div>
  );
};

export default CameraDisplay;
