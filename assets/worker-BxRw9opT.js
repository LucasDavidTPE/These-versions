const e=(e,t=[])=>self.postMessage(e,t),t=self.fetch.bind(self);let n=``,r=``;const i={loaded:0,total:0,cached:!0,what:`Python`},a=()=>e({type:`progress`,...i});async function o(e,o){let s=new URL(e instanceof Request?e.url:String(e),self.location.href);if(s.origin!==self.location.origin)throw TypeError(`Le Python du Carnet ne va pas sur Internet (${s.host}).`);if(!n||!s.href.startsWith(n))return t(e,o);let c;try{c=await caches.open(r);let e=await c.match(s.href);if(e)return i.loaded+=Number(e.headers.get(`content-length`))||0,a(),e}catch{c=null}let l=await t(s.href);if(!l.ok||!l.body)return l;i.cached=!1;let u=l.body.getReader(),d=[],f=0;for(;;){let{done:e,value:t}=await u.read();if(e)break;d.push(t),i.loaded+=t.byteLength,performance.now()-f>150&&(f=performance.now(),a())}let p=new Blob(d),m={"Content-Type":s.pathname.endsWith(`.wasm`)?`application/wasm`:s.pathname.endsWith(`.mjs`)?`text/javascript`:l.headers.get(`content-type`)||`application/octet-stream`,"Content-Length":String(p.size)};return c&&await c.put(s.href,new Response(p,{headers:m})).catch(()=>void 0),a(),new Response(p,{headers:m})}self.fetch=o;let s=null,c=null,l=null,u=null;const d=`/dossier`,f=/* @__PURE__ */ new Set;async function p(d,p){if(!c){n=d;let e=await t(`${n}carnet-pyodide.json`,{cache:`no-cache`}).catch(()=>null);if(!e?.ok)throw Error(`Python n'est pas dans cette version du site (fichiers absents).`);c=await e.json(),r=`carnet-pyodide-${c.version}`,caches.keys().then(e=>Promise.all(e.filter(e=>e.startsWith(`carnet-pyodide-`)&&e!==r).map(e=>caches.delete(e)))).catch(()=>void 0)}let m=p.filter(e=>!f.has(e)&&c.packages[e]);if(i.loaded=0,i.cached=!0,i.total=(s?0:Object.values(c.core).reduce((e,t)=>e+t,0))+m.reduce((e,t)=>e+c.packages[t].size,0),i.what=s?m.join(`, `):`Python`,i.total&&a(),!s){await Promise.all([o(`${n}pyodide.mjs`),o(`${n}pyodide.asm.mjs`)]);let{loadPyodide:e}=await import(
/* @vite-ignore */
`${n}pyodide.mjs`);s=await e({indexURL:n,lockFileURL:`${n}pyodide-lock.json`,env:{HOME:`/home/pyodide`,MPLBACKEND:`AGG`},checkAPIVersion:!0}),s.FS.mkdirTree(`/carnet`),s.FS.writeFile(`/carnet/carnet_lanceur.py`,`"""Lanceur des scripts dans le Carnet (Python du navigateur, Pyodide) — pas pour VS Code.

Le Carnet copie le dépôt dans \`\`/depot\`\` (les scripts, \`\`carnet.py\`\`, \`\`.carnet.json\`\`) et les
données brutes demandées dans \`\`/donnees/<racine>/<chemin>\`\`, puis appelle \`\`lancer(script)\`\`.
Le script tourne comme dans VS Code (\`\`python campagnes/x/scripts/s.py\`\`), avec trois différences :

- \`\`carnet.donnees("essais:…")\`\` donne \`\`/donnees/essais/…\`\` ; un fichier pas encore copié
  arrête le script (\`\`DonneeManquante\`\`) : le Carnet le lit dans le dossier du PC et relance ;
- \`\`carnet.envoyer()\`\` n'a rien à faire (le Carnet enregistre les figures, notes et essais) ;
- \`\`plt.show()\`\` montre les figures dans la page au lieu d'ouvrir une fenêtre.

Un dossier du PC ouvert dans le Carnet (0.87.0) est copié dans \`\`/dossier\`\` : \`\`lancer(script,
appareil, dossier="Python")\`\` lance \`\`/dossier/<script>\`\` dans son dossier, comme
\`\`python script.py\`\` dans VS Code, et rend aussi les fichiers du dossier qu'il a écrits
(\`\`ecrits\`\`) : le Carnet les écrit sur le disque. Un gros fichier pas encore copié arrête le script
(\`\`missing\`\`) : le Carnet le copie et relance.

Testé sous CPython (\`\`npm run test:python\`\`), sans matplotlib.
"""

from __future__ import annotations

import ast
import builtins
import datetime as _dt
import hashlib
import inspect
import io
import json
import os
import platform
import sys
import textwrap
import time
import traceback
import types
from pathlib import Path

DEPOT = os.environ.get("CARNET_DEPOT", "/depot")
DONNEES = os.environ.get("CARNET_DONNEES", "/donnees")
DOSSIER = os.environ.get("CARNET_DOSSIER", "/dossier")


class DonneeManquante(FileNotFoundError):
    """Un fichier de données que le Carnet n'a pas encore copié dans Python."""

    def __init__(self, reference: str):
        super().__init__(f"{reference} : fichier pas encore copié dans le Python du Carnet")
        self.reference = reference


class _ToutesRacines(dict):
    """Toutes les racines existent : \`\`racine\`\` → \`\`/donnees/racine\`\` (copiées à la demande)."""

    def __contains__(self, nom):
        return True

    def __getitem__(self, nom):
        return f"{DONNEES}/{nom}"


_captures: list[dict] = []
_figures: dict[int, object] = {}
_enregistrees: dict[int, str] = {}
_titres: dict[int, str] = {}
_script = ""
# Le nom du dossier ouvert (« Python ») quand le script en vient, sinon « ».
_dossier = ""
# Les variables du dernier lancement, par script : l'aide de l'éditeur (carnet_aide.py) s'en sert.
_espaces: dict[str, dict] = {}
_principaux: dict[str, types.ModuleType] = {}


def espace_du_script(script: str) -> dict | None:
    """Les variables du script à la fin de son dernier lancement (ou là où il s'est arrêté)."""
    return _espaces.get(script if script.startswith("/") else f"{DEPOT}/{script}")


def _garder_espace(principal: types.ModuleType) -> None:
    # Un seul script gardé : ses données restent en mémoire jusqu'au lancement suivant.
    _espaces.clear()
    _principaux.clear()
    _espaces[_script] = principal.__dict__
    _principaux[_script] = principal


def _rel(chemin) -> str:
    p = str(chemin).replace("\\\\", "/")
    for racine in (DEPOT, DOSSIER):
        if p.startswith(racine + "/"):
            return p[len(racine) + 1 :]
    return p


def _ligne_du_script() -> int | None:
    f = sys._getframe(1)
    while f is not None:
        if f.f_code.co_filename == _script:
            return f.f_lineno
        f = f.f_back
    return None


def _titre(fig) -> str:
    sup = getattr(fig, "_suptitle", None)
    t = sup.get_text() if sup is not None else ""
    if not t:
        for ax in getattr(fig, "axes", []):
            if ax.get_title():
                return ax.get_title()
    return t


def _meta(titre: str = "") -> dict:
    m = {"Creator": "Carnet", "Source": _rel(_script), "Date": _dt.datetime.now().replace(microsecond=0).isoformat()}
    if titre:
        m["Title"] = titre
    return m


def _svg(fig, titre: str = "") -> str:
    buf = io.StringIO()
    fig.savefig(buf, format="svg", metadata=_meta(titre))
    return buf.getvalue()


def _capturer(fig, ligne: int | None) -> None:
    rang = len(_captures) + 1
    _figures[rang] = fig
    _captures.append({"rang": rang, "titre": _titres.get(id(fig)) or _titre(fig), "svg": _svg(fig), "ligne": ligne, "enregistree": _enregistrees.get(id(fig), "")})


def _preparer_matplotlib() -> None:
    if "matplotlib" not in sys.modules and not _importable("matplotlib"):
        return
    import matplotlib

    matplotlib.use("AGG")
    import matplotlib.pyplot as plt
    import warnings

    # Le matplotlib de Pyodide se plaint de lui-même en écrivant un PNG : rien à corriger dans le script.
    warnings.filterwarnings("ignore", message=r"The (width|height|x|y) parameter as float was deprecated")

    plt.close("all")

    def show(*_a, **_k):
        """Dans le Carnet : les figures s'affichent dans la page, à droite du code (« Enregistrer la figure » pour les garder), au lieu d'ouvrir une fenêtre."""
        ligne = _ligne_du_script()
        for n in plt.get_fignums():
            _capturer(plt.figure(n), ligne)
        plt.close("all")

    plt.show = show


def _importable(nom: str) -> bool:
    import importlib.util

    return importlib.util.find_spec(nom) is not None


def _figures_restantes() -> None:
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is None:
        return
    for n in plt.get_fignums():
        _capturer(plt.figure(n), None)
    plt.close("all")


def _oublier_modules() -> None:
    """Les modules du dépôt sont relus à chaque lancement (un module voisin modifié, carnet.py…)."""
    import importlib

    # Pas de .pyc : un fichier réécrit dans la même seconde, de même taille, serait pris pour l'ancien.
    sys.dont_write_bytecode = True
    importlib.invalidate_caches()
    for nom, m in list(sys.modules.items()):
        f = getattr(m, "__file__", None) or ""
        f = f.replace("\\\\", "/")
        if f.startswith(DEPOT + "/") or f.startswith(DOSSIER + "/"):
            del sys.modules[nom]


def _preparer_carnet(appareil: str):
    if DEPOT not in sys.path:
        sys.path.insert(0, DEPOT)
    import carnet

    def racines():
        """Dans le Carnet : toutes les racines existent ; leurs dossiers se choisissent sur la page Python ou dans Réglages → Dossiers sur ce PC (téléphone : on choisit les fichiers)."""
        return _ToutesRacines()

    def definir_racine(nom, dossier):
        """Dans le Carnet : sans effet ; le dossier d'une racine se choisit sur la page Python ou dans Réglages → Dossiers sur ce PC."""
        print(f"[carnet] dans le Carnet, le dossier « {nom} » se choisit sur la page Python (ou Réglages → Dossiers sur ce PC).")

    carnet.racines = racines
    carnet.definir_racine = definir_racine
    # Le script qui appelle carnet : ni carnet.py, ni ce lanceur, ni runpy.
    ici = {os.path.abspath(carnet.__file__), os.path.abspath(__file__)}

    def appelant():
        for cadre in inspect.stack()[2:]:
            f = cadre.filename
            if f.startswith("<") or os.path.abspath(f) in ici or os.path.basename(f) == "runpy.py":
                continue
            return Path(f).resolve(), cadre.lineno
        return None, None

    origine_depot = getattr(carnet, "_origine_depot", carnet.depot)
    carnet._origine_depot = origine_depot

    def depot(depart=None):
        """Dans le Carnet : \`\`/depot\`\`, la copie du dépôt dans Python (aussi pour un script d'un dossier du PC)."""
        try:
            return origine_depot(depart)
        except FileNotFoundError:
            return Path(DEPOT)

    depot.__doc__ = origine_depot.__doc__
    carnet.depot = depot
    carnet._fichier_appelant = lambda: appelant()[0]
    carnet._ligne_appelante = lambda: appelant()[1]
    origine_donnees = carnet.donnees

    def donnees(reference: str):
        """Dans le Carnet : le fichier est lu dans le dossier de la racine choisi sur ce PC (téléphone : le fichier choisi qui porte ce nom), copié dans Python à la demande, jamais envoyé ; le chemin rendu est \`\`/donnees/<racine>/<chemin>\`\`."""
        try:
            return origine_donnees(reference)
        except DonneeManquante:
            raise
        except FileNotFoundError:
            raise DonneeManquante(reference) from None

    def envoyer(message=None) -> bool:
        """Dans le Carnet : rien à faire ; figures, notes et essais vont dans le dépôt dès la fin du script (comme après un envoi depuis VS Code)."""
        print("[carnet] dans le Carnet, figures, notes et essais sont enregistrés aussitôt : rien à envoyer.")
        return True

    origine_figure = carnet.figure

    def figure(fig, nom, *args, **kwargs):
        """Dans le Carnet : pareil, et la figure va dans le dépôt dès la fin du script ; elle est aussi montrée dans la page."""
        chemin = origine_figure(fig, nom, *args, **kwargs)
        if _dossier and _script.startswith(DOSSIER + "/"):
            # Un script d'un dossier du PC : la fiche dit d'où il vient (« Python/analyse.py »).
            fiche = Path(chemin).with_suffix(".json")
            try:
                info = json.loads(fiche.read_text(encoding="utf-8"))
                rel = _rel(_script)
                info.update({"script": f"{_dossier}/{rel}", "commande": f"python {rel}", "dossier": _dossier})
                fiche.write_text(json.dumps(info, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")
            except (OSError, ValueError):
                pass
        _enregistrees[id(fig)] = _rel(chemin)
        _titres[id(fig)] = kwargs.get("titre") or (args[0] if args else "") or nom
        return chemin

    donnees.__doc__ = origine_donnees.__doc__
    figure.__doc__ = origine_figure.__doc__
    carnet.donnees = donnees
    carnet.envoyer = envoyer
    carnet.figure = figure
    if appareil:
        platform.node = lambda: appareil
    return carnet


def _instantane(depart: str | None = None) -> dict[str, tuple[float, int]]:
    out = {}
    for racine, dossiers, fichiers in os.walk(depart or DEPOT):
        dossiers[:] = [d for d in dossiers if d != "__pycache__"]
        for f in fichiers:
            p = os.path.join(racine, f)
            st = os.stat(p)
            out[p] = (st.st_mtime_ns, st.st_size)
    return out


def _produits(avant: dict) -> list[dict]:
    out = []
    for p, etat in _instantane().items():
        if avant.get(p) == etat or p == _script:
            continue
        with open(p, "rb") as fh:
            octets = fh.read()
        try:
            texte = octets.decode("utf-8")
        except UnicodeDecodeError:
            texte = None
        out.append({"path": _rel(p), "text": texte, "size": len(octets)})
    return out


def _absent(e: FileNotFoundError) -> str | None:
    """Le chemin absolu du fichier introuvable (\`\`e.filename\`\`, ou lu dans le message)."""
    nom = e.filename if isinstance(e.filename, str) else None
    if not nom:
        import re

        m = re.search(r"No such file or directory: '([^']+)'", str(e))
        nom = m.group(1) if m else None
    return os.path.abspath(nom).replace("\\\\", "/") if nom else None


def _manquant(e: BaseException) -> str | None:
    """Le fichier à copier, si l'erreur vient d'une donnée absente (« racine:chemin », /donnees/… ou /dossier/…)."""
    vus = set()
    while e is not None and id(e) not in vus:
        vus.add(id(e))
        if isinstance(e, DonneeManquante):
            return e.reference
        if isinstance(e, FileNotFoundError):
            p = _absent(e)
            if p and (p.startswith(DONNEES + "/") or p.startswith(DOSSIER + "/")):
                return p
        e = e.__cause__ or e.__context__
    return None


def _erreur(e: BaseException) -> dict:
    tb = traceback.extract_tb(e.__traceback__)
    # Les cadres du lanceur et de runpy ne disent rien à l'utilisateur.
    cadres = [c for c in tb if not c.filename.startswith("<") and os.path.basename(c.filename) not in ("runpy.py", "carnet_lanceur.py")]
    ligne = None
    for c in cadres:
        if c.filename == _script:
            ligne = c.lineno
    frames = [{"file": _rel(c.filename), "line": c.lineno or 0, "func": c.name, "code": (c.line or "").strip()} for c in cadres]
    if isinstance(e, SyntaxError):
        if e.filename == _script and e.lineno:
            ligne = e.lineno
        if e.filename:
            frames.append({"file": _rel(e.filename), "line": e.lineno or 0, "func": "", "code": (e.text or "").rstrip()})
    lignes = ["Traceback (most recent call last):\\n"] if cadres else []
    lignes += traceback.format_list(cadres)
    lignes += traceback.format_exception_only(type(e), e)
    message = e.msg if isinstance(e, SyntaxError) else str(e)
    return {"type": type(e).__name__, "message": message, "line": ligne, "frames": frames, "text": "".join(lignes).replace(DEPOT + "/", "").replace(DOSSIER + "/", "")}


def _ecrits(avant: dict) -> tuple[list[str], list[str]]:
    """Les fichiers du dossier que le script a créés ou modifiés (pas lui-même), et ceux qu'il a effacés."""
    apres = _instantane(DOSSIER) if os.path.isdir(DOSSIER) else {}
    ecrits = sorted(_rel(p) for p, etat in apres.items() if avant.get(p) != etat and p != _script)
    effaces = sorted(_rel(p) for p in avant if p not in apres)
    return ecrits, effaces


# ---- Sortie riche : les tableaux pandas montrés comme des tableaux (display, print, dernière ligne) ----

LIGNES_MONTREES = 200
COLONNES_MONTREES = 60
_sortie = None


def definir_sortie(fonction) -> None:
    """Le Carnet donne ici la fonction qui reçoit un tableau (JSON) pendant le script ; sans elle, texte."""
    global _sortie
    _sortie = fonction


def _est_pandas(v, *noms: str) -> bool:
    t = type(v)
    return t.__module__.startswith("pandas") and t.__name__ in noms


def _cellule(v):
    if v is None:
        return None
    if isinstance(v, bool):
        return v
    try:
        import numpy as np

        if isinstance(v, np.generic):
            v = v.item()
    except ImportError:
        pass
    if isinstance(v, bool):
        return v
    if isinstance(v, int):
        return v if abs(v) < 2**53 else str(v)
    if isinstance(v, float):
        return v if v == v and v not in (float("inf"), float("-inf")) else ("NaN" if v != v else str(v))
    s = str(v)
    return s if len(s) <= 200 else s[:199] + "…"


def _nom_colonne(c) -> str:
    return " / ".join(str(x) for x in c) if isinstance(c, tuple) else str(c)


def _tableau(v, titre: str = "") -> dict | None:
    """Un DataFrame ou une Series en tableau : colonnes, index, types, 200 premières lignes."""
    if _est_pandas(v, "Series"):
        nom = v.name if v.name is not None else ""
        df = v.to_frame(name=nom if nom != "" else "valeur")
        serie = True
    elif _est_pandas(v, "DataFrame"):
        df = v
        serie = False
    else:
        return None
    n, m = df.shape
    vue = df.iloc[:LIGNES_MONTREES, :COLONNES_MONTREES]
    index_nom = " / ".join(str(x) for x in df.index.names if x is not None)
    tsv = None
    if n * max(m, 1) <= 200_000:
        try:
            tsv = df.to_csv(sep="\\t", lineterminator="\\n")
        except Exception:  # noqa: BLE001
            tsv = None
    return {
        "kind": "table",
        "title": titre,
        "series": serie,
        "shape": [int(n), int(m)],
        "columns": [_nom_colonne(c) for c in vue.columns],
        "dtypes": [str(t) for t in vue.dtypes],
        "indexName": index_nom,
        "index": [_cellule(_nom_colonne(i) if isinstance(i, tuple) else i) for i in vue.index],
        "rows": [[_cellule(x) for x in ligne] for ligne in vue.itertuples(index=False, name=None)],
        "tsv": tsv,
    }


def _envoyer_tableau(t: dict) -> bool:
    if _sortie is None:
        return False
    sys.stdout.flush()
    sys.stderr.flush()
    _sortie(json.dumps(t, ensure_ascii=False, default=str))
    return True


def display(*objets, titre: str = "") -> None:
    """Dans le Carnet : montre un DataFrame ou une Series comme un tableau (comme dans Jupyter) ; le reste comme \`\`print\`\`."""
    for o in objets:
        t = _tableau(o, titre)
        if t is None or not _envoyer_tableau(t):
            _print_origine(o if t is None else repr(o))


_print_origine = builtins.print


def _print(*args, **kwargs):
    # print(df) seul : un tableau ; tout le reste comme d'habitude.
    if len(args) == 1 and kwargs.get("file") in (None, sys.stdout) and not kwargs.get("sep") and kwargs.get("end", "\\n") == "\\n":
        t = _tableau(args[0])
        if t is not None and _envoyer_tableau(t):
            return
    _print_origine(*args, **kwargs)


builtins.display = display


def _forme(v) -> str:
    forme = getattr(v, "shape", None)
    if isinstance(forme, tuple) and all(isinstance(x, int) for x in forme):
        return " × ".join(str(x) for x in forme) if forme else "scalaire"
    if isinstance(v, (str, bytes)):
        return f"{len(v)} car."
    if isinstance(v, (list, tuple, dict, set, frozenset, range)):
        return f"{len(v)} élément{'s' if len(v) > 1 else ''}"
    return ""


def _apercu(v) -> str:
    if _est_pandas(v, "DataFrame"):
        cols = [_nom_colonne(c) for c in list(v.columns)[:6]]
        return ", ".join(cols) + ("…" if v.shape[1] > 6 else "")
    try:
        r = repr(v)
    except Exception:  # noqa: BLE001
        return ""
    r = " ".join(r.split())
    return r if len(r) <= 80 else r[:79] + "…"


def variables(espace: dict | None = None) -> list[dict]:
    """Les variables du script (pas les modules, fonctions, classes ni les noms en \`\`_\`\`) : nom, type, forme, aperçu."""
    espace = espace if espace is not None else (espace_du_script(_script) or {})
    out = []
    for nom, v in espace.items():
        if nom.startswith("_") or isinstance(v, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type)) or callable(v) and not hasattr(v, "shape"):
            continue
        t = type(v)
        out.append({"name": nom, "type": t.__name__ if t.__module__ == "builtins" else f"{t.__module__.split('.')[0]}.{t.__name__}", "shape": _forme(v), "preview": _apercu(v), "table": _tableau_possible(v)})
        if len(out) >= 200:
            break
    return out


def _tableau_possible(v) -> bool:
    return _est_pandas(v, "DataFrame", "Series")


def tableau_de(nom: str) -> str:
    """Le tableau d'une variable du dernier lancement (clic dans « Variables »), ou « null »."""
    v = (espace_du_script(_script) or {}).get(nom)
    t = _tableau(v, nom) if v is not None else None
    return json.dumps(t, ensure_ascii=False, default=str)


def lancer(script: str, appareil: str = "", dossier: str = "") -> str:
    """Lance \`\`script\`\` (chemin dans le dépôt, ou dans \`\`/dossier\`\` si \`\`dossier\`\` est le nom du
    dossier du PC ouvert) ; rend un JSON : erreur, figures, fichiers écrits, variables."""
    return _tourner(script, appareil, dossier, None, 1)


def executer(script: str, code: str, ligne: int = 1, appareil: str = "", dossier: str = "") -> str:
    """Maj+Entrée : lance \`\`code\`\` (les lignes choisies du script, à partir de \`\`ligne\`\`) dans les
    variables du dernier lancement de ce script, comme une console ; rend le même JSON que \`\`lancer\`\`."""
    return _tourner(script, appareil, dossier, code, ligne)


def _tourner(script: str, appareil: str, dossier: str, code: str | None, ligne: int) -> str:
    global _script, _dossier
    _dossier = dossier
    _script = f"{DOSSIER}/{script}" if dossier else f"{DEPOT}/{script}"
    _captures.clear()
    _figures.clear()
    _enregistrees.clear()
    _titres.clear()
    if code is None:
        _oublier_modules()
    _preparer_matplotlib()
    carnet = _preparer_carnet(appareil)
    avant = _instantane()
    avant_dossier = _instantane(DOSSIER) if dossier and os.path.isdir(DOSSIER) else {}
    ancien_dossier, ancien_path, ancien_argv = os.getcwd(), list(sys.path), list(sys.argv)
    os.chdir(os.path.dirname(_script))
    sys.path.insert(0, os.path.dirname(_script))
    sys.argv = [_script]
    debut = time.time()
    erreur = None
    manquant = None
    principal = _principaux.get(_script) if code is not None else None
    if principal is None:
        principal = types.ModuleType("__main__")
        principal.__file__ = _script
        principal.__builtins__ = builtins
    espace = principal.__dict__
    _garder_espace(principal)
    ancien_main = sys.modules.get("__main__")
    sys.modules["__main__"] = principal
    print_avant = builtins.print
    builtins.print = _print
    try:
        if code is None:
            with open(_script, encoding="utf-8") as fh:
                source = fh.read()
        else:
            # Les lignes gardent leur numéro dans le script : une erreur montre la bonne ligne.
            source = "\\n" * (max(1, ligne) - 1) + textwrap.dedent(code)
        _executer_source(source, espace)
    except SystemExit as e:
        if e.code not in (None, 0):
            erreur = {"type": "SystemExit", "message": str(e.code), "line": None, "frames": [], "text": f"SystemExit: {e.code}\\n"}
    except BaseException as e:  # noqa: BLE001 — tout est rendu à la page
        manquant = _manquant(e)
        erreur = _erreur(e)
    finally:
        builtins.print = print_avant
        if ancien_main is not None:
            sys.modules["__main__"] = ancien_main
        os.chdir(ancien_dossier)
        sys.path[:] = ancien_path
        sys.argv = ancien_argv
        sys.stdout.flush()
        sys.stderr.flush()
    duree = time.time() - debut
    try:
        _figures_restantes()
    except Exception as e:  # noqa: BLE001
        erreur = erreur or _erreur(e)
    with open(_script, "rb") as fh:
        empreinte = hashlib.sha1(fh.read()).hexdigest()
    ecrits, effaces = _ecrits(avant_dossier) if dossier else ([], [])
    return json.dumps(
        {
            "error": erreur,
            "missing": manquant,
            "figures": _captures,
            "products": _produits(avant),
            "donnees": list(getattr(carnet, "_utilisees", [])),
            "empreinte": empreinte,
            "python": platform.python_version(),
            "seconds": round(duree, 2),
            "ecrits": ecrits,
            "effaces": effaces,
            "variables": variables(espace),
            "selection": code is not None,
        },
        ensure_ascii=False,
        default=str,
    )


def _executer_source(source: str, espace: dict) -> None:
    """Comme \`\`python script.py\`\`, et comme Jupyter : une dernière ligne seule (\`\`df\`\`,
    \`\`df.head()\`\`) est affichée — un appel qui ne rend pas un tableau (\`\`plt.plot(…)\`\`) ne l'est pas."""
    arbre = ast.parse(source, _script)
    dernier = arbre.body[-1] if arbre.body and isinstance(arbre.body[-1], ast.Expr) else None
    if dernier is not None:
        arbre.body.pop()
    exec(compile(arbre, _script, "exec"), espace)  # noqa: S102 — le script de l'utilisateur
    if dernier is None:
        return
    valeur = eval(compile(ast.Expression(dernier.value), _script, "eval"), espace)  # noqa: S307
    if valeur is None:
        return
    if _tableau(valeur) is not None or not isinstance(dernier.value, ast.Call):
        display(valeur)


def figure_svg(rang: int, titre: str = "") -> str:
    """Le SVG d'une figure montrée, avec son titre dans les métadonnées (« Enregistrer la figure »)."""
    return _svg(_figures[rang], titre)


def figure_png(rang: int, dpi: int = 200) -> bytes:
    buf = io.BytesIO()
    _figures[rang].savefig(buf, format="png", dpi=dpi)
    return buf.getvalue()
`),s.FS.writeFile(`/carnet/carnet_aide.py`,`"""Aide de l'éditeur Python du Carnet (Python du navigateur, Pyodide) — pas pour VS Code.

Propositions, paramètres d'un appel et documentation d'un nom, avec jedi (chargé à la première
demande), et la vérification de la syntaxe avant d'exécuter. Les variables du dernier lancement
du script (\`\`carnet_lanceur\`\`) servent à mieux connaître \`\`ax\`\`, \`\`df\`\`… Chaque fonction rend
du JSON. Testé sous CPython (\`\`npm run test:python\`\`), la partie jedi seulement s'il est installé.
"""

from __future__ import annotations

import json
import os
import re
import sys
import warnings

DEPOT = os.environ.get("CARNET_DEPOT", "/depot")
MAX_PROPOSITIONS = 150
MAX_DOC = 6000


def _espace(chemin: str) -> dict:
    """Les variables du dernier lancement de ce script (vide s'il n'a pas tourné)."""
    lanceur = sys.modules.get("carnet_lanceur")
    espace = getattr(lanceur, "espace_du_script", None)
    return (espace(chemin) if espace else None) or {}


def _script(code: str, chemin: str):
    import jedi

    # Un script d'un dossier du PC (0.87.0) arrive avec son chemin absolu (/dossier/…).
    fichier = (chemin if chemin.startswith("/") else f"{DEPOT}/{chemin}") if chemin else None
    dossier = os.path.dirname(fichier) if fichier else DEPOT
    projet = jedi.Project(DEPOT, added_sys_path=[DEPOT, dossier], smart_sys_path=False, load_unsafe_extensions=False)
    return jedi.Interpreter(code, [_espace(chemin)], path=fichier, project=projet)


def _ligne_seule(code: str, ligne: int, chemin: str):
    """La ligne seule, avec les variables du dernier lancement : quand jedi ne devine pas le type
    d'une variable dans le code (\`\`x = np.linspace(…)\`\`), il le lit sur l'objet lui-même."""
    if not _espace(chemin):
        return None
    lignes = code.split("\\n")
    return _script(lignes[ligne - 1] if 0 < ligne <= len(lignes) else "", chemin)


def prechauffer(code: str = "", chemin: str = "") -> str:
    """Charge jedi et prépare les modules importés par le script (la première proposition coûte quelques secondes)."""
    _script("import os\\nos.pa", "").complete(2, 5)
    noms = re.findall(r"^[ \\t]*import[ \\t]+([\\w.]+)(?:[ \\t]+as[ \\t]+(\\w+))?", code, re.M)
    for module, alias in noms[:4]:
        nom = alias or module.split(".")[0]
        texte = f"{code}\\n{nom}."
        _script(texte, chemin).complete(texte.count("\\n") + 1, len(nom) + 1)
    return "{}"


def completer(code: str, ligne: int, colonne: int, chemin: str = "") -> str:
    """Les propositions à la position (ligne depuis 1, colonne en caractères) ; \`\`more\`\` : liste coupée."""
    tout = _script(code, chemin).complete(ligne, colonne)
    if not tout:
        seule = _ligne_seule(code, ligne, chemin)
        tout = seule.complete(1, colonne) if seule else []
    out = [{"name": c.name, "type": c.type} for c in tout[:MAX_PROPOSITIONS]]
    return json.dumps({"items": out, "more": len(tout) > MAX_PROPOSITIONS}, ensure_ascii=False)


def _signatures(nom) -> list[str]:
    vus, out = set(), []
    try:
        for s in nom.get_signatures():
            t = s.to_string()
            if t not in vus:
                vus.add(t)
                out.append(t)
    except Exception:  # noqa: BLE001 — jedi peut échouer sur un objet compilé
        pass
    return out[:4]


def _doc(nom) -> dict:
    try:
        doc = nom.docstring(raw=True)
    except Exception:  # noqa: BLE001
        doc = ""
    return {
        "name": nom.name,
        "full": nom.full_name or "",
        "type": nom.type,
        "signatures": _signatures(nom),
        "doc": (doc or "")[:MAX_DOC],
        "module": nom.module_name or "",
    }


def detailler(code: str, ligne: int, colonne: int, chemin: str, nom: str) -> str:
    """La documentation d'une proposition (celle qui est choisie dans la liste)."""
    tout = _script(code, chemin).complete(ligne, colonne)
    if not any(c.name == nom for c in tout):
        seule = _ligne_seule(code, ligne, chemin)
        tout = seule.complete(1, colonne) if seule else []
    for c in tout:
        if c.name == nom:
            return json.dumps(_doc(c), ensure_ascii=False)
    return "null"


def documenter(code: str, ligne: int, colonne: int, chemin: str = "") -> str:
    """La documentation du nom à la position (survol, F1), ou \`\`null\`\`."""
    s = _script(code, chemin)
    noms = s.help(ligne, colonne) or s.infer(ligne, colonne)
    seule = None if noms else _ligne_seule(code, ligne, chemin)
    if seule:
        noms = seule.help(1, colonne) or seule.infer(1, colonne)
    for n in noms:
        if n.type == "keyword" and not n.docstring(raw=True):
            continue
        return json.dumps(_doc(n), ensure_ascii=False)
    return "null"


def parametres(code: str, ligne: int, colonne: int, chemin: str = "") -> str:
    """L'appel en cours : nom, paramètres (des variantes, sans doublon), le paramètre tapé."""
    out, vus = [], set()
    signatures = _script(code, chemin).get_signatures(ligne, colonne)
    if not signatures:
        seule = _ligne_seule(code, ligne, chemin)
        signatures = seule.get_signatures(1, colonne) if seule else []
    doc = ""
    for s in signatures:
        params = [p.to_string() for p in s.params]
        cle = tuple(params)
        if cle in vus:
            continue
        vus.add(cle)
        if not out:
            try:
                doc = s.docstring(raw=True)
            except Exception:  # noqa: BLE001
                doc = ""
        out.append({"name": s.name, "params": params, "index": s.index, "doc": doc[:1500] if not out else ""})
    return json.dumps({"signatures": out[:4], "variants": len(out)}, ensure_ascii=False)


def verifier(code: str, chemin: str = "script.py") -> str:
    """La première erreur de syntaxe (ligne, colonne, message), ou \`\`null\`\` : sans rien exécuter."""
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            compile(code, chemin, "exec", dont_inherit=True)
    except SyntaxError as e:
        return json.dumps({"line": e.lineno or 1, "column": e.offset or 0, "message": e.msg, "type": type(e).__name__}, ensure_ascii=False)
    except (ValueError, OverflowError) as e:  # octet nul, nombre trop grand…
        return json.dumps({"line": 1, "column": 0, "message": str(e), "type": type(e).__name__}, ensure_ascii=False)
    return "null"
`),s.runPython(`import sys; sys.path.insert(0, '/carnet')`)}return m.length&&(await s.loadPackage(m,{messageCallback:()=>void 0,errorCallback:t=>e({type:`out`,stream:`err`,text:t})}),m.forEach(e=>f.add(e))),l||(l=s.runPython(`import carnet_lanceur; carnet_lanceur.lancer`),u=s.runPython(`carnet_lanceur.executer`),s.runPython(`carnet_lanceur.definir_sortie`)(t=>e({type:`rich`,json:t})),e({type:`ready`,python:c.python})),s}function m(e,t){for(let n of t)e.FS.mkdirTree(n.path.slice(0,n.path.lastIndexOf(`/`))||`/`),e.FS.writeFile(n.path,typeof n.data==`string`?n.data:new Uint8Array(n.data))}function h(e,t,n=[]){if(!e.FS.analyzePath(t).exists)return n;for(let r of e.FS.readdir(t)){if(r===`.`||r===`..`)continue;let i=`${t}/${r}`;e.FS.isDir(e.FS.stat(i).mode)?h(e,i,n):n.push(i)}return n}function g(e,t,n){e.FS.mkdirTree(d);let r=/* @__PURE__ */ new Set([...t.keep,...n.map(e=>e.path)]);for(let n of h(e,d))(t.reset||!r.has(n))&&e.FS.unlink(n)}let _=null;const v={warm:`prechauffer(code, chemin)`,complete:`completer(code, ligne, colonne, chemin)`,detail:`detailler(code, ligne, colonne, chemin, nom)`,signature:`parametres(code, ligne, colonne, chemin)`,help:`documenter(code, ligne, colonne, chemin)`,syntax:`verifier(code, chemin)`};async function y(e){if(!s&&!e.boot)return null;let t=await p(e.base,[]);if(e.op!==`syntax`){_??=t.loadPackage([`jedi`],{messageCallback:()=>void 0}).then(()=>void 0),await _,t.FS.analyzePath(`/depot/carnet.py`).exists||(t.FS.mkdirTree(`/depot`),t.FS.writeFile(`/depot/carnet.py`,e.carnet),t.FS.writeFile(`/depot/.carnet.json`,`{}
`));let i=[];for(let t of e.packages){let e=c?.packages[t];e&&!f.has(t)&&await caches.open(r).then(t=>t.match(`${n}${e.file}`)).catch(()=>void 0)&&i.push(t)}i.length&&(await t.loadPackage(i,{messageCallback:()=>void 0}),i.forEach(e=>f.add(e)))}let i=t.toPy({code:e.code,ligne:e.line,colonne:e.column,chemin:e.script,nom:e.name??``});try{return t.runPython(`import carnet_aide\ncarnet_aide.${v[e.op]}`,{globals:i})}finally{i.destroy()}}let b=Promise.resolve();self.onmessage=e=>{b=b.then(()=>x(e.data))};async function x(t){if(t.type===`assist`){let n=await y(t).catch(()=>null);e({type:`assist`,id:t.id,json:n})}else try{if(t.type===`run`){let n=await p(t.base,t.packages);t.folder&&g(n,t.folder,t.files),m(n,t.files),n.setStdout({batched:t=>e({type:`out`,stream:`out`,text:t})}),n.setStderr({batched:t=>e({type:`out`,stream:`err`,text:t})});let r=t.selection?.code??new TextDecoder().decode(n.FS.readFile(`${t.folder?d:`/depot`}/${t.script}`));await n.loadPackagesFromImports(r,{messageCallback:()=>void 0}).catch(()=>void 0);let i=t.selection?u(t.script,t.selection.code,t.selection.line,t.device,t.folder?.name??``):l(t.script,t.device,t.folder?.name??``),a=JSON.parse(i),o=(a.ecrits??[]).flatMap(e=>{try{return[{path:e,data:n.FS.readFile(`${d}/${e}`).slice().buffer}]}catch{return[]}});e({type:`done`,id:t.id,result:a,written:o},o.map(e=>e.data))}else if(t.type===`svg`){let n=s.runPython(`import carnet_lanceur; carnet_lanceur.figure_svg(${Math.trunc(t.rank)}, ${JSON.stringify(t.title)})`);e({type:`svg`,id:t.id,svg:n})}else if(t.type===`table`){let n=s.toPy({nom:t.name});try{e({type:`table`,id:t.id,json:s.runPython(`import carnet_lanceur; carnet_lanceur.tableau_de(nom)`,{globals:n})})}finally{n.destroy()}}else if(t.type===`png`){let n=s.runPython(`import carnet_lanceur; carnet_lanceur.figure_png(${Math.trunc(t.rank)}, ${Math.trunc(t.dpi)})`),r=n.toJs().slice();n.destroy(),e({type:`png`,id:t.id,png:r.buffer},[r.buffer])}}catch(n){e({type:`fatal`,id:t.id,message:n instanceof Error?n.message:String(n)})}}