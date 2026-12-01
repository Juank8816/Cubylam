# CUBYLAM — Frontend + Backend con Arquitectura Limpia

## Requisitos
Python 3.10+ y navegador Chrome/Edge. SQLite viene incluido con Python.

## Windows (CMD o terminal de VS Code)
```bat
cd CUBYLAM_Frontend_Backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Abrir **http://127.0.0.1:5000**. No abrir index.html directamente: el frontend consume la API.

## Capas
- `frontend/`: HTML/CSS/JavaScript, formularios, cálculo inmediato y vista para imprimir/guardar PDF.
- `frontend/domain/`: cálculo visual de IVA; el backend valida otra vez.
- `frontend/infrastructure/api-repository.js`: adaptador HTTP fetch.
- `backend/domain/`: reglas de negocio independientes de Flask y SQLite.
- `backend/application/`: casos de uso que reciben repositorio (inyección de dependencias).
- `backend/infrastructure/`: persistencia SQLite.
- `backend/interfaces/`: endpoints REST Flask.

## API
- `GET /api/health`
- `GET /api/cotizaciones`
- `GET /api/cotizaciones/siguiente-numero`
- `GET /api/cotizaciones/C-0001`
- `POST /api/cotizaciones` JSON con cliente, numero, items y demás campos
- `DELETE /api/cotizaciones/C-0001`

## SOLID
Responsabilidades separadas; repositorio reemplazable por PostgreSQL/MySQL sin modificar el dominio ni los casos de uso; aplicación depende del contrato del repositorio, no de SQLite.

## Pruebas
`python -m unittest discover -s tests`

## Consideraciones
Este proyecto es una versión local de desarrollo, no incluye usuarios ni permisos. Los consecutivos se reservan al solicitar nuevo número (puede haber saltos). Guardar sobre un número existente actualiza esa cotización. SQLite se guarda en `data/cotizaciones.sqlite3`. Para uso empresarial en red: añadir autenticación, roles, copias de seguridad, HTTPS, despliegue seguro y auditoría. El PDF se genera con Imprimir > Guardar como PDF. La firma es un bloque de texto, no firma digital certificada. Verificar datos fiscales y comerciales antes de usar en producción.

## Actualización de imagen corporativa (noviembre 2026)
- Colores corporativos amarillo, azul, rojo y blanco; eslogan y logotipo destacado.
- Cotización imprimible con marca de agua, dirección y teléfono del cliente.
- Valores mostrados en COP sin centavos (redondeo visual al peso; cálculos internos conservan precisión).
- Observaciones resaltadas y selector de firmante (Vanessa, Karen o Juan Carlos).
- La firma seleccionada y la dirección se guardan en SQLite junto con cada cotización.

### Iniciar en Windows
Abra CMD en la carpeta que contiene `app.py`, active el entorno virtual si lo utiliza, instale dependencias con `pip install -r requirements.txt` y ejecute `python app.py`. Abra http://127.0.0.1:5000 . Para obtener PDF, pulse **Generar cotización PDF**, elija **Guardar como PDF** en el diálogo de impresión y active **Gráficos de fondo** si desea que se impriman los colores y la marca de agua.
