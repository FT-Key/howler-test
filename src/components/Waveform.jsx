"use client";

import { useEffect, useRef } from "react";
import SiriWave from "siriwave";

export default function Waveform({ progress, onSeek, isPlaying }) {
  const waveRef = useRef(null);
  const siriRef = useRef(null);

  const handleClick = (e) => {
    if (!onSeek) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const p = ((e.clientX - rect.left) / rect.width) * 100;
    onSeek(p);
  };

  useEffect(() => {
    if (waveRef.current && !siriRef.current) {
      // Inicializamos SiriWave
      siriRef.current = new SiriWave({
        container: waveRef.current,
        width: waveRef.current.clientWidth,
        height: 80,
        style: "ios",
        color: "#fff",
        amplitude: 1,
        speed: 0.1,
        autostart: false, // NO iniciar automáticamente
      });
    }
  }, []);

  // Controlar la animación según isPlaying
  useEffect(() => {
    if (!siriRef.current) return;
    if (isPlaying) {
      siriRef.current.start();
    } else {
      siriRef.current.stop();
    }
  }, [isPlaying]);

  return (
    <div
      ref={waveRef}
      onClick={handleClick}
      style={{
        width: "100%",
        height: "80px",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Barra de progreso */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: `${progress}%`,
          background: "rgba(255,255,255,0.2)",
          pointerEvents: "none",
        }}
      ></div>
    </div>
  );
}
