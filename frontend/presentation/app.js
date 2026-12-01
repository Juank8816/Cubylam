import {calcularItem,calcularCotizacion,baseDesdeIva,redondear} from '../domain/cotizacion.js';
import {ApiCotizacionesRepository} from '../infrastructure/api-repository.js';
const servicio=new ApiCotizacionesRepository();
const $=id=>document.getElementById(id), formato=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0,maximumFractionDigits:0}).format(n||0);
const campos=['numero','fecha','vigencia','cliente','nit','contacto','telefono','direccion','correo','encabezado','pago','entrega','lugar','condiciones'];
const responsables={'JUAN CARLOS CORRALES RAMIREZ':'3137537533','VANESSA RODRIGUEZ LARRAHONDO':'3103444834','KAREN SALAZAR A.':'3114344664'};
let items=[];
function actualizarFirma(){const nombre=$('responsable').value;$('firma-nombre').textContent=nombre;$('firma-celular').textContent='Cel. '+responsables[nombre];}
$('responsable').addEventListener('change',actualizarFirma);
const nuevoItem=()=>({producto:'',descripcion:'',cantidad:1,base:0,iva:19,descuento:0});
function fila(item,index){const tr=document.createElement('tr');tr.innerHTML=`<td>${index+1}</td><td><input data-key="producto" placeholder="Producto"></td><td><input data-key="descripcion" placeholder="Descripción"></td>${['cantidad','base','iva','unitarioConIva','descuento'].map(k=>`<td><input type="number" min="0" step="any" data-key="${k}"></td>`).join('')}<td class="monto"></td><td class="no-print"><button class="danger" type="button" aria-label="Eliminar fila">×</button></td>`;
 tr.querySelectorAll('[data-key]').forEach(input=>{const key=input.dataset.key;input.value=key==='unitarioConIva'?redondear(calcularItem(item).unitarioConIva):(['base'].includes(key)?redondear(item[key]):item[key]??'');input.addEventListener('change',()=>{if(key==='unitarioConIva')item.base=baseDesdeIva(input.value,item.iva);else item[key]=['producto','descripcion'].includes(key)?input.value:Number(input.value);actualizar()})});
 tr.querySelector('button').addEventListener('click',()=>{items.splice(index,1);dibujar()});return tr}
function dibujar(){const tbody=$('items');tbody.replaceChildren(...items.map(fila));actualizar()}
function actualizar(){try{items.forEach((item,i)=>{const v=calcularItem(item);const tr=$('items').rows[i];tr.querySelector('.monto').textContent=formato(v.total);tr.querySelector('[data-key="base"]').value=redondear(item.base);tr.querySelector('[data-key="unitarioConIva"]').value=redondear(v.unitarioConIva)});const t=calcularCotizacion(items);Object.entries({bruto:t.bruto,descuentos:t.descuentos,subtotal:t.subtotal,ivaTotal:t.iva,total:t.total}).forEach(([id,v])=>$(id).textContent=formato(v));$('error').textContent=''}catch(e){$('error').textContent=e.message}}
function leer(){return {...Object.fromEntries(campos.map(id=>[id,$(id).value])),items:structuredClone(items),responsable:$('responsable').value,celularResponsable:responsables[$('responsable').value]}}
function cargar(c){$('responsable').value=responsables[c.responsable]?c.responsable:'JUAN CARLOS CORRALES RAMIREZ';actualizarFirma();campos.forEach(id=>$(id).value=c[id]||'');items=(c.items||[]).map(i=>({...nuevoItem(),...i}));dibujar()}
async function nuevo(){try{const d=await servicio.siguienteNumero();cargar({numero:d.numero,fecha:new Date().toLocaleDateString('en-CA'),items:[nuevoItem()]})}catch(e){alert(e.message)}}
$('agregar').addEventListener('click',()=>{items.push(nuevoItem());dibujar()});
$('guardar').addEventListener('click',async()=>{try{await servicio.guardar(leer());await listar();alert('Cotización guardada en la base de datos')}catch(e){alert(e.message)}});
$('nuevo').addEventListener('click',()=>{if(confirm('¿Crear una cotización nueva?'))nuevo()});
$('imprimir').addEventListener('click',()=>{try{const c=leer();if(!c.cliente.trim()||!c.items.some(i=>i.producto.trim()))throw Error('Completa el cliente y al menos un producto antes de imprimir');$('p-num').textContent=c.numero;$('p-cliente').textContent=c.cliente;$('p-nit').textContent=c.nit;$('p-direccion').textContent=c.direccion;$('p-telefono').textContent=c.telefono;actualizarFirma();$('p-fecha').textContent=c.fecha;window.print()}catch(e){alert(e.message)}});
async function listar(){try{const lista=await servicio.listar();$('historial').replaceChildren(...lista.map(c=>{const option=document.createElement('option');option.value=c.numero;option.textContent=`${c.numero} — ${c.cliente}`;return option}))}catch(e){$('error').textContent=e.message}}
$('abrir').addEventListener('click',async()=>{try{const c=await servicio.obtener($('historial').value);if(c)cargar(c)}catch(e){alert(e.message)}});
$('eliminar').addEventListener('click',async()=>{const id=$('historial').value;if(id&&confirm(`¿Eliminar ${id}?`)){try{await servicio.eliminar(id);await listar()}catch(e){alert(e.message)}}});
listar();nuevo();
