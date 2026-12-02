from pathlib import Path
from flask import Flask,send_from_directory
from backend.application.service import CotizacionesService
from backend.infrastructure.sqlite_repository import SqliteCotizacionesRepository
from backend.interfaces.api import crear_api
from backend.infrastructure.mysql_productos import MysqlProductosRepository
from dotenv import load_dotenv

ROOT=Path(__file__).resolve().parent
load_dotenv(ROOT / ".env")
app=Flask(__name__,static_folder=None)
service=CotizacionesService(SqliteCotizacionesRepository(ROOT/'data'/'cotizaciones.sqlite3'))
app.register_blueprint(crear_api(service, MysqlProductosRepository()))
@app.get('/')
def home(): return send_from_directory(ROOT/'frontend','index.html')
@app.get('/<path:filename>')
def frontend(filename): return send_from_directory(ROOT/'frontend',filename)
if __name__=='__main__': app.run(host='127.0.0.1',port=5000,debug=True)
