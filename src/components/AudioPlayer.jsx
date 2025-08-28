"use client";

import { useState, useRef, useEffect } from "react";
import Waveform from "./Waveform";
import PlayerInfo from "./PlayerInfo";
import Controls from "./Controls";
import Playlist from "./Playlist";
import VolumeControl from "./VolumeControl";
import "./AudioPlayer.css";

const tracks = [
  { id: 1, title: "Deftones - Change", url: "/tracks/song1.mp3" },
  { id: 2, title: "Nirvana - Smells like teen spirit", url: "/tracks/song2.mp3" },
  { id: 3, title: "SOAD - Toxicity", url: "/tracks/song3.mp3" },
];

export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentTrack = tracks[currentTrackIndex] || tracks[0];

  // Cambiar de track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = currentTrack.url;
    audio.load();
    setProgress(0);

    if (isPlaying) {
      audio.play().catch((err) => console.warn("No se pudo reproducir el audio:", err));
    }
  }, [currentTrackIndex, isPlaying]);

  // Ajustar volumen
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;

    // Ocultar slider automáticamente después de ajustar
    if (showVolume) {
      const timer = setTimeout(() => setShowVolume(false), 1500); // 1.5s luego de cambiar
      return () => clearTimeout(timer);
    }
  }, [volume]);

  // Actualizar progress
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (!audio.duration) return;
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch((err) => console.warn(err));
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev === 0 ? tracks.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const selectTrack = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setShowPlaylist(false);
  };

  return (
    <div className="playerWrapper">
      <PlayerInfo track={currentTrack} audioRef={audioRef} />

      <Controls
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextTrack={nextTrack}
        prevTrack={prevTrack}
        showPlaylist={() => setShowPlaylist((prev) => !prev)}
        showVolume={() => setShowVolume((prev) => !prev)}
      />

      <Waveform
        progress={progress}
        onSeek={(p) => {
          const audio = audioRef.current;
          if (!audio || !audio.duration) return;
          audio.currentTime = (p / 100) * audio.duration;
        }}
        isPlaying={isPlaying}
      />

      {showPlaylist && <Playlist tracks={tracks} selectTrack={selectTrack} />}

      {showVolume && (
        <VolumeControl
          volume={volume}
          setVolume={setVolume}
          style={{ display: "block" }}
        />
      )}

      <audio ref={audioRef} preload="auto" />
    </div>
  );
}
