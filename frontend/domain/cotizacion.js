export const redondear = n => Math.round((n + Number.EPSILON)*100)/100;
export function numero(valor, nombre='Valor') { const n=Number(valor); if(!Number.isFinite(n)||n<0) throw Error(`${nombre} debe ser un número no negativo`); return n; }
export function calcularItem(item) {
 const cantidad=numero(item.cantidad,'Cantidad'), iva=numero(item.iva,'IVA'), descuento=numero(item.descuento,'Descuento');
 if(iva>100||descuento>100) throw Error('IVA y descuento deben estar entre 0 y 100');
 const base=numero(item.base,'Precio unitario'); const bruto=redondear(base*cantidad), descuentoValor=redondear(bruto*descuento/100), subtotal=redondear(bruto-descuentoValor), impuesto=redondear(subtotal*iva/100);
 return {bruto,descuentoValor,subtotal,impuesto,total:redondear(subtotal+impuesto),unitarioConIva:redondear(base*(1+iva/100))};
}
export function calcularCotizacion(items) {return items.reduce((a,i)=>{const v=calcularItem(i);a.bruto+=v.bruto;a.descuentos+=v.descuentoValor;a.subtotal+=v.subtotal;a.iva+=v.impuesto;a.total+=v.total;return a},{bruto:0,descuentos:0,subtotal:0,iva:0,total:0});}
export function baseDesdeIva(precio, iva) {const t=numero(iva,'IVA');if(t>100)throw Error('IVA inválido');return redondear(numero(precio,'Precio con IVA')/(1+t/100));}
export function validarCotizacion(c){if(!c.cliente?.trim())throw Error('Ingresa el cliente');if(!c.numero?.trim())throw Error('Ingresa el número de cotización');if(!c.items.length)throw Error('Agrega al menos un producto');c.items.forEach((i,n)=>{if(!i.producto?.trim())throw Error(`Falta producto en fila ${n+1}`);calcularItem(i)});return c;}
