"""Agrega una línea evolutiva a PokeBearsDex a partir de lo que haya en _ENTRADA/.

    python herramientas/agregar_linea.py                  usa _ENTRADA/datos.js
    python herramientas/agregar_linea.py "Linea Dodino"   usa el datos.js que ya está en esa carpeta

Opciones:
    --revisar      solo comprueba: no cambia ningún archivo
    --reemplazar   permite sustituir archivos que ya existen en la línea
    --web          comprueba que la web publicada tiene los mismos archivos que Git

Primero lo comprueba todo y convierte en una carpeta temporal. Si algo falla,
no mueve nada. Las reglas (etapas, géneros, banner) salen del propio datos.js.
Los archivos originales no se borran: se guardan en ../<proyecto>_originales/.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
import unicodedata
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

WEB = "https://castalx7.github.io/pokebearsdex/"
CALIDAD = 90
A_CONVERTIR = {".jpg", ".jpeg", ".png"}
IMAGENES = A_CONVERTIR | {".webp"}
AUDIOS = {".mp3", ".wav"}
IGNORAR = {"desktop.ini", "thumbs.db", ".ds_store", "datos.js"}


class Fallo(Exception):
    """Problemas que impiden agregar la línea."""


def sin_tildes(texto):
    return "".join(c for c in unicodedata.normalize("NFD", str(texto)) if not unicodedata.combining(c))


def clave(texto):
    """Para comparar nombres sin fijarse en mayúsculas, tildes, guiones ni espacios dobles."""
    return re.sub(r"[\s_-]+", " ", sin_tildes(texto)).strip().lower()


def nombres(carpeta):
    # Se listan los nombres reales: Windows ignora las mayúsculas, pero GitHub Pages no
    return {f.name for f in carpeta.iterdir() if f.is_file()} if carpeta.is_dir() else set()


def leer_familias(raiz, archivos):
    r = subprocess.run(["node", str(Path(__file__).with_name("leer_familias.js")), str(raiz), *map(str, archivos)],
                       capture_output=True, encoding="utf-8")
    if r.returncode:
        raise Fallo(["No se pudieron leer los datos del proyecto:\n" + r.stderr.strip()[:800]])
    return json.loads(r.stdout)


def nombre_carpeta(familia):
    nombre = re.sub(r"^l[ií]nea\s+(de\s+)?", "", str(familia.get("nombre") or "").strip(), flags=re.I)
    if not nombre:
        raise Fallo(['Falta el campo nombre de la familia, por ejemplo: nombre: "Línea de Dodino"'])
    if re.search(r'[<>:"/\\|?*\x00-\x1f]', nombre) or nombre.endswith((".", " ")):
        raise Fallo([f'El nombre de la familia "{nombre}" tiene caracteres que no valen para una carpeta'])
    return "Linea " + sin_tildes(nombre)


def generos_de(p):
    g = p.get("generos")
    return ["macho", "hembra"] if g is None else g


def es_forma(p):
    """Las megaevoluciones y formas Gigamax comparten número con su forma base."""
    return bool(p.get("mega") or p.get("gigamax"))


def validar_datos(carpeta, familia, otras, tipos):
    """Devuelve (errores, avisos) sobre el contenido de datos.js."""
    errores, avisos = [], []
    pokemon = familia.get("pokemon")
    if not isinstance(pokemon, list) or not pokemon:
        raise Fallo(["El arreglo pokemon[] está vacío o no existe"])
    ajenos = {p.get("id"): (c, p) for c, f in otras.items() for p in f.get("pokemon", [])}
    propios = [p.get("id") for p in pokemon]
    vistos_dex = {}
    for i, p in enumerate(pokemon, 1):
        quien = p.get("nombre") or p.get("id") or f"El Pokémon n.º {i}"
        pid = p.get("id")
        if not pid:
            errores.append(f"{quien}: falta id")
        elif not re.fullmatch(r"[a-z0-9-]+", str(pid)):
            errores.append(f'{quien}: el id "{pid}" debe ir en minúsculas, sin espacios ni tildes')
        elif propios.count(pid) > 1:
            errores.append(f'{quien}: el id "{pid}" está repetido en esta línea')
        elif pid in ajenos:
            errores.append(f'{quien}: el id "{pid}" ya lo usa {ajenos[pid][0]}')
        if not p.get("nombre"):
            errores.append(f"{quien}: falta nombre")
        elif re.search(r'[<>:"/\\|?*]', p["nombre"]):
            errores.append(f"{quien}: el nombre tiene caracteres que no valen para un archivo")
        dex = p.get("dex")
        if not isinstance(dex, int) or isinstance(dex, bool):
            errores.append(f"{quien}: dex debe ser un número entero")
        elif not es_forma(p):
            if dex in vistos_dex:
                avisos.append(f"{quien}: comparte el n.º {dex} con {vistos_dex[dex]}")
            vistos_dex[dex] = quien
            choque = [q["nombre"] for _, q in ajenos.values() if q.get("dex") == dex and not es_forma(q)]
            if choque:
                errores.append(f"{quien}: el n.º {dex} ya es de {', '.join(choque)}")
        g = generos_de(p)
        if not isinstance(g, list) or [x for x in g if x not in ("macho", "hembra")] or len(set(g)) != len(g):
            errores.append(f'{quien}: generos debe ser ["macho", "hembra"], ["macho"], ["hembra"] o []')
        if not p.get("tipos"):
            errores.append(f"{quien}: falta tipos")
        usados = list(p.get("tipos") or [])
        if p.get("firma"):
            usados.append(p["firma"].get("tipo"))
        usados += [m[2] for m in p.get("movimientos") or [] if len(m) > 2]
        for t in dict.fromkeys(usados):
            if sin_tildes(t).lower().strip() not in tipos:
                errores.append(f'{quien}: el tipo "{t}" no existe')
        previo = (p.get("evolucionaDe") or {}).get("id")
        if previo and previo not in propios and previo not in ajenos:
            errores.append(f'{quien}: evolucionaDe apunta a "{previo}", que no existe')
        for enlace in sorted(set(re.findall(r"\[\[([^\]]+)\]\]", json.dumps(p, ensure_ascii=False)))):
            if enlace not in propios and enlace not in ajenos:
                errores.append(f"{quien}: el enlace [[{enlace}]] no lleva a ningún Pokémon")
    banner = familia.get("banner")
    if not banner:
        avisos.append("La familia no declara banner: no saldrá en el carrusel de la portada")
    elif not re.fullmatch(r"banner-[^/\\]+\.webp", str(banner)):
        errores.append(f'banner: "{banner}" debe empezar por "banner-" y terminar en ".webp"')
    return errores, avisos


def planificar(familia, destino, entrada, reemplazar):
    """Decide qué archivo de _ENTRADA/ corresponde a cada archivo que la web necesita."""
    errores, avisos, copias = [], [], []          # copias: (origen, carpeta, nombre final)
    disponibles, usados = {}, set()
    for f in sorted(entrada.iterdir()):
        if f.name.lower() in IGNORAR:
            continue
        ext = f.suffix.lower()
        grupo = "IMAGENES" if ext in IMAGENES else "AUDIOS" if ext in AUDIOS else None
        if not f.is_file() or not grupo:
            avisos.append(f'"{f.name}" no es una imagen ni un audio admitido: se queda en _ENTRADA')
            continue
        k = (grupo, clave(f.stem))
        if k in disponibles:
            errores.append(f'"{disponibles[k].name}" y "{f.name}" son el mismo archivo: deja solo uno')
        disponibles[k] = f
    hay = {g: nombres(destino / g) for g in ("IMAGENES", "AUDIOS")}

    def pedir(grupo, base, extensiones, alternativas=()):
        """Busca `base` en _ENTRADA, luego en la línea y por último las alternativas."""
        listos = [n for n in hay[grupo] if Path(n).stem == base and Path(n).suffix in extensiones]
        nuevo = disponibles.get((grupo, clave(base)))
        if nuevo is None and not listos:
            for otra in alternativas:
                nuevo = disponibles.get((grupo, clave(otra)))
                if nuevo:
                    avisos.append(f'"{base}" se crea a partir de "{nuevo.name}"')
                    break
        if nuevo is None:
            if not listos:
                parecidos = [n for n in hay[grupo] if clave(Path(n).stem) == clave(base)]
                pista = f' (en la carpeta hay "{parecidos[0]}": corrige el nombre)' if parecidos else ""
                errores.append(f"Falta {grupo}/{base}{extensiones[0] if len(extensiones) == 1 else ' (.mp3 o .wav)'}{pista}")
            return
        final = base + (".webp" if grupo == "IMAGENES" else nuevo.suffix.lower())
        previos = [n for n in hay[grupo] if clave(Path(n).stem) == clave(base)]
        usados.add(nuevo)
        if previos and not reemplazar:
            errores.append(f'Ya existe {grupo}/{previos[0]} y en _ENTRADA hay otro: usa --reemplazar si quieres cambiarlo')
            return
        if nuevo.stem != base and clave(nuevo.stem) == clave(base):
            avisos.append(f'"{nuevo.name}" se guarda con el nombre exacto "{final}"')
        copias.append((nuevo, grupo, final))

    for p in familia["pokemon"]:
        nombre, g = p["nombre"], generos_de(p)
        for color in ("", " Shiny"):
            for genero in g:
                pedir("IMAGENES", f"{nombre} {genero}{color}", [".webp"], [nombre + color])
            if not g:
                pedir("IMAGENES", nombre + color, [".webp"])
        pedir("AUDIOS", nombre, [".mp3", ".wav"])
    if familia.get("banner"):
        pedir("IMAGENES", Path(familia["banner"]).stem, [".webp"])
    sobran = [f.name for f in disponibles.values() if f not in usados]
    if sobran:
        avisos.append("Ningún Pokémon de la línea usa estos archivos, se quedan en _ENTRADA: " + ", ".join(sobran))
    return errores, avisos, copias


def convertir(origen, salida):
    """Convierte a WebP sin cambiar el tamaño y sin copiar los metadatos (ubicación, cámara...)."""
    if origen.suffix.lower() not in A_CONVERTIR:
        if origen.suffix.lower() == ".webp":
            with Image.open(origen) as im:
                im.verify()
        shutil.copyfile(origen, salida)
        return
    with Image.open(origen) as im:
        im = ImageOps.exif_transpose(im)
        alfa = im.mode in ("RGBA", "LA", "PA") or "transparency" in im.info
        im.convert("RGBA" if alfa else "RGB").save(salida, "WEBP", quality=CALIDAD, method=6)


def guardar_original(archivo, carpeta):
    carpeta.mkdir(parents=True, exist_ok=True)
    final, n = carpeta / archivo.name, 2
    while final.exists():
        final, n = carpeta / f"{archivo.stem} ({n}){archivo.suffix}", n + 1
    shutil.move(str(archivo), str(final))


def registrar(raiz, carpeta, registradas):
    if carpeta in registradas:
        return False
    ruta = raiz / "POKEMON" / "familias.js"
    with open(ruta, encoding="utf-8", newline="") as f:
        texto = f.read()
    nuevo, n = re.subn(r"(const FAMILIAS = \[.*?)(,?)(\s*)(\];)",
                       lambda m: m[1] + ("" if m[1].rstrip().endswith("[") else ", ") + json.dumps(carpeta, ensure_ascii=False) + m[3] + m[4],
                       texto, count=1, flags=re.S)
    if n != 1:
        raise Fallo(["No se encontró la lista FAMILIAS en POKEMON/familias.js"])
    with open(ruta, "w", encoding="utf-8", newline="") as f:
        f.write(nuevo)
    return True


def agregar(raiz, carpeta, revisar, reemplazar):
    entrada = raiz / "_ENTRADA"
    entrada.mkdir(exist_ok=True)
    datos_nuevos = entrada / "datos.js"
    if carpeta:
        datos = raiz / "POKEMON" / carpeta / "datos.js"
        if datos_nuevos.exists():
            raise Fallo(["Hay un datos.js en _ENTRADA: ejecuta el script sin indicar la carpeta"])
    else:
        datos = datos_nuevos
    if not datos.is_file():
        raise Fallo([f"No existe {datos.relative_to(raiz)}"])
    existentes = [d for d in sorted((raiz / "POKEMON").glob("*/datos.js")) if d != datos]
    todo = leer_familias(raiz, [datos, *existentes])
    if "error" in todo["familias"][0]:
        raise Fallo([f"{datos.relative_to(raiz)}: {todo['familias'][0]['error']}"])
    familia = todo["familias"][0]["familia"]
    carpeta = carpeta or nombre_carpeta(familia)
    destino = raiz / "POKEMON" / carpeta
    otras = {Path(f["archivo"]).parent.name: f["familia"] for f in todo["familias"][1:]
             if "familia" in f and Path(f["archivo"]).parent != destino}

    errores, avisos = validar_datos(carpeta, familia, otras, todo["tipos"])
    if errores:                         # sin datos correctos no se sabe qué archivos pedir
        raise Fallo(errores)
    e, a, copias = planificar(familia, destino, entrada, reemplazar)
    errores, avisos = errores + e, avisos + a
    if datos == datos_nuevos and (destino / "datos.js").exists() and not reemplazar:
        if (destino / "datos.js").read_bytes().strip() not in (b"", datos.read_bytes().strip()):
            errores.append(f"POKEMON/{carpeta}/datos.js ya existe y es distinto: usa --reemplazar si quieres cambiarlo")

    print(f"Línea:     {carpeta}")
    for p in familia["pokemon"]:
        g = generos_de(p)
        print(f"  n.º {p['dex']:03d} {p['nombre']}{' (mega)' if p.get('mega') else ' (gigamax)' if p.get('gigamax') else ''}: {' y '.join(g) if g else 'sin género'}")
    for aviso in avisos:
        print("AVISO:    ", aviso)
    if errores:
        raise Fallo(errores)
    if revisar:
        print(f"Correcto:  se prepararían {len(copias)} archivos. No se ha cambiado nada.")
        return

    originales = raiz.parent / (raiz.name + "_originales") / carpeta
    with tempfile.TemporaryDirectory() as tmp:
        def preparar(tarea):
            i, (origen, _, final) = tarea
            listo = Path(tmp) / f"{i}{Path(final).suffix}"
            try:
                convertir(origen, listo)
            except Exception as ex:
                return f'No se pudo leer "{origen.name}": está dañado o no es lo que dice su extensión ({ex})'
            return listo
        with ThreadPoolExecutor(4) as grupo:
            listos = list(grupo.map(preparar, enumerate(copias)))
        fallos = [x for x in listos if isinstance(x, str)]
        if fallos:
            raise Fallo(fallos)
        # A partir de aquí todo está comprobado y convertido
        for g in ("IMAGENES", "AUDIOS"):
            (destino / g).mkdir(parents=True, exist_ok=True)
        for (origen, g, final), listo in zip(copias, listos):
            for previo in [n for n in nombres(destino / g) if clave(Path(n).stem) == clave(Path(final).stem)]:
                guardar_original(destino / g / previo, originales / "reemplazados")
            shutil.copyfile(listo, destino / g / final)
            antes, ahora = origen.stat().st_size // 1024, (destino / g / final).stat().st_size // 1024
            print(f"  {origen.name} ({antes} KB) -> {g}/{final} ({ahora} KB)")
    if datos == datos_nuevos:
        if (destino / "datos.js").exists() and (destino / "datos.js").read_bytes() != datos.read_bytes():
            guardar_original(destino / "datos.js", originales / "reemplazados")
        shutil.copyfile(datos, destino / "datos.js")
        datos.unlink()
    for origen in dict.fromkeys(c[0] for c in copias):
        guardar_original(origen, originales)

    # Comprobación final sobre lo que ha quedado en la carpeta
    e, _, _ = planificar(familia, destino, entrada, True)
    if e:
        raise Fallo(e)
    nueva = registrar(raiz, carpeta, todo["carpetas"])
    if carpeta not in leer_familias(raiz, [destino / "datos.js"])["carpetas"]:
        raise Fallo(["La línea no quedó registrada en familias.js"])
    print("familias.js:", "línea registrada" if nueva else "ya estaba registrada")
    if copias:
        print(f"Originales: guardados en {originales}")
    print(f"LISTO: POKEMON/{carpeta} está completa")


def comprobar_web(raiz, carpeta):
    """Compara los archivos de HEAD con los publicados. Espera al despliegue hasta 3 minutos."""
    git = lambda *a: subprocess.run(["git", "-C", str(raiz), *a], capture_output=True, check=True).stdout
    version = git("rev-parse", "--short", "HEAD").decode().strip()
    rutas = git("ls-tree", "-r", "-z", "--name-only", "HEAD", "--", "index.html", "js", "css", "POKEMON/familias.js",
                *([f"POKEMON/{carpeta}"] if carpeta else ["POKEMON"])).decode().strip("\0").split("\0")

    def distinta(ruta, intento):
        url = WEB + urllib.parse.quote(ruta) + f"?v={version}-{intento}"
        try:
            with urllib.request.urlopen(url, timeout=20) as r:
                return None if r.read() == git("show", f"HEAD:{ruta}") else f"{ruta} (versión antigua)"
        except OSError as ex:
            return f"{ruta} ({ex})"

    pendientes, limite, intento = rutas, time.time() + 180, 0
    while True:
        with ThreadPoolExecutor(6) as grupo:
            resultado = list(grupo.map(lambda r: (r, distinta(r, intento)), pendientes))
        pendientes = [r for r, d in resultado if d]
        if not pendientes:
            print(f"LISTO: la web publicada coincide con Git ({len(rutas)} archivos)")
            return
        if time.time() > limite:
            raise Fallo(["La web aún no coincide: " + d for _, d in resultado if d])
        intento += 1
        time.sleep(6)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("carpeta", nargs="?", help='carpeta de la línea, por ejemplo "Linea Dodino"')
    ap.add_argument("--revisar", action="store_true")
    ap.add_argument("--reemplazar", action="store_true")
    ap.add_argument("--web", action="store_true")
    ap.add_argument("--raiz", type=Path, default=Path(__file__).resolve().parent.parent, help=argparse.SUPPRESS)
    o = ap.parse_args()
    try:
        if o.carpeta and (Path(o.carpeta).name != o.carpeta or o.carpeta in (".", "..")):
            raise Fallo(["Indica solo el nombre de la carpeta, sin rutas"])
        if o.web:
            comprobar_web(o.raiz.resolve(), o.carpeta)
        else:
            agregar(o.raiz.resolve(), o.carpeta, o.revisar, o.reemplazar)
    except Fallo as f:
        print("\nNO SE PUEDE AGREGAR LA LÍNEA:" if not o.web else "\nLA WEB NO ESTÁ AL DÍA:")
        for e in f.args[0]:
            print("  -", e)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
