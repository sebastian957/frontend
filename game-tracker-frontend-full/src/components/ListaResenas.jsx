import React, { useEffect, useState } from 'react';
import { fetchResenas, crearResena, eliminarResena } from '../api';
import FormularioResena from './FormularioResena';
export default function ListaResenas({ juegoId }){
  const [resenas,setResenas]=useState([]);const[mostrarForm,setMostrarForm]=useState(false);
  async function cargar(){setResenas(await fetchResenas(juegoId));}
  useEffect(()=>{cargar();},[juegoId]);
  async function handleCrear(b){await crearResena(b);setMostrarForm(false);cargar();}
  async function handleEliminar(id){if(window.confirm('¿Eliminar reseña?')){await eliminarResena(id);cargar();}}
  return(<div>
    <button onClick={()=>setMostrarForm(!mostrarForm)}>{mostrarForm?'Cancelar':'Escribir reseña'}</button>
    {mostrarForm&&<FormularioResena onSubmit={handleCrear} initial={{juegoId}}/>}
    <ul>{resenas.map(r=>(<li key={r._id}><strong>{r.autor}</strong> — {r.estrellas}⭐<p>{r.contenido}</p><small>{new Date(r.fecha).toLocaleString()}</small><button onClick={()=>handleEliminar(r._id)}>Eliminar</button></li>))}</ul>
  </div>);
}