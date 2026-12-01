from backend.domain.cotizacion import validar
class CotizacionesService:
    def __init__(self,repo): self.repo=repo
    def listar(self): return self.repo.listar()
    def obtener(self,numero): return self.repo.obtener(numero)
    def guardar(self,c):
        validar(c)
        return self.repo.guardar(c)
    def eliminar(self,numero): return self.repo.eliminar(numero)
    def siguiente_numero(self): return self.repo.siguiente_numero()
