const BASE='/api/cotizaciones';
async function request(url,options={}) {const r=await fetch(url,{headers:{'Content-Type':'application/json'},...options});let data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.error||`Error HTTP ${r.status}`);return data;}
export class ApiCotizacionesRepository {
 listar(){return request(BASE)}
 obtener(id){return request(`${BASE}/${encodeURIComponent(id)}`)}
 guardar(c){return request(BASE,{method:'POST',body:JSON.stringify(c)})}
 eliminar(id){return request(`${BASE}/${encodeURIComponent(id)}`,{method:'DELETE'})}
 siguienteNumero(){return request(`${BASE}/siguiente-numero`)}
}
