import React from 'react';
import ListaResenas from './ListaResenas';
export default function TarjetaJuego({ juego, onEdit, onDelete }) {
  return (<div className="card">
    <img src={juego.portada||'https://via.placeholder.com/250x140?text=Portada'} alt={juego.titulo}/>
    <div className="card-body">
      <h3>{juego.titulo}</h3><p>{juego.genero} — {juego.plataforma}</p>
      <p>Horas: {juego.horasJugadas}</p><p>Puntuación: {juego.puntuacion??'—'} ⭐</p>
      <div className="card-actions"><button onClick={onEdit}>Editar</button><button onClick={onDelete}>Eliminar</button></div>
      <ListaResenas juegoId={juego._id}/>
    </div></div>);
}