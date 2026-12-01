import unittest
from backend.domain.cotizacion import calcular_item,validar
class TestCotizaciones(unittest.TestCase):
 def test_iva(self): self.assertEqual(calcular_item({'cantidad':5,'base':100000,'iva':19,'descuento':0})['total'],595000)
 def test_validar(self):
  with self.assertRaises(ValueError): validar({'cliente':'','items':[]})
if __name__=='__main__': unittest.main()
