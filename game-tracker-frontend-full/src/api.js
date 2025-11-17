const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export async function fetchJuegos(){const r=await fetch(`${BASE}/juegos`);return await r.json();}
export async function crearJuego(b){const r=await fetch(`${BASE}/juegos`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json();}
export async function editarJuego(id,b){const r=await fetch(`${BASE}/juegos/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json();}
export async function eliminarJuego(id){const r=await fetch(`${BASE}/juegos/${id}`,{method:'DELETE'});return await r.json();}
export async function fetchResenas(juegoId){const r=await fetch(`${BASE}/resenas?juegoId=${juegoId}`);return await r.json();}
export async function crearResena(b){const r=await fetch(`${BASE}/resenas`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return await r.json();}
export async function eliminarResena(id){const r=await fetch(`${BASE}/resenas/${id}`,{method:'DELETE'});return await r.json();}