import{Ai as e,Ft as t,Ii as n,J as r,Mt as i,Ti as a,ji as o}from"./index-bpMVuJfv.js";import{c as s,l as c,m as l,o as u,s as d,t as f,u as p,y as m}from"./plan-DqRfajwW.js";var h=i();function g({refId:e,id:n}){let r=t(),i=s(r.read(f));if(!i.sections.length)return null;let a=u(e,n),o=d(i),g=p(i).get(a)??[];return(0,h.jsxs)(`select`,{className:`petit choix-plan`,value:``,"aria-label":`Ranger dans le plan de rédaction`,title:g.length?`Dans le plan : ${g.map(e=>o.get(e)).join(`, `)}`:`Ranger dans le plan de rédaction`,onChange:e=>{let t=e.target.value;if(!t)return;let n=t.startsWith(`-`)?m(i,t.slice(1),a):c(i,t,a);r.write(f,l(n))},children:[(0,h.jsx)(`option`,{value:``,children:g.length?`Plan : ${g.map(e=>o.get(e)).join(`, `)} ✓`:`→ Plan…`}),i.sections.filter(e=>!g.includes(e.id)).map(e=>(0,h.jsxs)(`option`,{value:e.id,children:[`\xA0\xA0`.repeat(e.niveau-1),o.get(e.id),` `,e.titre]},e.id)),g.map(e=>(0,h.jsxs)(`option`,{value:`-${e}`,children:[`Retirer de `,o.get(e)]},`-${e}`))]})}var _=`carnet-lecture/1`;function v(e={}){let t=n(e.names).map(([e,t])=>`| \`${e}\` | ${t} | ${y[e]} |`).join(`
`),i=e.tags?.length?e.tags.map(e=>`\`${e}\``).join(`, `):``,a=(e.refs??[]).filter(e=>e.fichierPdf.trim());return`# Consignes de lecture pour le Carnet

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
  "format": "${_}",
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
${a.map(e=>`| ${e.id} | ${e.cle} | ${r(e.fichierPdf)} | ${(e.auteurs.split(`;`)[0]??``).split(`,`)[0].trim()}${e.auteurs.includes(`;`)?` et al.`:``} (${e.annee??`s.d.`}) |`).join(`
`)}
`:``}`}var y={jaune:`une idée, une définition, un fait à retenir`,vert:`la méthode : essais, matériaux, protocole, modèle, hypothèses de calcul`,bleu:`un résultat : valeurs, tendances, comparaisons, conclusions chiffrées`,rose:`une limite, une critique, une incohérence, une hypothèse discutable`,violet:`une phrase à citer telle quelle dans le manuscrit`},b=e=>typeof e==`string`?e.trim():typeof e==`number`?String(e):``,x=e=>typeof e==`object`&&e&&!Array.isArray(e)?e:{},S=(e,...t)=>t.map(t=>e[t]).find(e=>e!=null),C=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().trim();function w(e,t){let r=C(b(e));if(!r)return`jaune`;let i={yellow:`jaune`,green:`vert`,blue:`bleu`,pink:`rose`,red:`rose`,purple:`violet`,violet:`violet`};for(let[e,i]of n(t))if(r===e||r===C(i))return e;for(let[e,t]of a)if(r===C(t))return e;return i[r]??a.find(([e])=>r.startsWith(e))?.[0]??`jaune`}function T(e,t){let n=[],r=e.replace(/^\uFEFF/,``),i=(/```(?:json)?\s*([\s\S]*?)```/i.exec(r)?.[1]??r).trim(),a=i.search(/[[{]/),s;try{s=JSON.parse(a>0?i.slice(a,Math.max(i.lastIndexOf(`}`),i.lastIndexOf(`]`))+1):i)}catch(e){return{readings:[],errors:[`Ce n'est pas du JSON lisible${e instanceof Error?` (${e.message})`:``}.`]}}let c=x(s),l=Array.isArray(s)?s:Array.isArray(S(c,`lectures`,`readings`,`documents`))?S(c,`lectures`,`readings`,`documents`):[s],u=[];return l.forEach((e,r)=>{let i=x(e),a=b(S(i,`fichier`,`file`,`pdf`,`nom`)),s=b(S(i,`reference`,`référence`,`ref`,`id`)).toUpperCase(),c=S(i,`passages`,`annotations`,`highlights`,`surlignages`);if(!Array.isArray(c)){n.push(`Lecture ${r+1}${a?` (${a})`:``} : pas de liste « passages ».`);return}let l=[];c.forEach((e,i)=>{let c=x(e),u=Number(b(S(c,`page`,`p`))),d=o(b(S(c,`texte`,`citation`,`quote`,`text`))),f=b(S(c,`note`,`remarque`,`commentaire`,`comment`));if(!Number.isInteger(u)||u<1||!d&&!f){n.push(`${a||s||`Lecture ${r+1}`}, passage ${i+1} : ${!Number.isInteger(u)||u<1?`page manquante`:`ni texte ni note`}.`);return}let p=S(c,`etiquettes`,`étiquettes`,`tags`),m=[...new Set((Array.isArray(p)?p.map(b):b(p).split(/[,;]/)).map(e=>e.trim().toLowerCase()).filter(Boolean))];l.push({page:u,quote:d,color:w(S(c,`couleur`,`color`),t),note:f,tags:m})}),a||s?u.push({fichier:a,reference:s,passages:l}):n.push(`Lecture ${r+1} : ni « fichier » ni « reference ».`)}),{readings:u,errors:n}}function E(e,t){let n=new Set(t.map(e=>e.id));if(e.reference&&n.has(e.reference))return e.reference;let i=r(e.fichier).toLowerCase();if(i){let e=t.find(e=>e.fichierPdf.trim()&&r(e.fichierPdf).toLowerCase()===i);if(e)return e.id}let a=/\bBIB-(\d{3,})/i.exec(e.fichier)?.[1];if(a&&n.has(`BIB-${a}`))return`BIB-${a}`;let o=i.replace(/\.pdf$/,``);return t.filter(e=>e.cle.length>=5&&o.includes(e.cle.toLowerCase())).sort((e,t)=>t.cle.length-e.cle.length)[0]?.id??null}function D(e){let t=`${e.page}|${k(e.quote)||k(e.note)}`,n=0x811c9dc5;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619)>>>0;return`ia${n.toString(16).padStart(8,`0`)}`}function O(t,n,r){let i=new Set([...t.annotations.map(e=>e.id),...t.removed??[]]),a=[];for(let e of n){let t=D(e);i.has(t)||(i.add(t),a.push({id:t,kind:e.quote?`surlignage`:`note`,page:e.page,color:e.color,quote:e.quote,note:e.note,tags:e.tags,boxes:[],created:r,modified:r}))}return{doc:a.length?{...t,annotations:[...t.annotations,...a].sort(e)}:t,added:a.length}}function k(e){return e.replace(/ﬁ/g,`fi`).replace(/ﬂ/g,`fl`).replace(/ﬀ/g,`ff`).replace(/ﬃ/g,`ffi`).replace(/ﬄ/g,`ffl`).normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[^a-z0-9]/g,``)}var A=e=>Math.round(Math.min(1,Math.max(0,e))*1e4)/1e4;function j(e,t,n){let r=k(n);if(r.length<8)return null;let i=``,a=[];e.items.forEach((e,t)=>{let n=e.str??``;for(let e=0;e<n.length;e++){let r=k(n[e]);for(let n of r)i+=n,a.push([t,e])}});let o=i.indexOf(r),s=o+r.length-1;if(o<0){let e=Math.min(30,Math.floor(r.length/3)),t=i.indexOf(r.slice(0,e)),n=t<0?-1:i.indexOf(r.slice(-e),t+e);if(t<0||n<0||n+e-t>r.length*1.3+10)return null;[o,s]=[t,n+e-1]}let c=new Map;for(let e=o;e<=s;e++){let[t,n]=a[e],r=c.get(t);c.set(t,r?[Math.min(r[0],n),Math.max(r[1],n)]:[n,n])}let[l,u,d,f]=t,p=d-l||1,m=f-u||1,h=[];for(let[t,[n,r]]of[...c].sort((e,t)=>e[0]-t[0])){let i=e.items[t],a=(i.str??``).length||1,o=i.transform[4],s=i.transform[5],c=i.height||Math.abs(i.transform[3]??10),l=o+i.width*n/a,u=o+i.width*(r+1)/a,d=h.find(e=>Math.abs(e.y-s)<c*.5);d?[d.x1,d.x2,d.top,d.bottom]=[Math.min(d.x1,l),Math.max(d.x2,u),Math.max(d.top,s+c*.85),Math.min(d.bottom,s-c*.25)]:h.push({y:s,x1:l,x2:u,top:s+c*.85,bottom:s-c*.25})}let g=h.sort((e,t)=>t.y-e.y).map(e=>[A((e.x1-l)/p),A((f-e.top)/m),A((e.x2-e.x1)/p),A((e.top-e.bottom)/m)]).filter(e=>e[2]>0&&e[3]>0);return g.length?g:null}async function M(t,n){let r=n.annotations.filter(e=>!e.boxes.length);if(!r.length)return{doc:n,placed:0,missed:0};let i=new Map,a=async e=>{if(!i.has(e)){let n=await t.getPage(e);i.set(e,{content:await n.getTextContent(),view:n.view})}return i.get(e)},o=new Map,s=0,c=0;for(let e of r){if(e.kind===`note`||!e.quote){let n=Math.min(t.numPages,Math.max(1,e.page));o.set(e.id,{page:n,boxes:[[.02,A(.06+.035*(c++%20)),0,0]]});continue}let n=[e.page,e.page-1,e.page+1,...Array.from({length:t.numPages},(e,t)=>t+1)].filter((e,n,r)=>e>=1&&e<=t.numPages&&r.indexOf(e)===n),r=null;for(let t of n){let{content:n,view:i}=await a(t),o=j(n,i,e.quote);if(o){r={page:t,boxes:o};break}}r?o.set(e.id,r):s++}if(!o.size)return{doc:n,placed:0,missed:s};let l=n.annotations.map(e=>o.has(e.id)?{...e,...o.get(e.id)}:e).sort(e),u=r.filter(e=>e.quote&&e.kind!==`note`&&o.has(e.id)).length;return{doc:{...n,annotations:l},placed:u,missed:s}}export{E as a,T as i,v as n,g as o,M as r,O as t};