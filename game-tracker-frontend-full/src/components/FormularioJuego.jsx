import React, { useState, useEffect } from 'react';
export default function FormularioJuego({ onSubmit, initial }){
  const [form,setForm]=useState({titulo:'',genero:'',plataforma:'',horasJugadas:0,completado:false,puntuacion:'',portada:''});
  useEffect(()=>{if(initial)setForm(initial);},[initial]);
  const change=e=>{const{name,value,type,checked}=e.target;setForm(p=>({...p,[name]:type==='checkbox'?checked:value}));};
  const submit=e=>{e.preventDefault();onSubmit(form);};
  return(<form className="form-juego" onSubmit={submit}>
    <input name="titulo" value={form.titulo} onChange={change} placeholder="Título" required/>
    <input name="genero" value={form.genero} onChange={change} placeholder="Género"/>
    <input name="plataforma" value={form.plataforma} onChange={change} placeholder="Plataforma"/>
    <input type="number" name="horasJugadas" value={form.horasJugadas} onChange={change}/>
    <input type="number" name="puntuacion" min="0" max="5" value={form.puntuacion} onChange={change}/>
    <input name="portada" value={form.portada} onChange={change} placeholder="URL portada"/>
    <label><input type="checkbox" name="completado" checked={form.completado} onChange={change}/> Completado</label>
    <button type="submit">Guardar</button></form>);
}