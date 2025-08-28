import { useEffect, useState } from "react";

export default function PlayerInfo({ track, audioRef }) {
  const [duration, setDuration] = useState("0:00");
  const [current, setCurrent] = useState("0:00");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const formatTime = (s) => `${Math.floor(s / 60)}:${("0" + Math.floor(s % 60)).slice(-2)}`;

    const updateTime = () => {
      setCurrent(formatTime(audio.currentTime));
      setDuration(formatTime(audio.duration || 0));
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateTime);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateTime);
    };
  }, [audioRef]);

  return (
    <div id="title">
      <span id="track">{track.title}</span>
      <div id="timer">{current}</div>
      <div id="duration">{duration}</div>
    </div>
  );
}
