"""Genera los datos del reporte web de tickets a partir de los Excel del ejercicio (fuera del repositorio).

  python scripts/build-tickets-data.py "<carpeta con Agentes.xlsx y Tickets/Tickets/*.xlsx>"

Formato de tickets.bin: 1827 enteros de 16 bits (tickets por día desde el 1/1/2016) y, ordenados por fecha, dos
bytes por ticket: [agente (6 bits) | categoría (2)] y [días de resolución (5) | satisfacción (3)].
No se exportan identificadores de tickets ni de empleados, correos ni fechas de nacimiento.
"""
import json
import struct
import sys
from datetime import datetime
from pathlib import Path

import openpyxl

origen = Path(sys.argv[1])
destino = Path(__file__).resolve().parent.parent / "src" / "assets" / "projects" / "tickets"
destino.mkdir(parents=True, exist_ok=True)
CATEGORIAS = ["Sistema", "Acceso/Login", "Software", "Hardware"]
INICIO, DIAS = datetime(2016, 1, 1), 1827

agentes = {}
for fila in openpyxl.load_workbook(origen / "Agentes.xlsx", data_only=True).active.iter_rows(min_row=3, values_only=True):
    if fila[0]:  # en el reporte los nombres están normalizados como "Nombre Apellido", igual que en el correo
        agentes[fila[0]] = " ".join(p.capitalize() for p in fila[2].strip().split("@")[0].split("."))
orden = sorted(agentes, key=agentes.get)
indice = {a: i for i, a in enumerate(orden)}

tickets = []
for ruta in sorted((origen / "Tickets" / "Tickets").glob("*.xlsx")):
    filas = openpyxl.load_workbook(ruta, read_only=True, data_only=True).worksheets[0].iter_rows(values_only=True)
    col = {nombre: i for i, nombre in enumerate(next(filas)) if nombre}
    for f in filas:
        tickets.append(((f[col["Fecha"]] - INICIO).days, indice[f[col["ID Agente"]]], CATEGORIAS.index(f[col["Categoría"]]),
                        f[col["Días Resolución"]], f[col["Satisfacción"]]))
tickets.sort()
por_dia = [0] * DIAS
for t in tickets:
    por_dia[t[0]] += 1
datos = struct.pack(f"<{DIAS}H", *por_dia) + b"".join(bytes((a << 2 | c, d << 3 | s)) for _, a, c, d, s in tickets)
(destino / "tickets.bin").write_bytes(datos)
(destino / "agents.json").write_text(json.dumps([agentes[a] for a in orden], ensure_ascii=False), encoding="utf-8")
print(len(tickets), "tickets,", len(datos), "bytes")
