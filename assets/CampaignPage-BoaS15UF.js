import{Af as e,Br as t,Cf as n,Df as r,Dp as i,Dt as a,Ef as o,Et as s,Ff as c,Hr as l,If as u,Kr as d,Lf as f,Mf as p,Nf as m,Nr as h,Nt as g,Od as _,Of as v,Pf as y,Rt as b,Sf as x,St as S,Tf as C,Ur as w,Wr as ee,Zt as T,_f as E,_n as D,bf as te,bp as ne,df as O,dn as k,gf as A,ht as j,jf as M,jt as N,kf as P,lt as F,mf as I,mp as L,mt as R,on as z,pf as B,un as V,vf as re,vn as H,wf as ie,xf as ae,yf as oe,yp as U,zt as se}from"./index-CtZ0t_6W.js";import{t as W}from"./carnet-DGftjjvP.js";import{n as ce}from"./xlsx-BJfmh0wE.js";import{a as le,c as ue,d as de,f as fe,i as pe,l as me,m as he,n as ge,p as _e,r as ve,s as ye,t as be,u as xe}from"./campaignData-CmuMO0BS.js";import{_ as Se,a as G,c as Ce,d as we,f as Te,g as Ee,h as De,i as Oe,l as ke,m as Ae,n as K,o as je,p as Me,r as Ne,s as Pe,t as Fe,u as Ie,v as Le,y as Re}from"./tsrst-BpRe8OvS.js";var q=i(),J=w();function ze({slug:e,trial:n,names:r,onClose:i}){let a=d(),[o,s]=(0,q.useState)(()=>n?.nom??C(r)),[c,l]=(0,q.useState)(()=>({eprouvette:n?.eprouvette??``,validite:n?.validite??``,motif:n?.motif??``,etat:n?.etat??``,notes:n?.notes??``,vides:n?.fiche.vides??null,vieillissement:n?.fiche.vieillissement??``,fabrication:n?.fiche.fabrication??``,start:!n})),u=e=>l(t=>({...t,...e})),f=n?n.nom:m(o),p=!n&&r.includes(f),h=async()=>{if(!f||p)return;let t=y(e,f),{eprouvette:n,validite:r,motif:o,etat:s,notes:l,vides:u,vieillissement:d,fabrication:m}=c;await a.write(t,P(a.read(t),{eprouvette:n,validite:r,motif:o,etat:s,notes:l,fiche:{vides:u,vieillissement:d,fabrication:m},...c.start?{debut:ie(new Date)}:{}})),i()};return(0,J.jsxs)(t,{title:n?`Essai ${n.nom}`:`Nouvel essai`,onClose:i,footer:(0,J.jsx)(`button`,{className:`bouton principal`,onClick:()=>void h(),disabled:!f||p,children:`Enregistrer`}),children:[(0,J.jsxs)(`div`,{className:`formulaire`,children:[n?null:(0,J.jsxs)(`label`,{children:[`Nom de l'essai`,(0,J.jsx)(`input`,{autoFocus:!0,value:o,onChange:e=>s(e.target.value)}),p?(0,J.jsx)(`span`,{className:`erreur petit`,children:`Il existe déjà.`}):f!==o.trim()&&f?(0,J.jsxs)(`span`,{className:`discret petit`,children:[`Dossier : `,f]}):null]}),(0,J.jsxs)(`label`,{children:[`Éprouvette`,(0,J.jsx)(`input`,{value:c.eprouvette,onChange:e=>u({eprouvette:e.target.value}),placeholder:`P3, carotte 12…`})]}),(0,J.jsxs)(`div`,{className:`champ`,children:[`Validité`,(0,J.jsx)(`div`,{className:`segments`,role:`radiogroup`,"aria-label":`Validité`,children:re.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":c.validite===e,className:c.validite===e?`actif`:``,onClick:()=>u({validite:e}),children:t},e))})]}),c.validite===`ecarte`||c.motif?(0,J.jsxs)(`label`,{children:[`Motif `,c.validite===`ecarte`?`(écarté des moyennes)`:`(réserve)`,(0,J.jsx)(`input`,{value:c.motif,onChange:e=>u({motif:e.target.value}),placeholder:`Rupture au collage, capteur décollé…`})]}):null,(0,J.jsxs)(`label`,{children:[`État`,(0,J.jsx)(`input`,{value:c.etat,onChange:e=>u({etat:e.target.value}),placeholder:`rupture à −24,1 °C, arrêté…`})]}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Vides (%)`,(0,J.jsx)(`input`,{type:`number`,step:`0.1`,min:0,value:c.vides??``,onChange:e=>u({vides:e.target.value===``?null:Number(e.target.value)})})]}),(0,J.jsxs)(`label`,{children:[`Fabriquée le`,(0,J.jsx)(`input`,{type:`date`,value:c.fabrication,onChange:e=>u({fabrication:e.target.value})})]})]}),(0,J.jsxs)(`label`,{children:[`Vieillissement`,(0,J.jsx)(`input`,{value:c.vieillissement,onChange:e=>u({vieillissement:e.target.value}),placeholder:`aucun, RTFOT, PAV 20 h…`})]}),(0,J.jsxs)(`label`,{children:[`Notes`,(0,J.jsx)(`textarea`,{rows:3,value:c.notes,onChange:e=>u({notes:e.target.value})})]}),n?null:(0,J.jsxs)(`label`,{className:`case`,children:[(0,J.jsx)(`input`,{type:`checkbox`,checked:c.start,onChange:e=>u({start:e.target.checked})}),` Démarré maintenant`]})]}),n?(0,J.jsx)(N,{bottom:!0,small:!0,target:{kind:`essai`,key:y(e,n.nom).replace(/\/essai\.json$/,``)},label:`Supprimer l'essai…`,after:i}):null]})}function Be(e,t){if(!e)return``;let n=new Date(e),r=L(n);return r===t?`aujourd'hui ${n.toTimeString().slice(0,5)}`:U(r)}function Ve({campaign:e}){let t=ve(e),[n,r]=(0,q.useState)({kind:`loading`}),[i,a]=(0,q.useState)(null),[o,s]=(0,q.useState)(null),[c,u]=(0,q.useState)(null),d=z(),f=(0,q.useCallback)(async e=>{a(await H(t.root));let n=await V(t.root,t.dir,e);r(n===`pas-de-dossier`?{kind:`none`}:n===`prompt`?{kind:`prompt`}:n===`refuse`?{kind:`refused`}:n===`absent`?{kind:`absent`}:{kind:`files`,files:_e(n.files.filter(e=>!ue(e.path))),truncated:n.truncated})},[t.root,t.dir]);(0,q.useEffect)(()=>{if(!d)return;let e=setTimeout(()=>void f(!1),0);return()=>clearTimeout(e)},[f,d]);let p=i?de(i,t):`${t.root}:${t.dir}`,m=L(new Date),h=async e=>{let n=await D(t.root,[t.dir,e].filter(Boolean).join(`/`));n&&typeof n!=`string`&&k(n,e.slice(e.lastIndexOf(`/`)+1))};return(0,J.jsxs)(`section`,{className:`carte campagne-donnees`,"aria-labelledby":`campagne-donnees-titre`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsx)(`h2`,{id:`campagne-donnees-titre`,children:`Données d'essais`}),n.kind===`files`||n.kind===`absent`?(0,J.jsxs)(`button`,{className:`bouton petit discret`,onClick:()=>void f(!0),"aria-label":`Relire le dossier des données`,children:[(0,J.jsx)(l,{name:`synchro`,size:16}),` Relire`]}):null]}),(0,J.jsxs)(`p`,{className:`discret petit campagne-donnees-ou`,children:[(0,J.jsx)(l,{name:`dossier`,size:14}),` `,p]}),d?n.kind===`loading`?(0,J.jsx)(`p`,{className:`discret petit`,children:`Lecture…`}):n.kind===`none`?(0,J.jsxs)(`p`,{className:`petit`,children:[`Choisis ton dossier Thèse sur ce PC dans `,(0,J.jsx)(`a`,{href:`#/dossiers`,children:`Mes dossiers`}),` : les fichiers des essais déposés dans Thèse › Essais › `,t.dir||`…`,` s'afficheront ici, prêts à tracer.`]}):n.kind===`prompt`||n.kind===`refused`?(0,J.jsxs)(`p`,{className:`petit`,children:[n.kind===`refused`?`Le navigateur n'a pas donné l'accès. `:`Le navigateur demande ton accord une fois par visite. `,(0,J.jsx)(`button`,{className:`bouton petit principal`,onClick:()=>void f(!0),children:`Afficher les fichiers`})]}):n.kind===`absent`?(0,J.jsxs)(`div`,{className:`petit`,children:[(0,J.jsx)(`p`,{children:`Pas encore de dossier pour cette campagne. Crée-le, puis dépose-y les fichiers de la machine (CSV, TXT, Excel) : ils s'afficheront ici, prêts à tracer.`}),(0,J.jsx)(`div`,{className:`actions gauche`,children:(0,J.jsxs)(`button`,{className:`bouton petit`,onClick:()=>void T(t.root,t.dir).then(async e=>{u(e?`Dossier créé : ${p}.`:`Le dossier n'a pas pu être créé (accès refusé).`),await f(!1)}),children:[`Créer le dossier `,t.dir.split(`/`).pop()]})})]}):n.files.length===0?(0,J.jsx)(`p`,{className:`discret petit`,children:`Le dossier est vide : dépose-y les fichiers de la machine (CSV, TXT, Excel), puis « Relire ».`}):(0,J.jsxs)(`ul`,{className:`donnees-liste`,children:[n.files.map(e=>{let t=le(e.path)!==`autre`;return(0,J.jsxs)(`li`,{className:`donnee`,"data-fichier":e.path,children:[(0,J.jsx)(`span`,{className:`donnee-icone`,"aria-hidden":!0,children:(0,J.jsx)(l,{name:t?`tableau`:`note`,size:16})}),(0,J.jsxs)(`span`,{className:`donnee-nom`,children:[(0,J.jsx)(`span`,{className:`donnee-fichier`,children:e.path}),(0,J.jsx)(`span`,{className:`discret petit`,children:[_(e.size),Be(e.modified,m)].filter(Boolean).join(` · `)})]}),t?(0,J.jsxs)(`button`,{className:`bouton petit`,onClick:()=>s(e.path),"aria-label":`Tracer ${e.path}`,children:[(0,J.jsx)(l,{name:`courbe`,size:16}),` Tracer…`]}):(0,J.jsx)(`button`,{className:`bouton petit discret`,onClick:()=>void h(e.path),"aria-label":`Ouvrir ${e.path}`,children:`Ouvrir`})]},e.path)}),n.truncated?(0,J.jsx)(`li`,{className:`discret petit`,children:`… et d'autres fichiers (les 300 premiers sont montrés).`}):null]}):(0,J.jsx)(`p`,{className:`discret petit`,children:`Sur un téléphone (ou dans Firefox, Safari), le Carnet ne lit pas tes dossiers : les fichiers de la campagne se tracent depuis un PC (Edge, Chrome).`}),c?(0,J.jsx)(`p`,{className:`petit`,role:`status`,children:c}):null,o?(0,J.jsx)(He,{campaign:e,file:o,where:i,onClose:()=>s(null)}):null]})}function He({campaign:e,file:n,where:r,onClose:i}){let a=d(),o=ve(e),[s,c]=(0,q.useState)(`loading`);(0,q.useEffect)(()=>{let e=!0;return(async()=>{let t=await D(o.root,[o.dir,n].filter(Boolean).join(`/`)).catch(()=>null),r=null;if(t&&typeof t!=`string`)try{r=le(n)===`excel`?fe(ce(new Uint8Array(await t.arrayBuffer())),/contrainte|module|\|e\*\||fr[ée]quence/i):pe(await t.slice(0,65536).text())}catch{r=null}e&&c(r&&r.columns.length?r:null)})(),()=>{e=!1}},[n,o.root,o.dir]);let l=s&&s!==`loading`?s.columns:null,u=he(e.type,l),f=async t=>{if(s===`loading`)return;let c=ge({campaign:e,place:o,file:n,analysis:t,head:s,where:r??void 0,taken:e=>a.exists(e)});await a.writeMany([{path:c.path,content:c.code},...a.read(`carnet.py`)===`"""Carnet : l'outil Python des scripts de la thèse (un seul fichier, sans dépendance).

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

__all__ = ["donnees", "figure", "note", "essai", "envoyer", "racines", "definir_racine", "depot"]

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
    """Le dossier du dépôt du Carnet sur ce PC (celui qui contient \`\`.carnet.json\`\`).

    Cherche en remontant depuis le script (ou depuis \`\`depart\`\`). Sert à ranger ou relire de
    petits fichiers à côté des scripts, avec un chemin qui marche sur les deux PC.

    Dans le Carnet : \`\`/depot\`\`, la copie du dépôt dans Python (les scripts et \`\`carnet.py\`\`).

    Exemple ::

        tableau = carnet.depot() / "campagnes" / "serie-a" / "resultats.csv"
    """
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
    """Les racines de ce PC : nom → dossier, par exemple \`\`{"essais": "E:/"}\`\`.

    Une racine dit où sont les données brutes sur ce PC (clé USB, disque, OneDrive). Elles sont
    rangées dans \`\`~/.carnet/racines.json\`\` et se règlent une fois par PC avec
    \`\`python carnet.py racine <nom> "<dossier>"\`\`.

    Exemple ::

        for nom, dossier in carnet.racines().items():
            print(nom, "→", dossier)
    """
    f = _fichier_racines()
    if not f.exists():
        return {}
    try:
        brut = json.loads(f.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return {str(k): str(v) for k, v in brut.items()} if isinstance(brut, dict) else {}


def definir_racine(nom: str, dossier: str) -> None:
    """Dit où est une racine sur ce PC (comme \`\`python carnet.py racine <nom> "<dossier>"\`\`).

    À faire une fois par PC ; c'est gardé dans \`\`~/.carnet/racines.json\`\`. En général, on le fait
    plutôt dans le terminal de VS Code que dans un script.

    Exemple ::

        carnet.definir_racine("essais", "E:/")
    """
    f = _fichier_racines()
    f.parent.mkdir(parents=True, exist_ok=True)
    r = racines()
    r[nom] = dossier
    f.write_text(json.dumps(r, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")


def donnees(reference: str) -> Path:
    """Le chemin, sur ce PC, d'un fichier de données désigné par « racine:chemin ».

    La racine (\`\`essais\`\`, \`\`recherche\`\`…) dit où sont les données brutes sur ce PC : le même
    script marche sur les deux PC et sur le téléphone. Sans « : », le chemin part du dépôt
    (petites données rangées avec les scripts). Le fichier est noté dans la fiche des figures
    produites ensuite. Erreur claire si la racine est inconnue ou le fichier absent.

    Exemple ::

        chemin = carnet.donnees("essais:serie-a/E3/E3.csv")
        df = pd.read_csv(chemin, sep=";")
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
    """Enregistre une figure matplotlib en SVG, avec sa fiche, pour qu'elle apparaisse dans le Carnet.

    La figure va dans \`\`campagnes/<campagne>/figures/<nom>.svg\`\` (la campagne du script, sinon
    \`\`figures/\`\`), avec à côté un \`\`.json\`\` : le script et la ligne qui l'ont produite, la date,
    le PC, les données lues. Une figure du même nom est remplacée (l'ancienne reste dans
    l'historique). \`\`titre\`\` : le titre montré dans le Carnet ; \`\`campagne\`\` : une autre
    campagne que celle du script ; \`\`png=True\`\` : un PNG en plus (pour une présentation).

    Exemple ::

        fig, ax = plt.subplots()
        ax.plot(T, sigma)
        carnet.figure(fig, "sigma-T", titre="σ(T), essais 3 et 4")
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

    La note est un petit fichier Markdown dans \`\`campagnes/<campagne>/notes/\`\`. \`\`jour\`\` :
    « AAAA-MM-JJ », aujourd'hui par défaut. Une note du même titre le même jour reçoit un
    suffixe (-2, -3…) : rien n'est écrasé.

    Dans le Carnet : la note va dans le dépôt dès la fin du script.

    Exemple ::

        carnet.note("Dépouillement E3", f"Pente : {pente:.2f} MPa/°C.")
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
    de l'éprouvette (\`\`vides\`\`, \`\`vieillissement\`\`, \`\`fabrication\`\`…). Seuls les champs donnés
    changent : les autres (droites de régression, voie de température…) restent tels quels.

    Dans le Carnet : la fiche va dans le dépôt dès la fin du script.

    Exemple ::

        carnet.essai("E3", etat="rupture à −24,1 °C", validite="valide", fiche={"vides": 4.2})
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
    """Envoie vers le dépôt ce que le script a produit (figures, notes, essais) et le script lui-même.

    Fait \`\`git add\`\`, \`\`git commit\`\`, \`\`git pull --rebase\`\` puis \`\`git push\`\` : tout apparaît dans
    le Carnet à la prochaine synchronisation. À mettre à la fin du script. Ne fait jamais échouer
    le script : en cas de souci (pas de réseau, git absent), il explique et rend \`\`False\`\`.

    Exemple ::

        carnet.envoyer("Courbes σ(T) de la série A")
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
`?[]:[{path:E,content:W}],...a.exists(`.carnet.json`)?[]:[{path:A,content:`{
  "carnet": 1
}
`}]]),i(),h(`#/python?script=${encodeURIComponent(c.path)}&executer=1`)};return(0,J.jsx)(t,{title:`Tracer ${n.slice(n.lastIndexOf(`/`)+1)}`,onClose:i,children:(0,J.jsxs)(`div`,{className:`tracer-donnees`,children:[s===`loading`?(0,J.jsx)(`p`,{className:`discret petit`,children:`Lecture des colonnes…`}):s?(0,J.jsxs)(`p`,{className:`petit tracer-colonnes`,children:[s.columns.length,` colonne`,s.columns.length>1?`s`:``,s.headerRow>1?` (titres ligne ${s.headerRow})`:``,` :`,` `,s.columns.slice(0,12).map(e=>(0,J.jsx)(`code`,{children:e},e)),s.columns.length>12?` …`:``]}):(0,J.jsx)(`p`,{className:`petit`,children:`Les colonnes n'ont pas pu être lues : le script mettra les noms habituels, à vérifier.`}),(0,J.jsx)(`ul`,{className:`tracer-choix`,children:u.map(e=>{let t=be.find(t=>t.id===e),n=l?xe(e,l):[];return(0,J.jsx)(`li`,{children:(0,J.jsxs)(`button`,{className:`tracer-analyse`,"data-analyse":e,disabled:s===`loading`,onClick:()=>void f(e),children:[(0,J.jsx)(`strong`,{children:t.label}),(0,J.jsx)(`span`,{className:`discret petit`,children:t.hint}),n.length?(0,J.jsxs)(`span`,{className:`petit tracer-manque`,children:[me(n),` : pas trouvé dans les colonnes, à vérifier dans le script`]}):null]})},e)})}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Un script est écrit dans la campagne, puis lancé dans Python. Ses figures sont rangées dans la campagne avec lui : « Relancer » les refait quand les données changent.`})]})})}function Ue({place:e,onPick:t,max:n=8}){let[r,i]=(0,q.useState)(null),[a,o]=(0,q.useState)(null),[s,c]=(0,q.useState)(null);return(0,q.useEffect)(()=>{if(!z())return;let t=!0;return(async()=>{let r=await V(e.root,e.dir,!1),a=await H(e.root);t&&typeof r!=`string`&&(o(a),i(_e(r.files.filter(e=>!ue(e.path)&&le(e.path)!==`autre`)).slice(0,n)))})(),()=>{t=!1}},[e.root,e.dir,n]),r?.length?(0,J.jsxs)(`div`,{className:`donnees-choix`,children:[(0,J.jsxs)(`span`,{className:`petit discret`,children:[`Dans `,a?de(a,e):`le dossier de la campagne`,` :`]}),(0,J.jsx)(`div`,{className:`donnees-puces`,children:r.map(n=>(0,J.jsx)(`button`,{type:`button`,className:s===n.path?`bouton petit principal`:`bouton petit`,"aria-pressed":s===n.path,"data-fichier":n.path,onClick:()=>void D(e.root,[e.dir,n.path].filter(Boolean).join(`/`)).then(e=>{e&&typeof e!=`string`&&(c(n.path),t(e,n.path))}),children:n.path},n.path))})]}):null}var We=new Date(1980,0,1),Y=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`,Ge=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,``);function Ke(e){let t=``;for(let n=e+1;n>0;n=Math.floor((n-1)/26))t=String.fromCharCode(65+(n-1)%26)+t;return t}function qe(e){let t=new Set;return e.map(e=>{let n=(e.replace(/[\\/?*[\]:]/g,`-`).trim()||`Feuille`).slice(0,31),r=n;for(let e=2;t.has(r.toLowerCase());e++)r=`${n.slice(0,31-String(e).length-1)} ${e}`;return t.add(r.toLowerCase()),r})}function Je(e){let t=[];for(let n of e.lignes)n.forEach((e,n)=>{let r=e===null?0:typeof e==`number`?String(e).length:Math.min(60,e.length);t[n]=Math.max(t[n]??6,r+2)});return`${Y}<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${t.length?`<cols>${t.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${Math.min(62,e)}" customWidth="1"/>`).join(``)}</cols>`:``}<sheetData>${e.lignes.map((e,t)=>{let n=t+1,r=t===0?` s="1"`:``;return`<row r="${n}">${e.map((e,t)=>{let i=`${Ke(t)}${n}`;return e===null||typeof e==`number`&&!Number.isFinite(e)||e===``?``:typeof e==`number`?`<c r="${i}"${r}><v>${e}</v></c>`:`<c r="${i}" t="inlineStr"${r}><is><t xml:space="preserve">${Ge(e)}</t></is></c>`}).join(``)}</row>`}).join(``)}</sheetData></worksheet>`}function Ye(e){if(!e.length)throw Error(`Classeur sans feuille.`);let t=qe(e.map(e=>e.nom)),n={"[Content_Types].xml":O(`${Y}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${e.map((e,t)=>`<Override PartName="/xl/worksheets/sheet${t+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join(``)}</Types>`),"_rels/.rels":O(`${Y}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`),"xl/workbook.xml":O(`${Y}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${t.map((e,t)=>`<sheet name="${Ge(e)}" sheetId="${t+1}" r:id="rId${t+1}"/>`).join(``)}</sheets></workbook>`),"xl/_rels/workbook.xml.rels":O(`${Y}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${e.map((e,t)=>`<Relationship Id="rId${t+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${t+1}.xml"/>`).join(``)}<Relationship Id="rId${e.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`),"xl/styles.xml":O(`${Y}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`)};return e.forEach((e,t)=>n[`xl/worksheets/sheet${t+1}.xml`]=O(Je(e))),B(n,{level:6,mtime:We})}var Xe={valide:`valide`,ecarte:`écartée`,"":`à juger`};function Ze(e,t,n){let r=new Map(e.map(e=>[e.id,e])),i=t.filter(e=>r.has(e.formulation)),a=[[`Formulation`,`Éprouvettes`,...K.flatMap(([,e,t])=>[`${e} (${t}) — moyenne`,`écart-type`,`n`])]];for(let t of e){let e=Se(i,t.id);a.push([t.nom,i.filter(e=>e.formulation===t.id).length,...K.flatMap(([t])=>[e[t].moyenne,e[t].ecartType,e[t].n])])}let o=[[`Formulation`,`Éprouvette`,`Date d'essai`,`Validité`,`Première pesée (date)`,...n.map(e=>`${e} — première pesée`),`Pesée J-1 (date)`,...n.map(e=>`${e} — J-1`),...n.map(e=>`${e} — retenue`),...n.map(e=>`${e} — variation (%)`),...K.map(([,e,t])=>`${e} (${t})`),`Rupture observée`,`Température initiale (°C)`,`Durée (h)`,`Lignes mesurées`,`Fichier`,`Notes`]];for(let e of i){let t=e.resultats;o.push([r.get(e.formulation).nom,e.nom,e.date,Xe[e.validite]??e.validite,e.pesees.initiale.date,...n.map(t=>e.pesees.initiale.masses[t]??null),e.pesees.veille.date,...n.map(t=>e.pesees.veille.masses[t]??null),...n.map(t=>Te(e,t)),...n.map(t=>{let n=Le(e,t);return n===null?null:Number(n.toFixed(3))}),...K.map(([e])=>t?.[e]??null),t?t.rompu?`oui`:`non`:null,t?.tempInitiale??null,t?.duree??null,e.lignes||null,e.fichier,e.notes])}let s=e.map(e=>{let t=i.filter(t=>t.formulation===e.id),n=t.flatMap(e=>[`${e.nom} — temps (h)`,`${e.nom} — T (°C)`,`${e.nom} — σ (MPa)`]),r=Math.max(0,...t.map(e=>e.courbe.t.length)),a=[n.length?n:[`Aucune éprouvette`]];for(let e=0;e<r;e++)a.push(t.flatMap(t=>e<t.courbe.t.length?[t.courbe.t[e],t.courbe.T[e],t.courbe.s[e]]:[null,null,null]));return{nom:e.nom,lignes:a}});return Ye([{nom:`Synthèse`,lignes:a},{nom:`Éprouvettes`,lignes:o},...s])}var X=720,Z=400,Q={g:64,d:16,h:14,b:48};function Qe(e,t,n=6){if(!Number.isFinite(e)||!Number.isFinite(t))return[];e===t&&(--e,t+=1);let r=(t-e)/n,i=10**Math.floor(Math.log10(r)),a=[1,2,2.5,5,10].map(e=>e*i).find(e=>e>=r)??10*i,o=[];for(let n=Math.ceil(e/a)*a;n<=t+a*1e-9;n+=a)o.push(Number(n.toFixed(10)));return o}var $e=e=>e.toLocaleString(`fr-FR`,{maximumFractionDigits:3}),et=(0,q.forwardRef)(function({series:e,x:t,y:n,titre:r,vide:i},a){let o=e.flatMap(e=>e.points);if(!o.length)return(0,J.jsx)(`p`,{className:`discret petit`,children:i??`Rien à tracer.`});let[s,c,l,u]=[1/0,-1/0,1/0,-1/0];for(let[e,t]of o)s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,t),u=Math.max(u,t);let d=e.every(e=>e.nuage);if(d){let e=(c-s||Math.abs(s)||1)*.08,t=(u-l||Math.abs(l)||1)*.1;[s,c,l,u]=[s-e,c+e,l-t,u+t]}let f=Qe(s,c),p=Qe(d?l:Math.min(0,l),u),[m,h]=d?[s,c]:[Math.min(s,f[0]??s),Math.max(c,f.at(-1)??c)],[g,_]=d?[l,u]:[Math.min(l,0,p[0]??l),Math.max(u,p.at(-1)??u)],v=e=>Q.g+(e-m)/(h-m||1)*(X-Q.g-Q.d),y=e=>Z-Q.b-(e-g)/(_-g||1)*(Z-Q.h-Q.b),b=[...new Map(e.map(e=>[e.legende,e.couleur])).entries()];return(0,J.jsxs)(`figure`,{className:`graphe`,children:[(0,J.jsxs)(`svg`,{ref:a,viewBox:`0 0 ${X} ${Z}`,role:`img`,"aria-label":r,xmlns:`http://www.w3.org/2000/svg`,fontFamily:`system-ui, sans-serif`,fontSize:`12`,children:[(0,J.jsx)(`title`,{children:r}),f.map(e=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`line`,{x1:v(e),x2:v(e),y1:Q.h,y2:Z-Q.b,stroke:`currentColor`,strokeOpacity:`0.12`}),(0,J.jsx)(`text`,{x:v(e),y:Z-Q.b+16,textAnchor:`middle`,fill:`currentColor`,children:$e(e)})]},`x${e}`)),p.map(e=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`line`,{x1:Q.g,x2:X-Q.d,y1:y(e),y2:y(e),stroke:`currentColor`,strokeOpacity:e===0?.4:.12}),(0,J.jsx)(`text`,{x:Q.g-6,y:y(e)+4,textAnchor:`end`,fill:`currentColor`,children:$e(e)})]},`y${e}`)),(0,J.jsx)(`rect`,{x:Q.g,y:Q.h,width:X-Q.g-Q.d,height:Z-Q.h-Q.b,fill:`none`,stroke:`currentColor`,strokeOpacity:`0.5`}),(0,J.jsx)(`text`,{x:(Q.g+X-Q.d)/2,y:392,textAnchor:`middle`,fill:`currentColor`,fontSize:`13`,children:t}),(0,J.jsx)(`text`,{transform:`translate(16 ${(Q.h+Z-Q.b)/2}) rotate(-90)`,textAnchor:`middle`,fill:`currentColor`,fontSize:`13`,children:n}),e.map(e=>e.nuage?(0,J.jsx)(`g`,{fill:e.couleur,opacity:e.attenue?.35:1,children:e.points.map(([t,n],r)=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`circle`,{cx:v(t),cy:y(n),r:`5`}),e.etiquette?(0,J.jsx)(`text`,{x:v(t)+7,y:y(n)-6,fontSize:`10`,fill:`currentColor`,children:e.etiquette}):null]},r))},e.id):(0,J.jsx)(`polyline`,{fill:`none`,stroke:e.couleur,strokeWidth:`1.8`,strokeOpacity:e.attenue?.3:.9,strokeDasharray:e.attenue?`4 3`:void 0,points:e.points.map(([e,t])=>`${v(e).toFixed(1)},${y(t).toFixed(1)}`).join(` `),children:(0,J.jsx)(`title`,{children:e.etiquette??e.legende})},e.id))]}),(0,J.jsx)(`figcaption`,{className:`graphe-legende`,children:b.map(([e,t])=>(0,J.jsxs)(`span`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:t},"aria-hidden":!0}),` `,e]},e))})]})});function tt(e,t,n){let r=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!r||n<=1)return e;let i=-.35+.7*t/(n-1);return`#${[r[1],r[2],r[3]].map(e=>parseInt(e,16)).map(e=>Math.round(i<0?e*(1+i):e+(255-e)*i)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}var nt=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[\u2013\u2014]/g,`-`).replace(/[^A-Za-z0-9 ._%()+-]+/g,`-`).replace(/-{2,}/g,`-`).replace(/\s+/g,` `).trim(),$=(e,t=1)=>e==null?`—`:e.toLocaleString(`fr-FR`,{minimumFractionDigits:t,maximumFractionDigits:t}),rt=e=>{let t=Number(e.trim().replace(/\s/g,``).replace(`,`,`.`));return e.trim()===``||!Number.isFinite(t)?null:t};function it({slug:e,fs:n,masses:r,essai:i,formulation:a,noms:o,place:s,onClose:c}){let l=d(),[u,f]=(0,q.useState)(i?.formulation??a),[p,h]=(0,q.useState)(i?.nom??C(o(a))),[g,_]=(0,q.useState)(i?.date??L(new Date)),v=e=>Object.fromEntries(r.map(t=>[t,e?.masses[t]===null||e?.masses[t]===void 0?``:String(e.masses[t]).replace(`.`,`,`)])),[y,b]=(0,q.useState)(()=>({date:i?.pesees.initiale.date??``,m:v(i?.pesees.initiale)})),[x,S]=(0,q.useState)(()=>({date:i?.pesees.veille.date??Re(i?.date??L(new Date)),m:v(i?.pesees.veille)})),[w,ee]=(0,q.useState)(()=>!i||i.pesees.veille.date===Re(i.date)||!i.pesees.veille.date),[T,E]=(0,q.useState)(i?.validite??``),[D,te]=(0,q.useState)(i?.notes??``),[ne,O]=(0,q.useState)(``),[k,A]=(0,q.useState)(null),[j,M]=(0,q.useState)(null),P=i?i.nom:m(p),F=!i&&o(u).includes(P),I=(0,q.useMemo)(()=>k?Ee(k.mesures):null,[k]),R=(e,t)=>{try{A({mesures:we(e),fichier:t}),M(null)}catch(e){A(null),M(e instanceof Error?e.message:String(e))}},z=async(e,t=e.name)=>{if(/\.xlsx$/i.test(e.name))try{let n=ce(new Uint8Array(await e.arrayBuffer())),r=n.find(e=>e.rows.some(e=>e.some(e=>typeof e==`string`&&/contrainte/i.test(e))))??n[0];if(!r)throw Error(`Classeur vide.`);R(r.rows,t)}catch(e){M(e instanceof Error?e.message:String(e))}else R(await e.text(),t)},B=async()=>{if(!P||F)return;let t=I??i?.resultats??null,n=k&&I?Me(k.mesures,I):i?.courbe??{t:[],T:[],s:[]},a=Oe({date:g,pesees:{initiale:{date:y.date,masses:Object.fromEntries(r.map(e=>[e,rt(y.m[e]??``)]))},veille:{date:x.date,masses:Object.fromEntries(r.map(e=>[e,rt(x.m[e]??``)]))}},validite:T,notes:D,fichier:k?.fichier??i?.fichier??``,lignes:k?.mesures.t.length??i?.lignes??0,resultats:t,courbe:n});i&&i.formulation!==u?(await l.writeMany([{path:G(e,u,P),content:a}]),await l.remove(G(e,i.formulation,i.nom))):await l.write(G(e,u,P),a),c()};return(0,J.jsx)(t,{title:i?`Éprouvette ${i.nom}`:`Nouvelle éprouvette TSRST`,onClose:c,footer:(0,J.jsxs)(J.Fragment,{children:[i?(0,J.jsx)(N,{target:{kind:`eprouvette`,key:G(e,i.formulation,i.nom)},label:`Supprimer…`,after:c}):null,(0,J.jsx)(`button`,{className:`bouton principal`,onClick:()=>void B(),disabled:!P||F||!i&&!k,children:`Enregistrer`})]}),children:(0,J.jsxs)(`div`,{className:`formulaire`,children:[(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Formulation`,(0,J.jsx)(`select`,{value:u,onChange:e=>f(e.target.value),children:n.map(e=>(0,J.jsx)(`option`,{value:e.id,children:e.nom},e.id))})]}),i?null:(0,J.jsxs)(`label`,{children:[`Éprouvette`,(0,J.jsx)(`input`,{value:p,onChange:e=>h(e.target.value)}),F?(0,J.jsx)(`span`,{className:`erreur petit`,children:`Elle existe déjà dans cette formulation.`}):null]}),(0,J.jsxs)(`label`,{children:[`Date d'essai`,(0,J.jsx)(`input`,{type:`date`,value:g,onChange:e=>{_(e.target.value),w&&S({...x,date:Re(e.target.value)})}})]})]}),(0,J.jsxs)(`fieldset`,{className:`tsrst-pesee`,children:[(0,J.jsx)(`legend`,{children:`Première pesée`}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Pesée le`,(0,J.jsx)(`input`,{type:`date`,value:y.date,onChange:e=>b({...y,date:e.target.value})})]}),r.map(e=>(0,J.jsxs)(`label`,{children:[e,(0,J.jsx)(`input`,{inputMode:`decimal`,value:y.m[e]??``,onChange:t=>b({...y,m:{...y.m,[e]:t.target.value}})})]},e))]})]}),(0,J.jsxs)(`fieldset`,{className:`tsrst-pesee`,children:[(0,J.jsx)(`legend`,{children:`Pesée à J-1 de l'essai (masse prise en compte)`}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Pesée le`,(0,J.jsx)(`input`,{type:`date`,value:x.date,onChange:e=>{S({...x,date:e.target.value}),ee(!1)}})]}),r.map(e=>(0,J.jsxs)(`label`,{children:[e,(0,J.jsx)(`input`,{inputMode:`decimal`,value:x.m[e]??``,onChange:t=>S({...x,m:{...x.m,[e]:t.target.value}})})]},e))]}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Graphes et synthèse utilisent cette pesée ; à défaut, la première.`})]}),(0,J.jsxs)(`label`,{children:[`Mesures de la machine `,i?`(pour les remplacer)`:``,(0,J.jsx)(`textarea`,{rows:3,value:ne,onPaste:e=>{let t=e.clipboardData.getData(`text/plain`);t.includes(`
`)&&(e.preventDefault(),O(`Tableau collé : ${t.split(`
`).filter(e=>e.trim()).length.toLocaleString(`fr-FR`)} lignes.`),R(t,`collé depuis Excel`))},onChange:e=>O(e.target.value),placeholder:`Dans Excel : sélectionne le tableau avec sa ligne d'en-tête (Temps (h) … Contrainte (MPa)), Ctrl+C, puis clique ici et Ctrl+V.`})]}),s?(0,J.jsx)(Ue,{place:s,onPick:(e,t)=>void z(e,t)}):null,(0,J.jsxs)(`label`,{children:[`…ou un fichier (.txt, .csv, .xlsx)`,(0,J.jsx)(`input`,{type:`file`,accept:`.txt,.csv,.tsv,.xlsx`,onChange:e=>e.target.files?.[0]&&void z(e.target.files[0])})]}),j?(0,J.jsx)(`p`,{className:`erreur petit`,children:j}):null,k&&I?(0,J.jsxs)(`p`,{className:`tsrst-apercu petit`,children:[k.mesures.t.length.toLocaleString(`fr-FR`),` lignes lues (`,k.mesures.colonnes.temperature,` ; `,k.mesures.colonnes.contrainte,k.mesures.signe<0?`, traction retournée en positif`:``,`) → rupture `,(0,J.jsxs)(`strong`,{children:[$(I.tempRupture),` °C`]}),` sous `,(0,J.jsxs)(`strong`,{children:[$(I.sigmaRupture,2),` MPa`]}),I.rompu?``:` (pas de chute de contrainte : essai arrêté avant la rupture ?)`,`, transition `,$(I.tempTransition),` °C, refroidissement `,$(I.vitesse),` °C/h.`]}):null,(0,J.jsxs)(`div`,{className:`champ`,children:[`Validité`,(0,J.jsx)(`div`,{className:`segments`,role:`radiogroup`,"aria-label":`Validité`,children:re.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":T===e,className:T===e?`actif`:``,onClick:()=>E(e),children:t},e))})]}),(0,J.jsxs)(`label`,{children:[`Notes`,(0,J.jsx)(`textarea`,{rows:2,value:D,onChange:e=>te(e.target.value),placeholder:`Collage, incident, enceinte…`})]})]})})}var at=[[`sigmaT`,`σ(T)`],[`sigmat`,`σ(t)`],[`Tt`,`T(t)`],[`masses`,`Selon les masses`]];function ot({slug:e,titre:t,place:n}){let r=d(),i=Ie(r,e),a=je(r,e),o=Ne(r,e),[s,c]=(0,q.useState)(new Set),[l,u]=(0,q.useState)(`sigmaT`),[f,p]=(0,q.useState)(`tempRupture`),[m,h]=(0,q.useState)(o[0]),[g,_]=(0,q.useState)(``),[v,y]=(0,q.useState)(``),[x,S]=(0,q.useState)(null),C=(0,q.useRef)(null),w=new Map(i.map(e=>[e.id,e])),ee=a.filter(e=>w.has(e.formulation)&&!s.has(e.formulation)),T=o.includes(m)?m:o[0],[E,D,te]=K.find(([e])=>e===f),ne=async()=>{let t=g.trim();if(!t)return;let n=Ce(t,i.map(e=>e.id));await r.write(ke(e,n),Pe({nom:t,couleur:Fe[i.length%Fe.length],notes:``})),_(``)},O=l===`masses`?ee.flatMap(e=>{let t=Te(e,T),n=e.resultats?.[E],r=w.get(e.formulation);return t==null||n==null?[]:[{id:`${e.formulation}/${e.nom}`,legende:r.nom,couleur:r.couleur,points:[[t,n]],nuage:!0,attenue:e.validite===`ecarte`,etiquette:e.nom}]}):ee.map(e=>{let t=w.get(e.formulation),n=a.filter(t=>t.formulation===e.formulation),r=tt(t.couleur,n.indexOf(e),n.length),i=e.courbe,o=i.t.map((e,t)=>l===`sigmaT`?[i.T[t],i.s[t]]:l===`sigmat`?[e,i.s[t]]:[e,i.T[t]]);return{id:`${e.formulation}/${e.nom}`,legende:`${t.nom} — ${e.nom}`,couleur:r,points:o,attenue:e.validite===`ecarte`,etiquette:`${t.nom} — ${e.nom}`}}),k={sigmaT:[`Température (°C)`,`Contrainte (MPa)`],sigmat:[`Temps (h)`,`Contrainte (MPa)`],Tt:[`Temps (h)`,`Température (°C)`],masses:[T,`${D} (${te})`]},A=`${t} — ${l===`masses`?`${D} selon ${T}`:at.find(([e])=>e===l)[1]}`,j=e=>{let n=e?[e]:i,r=nt(`${/tsrst/i.test(t)?``:`TSRST - `}${t}${e?` - ${e.nom}`:``}`);b(`${r}.xlsx`,`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,Ze(n,a,o))};return(0,J.jsxs)(`section`,{className:`carte tsrst`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsx)(`h2`,{children:`Résultats TSRST`}),i.length?(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>S({formulation:i[0].id}),children:`+ Éprouvette`}):null]}),(0,J.jsxs)(`div`,{className:`tsrst-formulations`,children:[i.map(t=>{let n=a.filter(e=>e.formulation===t.id).length;return(0,J.jsxs)(`span`,{className:`tsrst-formulation${s.has(t.id)?` cachee`:``}`,style:{"--c":t.couleur},children:[(0,J.jsx)(`input`,{type:`color`,value:t.couleur,"aria-label":`Couleur de ${t.nom}`,onChange:n=>void r.write(ke(e,t.id),Pe({...t,couleur:n.target.value}))}),(0,J.jsx)(`button`,{className:`lien-texte`,title:s.has(t.id)?`Afficher sur les graphes`:`Masquer des graphes`,onClick:()=>{let e=new Set(s);e.has(t.id)?e.delete(t.id):e.add(t.id),c(e)},children:t.nom}),(0,J.jsx)(`span`,{className:`discret petit`,children:n}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>S({formulation:t.id}),"aria-label":`Ajouter une éprouvette à ${t.nom}`,title:`Ajouter une éprouvette`,children:`+`}),n?(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>j(t),"aria-label":`Excel de ${t.nom}`,title:`Télécharger cette formulation en Excel`,children:`Excel`}):null]},t.id)}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:e=>{e.preventDefault(),ne()},children:[(0,J.jsx)(`input`,{value:g,onChange:e=>_(e.target.value),placeholder:`Nouvelle formulation (BBSG 0/10 + 20 % AE…)`,"aria-label":`Nom de la formulation`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!g.trim(),children:`Ajouter`})]})]}),i.length===0?(0,J.jsx)(`p`,{className:`discret petit`,children:`Crée une formulation par mélange testé, puis ajoute ses éprouvettes : date, masses et le tableau de la machine (collé depuis Excel). Les résultats et les courbes se calculent tout seuls.`}):null,a.length?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{className:`segments tsrst-vues`,role:`tablist`,"aria-label":`Graphe`,children:at.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":l===e,className:l===e?`actif`:``,onClick:()=>u(e),children:t},e))}),l===`masses`?(0,J.jsxs)(`div`,{className:`ligne tsrst-choix`,children:[(0,J.jsxs)(`label`,{className:`champ`,children:[`Résultat`,(0,J.jsx)(`select`,{value:f,onChange:e=>p(e.target.value),children:K.map(([e,t])=>(0,J.jsx)(`option`,{value:e,children:t},e))})]}),(0,J.jsxs)(`label`,{className:`champ`,children:[`En fonction de`,(0,J.jsx)(`select`,{value:T,onChange:e=>h(e.target.value),children:o.map(e=>(0,J.jsx)(`option`,{children:e},e))})]})]}):null,(0,J.jsx)(et,{ref:C,series:O,x:k[l][0],y:k[l][1],titre:A,vide:l===`masses`?`Renseigne « ${T} » sur les éprouvettes pour tracer ce graphe.`:void 0}),(0,J.jsxs)(`div`,{className:`actions`,children:[(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>{if(!C.current)return;let e=new XMLSerializer().serializeToString(C.current).replace(`<svg `,`<svg color="#222" `);se(`${nt(A)}.svg`,`image/svg+xml`,e)},disabled:!O.length,children:`Télécharger le graphe (SVG)`}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>j(),title:`Synthèse, éprouvettes (pesées, résultats) et une feuille de courbes par formulation`,children:`Télécharger la campagne en Excel`})]}),(0,J.jsx)(`h3`,{children:`Synthèse par formulation`}),(0,J.jsx)(`div`,{className:`defile-x`,tabIndex:0,role:`region`,"aria-label":`Synthèse par formulation`,children:(0,J.jsxs)(`table`,{className:`tableau`,children:[(0,J.jsx)(`thead`,{children:(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{children:`Formulation`}),K.map(([e,t,n])=>(0,J.jsxs)(`th`,{children:[t,` (`,n,`)`]},e))]})}),(0,J.jsx)(`tbody`,{children:i.map(e=>{let t=Se(a,e.id);return(0,J.jsxs)(`tr`,{children:[(0,J.jsxs)(`td`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e.couleur},"aria-hidden":!0}),` `,e.nom]}),K.map(([e])=>(0,J.jsxs)(`td`,{className:`nombre`,children:[t[e].moyenne===null?`—`:`${$(t[e].moyenne,e===`sigmaRupture`||e===`pente`?2:1)}${t[e].ecartType===null?``:` ± ${$(t[e].ecartType,e===`sigmaRupture`||e===`pente`?2:1)}`}`,(0,J.jsxs)(`span`,{className:`discret petit`,children:[` (`,t[e].n,`)`]})]},e))]},e.id)})})]})}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Moyenne ± écart-type (nombre d'éprouvettes), sans les éprouvettes écartées.`}),(0,J.jsx)(`h3`,{children:`Éprouvettes`}),(0,J.jsx)(`div`,{className:`defile-x`,tabIndex:0,role:`region`,"aria-label":`Éprouvettes`,children:(0,J.jsxs)(`table`,{className:`tableau`,children:[(0,J.jsx)(`thead`,{children:(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{children:`Éprouvette`}),(0,J.jsx)(`th`,{children:`Date`}),o.map(e=>(0,J.jsxs)(`th`,{title:`Pesée J-1 (à défaut la première) ; entre parenthèses, la variation depuis la première pesée`,children:[e,` J-1`]},e)),(0,J.jsx)(`th`,{children:`T rupture (°C)`}),(0,J.jsx)(`th`,{children:`σ rupture (MPa)`}),(0,J.jsx)(`th`,{children:`T transition (°C)`}),(0,J.jsx)(`th`,{children:`dσ/dT (MPa/°C)`}),(0,J.jsx)(`th`,{children:`Refroid. (°C/h)`}),(0,J.jsx)(`th`,{})]})}),(0,J.jsx)(`tbody`,{children:[...i.map(e=>({f:e,rows:a.filter(t=>t.formulation===e.id)})),{f:void 0,rows:a.filter(e=>!w.has(e.formulation))}].filter(e=>e.rows.length).map(({f:e,rows:t})=>[(0,J.jsx)(`tr`,{className:`groupe-ligne`,children:(0,J.jsxs)(`th`,{colSpan:8+o.length,scope:`colgroup`,children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e?.couleur??`#777`},"aria-hidden":!0}),` `,e?.nom??`Sans formulation`,` `,(0,J.jsxs)(`span`,{className:`discret petit`,children:[`· `,t.length,` éprouvette`,t.length>1?`s`:``]})]})},`g:${e?.id??`?`}`),...t.map(n=>{let r=n.resultats;return(0,J.jsxs)(`tr`,{className:n.validite===`ecarte`?`attenue`:void 0,children:[(0,J.jsxs)(`td`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e?tt(e.couleur,t.indexOf(n),t.length):`#777`},"aria-hidden":!0}),` `,(0,J.jsx)(`button`,{className:`lien-texte nom-eprouvette`,onClick:()=>S({essai:n,formulation:n.formulation}),title:`${e?.nom??n.formulation} — ${n.nom}`,children:n.nom}),n.validite===`ecarte`?(0,J.jsx)(`span`,{className:`discret petit`,children:` écartée`}):null,r&&!r.rompu?(0,J.jsx)(`span`,{className:`discret petit`,children:` pas de rupture`}):null]}),(0,J.jsx)(`td`,{className:`sans-retour`,children:n.date?U(n.date):`—`}),o.map(e=>{let t=Le(n,e);return(0,J.jsxs)(`td`,{className:`nombre`,title:`Première pesée : ${$(n.pesees.initiale.masses[e],1)}${n.pesees.initiale.date?` (${U(n.pesees.initiale.date)})`:``} · J-1 : ${$(n.pesees.veille.masses[e],1)}${n.pesees.veille.date?` (${U(n.pesees.veille.date)})`:``}`,children:[$(Te(n,e),1),t===null?null:(0,J.jsxs)(`span`,{className:`discret petit`,children:[` `,`(`,t>0?`+`:``,$(t,2),` %)`]})]},e)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.tempRupture)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.sigmaRupture,2)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.tempTransition)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.pente,3)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.vitesse)}),(0,J.jsx)(`td`,{children:(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>S({essai:n,formulation:n.formulation}),"aria-label":`Modifier ${e?.nom??n.formulation} — ${n.nom}`,children:`Modifier`})})]},`${n.formulation}/${n.nom}`)})])})]})})]}):null,(0,J.jsxs)(`details`,{className:`guide`,children:[(0,J.jsxs)(`summary`,{children:[`Masses relevées sur chaque éprouvette (`,o.join(`, `),`)`]}),(0,J.jsx)(`ul`,{className:`liste`,children:o.map(t=>(0,J.jsxs)(`li`,{className:`liste-ligne horizontale`,children:[(0,J.jsx)(`span`,{className:`espace`,children:t}),o.length>1?(0,J.jsx)(`button`,{className:`bouton petit discret`,onClick:()=>void r.write(De(e),Ae(o.filter(e=>e!==t))),children:`Retirer`}):null]},t))}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:t=>{t.preventDefault();let n=v.trim();n&&!o.includes(n)&&r.write(De(e),Ae([...o,n])),y(``)},children:[(0,J.jsx)(`input`,{value:v,onChange:e=>y(e.target.value),placeholder:`Masse sèche (g), masse immergée (g)…`,"aria-label":`Nouveau champ de masse`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!v.trim(),children:`Ajouter`})]})]}),x?(0,J.jsx)(it,{slug:e,fs:i,masses:o,essai:x.essai,formulation:x.formulation,noms:e=>a.filter(t=>t.formulation===e).map(e=>e.nom),place:n,onClose:()=>S(null)}):null]})}function st(){let e=d(),t=e.read(E),n=t===W,r=async()=>{await e.writeMany([{path:E,content:W},...e.exists(`.carnet.json`)?[]:[{path:A,content:`{
  "carnet": 1
}
`}]])};return(0,J.jsxs)(`div`,{className:`encart carte`,children:[n?(0,J.jsxs)(`p`,{children:[`L'outil Python `,(0,J.jsx)(`code`,{children:`carnet.py`}),` est à jour à la racine du dépôt.`]}):(0,J.jsxs)(`p`,{children:[t?`Une nouvelle version de l'outil Python est disponible.`:`L'outil Python n'est pas encore dans le dépôt.`,` `,(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void r(),children:t?`Mettre à jour carnet.py`:`Installer carnet.py`})]}),(0,J.jsxs)(`details`,{className:`guide`,children:[(0,J.jsx)(`summary`,{children:`Comment ça marche (une fois par PC)`}),(0,J.jsxs)(`ol`,{children:[(0,J.jsxs)(`li`,{children:[`Dans VS Code : `,(0,J.jsx)(`em`,{children:`Cloner le dépôt Git`}),` → le dépôt de données du Carnet (celui des Réglages). Indique son dossier dans Réglages → Scripts Python.`]}),(0,J.jsxs)(`li`,{children:[`Déclarer où sont les données brutes sur ce PC : `,(0,J.jsx)(`code`,{children:`python carnet.py racine essais "E:\\"`}),` (une racine par disque ou clé).`]}),(0,J.jsxs)(`li`,{children:[`« Nouveau script » ici, puis dans VS Code : `,(0,J.jsx)(`em`,{children:`Synchroniser`}),` (le script arrive), le lancer. `,(0,J.jsx)(`code`,{children:`carnet.figure(...)`}),` enregistre la figure, `,(0,J.jsx)(`code`,{children:`carnet.envoyer()`}),` `,`l'envoie : elle apparaît dans la campagne, ici et sur le téléphone.`]}),(0,J.jsxs)(`li`,{children:[`Le script peut aussi tenir le carnet : `,(0,J.jsx)(`code`,{children:`carnet.essai("E3", etat="rupture à −24 °C", validite="valide")`}),` met à jour la fiche de l'essai,`,` `,(0,J.jsx)(`code`,{children:`carnet.note("Dépouillement", "…")`}),` ajoute une note datée au carnet de bord.`]}),(0,J.jsx)(`li`,{children:`Sans VS Code : « Ouvrir dans Python » lance le même script dans le Carnet (numpy, pandas, matplotlib, scipy), les données lues dans les dossiers de ce PC.`})]})]})]})}function ct({f:e,onOpen:t}){let n=d().read(e.path)??``;return(0,J.jsxs)(`button`,{className:`figure`,onClick:()=>t(n),children:[(0,J.jsx)(`img`,{src:j(n),alt:``,loading:`lazy`}),(0,J.jsx)(`span`,{className:`figure-titre`,children:e.info?.titre||e.name}),e.info?.date?(0,J.jsx)(`span`,{className:`discret petit`,children:U(e.info.date.slice(0,10))}):null]})}function lt({slug:t}){let i=d(),{settings:m}=ee(),_=n(i).campaigns.find(e=>e.slug===t),[b,C]=(0,q.useState)(``),[w,T]=(0,q.useState)(``),[E,D]=(0,q.useState)(null),[O,k]=(0,q.useState)(``),[A,j]=(0,q.useState)(null);if(!_)return(0,J.jsx)(g,{kind:`campagne`,id:t,back:`#/campagnes`,backLabel:`Retour aux campagnes`});let z=u(_.type),B=c(i,t),V=e(B,_),re=te(i,t),H=oe(i,t),se=x(i,t),W=async()=>{if(!w.trim())return;let e=b.trim()||`Note`;await i.write(r(t,L(new Date),e,e=>i.exists(e)),o(e,w)),C(``),T(``)},ce=async()=>{let e=O.trim();if(!e)return;let n=M(t,e);i.exists(n)||await i.write(n,p(_,e)),k(``)};return(0,J.jsxs)(`div`,{className:_.type===`tsrst`?`page large`:`page`,children:[(0,J.jsxs)(`a`,{href:`#/campagnes`,className:`retour`,children:[(0,J.jsx)(l,{name:`gauche`,size:16}),` Campagnes`]}),(0,J.jsxs)(`header`,{className:`page-tete tete-empilee`,children:[(0,J.jsxs)(`div`,{className:`page-titre`,style:{"--couleur":z.color},children:[(0,J.jsxs)(`h1`,{children:[(0,J.jsx)(`span`,{className:`pastille grande`,"aria-hidden":!0}),` `,_.titre]}),(0,J.jsx)(`p`,{className:`discret`,children:[z.label,_.materiau,V?`${U(V.debut)} → ${U(V.fin)}`:``,_.donnees?`données : ${_.donnees}`:``].filter(Boolean).join(` · `)})]}),(0,J.jsx)(`span`,{className:`espace`}),(0,J.jsxs)(`label`,{className:`statut-campagne`,children:[(0,J.jsx)(`span`,{className:`discret petit`,children:`Statut`}),(0,J.jsx)(`select`,{value:_.statut,onChange:e=>void i.write(ae(t),v(i.read(ae(t)),{statut:e.target.value})),children:I.map(e=>(0,J.jsx)(`option`,{children:e},e))})]})]}),(0,J.jsx)(F,{cible:t}),(0,J.jsx)(S,{keys:[t]}),_.type===`tsrst`?(0,J.jsx)(ot,{slug:t,titre:_.titre,place:ve(_)}):null,(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Carnet de bord`}),(0,J.jsxs)(`form`,{className:`formulaire`,onSubmit:e=>{e.preventDefault(),W()},children:[(0,J.jsx)(`input`,{value:b,onChange:e=>C(e.target.value),placeholder:`Titre (incident essai 3, enceinte…)`,"aria-label":`Titre de la note`}),(0,J.jsx)(`textarea`,{rows:3,value:w,onChange:e=>T(e.target.value),placeholder:`Ce qui s'est passé, ce qui a été réglé… (tapé ou dicté)`,"aria-label":`Note`}),(0,J.jsx)(a,{text:w}),(0,J.jsx)(`div`,{className:`actions`,children:(0,J.jsx)(`button`,{className:`bouton principal`,type:`submit`,disabled:!w.trim(),children:`Ajouter au carnet`})})]}),(0,J.jsx)(`ul`,{className:`paragraphes`,children:re.map(e=>(0,J.jsxs)(`li`,{className:`note-campagne`,children:[(0,J.jsxs)(`span`,{className:`genre`,children:[U(e.date),` · `,e.titre]}),(0,J.jsx)(s,{text:e.text}),(0,J.jsx)(`div`,{className:`actions`,children:(0,J.jsx)(N,{target:{kind:`note-essai`,key:e.path}})})]},e.path))})]}),(0,J.jsx)(Ve,{campaign:_}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Figures`}),H.length===0?(0,J.jsxs)(`p`,{className:`discret`,children:[`Les figures produites par tes scripts (`,(0,J.jsx)(`code`,{children:`carnet.figure`}),`) apparaissent ici, avec le script qui les a faites.`]}):null,(0,J.jsx)(`div`,{className:`figures campagne-figures`,children:H.map(e=>(0,J.jsx)(ct,{f:e,onOpen:()=>D(H.indexOf(e))},e.path))})]}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Scripts`}),(0,J.jsx)(`ul`,{className:`liste`,children:se.map(e=>{let t=f(m.repoFolder,e),n=ye(H,e);return(0,J.jsxs)(`li`,{className:`liste-ligne horizontale script-campagne`,"data-script":e,children:[(0,J.jsxs)(`span`,{className:`espace script-campagne-nom`,children:[(0,J.jsx)(`code`,{children:e.slice(e.lastIndexOf(`/`)+1)}),n.length?(0,J.jsxs)(`span`,{className:`discret petit`,children:[n.length,` figure`,n.length>1?`s`:``,n[0].info?.date?`, la dernière le ${ne(n[0].info.date)}`:``]}):null]}),n.length?(0,J.jsxs)(`a`,{className:`bouton petit`,href:`#/python?script=${encodeURIComponent(e)}&executer=1`,title:`Relance le script : ses figures sont refaites avec les données d'aujourd'hui (les anciennes restent dans leurs versions).`,children:[(0,J.jsx)(l,{name:`synchro`,size:16}),` Relancer`]}):null,(0,J.jsx)(`a`,{className:`bouton petit`,href:`#/python?script=${encodeURIComponent(e)}`,children:`Ouvrir dans Python`}),t?(0,J.jsx)(`a`,{className:`bouton petit`,href:t,children:`Ouvrir dans VS Code`}):null]},e)})}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:e=>{e.preventDefault(),ce()},children:[(0,J.jsx)(`input`,{value:O,onChange:e=>k(e.target.value),placeholder:`Nom d'un nouveau script (courbes σ(T)…)`,"aria-label":`Nom du script`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!O.trim(),children:`Nouveau script`})]}),(0,J.jsx)(st,{})]}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsxs)(`h2`,{children:[`Essais (`,B.length,`)`]}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>j(`new`),children:`+ Essai`})]}),B.length?(0,J.jsx)(`ul`,{className:`essais`,children:B.map(e=>(0,J.jsxs)(`li`,{children:[(0,J.jsx)(`button`,{className:`lien-texte`,onClick:()=>j(e),children:(0,J.jsx)(`strong`,{children:e.nom})}),(0,J.jsx)(`span`,{className:`discret petit`,children:[e.eprouvette,e.debut?`${U(e.debut.slice(0,10))} ${e.debut.slice(11,16)}`.trim():``,e.etat,e.validite===`ecarte`?`écarté${e.motif?` (${e.motif})`:``}`:e.validite===`valide`?`valide`:``].filter(Boolean).join(` · `)}),e.debut?e.fin?null:(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void i.write(y(t,e.nom),P(i.read(y(t,e.nom)),{fin:ie(new Date)})),children:`Terminé`}):(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void i.write(y(t,e.nom),P(i.read(y(t,e.nom)),{debut:ie(new Date)})),children:`Démarré`})]},e.nom))}):(0,J.jsx)(`p`,{className:`discret petit`,children:`Les essais arrivent avec les journaux de la machine (ancienne appli), ou s'ajoutent ici, au labo, depuis le téléphone.`})]}),(0,J.jsx)(N,{bottom:!0,target:{kind:`campagne`,key:t},label:`Supprimer la campagne…`,after:()=>h(`#/campagnes`),reopen:`#/campagnes/${t}`}),E===null?null:(0,J.jsx)(R,{figures:H,start:E,onClose:()=>D(null),deletable:!0}),A?(0,J.jsx)(ze,{slug:t,trial:A===`new`?void 0:A,names:B.map(e=>e.nom),onClose:()=>j(null)}):null]})}export{lt as CampaignPage};