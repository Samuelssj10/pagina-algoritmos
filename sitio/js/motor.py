"""Ejecuta el código del estudiante. Lo usan el navegador (Pyodide) y herramientas/verificar.mjs."""
import json
import random
import sys
import time

ARCHIVO = "tu_programa.py"
LIMITE_SALIDA = 40000


class _Pausa(BaseException):
    """El programa pidió un dato que todavía no se ha escrito."""


class _Limite(BaseException):
    """El programa imprimió demasiado texto."""


def _abortar(exc):
    """Detiene el programa aunque el estudiante use un `except:` sin tipo."""

    def rastreo(marco, evento, arg):
        if evento == "exception":
            return rastreo
        raise exc

    marco = sys._getframe(1)
    while marco:
        if marco.f_code.co_filename == ARCHIVO:
            marco.f_trace = rastreo
        marco = marco.f_back
    sys.settrace(rastreo)
    raise exc


class _Salida:
    encoding = "utf-8"

    def __init__(self, emitir):
        self.emitir = emitir
        self.partes = []
        self.total = 0
        self.escrituras = 0
        self.ultimo = time.monotonic()

    def write(self, texto):
        texto = str(texto)
        if self.total > LIMITE_SALIDA:
            _abortar(_Limite())
        self.total += len(texto)
        self.partes.append(texto)
        # Al principio se envía todo enseguida, para no perder texto si luego hay un bucle infinito.
        self.escrituras += 1
        if self.escrituras <= 200 or time.monotonic() - self.ultimo > 0.06:
            self.flush()
        return len(texto)

    def flush(self):
        if self.partes:
            self.emitir("".join(self.partes))
            self.partes = []
        self.ultimo = time.monotonic()

    def isatty(self):
        return False


def _linea_del_error(exc):
    linea = None
    tb = exc.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == ARCHIVO:
            linea = tb.tb_lineno
        tb = tb.tb_next
    return linea


def ejecutar(codigo, entradas_json, modo, emitir, semilla=1):
    """modo 'interactivo': muestra los mensajes de input() y pausa si faltan datos.
    modo 'prueba': los mensajes de input() no cuentan como salida."""
    entradas = json.loads(entradas_json)
    usadas = 0
    salida = _Salida(emitir)

    def leer(mensaje=""):
        nonlocal usadas
        if modo == "interactivo":
            salida.write(mensaje)
        if usadas >= len(entradas):
            if modo == "interactivo":
                _abortar(_Pausa())
            raise EOFError("faltan datos de entrada")
        valor = str(entradas[usadas])
        usadas += 1
        if modo == "interactivo":
            salida.write(valor + "\n")
        return valor

    resultado = {"estado": "ok"}
    anterior = sys.stdout, sys.stderr
    random.seed(semilla)
    try:
        compilado = compile(codigo, ARCHIVO, "exec")
        sys.stdout = sys.stderr = salida
        import builtins

        original = builtins.input
        builtins.input = leer
        try:
            exec(compilado, {"__name__": "__main__"})
        finally:
            sys.settrace(None)
            builtins.input = original
    except _Pausa:
        resultado = {"estado": "entrada"}
    except _Limite:
        resultado = {"estado": "limite"}
    except SystemExit:
        pass
    except SyntaxError as e:
        resultado = {"estado": "error", "tipo": type(e).__name__, "mensaje": str(e.msg), "linea": e.lineno}
    except BaseException as e:
        resultado = {"estado": "error", "tipo": type(e).__name__, "mensaje": str(e), "linea": _linea_del_error(e)}
    finally:
        sys.settrace(None)
        sys.stdout, sys.stderr = anterior
        salida.flush()
    resultado["usadas"] = usadas
    return json.dumps(resultado)
