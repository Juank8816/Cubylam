import os

class MysqlProductosRepository:
    def buscar(self, texto):
        import mysql.connector
        with mysql.connector.connect(host=os.getenv('MYSQL_HOST','127.0.0.1'), port=int(os.getenv('MYSQL_PORT','3306')), user=os.getenv('MYSQL_USER','root'), password=os.environ['MYSQL_PASSWORD'], database=os.getenv('MYSQL_DATABASE','cubylam_db'), connection_timeout=5) as db:
            with db.cursor(dictionary=True) as cursor:
                cursor.execute('SELECT codigo,nombre,precio_puerto_tejada,precio_jamundi FROM lista_precios WHERE codigo LIKE %s OR nombre LIKE %s ORDER BY nombre LIMIT 100', (f'%{texto}%',f'%{texto}%'))
                return cursor.fetchall()
