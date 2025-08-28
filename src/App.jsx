// src/App.jsx
import AudioPlayer from "./components/AudioPlayer";
import "./App.css"; // si quieres agregar estilos personalizados

function App() {
  return (
    <div className="appWrapper">
      <div className="appHeader">
        <h1>Keyfy</h1>
      </div>

      <div
        style={{
          width: "100%",   // ancho fijo
          minHeight: "400px",  // alto fijo
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#121212",
          borderRadius: "12px"
        }}
      >
        <AudioPlayer src="/audio/miCancion.mp3" />
      </div>
    </div>
  );
}

export default App;
