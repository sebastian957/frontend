import React,{useState}from'react';
export default function FormularioResena({onSubmit,initial}){
  const[form,setForm]=useState({juegoId:initial?.juegoId||'',autor:'',contenido:'',estrellas:5});
  const change=e=>{const{name,value}=e.target;setForm(p=>({...p,[name]:name==='estrellas'?Number(value):value}));};
  const submit=e=>{e.preventDefault();onSubmit(form);};
  return(<form className="form-resena" onSubmit={submit}>
    <input name="autor" value={form.autor} onChange={change} placeholder="Autor"/>
    <textarea name="contenido" value={form.contenido} onChange={change} placeholder="Tu reseña" required/>
    <label>Estrellas:<input name="estrellas" type="number" min="0" max="5" value={form.estrellas} onChange={change}/></label>
    <button type="submit">Enviar</button></form>);
}