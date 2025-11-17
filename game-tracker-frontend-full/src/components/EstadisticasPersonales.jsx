import React,{useEffect,useState}from'react';
import{fetchJuegos}from'../api';
export default function EstadisticasPersonales(){
  const[stats,setStats]=useState({total:0,horas:0,completados:0,promedio:0});
  useEffect(()=>{(async()=>{const j=await fetchJuegos();const total=j.length;const horas=j.reduce((a,x)=>a+(x.horasJugadas||0),0);const completados=j.filter(x=>x.completado).length;const puntuaciones=j.filter(x=>x.puntuacion).map(x=>x.puntuacion);const promedio=puntuaciones.length?(puntuaciones.reduce((a,b)=>a+b)/puntuaciones.length).toFixed(2):'—';setStats({total,horas,completados,promedio});})();},[]);
  return(<div className="stats"><h2>Estadísticas personales</h2><ul>
    <li>🎮 Total juegos: {stats.total}</li>
    <li>⏱️ Horas jugadas: {stats.horas}</li>
    <li>🏁 Completados: {stats.completados}</li>
    <li>⭐ Promedio: {stats.promedio}</li>
  </ul></div>);
}