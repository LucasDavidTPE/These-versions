import{$f as e,$r as t,Ct as n,It as r,Jf as i,Kf as a,Lt as o,Mt as s,Qf as c,Qr as l,Tn as u,Uf as d,Ut as f,Vf as p,Vt as m,Wf as h,Wp as g,Xf as _,Xp as v,Yf as y,Yp as b,Zf as x,_n as S,ap as C,cp as w,dp as T,ei as E,ep as D,fi as O,fp as k,gi as A,if as j,im as M,in as N,ip as P,lp as F,mi as I,np as L,op as R,pi as z,pn as B,pp as ee,qf as V,rp as te,sp as ne,tp as H,ui as U,up as W,vn as re,vt as ie,wn as G,wt as ae}from"./index-3tOrlnQU.js";import{t as oe}from"./carnet-DGftjjvP.js";import{n as se}from"./xlsx-BDWqFkBZ.js";import{a as ce,c as le,d as ue,f as de,i as fe,l as pe,m as me,n as he,p as ge,r as _e,s as ve,t as ye,u as be}from"./campaignData-DNIlQQhh.js";import{_ as xe,a as Se,c as Ce,d as we,f as Te,g as Ee,h as De,i as Oe,l as ke,m as Ae,n as K,o as je,p as Me,r as Ne,s as Pe,t as Fe,u as Ie,v as Le,y as Re}from"./tsrst-BZG1wuW_.js";var q=M(),J=z();function ze({slug:e,trial:t,names:n,onClose:r}){let a=A(),[o,s]=(0,q.useState)(()=>t?.nom??H(n)),[c,l]=(0,q.useState)(()=>({eprouvette:t?.eprouvette??``,validite:t?.validite??``,motif:t?.motif??``,etat:t?.etat??``,notes:t?.notes??``,vides:t?.fiche.vides??null,vieillissement:t?.fiche.vieillissement??``,fabrication:t?.fiche.fabrication??``,start:!t})),u=e=>l(t=>({...t,...e})),d=t?t.nom:F(o),f=!t&&n.includes(d),p=async()=>{if(!d||f)return;let t=W(e,d),{eprouvette:n,validite:i,motif:o,etat:s,notes:l,vides:u,vieillissement:p,fabrication:m}=c;await a.write(t,C(a.read(t),{eprouvette:n,validite:i,motif:o,etat:s,notes:l,fiche:{vides:u,vieillissement:p,fabrication:m},...c.start?{debut:D(new Date)}:{}})),r()};return(0,J.jsxs)(U,{title:t?`Essai ${t.nom}`:`Nouvel essai`,onClose:r,footer:(0,J.jsx)(`button`,{className:`bouton principal`,onClick:()=>void p(),disabled:!d||f,children:`Enregistrer`}),children:[(0,J.jsxs)(`div`,{className:`formulaire`,children:[t?null:(0,J.jsxs)(`label`,{children:[`Nom de l'essai`,(0,J.jsx)(`input`,{autoFocus:!0,value:o,onChange:e=>s(e.target.value)}),f?(0,J.jsx)(`span`,{className:`erreur petit`,children:`Il existe déjà.`}):d!==o.trim()&&d?(0,J.jsxs)(`span`,{className:`discret petit`,children:[`Dossier : `,d]}):null]}),(0,J.jsxs)(`label`,{children:[`Éprouvette`,(0,J.jsx)(`input`,{value:c.eprouvette,onChange:e=>u({eprouvette:e.target.value}),placeholder:`P3, carotte 12…`})]}),(0,J.jsxs)(`div`,{className:`champ`,children:[`Validité`,(0,J.jsx)(`div`,{className:`segments`,role:`radiogroup`,"aria-label":`Validité`,children:i.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":c.validite===e,className:c.validite===e?`actif`:``,onClick:()=>u({validite:e}),children:t},e))})]}),c.validite===`ecarte`||c.motif?(0,J.jsxs)(`label`,{children:[`Motif `,c.validite===`ecarte`?`(écarté des moyennes)`:`(réserve)`,(0,J.jsx)(`input`,{value:c.motif,onChange:e=>u({motif:e.target.value}),placeholder:`Rupture au collage, capteur décollé…`})]}):null,(0,J.jsxs)(`label`,{children:[`État`,(0,J.jsx)(`input`,{value:c.etat,onChange:e=>u({etat:e.target.value}),placeholder:`rupture à −24,1 °C, arrêté…`})]}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Vides (%)`,(0,J.jsx)(`input`,{type:`number`,step:`0.1`,min:0,value:c.vides??``,onChange:e=>u({vides:e.target.value===``?null:Number(e.target.value)})})]}),(0,J.jsxs)(`label`,{children:[`Fabriquée le`,(0,J.jsx)(`input`,{type:`date`,value:c.fabrication,onChange:e=>u({fabrication:e.target.value})})]})]}),(0,J.jsxs)(`label`,{children:[`Vieillissement`,(0,J.jsx)(`input`,{value:c.vieillissement,onChange:e=>u({vieillissement:e.target.value}),placeholder:`aucun, RTFOT, PAV 20 h…`})]}),(0,J.jsxs)(`label`,{children:[`Notes`,(0,J.jsx)(`textarea`,{rows:3,value:c.notes,onChange:e=>u({notes:e.target.value})})]}),t?null:(0,J.jsxs)(`label`,{className:`case`,children:[(0,J.jsx)(`input`,{type:`checkbox`,checked:c.start,onChange:e=>u({start:e.target.checked})}),` Démarré maintenant`]})]}),t?(0,J.jsx)(m,{bottom:!0,small:!0,target:{kind:`essai`,key:W(e,t.nom).replace(/\/essai\.json$/,``)},label:`Supprimer l'essai…`,after:r}):null]})}function Be(e,t){if(!e)return``;let n=new Date(e),r=g(n);return r===t?`aujourd'hui ${n.toTimeString().slice(0,5)}`:b(r)}function Ve({campaign:e}){let t=_e(e),[n,r]=(0,q.useState)({kind:`loading`}),[i,a]=(0,q.useState)(null),[o,s]=(0,q.useState)(null),[c,l]=(0,q.useState)(null),d=B(),f=(0,q.useCallback)(async e=>{a(await u(t.root));let n=await S(t.root,t.dir,e);r(n===`pas-de-dossier`?{kind:`none`}:n===`prompt`?{kind:`prompt`}:n===`refuse`?{kind:`refused`}:n===`absent`?{kind:`absent`}:{kind:`files`,files:ge(n.files.filter(e=>!le(e.path))),truncated:n.truncated})},[t.root,t.dir]);(0,q.useEffect)(()=>{if(!d)return;let e=setTimeout(()=>void f(!1),0);return()=>clearTimeout(e)},[f,d]);let p=i?ue(i,t):`${t.root}:${t.dir}`,m=g(new Date),h=async e=>{let n=await G(t.root,[t.dir,e].filter(Boolean).join(`/`));n&&typeof n!=`string`&&re(n,e.slice(e.lastIndexOf(`/`)+1))};return(0,J.jsxs)(`section`,{className:`carte campagne-donnees`,"aria-labelledby":`campagne-donnees-titre`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsx)(`h2`,{id:`campagne-donnees-titre`,children:`Données d'essais`}),n.kind===`files`||n.kind===`absent`?(0,J.jsxs)(`button`,{className:`bouton petit discret`,onClick:()=>void f(!0),"aria-label":`Relire le dossier des données`,children:[(0,J.jsx)(O,{name:`synchro`,size:16}),` Relire`]}):null]}),(0,J.jsxs)(`p`,{className:`discret petit campagne-donnees-ou`,children:[(0,J.jsx)(O,{name:`dossier`,size:14}),` `,p]}),d?n.kind===`loading`?(0,J.jsx)(`p`,{className:`discret petit`,children:`Lecture…`}):n.kind===`none`?(0,J.jsxs)(`p`,{className:`petit`,children:[`Choisis ton dossier Thèse sur ce PC dans `,(0,J.jsx)(`a`,{href:`#/dossiers`,children:`Mes dossiers`}),` : les fichiers des essais déposés dans Thèse › Essais › `,t.dir||`…`,` s'afficheront ici, prêts à tracer.`]}):n.kind===`prompt`||n.kind===`refused`?(0,J.jsxs)(`p`,{className:`petit`,children:[n.kind===`refused`?`Le navigateur n'a pas donné l'accès. `:`Le navigateur demande ton accord une fois par visite. `,(0,J.jsx)(`button`,{className:`bouton petit principal`,onClick:()=>void f(!0),children:`Afficher les fichiers`})]}):n.kind===`absent`?(0,J.jsxs)(`div`,{className:`petit`,children:[(0,J.jsx)(`p`,{children:`Pas encore de dossier pour cette campagne. Crée-le, puis dépose-y les fichiers de la machine (CSV, TXT, Excel) : ils s'afficheront ici, prêts à tracer.`}),(0,J.jsx)(`div`,{className:`actions gauche`,children:(0,J.jsxs)(`button`,{className:`bouton petit`,onClick:()=>void N(t.root,t.dir).then(async e=>{l(e?`Dossier créé : ${p}.`:`Le dossier n'a pas pu être créé (accès refusé).`),await f(!1)}),children:[`Créer le dossier `,t.dir.split(`/`).pop()]})})]}):n.files.length===0?(0,J.jsx)(`p`,{className:`discret petit`,children:`Le dossier est vide : dépose-y les fichiers de la machine (CSV, TXT, Excel), puis « Relire ».`}):(0,J.jsxs)(`ul`,{className:`donnees-liste`,children:[n.files.map(e=>{let t=ce(e.path)!==`autre`;return(0,J.jsxs)(`li`,{className:`donnee`,"data-fichier":e.path,children:[(0,J.jsx)(`span`,{className:`donnee-icone`,"aria-hidden":!0,children:(0,J.jsx)(O,{name:t?`tableau`:`note`,size:16})}),(0,J.jsxs)(`span`,{className:`donnee-nom`,children:[(0,J.jsx)(`span`,{className:`donnee-fichier`,children:e.path}),(0,J.jsx)(`span`,{className:`discret petit`,children:[j(e.size),Be(e.modified,m)].filter(Boolean).join(` · `)})]}),t?(0,J.jsxs)(`button`,{className:`bouton petit`,onClick:()=>s(e.path),"aria-label":`Tracer ${e.path}`,children:[(0,J.jsx)(O,{name:`courbe`,size:16}),` Tracer…`]}):(0,J.jsx)(`button`,{className:`bouton petit discret`,onClick:()=>void h(e.path),"aria-label":`Ouvrir ${e.path}`,children:`Ouvrir`})]},e.path)}),n.truncated?(0,J.jsx)(`li`,{className:`discret petit`,children:`… et d'autres fichiers (les 300 premiers sont montrés).`}):null]}):(0,J.jsx)(`p`,{className:`discret petit`,children:`Sur un téléphone (ou dans Firefox, Safari), le Carnet ne lit pas tes dossiers : les fichiers de la campagne se tracent depuis un PC (Edge, Chrome).`}),c?(0,J.jsx)(`p`,{className:`petit`,role:`status`,children:c}):null,o?(0,J.jsx)(He,{campaign:e,file:o,where:i,onClose:()=>s(null)}):null]})}function He({campaign:e,file:t,where:n,onClose:r}){let i=A(),o=_e(e),[s,c]=(0,q.useState)(`loading`);(0,q.useEffect)(()=>{let e=!0;return(async()=>{let n=await G(o.root,[o.dir,t].filter(Boolean).join(`/`)).catch(()=>null),r=null;if(n&&typeof n!=`string`)try{r=ce(t)===`excel`?de(se(new Uint8Array(await n.arrayBuffer())),/contrainte|module|\|e\*\||fr[ée]quence/i):fe(await n.slice(0,65536).text())}catch{r=null}e&&c(r&&r.columns.length?r:null)})(),()=>{e=!1}},[t,o.root,o.dir]);let l=s&&s!==`loading`?s.columns:null,u=me(e.type,l),d=async c=>{if(s===`loading`)return;let l=he({campaign:e,place:o,file:t,analysis:c,head:s,where:n??void 0,taken:e=>i.exists(e)});await i.writeMany([{path:l.path,content:l.code},...i.read(`carnet.py`)===`"""Carnet : l'outil Python des scripts de la thèse (un seul fichier, sans dépendance).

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
`?[]:[{path:V,content:oe}],...i.exists(`.carnet.json`)?[]:[{path:a,content:`{
  "carnet": 1
}
`}]]),r(),E(`#/python?script=${encodeURIComponent(l.path)}&executer=1`)};return(0,J.jsx)(U,{title:`Tracer ${t.slice(t.lastIndexOf(`/`)+1)}`,onClose:r,children:(0,J.jsxs)(`div`,{className:`tracer-donnees`,children:[s===`loading`?(0,J.jsx)(`p`,{className:`discret petit`,children:`Lecture des colonnes…`}):s?(0,J.jsxs)(`p`,{className:`petit tracer-colonnes`,children:[s.columns.length,` colonne`,s.columns.length>1?`s`:``,s.headerRow>1?` (titres ligne ${s.headerRow})`:``,` :`,` `,s.columns.slice(0,12).map(e=>(0,J.jsx)(`code`,{children:e},e)),s.columns.length>12?` …`:``]}):(0,J.jsx)(`p`,{className:`petit`,children:`Les colonnes n'ont pas pu être lues : le script mettra les noms habituels, à vérifier.`}),(0,J.jsx)(`ul`,{className:`tracer-choix`,children:u.map(e=>{let t=ye.find(t=>t.id===e),n=l?be(e,l):[];return(0,J.jsx)(`li`,{children:(0,J.jsxs)(`button`,{className:`tracer-analyse`,"data-analyse":e,disabled:s===`loading`,onClick:()=>void d(e),children:[(0,J.jsx)(`strong`,{children:t.label}),(0,J.jsx)(`span`,{className:`discret petit`,children:t.hint}),n.length?(0,J.jsxs)(`span`,{className:`petit tracer-manque`,children:[pe(n),` : pas trouvé dans les colonnes, à vérifier dans le script`]}):null]})},e)})}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Un script est écrit dans la campagne, puis lancé dans Python. Ses figures sont rangées dans la campagne avec lui : « Relancer » les refait quand les données changent.`})]})})}function Ue({place:e,onPick:t,max:n=8}){let[r,i]=(0,q.useState)(null),[a,o]=(0,q.useState)(null),[s,c]=(0,q.useState)(null);return(0,q.useEffect)(()=>{if(!B())return;let t=!0;return(async()=>{let r=await S(e.root,e.dir,!1),a=await u(e.root);t&&typeof r!=`string`&&(o(a),i(ge(r.files.filter(e=>!le(e.path)&&ce(e.path)!==`autre`)).slice(0,n)))})(),()=>{t=!1}},[e.root,e.dir,n]),r?.length?(0,J.jsxs)(`div`,{className:`donnees-choix`,children:[(0,J.jsxs)(`span`,{className:`petit discret`,children:[`Dans `,a?ue(a,e):`le dossier de la campagne`,` :`]}),(0,J.jsx)(`div`,{className:`donnees-puces`,children:r.map(n=>(0,J.jsx)(`button`,{type:`button`,className:s===n.path?`bouton petit principal`:`bouton petit`,"aria-pressed":s===n.path,"data-fichier":n.path,onClick:()=>void G(e.root,[e.dir,n.path].filter(Boolean).join(`/`)).then(e=>{e&&typeof e!=`string`&&(c(n.path),t(e,n.path))}),children:n.path},n.path))})]}):null}var We=new Date(1980,0,1),Y=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`,Ge=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,``);function Ke(e){let t=``;for(let n=e+1;n>0;n=Math.floor((n-1)/26))t=String.fromCharCode(65+(n-1)%26)+t;return t}function qe(e){let t=new Set;return e.map(e=>{let n=(e.replace(/[\\/?*[\]:]/g,`-`).trim()||`Feuille`).slice(0,31),r=n;for(let e=2;t.has(r.toLowerCase());e++)r=`${n.slice(0,31-String(e).length-1)} ${e}`;return t.add(r.toLowerCase()),r})}function Je(e){let t=[];for(let n of e.lignes)n.forEach((e,n)=>{let r=e===null?0:typeof e==`number`?String(e).length:Math.min(60,e.length);t[n]=Math.max(t[n]??6,r+2)});return`${Y}<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${t.length?`<cols>${t.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${Math.min(62,e)}" customWidth="1"/>`).join(``)}</cols>`:``}<sheetData>${e.lignes.map((e,t)=>{let n=t+1,r=t===0?` s="1"`:``;return`<row r="${n}">${e.map((e,t)=>{let i=`${Ke(t)}${n}`;return e===null||typeof e==`number`&&!Number.isFinite(e)||e===``?``:typeof e==`number`?`<c r="${i}"${r}><v>${e}</v></c>`:`<c r="${i}" t="inlineStr"${r}><is><t xml:space="preserve">${Ge(e)}</t></is></c>`}).join(``)}</row>`}).join(``)}</sheetData></worksheet>`}function Ye(e){if(!e.length)throw Error(`Classeur sans feuille.`);let t=qe(e.map(e=>e.nom)),n={"[Content_Types].xml":p(`${Y}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${e.map((e,t)=>`<Override PartName="/xl/worksheets/sheet${t+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join(``)}</Types>`),"_rels/.rels":p(`${Y}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`),"xl/workbook.xml":p(`${Y}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${t.map((e,t)=>`<sheet name="${Ge(e)}" sheetId="${t+1}" r:id="rId${t+1}"/>`).join(``)}</sheets></workbook>`),"xl/_rels/workbook.xml.rels":p(`${Y}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${e.map((e,t)=>`<Relationship Id="rId${t+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${t+1}.xml"/>`).join(``)}<Relationship Id="rId${e.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`),"xl/styles.xml":p(`${Y}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`)};return e.forEach((e,t)=>n[`xl/worksheets/sheet${t+1}.xml`]=p(Je(e))),d(n,{level:6,mtime:We})}var Xe={valide:`valide`,ecarte:`écartée`,"":`à juger`};function Ze(e,t,n){let r=new Map(e.map(e=>[e.id,e])),i=t.filter(e=>r.has(e.formulation)),a=[[`Formulation`,`Éprouvettes`,...K.flatMap(([,e,t])=>[`${e} (${t}) — moyenne`,`écart-type`,`n`])]];for(let t of e){let e=xe(i,t.id);a.push([t.nom,i.filter(e=>e.formulation===t.id).length,...K.flatMap(([t])=>[e[t].moyenne,e[t].ecartType,e[t].n])])}let o=[[`Formulation`,`Éprouvette`,`Date d'essai`,`Validité`,`Première pesée (date)`,...n.map(e=>`${e} — première pesée`),`Pesée J-1 (date)`,...n.map(e=>`${e} — J-1`),...n.map(e=>`${e} — retenue`),...n.map(e=>`${e} — variation (%)`),...K.map(([,e,t])=>`${e} (${t})`),`Rupture observée`,`Température initiale (°C)`,`Durée (h)`,`Lignes mesurées`,`Fichier`,`Notes`]];for(let e of i){let t=e.resultats;o.push([r.get(e.formulation).nom,e.nom,e.date,Xe[e.validite]??e.validite,e.pesees.initiale.date,...n.map(t=>e.pesees.initiale.masses[t]??null),e.pesees.veille.date,...n.map(t=>e.pesees.veille.masses[t]??null),...n.map(t=>Te(e,t)),...n.map(t=>{let n=Le(e,t);return n===null?null:Number(n.toFixed(3))}),...K.map(([e])=>t?.[e]??null),t?t.rompu?`oui`:`non`:null,t?.tempInitiale??null,t?.duree??null,e.lignes||null,e.fichier,e.notes])}let s=e.map(e=>{let t=i.filter(t=>t.formulation===e.id),n=t.flatMap(e=>[`${e.nom} — temps (h)`,`${e.nom} — T (°C)`,`${e.nom} — σ (MPa)`]),r=Math.max(0,...t.map(e=>e.courbe.t.length)),a=[n.length?n:[`Aucune éprouvette`]];for(let e=0;e<r;e++)a.push(t.flatMap(t=>e<t.courbe.t.length?[t.courbe.t[e],t.courbe.T[e],t.courbe.s[e]]:[null,null,null]));return{nom:e.nom,lignes:a}});return Ye([{nom:`Synthèse`,lignes:a},{nom:`Éprouvettes`,lignes:o},...s])}var X=720,Z=400,Q={g:64,d:16,h:14,b:48};function Qe(e,t,n=6){if(!Number.isFinite(e)||!Number.isFinite(t))return[];e===t&&(--e,t+=1);let r=(t-e)/n,i=10**Math.floor(Math.log10(r)),a=[1,2,2.5,5,10].map(e=>e*i).find(e=>e>=r)??10*i,o=[];for(let n=Math.ceil(e/a)*a;n<=t+a*1e-9;n+=a)o.push(Number(n.toFixed(10)));return o}var $e=e=>e.toLocaleString(`fr-FR`,{maximumFractionDigits:3}),et=(0,q.forwardRef)(function({series:e,x:t,y:n,titre:r,vide:i},a){let o=e.flatMap(e=>e.points);if(!o.length)return(0,J.jsx)(`p`,{className:`discret petit`,children:i??`Rien à tracer.`});let[s,c,l,u]=[1/0,-1/0,1/0,-1/0];for(let[e,t]of o)s=Math.min(s,e),c=Math.max(c,e),l=Math.min(l,t),u=Math.max(u,t);let d=e.every(e=>e.nuage);if(d){let e=(c-s||Math.abs(s)||1)*.08,t=(u-l||Math.abs(l)||1)*.1;[s,c,l,u]=[s-e,c+e,l-t,u+t]}let f=Qe(s,c),p=Qe(d?l:Math.min(0,l),u),[m,h]=d?[s,c]:[Math.min(s,f[0]??s),Math.max(c,f.at(-1)??c)],[g,_]=d?[l,u]:[Math.min(l,0,p[0]??l),Math.max(u,p.at(-1)??u)],v=e=>Q.g+(e-m)/(h-m||1)*(X-Q.g-Q.d),y=e=>Z-Q.b-(e-g)/(_-g||1)*(Z-Q.h-Q.b),b=[...new Map(e.map(e=>[e.legende,e.couleur])).entries()];return(0,J.jsxs)(`figure`,{className:`graphe`,children:[(0,J.jsxs)(`svg`,{ref:a,viewBox:`0 0 ${X} ${Z}`,role:`img`,"aria-label":r,xmlns:`http://www.w3.org/2000/svg`,fontFamily:`system-ui, sans-serif`,fontSize:`12`,children:[(0,J.jsx)(`title`,{children:r}),f.map(e=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`line`,{x1:v(e),x2:v(e),y1:Q.h,y2:Z-Q.b,stroke:`currentColor`,strokeOpacity:`0.12`}),(0,J.jsx)(`text`,{x:v(e),y:Z-Q.b+16,textAnchor:`middle`,fill:`currentColor`,children:$e(e)})]},`x${e}`)),p.map(e=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`line`,{x1:Q.g,x2:X-Q.d,y1:y(e),y2:y(e),stroke:`currentColor`,strokeOpacity:e===0?.4:.12}),(0,J.jsx)(`text`,{x:Q.g-6,y:y(e)+4,textAnchor:`end`,fill:`currentColor`,children:$e(e)})]},`y${e}`)),(0,J.jsx)(`rect`,{x:Q.g,y:Q.h,width:X-Q.g-Q.d,height:Z-Q.h-Q.b,fill:`none`,stroke:`currentColor`,strokeOpacity:`0.5`}),(0,J.jsx)(`text`,{x:(Q.g+X-Q.d)/2,y:392,textAnchor:`middle`,fill:`currentColor`,fontSize:`13`,children:t}),(0,J.jsx)(`text`,{transform:`translate(16 ${(Q.h+Z-Q.b)/2}) rotate(-90)`,textAnchor:`middle`,fill:`currentColor`,fontSize:`13`,children:n}),e.map(e=>e.nuage?(0,J.jsx)(`g`,{fill:e.couleur,opacity:e.attenue?.35:1,children:e.points.map(([t,n],r)=>(0,J.jsxs)(`g`,{children:[(0,J.jsx)(`circle`,{cx:v(t),cy:y(n),r:`5`}),e.etiquette?(0,J.jsx)(`text`,{x:v(t)+7,y:y(n)-6,fontSize:`10`,fill:`currentColor`,children:e.etiquette}):null]},r))},e.id):(0,J.jsx)(`polyline`,{fill:`none`,stroke:e.couleur,strokeWidth:`1.8`,strokeOpacity:e.attenue?.3:.9,strokeDasharray:e.attenue?`4 3`:void 0,points:e.points.map(([e,t])=>`${v(e).toFixed(1)},${y(t).toFixed(1)}`).join(` `),children:(0,J.jsx)(`title`,{children:e.etiquette??e.legende})},e.id))]}),(0,J.jsx)(`figcaption`,{className:`graphe-legende`,children:b.map(([e,t])=>(0,J.jsxs)(`span`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:t},"aria-hidden":!0}),` `,e]},e))})]})});function tt(e,t,n){let r=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!r||n<=1)return e;let i=-.35+.7*t/(n-1);return`#${[r[1],r[2],r[3]].map(e=>parseInt(e,16)).map(e=>Math.round(i<0?e*(1+i):e+(255-e)*i)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}var nt=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[\u2013\u2014]/g,`-`).replace(/[^A-Za-z0-9 ._%()+-]+/g,`-`).replace(/-{2,}/g,`-`).replace(/\s+/g,` `).trim(),$=(e,t=1)=>e==null?`—`:e.toLocaleString(`fr-FR`,{minimumFractionDigits:t,maximumFractionDigits:t}),rt=e=>{let t=Number(e.trim().replace(/\s/g,``).replace(`,`,`.`));return e.trim()===``||!Number.isFinite(t)?null:t};function it({slug:e,fs:t,masses:n,essai:r,formulation:a,noms:o,place:s,onClose:c}){let l=A(),[u,d]=(0,q.useState)(r?.formulation??a),[f,p]=(0,q.useState)(r?.nom??H(o(a))),[h,_]=(0,q.useState)(r?.date??g(new Date)),v=e=>Object.fromEntries(n.map(t=>[t,e?.masses[t]===null||e?.masses[t]===void 0?``:String(e.masses[t]).replace(`.`,`,`)])),[y,b]=(0,q.useState)(()=>({date:r?.pesees.initiale.date??``,m:v(r?.pesees.initiale)})),[x,S]=(0,q.useState)(()=>({date:r?.pesees.veille.date??Re(r?.date??g(new Date)),m:v(r?.pesees.veille)})),[C,w]=(0,q.useState)(()=>!r||r.pesees.veille.date===Re(r.date)||!r.pesees.veille.date),[T,E]=(0,q.useState)(r?.validite??``),[D,O]=(0,q.useState)(r?.notes??``),[k,j]=(0,q.useState)(``),[M,N]=(0,q.useState)(null),[P,I]=(0,q.useState)(null),L=r?r.nom:F(f),R=!r&&o(u).includes(L),z=(0,q.useMemo)(()=>M?Ee(M.mesures):null,[M]),B=(e,t)=>{try{N({mesures:we(e),fichier:t}),I(null)}catch(e){N(null),I(e instanceof Error?e.message:String(e))}},ee=async(e,t=e.name)=>{if(/\.xlsx$/i.test(e.name))try{let n=se(new Uint8Array(await e.arrayBuffer())),r=n.find(e=>e.rows.some(e=>e.some(e=>typeof e==`string`&&/contrainte/i.test(e))))??n[0];if(!r)throw Error(`Classeur vide.`);B(r.rows,t)}catch(e){I(e instanceof Error?e.message:String(e))}else B(await e.text(),t)},V=async()=>{if(!L||R)return;let t=z??r?.resultats??null,i=M&&z?Me(M.mesures,z):r?.courbe??{t:[],T:[],s:[]},a=Oe({date:h,pesees:{initiale:{date:y.date,masses:Object.fromEntries(n.map(e=>[e,rt(y.m[e]??``)]))},veille:{date:x.date,masses:Object.fromEntries(n.map(e=>[e,rt(x.m[e]??``)]))}},validite:T,notes:D,fichier:M?.fichier??r?.fichier??``,lignes:M?.mesures.t.length??r?.lignes??0,resultats:t,courbe:i});r&&r.formulation!==u?(await l.writeMany([{path:Se(e,u,L),content:a}]),await l.remove(Se(e,r.formulation,r.nom))):await l.write(Se(e,u,L),a),c()};return(0,J.jsx)(U,{title:r?`Éprouvette ${r.nom}`:`Nouvelle éprouvette TSRST`,onClose:c,footer:(0,J.jsxs)(J.Fragment,{children:[r?(0,J.jsx)(m,{target:{kind:`eprouvette`,key:Se(e,r.formulation,r.nom)},label:`Supprimer…`,after:c}):null,(0,J.jsx)(`button`,{className:`bouton principal`,onClick:()=>void V(),disabled:!L||R||!r&&!M,children:`Enregistrer`})]}),children:(0,J.jsxs)(`div`,{className:`formulaire`,children:[(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Formulation`,(0,J.jsx)(`select`,{value:u,onChange:e=>d(e.target.value),children:t.map(e=>(0,J.jsx)(`option`,{value:e.id,children:e.nom},e.id))})]}),r?null:(0,J.jsxs)(`label`,{children:[`Éprouvette`,(0,J.jsx)(`input`,{value:f,onChange:e=>p(e.target.value)}),R?(0,J.jsx)(`span`,{className:`erreur petit`,children:`Elle existe déjà dans cette formulation.`}):null]}),(0,J.jsxs)(`label`,{children:[`Date d'essai`,(0,J.jsx)(`input`,{type:`date`,value:h,onChange:e=>{_(e.target.value),C&&S({...x,date:Re(e.target.value)})}})]})]}),(0,J.jsxs)(`fieldset`,{className:`tsrst-pesee`,children:[(0,J.jsx)(`legend`,{children:`Première pesée`}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Pesée le`,(0,J.jsx)(`input`,{type:`date`,value:y.date,onChange:e=>b({...y,date:e.target.value})})]}),n.map(e=>(0,J.jsxs)(`label`,{children:[e,(0,J.jsx)(`input`,{inputMode:`decimal`,value:y.m[e]??``,onChange:t=>b({...y,m:{...y.m,[e]:t.target.value}})})]},e))]})]}),(0,J.jsxs)(`fieldset`,{className:`tsrst-pesee`,children:[(0,J.jsx)(`legend`,{children:`Pesée à J-1 de l'essai (masse prise en compte)`}),(0,J.jsxs)(`div`,{className:`ligne`,children:[(0,J.jsxs)(`label`,{children:[`Pesée le`,(0,J.jsx)(`input`,{type:`date`,value:x.date,onChange:e=>{S({...x,date:e.target.value}),w(!1)}})]}),n.map(e=>(0,J.jsxs)(`label`,{children:[e,(0,J.jsx)(`input`,{inputMode:`decimal`,value:x.m[e]??``,onChange:t=>S({...x,m:{...x.m,[e]:t.target.value}})})]},e))]}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Graphes et synthèse utilisent cette pesée ; à défaut, la première.`})]}),(0,J.jsxs)(`label`,{children:[`Mesures de la machine `,r?`(pour les remplacer)`:``,(0,J.jsx)(`textarea`,{rows:3,value:k,onPaste:e=>{let t=e.clipboardData.getData(`text/plain`);t.includes(`
`)&&(e.preventDefault(),j(`Tableau collé : ${t.split(`
`).filter(e=>e.trim()).length.toLocaleString(`fr-FR`)} lignes.`),B(t,`collé depuis Excel`))},onChange:e=>j(e.target.value),placeholder:`Dans Excel : sélectionne le tableau avec sa ligne d'en-tête (Temps (h) … Contrainte (MPa)), Ctrl+C, puis clique ici et Ctrl+V.`})]}),s?(0,J.jsx)(Ue,{place:s,onPick:(e,t)=>void ee(e,t)}):null,(0,J.jsxs)(`label`,{children:[`…ou un fichier (.txt, .csv, .xlsx)`,(0,J.jsx)(`input`,{type:`file`,accept:`.txt,.csv,.tsv,.xlsx`,onChange:e=>e.target.files?.[0]&&void ee(e.target.files[0])})]}),P?(0,J.jsx)(`p`,{className:`erreur petit`,children:P}):null,M&&z?(0,J.jsxs)(`p`,{className:`tsrst-apercu petit`,children:[M.mesures.t.length.toLocaleString(`fr-FR`),` lignes lues (`,M.mesures.colonnes.temperature,` ; `,M.mesures.colonnes.contrainte,M.mesures.signe<0?`, traction retournée en positif`:``,`) → rupture `,(0,J.jsxs)(`strong`,{children:[$(z.tempRupture),` °C`]}),` sous `,(0,J.jsxs)(`strong`,{children:[$(z.sigmaRupture,2),` MPa`]}),z.rompu?``:` (pas de chute de contrainte : essai arrêté avant la rupture ?)`,`, transition `,$(z.tempTransition),` °C, refroidissement `,$(z.vitesse),` °C/h.`]}):null,(0,J.jsxs)(`div`,{className:`champ`,children:[`Validité`,(0,J.jsx)(`div`,{className:`segments`,role:`radiogroup`,"aria-label":`Validité`,children:i.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":T===e,className:T===e?`actif`:``,onClick:()=>E(e),children:t},e))})]}),(0,J.jsxs)(`label`,{children:[`Notes`,(0,J.jsx)(`textarea`,{rows:2,value:D,onChange:e=>O(e.target.value),placeholder:`Collage, incident, enceinte…`})]})]})})}var at=[[`sigmaT`,`σ(T)`],[`sigmat`,`σ(t)`],[`Tt`,`T(t)`],[`masses`,`Selon les masses`]];function ot({slug:e,titre:n,place:r}){let i=A(),a=Ie(i,e),o=je(i,e),s=Ne(i,e),[c,u]=(0,q.useState)(new Set),[d,f]=(0,q.useState)(`sigmaT`),[p,m]=(0,q.useState)(`tempRupture`),[h,g]=(0,q.useState)(s[0]),[_,v]=(0,q.useState)(``),[y,x]=(0,q.useState)(``),[S,C]=(0,q.useState)(null),w=(0,q.useRef)(null),T=new Map(a.map(e=>[e.id,e])),E=o.filter(e=>T.has(e.formulation)&&!c.has(e.formulation)),D=s.includes(h)?h:s[0],[O,k,j]=K.find(([e])=>e===p),M=async()=>{let t=_.trim();if(!t)return;let n=Ce(t,a.map(e=>e.id));await i.write(ke(e,n),Pe({nom:t,couleur:Fe[a.length%Fe.length],notes:``})),v(``)},N=d===`masses`?E.flatMap(e=>{let t=Te(e,D),n=e.resultats?.[O],r=T.get(e.formulation);return t==null||n==null?[]:[{id:`${e.formulation}/${e.nom}`,legende:r.nom,couleur:r.couleur,points:[[t,n]],nuage:!0,attenue:e.validite===`ecarte`,etiquette:e.nom}]}):E.map(e=>{let t=T.get(e.formulation),n=o.filter(t=>t.formulation===e.formulation),r=tt(t.couleur,n.indexOf(e),n.length),i=e.courbe,a=i.t.map((e,t)=>d===`sigmaT`?[i.T[t],i.s[t]]:d===`sigmat`?[e,i.s[t]]:[e,i.T[t]]);return{id:`${e.formulation}/${e.nom}`,legende:`${t.nom} — ${e.nom}`,couleur:r,points:a,attenue:e.validite===`ecarte`,etiquette:`${t.nom} — ${e.nom}`}}),P={sigmaT:[`Température (°C)`,`Contrainte (MPa)`],sigmat:[`Temps (h)`,`Contrainte (MPa)`],Tt:[`Temps (h)`,`Température (°C)`],masses:[D,`${k} (${j})`]},F=`${n} — ${d===`masses`?`${k} selon ${D}`:at.find(([e])=>e===d)[1]}`,I=e=>{let t=e?[e]:a,r=nt(`${/tsrst/i.test(n)?``:`TSRST - `}${n}${e?` - ${e.nom}`:``}`);l(`${r}.xlsx`,`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,Ze(t,o,s))};return(0,J.jsxs)(`section`,{className:`carte tsrst`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsx)(`h2`,{children:`Résultats TSRST`}),a.length?(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>C({formulation:a[0].id}),children:`+ Éprouvette`}):null]}),(0,J.jsxs)(`div`,{className:`tsrst-formulations`,children:[a.map(t=>{let n=o.filter(e=>e.formulation===t.id).length;return(0,J.jsxs)(`span`,{className:`tsrst-formulation${c.has(t.id)?` cachee`:``}`,style:{"--c":t.couleur},children:[(0,J.jsx)(`input`,{type:`color`,value:t.couleur,"aria-label":`Couleur de ${t.nom}`,onChange:n=>void i.write(ke(e,t.id),Pe({...t,couleur:n.target.value}))}),(0,J.jsx)(`button`,{className:`lien-texte`,title:c.has(t.id)?`Afficher sur les graphes`:`Masquer des graphes`,onClick:()=>{let e=new Set(c);e.has(t.id)?e.delete(t.id):e.add(t.id),u(e)},children:t.nom}),(0,J.jsx)(`span`,{className:`discret petit`,children:n}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>C({formulation:t.id}),"aria-label":`Ajouter une éprouvette à ${t.nom}`,title:`Ajouter une éprouvette`,children:`+`}),n?(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>I(t),"aria-label":`Excel de ${t.nom}`,title:`Télécharger cette formulation en Excel`,children:`Excel`}):null]},t.id)}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:e=>{e.preventDefault(),M()},children:[(0,J.jsx)(`input`,{value:_,onChange:e=>v(e.target.value),placeholder:`Nouvelle formulation (BBSG 0/10 + 20 % AE…)`,"aria-label":`Nom de la formulation`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!_.trim(),children:`Ajouter`})]})]}),a.length===0?(0,J.jsx)(`p`,{className:`discret petit`,children:`Crée une formulation par mélange testé, puis ajoute ses éprouvettes : date, masses et le tableau de la machine (collé depuis Excel). Les résultats et les courbes se calculent tout seuls.`}):null,o.length?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{className:`segments tsrst-vues`,role:`tablist`,"aria-label":`Graphe`,children:at.map(([e,t])=>(0,J.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":d===e,className:d===e?`actif`:``,onClick:()=>f(e),children:t},e))}),d===`masses`?(0,J.jsxs)(`div`,{className:`ligne tsrst-choix`,children:[(0,J.jsxs)(`label`,{className:`champ`,children:[`Résultat`,(0,J.jsx)(`select`,{value:p,onChange:e=>m(e.target.value),children:K.map(([e,t])=>(0,J.jsx)(`option`,{value:e,children:t},e))})]}),(0,J.jsxs)(`label`,{className:`champ`,children:[`En fonction de`,(0,J.jsx)(`select`,{value:D,onChange:e=>g(e.target.value),children:s.map(e=>(0,J.jsx)(`option`,{children:e},e))})]})]}):null,(0,J.jsx)(et,{ref:w,series:N,x:P[d][0],y:P[d][1],titre:F,vide:d===`masses`?`Renseigne « ${D} » sur les éprouvettes pour tracer ce graphe.`:void 0}),(0,J.jsxs)(`div`,{className:`actions`,children:[(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>{if(!w.current)return;let e=new XMLSerializer().serializeToString(w.current).replace(`<svg `,`<svg color="#222" `);t(`${nt(F)}.svg`,`image/svg+xml`,e)},disabled:!N.length,children:`Télécharger le graphe (SVG)`}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>I(),title:`Synthèse, éprouvettes (pesées, résultats) et une feuille de courbes par formulation`,children:`Télécharger la campagne en Excel`})]}),(0,J.jsx)(`h3`,{children:`Synthèse par formulation`}),(0,J.jsx)(`div`,{className:`defile-x`,tabIndex:0,role:`region`,"aria-label":`Synthèse par formulation`,children:(0,J.jsxs)(`table`,{className:`tableau`,children:[(0,J.jsx)(`thead`,{children:(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{children:`Formulation`}),K.map(([e,t,n])=>(0,J.jsxs)(`th`,{children:[t,` (`,n,`)`]},e))]})}),(0,J.jsx)(`tbody`,{children:a.map(e=>{let t=xe(o,e.id);return(0,J.jsxs)(`tr`,{children:[(0,J.jsxs)(`td`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e.couleur},"aria-hidden":!0}),` `,e.nom]}),K.map(([e])=>(0,J.jsxs)(`td`,{className:`nombre`,children:[t[e].moyenne===null?`—`:`${$(t[e].moyenne,e===`sigmaRupture`||e===`pente`?2:1)}${t[e].ecartType===null?``:` ± ${$(t[e].ecartType,e===`sigmaRupture`||e===`pente`?2:1)}`}`,(0,J.jsxs)(`span`,{className:`discret petit`,children:[` (`,t[e].n,`)`]})]},e))]},e.id)})})]})}),(0,J.jsx)(`p`,{className:`discret petit`,children:`Moyenne ± écart-type (nombre d'éprouvettes), sans les éprouvettes écartées.`}),(0,J.jsx)(`h3`,{children:`Éprouvettes`}),(0,J.jsx)(`div`,{className:`defile-x`,tabIndex:0,role:`region`,"aria-label":`Éprouvettes`,children:(0,J.jsxs)(`table`,{className:`tableau`,children:[(0,J.jsx)(`thead`,{children:(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`th`,{children:`Éprouvette`}),(0,J.jsx)(`th`,{children:`Date`}),s.map(e=>(0,J.jsxs)(`th`,{title:`Pesée J-1 (à défaut la première) ; entre parenthèses, la variation depuis la première pesée`,children:[e,` J-1`]},e)),(0,J.jsx)(`th`,{children:`T rupture (°C)`}),(0,J.jsx)(`th`,{children:`σ rupture (MPa)`}),(0,J.jsx)(`th`,{children:`T transition (°C)`}),(0,J.jsx)(`th`,{children:`dσ/dT (MPa/°C)`}),(0,J.jsx)(`th`,{children:`Refroid. (°C/h)`}),(0,J.jsx)(`th`,{})]})}),(0,J.jsx)(`tbody`,{children:[...a.map(e=>({f:e,rows:o.filter(t=>t.formulation===e.id)})),{f:void 0,rows:o.filter(e=>!T.has(e.formulation))}].filter(e=>e.rows.length).map(({f:e,rows:t})=>[(0,J.jsx)(`tr`,{className:`groupe-ligne`,children:(0,J.jsxs)(`th`,{colSpan:8+s.length,scope:`colgroup`,children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e?.couleur??`#777`},"aria-hidden":!0}),` `,e?.nom??`Sans formulation`,` `,(0,J.jsxs)(`span`,{className:`discret petit`,children:[`· `,t.length,` éprouvette`,t.length>1?`s`:``]})]})},`g:${e?.id??`?`}`),...t.map(n=>{let r=n.resultats;return(0,J.jsxs)(`tr`,{className:n.validite===`ecarte`?`attenue`:void 0,children:[(0,J.jsxs)(`td`,{children:[(0,J.jsx)(`span`,{className:`graphe-pastille`,style:{background:e?tt(e.couleur,t.indexOf(n),t.length):`#777`},"aria-hidden":!0}),` `,(0,J.jsx)(`button`,{className:`lien-texte nom-eprouvette`,onClick:()=>C({essai:n,formulation:n.formulation}),title:`${e?.nom??n.formulation} — ${n.nom}`,children:n.nom}),n.validite===`ecarte`?(0,J.jsx)(`span`,{className:`discret petit`,children:` écartée`}):null,r&&!r.rompu?(0,J.jsx)(`span`,{className:`discret petit`,children:` pas de rupture`}):null]}),(0,J.jsx)(`td`,{className:`sans-retour`,children:n.date?b(n.date):`—`}),s.map(e=>{let t=Le(n,e);return(0,J.jsxs)(`td`,{className:`nombre`,title:`Première pesée : ${$(n.pesees.initiale.masses[e],1)}${n.pesees.initiale.date?` (${b(n.pesees.initiale.date)})`:``} · J-1 : ${$(n.pesees.veille.masses[e],1)}${n.pesees.veille.date?` (${b(n.pesees.veille.date)})`:``}`,children:[$(Te(n,e),1),t===null?null:(0,J.jsxs)(`span`,{className:`discret petit`,children:[` `,`(`,t>0?`+`:``,$(t,2),` %)`]})]},e)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.tempRupture)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.sigmaRupture,2)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.tempTransition)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.pente,3)}),(0,J.jsx)(`td`,{className:`nombre`,children:$(r?.vitesse)}),(0,J.jsx)(`td`,{children:(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>C({essai:n,formulation:n.formulation}),"aria-label":`Modifier ${e?.nom??n.formulation} — ${n.nom}`,children:`Modifier`})})]},`${n.formulation}/${n.nom}`)})])})]})})]}):null,(0,J.jsxs)(`details`,{className:`guide`,children:[(0,J.jsxs)(`summary`,{children:[`Masses relevées sur chaque éprouvette (`,s.join(`, `),`)`]}),(0,J.jsx)(`ul`,{className:`liste`,children:s.map(t=>(0,J.jsxs)(`li`,{className:`liste-ligne horizontale`,children:[(0,J.jsx)(`span`,{className:`espace`,children:t}),s.length>1?(0,J.jsx)(`button`,{className:`bouton petit discret`,onClick:()=>void i.write(De(e),Ae(s.filter(e=>e!==t))),children:`Retirer`}):null]},t))}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:t=>{t.preventDefault();let n=y.trim();n&&!s.includes(n)&&i.write(De(e),Ae([...s,n])),x(``)},children:[(0,J.jsx)(`input`,{value:y,onChange:e=>x(e.target.value),placeholder:`Masse sèche (g), masse immergée (g)…`,"aria-label":`Nouveau champ de masse`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!y.trim(),children:`Ajouter`})]})]}),S?(0,J.jsx)(it,{slug:e,fs:a,masses:s,essai:S.essai,formulation:S.formulation,noms:e=>o.filter(t=>t.formulation===e).map(e=>e.nom),place:r,onClose:()=>C(null)}):null]})}function st(){let e=A(),t=e.read(V),n=t===oe,r=async()=>{await e.writeMany([{path:V,content:oe},...e.exists(`.carnet.json`)?[]:[{path:a,content:`{
  "carnet": 1
}
`}]])};return(0,J.jsxs)(`div`,{className:`encart carte`,children:[n?(0,J.jsxs)(`p`,{children:[`L'outil Python `,(0,J.jsx)(`code`,{children:`carnet.py`}),` est à jour à la racine du dépôt.`]}):(0,J.jsxs)(`p`,{children:[t?`Une nouvelle version de l'outil Python est disponible.`:`L'outil Python n'est pas encore dans le dépôt.`,` `,(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void r(),children:t?`Mettre à jour carnet.py`:`Installer carnet.py`})]}),(0,J.jsxs)(`details`,{className:`guide`,children:[(0,J.jsx)(`summary`,{children:`Comment ça marche (une fois par PC)`}),(0,J.jsxs)(`ol`,{children:[(0,J.jsxs)(`li`,{children:[`Dans VS Code : `,(0,J.jsx)(`em`,{children:`Cloner le dépôt Git`}),` → le dépôt de données du Carnet (celui des Réglages). Indique son dossier dans Réglages → Scripts Python.`]}),(0,J.jsxs)(`li`,{children:[`Déclarer où sont les données brutes sur ce PC : `,(0,J.jsx)(`code`,{children:`python carnet.py racine essais "E:\\"`}),` (une racine par disque ou clé).`]}),(0,J.jsxs)(`li`,{children:[`« Nouveau script » ici, puis dans VS Code : `,(0,J.jsx)(`em`,{children:`Synchroniser`}),` (le script arrive), le lancer. `,(0,J.jsx)(`code`,{children:`carnet.figure(...)`}),` enregistre la figure, `,(0,J.jsx)(`code`,{children:`carnet.envoyer()`}),` `,`l'envoie : elle apparaît dans la campagne, ici et sur le téléphone.`]}),(0,J.jsxs)(`li`,{children:[`Le script peut aussi tenir le carnet : `,(0,J.jsx)(`code`,{children:`carnet.essai("E3", etat="rupture à −24 °C", validite="valide")`}),` met à jour la fiche de l'essai,`,` `,(0,J.jsx)(`code`,{children:`carnet.note("Dépouillement", "…")`}),` ajoute une note datée au carnet de bord.`]}),(0,J.jsx)(`li`,{children:`Sans VS Code : « Ouvrir dans Python » lance le même script dans le Carnet (numpy, pandas, matplotlib, scipy), les données lues dans les dossiers de ce PC.`})]})]})]})}function ct({f:e,onOpen:t}){let n=A().read(e.path)??``;return(0,J.jsxs)(`button`,{className:`figure`,onClick:()=>t(n),children:[(0,J.jsx)(`img`,{src:ae(n),alt:``,loading:`lazy`}),(0,J.jsx)(`span`,{className:`figure-titre`,children:e.info?.titre||e.name}),e.info?.date?(0,J.jsx)(`span`,{className:`discret petit`,children:b(e.info.date.slice(0,10))}):null]})}function lt({slug:t}){let i=A(),{settings:a}=I(),l=e(i).campaigns.find(e=>e.slug===t),[u,d]=(0,q.useState)(``),[p,S]=(0,q.useState)(``),[j,M]=(0,q.useState)(null),[N,F]=(0,q.useState)(``),[z,B]=(0,q.useState)(null);if(!l)return(0,J.jsx)(f,{kind:`campagne`,id:t,back:`#/campagnes`,backLabel:`Retour aux campagnes`});let V=k(l.type),H=T(i,t),U=R(H,l),re=_(i,t),G=y(i,t),ae=c(i,t),oe=async()=>{if(!p.trim())return;let e=u.trim()||`Note`;await i.write(te(t,g(new Date),e,e=>i.exists(e)),L(e,p)),d(``),S(``)},se=async()=>{let e=N.trim();if(!e)return;let n=ne(t,e);i.exists(n)||await i.write(n,w(l,e)),F(``)};return(0,J.jsxs)(`div`,{className:l.type===`tsrst`?`page large`:`page`,children:[(0,J.jsxs)(`a`,{href:`#/campagnes`,className:`retour`,children:[(0,J.jsx)(O,{name:`gauche`,size:16}),` Essais`]}),(0,J.jsxs)(`header`,{className:`page-tete tete-empilee`,children:[(0,J.jsxs)(`div`,{className:`page-titre`,style:{"--couleur":V.color},children:[(0,J.jsxs)(`h1`,{children:[(0,J.jsx)(`span`,{className:`pastille grande`,"aria-hidden":!0}),` `,l.titre]}),(0,J.jsx)(`p`,{className:`discret`,children:[V.label,l.materiau,U?`${b(U.debut)} → ${b(U.fin)}`:``,l.donnees?`données : ${l.donnees}`:``].filter(Boolean).join(` · `)})]}),(0,J.jsx)(`span`,{className:`espace`}),(0,J.jsxs)(`label`,{className:`statut-campagne`,children:[(0,J.jsx)(`span`,{className:`discret petit`,children:`Statut`}),(0,J.jsx)(`select`,{value:l.statut,onChange:e=>void i.write(x(t),P(i.read(x(t)),{statut:e.target.value})),children:h.map(e=>(0,J.jsx)(`option`,{children:e},e))})]})]}),(0,J.jsx)(ie,{cible:t}),(0,J.jsx)(s,{keys:[t]}),l.type===`tsrst`?(0,J.jsx)(ot,{slug:t,titre:l.titre,place:_e(l)}):null,(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Carnet de bord`}),(0,J.jsxs)(`form`,{className:`formulaire`,onSubmit:e=>{e.preventDefault(),oe()},children:[(0,J.jsx)(`input`,{value:u,onChange:e=>d(e.target.value),placeholder:`Titre (incident essai 3, enceinte…)`,"aria-label":`Titre de la note`}),(0,J.jsx)(`textarea`,{rows:3,value:p,onChange:e=>S(e.target.value),placeholder:`Ce qui s'est passé, ce qui a été réglé… (tapé ou dicté)`,"aria-label":`Note`}),(0,J.jsx)(o,{text:p}),(0,J.jsx)(`div`,{className:`actions`,children:(0,J.jsx)(`button`,{className:`bouton principal`,type:`submit`,disabled:!p.trim(),children:`Ajouter au carnet`})})]}),(0,J.jsx)(`ul`,{className:`paragraphes`,children:re.map(e=>(0,J.jsxs)(`li`,{className:`note-campagne`,children:[(0,J.jsxs)(`span`,{className:`genre`,children:[b(e.date),` · `,e.titre]}),(0,J.jsx)(r,{text:e.text}),(0,J.jsx)(`div`,{className:`actions`,children:(0,J.jsx)(m,{target:{kind:`note-essai`,key:e.path}})})]},e.path))})]}),(0,J.jsx)(Ve,{campaign:l}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Figures`}),G.length===0?(0,J.jsxs)(`p`,{className:`discret`,children:[`Les figures produites par tes scripts (`,(0,J.jsx)(`code`,{children:`carnet.figure`}),`) apparaissent ici, avec le script qui les a faites.`]}):null,(0,J.jsx)(`div`,{className:`figures campagne-figures`,children:G.map(e=>(0,J.jsx)(ct,{f:e,onOpen:()=>M(G.indexOf(e))},e.path))})]}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsx)(`h2`,{children:`Scripts`}),(0,J.jsx)(`ul`,{className:`liste`,children:ae.map(e=>{let t=ee(a.repoFolder,e),n=ve(G,e);return(0,J.jsxs)(`li`,{className:`liste-ligne horizontale script-campagne`,"data-script":e,children:[(0,J.jsxs)(`span`,{className:`espace script-campagne-nom`,children:[(0,J.jsx)(`code`,{children:e.slice(e.lastIndexOf(`/`)+1)}),n.length?(0,J.jsxs)(`span`,{className:`discret petit`,children:[n.length,` figure`,n.length>1?`s`:``,n[0].info?.date?`, la dernière le ${v(n[0].info.date)}`:``]}):null]}),n.length?(0,J.jsxs)(`a`,{className:`bouton petit`,href:`#/python?script=${encodeURIComponent(e)}&executer=1`,title:`Relance le script : ses figures sont refaites avec les données d'aujourd'hui (les anciennes restent dans leurs versions).`,children:[(0,J.jsx)(O,{name:`synchro`,size:16}),` Relancer`]}):null,(0,J.jsx)(`a`,{className:`bouton petit`,href:`#/python?script=${encodeURIComponent(e)}`,children:`Ouvrir dans Python`}),t?(0,J.jsx)(`a`,{className:`bouton petit`,href:t,children:`Ouvrir dans VS Code`}):null]},e)})}),(0,J.jsxs)(`form`,{className:`ajout`,onSubmit:e=>{e.preventDefault(),se()},children:[(0,J.jsx)(`input`,{value:N,onChange:e=>F(e.target.value),placeholder:`Nom d'un nouveau script (courbes σ(T)…)`,"aria-label":`Nom du script`}),(0,J.jsx)(`button`,{className:`bouton`,type:`submit`,disabled:!N.trim(),children:`Nouveau script`})]}),(0,J.jsx)(st,{})]}),(0,J.jsxs)(`section`,{className:`carte`,children:[(0,J.jsxs)(`div`,{className:`carte-tete`,children:[(0,J.jsxs)(`h2`,{children:[`Essais (`,H.length,`)`]}),(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>B(`new`),children:`+ Essai`})]}),H.length?(0,J.jsx)(`ul`,{className:`essais`,children:H.map(e=>(0,J.jsxs)(`li`,{children:[(0,J.jsx)(`button`,{className:`lien-texte`,onClick:()=>B(e),children:(0,J.jsx)(`strong`,{children:e.nom})}),(0,J.jsx)(`span`,{className:`discret petit`,children:[e.eprouvette,e.debut?`${b(e.debut.slice(0,10))} ${e.debut.slice(11,16)}`.trim():``,e.etat,e.validite===`ecarte`?`écarté${e.motif?` (${e.motif})`:``}`:e.validite===`valide`?`valide`:``].filter(Boolean).join(` · `)}),e.debut?e.fin?null:(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void i.write(W(t,e.nom),C(i.read(W(t,e.nom)),{fin:D(new Date)})),children:`Terminé`}):(0,J.jsx)(`button`,{className:`bouton petit`,onClick:()=>void i.write(W(t,e.nom),C(i.read(W(t,e.nom)),{debut:D(new Date)})),children:`Démarré`})]},e.nom))}):(0,J.jsx)(`p`,{className:`discret petit`,children:`Les essais arrivent avec les journaux de la machine (ancienne appli), ou s'ajoutent ici, au labo, depuis le téléphone.`})]}),(0,J.jsx)(m,{bottom:!0,target:{kind:`campagne`,key:t},label:`Supprimer la campagne…`,after:()=>E(`#/campagnes`),reopen:`#/campagnes/${t}`}),j===null?null:(0,J.jsx)(n,{figures:G,start:j,onClose:()=>M(null),deletable:!0}),z?(0,J.jsx)(ze,{slug:t,trial:z===`new`?void 0:z,names:H.map(e=>e.nom),onClose:()=>B(null)}):null]})}export{lt as CampaignPage};