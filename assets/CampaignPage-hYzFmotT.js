import{$n as e,At as t,Ft as n,Mt as r,Nt as i,Qn as a,Xn as o,Yn as s,Zn as c,_ as l,_i as u,ar as d,cr as f,dr as p,er as m,fr as h,gr as g,hr as _,ir as v,jt as y,lr as b,m as x,mr as S,nr as C,or as w,pi as T,pr as E,qn as D,rr as O,sr as k,tr as A,ur as j,wi as M}from"./index-bpMVuJfv.js";var N=M(),P=`"""Carnet : l'outil Python des scripts de la thèse (un seul fichier, sans dépendance).

Dans un script rangé dans le dépôt du Carnet (par exemple
\`\`campagnes/ma-campagne/scripts/sigma_T.py\`\`) ::

    import carnet

    chemin = carnet.donnees("essais:ma-campagne/E3/E3.steps.tracking.csv")
    # ... lire, calculer, tracer avec matplotlib ...
    carnet.figure(fig, "sigma-T", titre="σ(T), essais 3 et 4")
    carnet.essai("E3", etat="rupture à −24,1 °C", validite="valide")   # la fiche de l'essai
    carnet.note("Dépouillement E3", "Pente de la partie linéaire : 1,8 MPa/°C.")  # carnet de bord
    carnet.envoyer()   # tout part vers le Carnet (git add, commit, push)

La figure est enregistrée en SVG dans \`\`campagnes/<campagne>/figures/\`\`, avec à côté un
petit fichier \`\`.json\`\` : le script et la ligne qui l'ont produite, la date, le PC, les
données utilisées. Le Carnet la montre dans la campagne (PC et téléphone), avec un lien
qui rouvre le script dans VS Code à la bonne ligne.

Les données brutes restent où elles sont (clé USB, disque) : une « racine » par PC dit où.
À faire une fois sur chaque PC ::

    python carnet.py racine essais "E:\\\\"
    python carnet.py racine recherche "C:\\\\Users\\\\moi\\\\Recherche"
    python carnet.py racines          # voir les racines de ce PC
    python carnet.py verifier         # dépôt trouvé ? racines présentes ?
"""

from __future__ import annotations

import datetime as _dt
import hashlib
import inspect
import json
import os
import platform
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

__all__ = ["donnees", "figure", "note", "essai", "envoyer", "racines", "depot"]

MARQUE = ".carnet.json"
TAILLE_MAX_SVG = 2 * 1024 * 1024

_utilisees: list[str] = []
_produits: list[Path] = []


# ---- Où sommes-nous --------------------------------------------------------------------


def _fichier_appelant() -> Path | None:
    """Le script qui appelle le Carnet (le premier cadre hors de ce module)."""
    ici = Path(__file__).resolve()
    for cadre in inspect.stack()[1:]:
        f = cadre.filename
        if f.startswith("<"):
            continue
        p = Path(f).resolve()
        if p != ici:
            return p
    return None


def _ligne_appelante() -> int | None:
    ici = Path(__file__).resolve()
    for cadre in inspect.stack()[1:]:
        if not cadre.filename.startswith("<") and Path(cadre.filename).resolve() != ici:
            return cadre.lineno
    return None


def depot(depart: Path | None = None) -> Path:
    """Racine du dépôt du Carnet : le premier dossier parent qui contient \`\`.carnet.json\`\`."""
    debut = depart or _fichier_appelant() or Path.cwd()
    debut = debut if debut.is_dir() else debut.parent
    for p in [debut, *debut.parents]:
        if (p / MARQUE).exists():
            return p
    raise FileNotFoundError(
        f"Dépôt du Carnet introuvable au-dessus de {debut} (pas de fichier {MARQUE}). "
        "Le script doit être rangé dans le dossier du dépôt cloné sur ce PC."
    )


# ---- Racines des données (propres à chaque PC) -----------------------------------------


def _fichier_racines() -> Path:
    return Path(os.environ.get("CARNET_RACINES") or Path.home() / ".carnet" / "racines.json")


def racines() -> dict[str, str]:
    """Les racines de ce PC : nom → dossier (\`\`{"essais": "E:/"}\`\`)."""
    f = _fichier_racines()
    if not f.exists():
        return {}
    try:
        brut = json.loads(f.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return {str(k): str(v) for k, v in brut.items()} if isinstance(brut, dict) else {}


def definir_racine(nom: str, dossier: str) -> None:
    f = _fichier_racines()
    f.parent.mkdir(parents=True, exist_ok=True)
    r = racines()
    r[nom] = dossier
    f.write_text(json.dumps(r, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")


def donnees(reference: str) -> Path:
    """Chemin, sur ce PC, d'un fichier de données désigné par « racine:chemin ».

    Sans « : », le chemin est relatif au dépôt (petites données rangées avec les scripts).
    """
    if ":" in reference and not re.match(r"^[A-Za-z]:[\\\\/]", reference):
        nom, rel = reference.split(":", 1)
        r = racines()
        if nom not in r:
            raise FileNotFoundError(
                f"Racine « {nom} » inconnue sur ce PC. Une fois pour toutes : "
                f'python carnet.py racine {nom} "<dossier>"   (racines connues : {", ".join(r) or "aucune"})'
            )
        chemin = Path(r[nom]) / rel
        if not chemin.exists():
            raise FileNotFoundError(f"{reference} : {chemin} n'existe pas (la clé USB est-elle branchée ?)")
    else:
        chemin = depot() / reference
        if not chemin.exists():
            raise FileNotFoundError(f"{reference} : {chemin} n'existe pas.")
    if reference not in _utilisees:
        _utilisees.append(reference)
    return chemin


# ---- Figures ---------------------------------------------------------------------------


def _slug(texte: str) -> str:
    ascii_ = unicodedata.normalize("NFKD", texte).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-z0-9]+", "-", ascii_.lower()).strip("-")
    return s[:60].strip("-") or "figure"


def _campagne_du_script(script: Path, racine: Path) -> str | None:
    try:
        parts = script.relative_to(racine).parts
    except ValueError:
        return None
    return parts[1] if len(parts) > 2 and parts[0] == "campagnes" else None


def figure(fig, nom: str, titre: str = "", campagne: str | None = None, png: bool = False) -> Path:
    """Enregistre une figure matplotlib (ou tout objet qui a \`\`savefig\`\`) en SVG, pour le Carnet.

    \`\`campagne\`\` : le dossier de la campagne (\`\`ma-campagne\`\`) ; par défaut, celle du script.
    \`\`png\`\` : enregistre aussi un PNG (pour une présentation).
    """
    script = _fichier_appelant()
    ligne = _ligne_appelante()
    racine = depot(script)
    slug = campagne or (_campagne_du_script(script, racine) if script else None)
    dossier = racine / "campagnes" / slug / "figures" if slug else racine / "figures"
    dossier.mkdir(parents=True, exist_ok=True)
    base = _slug(nom)
    svg = dossier / f"{base}.svg"

    rel_script = script.relative_to(racine).as_posix() if script and racine in script.parents else (str(script) if script else "")
    quand = _dt.datetime.now().replace(microsecond=0)
    meta_svg = {"Title": titre or nom, "Date": quand.isoformat(), "Creator": "Carnet", "Source": rel_script}
    try:
        fig.savefig(svg, format="svg", metadata=meta_svg)
    except TypeError:
        fig.savefig(svg, format="svg")
    if png:
        fig.savefig(dossier / f"{base}.png", format="png", dpi=200)

    empreinte = hashlib.sha1(script.read_bytes()).hexdigest() if script and script.exists() else ""
    info = {
        "titre": titre or nom,
        "script": rel_script,
        "ligne": ligne,
        "date": quand.isoformat(),
        "poste": platform.node(),
        "python": platform.python_version(),
        "donnees": list(_utilisees),
        "empreinteScript": empreinte,
        "commande": f"python {rel_script}" if rel_script else "",
    }
    (dossier / f"{base}.json").write_text(json.dumps(info, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")
    _produits.extend([svg, dossier / f"{base}.json"] + ([dossier / f"{base}.png"] if png else []))

    taille = svg.stat().st_size
    if taille > TAILLE_MAX_SVG:
        print(
            f"[carnet] {svg.name} pèse {taille / 1e6:.1f} Mo : pour les nuages de points, "
            "ax.plot(..., rasterized=True) allège beaucoup le SVG.",
            file=sys.stderr,
        )
    print(f"[carnet] figure enregistrée : {svg.relative_to(racine).as_posix()}")
    return svg


# ---- Carnet de bord et essais ------------------------------------------------------------


def _slug_carnet(titre: str) -> str:
    """Le même nom de fichier que le Carnet (src/core/text.ts, slugify)."""
    t = titre.replace("œ", "oe").replace("Œ", "OE").replace("æ", "ae").replace("Æ", "AE").replace("ß", "ss")
    ascii_ = unicodedata.normalize("NFD", t)
    ascii_ = "".join(c for c in ascii_ if not ("\\u0300" <= c <= "\\u036f")).lower()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_).strip("-")
    if len(slug) <= 40:
        return slug
    coupe = slug[:40]
    tiret = coupe.rfind("-")
    return (coupe[:tiret] if tiret > 20 else coupe).rstrip("-")


def _json_carnet(valeur) -> str:
    """Comme le Carnet écrit ses fichiers (JSON indenté de 2, accents gardés)."""
    return json.dumps(valeur, indent=2, ensure_ascii=False) + "\\n"


def _dossier_campagne(campagne: str | None) -> tuple[Path, Path]:
    script = _fichier_appelant()
    racine = depot(script)
    slug = campagne or (_campagne_du_script(script, racine) if script else None)
    if not slug:
        raise ValueError("Campagne inconnue : ranger le script dans campagnes/<campagne>/scripts/, ou passer campagne=\\"…\\".")
    return racine, racine / "campagnes" / slug


def note(titre: str, texte: str, campagne: str | None = None, jour: str | None = None) -> Path:
    """Ajoute une note datée au carnet de bord de la campagne (comme « Ajouter » dans le Carnet).

    \`\`jour\`\` : « AAAA-MM-JJ », aujourd'hui par défaut. Une note du même titre le même jour
    reçoit un suffixe (-2, -3…) : rien n'est écrasé.
    """
    racine, dossier = _dossier_campagne(campagne)
    jour = jour or _dt.date.today().isoformat()
    base = dossier / "notes" / f"{jour}_{_slug_carnet(titre) or 'note'}"
    chemin = base.with_name(base.name + ".md")
    i = 2
    while chemin.exists():
        chemin = base.with_name(f"{base.name}-{i}.md")
        i += 1
    chemin.parent.mkdir(parents=True, exist_ok=True)
    chemin.write_text(f"# {titre.strip() or 'Note'}\\n\\n{texte.strip()}\\n", encoding="utf-8")
    _produits.append(chemin)
    print(f"[carnet] note ajoutée : {chemin.relative_to(racine).as_posix()}")
    return chemin


_CHAMPS_ESSAI = {"debut", "fin", "etat", "validite", "motif", "notes", "eprouvette"}


def essai(nom: str, campagne: str | None = None, fiche: dict | None = None, **champs) -> Path:
    """Met à jour la fiche d'un essai (\`\`campagnes/<campagne>/essais/<nom>/essai.json\`\`).

    Champs : \`\`debut\`\`, \`\`fin\`\` (« AAAA-MM-JJ HH:MM:SS »), \`\`etat\`\`, \`\`validite\`\`
    (« valide », « ecarte » ou « »), \`\`motif\`\`, \`\`notes\`\`, \`\`eprouvette\`\` ; \`\`fiche\`\` : la fiche
    de l'éprouvette (\`\`vides\`\`, \`\`vieillissement\`\`, \`\`fabrication\`\`…). Les autres champs du
    fichier (droites de régression, voie de température…) restent tels quels.
    """
    inconnus = set(champs) - _CHAMPS_ESSAI
    if inconnus:
        raise ValueError(f"Champ(s) inconnu(s) : {', '.join(sorted(inconnus))}. Possibles : {', '.join(sorted(_CHAMPS_ESSAI))}, fiche.")
    if champs.get("validite") not in (None, "", "valide", "ecarte"):
        raise ValueError("validite : « valide », « ecarte » ou « ».")
    racine, dossier = _dossier_campagne(campagne)
    chemin = dossier / "essais" / nom / "essai.json"
    brut = json.loads(chemin.read_text(encoding="utf-8")) if chemin.exists() else {}
    if not isinstance(brut, dict):
        brut = {}
    for k, v in champs.items():
        brut[k] = v
    if fiche:
        ancienne = brut.get("fiche") if isinstance(brut.get("fiche"), dict) else {}
        brut["fiche"] = {**ancienne, **fiche}
    chemin.parent.mkdir(parents=True, exist_ok=True)
    chemin.write_text(_json_carnet(brut), encoding="utf-8")
    _produits.append(chemin)
    print(f"[carnet] essai mis à jour : {chemin.relative_to(racine).as_posix()}")
    return chemin


# ---- Envoi -----------------------------------------------------------------------------


def _git(racine: Path, *args: str) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=racine, capture_output=True, text=True)


def envoyer(message: str | None = None) -> bool:
    """Envoie les figures produites (et le script) vers le dépôt : elles apparaissent dans le Carnet.

    Ne fait jamais échouer le script : en cas de souci, explique et rend False.
    """
    script = _fichier_appelant()
    try:
        racine = depot(script)
    except FileNotFoundError as e:
        print(f"[carnet] envoi impossible : {e}", file=sys.stderr)
        return False
    fichiers = [p for p in dict.fromkeys(_produits) if p.exists()]
    if script and script.exists() and racine in script.parents:
        fichiers.append(script)
    if not fichiers:
        print("[carnet] rien à envoyer.")
        return True
    try:
        rels = [p.relative_to(racine).as_posix() for p in fichiers]
        a = _git(racine, "add", "--", *rels)
        if a.returncode:
            raise RuntimeError(a.stderr.strip())
        if _git(racine, "diff", "--cached", "--quiet").returncode == 0:
            print("[carnet] figures déjà à jour dans le dépôt.")
        else:
            nom = script.name if script else "script"
            uniques = list(dict.fromkeys(_produits))
            n_fig = sum(1 for p in uniques if p.suffix == ".svg")
            n_note = sum(1 for p in uniques if p.parent.name == "notes")
            n_essai = sum(1 for p in uniques if p.name == "essai.json")
            parts = [f"{n} {mot}{'s' if n > 1 else ''}" for n, mot in ((n_fig, "figure"), (n_note, "note"), (n_essai, "essai")) if n]
            c = _git(racine, "commit", "-m", message or f"Carnet : {nom} ({', '.join(parts) or 'script'})")
            if c.returncode:
                raise RuntimeError(c.stderr.strip() or c.stdout.strip())
        p = _git(racine, "pull", "--rebase", "--autostash")
        if p.returncode:
            raise RuntimeError(p.stderr.strip())
        s = _git(racine, "push")
        if s.returncode:
            raise RuntimeError(s.stderr.strip())
    except FileNotFoundError:
        print("[carnet] git est introuvable sur ce PC : envoie les figures depuis VS Code (Contrôle de code source).", file=sys.stderr)
        return False
    except RuntimeError as e:
        print(f"[carnet] envoi impossible : {e}\\nLes figures sont enregistrées ; envoie-les depuis VS Code.", file=sys.stderr)
        return False
    print("[carnet] envoyé : figures, notes et essais apparaissent dans le Carnet à la prochaine synchronisation.")
    return True


# ---- Ligne de commande -----------------------------------------------------------------


def _main(argv: list[str]) -> int:
    if len(argv) >= 3 and argv[0] == "racine":
        definir_racine(argv[1], argv[2])
        print(f"Racine « {argv[1]} » → {argv[2]} (dans {_fichier_racines()})")
        return 0
    if argv[:1] == ["racines"]:
        r = racines()
        if not r:
            print(f"Aucune racine sur ce PC ({_fichier_racines()}).")
        for k, v in r.items():
            print(f"{k:12} {v}   {'(présent)' if Path(v).exists() else '(absent sur ce PC)'}")
        return 0
    if argv[:1] == ["verifier"]:
        try:
            print(f"Dépôt du Carnet : {depot(Path.cwd())}")
        except FileNotFoundError as e:
            print(e)
        return _main(["racines"])
    print(__doc__)
    return 0 if not argv else 2


if __name__ == "__main__":
    sys.exit(_main(sys.argv[1:]))
`,F=r();function I(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}function L({figures:e,start:n,onClose:r}){let{settings:a,ws:o}=i(),[s,c]=(0,N.useState)(!1),[u,d]=(0,N.useState)(n),f=e[u]??e[0],p=o.read(f.path)??``,m=t=>{c(!1),d(n=>(n+t+e.length)%e.length)};(0,N.useEffect)(()=>{if(e.length<2)return;let t=e=>{e.target.tagName!==`INPUT`&&(e.key===`ArrowRight`?m(1):e.key===`ArrowLeft`&&m(-1))};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e.length]);let h=f.info,_=h?.script?g(a.repoFolder,h.script,h.ligne):null,v=async()=>{if(h?.commande)try{await navigator.clipboard.writeText(h.commande),c(!0)}catch{}};return(0,F.jsxs)(t,{title:h?.titre||f.name,onClose:r,footer:(0,F.jsxs)(F.Fragment,{children:[e.length>1?(0,F.jsxs)(`span`,{className:`figure-nav`,children:[(0,F.jsx)(`button`,{className:`icone`,onClick:()=>m(-1),"aria-label":`Figure précédente`,children:(0,F.jsx)(y,{name:`gauche`})}),(0,F.jsxs)(`span`,{className:`petit discret`,children:[u+1,` / `,e.length]}),(0,F.jsx)(`button`,{className:`icone`,onClick:()=>m(1),"aria-label":`Figure suivante`,children:(0,F.jsx)(y,{name:`droite`})})]}):null,(0,F.jsx)(`button`,{className:`bouton`,onClick:()=>l(`${f.name}.svg`,`image/svg+xml`,p),title:`Pour l'insérer dans Word (Insertion → Images) ou une présentation`,children:`Télécharger (SVG)`}),_?(0,F.jsx)(`a`,{className:`bouton principal`,href:_,children:`Ouvrir le script dans VS Code`}):null,h?.commande?(0,F.jsx)(`button`,{className:`bouton`,onClick:()=>void v(),children:s?`Commande copiée ✓`:`Copier la commande`}):null]}),children:[(0,F.jsx)(`img`,{className:`figure-grande`,src:I(p),alt:h?.titre||f.name}),h?(0,F.jsxs)(`dl`,{className:`meta`,children:[(0,F.jsx)(`dt`,{children:`Script`}),(0,F.jsx)(`dd`,{children:(0,F.jsxs)(`code`,{children:[h.script,h.ligne?`:${h.ligne}`:``]})}),(0,F.jsx)(`dt`,{children:`Produite`}),(0,F.jsxs)(`dd`,{children:[h.date.replace(`T`,` à `),` `,h.poste?`sur ${h.poste}`:``]}),h.donnees.length?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`dt`,{children:`Données`}),(0,F.jsx)(`dd`,{children:h.donnees.map(e=>(0,F.jsx)(`code`,{className:`bloc`,children:e},e))})]}):null,h.commande?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`dt`,{children:`Relancer`}),(0,F.jsx)(`dd`,{children:(0,F.jsx)(`code`,{children:h.commande})})]}):null]}):(0,F.jsx)(`p`,{className:`discret`,children:`Pas de fiche à côté de cette figure (elle n'a pas été produite par carnet.figure).`}),!_&&h?.script?(0,F.jsx)(`p`,{className:`discret petit`,children:`Pour ouvrir le script d'un clic, indique le dossier du dépôt sur ce PC dans Réglages → Scripts Python.`}):null]})}function R({slug:e,trial:r,names:i,onClose:a}){let o=n(),[s,l]=(0,N.useState)(()=>r?.nom??v(i)),[u,d]=(0,N.useState)(()=>({eprouvette:r?.eprouvette??``,validite:r?.validite??``,motif:r?.motif??``,etat:r?.etat??``,notes:r?.notes??``,vides:r?.fiche.vides??null,vieillissement:r?.fiche.vieillissement??``,fabrication:r?.fiche.fabrication??``,start:!r})),p=e=>d(t=>({...t,...e})),m=r?r.nom:h(s),g=!r&&i.includes(m),_=async()=>{if(!m||g)return;let t=E(e,m),{eprouvette:n,validite:r,motif:i,etat:s,notes:c,vides:l,vieillissement:d,fabrication:p}=u;await o.write(t,f(o.read(t),{eprouvette:n,validite:r,motif:i,etat:s,notes:c,fiche:{vides:l,vieillissement:d,fabrication:p},...u.start?{debut:O(new Date)}:{}})),a()};return(0,F.jsx)(t,{title:r?`Essai ${r.nom}`:`Nouvel essai`,onClose:a,footer:(0,F.jsx)(`button`,{className:`bouton principal`,onClick:()=>void _(),disabled:!m||g,children:`Enregistrer`}),children:(0,F.jsxs)(`div`,{className:`formulaire`,children:[r?null:(0,F.jsxs)(`label`,{children:[`Nom de l'essai`,(0,F.jsx)(`input`,{autoFocus:!0,value:s,onChange:e=>l(e.target.value)}),g?(0,F.jsx)(`span`,{className:`erreur petit`,children:`Il existe déjà.`}):m!==s.trim()&&m?(0,F.jsxs)(`span`,{className:`discret petit`,children:[`Dossier : `,m]}):null]}),(0,F.jsxs)(`label`,{children:[`Éprouvette`,(0,F.jsx)(`input`,{value:u.eprouvette,onChange:e=>p({eprouvette:e.target.value}),placeholder:`P3, carotte 12…`})]}),(0,F.jsxs)(`div`,{className:`champ`,children:[`Validité`,(0,F.jsx)(`div`,{className:`segments`,role:`radiogroup`,"aria-label":`Validité`,children:c.map(([e,t])=>(0,F.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":u.validite===e,className:u.validite===e?`actif`:``,onClick:()=>p({validite:e}),children:t},e))})]}),u.validite===`ecarte`||u.motif?(0,F.jsxs)(`label`,{children:[`Motif `,u.validite===`ecarte`?`(écarté des moyennes)`:`(réserve)`,(0,F.jsx)(`input`,{value:u.motif,onChange:e=>p({motif:e.target.value}),placeholder:`Rupture au collage, capteur décollé…`})]}):null,(0,F.jsxs)(`label`,{children:[`État`,(0,F.jsx)(`input`,{value:u.etat,onChange:e=>p({etat:e.target.value}),placeholder:`rupture à −24,1 °C, arrêté…`})]}),(0,F.jsxs)(`div`,{className:`ligne`,children:[(0,F.jsxs)(`label`,{children:[`Vides (%)`,(0,F.jsx)(`input`,{type:`number`,step:`0.1`,min:0,value:u.vides??``,onChange:e=>p({vides:e.target.value===``?null:Number(e.target.value)})})]}),(0,F.jsxs)(`label`,{children:[`Fabriquée le`,(0,F.jsx)(`input`,{type:`date`,value:u.fabrication,onChange:e=>p({fabrication:e.target.value})})]})]}),(0,F.jsxs)(`label`,{children:[`Vieillissement`,(0,F.jsx)(`input`,{value:u.vieillissement,onChange:e=>p({vieillissement:e.target.value}),placeholder:`aucun, RTFOT, PAV 20 h…`})]}),(0,F.jsxs)(`label`,{children:[`Notes`,(0,F.jsx)(`textarea`,{rows:3,value:u.notes,onChange:e=>p({notes:e.target.value})})]}),r?null:(0,F.jsxs)(`label`,{className:`case`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:u.start,onChange:e=>p({start:e.target.checked})}),` Démarré maintenant`]})]})})}function z(){let e=n(),t=e.read(o),r=t===P,i=async()=>{await e.writeMany([{path:o,content:P},...e.exists(`.carnet.json`)?[]:[{path:s,content:`{
  "carnet": 1
}
`}]])};return(0,F.jsxs)(`div`,{className:`encart carte`,children:[r?(0,F.jsxs)(`p`,{children:[`L'outil Python `,(0,F.jsx)(`code`,{children:`carnet.py`}),` est à jour à la racine du dépôt.`]}):(0,F.jsxs)(`p`,{children:[t?`Une nouvelle version de l'outil Python est disponible.`:`L'outil Python n'est pas encore dans le dépôt.`,` `,(0,F.jsx)(`button`,{className:`bouton petit`,onClick:()=>void i(),children:t?`Mettre à jour carnet.py`:`Installer carnet.py`})]}),(0,F.jsxs)(`details`,{className:`guide`,children:[(0,F.jsx)(`summary`,{children:`Comment ça marche (une fois par PC)`}),(0,F.jsxs)(`ol`,{children:[(0,F.jsxs)(`li`,{children:[`Dans VS Code : `,(0,F.jsx)(`em`,{children:`Cloner le dépôt Git`}),` → le dépôt de données du Carnet (celui des Réglages). Indique son dossier dans Réglages → Scripts Python.`]}),(0,F.jsxs)(`li`,{children:[`Déclarer où sont les données brutes sur ce PC : `,(0,F.jsx)(`code`,{children:`python carnet.py racine essais "E:\\"`}),` (une racine par disque ou clé).`]}),(0,F.jsxs)(`li`,{children:[`« Nouveau script » ici, puis dans VS Code : `,(0,F.jsx)(`em`,{children:`Synchroniser`}),` (le script arrive), le lancer. `,(0,F.jsx)(`code`,{children:`carnet.figure(...)`}),` enregistre la figure,`,` `,(0,F.jsx)(`code`,{children:`carnet.envoyer()`}),` l'envoie : elle apparaît dans la campagne, ici et sur le téléphone.`]}),(0,F.jsxs)(`li`,{children:[`Le script peut aussi tenir le carnet : `,(0,F.jsx)(`code`,{children:`carnet.essai("E3", etat="rupture à −24 °C", validite="valide")`}),` met à jour la fiche de l'essai,`,` `,(0,F.jsx)(`code`,{children:`carnet.note("Dépouillement", "…")`}),` ajoute une note datée au carnet de bord.`]})]})]})]})}function B({f:e,onOpen:t}){let r=n().read(e.path)??``;return(0,F.jsxs)(`button`,{className:`figure`,onClick:()=>t(r),children:[(0,F.jsx)(`img`,{src:I(r),alt:``,loading:`lazy`}),(0,F.jsx)(`span`,{className:`figure-titre`,children:e.info?.titre||e.name}),e.info?.date?(0,F.jsx)(`span`,{className:`discret petit`,children:u(e.info.date.slice(0,10))}):null]})}function V({slug:t}){let r=n(),{settings:o}=i(),s=C(r).campaigns.find(e=>e.slug===t),[c,l]=(0,N.useState)(``),[h,v]=(0,N.useState)(``),[M,P]=(0,N.useState)(null),[I,V]=(0,N.useState)(``),[H,U]=(0,N.useState)(null);if(!s)return(0,F.jsx)(`div`,{className:`page`,children:(0,F.jsxs)(`p`,{children:[`Campagne introuvable. `,(0,F.jsx)(`a`,{href:`#/campagnes`,children:`Retour aux campagnes`})]})});let W=_(s.type),G=S(r,t),K=b(G,s),q=e(r,t),J=a(r,t),Y=A(r,t),X=async()=>{if(!h.trim())return;let e=c.trim()||`Note`;await r.write(w(t,T(new Date),e,e=>r.exists(e)),d(e,h)),l(``),v(``)},Z=async()=>{let e=I.trim();if(!e)return;let n=j(t,e);r.exists(n)||await r.write(n,p(s,e)),V(``)};return(0,F.jsxs)(`div`,{className:`page`,children:[(0,F.jsxs)(`a`,{href:`#/campagnes`,className:`retour`,children:[(0,F.jsx)(y,{name:`gauche`,size:16}),` Campagnes`]}),(0,F.jsxs)(`header`,{className:`page-titre`,style:{"--couleur":W.color},children:[(0,F.jsxs)(`h1`,{children:[(0,F.jsx)(`span`,{className:`pastille grande`,"aria-hidden":!0}),` `,s.titre]}),(0,F.jsx)(`p`,{className:`discret`,children:[W.label,s.materiau,K?`${u(K.debut)} → ${u(K.fin)}`:``,s.donnees?`données : ${s.donnees}`:``].filter(Boolean).join(` · `)})]}),(0,F.jsxs)(`label`,{className:`champ statut-campagne`,children:[`Statut`,(0,F.jsx)(`select`,{value:s.statut,onChange:e=>void r.write(m(t),k(r.read(m(t)),{statut:e.target.value})),children:D.map(e=>(0,F.jsx)(`option`,{children:e},e))})]}),(0,F.jsxs)(`section`,{className:`carte`,children:[(0,F.jsx)(`h2`,{children:`Carnet de bord`}),(0,F.jsxs)(`form`,{className:`formulaire`,onSubmit:e=>{e.preventDefault(),X()},children:[(0,F.jsx)(`input`,{value:c,onChange:e=>l(e.target.value),placeholder:`Titre (incident essai 3, réglage de l'enceinte…)`,"aria-label":`Titre de la note`}),(0,F.jsx)(`textarea`,{rows:3,value:h,onChange:e=>v(e.target.value),placeholder:`Ce qui s'est passé, ce qui a été réglé… (tapé ou dicté)`,"aria-label":`Note`}),(0,F.jsx)(`div`,{className:`actions`,children:(0,F.jsx)(`button`,{className:`bouton principal`,type:`submit`,disabled:!h.trim(),children:`Ajouter au carnet`})})]}),(0,F.jsx)(`ul`,{className:`paragraphes`,children:q.map(e=>(0,F.jsxs)(`li`,{className:`note-campagne`,children:[(0,F.jsxs)(`span`,{className:`genre`,children:[u(e.date),` · `,e.titre]}),(0,F.jsx)(x,{text:e.text})]},e.path))})]}),(0,F.jsxs)(`section`,{className:`carte`,children:[(0,F.jsx)(`h2`,{children:`Figures`}),J.length===0?(0,F.jsxs)(`p`,{className:`discret`,children:[`Les figures produites par tes scripts (`,(0,F.jsx)(`code`,{children:`carnet.figure`}),`) apparaissent ici, avec le script qui les a faites.`]}):null,(0,F.jsx)(`div`,{className:`figures`,children:J.map(e=>(0,F.jsx)(B,{f:e,onOpen:()=>P(J.indexOf(e))},e.path))})]}),(0,F.jsxs)(`section`,{className:`carte`,children:[(0,F.jsx)(`h2`,{children:`Scripts`}),(0,F.jsx)(`ul`,{className:`liste`,children:Y.map(e=>{let t=g(o.repoFolder,e);return(0,F.jsxs)(`li`,{className:`liste-ligne horizontale`,children:[(0,F.jsx)(`code`,{className:`espace`,children:e.slice(e.lastIndexOf(`/`)+1)}),t?(0,F.jsx)(`a`,{className:`bouton petit`,href:t,children:`Ouvrir dans VS Code`}):null]},e)})}),(0,F.jsxs)(`form`,{className:`ajout`,onSubmit:e=>{e.preventDefault(),Z()},children:[(0,F.jsx)(`input`,{value:I,onChange:e=>V(e.target.value),placeholder:`Nom d'un nouveau script (courbes σ(T)…)`,"aria-label":`Nom du script`}),(0,F.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!I.trim(),children:`Nouveau script`})]}),(0,F.jsx)(z,{})]}),(0,F.jsxs)(`section`,{className:`carte`,children:[(0,F.jsxs)(`div`,{className:`carte-tete`,children:[(0,F.jsxs)(`h2`,{children:[`Essais (`,G.length,`)`]}),(0,F.jsx)(`button`,{className:`bouton petit`,onClick:()=>U(`new`),children:`+ Essai`})]}),G.length?(0,F.jsx)(`ul`,{className:`essais`,children:G.map(e=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`button`,{className:`lien-texte`,onClick:()=>U(e),children:(0,F.jsx)(`strong`,{children:e.nom})}),(0,F.jsx)(`span`,{className:`discret petit`,children:[e.eprouvette,e.debut?e.debut.slice(0,16):``,e.etat,e.validite===`ecarte`?`écarté${e.motif?` (${e.motif})`:``}`:e.validite===`valide`?`valide`:``].filter(Boolean).join(` · `)}),e.debut?e.fin?null:(0,F.jsx)(`button`,{className:`bouton petit`,onClick:()=>void r.write(E(t,e.nom),f(r.read(E(t,e.nom)),{fin:O(new Date)})),children:`Terminé`}):(0,F.jsx)(`button`,{className:`bouton petit`,onClick:()=>void r.write(E(t,e.nom),f(r.read(E(t,e.nom)),{debut:O(new Date)})),children:`Démarré`})]},e.nom))}):(0,F.jsx)(`p`,{className:`discret petit`,children:`Les essais arrivent avec les journaux de la machine (ancienne appli), ou s'ajoutent ici, au labo, depuis le téléphone.`})]}),M===null?null:(0,F.jsx)(L,{figures:J,start:M,onClose:()=>P(null)}),H?(0,F.jsx)(R,{slug:t,trial:H===`new`?void 0:H,names:G.map(e=>e.nom),onClose:()=>U(null)}):null]})}export{V as CampaignPage};