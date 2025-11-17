import React, { useState } from 'react';
import BibliotecaJuegos from './components/BibliotecaJuegos';
import EstadisticasPersonales from './components/EstadisticasPersonales';

export default function App() {
  const [verStats, setVerStats] = useState(false);
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎮 GameTracker</h1>
        <div>
          <button onClick={() => setVerStats(false)}>Biblioteca</button>
          <button onClick={() => setVerStats(true)}>Estadísticas</button>
        </div>
      </header>
      <main>{verStats ? <EstadisticasPersonales /> : <BibliotecaJuegos />}</main>
    </div>
  );
}