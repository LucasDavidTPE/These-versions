import{Rs as e,am as t,dm as n,gm as r,o as i,um as a}from"./index-3tOrlnQU.js";var o=`carnet-lecture/1`;function s(t={}){let n=r(t.names).map(([e,t])=>`| \`${e}\` | ${t} | ${c[e]} |`).join(`
`),i=t.tags?.length?t.tags.map(e=>`\`${e}\``).join(`, `):``,a=(t.refs??[]).filter(e=>e.fichierPdf.trim());return`# Consignes de lecture pour le Carnet

Tu lis des articles scientifiques (PDF) pour un doctorant en génie civil (chaussées aéronautiques).
Pour chaque PDF, relève les passages importants comme on les surlignerait sur papier, et rends-les
dans **un seul fichier JSON** au format ci-dessous. Le Carnet l'importe : chaque passage devient un
surlignage de la bonne couleur, placé au bon endroit du PDF, avec ta remarque et tes étiquettes.

## Reconnaître le PDF

- Les PDF sont nommés \`BIB-020_Olard2003.pdf\` : le numéro \`BIB-020\` est la référence dans la
  bibliothèque, \`Olard2003\` sa clé (premier auteur et année).
- Reporte le nom exact du fichier dans \`fichier\`, et le numéro dans \`reference\` quand le nom en a un.
- Un PDF nommé autrement (« Olard et al. - 2003 - Titre.pdf ») : seulement \`fichier\` ; le Carnet
  le retrouve par son nom${a.length?` ou par la liste des références plus bas`:``}.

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
${n}

4. **\`note\`** (facultatif) : ce qu'il faut en retenir pour la thèse, en français, une ou deux
   phrases : pourquoi c'est important, ce que ça confirme ou contredit, où s'en servir.
   Une remarque sans passage (une idée sur la page) : \`"texte": ""\` et la remarque dans \`note\`.
5. **\`etiquettes\`** (facultatif) : 1 à 3 thèmes courts, en minuscules, en français.${i?`\n   Reprends d'abord les étiquettes déjà utilisées : ${i}.`:``}
6. Entre 8 et 25 passages par article, dans l'ordre des pages ; pas deux fois le même passage.
   Privilégie les définitions, les hypothèses, la méthode d'essai, les résultats chiffrés, les
   limites et ce qui sert directement la thèse (enrobés bitumineux, module complexe, fatigue,
   orniérage, chaussées aéronautiques, dimensionnement).

## Ce qu'il faut rendre

Uniquement le JSON, valide (guillemets droits, pas de virgule finale, pas de commentaire), sans
texte avant ni après. Plusieurs PDF : plusieurs entrées dans \`lectures\`, dans un seul fichier.
Enregistré sous \`lecture-ia.json\`, il s'importe dans le Carnet : Notes → « Passages d'une IA ».
${a.length?`
## Les références de la bibliothèque (pour reconnaître les PDF)

| reference | clé | PDF | auteurs (année) |
|---|---|---|---|
${a.map(t=>`| ${t.id} | ${t.cle} | ${e(t.fichierPdf)} | ${(t.auteurs.split(`;`)[0]??``).split(`,`)[0].trim()}${t.auteurs.includes(`;`)?` et al.`:``} (${t.annee??`s.d.`}) |`).join(`
`)}
`:``}`}var c={jaune:`une idée, une définition, un fait à retenir`,vert:`la méthode : essais, matériaux, protocole, modèle, hypothèses de calcul`,bleu:`un résultat : valeurs, tendances, comparaisons, conclusions chiffrées`,rose:`une limite, une critique, une incohérence, une hypothèse discutable`,violet:`une phrase à citer telle quelle dans le manuscrit`},l=e=>typeof e==`string`?e.trim():typeof e==`number`?String(e):``,u=e=>typeof e==`object`&&e&&!Array.isArray(e)?e:{},d=(e,...t)=>t.map(t=>e[t]).find(e=>e!=null),f=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().trim();function p(e,n){let i=f(l(e));if(!i)return`jaune`;let a={yellow:`jaune`,green:`vert`,blue:`bleu`,pink:`rose`,red:`rose`,purple:`violet`,violet:`violet`};for(let[e,t]of r(n))if(i===e||i===f(t))return e;for(let[e,n]of t)if(i===f(n))return e;return a[i]??t.find(([e])=>i.startsWith(e))?.[0]??`jaune`}function m(e,t){let r=[],i=e.replace(/^\uFEFF/,``),a=(/```(?:json)?\s*([\s\S]*?)```/i.exec(i)?.[1]??i).trim(),o=a.search(/[[{]/),s;try{s=JSON.parse(o>0?a.slice(o,Math.max(a.lastIndexOf(`}`),a.lastIndexOf(`]`))+1):a)}catch(e){return{readings:[],errors:[`Ce n'est pas du JSON lisible${e instanceof Error?` (${e.message})`:``}.`]}}let c=u(s),f=Array.isArray(s)?s:Array.isArray(d(c,`lectures`,`readings`,`documents`))?d(c,`lectures`,`readings`,`documents`):[s],m=[];return f.forEach((e,i)=>{let a=u(e),o=l(d(a,`fichier`,`file`,`pdf`,`nom`)),s=l(d(a,`reference`,`référence`,`ref`,`id`)).toUpperCase(),c=d(a,`passages`,`annotations`,`highlights`,`surlignages`);if(!Array.isArray(c)){r.push(`Lecture ${i+1}${o?` (${o})`:``} : pas de liste « passages ».`);return}let f=[];c.forEach((e,a)=>{let c=u(e),m=Number(l(d(c,`page`,`p`))),h=n(l(d(c,`texte`,`citation`,`quote`,`text`))),g=l(d(c,`note`,`remarque`,`commentaire`,`comment`));if(!Number.isInteger(m)||m<1||!h&&!g){r.push(`${o||s||`Lecture ${i+1}`}, passage ${a+1} : ${!Number.isInteger(m)||m<1?`page manquante`:`ni texte ni note`}.`);return}let _=d(c,`etiquettes`,`étiquettes`,`tags`),v=[...new Set((Array.isArray(_)?_.map(l):l(_).split(/[,;]/)).map(e=>e.trim().toLowerCase()).filter(Boolean))];f.push({page:m,quote:h,color:p(d(c,`couleur`,`color`),t),note:g,tags:v})}),o||s?m.push({fichier:o,reference:s,passages:f}):r.push(`Lecture ${i+1} : ni « fichier » ni « reference ».`)}),{readings:m,errors:r}}function h(t,n){let r=new Set(n.map(e=>e.id));if(t.reference&&r.has(t.reference))return t.reference;let i=e(t.fichier).toLowerCase();if(i){let t=n.find(t=>t.fichierPdf.trim()&&e(t.fichierPdf).toLowerCase()===i);if(t)return t.id}let a=/\bBIB-(\d{3,})/i.exec(t.fichier)?.[1];if(a&&r.has(`BIB-${a}`))return`BIB-${a}`;let o=i.replace(/\.pdf$/,``);return n.filter(e=>e.cle.length>=5&&o.includes(e.cle.toLowerCase())).sort((e,t)=>t.cle.length-e.cle.length)[0]?.id??null}var g=e=>e.replace(/ﬁ/g,`fi`).replace(/ﬂ/g,`fl`).replace(/ﬀ/g,`ff`).replace(/ﬃ/g,`ffi`).replace(/ﬄ/g,`ffl`).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]/g,``);function _(e){let t=`${e.page}|${g(e.quote)||g(e.note)}`,n=0x811c9dc5;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619)>>>0;return`ia${n.toString(16).padStart(8,`0`)}`}function v(e,t,n){let r=new Set([...e.annotations.map(e=>e.id),...e.removed??[]]),i=[];for(let e of t){let t=_(e);r.has(t)||(r.add(t),i.push({id:t,kind:e.quote?`surlignage`:`note`,page:e.page,color:e.color,quote:e.quote,note:e.note,tags:e.tags,boxes:[],created:n,modified:n}))}return{doc:i.length?{...e,annotations:[...e.annotations,...i].sort(a)}:e,added:i.length}}var y=e=>Math.round(Math.min(1,Math.max(0,e))*1e4)/1e4;async function b(e,t,n=new Set){let r=t.annotations.filter(e=>!e.boxes.length&&!n.has(e.id));if(!r.length)return{doc:t,placed:0,missed:0};let o=new Map,s=0;for(let t of r)if(t.kind===`note`||!t.quote){let n=Math.min(e.numPages,Math.max(1,t.page));o.set(t.id,{page:n,boxes:[[.02,y(.06+.035*(s++%20)),0,0]]})}let c=r.filter(e=>e.kind!==`note`&&e.quote),l=c.length?await i(e,t,void 0,{only:new Set(c.map(e=>e.id))}):null;for(let e of l?.moved??[])o.set(e.id,e.to);let u=c.filter(e=>o.has(e.id)).length,d=c.length-u;if(!o.size)return{doc:t,placed:0,missed:d};let f=t.annotations.map(e=>o.has(e.id)?{...e,...o.get(e.id)}:e).sort(a);return{doc:{...t,annotations:f},placed:u,missed:d}}export{h as a,m as i,s as n,b as r,v as t};