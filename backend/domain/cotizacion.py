from decimal import Decimal, ROUND_HALF_UP

def money(n):
    return Decimal(str(n)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

def calcular_item(item):
    cantidad=Decimal(str(item.get('cantidad',0)))
    base=Decimal(str(item.get('base',0)))
    iva=Decimal(str(item.get('iva',19)))
    descuento=Decimal(str(item.get('descuento',0)))
    if cantidad<=0 or base<0 or not (0<=iva<=100) or not (0<=descuento<=100):
        raise ValueError('Cantidad, precio, IVA o descuento inválidos')
    bruto=money(base*cantidad)
    descuento_valor=money(bruto*descuento/100)
    subtotal=money(bruto-descuento_valor)
    impuesto=money(subtotal*iva/100)
    return {'bruto':float(bruto),'descuentos':float(descuento_valor),'subtotal':float(subtotal),'iva':float(impuesto),'total':float(money(subtotal+impuesto)),'unitarioConIva':float(money(base*(1+iva/100)))}

def validar(c):
    if not isinstance(c,dict) or not str(c.get('cliente','')).strip(): raise ValueError('Ingresa el cliente')
    if not isinstance(c.get('items'),list) or not c['items']: raise ValueError('Agrega productos')
    for i,item in enumerate(c['items'],1):
        if not str(item.get('producto','')).strip(): raise ValueError(f'Falta producto en fila {i}')
        calcular_item(item)
    return c
