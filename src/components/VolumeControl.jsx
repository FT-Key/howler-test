export default function VolumeControl({ volume, setVolume, style }) {
  const handleMouseDown = (e) => {
    const slider = e.currentTarget;
    const bar = slider.parentElement;

    const onMove = (eMove) => {
      const rect = bar.getBoundingClientRect();
      let newVolume = (eMove.clientX - rect.left) / rect.width;
      newVolume = Math.min(Math.max(newVolume, 0), 1);
      setVolume(newVolume);
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <div id="volume" className="fadeout" style={style}>
      <div id="barEmpty" className="bar"></div>
      <div
        id="barFull"
        className="bar"
        style={{ width: `${volume * 100}%` }}
      ></div>
      <div
        id="sliderBtn"
        style={{ left: `calc(${volume * 100}% - 25px)` }}
        onMouseDown={handleMouseDown}
      ></div>
    </div>
  );
}
