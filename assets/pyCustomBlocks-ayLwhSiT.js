import{Bf as e,qp as t}from"./index-CtZ0t_6W.js";import{C as n,M as r,P as i,a,w as o}from"./pyRecipe-BbTcKxXS.js";var s=`campagnes/serie-a/scripts/courbe_maitresse.py`,c=`"""Courbe maîtresse de |E*| — campagne « Série A » (démonstration)."""

# --- Carnet : trouve l'outil à la racine du dépôt (ne pas modifier) ---
import sys, pathlib
sys.path.insert(0, str(next(p for p in pathlib.Path(__file__).resolve().parents if (p / ".carnet.json").exists())))
import carnet
# -----------------------------------------------------------------------

import numpy as np
import matplotlib.pyplot as plt

# Module complexe mesuré : température (°C), fréquence (Hz), |E*| (MPa), angle de phase (°).
# (Sur une vraie campagne : chemin = carnet.donnees("essais:serie-a/module.csv"), puis pandas.)
mesures = np.array([
    (-10,  1, 26423,  6.3), (-10,  3, 27745,  5.3), (-10, 10, 29718,  3.9), (-10, 30, 32067,  3.4),
    (  0,  1, 18500, 11.1), (  0,  3, 21205,  9.1), (  0, 10, 23477,  7.2), (  0, 30, 25173,  6.3),
    ( 10,  1, 10206, 18.6), ( 10,  3, 12542, 16.0), ( 10, 10, 15529, 13.2), ( 10, 30, 18033, 10.7),
    ( 20,  1,  4200, 31.3), ( 20,  3,  6062, 26.6), ( 20, 10,  8266, 21.7), ( 20, 30, 10574, 18.0),
    ( 30,  1,  1208, 41.3), ( 30,  3,  1945, 38.2), ( 30, 10,  3282, 33.6), ( 30, 30,  4852, 29.8),
    ( 40,  1,   327, 43.9), ( 40,  3,   555, 43.5), ( 40, 10,   990, 41.9), ( 40, 30,  1641, 39.6),
])
T, f, E, phi = mesures.T

# Principe d'équivalence temps-température : loi WLF à la température de référence.
T_REF, C1, C2 = 15.0, 30.0, 210.0
log_aT = -C1 * (T - T_REF) / (C2 + T - T_REF)
f_reduite = f * 10**log_aT

# Modèle 2S2P1D (paramètres calés à la main) pour la courbe continue.
E0, Einf, k, h, delta, beta, tau = 50, 38000, 0.20, 0.55, 2.3, 300, 0.05
def module_2s2p1d(freq):
    x = 1j * 2 * np.pi * freq * tau
    return E0 + (Einf - E0) / (1 + delta * x**-k + x**-h + (beta * x)**-1)

fr = np.logspace(-6, 6, 300)
modele = module_2s2p1d(fr)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4), constrained_layout=True)
for t in np.unique(T):
    sel = T == t
    ax1.loglog(f[sel], E[sel], "o-", ms=4, label=f"{t:.0f} °C")
    ax2.loglog(f_reduite[sel], E[sel], "o", ms=4)
ax2.loglog(fr, np.abs(modele), "k-", lw=1, label="2S2P1D")
ax1.set(xlabel="Fréquence (Hz)", ylabel="|E*| (MPa)", title="Isothermes")
ax2.set(xlabel=f"Fréquence réduite à {T_REF:.0f} °C (Hz)", title="Courbe maîtresse")
ax1.legend(fontsize=8, ncol=2)
ax2.legend(fontsize=8)
for ax in (ax1, ax2):
    ax.grid(True, which="both", alpha=0.3)

print(f"{len(E)} mesures, {len(np.unique(T))} températures")
print(f"log aT de {log_aT.min():.2f} à {log_aT.max():.2f}")

# La figure va dans la galerie de la campagne, avec ce script et la date :
carnet.figure(fig, "courbe-maitresse", titre=f"Courbe maîtresse de |E*| à {T_REF:.0f} °C")

# Une deuxième figure, seulement montrée (« Enregistrer la figure » pour la garder) :
fig2, ax = plt.subplots(figsize=(5, 4), constrained_layout=True)
E1, E2 = E * np.cos(np.radians(phi)), E * np.sin(np.radians(phi))
ax.plot(E1, E2, "o", ms=4, label="mesures")
ax.plot(modele.real, modele.imag, "k-", lw=1, label="2S2P1D")
ax.set(xlabel="E1 (MPa)", ylabel="E2 (MPa)", title="Plan Cole-Cole")
ax.legend(fontsize=8)
plt.show()

carnet.envoyer()
`,l=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 300" font-family="sans-serif" font-size="12">
<rect width="460" height="300" fill="#fff"/>
<path d="M60 20V250H430" fill="none" stroke="#333"/>
<path d="M70 236C150 226 200 190 245 140S340 52 420 36" fill="none" stroke="#111" stroke-width="1.5"/>
<g fill="#1f77b4"><circle cx="330" cy="62" r="3.5"/><circle cx="350" cy="55" r="3.5"/><circle cx="372" cy="48" r="3.5"/></g>
<g fill="#ff7f0e"><circle cx="262" cy="118" r="3.5"/><circle cx="282" cy="100" r="3.5"/><circle cx="300" cy="86" r="3.5"/></g>
<g fill="#2ca02c"><circle cx="190" cy="186" r="3.5"/><circle cx="210" cy="170" r="3.5"/><circle cx="230" cy="153" r="3.5"/></g>
<g fill="#d62728"><circle cx="110" cy="226" r="3.5"/><circle cx="130" cy="218" r="3.5"/><circle cx="152" cy="208" r="3.5"/></g>
<text x="245" y="280" text-anchor="middle">Fréquence réduite à 15 °C (Hz)</text>
<text x="20" y="140" transform="rotate(-90 20 140)" text-anchor="middle">|E*| (MPa)</text>
</svg>
`,u=`Démonstration`,d=a(`courbes.recette.json`),f=[{path:`courbes.recette.json`,content:d.recipe},{path:`courbes.py`,content:d.script},{path:`analyse.py`,content:`"""Module complexe de la série A : lu dans essais.csv, à côté du script."""
import pandas as pd
import matplotlib.pyplot as plt

from outils import module_moyen

df = pd.read_csv("essais.csv", sep=";")
print(df.head())
print("Module moyen :", module_moyen(df), "MPa")

fig, ax = plt.subplots(figsize=(6, 4))
for T, g in df.groupby("T"):
    ax.loglog(g["f"], g["E"], "o-", label=f"{T} °C")
ax.set_xlabel("Fréquence (Hz)")
ax.set_ylabel("|E*| (MPa)")
ax.set_title("Module complexe, série A")
ax.legend()

# Écrits dans le dossier, à côté du script, comme avec python analyse.py :
plt.savefig("module.png", dpi=120)
df.groupby("T")["E"].mean().round().to_csv("moyennes.csv", sep=";")
plt.show()
`},{path:`outils.py`,content:`"""Petites fonctions partagées par les scripts du dossier."""


def module_moyen(df):
    """|E*| moyen du tableau, arrondi au MPa."""
    return round(df["E"].mean())
`},{path:`essais.csv`,content:`T;f;E;phi
-10;1;26423;6.3
-10;10;29718;3.9
0;1;18500;11.1
0;10;23477;7.2
10;1;10206;18.6
10;10;15529;13.2
20;1;4200;31.3
20;10;8266;21.7
`},{path:`lisez-moi.txt`,content:`Dossier de démonstration du Carnet.

Ici comme dans VS Code : analyse.py lit essais.csv par son nom, et ce qu'il écrit
(module.png, moyennes.csv) arrive dans le dossier. Ctrl+Entrée pour l'exécuter.
`},{path:`anciens/premier_essai.py`,content:`print("Un script rangé dans un sous-dossier.")
`}],p=`python/blocs`,m=`${p}/.supprimes`,h=[{value:`text`,label:`texte`},{value:`number`,label:`nombre`},{value:`column`,label:`colonne`},{value:`file`,label:`fichier`},{value:`choice`,label:`choix`}],g=new Set(n.map(e=>e.id)),_=new Set(h.map(e=>e.value)),v=e=>typeof e==`string`?e:``;function y(e){if(!e)return null;let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!=`object`||typeof t.code!=`string`)return null;let n=Array.isArray(t.parametres)?t.parametres:[];return{titre:v(t.titre)||`Bloc sans nom`,categorie:g.has(v(t.categorie))?v(t.categorie):`preparer`,description:v(t.description),imports:Array.isArray(t.imports)?t.imports.filter(e=>typeof e==`string`&&!!e.trim()):[],code:t.code,parametres:n.filter(e=>!!e&&typeof e==`object`&&S(v(e.nom))).map(e=>({nom:v(e.nom),libelle:v(e.libelle)||v(e.nom),type:_.has(v(e.type))?v(e.type):`text`,defaut:v(e.defaut),...Array.isArray(e.choix)?{choix:e.choix.filter(e=>typeof e==`string`)}:{}})),...v(t.cree)?{cree:v(t.cree)}:{},...v(t.modifie)?{modifie:v(t.modifie)}:{}}}function b(e){return t({titre:e.titre,categorie:e.categorie,description:e.description,imports:e.imports,code:e.code,parametres:e.parametres.map(e=>({nom:e.nom,libelle:e.libelle,type:e.type,defaut:e.defaut,...e.type===`choice`?{choix:e.choix??[]}:{}})),...e.cree?{cree:e.cree}:{},...e.modifie?{modifie:e.modifie}:{}})}var x=/\{\{\s*([A-Za-z_À-ɏ][\wÀ-ɏ]*)\s*\}\}/g,S=e=>/^[A-Za-z_À-ɏ][\wÀ-ɏ]*$/.test(e);function C(e){return[...new Set([...e.matchAll(x)].map(e=>e[1]))]}function w(e,t){let n=``;for(let r=0;r<t;r++){let t=e[r];if(n)t===`\\`?r++:t===n&&(n=``);else if(t===`#`)return``;else(t===`"`||t===`'`)&&(n=t)}return n}function T(e,t){return e.split(`
`).map(e=>e.replace(x,(n,r,i)=>{if(!(r in t))return n;let a=t[r]??``,o=w(e,i);return o?a.replace(/\\/g,`\\\\`).replace(new RegExp(o,`g`),`\\${o}`).replace(/\n/g,`\\n`):a})).join(`
`)}function E(e,t){return C(e).map(e=>t.find(t=>t.nom===e)??{nom:e,libelle:e.replace(/_/g,` `),type:D(e),defaut:``})}function D(e){return/^(col|colonne|x|y|groupe)/i.test(e)?`column`:/^(fichier|file|chemin)/i.test(e)?`file`:/^(n|nb|nombre|seuil|facteur|dpi|degre|t_?ref)/i.test(e)?`number`:`text`}function O(e,t=12){let n=[];for(let r of e.split(`
`))for(let e of r.matchAll(/(["'])((?:\\.|(?!\1).){1,40}?)\1/g)){let i=e.index;if(w(r,i))continue;let a=r.slice(0,i);if(/#/.test(a.replace(/(["'])(?:\\.|(?!\1).)*\1/g,``)))continue;let o=e[2];if(!(/[fFrRbB]$/.test(a)||o.includes(`{`)||!o.trim()||/^[oskvdx^*+.]?(-|--|-\.|:)?$/.test(o))&&(n.includes(o)||n.push(o),n.length>=t))return n}return n}function k(e,t,n){let r=t.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);return e.replace(RegExp(`(["'])${r}\\1`,`g`),(e,t)=>`${t}{{${n}}}${t}`)}function A(e,t){let n=/\.\w{2,4}$/.test(e)?`fichier`:/^[\w|*()° ]{1,12}$/.test(e)?`colonne`:`texte`;if(!t.includes(n))return n;for(let e=2;;e++)if(!t.includes(`${n}${e}`))return`${n}${e}`}function j(e){let t=[],n=[];for(let r of e.split(`
`))/^(import|from)\s+[\w.]+/.test(r)&&!r.includes(`(`)?t.push(r.trim()):n.push(r);for(;n.length&&!n[0].trim();)n.shift();let r=/^[ \t]*[rRuU]?("""|''')/.exec(n[0]??``);if(r){let e=n.findIndex((e,t)=>(t===0?e.slice(e.indexOf(r[1])+3):e).includes(r[1]));e>=0&&n.splice(0,e+1)}let i=n.filter((e,t)=>e.trim()||t>0&&n[t-1].trim());for(n.splice(0,n.length,...i);n.length&&!n[0].trim();)n.shift();for(;n.length&&!n[n.length-1].trim();)n.pop();return{imports:t,body:M(n.join(`
`))}}function M(e){let t=e.split(`
`),n=t.filter(e=>e.trim()).map(e=>/^[ \t]*/.exec(e)[0].length),r=n.length?Math.min(...n):0;return r?t.map(e=>e.slice(Math.min(r,/^[ \t]*/.exec(e)[0].length))).join(`
`):e}function N(t,n){let r=e(t)||`bloc`;if(!n(`python/blocs/${r}.json`))return`${p}/${r}.json`;for(let e=2;;e++)if(!n(`python/blocs/${r}-${e}.json`))return`${p}/${r}-${e}.json`}function P(e,t){let n=e.slice(e.lastIndexOf(`/`)+1).replace(/\.json$/,``);if(!t(`python/blocs/.supprimes/${n}.json`))return`${m}/${n}.json`;for(let e=2;;e++)if(!t(`python/blocs/.supprimes/${n}-${e}.json`))return`${m}/${n}-${e}.json`}var F=RegExp(`^${p}/([^/]+)\\.json$`),I=e=>F.test(e),L=e=>`perso:${F.exec(e)?.[1]??e}`;function R(e,t){let n=t.parametres.map(e=>({name:e.nom,label:e.libelle||e.nom,type:e.type,default:e.defaut,optional:!0,...e.type===`choice`?{choices:(e.choix??[]).map(e=>({value:e,label:e}))}:{}}));return{id:L(e),category:t.categorie,title:t.titre,description:t.description||`Ton bloc.`,params:n,custom:!0,words:`perso mes blocs`,summary:()=>t.titre,generate:e=>({imports:t.imports,code:T(t.code,e),show:/\bplt\.(plot|subplots|figure|bar|scatter|loglog|semilog)/.test(t.code)})}}function z(e){return e.list(p).filter(e=>I(e.path)).flatMap(e=>{let t=y(e.content);return t?[{path:e.path,block:t,def:R(e.path,t)}]:[]}).sort((e,t)=>e.block.titre.localeCompare(t.block.titre,`fr`))}function B(e){let t=[];e.titre.trim()||t.push(`Donne-lui un nom.`),e.code.trim()||t.push(`Le code est vide.`);for(let n of e.parametres)r(n.nom)||t.push(`{{${n.nom}}} : un nom Python (lettres, chiffres, _)`),n.type===`number`&&n.defaut.trim()&&i(n.defaut)===null&&t.push(`${n.libelle||n.nom} : la valeur par défaut doit être un nombre`),n.type===`choice`&&!(n.choix??[]).length&&t.push(`${n.libelle||n.nom} : les choix, séparés par des virgules`);return t}function V(e){let{imports:t,body:n}=j(e);return{titre:``,categorie:`preparer`,description:``,imports:t,code:n,parametres:E(n,[])}}var H={titre:`Pic de contrainte TSRST`,categorie:`ajuster`,description:`La contrainte maximale d'un essai de retrait empêché et la température où elle arrive.`,imports:[o.pd],code:`# Rupture de l'essai TSRST : la contrainte la plus haute et sa température
i = {{tableau}}["{{contrainte}}"].idxmax()
sigma_max = {{tableau}}.loc[i, "{{contrainte}}"]
T_rupture = {{tableau}}.loc[i, "{{temperature}}"]
print(f"σ max = {sigma_max:.2f} MPa à {T_rupture:.1f} °C")`,parametres:[{nom:`tableau`,libelle:`Tableau`,type:`text`,defaut:`df`},{nom:`contrainte`,libelle:`Colonne de la contrainte (MPa)`,type:`column`,defaut:`sigma`},{nom:`temperature`,libelle:`Colonne de la température (°C)`,type:`column`,defaut:`T`}],cree:`2026-12-12`};export{f as _,P as a,s as b,B as c,k as d,A as f,l as g,E as h,V as i,z as l,b as m,h as n,R as o,y as p,H as r,N as s,p as t,O as u,u as v,c as y};