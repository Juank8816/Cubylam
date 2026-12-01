import json,sqlite3
from pathlib import Path
class SqliteCotizacionesRepository:
    def __init__(self,path):
        self.path=str(path)
        Path(self.path).parent.mkdir(parents=True,exist_ok=True)
        with self.connect() as db:
            db.execute('CREATE TABLE IF NOT EXISTS cotizaciones (numero TEXT PRIMARY KEY, cliente TEXT NOT NULL, datos TEXT NOT NULL, creado TEXT DEFAULT CURRENT_TIMESTAMP)')
            db.execute('CREATE TABLE IF NOT EXISTS secuencias (nombre TEXT PRIMARY KEY, valor INTEGER NOT NULL)')
    def connect(self): return sqlite3.connect(self.path,timeout=10)
    def listar(self):
        with self.connect() as db:
            return [json.loads(r[0]) for r in db.execute('SELECT datos FROM cotizaciones ORDER BY creado DESC, rowid DESC')]
    def obtener(self,numero):
        with self.connect() as db:
            row=db.execute('SELECT datos FROM cotizaciones WHERE numero=?',(numero,)).fetchone()
            return json.loads(row[0]) if row else None
    def guardar(self,c):
        with self.connect() as db:
            db.execute('INSERT INTO cotizaciones(numero,cliente,datos) VALUES (?,?,?) ON CONFLICT(numero) DO UPDATE SET cliente=excluded.cliente, datos=excluded.datos',(c['numero'],c['cliente'],json.dumps(c,ensure_ascii=False)))
        return c
    def eliminar(self,numero):
        with self.connect() as db:
            cursor=db.execute('DELETE FROM cotizaciones WHERE numero=?',(numero,))
            return cursor.rowcount>0
    def siguiente_numero(self):
        with self.connect() as db:
            db.execute('BEGIN IMMEDIATE')
            db.execute("INSERT INTO secuencias(nombre,valor) VALUES('cotizacion',0) ON CONFLICT(nombre) DO NOTHING")
            db.execute("UPDATE secuencias SET valor=valor+1 WHERE nombre='cotizacion'")
            valor=db.execute("SELECT valor FROM secuencias WHERE nombre='cotizacion'").fetchone()[0]
        return f'C-{valor:04d}'
