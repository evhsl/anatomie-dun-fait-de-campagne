/* Ouverture éditoriale — « Quand les faits divers entrent en campagne »
   Chaque élément graphique est un calque indépendant défini ci-dessous.
   Positions en % de l'écran : d = desktop [x, y, largeur, hauteur|null, rotation°], m = mobile (null = masqué sur mobile).
   Pour ajouter une photo sourcée : renseigner `photo: "chemin/vers/image.jpg"` (traitée en noir et blanc + trame). */
(() => {
const DONNEES = {
  // Coupures initiales — titres réels (corpus, M.une). Ordre = ordre d'apparition.
  une: [
    { media:"La Dépêche", date:"2026-05-30", grand:true, titre:"Disparition à Fleurance : une jeune adolescente de 11 ans introuvable depuis vendredi, l’inquiétude grandit dans la ville", url:"https://www.ladepeche.fr/2026/05/30/disparition-a-fleurance-une-jeune-adolescente-de-11-ans-introuvable-depuis-vendredi-linquietude-grandit-dans-la-ville-13395489.php",
      d:[32.5,45,22,null,-2.2], m:[4,47,64,null,-2] },
    { media:"CNews", date:"2026-02-13", titre:"Sciences Po Lyon : un jeune homme en état de mort cérébrale après avoir été roué de coups", url:"https://www.cnews.fr/faits-divers/2026-02-13/sciences-po-lyon-un-jeune-homme-en-etat-de-mort-cerebrale-apres-avoir-ete",
      d:[46,62,17.5,null,1.6], m:[36,60,60,null,2.2] },
    { media:"franceinfo", date:"2026-04-20", titre:"Disparition de Manon Relandeau : son conjoint en fuite à l'étranger ?", url:"https://www.franceinfo.fr/faits-divers/disparition-de-manon-relandeau-son-conjoint-en-fuite-a-l-etranger_7952162.html",
      d:[30.5,74,14.5,null,2.6], m:null },
    { media:"La Dépêche", date:"2026-06-23", titre:"Victime d’une rixe, un mineur découvert inconscient sur un chantier à Narbonne, l’adolescent entre la vie et la mort", url:"https://www.ladepeche.fr/2026/06/23/victime-dune-rixe-un-mineur-decouvert-inconscient-sur-un-chantier-a-narbonne-ladolescent-entre-la-vie-et-la-mort-13422150.php",
      d:[45.5,81,16,null,-1.4], m:null },
  ],
  // Multiplication au défilement — les 13 articles du 31 mai (M.lendemain), titres réels.
  lendemain: [
    ["La Dépêche","Disparition de Lyhanna à Fleurance : après plus d'une journée de recherches, la fillette de 11 ans restait introuvable ce samedi soir"],
    ["franceinfo","Une fillette de 11 ans portée disparue dans le Gers"],
    ["Midi Libre","Disparition de Lyhanna, 11 ans : la collégienne vue dans la voiture d’un homme, il dit l’avoir déposée près d’une piscine en Occitanie"],
    ["Le Figaro","Dans le Gers, un homme en garde à vue après la disparition d'une enfant de 11 ans"],
    ["La Dépêche","Disparition de Lyhanna à Fleurance : plus de 400 bénévoles mobilisés pour retrouver la jeune collégienne de 11 ans"],
    ["Le Monde","Disparition de Lyhanna dans le Gers : un homme en garde à vue suspecté de l’enlèvement, la fille de 11 ans toujours recherchée"],
    ["France 24","Mobilisation pour retrouver Lyhanna, 11 ans, disparue dans le Gers"],
    ["BFMTV","Sortie du collège vendredi, suspect déféré... Ce que l'on sait sur la disparition de Lyhanna, 10 ans, dans..."],
    ["franceinfo","Disparition d'une fillette de 11 ans dans le Gers : un individu a été placé en garde à vue"],
    ["Midi Libre","Disparition de Lyhanna, 11 ans : recherches dans une rivière, suspect de 41 ans en garde à vue… Le point sur l’enquête dans le Gers"],
    ["La Dépêche","Disparition de Lyhanna à Fleurance : un suspect en garde à vue, une enquête ouverte pour enlèvement et séquestration, la fillette toujours introuvable"],
    ["franceinfo","Lyhanna, une collégienne de 11 ans, est portée disparue à Fleurance dans le Gers, une battue citoyenne organisée"],
    ["La Dépêche","Disparition de Lyhanna à Fleurance : ce que l’on sait de l’enquête, alors que la fillette reste introuvable ce lundi matin"],
  ],
  lendemainMobile: 9,
  // Personnalités : les 6 premières du classement « acteurs » (articles associés, toutes affaires confondues).
  // tard = n'entrent qu'au défilement (phase politique). dir = direction d'entrée.
  acteurs: [
    // Au premier plan : les 4 personnes qualifiées « candidat à la présidentielle » dans le relevé des interventions sur l'affaire Lyhanna.
    { nom:"Édouard Philippe",     label:"", photo:"images/philippe.jpg",  dir:[1,0],  d:[63.5,3,23,61],  m:[44,33,56,38] },
    { nom:"Bruno Retailleau",     label:"", photo:"images/retailleau.jpg",dir:[0,-1], d:[83,19,18,48],   m:[0,37,44,29] },
    { nom:"Dominique de Villepin",label:"", photo:"images/villepin.jpg",  dir:[0,1],  d:[49,43,17,53],   m:[26,60,44,32], mtard:true },
    { nom:"Jean-Luc Mélenchon",   label:"", photo:"images/melenchon.jpg", dir:[1,1],  d:[80.5,57,19,43], m:[60,64,40,30], mtard:true },
    // Au défilement, en second plan : l'exécutif.
    { nom:"Emmanuel Macron",      label:"",   photo:"images/macron.jpg",    dir:[1,0],  d:[57.5,60,13,40], m:null, tard:true },
    { nom:"Sébastien Lecornu",    label:"",             photo:"images/lecornu.jpg",   dir:[1,0],  d:[69.5,66,12,34], m:null, tard:true },
    { nom:"Laurent Nuñez",        label:"",      photo:"images/nunez.jpg",  dir:[1,0],  d:[36,58,12,34],   m:null, tard:true },
  ],
  // Photographies du travail journalistique (jamais de victimes ni de scènes de crime).
  medias: [
    { legende:"Cadreur de télévision, caméra à l’épaule", photo:"images/cameraman.jpg", ia:true, d:[0,50,23,50,0],   m:[0,72,50,28,0] },
    { legende:"Micros tendus lors d’un point presse", photo:"images/micros.jpg", ia:true, d:[16.5,66,16,34,1.5], m:[50,76,50,24,-1] },
    { legende:"Journaliste en duplex", photo:"images/duplex.jpg", ia:true, d:[25,46.5,11,20,-2], m:null },
  ],
  aplats: [
    { type:"plein", d:[70,-14,14,132,16], m:[62,24,22,84,16] },
    { type:"trame", d:[57,46,21,34,-5],   m:[0,55,46,16,-4] },
    { type:"plein", d:[38,91,21,3.6,-2],  m:null },
    { type:"trame", d:[88,-1,12,21,4],    m:null },
  ],
  // Compteur : chiffres tirés des textes de la séquence 3 (seuils = progression du défilement 0–1)
  compteur: [
    { p:0,  n:"",      t:"", politique:true },
  ],
};

const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const date=s=>{const[a,m,j]=s.split("-");return `${+j} ${MOIS[m-1]} ${a}`;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function rng(seed){let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280;};}
// contour déchiré : clip-path polygon aléatoire mais stable
function torn(seed,ay=2.4,ax=1.2,n=16){const r=rng(seed),p=[];
  for(let i=0;i<=n;i++)p.push([i/n*100,r()*ay]);
  for(let i=1;i<n;i++)p.push([100-r()*ax,i/n*100]);
  for(let i=n;i>=0;i--)p.push([i/n*100,100-r()*ay]);
  for(let i=n-1;i>0;i--)p.push([r()*ax,i/n*100]);
  return "polygon("+p.map(([x,y])=>x.toFixed(2)+"% "+y.toFixed(2)+"%").join(",")+")";}

const section=document.getElementById("ouverture");
const scene=document.getElementById("ov-scene");
const calques=document.getElementById("ov-calques");
document.documentElement.classList.add("ov-sx-masque","ov-actif");

function couche(cls,d,m,depth,inner,extra=""){
  const l=document.createElement("div");
  l.className=`ov-l ${cls}${m?"":" ov-sans-m"} ${extra}`;
  const v=(k,a)=>{ if(!a)return; l.style.setProperty(`--${k}x`,a[0]+"%");l.style.setProperty(`--${k}y`,a[1]+"%");l.style.setProperty(`--${k}w`,a[2]+"%");
    if(a[3]!=null)l.style.setProperty(`--${k}h`,a[3]+"%"); if(a[4])l.style.setProperty(`--${k}r`,a[4]+"deg"); };
  v("",d); v("m",m);
  l.dataset.depth=depth;
  l.innerHTML=`<div class="ov-m"><div class="ov-c">${inner}</div></div>`;
  calques.appendChild(l); return l;
}
const coupure=(c,seed)=>`<a class="ov-coupure${c.grand?" ov-grand":""}" href="${esc(c.url||"#")}" target="_blank" rel="noopener" style="--torn:${torn(seed)}" ${c.url?"":'tabindex="-1" aria-hidden="true"'}>
  <span class="ov-ombre"></span><span class="ov-papier"><span class="ov-cp-media">${esc(c.media)}${c.date?`<i>${date(c.date)}</i>`:""}</span>
  <span class="ov-cp-titre">${esc(c.titre)}</span><span class="ov-cp-lignes" aria-hidden="true"></span></span></a>`;
const imgOuPh=(photo,alt)=>photo?`<img src="${esc(photo)}" alt="${esc(alt)}" loading="eager"><span class="ov-trame"></span>`:`<span class="ov-ph"></span>`;

// construction
const L={aplats:[],medias:[],acteurs:[],une:[],extras:[]};
DONNEES.aplats.forEach((a,i)=>L.aplats.push(couche("z-aplat",a.d,a.m,.35,`<div class="ov-aplat ov-aplat-${a.type}" style="--torn:${torn(40+i,1.6,2.2,12)}"></div>`)));
DONNEES.medias.forEach((p,i)=>L.medias.push(couche("z-media",p.d,p.m,.22,
  `<div class="ov-photo" aria-hidden="${p.photo?"false":"true"}"><span class="ov-ombre" style="--torn:${torn(60+i,1.8,1.4)}"></span><div class="ov-photo-papier" style="--torn:${torn(60+i,1.8,1.4)}"><div class="ov-photo-img">${imgOuPh(p.photo,p.legende)}</div></div>${p.photo?(p.ia?`<span class="ov-etiquette ov-etiquette-ia">Illustration générée par IA</span>`:""):`<span class="ov-etiquette">Photo à sourcer · ${esc(p.legende)}</span>`}</div>`)));
DONNEES.acteurs.forEach((a,i)=>{const l=couche("z-portrait",a.d,a.m,.3,
  `<div class="ov-portrait">${a.photo?`<span class="ov-ombre" style="--torn:${torn(80+i,1.4,1.6)}"></span><div class="ov-portrait-cadre" style="--torn:${torn(80+i,1.4,1.6)}"><img src="${esc(a.photo)}" alt="${esc(a.nom)}"><span class="ov-trame"></span></div>`:`<span class="ov-sil" aria-hidden="true"></span><span class="ov-etiquette" aria-hidden="true">Portrait à sourcer</span>`}
   <span class="ov-nom"><b>${esc(a.nom)}</b>${a.label?`<i>${esc(a.label)}</i>`:""}</span></div>`,
  `${a.tard?"ov-tard-d":""} ${a.mtard?"ov-tard-m":""}`); l._a=a; L.acteurs.push(l);});
DONNEES.une.forEach((c,i)=>L.une.push(couche("z-une",c.d,c.m,.5,coupure(c,10+i))));
{const r=rng(7);
 DONNEES.lendemain.forEach(([media,titre],i)=>{
  const d=[19+r()*42,25+r()*60,12.5,null,(r()-.5)*9], m=i<DONNEES.lendemainMobile?[2+r()*50,38+r()*48,46,null,(r()-.5)*8]:null;
  L.extras.push(couche("z-extra",d,m,.7,coupure({media,titre,date:"2026-05-31"},100+i),"ov-extra"));
 });}
const frag=(cls,html,depth=.15)=>{const f=document.createElement("div");f.className="ov-frag z-frag "+cls;f.dataset.depth=depth;f.innerHTML=html;calques.appendChild(f);return f;};
const F=[ frag("ov-corpus","Corpus : 15 médias, janvier – octobre 2026",.1),
  frag("ov-legende","Titres réels",.4) ];
const cpt=frag("ov-compteur",`<b class="ov-cpt-n"></b><span class="ov-cpt-t"></span>`,.2);
cpt.setAttribute("aria-live","polite");
let etape=-1;
function compteur(p){let k=0;DONNEES.compteur.forEach((c,i)=>{if(p>=c.p)k=i;});if(k===etape)return;
  const c=DONNEES.compteur[k],first=etape<0;etape=k;
  const apply=()=>{cpt.querySelector(".ov-cpt-n").textContent=c.n;cpt.querySelector(".ov-cpt-t").textContent=c.t;cpt.classList.toggle("ov-politique",!!c.politique);cpt.classList.remove("ov-swap");};
  if(first)return apply(); cpt.classList.add("ov-swap"); clearTimeout(cpt._t); cpt._t=setTimeout(apply,280);}
compteur(0);
cpt.style.opacity=0;
if(!DONNEES.compteur.some(c=>c.n||c.t))cpt.style.display="none";

const titreL=scene.querySelector(".ov-titre-l"), chapo=scene.querySelector(".ov-chapo"), hint=scene.querySelector(".ov-hint"), pin=section.querySelector(".ov-pin");

function statique(){
  section.classList.add("ov-statique","ov-pret");
  pin.appendChild(chapo);
  document.documentElement.classList.remove("ov-actif");
}
if(!window.gsap||!window.ScrollTrigger){statique();return;}
gsap.registerPlugin(ScrollTrigger);

const mm=gsap.matchMedia();
let introJouee=false;
mm.add({desk:"(min-width:821px)",mob:"(max-width:820px)",reduce:"(prefers-reduced-motion: reduce)"},ctx=>{
  const{mob,reduce}=ctx.conditions;
  if(reduce){statique();return()=>{section.classList.remove("ov-statique");scene.appendChild(chapo);};}
  section.classList.add("ov-pret");
  const W=()=>innerWidth,H=()=>innerHeight;
  const visible=l=>getComputedStyle(l).display!=="none";
  const tard=l=>l.classList.contains(mob?"ov-tard-m":"ov-tard-d");
  const mc=l=>l.querySelector(".ov-c"), mm_=l=>l.querySelector(".ov-m");
  const portraitsBase=L.acteurs.filter(l=>visible(l)&&!tard(l)), portraitsTard=L.acteurs.filter(l=>visible(l)&&tard(l));
  const medias=L.medias.filter(visible), une=L.une.filter(visible), extras=L.extras.filter(visible), aplats=L.aplats.filter(visible);

  /* — 1. ouverture au chargement — */
  const intro=gsap.timeline({defaults:{ease:"power3.out"}});
  intro.from(scene.querySelector(".ov-fond"),{opacity:0,duration:.9})
    .from(titreL.querySelectorAll(".ov-ligne"),{yPercent:112,duration:1.3,stagger:.16,onComplete:()=>titreL.querySelector(".ov-titre").classList.add("ov-libre")},.15)
    .from(titreL.querySelector(".ov-bande"),{scaleX:0,duration:1.2,ease:"power2.inOut"},.5)
    .fromTo(aplats.map(mc),{clipPath:"inset(0% 100% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:1.3,stagger:.14,ease:"power2.inOut"},.6)
    .from(portraitsBase.map(mc),{x:i=>portraitsBase[i]._a.dir[0]*W()*.22,y:i=>portraitsBase[i]._a.dir[1]*H()*.35,opacity:0,duration:1.7,stagger:.18},.8)
    .fromTo(medias.map(mc),{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:1.4,stagger:.2,ease:"power2.inOut"},1.05)
    .from(medias.map(l=>l.querySelector(".ov-photo-img")),{scale:1.25,duration:2.4,stagger:.2,ease:"power2.out"},1.05)
    .from(une.map(mc),{y:-36,rotation:4,opacity:0,duration:1.1,stagger:.24},1.6)
    .from(F,{opacity:0,y:10,duration:.9,stagger:.1},2.2)
    .call(()=>hint.classList.add("ov-hint-on"),null,3);
  if(introJouee){intro.progress(1);titreL.querySelector(".ov-titre").classList.add("ov-libre");}
  introJouee=true;

  /* — 2. défilement : le fait divers devient médiatique, puis politique — */
  gsap.set(portraitsTard.map(mm_),{opacity:0});
  gsap.set(extras.map(mc),{opacity:0});
  const sh=mob?{x:0,y:()=>-H()*.02}:{x:()=>-W()*.07,y:0};
  const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:section,start:"top top",end:"bottom bottom",scrub:.9,invalidateOnRefresh:true,
    onUpdate:s=>{compteur(s.progress);hint.classList.toggle("ov-cache",s.progress>.015);document.documentElement.classList.toggle("ov-actif",s.progress<.9);}}});
  // parallaxe continue : chaque calque à sa vitesse
  [...calques.querySelectorAll("[data-depth]"),titreL].forEach(l=>tl.to(l,{y:()=>-(+l.dataset.depth)*H()*.32,duration:10},0));
  // A. multiplication des coupures (0.3 → 4.3)
  extras.forEach((l,i)=>tl.fromTo(mc(l),{opacity:0,y:-30,rotation:6,clipPath:"inset(0% 0% 100% 0%)"},{opacity:1,y:0,rotation:0,clipPath:"inset(0% 0% 0% 0%)",duration:.7,ease:"power2.out"},.3+i*(4/extras.length)));
  tl.to(une.map(mm_),{scale:.94,duration:3,ease:"power1.inOut"},1);
  // B. retrait du journalistique, avancée du politique (4.6 → 7)
  tl.to(medias.map(mm_),{xPercent:mob?0:-14,yPercent:mob?14:0,scale:.84,opacity:.16,duration:2,stagger:.12,ease:"power2.inOut"},4.6)
    .to([...une,...extras].map(mm_),{x:()=>mob?0:-W()*.09,y:()=>mob?H()*.04:0,scale:.86,opacity:.24,duration:2,stagger:.02,ease:"power2.inOut"},4.7)
    .to(aplats.map(mm_),{x:sh.x,y:sh.y,scale:1.22,duration:2.2,ease:"power2.inOut"},4.6)
    .to(portraitsBase.map(mm_),{x:sh.x,y:sh.y,scale:1.07,duration:2.2,ease:"power2.inOut"},4.8);
  portraitsTard.forEach((l,i)=>tl.fromTo(mm_(l),{opacity:0,x:()=>W()*.1,y:()=>mob?H()*.06:0},{opacity:1,x:sh.x,y:sh.y,duration:1.8,ease:"power2.out"},5.2+i*.25));
  tl.to([...portraitsBase,...portraitsTard].map(l=>l.querySelector(".ov-nom")),{opacity:1,y:0,duration:.8,stagger:.14,ease:"power2.out"},5.6)
    .to(F,{opacity:.25,duration:1},5)
    .fromTo(cpt,{opacity:0,y:12},{opacity:1,y:0,duration:1,ease:"power2.out"},4.8);
  // C. dégagement et chapô (7.2 → 10)
  const sortie=[...medias,...une,...extras];
  tl.to(sortie.map(mm_),{y:()=>-H()*.5,opacity:0,duration:1.6,stagger:.015,ease:"power2.in"},7.2)
    .to([...portraitsBase,...portraitsTard].map(mm_),{y:()=>-H()*.6,opacity:0,duration:1.6,stagger:.08,ease:"power2.in"},7.4)
    .to(aplats.map(mm_),{y:()=>-H()*.5,opacity:0,duration:1.6,stagger:.06,ease:"power2.in"},7.3)
    .to([...F,cpt],{opacity:0,duration:.8},7.2)
    .to(titreL.querySelector(".ov-m"),{scale:mob?.78:.6,duration:1.8,ease:"power2.inOut"},7.4)
    .to(scene,{backgroundColor:"#FAF8F4",duration:1.6},7.6)
    .to(scene.querySelector(".ov-fond"),{opacity:.35,duration:1.6},7.6)
    .fromTo(chapo,{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:1.2,ease:"power2.out"},8.3)
    .to({},{duration:.5},9.5);
  window.__ovTl=tl;
  return()=>{};
});
})();
