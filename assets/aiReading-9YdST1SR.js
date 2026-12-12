import{cd as e,et as t,ld as n,md as r,rd as i,vn as a}from"./index-C3uM8n_P.js";var o=`carnet-lecture/1`;function s(e={}){let t=r(e.names).map(([e,t])=>`| \`${e}\` | ${t} | ${c[e]} |`).join(`
`),n=e.tags?.length?e.tags.map(e=>`\`${e}\``).join(`, `):``,i=(e.refs??[]).filter(e=>e.fichierPdf.trim());return`# Consignes de lecture pour le Carnet

Tu lis des articles scientifiques (PDF) pour un doctorant en génie civil (chaussées aéronautiques).
Pour chaque PDF, relève les passages importants comme on les surlignerait sur papier, et rends-les
dans **un seul fichier JSON** au format ci-dessous. Le Carnet l'importe : chaque passage devient un
surlignage de la bonne couleur, placé au bon endroit du PDF, avec ta remarque et tes étiquettes.

## Reconnaître le PDF

- Les PDF sont nommés \`BIB-020_Olard2003.pdf\` : le numéro \`BIB-020\` est la référence dans la
  bibliothèque, \`Olard2003\` sa clé (premier auteur et année).
- Reporte le nom exact du fichier dans \`fichier\`, et le numéro dans \`reference\` quand le nom en a un.
- Un PDF nommé autrement (« Olard et al. - 2003 - Titre.pdf ») : seulement \`fichier\` ; le Carnet
  le retrouve par son nom${i.length?` ou par la liste des références plus bas`:``}.

## Format du fichier

\`\`\`json
{
  "format": "${o}",
  "lectures": [
    {
      "fichier": "BIB-020_Olard2003.pdf",
      "reference": "BIB-020",
      "passages": [
        {
          "page": 3,
          "texte": "The complex Poisson's ratio is not constant and depends on temperature and frequency.",
          "couleur": "bleu",
          "note": "Contredit l'hypothèse ν = 0,35 des méthodes rationnelles : à citer en 2.3.",
          "etiquettes": ["coefficient de Poisson", "viscoélasticité"]
        }
      ]
    }
  ]
}
\`\`\`

## Règles pour chaque passage

1. **\`texte\` : copie exacte** du PDF, mot pour mot, dans sa langue, sans reformuler, sans
   « … » au milieu. Le Carnet retrouve le passage dans le PDF grâce à ce texte : une citation
   modifiée ne peut pas être placée. Une à trois phrases ; pas de passage coupé en plein mot.
2. **\`page\`** : numéro de la page **dans le fichier PDF** (1 = première page du fichier), pas le
   numéro imprimé par la revue.
3. **\`couleur\`** : une des cinq, selon ce que dit le passage :

| couleur | sens | quand |
|---|---|---|
${t}

4. **\`note\`** (facultatif) : ce qu'il faut en retenir pour la thèse, en français, une ou deux
   phrases : pourquoi c'est important, ce que ça confirme ou contredit, où s'en servir.
   Une remarque sans passage (une idée sur la page) : \`"texte": ""\` et la remarque dans \`note\`.
5. **\`etiquettes\`** (facultatif) : 1 à 3 thèmes courts, en minuscules, en français.${n?`\n   Reprends d'abord les étiquettes déjà utilisées : ${n}.`:``}
6. Entre 8 et 25 passages par article, dans l'ordre des pages ; pas deux fois le même passage.
   Privilégie les définitions, les hypothèses, la méthode d'essai, les résultats chiffrés, les
   limites et ce qui sert directement la thèse (enrobés bitumineux, module complexe, fatigue,
   orniérage, chaussées aéronautiques, dimensionnement).

## Ce qu'il faut rendre

Uniquement le JSON, valide (guillemets droits, pas de virgule finale, pas de commentaire), sans
texte avant ni après. Plusieurs PDF : plusieurs entrées dans \`lectures\`, dans un seul fichier.
Enregistré sous \`lecture-ia.json\`, il s'importe dans le Carnet : Notes → « Passages d'une IA ».
${i.length?`
## Les références de la bibliothèque (pour reconnaître les PDF)

| reference | clé | PDF | auteurs (année) |
|---|---|---|---|
${i.map(e=>`| ${e.id} | ${e.cle} | ${a(e.fichierPdf)} | ${(e.auteurs.split(`;`)[0]??``).split(`,`)[0].trim()}${e.auteurs.includes(`;`)?` et al.`:``} (${e.annee??`s.d.`}) |`).join(`
`)}
`:``}`}var c={jaune:`une idée, une définition, un fait à retenir`,vert:`la méthode : essais, matériaux, protocole, modèle, hypothèses de calcul`,bleu:`un résultat : valeurs, tendances, comparaisons, conclusions chiffrées`,rose:`une limite, une critique, une incohérence, une hypothèse discutable`,violet:`une phrase à citer telle quelle dans le manuscrit`},l=e=>typeof e==`string`?e.trim():typeof e==`number`?String(e):``,u=e=>typeof e==`object`&&e&&!Array.isArray(e)?e:{},d=(e,...t)=>t.map(t=>e[t]).find(e=>e!=null),f=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().trim();function p(e,t){let n=f(l(e));if(!n)return`jaune`;let a={yellow:`jaune`,green:`vert`,blue:`bleu`,pink:`rose`,red:`rose`,purple:`violet`,violet:`violet`};for(let[e,i]of r(t))if(n===e||n===f(i))return e;for(let[e,t]of i)if(n===f(t))return e;return a[n]??i.find(([e])=>n.startsWith(e))?.[0]??`jaune`}function m(e,t){let r=[],i=e.replace(/^\uFEFF/,``),a=(/```(?:json)?\s*([\s\S]*?)```/i.exec(i)?.[1]??i).trim(),o=a.search(/[[{]/),s;try{s=JSON.parse(o>0?a.slice(o,Math.max(a.lastIndexOf(`}`),a.lastIndexOf(`]`))+1):a)}catch(e){return{readings:[],errors:[`Ce n'est pas du JSON lisible${e instanceof Error?` (${e.message})`:``}.`]}}let c=u(s),f=Array.isArray(s)?s:Array.isArray(d(c,`lectures`,`readings`,`documents`))?d(c,`lectures`,`readings`,`documents`):[s],m=[];return f.forEach((e,i)=>{let a=u(e),o=l(d(a,`fichier`,`file`,`pdf`,`nom`)),s=l(d(a,`reference`,`référence`,`ref`,`id`)).toUpperCase(),c=d(a,`passages`,`annotations`,`highlights`,`surlignages`);if(!Array.isArray(c)){r.push(`Lecture ${i+1}${o?` (${o})`:``} : pas de liste « passages ».`);return}let f=[];c.forEach((e,a)=>{let c=u(e),m=Number(l(d(c,`page`,`p`))),h=n(l(d(c,`texte`,`citation`,`quote`,`text`))),g=l(d(c,`note`,`remarque`,`commentaire`,`comment`));if(!Number.isInteger(m)||m<1||!h&&!g){r.push(`${o||s||`Lecture ${i+1}`}, passage ${a+1} : ${!Number.isInteger(m)||m<1?`page manquante`:`ni texte ni note`}.`);return}let _=d(c,`etiquettes`,`étiquettes`,`tags`),v=[...new Set((Array.isArray(_)?_.map(l):l(_).split(/[,;]/)).map(e=>e.trim().toLowerCase()).filter(Boolean))];f.push({page:m,quote:h,color:p(d(c,`couleur`,`color`),t),note:g,tags:v})}),o||s?m.push({fichier:o,reference:s,passages:f}):r.push(`Lecture ${i+1} : ni « fichier » ni « reference ».`)}),{readings:m,errors:r}}function h(e,t){let n=new Set(t.map(e=>e.id));if(e.reference&&n.has(e.reference))return e.reference;let r=a(e.fichier).toLowerCase();if(r){let e=t.find(e=>e.fichierPdf.trim()&&a(e.fichierPdf).toLowerCase()===r);if(e)return e.id}let i=/\bBIB-(\d{3,})/i.exec(e.fichier)?.[1];if(i&&n.has(`BIB-${i}`))return`BIB-${i}`;let o=r.replace(/\.pdf$/,``);return t.filter(e=>e.cle.length>=5&&o.includes(e.cle.toLowerCase())).sort((e,t)=>t.cle.length-e.cle.length)[0]?.id??null}var g=e=>e.replace(/ﬁ/g,`fi`).replace(/ﬂ/g,`fl`).replace(/ﬀ/g,`ff`).replace(/ﬃ/g,`ffi`).replace(/ﬄ/g,`ffl`).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]/g,``);function _(e){let t=`${e.page}|${g(e.quote)||g(e.note)}`,n=0x811c9dc5;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619)>>>0;return`ia${n.toString(16).padStart(8,`0`)}`}function v(t,n,r){let i=new Set([...t.annotations.map(e=>e.id),...t.removed??[]]),a=[];for(let e of n){let t=_(e);i.has(t)||(i.add(t),a.push({id:t,kind:e.quote?`surlignage`:`note`,page:e.page,color:e.color,quote:e.quote,note:e.note,tags:e.tags,boxes:[],created:r,modified:r}))}return{doc:a.length?{...t,annotations:[...t.annotations,...a].sort(e)}:t,added:a.length}}var y=e=>Math.round(Math.min(1,Math.max(0,e))*1e4)/1e4;async function b(n,r,i=new Set){let a=r.annotations.filter(e=>!e.boxes.length&&!i.has(e.id));if(!a.length)return{doc:r,placed:0,missed:0};let o=new Map,s=0;for(let e of a)if(e.kind===`note`||!e.quote){let t=Math.min(n.numPages,Math.max(1,e.page));o.set(e.id,{page:t,boxes:[[.02,y(.06+.035*(s++%20)),0,0]]})}let c=a.filter(e=>e.kind!==`note`&&e.quote),l=c.length?await t(n,r,void 0,{only:new Set(c.map(e=>e.id))}):null;for(let e of l?.moved??[])o.set(e.id,e.to);let u=c.filter(e=>o.has(e.id)).length,d=c.length-u;if(!o.size)return{doc:r,placed:0,missed:d};let f=r.annotations.map(e=>o.has(e.id)?{...e,...o.get(e.id)}:e).sort(e);return{doc:{...r,annotations:f},placed:u,missed:d}}export{h as a,m as i,s as n,b as r,v as t};