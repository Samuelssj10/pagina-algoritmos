"""Lee trabajos en JSON por la entrada estándar y los ejecuta con el mismo motor que usa la página."""
import json
import sys
from pathlib import Path

sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
sys.path.insert(0, str(Path(__file__).parent.parent / "sitio" / "js"))
sys.dont_write_bytecode = True
import motor  # noqa: E402

resultados = []
for t in json.load(sys.stdin):
    salida = []
    r = json.loads(motor.ejecutar(t["codigo"], json.dumps(t["entradas"]), t["modo"], salida.append))
    resultados.append({**r, "salida": "".join(salida)})
json.dump(resultados, sys.stdout, ensure_ascii=False)
