export default function Playlist({ tracks, selectTrack }) {
  return (
    <div id="playlist">
      <div id="list">
        {tracks.map((t, i) => (
          <div key={t.id} onClick={() => selectTrack(i)}>
            {t.title}
          </div>
        ))}
      </div>
    </div>
  );
}
