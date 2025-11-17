import React, { useEffect, useState } from 'react';
import { fetchJuegos, crearJuego, editarJuego, eliminarJuego } from '../api';
import TarjetaJuego from './TarjetaJuego';
import FormularioJuego from './FormularioJuego';

export default function BibliotecaJuegos() {
  const [juegos, setJuegos] = useState([]);
  const [editando, setEditando] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);

  async function cargar(){setJuegos(await fetchJuegos());}
  useEffect(()=>{cargar();},[]);

  async function handleGuardar(d){if(editando){await editarJuego(editando._id,d);setEditando(null);}else{await crearJuego(d);}setMostrarForm(false);cargar();}
  async function handleEliminar(id){if(window.confirm('¿Eliminar juego?')){await eliminarJuego(id);cargar();}}

  return (<div className="biblioteca">
    <div className="controls">
      <button onClick={()=>{setMostrarForm(!mostrarForm);setEditando(null);}}>
        {mostrarForm?'Cancelar':'Agregar juego'}
      </button>
    </div>
    {mostrarForm&&<FormularioJuego onSubmit={handleGuardar}/>}
    <div className="grid">{juegos.map(j=>(
      <TarjetaJuego key={j._id} juego={j} onEdit={()=>{setEditando(j);setMostrarForm(true);}} onDelete={()=>handleEliminar(j._id)}/>
    ))}</div>
    {editando&&<FormularioJuego initial={editando} onSubmit={handleGuardar}/>}
  </div>);
}