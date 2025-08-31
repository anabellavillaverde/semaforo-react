import { useEffect, useState } from "react";
import "./App.css";
import fondo from "./assets/semaforo.avif";

const ORDER = ["VERDE", "AMARILLO", "ROJO"];
const COLOR_HEX = {
  ROJO: "#ef4444",
  AMARILLO: "#facc15",
  VERDE: "#22c55e",
};

export default function App() {
  const [color, setColor] = useState("red");
  const [auto, setAuto] = useState(false);

  const nextColor = (c) => {
    const i = ORDER.indexOf(c);
    return ORDER[(i + 1) % ORDER.length];
  };

  //modo automático
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setColor((prev) => nextColor(prev));
    }, 1000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="app" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="light" style={{ backgroundColor: COLOR_HEX[color] }} />

      <div className="controls">
        {ORDER.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={color === c ? "active" : ""}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="extras">
        <button onClick={() => setAuto((v) => !v)}>
          {auto ? "Detener automático" : "Iniciar automático"}
        </button>
        <button onClick={() => setColor((p) => nextColor(p))}>
          SIGUIENTE
        </button>
      </div>
    </div>
  );
}
