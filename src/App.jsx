import { useState } from "react";
import './App.css'
import Encabezado from "./components/Encabezado";
import TarjetaPelicula from "./components/TarjetaPelicula";


function App() {
  const [entradas, setEntradas] = useState("");

  return (
    <div>
      <Encabezado />

      <hr />

      <label>
        Número de entradas:
        <input
          type="number"
          value={entradas}
          onChange={(e) => setEntradas(e.target.value)}
          min="0"
        />
      </label>

      <TarjetaPelicula entradas={entradas} />

    
    </div>
  );
}

export default App;