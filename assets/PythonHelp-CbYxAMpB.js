import{Su as e,nd as t,or as n}from"./index-C3uM8n_P.js";import{t as r}from"./clipboard-aNzea-wr.js";import{t as i}from"./carnet-DGftjjvP.js";var a=t();function o(e){let t=[],n=0,r=``,i=0;for(let a=0;a<e.length;a++){let o=e[a];r?o===`\\`?a++:o===r&&(r=``):o===`"`||o===`'`?r=o:`([{`.includes(o)?n++:`)]}`.includes(o)?n--:o===`,`&&n===0&&(t.push(e.slice(i,a)),i=a+1)}return t.push(e.slice(i)),t.map(e=>e.trim()).filter(Boolean)}function s(e){let t=c(e,`=`),n=t[0],r=n.indexOf(`:`);return{name:(r<0?n:n.slice(0,r)).trim(),default:t.length>1?t.slice(1).join(`=`).trim():null}}function c(e,t){let n=0,r=``;for(let i=0;i<e.length;i++){let a=e[i];if(r)a===r&&(r=``);else if(a===`"`||a===`'`)r=a;else if(`([{`.includes(a))n++;else if(`)]}`.includes(a))n--;else if(a===t&&n===0)return[e.slice(0,i),e.slice(i+1)]}return[e]}var l=e=>e.map(e=>e.default===null?e.name:`${e.name}=${e.default}`).join(`, `);function u(e){let t=e.filter(e=>e.trim()).map(e=>/^ */.exec(e)[0].length),n=t.length?Math.min(...t):0;return e.map(e=>e.slice(n))}function d(e,t){let n=e[t];if(!n)return null;let r=/^\s*("""|''')(.*)$/.exec(n);if(!r)return null;let i=r[1],a=r[2];if(a.includes(i))return a.slice(0,a.indexOf(i));let o=[a];for(let n=t+1;n<e.length;n++){let t=e[n],r=t.indexOf(i);if(r>=0){o.push(t.slice(0,r));break}o.push(t)}return[o[0],...u(o.slice(1))].join(`
`).trim()}function f(e){let t=e.split(`
`),n=new Map;return t.forEach((e,r)=>{let i=/^\s+def\s+(\w+)\s*\(/.exec(e);if(!i)return;let a=r;for(;a<t.length&&!/\)\s*(->[^:]*)?:\s*$/.test(t[a]);)a++;let o=d(t,a+1);o?.startsWith(`Dans le Carnet :`)&&n.set(i[1],o.slice(16).trim().replace(/\s+/g,` `))}),n}function p(e,t){let n=e.split(`
`),r=f(t),i=[];for(let e=0;e<n.length;e++){let t=/^def\s+([A-Za-z]\w*)\s*\(/.exec(n[e]);if(!t)continue;let a=n[e],c=e;for(;!/\)\s*(->\s*[^:]+)?:\s*$/.test(a)&&c+1<n.length;)a+=` ${n[++c].trim()}`;let f=a.indexOf(`(`),p=a.lastIndexOf(`)`),m=o(a.slice(f+1,p)).filter(e=>e!==`*`&&e!==`/`).map(s),h=(/->\s*([^:]+):\s*$/.exec(a.slice(p))?.[1]??``).trim(),g=(d(n,c+1)??``).split(/\n\s*\n/),_=``,v=[],y=null;for(let e=1;e<g.length;e++){let t=g[e];if(/^Exemples?\s*::\s*$/.test(t.trim())){_=u(g.slice(e+1).join(`

`).split(`
`)).join(`
`).trim();break}let n=t.replace(/\s*\n\s*/g,` `).trim();n.startsWith(`Dans le Carnet :`)?y=n.slice(16).trim():v.push(n)}let b=t[1];i.push({name:b,signature:`${b}(${l(m)})`,params:m,returns:h,summary:(g[0]??``).replace(/\s*\n\s*/g,` `).trim(),body:v,example:_,inCarnet:r.get(b)??y}),e=c}return{summary:(d(n,0)??``).split(`
`)[0]??``,functions:i,show:r.get(`show`)??null}}var m=[`donnees`,`figure`,`note`,`essai`,`envoyer`,`depot`,`racines`,`definir_racine`],h=e=>m.includes(e)?m.indexOf(e):m.length;function g(t,n){let r=e(n).split(/\s+/).filter(Boolean);return r.length?t.map(t=>{let n=e(t.name),i=e([t.name,t.summary,...t.body,t.inCarnet??``,t.example].join(` `));return r.every(e=>i.includes(e))?{d:t,score:r.some(e=>n.startsWith(e))?0:r.some(e=>n.includes(e))?1:2}:null}).filter(e=>e!==null).sort((e,t)=>e.score-t.score||h(e.d.name)-h(t.d.name)).map(e=>e.d):[...t].sort((e,t)=>h(e.name)-h(t.name))}function _(e){let t=[],n=/``(.+?)``|`([^`]+)`/g,r=0;for(let i of e.matchAll(n))i.index>r&&t.push({code:!1,text:e.slice(r,i.index)}),t.push({code:!0,text:i[1]??i[2]}),r=i.index+i[0].length;return r<e.length&&t.push({code:!1,text:e.slice(r)}),t}var v=[{id:`dossier`,title:`Un dossier du PC, comme dans VS Code`,paragraphs:[`Sur un PC (Edge, Chrome) : « Ouvrir un dossier… » (par exemple CARNET\\Python dans OneDrive). Ses fichiers sont à gauche ; un clic ouvre un script, un texte, un CSV (« Tableau » pour le voir en colonnes), une image ou un Excel en aperçu.`,'Le script tourne dans son dossier, comme `python analyse.py` : `pd.read_excel("abc.xlsx")`, `open("file.txt")`, `from outils import …` marchent tels quels. Ce qu\'il écrit (`plt.savefig`, `to_csv`, `to_excel`…) arrive dans le dossier, marqué U (nouveau) ou M (modifié). Glisser un fichier dans le code écrit la ligne qui le lit.',"Supprimer range le fichier dans `.supprimes/` du dossier : rien n'est effacé. Rien du dossier ne part vers GitHub."]},{id:`meme-script`,title:`Un script, deux endroits`,paragraphs:["Le même script marche ici et dans VS Code. Les lignes du début (« ne pas modifier ») trouvent `carnet.py` à la racine du dépôt, où que soit le script : garde-les en haut de chaque script.",`Un nouveau script part d'un modèle : ces lignes, numpy, matplotlib et une courbe d'exemple.`],code:`import sys, pathlib
sys.path.insert(0, str(next(p for p in pathlib.Path(__file__).resolve().parents if (p / ".carnet.json").exists())))
import carnet`},{id:`donnees`,title:`Les données`,paragraphs:['Les données brutes restent sur la clé ou le disque : on les désigne par « racine:chemin », par exemple `carnet.donnees("essais:serie-a/E3/E3.csv")`. La racine dit où est le dossier sur chaque PC.',`Ici, sur le PC (Edge, Chrome) : choisis le dossier de la racine une fois (sous le code, ou Réglages → Dossiers sur ce PC) ; il est seulement lu. Sur le téléphone : choisis les fichiers. Rien n'est envoyé dans le dépôt. 150 Mo au plus par fichier.`,'Dans VS Code : une fois par PC, `python carnet.py racine essais "E:\\"` dans le terminal.']},{id:`figures`,title:`Les figures`,paragraphs:["`plt.show()` montre les figures à droite du code (sur le téléphone : dessous). « Enregistrer la figure » la range dans la campagne du script, avec sa fiche (script, ligne, données).",'Ou directement dans le script : `carnet.figure(fig, "nom", titre="…")`. Un nuage de milliers de points : `ax.plot(…, rasterized=True)` allège beaucoup le SVG.']},{id:`enregistrer`,title:`Enregistrer`,paragraphs:[`Le script s'enregistre tout seul une seconde après la dernière frappe (Ctrl+S pour tout de suite).`,"Ce que `carnet.figure`, `carnet.note` et `carnet.essai` écrivent va dans le dépôt à la fin du script. Les autres fichiers écrits par le script se téléchargent sous la sortie."]},{id:`vscode`,title:`Dans VS Code`,paragraphs:["Le bouton « VS Code » ouvre le script sur ce PC. À la fin d'un script lancé dans VS Code, `carnet.envoyer()` envoie figures, notes et essais vers le dépôt ; ici, il n'a rien à faire."]},{id:`editeur`,title:`L'éditeur`,paragraphs:[`Ctrl+Espace : propositions (noms, fonctions, et après un point, ce que contient le module ou l'objet). Elles s'ouvrent aussi seules après « . ». ↑ ↓ pour choisir, Entrée ou Tab pour prendre, Échap pour fermer.`,`Après « ( » : les paramètres de la fonction, celui que tu tapes en gras. F1 (ou le bouton « ? ») : la documentation du nom sous le curseur ; avec la souris, laisse-la sur un nom.`,`Pour numpy, pandas, matplotlib, scipy et le reste de Python, l'aide vient de Python lui-même : elle est complète une fois Python chargé (après un premier « Exécuter »), et encore meilleure sur les variables après avoir exécuté le script.`,`Tab : 4 espaces (ou décale les lignes choisies), Maj+Tab : l'inverse, Entrée garde le retrait, Ctrl+Entrée exécute, Échap puis Tab sort de l'éditeur.`]},{id:`limites`,title:`Ce qui ne marche pas ici`,paragraphs:["Python tourne dans le navigateur : pas d'Internet depuis le script, pas de `input()`, seulement la bibliothèque standard, numpy, pandas, matplotlib, scipy, openpyxl et xlrd (chargés tout seuls d'après les import). Plus lent que sur le PC. « Arrêter » redémarre Python. Un fichier de plus de 50 Mo du dossier n'est copié dans Python que si le script l'ouvre (150 Mo au plus)."]}],y=[{name:`Python`,href:`https://docs.python.org/fr/3/library/index.html`,what:`la bibliothèque standard (en français)`},{name:`numpy`,href:`https://numpy.org/doc/stable/reference/index.html`,what:`tableaux, calcul`},{name:`pandas`,href:`https://pandas.pydata.org/docs/reference/index.html`,what:`tableaux de données, CSV, Excel`},{name:`matplotlib`,href:`https://matplotlib.org/stable/api/index.html`,what:`figures`},{name:`scipy`,href:`https://docs.scipy.org/doc/scipy/reference/index.html`,what:`ajustements, interpolation, signal`}];function b(e){let t=new Map;for(let n of e.matchAll(/^[ \t]*import[ \t]+([^\n#]+)/gm))for(let e of o(n[1])){let n=/^([\w.]+)(?:\s+as\s+(\w+))?$/.exec(e.trim());n&&t.set(n[2]??n[1].split(`.`)[0],n[2]?n[1]:n[1].split(`.`)[0])}for(let n of e.matchAll(/^[ \t]*from[ \t]+([\w.]+)[ \t]+import[ \t]+\(?([^\n#)]+)/gm))for(let e of o(n[2])){let r=/^(\w+)(?:\s+as\s+(\w+))?$/.exec(e.trim());r&&t.set(r[2]??r[1],`${n[1]}.${r[1]}`)}return t}var x=/^(os|sys|re|math|json|csv|datetime|pathlib|statistics|itertools|functools|collections|random|time|shutil|glob|string|textwrap|typing|dataclasses|io|zipfile|decimal|fractions)(\.|$)/;function S(e){if(!/^[\w.]+$/.test(e))return null;if(/^numpy\.\w/.test(e))return`https://numpy.org/doc/stable/reference/generated/${e}.html`;if(/^pandas\.\w/.test(e))return`https://pandas.pydata.org/docs/reference/api/${e}.html`;if(/^matplotlib\.pyplot\.\w/.test(e))return`https://matplotlib.org/stable/api/_as_gen/${e}.html`;if(/^scipy\.\w+\.\w/.test(e))return`https://docs.scipy.org/doc/scipy/reference/generated/${e}.html`;let t=x.exec(e);return t?`https://docs.python.org/fr/3/library/${t[1]}.html${e.includes(`.`)?`#${e}`:``}`:null}function C(e,t){let[n=``,...r]=e.split(`.`),i=b(t).get(n);return i?[i,...r].join(`.`):e}var w=p(i,`"""Lanceur des scripts dans le Carnet (Python du navigateur, Pyodide) — pas pour VS Code.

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

import datetime as _dt
import hashlib
import inspect
import io
import json
import os
import platform
import runpy
import sys
import time
import traceback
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


def espace_du_script(script: str) -> dict | None:
    """Les variables du script à la fin de son dernier lancement (ou là où il s'est arrêté)."""
    return _espaces.get(script if script.startswith("/") else f"{DEPOT}/{script}")


def _garder_espace(espace: dict) -> None:
    # Un seul script gardé : ses données restent en mémoire jusqu'au lancement suivant.
    _espaces.clear()
    _espaces[_script] = espace


def _espace_de_l_erreur(e: BaseException) -> dict | None:
    tb = e.__traceback__
    trouve = None
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == _script and tb.tb_frame.f_code.co_name == "<module>":
            trouve = tb.tb_frame.f_globals
        tb = tb.tb_next
    return trouve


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


def lancer(script: str, appareil: str = "", dossier: str = "") -> str:
    """Lance \`\`script\`\` (chemin dans le dépôt, ou dans \`\`/dossier\`\` si \`\`dossier\`\` est le nom du
    dossier du PC ouvert) ; rend un JSON : erreur, figures, fichiers écrits."""
    global _script, _dossier
    _dossier = dossier
    _script = f"{DOSSIER}/{script}" if dossier else f"{DEPOT}/{script}"
    _captures.clear()
    _figures.clear()
    _enregistrees.clear()
    _titres.clear()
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
    try:
        _garder_espace(runpy.run_path(_script, run_name="__main__"))
    except SystemExit as e:
        if e.code not in (None, 0):
            erreur = {"type": "SystemExit", "message": str(e.code), "line": None, "frames": [], "text": f"SystemExit: {e.code}\\n"}
    except BaseException as e:  # noqa: BLE001 — tout est rendu à la page
        manquant = _manquant(e)
        erreur = _erreur(e)
        espace = _espace_de_l_erreur(e)
        if espace is not None:
            _garder_espace(espace)
    finally:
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
        },
        ensure_ascii=False,
    )


def figure_svg(rang: int, titre: str = "") -> str:
    """Le SVG d'une figure montrée, avec son titre dans les métadonnées (« Enregistrer la figure »)."""
    return _svg(_figures[rang], titre)


def figure_png(rang: int, dpi: int = 200) -> bytes:
    buf = io.BytesIO()
    _figures[rang].savefig(buf, format="png", dpi=dpi)
    return buf.getvalue()
`),T=new Set(w.functions.map(e=>e.name)),E=e=>w.functions.find(t=>t.name===e)??null,D=n();function O({text:e}){return(0,D.jsx)(D.Fragment,{children:_(e).map((e,t)=>e.code?(0,D.jsx)(`code`,{children:e.text},t):(0,D.jsx)(`span`,{children:e.text},t))})}function k({d:e,onInsert:t,H:n}){let[i,o]=(0,a.useState)(!1);return(0,D.jsxs)(`article`,{className:`aide-fonction`,id:`aide-${e.name}`,tabIndex:-1,children:[(0,D.jsxs)(n,{children:[(0,D.jsxs)(`code`,{children:[`carnet.`,e.signature]}),e.returns?(0,D.jsxs)(`span`,{className:`discret petit`,children:[` → `,e.returns]}):null]}),(0,D.jsx)(`p`,{children:(0,D.jsx)(O,{text:e.summary})}),e.body.map(e=>(0,D.jsx)(`p`,{className:`petit`,children:(0,D.jsx)(O,{text:e})},e)),(0,D.jsxs)(`p`,{className:`petit aide-carnet`,children:[(0,D.jsx)(`strong`,{children:`Dans le Carnet :`}),` `,e.inCarnet?(0,D.jsx)(O,{text:e.inCarnet}):`pareil que dans VS Code.`]}),e.example?(0,D.jsxs)(`div`,{className:`aide-exemple`,children:[(0,D.jsx)(`pre`,{tabIndex:0,"aria-label":`Exemple de carnet.${e.name}`,children:e.example}),(0,D.jsxs)(`div`,{className:`actions gauche`,children:[t?(0,D.jsx)(`button`,{className:`bouton petit principal`,onClick:()=>t(e.example),"aria-label":`Insérer l'exemple de carnet.${e.name} dans le script`,children:`Insérer`}):null,(0,D.jsx)(`button`,{className:`bouton petit`,onClick:()=>void r(e.example).then(e=>o(e)),"aria-label":`Copier l'exemple de carnet.${e.name}`,children:i?`Copié`:`Copier`})]})]}):null]})}function A({onInsert:t,focus:n,headingLevel:r=2}){let[i,o]=(0,a.useState)(``),s=e(i.trim()),c=g(w.functions,i),l=s?v.filter(t=>s.split(/\s+/).every(n=>e([t.title,...t.paragraphs,t.code??``].join(` `)).includes(n))):v,u=`h${r}`,d=`h${r+1}`;return(0,a.useEffect)(()=>{if(!n)return;let e=document.getElementById(`aide-${n.name}`);e?.scrollIntoView({block:`start`}),e?.focus({preventScroll:!0})},[n]),(0,D.jsxs)(`div`,{className:`aide-python`,children:[(0,D.jsx)(`input`,{type:`search`,className:`aide-recherche`,value:i,onChange:e=>o(e.target.value),placeholder:`Chercher (figure, données, racine…)`,"aria-label":`Chercher dans l'aide Python`}),(0,D.jsxs)(`section`,{"aria-labelledby":`aide-carnet-titre`,children:[(0,D.jsx)(u,{id:`aide-carnet-titre`,children:`Le module carnet`}),s?null:(0,D.jsx)(`p`,{className:`petit discret`,children:(0,D.jsx)(O,{text:`${w.summary} \`import carnet\` en haut du script, puis :`})}),c.length?c.map(e=>(0,D.jsx)(k,{d:e,onInsert:t,H:d},e.name)):(0,D.jsxs)(`p`,{className:`discret petit`,children:[`Aucune fonction de carnet ne parle de « `,i,` ».`]})]}),l.length?(0,D.jsxs)(`section`,{"aria-labelledby":`aide-demarrer-titre`,children:[(0,D.jsx)(u,{id:`aide-demarrer-titre`,children:`Bien démarrer`}),l.map(e=>(0,D.jsxs)(`div`,{className:`aide-guide`,children:[(0,D.jsx)(d,{children:e.title}),e.paragraphs.map(e=>(0,D.jsx)(`p`,{className:`petit`,children:(0,D.jsx)(O,{text:e})},e)),e.code?(0,D.jsx)(`pre`,{className:`aide-code`,tabIndex:0,"aria-label":`Code : ${e.title}`,children:e.code}):null]},e.id)),w.show&&!s?(0,D.jsxs)(`p`,{className:`petit`,children:[(0,D.jsx)(`code`,{children:`plt.show()`}),` : `,(0,D.jsx)(O,{text:w.show})]}):null]}):null,(0,D.jsxs)(`section`,{"aria-labelledby":`aide-modules-titre`,children:[(0,D.jsx)(u,{id:`aide-modules-titre`,children:`Les autres modules`}),(0,D.jsx)(`p`,{className:`petit discret`,children:`Dans l'éditeur, F1 sur un nom de numpy, pandas… montre sa documentation. La documentation complète, en ligne :`}),(0,D.jsx)(`ul`,{className:`aide-liens`,children:y.map(e=>(0,D.jsxs)(`li`,{children:[(0,D.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,children:e.name}),` `,(0,D.jsxs)(`span`,{className:`discret petit`,children:[`— `,e.what]})]},e.name))})]})]})}export{S as a,C as c,E as i,w as n,l as o,T as r,_ as s,A as t};