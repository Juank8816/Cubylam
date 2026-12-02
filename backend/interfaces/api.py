from flask import Blueprint,jsonify,request
from backend.domain.cotizacion import calcular_item

def crear_api(service, productos=None):
    api=Blueprint('api',__name__,url_prefix='/api')
    @api.get('/health')
    def health(): return jsonify(status='ok',service='cubylam')
    @api.get('/cotizaciones')
    def listar(): return jsonify(service.listar())
    @api.get('/cotizaciones/siguiente-numero')
    def siguiente(): return jsonify(numero=service.siguiente_numero())
    @api.get('/cotizaciones/<numero>')
    def obtener(numero):
        c=service.obtener(numero)
        return (jsonify(c),200) if c else (jsonify(error='Cotización no encontrada'),404)
    @api.post('/cotizaciones')
    def guardar():
        c=request.get_json(silent=True)
        if not isinstance(c,dict): return jsonify(error='JSON inválido'),400
        if not isinstance(c.get('numero'),str) or not c['numero'].strip(): return jsonify(error='Número requerido'),400
        try:
            c=service.guardar(c)
            return jsonify(c),201
        except (ValueError,ArithmeticError,TypeError) as e: return jsonify(error=str(e)),400
    @api.delete('/cotizaciones/<numero>')
    def eliminar(numero):
        if service.eliminar(numero): return jsonify(ok=True)
        return jsonify(error='Cotización no encontrada'),404
    @api.get('/productos')
    def buscar_productos():
        try:
            return jsonify(productos.buscar(request.args.get('q','').strip()[:200]))
        except Exception:
            from flask import current_app
            current_app.logger.exception('Error consultando catálogo MySQL')
            return jsonify(error='No se pudo consultar MySQL. Verifica el servicio y la configuración .env.'),503
    return api
