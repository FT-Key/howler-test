export default function Controls({ isPlaying, togglePlay, nextTrack, prevTrack, showPlaylist, showVolume }) {
  return (
    <div className="controlsOuter">
      <div className="controlsInner">
        {/* Loading */}
        <div id="loading"></div>

        {/* Botones play/pause */}
        <div
          id="playBtn"
          className="btn"
          onClick={togglePlay}
          style={{ display: isPlaying ? "none" : "block" }}
        ></div>
        <div
          id="pauseBtn"
          className="btn"
          onClick={togglePlay}
          style={{ display: isPlaying ? "block" : "none" }}
        ></div>

        {/* Botón anterior */}
        <div id="prevBtn" className="btn" onClick={prevTrack}></div>

        {/* Botón siguiente */}
        <div id="nextBtn" className="btn" onClick={nextTrack}></div>
      </div>

      {/* Botón playlist */}
      <div id="playlistBtn" className="btn" onClick={showPlaylist}></div>

      {/* Botón volumen */}
      <div id="volumeBtn" className="btn" onClick={showVolume}></div>
    </div>
  );
}
