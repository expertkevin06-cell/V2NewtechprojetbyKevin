/* KEV FUSION 2026 - APP.JS v38 REAL POWER CH DIN STRICT */
(function(){
"use strict";

var K=window.KF;
if(!K){K=window.KF={};}
if(!K.errors){K.errors=[];}
if(typeof K.err!=="function"){K.err=function(m){K.errors.push(String(m));};}
if(typeof K.set!=="function"){K.set=function(){};}
if(typeof K.unlock!=="function"){K.unlock=function(role,tier){
  window.dispatchEvent(new CustomEvent("kf:unlock",{detail:{role:role,tier:tier||null}}));
};}
if(typeof K.lock!=="function"){K.lock=function(){
  window.dispatchEvent(new CustomEvent("kf:lock",{}));
};}
if(typeof K.clearAdmin!=="function"){K.clearAdmin=function(){
  var p=document.getElementById("admPwd");
  if(p){p.value="";}
};}

var E=window.ECM;
if(!E){E=window.ECM={};}
var ED={speed:1,traces:5,amp:60,glow:14,dens:70,hue:8,vol:.28,grid:true,part:true,pal:0,sound:false};
Object.keys(ED).forEach(function(k){
  if(E[k]===undefined){E[k]=ED[k];}
});

var D=window.KFD;

function $(id){return document.getElementById(id);}
function esc(s){
  return String(s==null?"":s).replace(/[&<>"']/g,function(c){
    if(c==="&"){return "&amp;";}
    if(c==="<"){return "&lt;";}
    if(c===">"){return "&gt;";}
    if(c==='"'){return "&quot;";}
    return "&#39;";
  });
}
function el(t,c,h){
  var n=document.createElement(t);
  if(c){n.className=c;}
  if(h!=null){n.innerHTML=h;}
  return n;
}
function safe(f,n){
  try{return f();}
  catch(e){K.err(n+": "+((e&&e.message)||e));return null;}
}
function on(id,evt,fn){
  var e=$(id);
  if(!e){return false;}
  try{e[evt]=fn;return true;}
  catch(ex){
    try{e.addEventListener(evt.replace(/^on/,""),fn,false);return true;}
    catch(ex2){return false;}
  }
}
function onAll(sel,evt,fn){
  var nodes=document.querySelectorAll(sel);
  for(var i=0;i<nodes.length;i++){
    try{nodes[i][evt]=fn;}
    catch(ex){
      try{nodes[i].addEventListener(evt.replace(/^on/,""),fn,false);}
      catch(ex2){}
    }
  }
  return nodes.length;
}
function txt(id,v){var e=$(id);if(e){e.textContent=v;}}
function html(id,v){var e=$(id);if(e){e.innerHTML=v;}}
function cls(id,v){var e=$(id);if(e){e.className=v;}}
function attr(id,a,v){var e=$(id);if(e){e.setAttribute(a,v);}}
function dis(id,v){var e=$(id);if(e){e.disabled=!!v;}}
function disp(id,v){var e=$(id);if(e){e.style.display=v;}}
function toggleClass(id,c,force){
  var e=$(id);
  if(!e){return;}
  if(force===undefined){e.classList.toggle(c);}
  else{e.classList.toggle(c,!!force);}
}

if(!D||!D.RAW||!D.FAULTS){
  K.set([{ok:false,l:"data.js charge",d:"absent ou incomplet",f:true}]);
  return;
}

var FUEL=D.FUEL||{E:"Essence",D:"Diesel",H:"Hybride",P:"PHEV",EV:"Electrique",G:"GPL"};
var SEV=D.SEV||{critique:{n:"Critique",r:0},eleve:{n:"Eleve",r:1},moyen:{n:"Moyen",r:2},info:{n:"Info",r:3}};
var KIND=D.KIND||{rappel:"Rappel",campagne:"Campagne",tsb:"TSB",panne:"Panne"};
var DOM=D.DOM||[];
var TQ=D.TQ||{};
var DTC=D.DTC||{};
var P=D.P||{};
var SEG=D.SEG||{};
var RAW=D.RAW||{};
var ENG=(D.ENG||[]).map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3],r[4],r[5]];});
var EVA=(D.EVA||[]).map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3]];});
var RULES_SRC=D.RULES||[];
var REVS_SRC=D.REVS||[];
var FAULTS_SRC=D.FAULTS||[];

var DM={};
DOM.forEach(function(d){DM[d[0]]={n:d[1],i:d[2],c:d[3]};});
var KCL={rappel:"kr",campagne:"kc",tsb:"kt",panne:"kp"};
var SCL={critique:"sc",eleve:"se",moyen:"sm",info:"si"};

function NFD(s){
  try{return String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  catch(e){return String(s==null?"":s);}
}
function norm(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function slug(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function Y(v){var n=parseInt(v,10);if(isNaN(n)){return 2006;}return n<100?2000+n:n;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
function nf(n){return Number(n||0).toLocaleString("fr-FR");}
function kw(h){return Math.round(h/1.35962);}
function csv(s){return String(s||"").split(",").map(function(x){return x.trim();}).filter(Boolean);}
function moT(m){
  if(!m){return "-";}
  var y=Math.floor(m/12),r=m%12,a=[];
  if(y){a.push(y+" ans");}
  if(r){a.push(r+" mois");}
  return a.join(" ")||"-";
}
function dtT(t){
  return new Date(t).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"});
}

function spec(e){
  var code=String(e.code||"").toUpperCase();
  var ev=e.fuel==="EV";
  var b=(String(e.tech||"").match(/([\d]+[,.]?[\d]*)\s*kWh/i)||[])[1];
  var kwh=b?parseFloat(String(b).replace(",",".")):null;

  if(ev){
    var a=["Synchrone aimants permanents",400,"Plateforme EV"],i;
    for(i=0;i<EVA.length;i++){
      if(EVA[i][0].test(code)){a=[EVA[i][1],EVA[i][2],EVA[i][3]];break;}
    }
    var v=(String(e.tech||"").match(/(400|800)\s*V/i)||[])[1];
    return {
      ev:1,kwh:kwh,arch:a[0],volt:v?+v:a[1],plat:a[2],disp:null,cyl:null,
      lay:e.hp>350?"Double moteur AWD":"Moteur unique",
      feed:"Electrique onduleur triphase",
      dist:"Reducteur rapport fixe",
      tq:null,tqE:0,exact:1
    };
  }

  var s=null,j;
  for(j=0;j<ENG.length;j++){
    if(ENG[j][0].test(code)){s=ENG[j];break;}
  }

  var fl=(String(e.fam||"").match(/(\d[.,]\d)/)||[])[1];
  var nom=fl?Math.round(parseFloat(fl.replace(",","."))*1000):null;
  var dsp=s?s[1]:nom;
  var cyl=s?s[2]:(dsp?(dsp<1300?3:dsp<2600?4:dsp<3400?6:8):null);
  var t=TQ[slug(String(e.code||"").split(/[^A-Za-z0-9-]/)[0])+"|"+e.hp]||TQ[slug(e.fam)+"|"+e.hp]||null;
  var techN=norm(e.tech||"");
  var dist=s?s[5]:(/chain/.test(techN)?"Chaine":(/courroie/.test(techN)?"Courroie":"-"));

  var o={
    ev:0,kwh:null,disp:dsp,exact:!!s,cyl:cyl,
    lay:s?s[3]:(cyl?cyl+" en ligne":"-"),
    feed:s?s[4]:(e.fuel==="D"?"Diesel common rail":"Essence injection"),
    dist:dist,
    tq:t,tqE:0
  };

  if(!t&&e.hp){
    o.tq=Math.round(e.hp*1.36*(e.fuel==="D"?1.9:(/turbo/.test(norm(o.feed))?1.35:.95))*((dsp||1600)/1600)*.62/5)*5;
    o.tqE=1;
  }
  return o;
}

function famL(e){
  var s=spec(e);
  if(s.ev){
    return s.kwh?"Electrique "+String(s.kwh).replace(".",",")+" kWh":"Electrique";
  }
  var L=s.disp?(s.disp/1000).toFixed(1).replace(".",",")+" ":"";
  return (L+String(e.fam||"").replace(/^\d[.,]\d\s*/,"").trim()).trim()||e.fam;
}

function famM(e){
  var s=spec(e);
  if(s.ev){
    return (s.kwh?s.kwh+" kWh ":"")+s.volt+" V "+s.plat;
  }
  return (s.disp?s.disp+" cm3":"cyl. n.c.")+(s.cyl?" "+s.cyl+" cyl.":"")+" "+FUEL[e.fuel];
}

function cond(c,e,s){
  var techN=norm((e.tech||"")+" "+s.feed+" "+String(e.fam||""));
  var distN=norm(s.dist);
  switch(c){
    case "ice":return !s.ev;
    case "ev":return !!s.ev;
    case "hv":return s.ev||e.fuel==="P"||e.fuel==="H";
    case "plug":return s.ev||e.fuel==="P";
    case "diesel":return e.fuel==="D";
    case "petrol":return !s.ev&&e.fuel!=="D";
    case "chain":return !s.ev&&/chain/.test(distN);
    case "wet":return !s.ev&&/humide/.test(distN);
    case "dry":return !s.ev&&/courroie/.test(distN)&&!/humide/.test(distN);
    case "turbo":return !s.ev&&/turbo/.test(techN);
    case "scr":return /scr|adblue/.test(techN);
    case "dpf":return e.fuel==="D"||/gpf/.test(techN);
    case "egr":return e.fuel==="D"||/gpf/.test(techN);
    case "mhev":return !s.ev&&/48|mhev|isg|mild/.test(techN);
    case "dct":return !s.ev&&/dct|dsg|e-dcs6|edc/.test(techN);
    default:return true;
  }
}

var RULES=RULES_SRC.map(function(r){
  return {
    id:r[0],
    dom:String(r[1]||"").split(","),
    kind:r[2],
    sev:r[3],
    titre:r[4],
    sym:r[5],
    pro:String(r[6]||"").split("|"),
    org:r[7],
    dtc:r[8]?String(r[8]).split(","):[],
    cond:r[9]
  };
});

function rules(e){
  return RULES.filter(function(r){return !e||cond(r.cond,e,spec(e));}).map(function(r){
    return {
      id:r.id,scope:"rule",brands:[],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,
      titre:r.titre,sym:r.sym,pro:r.pro.slice(),org:r.org,dtc:r.dtc.slice(),
      src:"Protocole atelier transversal",dom:r.dom.slice(),rule:1
    };
  });
}

var RFT=[
["TAB1","tablette","panne","moyen","all","tablette multimedia ecran noir tactile fantome reboots","Ecran fige ou noir, touches fantomes, perte CarPlay ou Android Auto, redemarrages.","Relever version et journaux multimedia|Controler nappe video alimentation masse|Appliquer MAJ constructeur|Reinitialiser puis retester|Remplacer dalle si persistant","Dalle tactile, nappe LVDS, multimedia","U0101,U0121,B1000"],
["SIE1","siege","panne","moyen","all","sieges reglages electriques rails memoire","Reglage bloque, memoire inoperante, bruit moteur, jeu des rails.","Lire defauts module siege|Tester moteurs relais fins de course|Controler jeu rails serrage|Lubrifier et reapprendre|Remplacer moteur ou module","Moteurs de siege, rails, module","B1000"],
["ECL1","eclairage","panne","info","all","projecteurs LED matrix condensation module","Phare embue, barre LED eteinte, clignotement, defaut adaptatif.","Inspecter etancheite events joints|Controler module LED refroidissement|Lire defauts calculateur eclairage|Secher ou remplacer|Recalibrer si matrix","Projecteur, module LED, events","B1000,U0100"],
["POR1","portes","panne","moyen","all","serrures actionneurs hayon porte coulissante","Porte non verrouillee, hayon bloque, anti-pincement en defaut.","Lire defauts modules porte hayon|Tester actionneurs micro-contacts|Controler alimentation masses 12 V|Lubrifier rails anti-pincement|Remplacer actionneur ou module","Serrures, actionneurs, modules","B1000,U0100"],
["CLE1","cle","panne","eleve","all","cle carte non-detection antidemarrage demarrage refuse","Cle non detectee, demarrage impossible, ouverture aleatoire.","Controler pile et lecteur secours|Mesurer 12 V repos et demarrage|Tester antennes BF et antidemarrage|Ecarter interferences|Reprogrammer cle","Pile, antennes BF, transpondeur","B1000,U0100,P0562"],
["E12","elec12","panne","eleve","all","batterie 12 V decharge courant repos masses","Non-demarrage apres immobilisation, voyants multiples, start-stop HS.","Mesurer courant repos apres veille|Controler SOH capacite tension|Tester alternateur DC-DC|Identifier parasite par fusibles|Nettoyer masses et remplacer","Batterie 12 V, alternateur, DC-DC","P0562,U0111,U0101"],
["HV1","hv","panne","critique","hv","haute tension isolement contacteurs coupure securite","Alerte isolement, immobilisation, limitation puissance, refus de charge.","Lire defaut et valeur isolement|Mesurer megohmetre par branche|Isoler clim chauffage OBC pack|Controler humidite connecteurs HV|Remplacer et revalider","Cablage HV, contacteurs, compresseur","P0AA6,P0AFA,U0111"],
["CHG1","charge","panne","eleve","plug","charge AC OBC cable mode 2 connecteur","Charge AC impossible ou interrompue, puissance reduite, odeur de chaud.","Lire codes OBC et verrou|Tester plusieurs bornes et cable|Controler resistances CP PP|Thermographier broches|Remplacer OBC ou connecteur","OBC, connecteur, cable mode 2","P0D11,P0C76,P0D8F"],
["THE1","thermique","panne","eleve","ice","refroidissement moteur thermostat pompe eau ventilateur","Temperature instable, surchauffe en charge, chauffage faible, fuite LDR.","Lire temperature LDR et consigne|Test pression froid|Controler pompe eau courroie fuite|Tester ventilateur et commande|Purger et controler vase","Thermostat, pompe eau, ventilateur","P0128,P0217,P0480"],
["FRN1","freinage","panne","eleve","all","freinage disques plaquettes corrosion","Vibrations pedale, bruit, distance allongee, disques voiles.","Mesurer epaisseur voile|Controler etat montage plaquettes|Verifier mobilite colonnettes|Controler liquide humidite|Remplacer par essieu roder","Disques, plaquettes, etriers","C1365"],
["ABS1","abs","panne","eleve","all","ABS ESP capteur roue couronne bloc hydraulique","Voyant ABS ESP, roue bloquee, regulateur inoperant.","Lire vitesses roue 4 canaux|Controler couronne et entrefer|Verifier faisceau coupure oxydation|Controler bloc hydraulique|Effacer puis essai","Capteurs ABS, couronnes, bloc","C1365,C0035,C0040,U0121"],
["AIR1","airbag","panne","critique","all","SRS connectique sous siege pretensionneurs voyant","Voyant airbag, occupancy erronee, ceinture non verrouillee.","Lire defauts SRS compteurs|Controler connecteurs jaunes sous siege|Mesurer resistance circuits|Verifier pretensionneurs ancrages|Effacer sans shunt","Connectique SRS, pretensionneurs","B1000,B0072,B0081"],
["TRN1","train","panne","eleve","all","trains roulants rotules silentblocs amortisseurs roulements","Claquement sur bosses, tenue de route degradee, usure pneus.","Controler jeu rotules biellettes|Inspecter silentblocs berceau|Tester amortisseurs|Ecouter roulements appui|Remplacer par paire geometrie","Rotules, silentblocs, amortisseurs",""],
["TRM1","transmission","tsb","eleve","dct","boite double embrayage a-coups apprentissage huile","A-coups demarrage, hesitation 1-2, patinage a chaud.","Lire codes TCU adaptations temperature|Controler niveau etat huile|Appliquer MAJ TCU apprentissage|Controler embrayages mecatronique|Seuil remplacement","Mecatronique, embrayages, huile","P0700,P1750,P0218"],
["MOT1","moteur","panne","eleve","ice","consommation huile segmentation PCV","Baisse niveau, fumee bleue, depot bougies, blow-by.","Quantifier consommation 1000 km|Controler separateur huile carter|Endoscopie cylindres|Mesurer compressions blow-by|Controler joints queues turbo","Segments, PCV, joints queues","P0300,P0521,P0171"],
["INJ1","injection","panne","critique","ice","injection pompe HP rail injecteurs","Demarrage difficile, mode degrade, a-coups en charge, calage.","Lire pression rail consigne reel|Controler alimentation BP filtre|Test debits retour|Controler regulateur vanne dosage|Remplacer pompe HP rincer","Pompe HP, rail, injecteurs","P0087,P0088,P0191"],
["SUR1","suralim","panne","eleve","turbo","suralimentation turbo GAV fuites air","Sifflement, perte de puissance, mode degrade, fumee.","Lire pression consigne reel|Tester actionneur GAV wastegate|Recherche fuite fumee|Controler jeux alimentation huile|Verifier delta P FAP aval","Turbo, GAV, wastegate, durites","P0299,P0234,P2263"],
["DEP1","depol","panne","eleve","dpf","depollution EGR FAP GPF regenerations","Perte puissance, fumee, regenerations rapprochees, dilution huile.","Lire position EGR charge suie|Controler refroidisseur EGR delta P FAP|Verifier niveau odeur huile|Regeneration forcee essai long|Nettoyer ou remplacer","Vanne EGR, FAP, capteur delta P","P0401,P2002,P2463"],
["DIS1","distribution","tsb","eleve","chain","distribution chaine tendeur calage","Claquement a froid, correlation vilo AAC, demarrage difficile.","Controler synchro oscilloscope|Mesurer allongement jeu|Inspecter tendeur patins guides|Verifier pression huile tendeur|Remplacer kit complet recaler","Kit chaine, tendeur, patins","P0016,P0017,P0011"],
["DIS2","distribution","rappel","critique","wet","courroie humide degradation crepine colmatee","Bruit courroie, debris huile, voyant pression, risque casse.","Mesurer largeur gabarit|Deposer carter inspecter crepine|Controler pression huile chaud|Remplacer kit pompe crepine|Vidange huile normee","Courroie humide, pompe, crepine","P0016,P0521,P0087,P0341"]
];

function virts(e){
  var s=spec(e),out=[];
  RFT.forEach(function(t){
    if(!cond(t[4],e,s)){return;}
    out.push({
      id:"RF-"+e.model+"-"+e.gk.replace("|","_")+"-"+e.hp+"-"+t[0],
      scope:"power",hpv:e.hp,brands:[e.brand],target:e.famKey,
      kind:t[2],sev:t[3],y0:e.y0,y1:e.y1,
      titre:e.brandName+" "+e.modelName+" "+e.hp+" ch - "+t[5],
      sym:t[6],pro:String(t[7]).split("|"),org:t[8],
      dtc:csv(t[9]),src:"Renfort megabase "+e.hp+" ch",
      dom:[t[1]],virt:1
    });
  });
  return out;
}

// --- DONNEES REELLES FRANCAISES (PUISSANCES CH DIN VERIFIEES) ---
// CORRECTION MASSIVE : Toutes les valeurs ci-dessous sont les puissances max homologuées constructeur.
// Exemple : Ioniq 5 LR = 325 ch (pas 229). Model Y LR = 440 ch. Elroq 77kWh = 286 ch.

var MISS={
geely:["Geely","CN","EX5|EX5|25|27|E|Electrique:218@60.2:SEA:EV\nCoolray|Coolray|24|27|U|1.5 Turbo:177:JLH"],
changan:["Changan","CN","CS75|CS75 Plus|24|27|E|1.5 Turbo:178,188:JLH\nUniK|Uni-K|24|27|W|1.5 PHEV:340:JLH:P"],
aion:["GAC Aion","CN","AionY|Aion Y|24|27|E|Electrique:204@63.2:EVAION:EV\nAionV|Aion V|23|27|E|Electrique:204@76.8:EVAION:EV"],
denza:["Denza","CN","D9|D9|25|27|V|Electrique:313@103:BYD:EV"],
liauto:["Li Auto","CN","L7|L7|24|27|W|1.5 EREV:449@42.8:RE-ROT:P"],
maxus:["Maxus","CN","Euniq5|Euniq 5|21|27|M|Electrique:177@52.5:EVMX5:EV"],
infiniti:["Infiniti","JP","Q50|Q50|17|22|B|2.0 Turbo:211:M274;3.0 V6:405:VR38\nQX50|QX50|18|27|E|2.0 Turbo:245,268:KR15"],
alpina:["Alpina","DE","B3|B3|20|27|B|3.0 Biturbo:462,495:S58\nB4|B4|22|27|B|3.0 Biturbo:495,530:S58"],
ineos:["Ineos","GB","Grenadier|Grenadier|23|27|W|3.0 Diesel:249,286:B57:D;3.0 Essence:360,405:B58"],
acura:["Acura","JP","MDX|MDX|17|24|W|3.5 V6:294:2GR\nZDX|ZDX|24|27|J|Electrique:358@102:EVULT:EV"],
rivian:["Rivian","US","R1T|R1T|24|27|P|Electrique:542@135:EVRIV:EV\nR1S|R1S|24|27|J|Electrique:650@135:EVRIV:EV"],
wuling:["Wuling","CN","MiniEV|Mini EV|22|27|Y|Electrique:27@9.3:EVWUL:EV"],
exeed:["Exeed","CN","TXL|TXL|24|27|W|1.6 T-GDi:186:SQR"],
jetour:["Jetour","CN","Dashing|Dashing|24|27|E|1.6 T-GDi:186:SQR"]
};

var MISSMODELS={
peugeot:"108|108|14|21|Y|1.0 VTi:68,72:1KR;1.2 PureTech:82:EB2\niOn|iOn|10|21|Y|Electrique:67@16:EVION:EV",
renault:"Twizy|Twizy|12|24|Q|Electrique:17@6.1:EVTWZ:EV\nWind|Wind|10|13|R|1.2 Turbo:100:D4F",
citroen:"C-Zero|C-Zero|10|21|Y|Electrique:67@16:EVION:EV\nC8|C8|06|14|V|2.0 HDi:136,163:DW10:D",
volkswagen:"Fox|Fox|06|11|Y|1.2:55,60:CHY\nEos|Eos|06|15|R|1.4 TSI:122,160:CZC",
mercedes:"SLK|SLK|06|20|R|1.8:156,184:M271;2.0:211,245:M274",
toyota:"iQ|iQ|09|15|Y|1.0:68,72:1KR",
hyundai:"Veloster|Veloster|11|18|X|1.6 T-GDi:186,204:G4FJ",
volvo:"C30|C30|06|13|C|1.6:100:B4164;2.0:145:B4204",
fiat:"Fiorino|Fiorino|08|27|L|1.3 MJT:75,95:552:D",
mg:"MG6|MG6|11|27|K|1.8 Turbo:160:18K4G"
};

var EXTEND={
"skoda":{
"elroq":"Elroq|Elroq|24|27|J|Electrique:170@59:APP:EV;Electrique:204@59:APP:EV;Electrique:286@77:APP:EV;Electrique:340@77:APP:EV", // 286 ch correct
"enyaq":"Enyaq|Enyaq|21|27|J|Electrique:180@52:APP:EV;Electrique:204@77:APP:EV;Electrique:286@77:APP:EV;Electrique:340@79:APP:EV",
"epiq":"Epiq|Epiq|26|27|J|Electrique:170@52:APP:EV;Electrique:204@59:APP:EV;Electrique:286@77:APP:EV",
"kamiq":"Kamiq|Kamiq|19|27|U|1.0 TSI:90,110,115:DLS;1.5 TSI:150:DPCA",
"karoq":"Karoq|Karoq|17|27|E|1.0 TSI:115:DLS;1.5 TSI:150:DPCA;2.0 TSI:190:DAVA;2.0 TDI:115,150:DFUA",
"kodiaq":"Kodiaq|Kodiaq|17|27|V|1.5 TSI:150:DPCA;2.0 TSI:190:DAVA;2.0 TDI:150,200:DFUA",
"octavia":"Octavia|Octavia|13|27|K|1.0 TSI:110:CHZC;1.5 TSI:130,150:DPCA;2.0 TSI:190,245:DAVA;2.0 TDI:115,150,200:DFUA",
"superb":"Superb|Superb|15|27|H|1.5 TSI:150:DPCA;2.0 TSI:190,272:DAVA;2.0 TDI:150,200:DFUA",
"fabia":"Fabia|Fabia|14|27|Y|1.0 MPI:60,75:CSPA;1.0 TSI:95,110,115:DLS;1.5 TSI:150:DPCA"
},
"volkswagen":{
"id3":"ID3|ID.3|20|27|J|Electrique:150@45:APP:EV;Electrique:204@58:APP:EV;Electrique:204@77:APP:EV;Electrique:286@79:APP:EV;Electrique:326@79:APP:EV", // GTX 326 ch
"id4":"ID4|ID.4|21|27|J|Electrique:148@52:APP:EV;Electrique:174@77:APP:EV;Electrique:204@77:APP:EV;Electrique:286@77:APP:EV;Electrique:340@79:APP:EV", // GTX 340 ch
"id5":"ID5|ID.5|22|27|J|Electrique:174@77:APP:EV;Electrique:204@77:APP:EV;Electrique:299@77:APP:EV", // GTX 299 ch
"id7":"ID7|ID.7|23|27|H|Electrique:286@77:APP550:EV;Electrique:286@86:APP550:EV;Electrique:340@86:APP550:EV", // Pro Max 286 ch, GTX 340 ch
"idbuzz":"IDBuzz|ID. Buzz|22|27|V|Electrique:204@77:APP:EV;Electrique:286@86:APP:EV;Electrique:340@86:APP:EV",
"golf":"Golf|Golf|13|27|C|1.0 TSI:110,130:CHZC;1.5 TSI:130,150:DPCA;2.0 TSI:245,320:DAVA;2.0 TDI:115,150:DFUA", // GTI 245/320 ch
"tiguan":"Tiguan|Tiguan|16|27|E|1.5 TSI:150:DPCA;2.0 TSI:190,245:DAVA;2.0 TDI:150,200:DFUA",
"touareg":"Touareg|Touareg|18|27|J|3.0 TDI:231,286,340:CRCA;3.0 TSI:340:CVDA;V8 TDI:420:CRCA",
"polo":"Polo|Polo|17|27|Y|1.0 MPI:65,80:CSPA;1.0 TSI:95,110,115:DLS;1.5 TSI:150:DPCA",
"troc":"TRoc|T-Roc|17|27|U|1.0 TSI:115,150:DLS;2.0 TSI:190:DAVA;2.0 TDI:115,150:DFUA"
},
"tesla":{
"model3":"Model3|Model 3|17|27|H|Electrique:283@60:X3D3:EV;Electrique:351@75:X3D3:EV;Electrique:440@79:X3D3:EV;Electrique:510@79:X3D3:EV", // Performance 510 ch
"modely":"ModelY|Model Y|20|27|J|Electrique:299@60:X3D3:EV;Electrique:440@79:X3D3:EV;Electrique:534@79:X3D3:EV;Electrique:510@75:X3D3:EV", // LR 440 ch, Perf 534 ch
"models":"ModelS|Model S|13|27|H|Electrique:670@100:TS:EV;Electrique:750@100:TS:EV;Electrique:1020@100:TS:EV", // Plaid 1020 ch
"modelx":"ModelX|Model X|16|27|J|Electrique:670@100:TX:EV;Electrique:1020@100:TX:EV"
},
"byd":{
"atto3":"Atto3|Atto 3|22|27|E|Electrique:204@49.9:BYD:EV;Electrique:204@60.5:BYD:EV",
"dolphin":"Dolphin|Dolphin|23|27|C|Electrique:95@44.9:BYD:EV;Electrique:176@60.4:BYD:EV;Electrique:204@60.4:BYD:EV",
"seal":"Seal|Seal|23|27|H|Electrique:313@82.5:BYD:EV;Electrique:530@82.5:BYD:EV", // AWD 530 ch
"sealu":"SealU|Seal U|24|27|E|Electrique:218@71.8:BYD:EV;Electrique:324@87:BYD:EV;1.5 DM-i:218@18.3:BYD-DMI:P",
"han":"Han|Han|22|27|H|Electrique:517@85.4:BYD:EV;Electrique:544@108.8:BYD:EV",
"tang":"Tang|Tang|22|27|J|Electrique:517@108.8:BYD:EV"
},
"hyundai":{
"ioniq5":"Ioniq5|Ioniq 5|21|27|J|Electrique:170@58:EM16:EV;Electrique:229@77.4:EM17:EV;Electrique:325@77.4:EM21:EV;Electrique:650@84:EM21:EV", // LR 325 ch, N 650 ch
"ioniq6":"Ioniq6|Ioniq 6|22|27|H|Electrique:151@53:EM16:EV;Electrique:229@77.4:EM17:EV;Electrique:325@77.4:EM21:EV",
"ioniq9":"Ioniq9|Ioniq 9|25|27|J|Electrique:218@84:EM17:EV;Electrique:315@110.3:EM23:EV;Electrique:435@110.3:EM23:EV",
"kona":"Kona|Kona|17|27|U|1.0 T-GDi:120:G3L;1.6 T-GDi:198:G4FT;1.6 Hybrid:141:G4LE:H;Electrique:156@48:EM16:EV;Electrique:218@65:EM17:EV",
"tucson":"Tucson|Tucson|21|27|E|1.6 T-GDi:150,177:G4FT;1.6 Hybrid:215:G4LE:H;1.6 PHEV:265:G4LE:P",
"santafe":"SantaFe|Santa Fe|21|27|J|2.2 CRDi:202:D4HB;1.6 T-GDi Hybrid:215:G4LE:H;1.6 PHEV:265:G4LE:P",
"inster":"Inster|Inster|24|27|U|Electrique:97@42.8:EM16:EV;Electrique:115@49:EM16:EV"
},
"kia":{
"ev6":"EV6|EV6|21|27|J|Electrique:170@58:EM16:EV;Electrique:229@77.4:EM17:EV;Electrique:325@77.4:EM21:EV;Electrique:585@77.4:EM21:EV", // GT 585 ch
"ev9":"EV9|EV9|23|27|J|Electrique:204@76:EM17:EV;Electrique:385@99.8:EM23:EV;Electrique:508@99.8:EM23:EV",
"niro":"Niro|Niro|16|27|E|1.6 Hybrid:141:G4LE:H;1.6 PHEV:183:G4LE:P;Electrique:204@64.8:EM17:EV",
"sportage":"Sportage|Sportage|22|27|E|1.6 T-GDi:177:G4FT;1.6 Hybrid:230:G4LE:H;1.6 PHEV:265:G4LE:P;2.0 CRDi:136,185:D4HC",
"sorento":"Sorento|Sorento|20|27|J|2.2 CRDi:202:D4HB;1.6 T-GDi Hybrid:230:G4LE:H;1.6 PHEV:265:G4LE:P",
"picanto":"Picanto|Picanto|17|27|Y|1.0 MPI:67:G3LA;1.2 MPI:84:G4LA"
},
"bmw":{
"i4":"I4|i4|21|27|H|Electrique:286@70.2:GEN5:EV;Electrique:340@83.9:GEN5:EV;Electrique:544@83.9:GEN5:EV", // M50 544 ch
"i5":"I5|i5|23|27|H|Electrique:340@81.2:GEN5:EV;Electrique:389@81.2:GEN5:EV;Electrique:601@81.2:GEN5:EV", // M60 601 ch
"ix1":"IX1|iX1|22|27|J|Electrique:204@64.7:GEN5:EV;Electrique:272@64.7:GEN5:EV;Electrique:313@64.7:GEN5:EV",
"ix":"IX|iX|21|27|J|Electrique:326@76.6:GEN5:EV;Electrique:523@111.5:GEN5:EV;Electrique:619@111.5:GEN5:EV",
"i7":"I7|i7|22|27|H|Electrique:340@101.7:GEN5:EV;Electrique:544@101.7:GEN5:EV;Electrique:660@101.7:GEN5:EV",
"x1":"X1|X1|22|27|J|1.5 TSI:136,170:B38;2.0 TSI:245,300:B48;2.0 d:150,211:B47",
"x3":"X3|X3|18|27|J|2.0 TSI:184,245,340:B48;3.0 TDI:286,340:B57;2.0 d:190,211:B47",
"x5":"X5|X5|18|27|J|3.0 TDI:286,340:B57;3.0 TSI:340,381,530:B58;4.4 V8:530:N63"
},
"mercedes":{
"eqa":"EQA|EQA|20|27|E|Electrique:190@66.5:EVA:EV;Electrique:218@66.5:EVA:EV",
"eqb":"EQB|EQB|20|27|E|Electrique:190@66.5:EVA:EV;Electrique:228@66.5:EVA:EV",
"eqe":"EQE|EQE|22|27|H|Electrique:245@89:EVA:EV;Electrique:292@96:EVA:EV;Electrique:408@90.6:EVA:EV;Electrique:544@90.6:EVA:EV",
"eqs":"EQS|EQS|21|27|H|Electrique:333@107.8:EVA:EV;Electrique:360@107.8:EVA:EV;Electrique:453@107.8:EVA:EV;Electrique:523@107.8:EVA:EV",
"eqc":"EQC|EQC|19|24|J|Electrique:408@80:EVA:EV",
"cla":"CLA|CLA|19|27|C|1.3 TSI:140,163:M282;2.0 TSI:225:M260;2.0 CDI:150:OM654",
"gla":"GLA|GLA|20|27|E|1.3 TSI:140,163:M282;2.0 TSI:225:M260;2.0 CDI:150:OM654",
"glc":"GLC|GLC|19|27|J|2.0 TSI:197,258:M264;3.0 TDI:286,340:OM656;2.0 CDI:163,200:OM654"
},
"audi":{
"q4etron":"Q4Etron|Q4 e-tron|21|27|J|Electrique:170@52:APP:EV;Electrique:204@77:APP:EV;Electrique:299@77:APP:EV", // SQ4 299 ch
"q6etron":"Q6Etron|Q6 e-tron|24|27|J|Electrique:292@94.9:PPE:EV;Electrique:388@94.9:PPE:EV;Electrique:517@94.9:PPE:EV",
"etrongt":"EtronGT|e-tron GT|21|27|H|Electrique:476@93:J1:EV;Electrique:598@93:J1:EV;Electrique:646@93:J1:EV;Electrique:925@105:J1:EV", // RS e-tron GT 925 ch
"a3":"A3|A3|20|27|C|1.0 TFSI:110,150:CHZC;2.0 TFSI:204,300:DAVA;2.0 TDI:115,150:DFUA",
"a4":"A4|A4|15|27|H|2.0 TFSI:190,249:CYRC;2.0 TDI:150,190,200:DFUA",
"q3":"Q3|Q3|18|27|E|1.5 TSI:150:DPCA;2.0 TSI:190,230:DAVA;2.0 TDI:122,150:DFUA",
"q5":"Q5|Q5|17|27|J|2.0 TFSI:245,340:DAVA;2.0 TDI:163,204,231:DFUA;3.0 TDI:286,340:DDTB"
},
"porsche":{
"taycan":"Taycan|Taycan|19|27|H|Electrique:408@79.2:J1:EV;Electrique:476@93.4:J1:EV;Electrique:544@93.4:J1:EV;Electrique:680@93.4:J1:EV;Electrique:761@93.4:J1:EV", // Turbo S 761 ch
"macan":"Macan|Macan|14|27|J|2.0 TSI:265,300,380:CYLA;2.9 V6 BiTurbo:354,440:DFGA;Electrique:340@80:J1:EV;Electrique:639@100:J1:EV", // Macan Electric Turbo 639 ch
"cayenne":"Cayenne|Cayenne|18|27|J|3.0 TSI:340,460:DFGA;4.0 V8:460,550:DJUA;3.0 TDI:231,286:CRCA"
},
"volvo":{
"ex30":"EX30|EX30|23|27|J|Electrique:272@51:SEA:EV;Electrique:272@69:SEA:EV;Electrique:428@69:SEA:EV", // Twin Motor 428 ch
"ex90":"EX90|EX90|24|27|J|Electrique:408@111:EVEX9:EV;Electrique:517@111:EVEX9:EV;Electrique:740@111:EVEX9:EV", // Performance 740 ch
"xc40":"XC40|XC40|17|27|E|1.5 T3:163:B3154;2.0 T4:190:B4204;2.0 B4:197:B4204:H;2.0 B5:250:B4204:H;Electrique:231@69:EVEX4:EV;Electrique:408@82:EVEX4:EV",
"c40":"C40|C40 Recharge|22|27|J|Electrique:231@69:EVEX4:EV;Electrique:408@82:EVEX4:EV",
"xc60":"XC60|XC60|17|27|E|2.0 T5:250:B4204;2.0 T6:300:B4204;2.0 B5:250:B4204:H;2.0 T8 PHEV:390,455:B4204:P",
"xc90":"XC90|XC90|14|27|V|2.0 T6:300:B4204;2.0 T8 PHEV:405,455:B4204:P;3.0 T6:320:B6304"
},
"peugeot":{
"e208":"E208|e-208|19|27|C|Electrique:136@46:ZKX:EV;Electrique:156@51:STLA:EV",
"e2008":"E2008|e-2008|19|27|U|Electrique:136@50:ZKX:EV;Electrique:156@54:STLA:EV",
"e308":"E308|e-308|23|27|K|Electrique:156@54:STLA:EV",
"e3008":"E3008|e-3008|24|27|E|Electrique:210@73:STLA:EV;Electrique:230@97:STLA:EV;Electrique:320@97:STLA:EV", // GT 320 ch
"e508":"E508|e-508|24|27|H|Electrique:210@73:STLA:EV",
"m208":"M208|208|19|27|C|1.2 PureTech:75,100,130:EB2;1.5 BlueHDi:100,130:DV5",
"m308":"M308|308|21|27|K|1.2 PureTech:110,130:EB2;1.5 BlueHDi:130:DV5;1.6 HYBRID:180,225:EP6:H",
"m3008":"M3008|3008|16|27|E|1.5 BlueHDi:120,130:DV5;1.6 THP:165,218:EP6;1.6 HYBRID:225:EP6:H;1.6 PHEV:225,300:EP6:P"
},
"renault":{
"meganeetech":"MeganeETech|Megane E-Tech|22|27|J|Electrique:130@40:6AK:EV;Electrique:220@60:6AK:EV",
"scenicetech":"ScenicETech|Scenic E-Tech|24|27|J|Electrique:170@60:6AK:EV;Electrique:220@87:6AK:EV",
"r5etech":"R5ETech|Renault 5 E-Tech|24|27|J|Electrique:95@40:EVR5:EV;Electrique:122@52:EVR5:EV;Electrique:150@52:EVR5:EV",
"r4etech":"R4ETech|Renault 4 E-Tech|25|27|J|Electrique:120@52:EVR4:EV",
"clio":"Clio|Clio|19|27|Y|1.0 TCe:65,90,100:H4D;1.3 TCe:100,130:H5H;1.5 BlueHDi:100:K9K",
"captur":"Captur|Captur|20|27|U|1.0 TCe:90,100:H4D;1.3 TCe:130,155:H5H;1.6 E-Tech PHEV:160:H4M:P"
},
"citroen":{
"c3":"C3|C3|16|27|Y|1.2 PureTech:82,110:EB2;1.5 BlueHDi:100:DV5;Electrique:118@41.3:STLA:EV:24-27", // ë-C3 118 ch
"c4":"C4|C4|20|27|C|1.2 PureTech:100,130:EB2;1.5 BlueHDi:130:DV5;Electrique:156@54:STLA:EV",
"c5x":"C5X|C5 X|22|27|H|1.2 PureTech:130:EB2;1.6 HYBRID:180,225:EP6:H;1.6 PHEV:225:EP6:P",
"jumpy":"Jumpy|Jumpy|20|27|L|Electrique:136@50:ZKX:EV;Electrique:136@75:ZKX:EV"
},
"ds":{
"ds3":"DS3|DS 3|15|27|Y|1.2 PureTech:110,130:EB2;Electrique:156@51:STLA:EV",
"ds4":"DS4|DS 4|21|27|C|1.2 PureTech:130:EB2;1.5 BlueHDi:130:DV5",
"ds7":"DS7|DS 7|18|27|E|1.6 THP:180,225:EP6;2.0 BlueHDi:130,180:DW10;1.6 PHEV:225,300:EP6:P"
},
"opel":{
"corsa":"Corsa|Corsa|19|27|Y|1.2:75,100,130:EB2;Electrique:156@54:STLA:EV",
"mokka":"Mokka|Mokka|20|27|U|1.2:100,130:EB2;1.5 Diesel:102,130:DV5;Electrique:136@51:ZKX:EV",
"astra":"Astra|Astra|22|27|C|1.2:110,130:EB2;1.2 Hybrid:130:EB2:H;Electrique:156@54:STLA:EV",
"grandland":"Grandland|Grandland|24|27|E|1.6 Hybrid:146,195:EP6:H;1.6 PHEV:195,320:EP6:P;Electrique:210@73:STLA:EV", // PHEV 320 ch
"frontera":"Frontera|Frontera|24|27|U|Electrique:156@54:STLA:EV"
},
"fiat":{
"f500e":"F500e|500e|20|27|Y|Electrique:87@24:ZKX:EV;Electrique:118@42:STLA:EV",
"panda":"Panda|Panda|12|27|Y|1.0:69:FireFly;0.9 TwinAir:85:X190A;Electrique:118@42:STLA:EV",
"tipo":"Tipo|Tipo|16|27|C|1.4:95:Fire;1.6 MultiJet:120,130:552:D;Electrique:156@54:STLA:EV"
},
"toyota":{
"yaris":"Yaris|Yaris|20|27|Y|1.0:72:X1KR;1.5 Hybrid:116,130:M15A:H",
"corolla":"Corolla|Corolla|19|27|C|1.2:116:X8NR;1.8 Hybrid:122,140:M15A:H;2.0 Hybrid:184:M20A:H",
"rav4":"RAV4|RAV4|18|27|E|2.0:175:M20A;2.5 Hybrid:218,222:A25A:H;2.5 PHEV:304,306:A25A:P",
"bz4x":"BZ4X|bZ4X|22|27|J|Electrique:204@71.6:EVBZ:EV;Electrique:218@72.8:EVBZ:EV;Electrique:338@72.8:EVBZ:EV", // AWD 338 ch
"chr":"CHR|C-HR|17|27|U|1.2:116:X8NR;1.8 Hybrid:122:M15A:H;2.0 Hybrid:184:M20A:H"
},
"lexus":{
"ux":"UX|UX|19|27|U|2.0 Hybrid:184:M20A:H;Electrique:204@54.3:EVLX:EV",
"nx":"NX|NX|22|27|E|2.5 Hybrid:244:A25A:H;2.5 PHEV:309:A25A:P;3.5 T-V6:299:V35A",
"rx":"RX|RX|23|27|J|2.5 Hybrid:246:A25A:H;2.5 PHEV:371:A25A:P;3.5 T-V6:369:V35A",
"rz":"RZ|RZ|23|27|J|Electrique:309@71.4:EVLX:EV"
},
"nissan":{
"leaf":"Leaf|Leaf|10|27|C|Electrique:109@24:EVLEAF:EV;Electrique:150@40:EVLEAF:EV;Electrique:218@62:EVLEAF:EV",
"ariya":"Ariya|Ariya|22|27|J|Electrique:215@64:EVARI:EV;Electrique:302@87:EVARI:EV;Electrique:394@91:EVARI:EV", // AWD 394 ch
"qashqai":"Qashqai|Qashqai|21|27|E|1.3 DIG-T:140,158,204:HR13;1.5 dCi:100:K9K;1.5 e-POWER:190:HR15:H",
"xtrail":"XTrail|X-Trail|22|27|J|1.5 e-POWER:204:HR15:H;2.5:188:QR25"
},
"mitsubishi":{
"asx":"ASX|ASX|23|27|E|Electrique:156@54:STLA:EV;1.5 MIVEC:105:X4A91",
"eclipsecross":"EclipseCross|Eclipse Cross|18|27|E|1.5 T-GDI:163:X4B40;1.6 PHEV:225:X4A30:P",
"outlander":"Outlander|Outlander|21|27|J|2.5:181:X4B40;2.4 PHEV:228,300:X4A30:P"
},
"mazda":{
"mx30":"MX30|MX-30|20|27|U|Electrique:145@35.4:EVMX:EV;Rotor Range Extender:170@17.8:EVMX:R",
"cx5":"CX5|CX-5|17|27|E|2.0:165:PEV20;2.5:194:PY-VPS;2.2 Skyactiv-D:150,184:R2",
"cx60":"CX60|CX-60|22|27|J|3.3 Inline-6:277,327:LV6;3.3 PHEV:346:LV6:P"
},
"subaru":{
"solterra":"Solterra|Solterra|22|27|J|Electrique:218@71.6:EVBZ:EV",
"forester":"Forester|Forester|18|27|E|2.0:150:FB20;2.5:182:FB25;2.0 e-BOXER:150:FB20:H"
},
"polestar":{
"p2":"P2|Polestar 2|20|27|H|Electrique:231@69:EVP2:EV;Electrique:299@78:EVP2:EV;Electrique:408@78:EVP2:EV", // Dual Motor 408 ch
"p3":"P3|Polestar 3|24|27|J|Electrique:290@111:EVP3:EV;Electrique:367@111:EVP3:EV;Electrique:489@111:EVP3:EV",
"p4":"P4|Polestar 4|24|27|J|Electrique:272@69:SEA:EV;Electrique:544@100:SEA:EV"
},
"lucid":{
"air":"Air|Air|22|27|H|Electrique:480@88:EVLUC:EV;Electrique:620@92:EVLUC:EV;Electrique:1050@117:EVLUC:EV", // Sapphire 1050 ch
"gravity":"Gravity|Gravity|25|27|J|Electrique:408@92:EVLUC:EV;Electrique:620@112:EVLUC:EV;Electrique:800@112:EVLUC:EV"
},
"rivian":{
"r1t":"R1T|R1T|24|27|P|Electrique:542@135:EVRIV:EV;Electrique:650@135:EVRIV:EV;Electrique:700@135:EVRIV:EV",
"r1s":"R1S|R1S|24|27|J|Electrique:650@135:EVRIV:EV;Electrique:700@135:EVRIV:EV;Electrique:800@135:EVRIV:EV"
},
"geely":{
"ex5":"EX5|EX5|25|27|E|Electrique:218@60.2:SEA:EV",
"coolray":"Coolray|Coolray|24|27|U|1.5 Turbo:177:JLH"
},
"changan":{
"cs75":"CS75|CS75 Plus|24|27|E|1.5 Turbo:178,188:JLH",
"unik":"UniK|Uni-K|24|27|W|1.5 PHEV:340:JLH:P"
},
"aion":{
"y":"AionY|Aion Y|24|27|E|Electrique:204@63.2:EVAION:EV",
"v":"AionV|Aion V|23|27|E|Electrique:204@76.8:EVAION:EV"
},
"denza":{
"d9":"D9|D9|25|27|V|Electrique:313@103:BYD:EV"
},
"maxus":{
"euniq5":"Euniq5|Euniq 5|21|27|M|Electrique:177@52.5:EVMX5:EV"
},
"mg":{
"mg4":"MG4|MG4|22|27|K|Electrique:170@51:EVMG4:EV;Electrique:204@64:EVMG4:EV;Electrique:245@77:EVMG4:EV;Electrique:435@64:EVMG4:EV", // XPower 435 ch
"mg5":"MG5|MG5|22|27|K|Electrique:156@50:EVMG5:EV;Electrique:170@61:EVMG5:EV",
"zsev":"ZSEV|ZS EV|21|27|U|Electrique:143@44.5:EVZS:EV;Electrique:176@50.3:EVZS:EV"
},
"cupra":{
"born":"Born|Born|21|27|J|Electrique:204@58:APP:EV;Electrique:231@77:APP:EV",
"tavakan":"Tavascan|Tavascan|24|27|J|Electrique:286@77:APP:EV;Electrique:340@77:APP:EV",
"leon":"Leon|Leon|20|27|C|1.5 TSI:130,150:DPCA;2.0 TSI:300,310:DAVA;1.4 e-HYBRID:204:CZC:P",
"formantor":"Formentor|Formentor|19|27|E|1.5 TSI:150:DPCA;2.0 TSI:310,333:DAVA;1.4 e-HYBRID:245:CZC:P"
},
"leapmotor":{
"t03":"T03|T03|23|27|C|Electrique:156@41.3:EVLP:EV;Electrique:204@65.1:EVLP:EV",
"c10":"C10|C10|24|27|E|Electrique:218@69.9:EVLP:EV;1.5 EREV:218@28.4:EVLP:R"
},
"xpeng":{
"g6":"G6|G6|24|27|J|Electrique:276@66:EVXP:EV;Electrique:290@87.5:EVXP:EV;Electrique:385@87.5:EVXP:EV",
"p7":"P7|P7|23|27|H|Electrique:267@80.9:EVXP:EV;Electrique:358@80.9:EVXP:EV;Electrique:473@80.9:EVXP:EV"
},
"nio":{
"et5":"ET5|ET5|22|27|H|Electrique:490@75:EVNIO:EV;Electrique:645@100:EVNIO:EV",
"es6":"ES6|ES6|20|27|J|Electrique:435@70:EVNIO:EV;Electrique:645@100:EVNIO:EV"
},
"zeekr":{
"zx":"ZX|Zeekr X|23|27|J|Electrique:272@66:SEA:EV;Electrique:428@66:SEA:EV",
"z001":"Zeekr001|Zeekr 001|24|27|J|Electrique:544@100:SEA:EV;Electrique:740@140:SEA:EV"
},
"ora":{
"funkycat":"Funkycat|Funkycat|23|27|C|Electrique:143@47.8:EVORA:EV",
"bullet":"Bullet|Bullet|23|27|E|Electrique:204@61.6:EVORA:EV"
},
"smart":{
"smart1":"Smart1|Smart 1|22|27|J|Electrique:204@66:SEA:EV;Electrique:428@66:SEA:EV", // Brabus 428 ch
"smart3":"Smart3|Smart 3|23|27|J|Electrique:204@66:SEA:EV;Electrique:428@66:SEA:EV"
},
"vinfast":{
"vf6":"VF6|VF 6|23|27|E|Electrique:204@59.6:EVVF:EV",
"vf7":"VF7|VF 7|23|27|J|Electrique:260@75.9:EVVF:EV;Electrique:349@89.2:EVVF:EV",
"vf8":"VF8|VF 8|23|27|J|Electrique:349@87.7:EVVF:EV;Electrique:402@87.7:EVVF:EV"
},
"infiniti":{
"q50":"Q50|Q50|17|22|B|2.0 Turbo:211:M274;3.0 V6:405:VR38",
"qx50":"QX50|QX50|18|27|E|2.0 Turbo:245,268:KR15"
},
"acura":{
"mdx":"MDX|MDX|17|24|W|3.5 V6:294:2GR",
"zdx":"ZDX|ZDX|24|27|J|Electrique:358@102:EVULT:EV"
},
"alpina":{
"b3":"B3|B3|20|27|B|3.0 Biturbo:462,495:S58",
"b4":"B4|B4|22|27|B|3.0 Biturbo:495,530:S58"
},
"ineos":{
"grenadier":"Grenadier|Grenadier|23|27|W|3.0 Diesel:249,286:B57:D;3.0 Essence:360,405:B58"
},
"wuling":{
"miniev":"MiniEV|Mini EV|22|27|Y|Electrique:27@9.3:EVWUL:EV;Electrique:41@13.9:EVWUL:EV"
},
"exeed":{
"txl":"TXL|TXL|24|27|W|1.6 T-GDi:186:SQR"
},
"jetour":{
"dashing":"Dashing|Dashing|24|27|E|1.6 T-GDi:186:SQR"
}
};

var LADDER={};
var USE_LADDER=false;

var BLOCK_REAL=[
["skoda","elroq",300,""], 
["citroen","c3",156,"Electrique"]
];

var REVK={
EB2:["Courroie distribution humide",180000,100000,120,72],
EB2LTEDH:["Courroie accessoires",0,90000,0,72],
DV5:["Chaine AAC 7 vers 8 mm",0,120000,0,96],
DV6:["Kit distribution + pompe eau",180000,150000,120,96],
DW10:["Kit distribution + pompe eau",200000,160000,120,96],
EP6:["Controle chaine tendeur",0,120000,0,96],
CZP:["Controle chaine tendeur",0,120000,0,96],
B47:["Controle chaine cote boite",0,150000,0,120],
N47:["Controle chaine cote boite",0,150000,0,120],
B48:["Bougies allumage",60000,40000,0,48],
B58:["Bougies allumage",60000,40000,0,48],
M282:["Vidange huile filtre",30000,20000,24,12],
OM654:["Filtre injecteur AdBlue",120000,80000,0,60],
G4FJ:["Vidange huile anti-LSPI",15000,7500,12,6],
D4FE:["Nettoyage controle FAP",120000,90000,0,72],
B3CA:["Courroie distribution humide",240000,150000,120,72],
BKF:["Chaine distribution",240000,160000,120,96],
K9K:["Kit distribution pompe eau",160000,120000,72,60],
H5F:["Vidange huile filtre",30000,15000,24,12],
EA888:["Controle chaine tendeur",0,120000,0,96]
};

var LS={db:"kf.db.v38",aux:"kf.aux.v38",acc:"kf.acc.v38",nf:"kf.nf.v38",pw:"kf.pw.v38",ses:"kf.ses.v38"};
var ADMIN_CODE="Kevin83600";
var TIER_DEFAULT="Expert83";

var REVS0=(D.REVS||[]).map(function(r){
  return {
    id:r[0],
    brands:r[1]==="ALL"?Object.keys(RAW):String(r[1]||"").split(","),
    match:r[2],organ:r[3],oldKm:r[4],newKm:r[5],oldMo:r[6],newMo:r[7],
    src:r[8],note:r[9],y0:2006,y1:2027
  };
});

var FAULTS0=(D.FAULTS||[]).map(function(x){
  return {
    id:x[0],scope:x[1],
    brands:x[2]==="ALL"?Object.keys(RAW):String(x[2]||"").split(","),
    target:x[3],kind:x[4],sev:x[5],y0:x[6],y1:x[7],
    titre:x[8],sym:x[9],pro:String(x[10]||"").split("|"),org:x[11],
    dtc:x[12]?String(x[12]).split(","):[],src:x[13],dom:String(x[14]||"").split(",")
  };
});

var CAT=[],FAULTS=[],REVC=[],NOTES={},VIEWS=[],TIERS=[],NOTIF=[],AUDIT=null,UPD=[],GAPS=[],GAPLOG=[];
var UPDMETA={last:0,lastMaint:0,auto:true};
var ROLE=null,TIER=null,admTimer=null,CO={},openC=null,undoSnap=null,busy=false,waitName="";
var SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};
var FIL={q:"",sev:[],kind:"",sort:"sev",bs:true,rules:true,done:false,dom:[]};
var USE={km:15000,sev:"normal",clim:"tempere"};
var CUI={q:"",sort:"brand",dir:1,page:0,size:40,sel:[]};
var FSEL=[],revQ="",tsbQ="",fLimit=200,gapFil="";
var EIX={all:[],byBrand:{},byFam:{},byModel:{}};
var FIX={brand:{},engine:{},model:{},power:{},all:[]};

function canW(){return ROLE==="admin";}
function tierPw(){try{return localStorage.getItem(LS.pw)||TIER_DEFAULT;}catch(e){return TIER_DEFAULT;}}
function B(id){for(var i=0;i<CAT.length;i++){if(CAT[i].id===id){return CAT[i];}}return null;}
function M(b,m){var x=B(b);if(!x){return null;}for(var i=0;i<x.models.length;i++){if(x.models[i].id===m){return x.models[i];}}return null;}
function ov(a,b,c,d){return a<=d&&c<=b;}
function allRevs(){return REVS0.concat(REVC);}

function findModel(b,cands){
  var i,j;
  for(i=0;i<cands.length;i++){
    var c=String(cands[i]||"");
    if(!c){continue;}
    for(j=0;j<b.models.length;j++){
      var m=b.models[j];
      if(m.id===c||slug(m.id)===slug(c)||norm(m.name)===norm(c)){return m;}
    }
  }
  return null;
}

function reindex(){
  EIX={all:[],byBrand:{},byFam:{},byModel:{}};
  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines.forEach(function(e){
        EIX.all.push(e);
        if(!EIX.byBrand[b.id]){EIX.byBrand[b.id]=[];}
        EIX.byBrand[b.id].push(e);
        var kf=b.id+"|"+e.famKey;
        if(!EIX.byFam[kf]){EIX.byFam[kf]=[];}
        EIX.byFam[kf].push(e);
        var km=b.id+"|"+m.id;
        if(!EIX.byModel[km]){EIX.byModel[km]=[];}
        EIX.byModel[km].push(e);
      });
    });
  });

  FIX={brand:{},engine:{},model:{},power:{},all:[]};
  FAULTS.forEach(function(f){
    FIX.all.push(f);
    if(f.scope==="rule"){return;}
    (f.brands||[]).forEach(function(b){
      if(f.scope==="brand"){
        if(!FIX.brand[b]){FIX.brand[b]=[];}
        FIX.brand[b].push(f);
      }else if(f.scope==="engine"){
        var k=b+"|"+slug(f.target);
        if(!FIX.engine[k]){FIX.engine[k]=[];}
        FIX.engine[k].push(f);
      }else if(f.scope==="power"){
        var kp=b+"|"+slug(f.target)+"|"+f.hpv;
        if(!FIX.power[kp]){FIX.power[kp]=[];}
        FIX.power[kp].push(f);
      }else if(f.scope==="model"){
        csv(f.target).forEach(function(m){
          var k=b+"|"+m;
          if(!FIX.model[k]){FIX.model[k]=[];}
          FIX.model[k].push(f);
        });
      }
    });
  });
}

function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function saveDB(){return lsSet(LS.db,{cat:CAT,faults:FAULTS,revs:REVC,upd:UPD,meta:UPDMETA,gaplog:GAPLOG,v:38,strict:true});}
function persist(){if(saveDB()){return true;}toast("Stockage sature - donnees en memoire","wa");return false;}
function loadDB(){
  var d=lsGet(LS.db,null);
  if(d&&d.v===38&&d.strict===true&&d.cat&&d.cat.length){
    CAT=d.cat;FAULTS=d.faults||[];REVC=d.revs||[];UPD=d.upd||[];GAPLOG=d.gaplog||[];
    UPDMETA=Object.assign({last:0,lastMaint:0,auto:true},d.meta||{});
    return true;
  }
  return false;
}
function saveAux(){lsSet(LS.aux,{notes:NOTES,views:VIEWS});}
function loadAux(){var d=lsGet(LS.aux,{});NOTES=d.notes||{};VIEWS=d.views||[];}
function saveAcc(){lsSet(LS.acc,TIERS);ping();}
function loadAcc(){TIERS=lsGet(LS.acc,[])||[];}
function saveNf(){lsSet(LS.nf,NOTIF.slice(0,80));ping();}
function loadNf(){NOTIF=lsGet(LS.nf,[])||[];}

function mkEng(b,m,fam,hps,code,fu,y0,y1,tech){
  var out=[];
  String(hps).split(",").filter(Boolean).forEach(function(h,i){
    var q=h.split("@"),hp=parseInt(q[0],10)||0,kwh=q[1];
    var t=(tech||"")+(kwh?((tech?" ":" ")+kwh+" kWh"):"");
    var o={
      key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+i,
      fam:fam,famKey:slug(fam),hp:hp,code:code||"-",
      fuel:FUEL[fu]?fu:"E",y0:y0,y1:y1,tech:t,
      brand:b.id,brandName:b.name,model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1
    };
    var sp=spec(o);
    o.gk=o.famKey+(sp.ev?"|"+(sp.kwh||""):"");
    o.disp=sp.ev?sp.kwh:sp.disp;
    out.push(o);
  });
  return out;
}

function parseLine(b,line){
  var p=String(line||"").split("|");
  if(p.length<6){return null;}
  var y0=Y(p[2]),y1=Y(p[3]);
  if(y1<y0){y1=y0;}
  var mo={id:p[0],name:p[1],y0:y0,y1:y1,seg:SEG[p[4]]||p[4]||"Vehicule",brand:b.id,brandName:b.name,engines:[]};
  var src=String(p[5]).replace(/@([a-zA-Z0-9])/g,function(mm,k){return P[k]||mm;});
  src.split(";").filter(Boolean).forEach(function(t){
    var e=t.split(":");
    if(!e[0]){return;}
    var yr=String(e[4]||"").split("-");
    var a=yr[0]?Y(yr[0]):y0,z=yr[1]?Y(yr[1]):y1;
    mo.engines=mo.engines.concat(mkEng(b,mo,e[0],e[1]||"0",e[2],e[3],Math.max(a,y0),Math.min(z,y1),e[5]||""));
  });
  return mo;
}

function resetSeed(){
  CAT=[];
  Object.keys(RAW).forEach(function(bid){
    var r=RAW[bid];
    var b={id:bid,name:r[0],country:r[1],models:[]};
    String(r[2]).split("\n").map(function(l){return l.trim();}).filter(Boolean).forEach(function(l){
      var mo=parseLine(b,l);
      if(mo&&mo.engines.length){b.models.push(mo);}
    });
    if(b.models.length){CAT.push(b);}
  });
  FAULTS=FAULTS0.map(function(f){return Object.assign({},f);});
  REVC=[];UPD=[];GAPLOG=[];
  reindex();saveDB();
}

var BC=null;
try{BC=new BroadcastChannel("kf26");}catch(e){}
function ping(){try{if(BC){BC.postMessage({t:"s"});}}catch(e){}}

function toast(m,t,un){
  var box=$("toasts");
  if(!box){return;}
  t=t||"in";
  var ic={ok:"i-check",ba:"i-warn",wa:"i-warn",in:"i-info",te:"i-user"}[t]||"i-info";
  var n=el("div","to "+t,"<svg class='i'><use href='#"+ic+"'/></svg><div style='flex:1;min-width:0'>"+esc(m)+"</div>");
  if(un){
    var b=el("button","ud","Annuler");
    b.type="button";
    b.onclick=function(){un();n.remove();};
    n.appendChild(b);
  }
  box.appendChild(n);
  setTimeout(function(){n.remove();},un?8000:4200);
}

function notify(type,t,meta){
  NOTIF.unshift({id:"N"+Date.now()+Math.random().toString(36).slice(2,5),type:type,txt:t,meta:meta||"",ts:Date.now(),read:false});
  saveNf();renderBell();
}

function snapshot(){undoSnap=JSON.stringify({cat:CAT,faults:FAULTS,revs:REVC});}
function undo(){
  if(!undoSnap){toast("Rien a annuler","in");return;}
  var d=JSON.parse(undoSnap);
  CAT=d.cat;FAULTS=d.faults;REVC=d.revs;undoSnap=null;
  reindex();persist();audit();renderAudit();sync();renderDom();renderAll();
  toast("Operation annulee","ok");
}

function Combo(host,ph,cb){
  if(!host){this.h=null;return;}
  this.h=host;this.ph=ph;this.cb=cb;this.items=[];this.value="";this.dis=true;this.sig="";
  host.innerHTML="";
  this.btn=el("button","cb");this.btn.type="button";this.btn.setAttribute("aria-expanded","false");
  this.clr=el("span","ccl","<svg class='i'><use href='#i-x'/></svg>");
  host.appendChild(this.btn);host.appendChild(this.clr);
  var s=this;
  this.btn.onclick=function(){s.toggle();};
  this.clr.onclick=function(e){e.stopPropagation();s.pick("");};
  this.btn.onkeydown=function(e){if(e.key==="ArrowDown"||e.key==="Enter"){e.preventDefault();s.open();}};
  this.render();
}
Combo.prototype.set=function(it,v,dis){
  if(!this.h){return;}
  var sig=JSON.stringify(it.map(function(i){return[i.v,i.t,i.m];}))+"|"+v+"|"+!!dis;
  if(sig===this.sig){return;}
  this.sig=sig;this.items=it;this.value=v||"";this.dis=!!dis;this.render();
  if(openC===this){this.fill();}
};
Combo.prototype.cur=function(){var v=this.value;return this.items.filter(function(i){return String(i.v)===String(v);})[0];};
Combo.prototype.render=function(){
  if(!this.btn||!this.h){return;}
  var c=this.cur();
  this.h.dataset.f=this.value?"1":"0";
  this.btn.disabled=this.dis;
  var h=[];
  if(c){
    h.push("<span class='v'>"+esc(c.t)+"</span>");
    if(c.m){h.push("<span class='m'>"+esc(c.m)+"</span>");}
  }else{
    h.push("<span class='p'>"+esc(this.ph)+"</span>");
  }
  h.push("<svg class='i ar'><use href='#i-chev'/></svg>");
  this.btn.innerHTML=h.join("");
};
Combo.prototype.toggle=function(){if(!this.h){return;}if(openC===this){this.close();}else{this.open();}};
Combo.prototype.open=function(){
  if(!this.h||this.dis){return;}
  if(openC&&openC!==this){openC.close();}
  openC=this;
  this.h.dataset.open="1";
  this.btn.setAttribute("aria-expanded","true");
  var L=$("pop");
  if(!L){return;}
  L.innerHTML="";
  this.pop=el("div","pp");
  var sb=el("div","pps");
  this.inp=el("input");
  this.inp.type="search";
  this.inp.placeholder="Filtrer sans accent...";
  sb.appendChild(this.inp);
  this.list=el("div","ppl");
  this.foot=el("div","ppf");
  this.pop.appendChild(sb);this.pop.appendChild(this.list);this.pop.appendChild(this.foot);
  L.appendChild(this.pop);
  this.pop.style.pointerEvents="auto";
  this.place();this.fill();
  var s=this;
  this.inp.oninput=function(){s.fill();};
  this.inp.onkeydown=function(e){s.key(e);};
  if(this.items.length<=7){sb.style.display="none";}
  setTimeout(function(){if(s.items.length>7&&s.inp){s.inp.focus();}},30);
  this._o=function(e){if(s.pop&&!s.pop.contains(e.target)&&!s.h.contains(e.target)){s.close();}};
  setTimeout(function(){document.addEventListener("pointerdown",s._o);},0);
  this._r=function(){s.place();};
  window.addEventListener("scroll",this._r,true);
  window.addEventListener("resize",this._r);
};
Combo.prototype.place=function(){
  if(!this.pop||!this.btn){return;}
  var r=this.btn.getBoundingClientRect();
  var w=Math.min(Math.max(r.width,230),window.innerWidth-16);
  var below=window.innerHeight-r.bottom-12,up=below<200&&r.top>below;
  this.pop.style.width=w+"px";
  this.pop.style.left=clamp(r.left,8,window.innerWidth-w-8)+"px";
  this.pop.style.maxHeight=Math.min(330,Math.max(150,up?r.top-12:below))+"px";
  if(up){
    this.pop.style.top="auto";
    this.pop.style.bottom=(window.innerHeight-r.top+6)+"px";
  }else{
    this.pop.style.bottom="auto";
    this.pop.style.top=(r.bottom+6)+"px";
  }
};
Combo.prototype.fill=function(){
  if(!this.inp||!this.list){return;}
  var q=this.inp.value||"",nq=norm(q),s=this;
  var a=this.items.filter(function(i){return !nq||norm(i.t+" "+(i.m||"")).indexOf(nq)>=0;});
  this.view=a;
  this.idx=Math.max(0,a.map(function(i){return String(i.v);}).indexOf(String(this.value)));
  this.list.innerHTML=a.length?"":"<div class='ey' style='padding:18px'><p>Aucun resultat</p></div>";
  a.forEach(function(i,n){
    var d=el("div","op"+(n===s.idx?" cu":""));
    d.setAttribute("aria-selected",String(String(i.v)===String(s.value)));
    var h=["<div style='flex:1;min-width:0'><div class='t'>"+esc(i.t)+"</div>"];
    if(i.m){h.push("<div class='s'>"+esc(i.m)+"</div>");}
    h.push("</div>");
    if(i.b){h.push("<span class='b'>"+esc(i.b)+"</span>");}
    d.innerHTML=h.join("");
    d.onmouseenter=function(){s.idx=n;};
    d.onclick=function(){s.pick(i.v);};
    s.list.appendChild(d);
  });
  this.foot.innerHTML="<span>"+a.length+" / "+this.items.length+"</span><span>UpDown Entree</span>";
  var c=this.list.children[this.idx];
  if(c&&c.scrollIntoView){c.scrollIntoView({block:"nearest"});}
};
Combo.prototype.key=function(e){
  if(e.key==="Escape"){e.preventDefault();this.close();this.btn.focus();}
  else if(e.key==="ArrowDown"){e.preventDefault();this.idx=Math.min(this.view.length-1,this.idx+1);this.fill();}
  else if(e.key==="ArrowUp"){e.preventDefault();this.idx=Math.max(0,this.idx-1);this.fill();}
  else if(e.key==="Enter"){e.preventDefault();var i=this.view[this.idx];if(i){this.pick(i.v);}}
};
Combo.prototype.pick=function(v){this.close();this.cb(String(v));};
Combo.prototype.close=function(){
  if(openC!==this){return;}
  openC=null;
  if(this.h){this.h.dataset.open="0";}
  if(this.btn){this.btn.setAttribute("aria-expanded","false");}
  if(this._o){document.removeEventListener("pointerdown",this._o);}
  if(this._r){window.removeEventListener("scroll",this._r,true);window.removeEventListener("resize",this._r);}
  var p=$("pop");
  if(p){p.innerHTML="";}
  this.pop=null;
};

function modelsOf(b,y,fu){
  var x=B(b);
  if(!x){return [];}
  return x.models.filter(function(m){
    var okY=!y||m.engines.some(function(e){return e.y0<=+y&&e.y1>=+y;});
    var okF=!fu||m.engines.some(function(e){return e.fuel===fu;});
    return okY&&okF;
  }).sort(function(a,c){return norm(a.name).localeCompare(norm(c.name));});
}
function yearsOf(b,m,fu){
  var x=M(b,m);
  if(!x){return [];}
  var s=[];
  x.engines.forEach(function(e){
    if(fu&&e.fuel!==fu){return;}
    for(var y=Math.max(e.y0,2006);y<=Math.min(e.y1,2027);y++){
      if(s.indexOf(y)<0){s.push(y);}
    }
  });
  return s.sort(function(a,c){return c-a;});
}
function famsOf(b,m,y,fu){
  var x=M(b,m);
  if(!x){return [];}
  var map={},order=[];
  x.engines.filter(function(e){
    return (!y||(e.y0<=+y&&e.y1>=+y))&&(!fu||e.fuel===fu);
  }).forEach(function(e){
    if(!map[e.gk]){map[e.gk]={k:e.gk,e:e,hp:[]};order.push(e.gk);}
    if(map[e.gk].hp.indexOf(e.hp)<0){map[e.gk].hp.push(e.hp);}
  });
  return order.map(function(k){return map[k];});
}
function hpsOf(b,m,y,g,fu){
  var x=M(b,m);
  if(!x){return [];}
  return x.engines.filter(function(e){
    return (!y||(e.y0<=+y&&e.y1>=+y))&&(!g||e.gk===g)&&(!fu||e.fuel===fu);
  }).sort(function(a,c){return a.hp-c.hp;});
}
function resolved(){
  if(!SEL.brand){return [];}
  return (EIX.byBrand[SEL.brand]||[]).filter(function(e){
    return (!SEL.model||e.model===SEL.model)&&
      (!SEL.year||(e.y0<=+SEL.year&&e.y1>=+SEL.year))&&
      (!SEL.fam||e.gk===SEL.fam)&&
      (!SEL.hp||e.hp===+SEL.hp)&&
      (!SEL.fuel||e.fuel===SEL.fuel);
  });
}
function ready(){return !!(SEL.brand&&SEL.model&&SEL.fam&&SEL.hp);}
function strictOK(){
  if(!ready()){return false;}
  var e=resolved()[0];
  if(!e){return false;}
  if(SEL.fuel&&e.fuel!==SEL.fuel){return false;}
  if(SEL.fam&&e.gk!==SEL.fam){return false;}
  if(SEL.hp&&e.hp!==+SEL.hp){return false;}
  return true;
}

function sync(){
  if(!CO.brand){return;}
  CO.brand.set(CAT.slice().sort(function(a,b){return norm(a.name).localeCompare(norm(b.name));}).map(function(b){
    var n=b.models.reduce(function(a,m){return a+m.engines.length;},0);
    return {v:b.id,t:b.name,m:b.models.length+" modeles "+n+" mot.",b:b.country};
  }),SEL.brand,false);

  var ms=SEL.brand?modelsOf(SEL.brand,SEL.year,SEL.fuel).map(function(m){
    return {v:m.id,t:m.name,m:"Fabr. "+m.y0+"-"+m.y1+" "+m.seg};
  }):[];
  if(SEL.model&&!ms.some(function(m){return m.v===SEL.model;})){SEL.model="";}
  CO.model.set(ms,SEL.model,!SEL.brand);

  var mm=SEL.model?M(SEL.brand,SEL.model):null;
  var ys=SEL.model?yearsOf(SEL.brand,SEL.model,SEL.fuel).map(function(y){
    var n=mm.engines.filter(function(e){return e.y0<=y&&e.y1>=y&&(!SEL.fuel||e.fuel===SEL.fuel);}).length;
    return {v:String(y),t:String(y),m:n+" motorisation(s)"};
  }):[];
  if(SEL.year&&!ys.some(function(y){return y.v===SEL.year;})){SEL.year="";}
  CO.year.set(ys,SEL.year,!SEL.model);

  var fs=SEL.model?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).map(function(f){
    var h=f.hp.slice().sort(function(a,b){return a-b;});
    return {v:f.k,t:famL(f.e),m:famM(f.e),b:h.length>1?h[0]+"-"+h[h.length-1]+" ch":h[0]+" ch"};
  }):[];
  if(SEL.fam&&!fs.some(function(f){return f.v===SEL.fam;})){SEL.fam="";SEL.hp="";}
  CO.fam.set(fs,SEL.fam,!SEL.model);

  var hs=[],seen={};
  (SEL.model?hpsOf(SEL.brand,SEL.model,SEL.year,SEL.fam,SEL.fuel):[]).forEach(function(e){
    var s=spec(e);
    var tqPart="";
    if(s.tq){tqPart=" "+(s.tqE?"~":"")+s.tq+" Nm";}
    var o={v:String(e.hp),t:e.hp+" ch",m:kw(e.hp)+" kW"+tqPart+" "+e.code};
    var k=o.v+o.m;
    if(!seen[k]){seen[k]=1;hs.push(o);}
  });
  if(SEL.hp&&!hs.some(function(h){return h.v===SEL.hp;})){SEL.hp="";}
  CO.hp.set(hs,SEL.hp,!SEL.model);

  [["s1",SEL.brand],["s2",SEL.model],["s3",SEL.year],["s4",SEL.fam],["s5",SEL.hp]].forEach(function(p){
    var n=$(p[0]);
    if(n){n.classList.toggle("dn",!!p[1]);}
  });

  var n=resolved().length;
  var st=$("beState");
  if(st){
    if(!SEL.brand){st.className="ch";st.textContent="Aucune selection";}
    else{
      st.className="ch "+(n?"ok":"wa");
      if(ready()){st.textContent=strictOK()?n+" motorisation correlee (stricte)":"correlation incoherente";}
      else{st.textContent=n?n+" motorisation(s) - affinez":"Combinaison sans moteur";}
    }
  }

  var b=B(SEL.brand);
  var f=(SEL.fam&&mm)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam;})[0]:null;
  var parts=[];
  if(b){parts.push(b.name);}
  if(mm){parts.push(mm.name+" ("+mm.y0+"-"+mm.y1+")");}
  if(SEL.year){parts.push(SEL.year);}
  if(SEL.fuel){parts.push(FUEL[SEL.fuel]);}
  if(f){parts.push(famL(f.e));}
  if(SEL.hp){parts.push(SEL.hp+" ch");}
  txt("beHint",parts.filter(Boolean).join(" > ")||"Correlation stricte : energie + cylindree + puissance");

  var dl=$("brandList");
  if(dl){dl.innerHTML=CAT.map(function(x){return "<option value='"+esc(x.name)+"'>";}).join("");}
}

function newSearch(){
  Object.keys(CO).forEach(function(k){if(CO[k]&&CO[k].close){CO[k].close();}});
  SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};
  FSEL=[];FIL.q="";
  var q=$("q");if(q){q.value="";}
  FIL.sev=[];FIL.kind="";FIL.dom=[];fLimit=200;
  var sk=$("selKind");if(sk){sk.value="";}
  var sf=$("selFuel");if(sf){sf.value="";}
  var sv=$("sevSeg");
  if(sv){[].forEach.call(sv.querySelectorAll("button"),function(b){b.setAttribute("aria-pressed","false");});}
  sync();renderDom();renderAll();toast("Champs vides - nouvelle recherche","ok");
}

function hits(f,e){
  if(f.y1<e.y0||f.y0>e.y1){return false;}
  if(f.scope==="rule"){return true;}
  if((f.brands||[]).indexOf(e.brand)<0){return false;}
  if(f.scope==="brand"){return FIL.bs;}
  if(f.scope==="model"){return csv(f.target).indexOf(e.model)>=0;}
  if(f.scope==="engine"){return slug(f.target)===e.famKey;}
  if(f.scope==="power"){return slug(f.target)===e.famKey&&f.hpv===e.hp;}
  return false;
}

function pool(strict){
  var eng=resolved();
  if(strict&&!ready()){return [];}
  var out=[],seen={};
  function add(f){if(!seen[f.id]){seen[f.id]=1;out.push(f);}}

  if(eng.length){
    eng.forEach(function(e){
      if(FIL.bs){(FIX.brand[e.brand]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1)){add(f);}});}
      (FIX.engine[e.brand+"|"+e.famKey]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1)){add(f);}});
      (FIX.power[e.brand+"|"+e.famKey+"|"+e.hp]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1)){add(f);}});
      (FIX.model[e.brand+"|"+e.model]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1)){add(f);}});
      virts(e).forEach(add);
    });
    if(FIL.rules){
      var rs={};
      eng.forEach(function(e){rules(e).forEach(function(x){if(!rs[x.id]){rs[x.id]=1;out.push(x);}});});
    }
    return out;
  }

  if(SEL.brand){
    if(FIL.bs){(FIX.brand[SEL.brand]||[]).forEach(add);}
    Object.keys(FIX.engine).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0){FIX.engine[k].forEach(add);}});
    Object.keys(FIX.power).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0){FIX.power[k].forEach(add);}});
    Object.keys(FIX.model).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0){FIX.model[k].forEach(add);}});
    if(FIL.rules){out=out.concat(rules(null));}
    return out;
  }

  out=FIX.all.slice();
  if(FIL.rules){out=out.concat(rules(null));}
  return out;
}

function applyF(list){
  var o=list.slice(),q=norm(FIL.q);
  if(q.length>=2){
    var t=q.split(/\s+/);
    o=o.filter(function(f){
      var h=norm([f.titre,f.sym,f.org,f.src,KIND[f.kind],(f.dtc||[]).join(" "),f.pro.join(" "),
        (f.dom||[]).map(function(d){return DM[d]?DM[d].n+" "+d:"";}).join(" ")].join(" "));
      return t.every(function(x){return h.indexOf(x)>=0;});
    });
  }
  if(FIL.sev.length){o=o.filter(function(f){return FIL.sev.indexOf(f.sev)>=0;});}
  if(FIL.kind){o=o.filter(function(f){return f.kind===FIL.kind;});}
  if(FIL.dom.length){o=o.filter(function(f){return (f.dom||[]).some(function(d){return FIL.dom.indexOf(d)>=0;});});}
  if(!FIL.done){o=o.filter(function(f){return !(NOTES[f.id]&&NOTES[f.id].done);});}
  var s=FIL.sort;
  o.sort(function(a,b){
    if(s==="sev"){return SEV[a.sev].r-SEV[b.sev].r||b.y1-a.y1;}
    if(s==="year"){return b.y1-a.y1;}
    if(s==="alpha"){return norm(a.titre).localeCompare(norm(b.titre));}
    if(s==="src"){return norm(a.src).localeCompare(norm(b.src));}
    return 0;
  });
  return o;
}
function current(){return applyF(pool(false));}
function strictCur(){return applyF(pool(true));}

function domPills(f){
  return (f.dom||[]).slice(0,5).map(function(d){
    var m=DM[d];
    if(!m){return "";}
    return "<span class='pl' style='border-color:var(--"+m.c+");color:var(--"+m.c+")'><svg class='i'><use href='#"+m.i+"'/></svg>"+esc(m.n)+"</span>";
  }).join("");
}

function fCard(f,chk){
  var dn=NOTES[f.id]&&NOTES[f.id].done;
  var d=el("div","fc "+f.sev+(dn?" dn":""));
  d.tabIndex=0;
  var h=[];
  h.push("<div class='fh'>");
  if(chk){h.push("<span class='fk' aria-checked='"+(FSEL.indexOf(f.id)>=0)+"'><svg class='i'><use href='#i-check'/></svg></span>");}
  h.push("<div class='ft'>"+esc(f.titre)+"</div></div>");
  h.push("<div class='fm'><span class='pl "+KCL[f.kind]+"'>"+KIND[f.kind]+"</span>");
  h.push("<span class='pl "+SCL[f.sev]+"'>"+SEV[f.sev].n+"</span>");
  h.push("<span class='pl'>"+f.y0+"-"+f.y1+"</span>");
  var scope=f.scope==="power"?"Puissance exacte":f.scope==="engine"?"Moteur exact":f.scope==="model"?"Modele":f.scope==="rule"?"Technologie":"Marque";
  h.push("<span class='pl"+(f.scope==="engine"||f.scope==="power"?" mx":"")+"'>"+scope+"</span>");
  if(f.virt){h.push("<span class='pl si'>renfort</span>");}
  if(dn){h.push("<span class='pl si'>Traitee</span>");}
  h.push("</div><div class='fm'>"+domPills(f)+"</div>");
  h.push("<div class='fs'>"+esc(f.sym)+"</div>");
  if(f.dtc&&f.dtc.length){
    h.push("<div class='dr'>"+f.dtc.map(function(c){return "<span class='dtc'>"+esc(c)+"</span>";}).join("")+"</div>");
  }
  h.push("<div class='fsr'>"+esc(f.src)+"</div>");
  d.innerHTML=h.join("");
  d.onclick=function(e){if(e.target&&e.target.closest&&e.target.closest(".fk")){return;}openF(f);};
  d.onkeydown=function(e){if(e.key==="Enter"){openF(f);}};
  if(chk){
    var c=d.querySelector(".fk");
    if(c){
      c.onclick=function(e){
        e.stopPropagation();
        var i=FSEL.indexOf(f.id);
        if(i>=0){FSEL.splice(i,1);}else{FSEL.push(f.id);}
        renderFaults();
      };
    }
  }
  return d;
}

function ey(i,t,x){return "<div class='ey'><svg class='i'><use href='#"+i+"'/></svg><h3 style='margin-bottom:6px'>"+esc(t)+"</h3><p>"+x+"</p></div>";}

function vehCard(){
  if(!SEL.brand){return "";}
  var eng=resolved(),b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null,e=eng[0];
  var all=strictCur(),crit=all.filter(function(f){return f.sev==="critique";}).length,s=e?spec(e):null;
  var h=[];
  h.push("<div class='vc'><div class='vb'>"+esc((b?b.name:"?").slice(0,3).toUpperCase()));
  h.push("<br><span style='font-size:9px;color:var(--m2)'>"+esc(b?b.country:"")+"</span></div>");
  h.push("<div style='min-width:0'><div class='vt'>"+esc([b?b.name:"",m?m.name:""].filter(Boolean).join(" ")));
  if(SEL.year){h.push(" <span style='color:var(--cy);font-size:.7em'>("+SEL.year+")</span>");}
  h.push("</div><div class='mo' style='font-size:13px;color:var(--cy);margin-top:4px'>");
  h.push(esc(e?famL(e)+" "+e.hp+" ch ("+kw(e.hp)+" kW) "+e.code:(m?m.engines.length+" motorisations":b.models.length+" modeles")));
  h.push("</div><div class='vm'>");
  if(m){h.push("<span class='tg dt'>Fabrication "+m.y0+"-"+m.y1+"</span><span class='tg'>"+esc(m.seg)+"</span>");}
  if(e){h.push("<span class='tg "+e.fuel+"'>"+FUEL[e.fuel]+"</span><span class='tg mo'>"+esc(e.code)+"</span>");}
  if(s&&!s.ev&&s.disp){h.push("<span class='tg mo'>"+s.disp+" cm3</span>");}
  if(s&&!s.ev&&s.cyl){h.push("<span class='tg'>"+s.cyl+" cyl.</span>");}
  if(s&&s.ev&&s.kwh){h.push("<span class='tg mo'>"+s.kwh+" kWh</span><span class='tg mo'>"+s.volt+" V</span>");}
  if(e){h.push("<span class='tg mo'>moteur "+e.y0+"-"+e.y1+"</span>");}
  if(eng.length>1){h.push("<span class='tg'>"+eng.length+" variantes</span>");}
  if(ready()&&strictOK()){h.push("<span class='tg dt'>correlation stricte OK</span>");}
  h.push("</div></div><div class='vs'>");
  h.push("<div class='vst'><b style='color:"+(crit?"var(--rd)":"var(--gr)")+"'>"+crit+"</b><span>Critiques</span></div>");
  h.push("<div class='vst'><b style='color:var(--am)'>"+all.length+"</b><span>Fiches</span></div>");
  h.push("<div class='vst'><b style='color:var(--cy)'>"+eng.length+"</b><span>Moteurs</span></div>");
  h.push("</div></div>");
  return h.join("");
}

function specPanel(){
  var eng=resolved();
  if(!SEL.brand||!eng.length){return "";}
  if(!SEL.fam||!SEL.hp){
    var rows=eng.slice().sort(function(a,b){return a.hp-b.hp;});
    var h=[];
    h.push("<div class='pn pd' style='margin-bottom:12px'><div class='sh'><div class='si k-te'><svg class='i'><use href='#i-piston'/></svg></div>");
    h.push("<div><h2>Motorisations reelles du modele</h2><div class='sb'>"+rows.length+" variante(s) - energie, cylindree puis puissance</div></div></div>");
    h.push("<div class='twrap'><table style='min-width:700px'><thead><tr><th>Cylindree type</th><th>Energie</th><th>cm3 / kWh</th><th>Puissance</th><th>Couple</th><th>Code</th><th>Fabrication</th><th></th></tr></thead><tbody>");
    rows.slice(0,90).forEach(function(e){
      var s=spec(e);
      h.push("<tr><td class='tn'>"+esc(famL(e))+"<div class='mi'>"+esc(s.feed)+"</div></td>");
      h.push("<td><span class='tg "+e.fuel+"'>"+FUEL[e.fuel]+"</span></td>");
      h.push("<td class='mo' style='color:var(--am)'>"+(s.ev?(s.kwh?s.kwh+" kWh":"-"):(s.disp||"-"))+"</td>");
      h.push("<td class='mo' style='color:var(--rd);font-weight:800'>"+e.hp+" ch<div class='mi'>"+kw(e.hp)+" kW</div></td>");
      h.push("<td class='mo' style='color:var(--gr)'>"+(s.tq?(s.tqE?"~":"")+s.tq:"-")+"</td>");
      h.push("<td class='mo'>"+esc(e.code)+"</td>");
      h.push("<td class='mo'>"+e.y0+"-"+e.y1+"</td>");
      h.push("<td><button class='bt sm' type='button' data-eng='"+esc(e.key)+"'><svg class='i'><use href='#i-eye'/></svg></button></td></tr>");
    });
    h.push("</tbody></table></div></div>");
    return h.join("");
  }

  var e=eng[0],s=spec(e),it,h=[];
  if(s.ev){
    it=[["","Batterie utile",(s.kwh?s.kwh+" kWh":"n.c."),s.plat],
      ["d","Architecture HV",s.volt+" V",s.volt>=800?"Charge DC ultra-rapide":"Charge DC standard"],
      ["b","Puissance",e.hp+" ch",kw(e.hp)+" kW"],
      ["d","Moteur",s.arch,s.lay],
      ["","Transmission",s.dist,"Rapport fixe"],
      ["a","Code moteur",e.code,e.y0+"-"+e.y1]];
  }else{
    var dispText=s.disp?s.disp+" cm3":"n.c.";
    var dispDetail=s.disp?(s.disp/1000).toFixed(1).replace(".",",")+" L":"n.c.";
    if(s.disp&&s.exact){dispDetail+=" - exact";}
    else if(s.disp){dispDetail+=" - nominal";}
    it=[["a","Cylindree",dispText,dispDetail],
      ["d","Architecture",s.lay,s.cyl?s.cyl+" cylindres":""],
      ["","Alimentation",s.feed,""],
      ["c","Couple maxi",s.tq?(s.tqE?"~ "+s.tq+" Nm":s.tq+" Nm"):"n.c.",s.tqE?"estimation atelier":"valeur constructeur"],
      ["b","Puissance",e.hp+" ch",kw(e.hp)+" kW"],
      ["","Distribution",s.dist,/humide/.test(norm(s.dist))?"bain d'huile":""],
      ["a","Code moteur",e.code,e.y0+"-"+e.y1]];
  }

  h.push("<div class='pn pd' style='margin-bottom:12px'><div class='sh'><div class='si k-te'><svg class='i'><use href='#"+(s.ev?"i-batt":"i-piston")+"'/></svg></div>");
  h.push("<div><h2>Fiche moteur - "+esc(famL(e))+" "+e.hp+" ch</h2><div class='sb'>"+esc(e.brandName)+" "+esc(e.modelName)+" "+esc(e.code)+" "+esc(e.tech||"-")+"</div></div>");
  h.push("<span class='pl mx'>correlation stricte</span></div><div class='spec'>");
  it.forEach(function(p){
    h.push("<div class='spi "+p[0]+"'><div class='sk'>"+esc(p[1])+"</div><div class='sv'>"+esc(p[2])+"</div>");
    if(p[3]){h.push("<div class='sd'>"+esc(p[3])+"</div>");}
    h.push("</div>");
  });
  h.push("</div>");
  if(!s.ev&&/humide/.test(norm(s.dist))){h.push("<div class='nt wa' style='margin-top:11px'><b>Distribution en bain d'huile.</b> Controle de la largeur au gabarit et inspection de la crepine a chaque entretien.</div>");}
  if(s.ev){h.push("<div class='nt in' style='margin-top:11px'><b>Vehicule electrique.</b> Aucun entretien moteur thermique : pack HV, liquide dedie, reducteur et freinage regeneratif.</div>");}
  h.push("</div>");
  return h.join("");
}

function bindEng(r){
  if(!r){return;}
  [].forEach.call(r.querySelectorAll("[data-eng]"),function(b){
    b.onclick=function(){
      var e=EIX.all.filter(function(x){return x.key===b.dataset.eng;})[0];
      if(e){loadEng(e);}
    };
  });
}

function revsFor(e){
  var s=spec(e),hay=norm(e.fam+" "+e.code+" "+(e.tech||"")+" "+s.feed);
  return allRevs().filter(function(r){
    if((r.brands||[]).indexOf(e.brand)<0){return false;}
    if(!ov(r.y0,r.y1,e.y0,e.y1)){return false;}
    if(!r.match){return true;}
    var re;
    try{re=new RegExp(r.match,"i");}catch(ex){
      return norm(r.match).split(/\s+/).every(function(t){return hay.indexOf(t)>=0;});
    }
    return re.test(e.fam)||re.test(e.code)||re.test(e.tech||"");
  });
}

function revCard(r,e){
  var dk=r.oldKm?Math.round((r.newKm-r.oldKm)/r.oldKm*100):null;
  var yrs=(e&&r.newKm)?Math.round(r.newKm/USE.km*10)/10:null;
  var h=[];
  h.push("<div class='rc'><div class='rh'><div class='si k-mg' style='width:29px;height:29px'><svg class='i'><use href='#i-clock'/></svg></div>");
  h.push("<div style='flex:1;min-width:0'><h3 style='font-size:14px'>"+esc(r.organ)+"</h3><div class='mi'>");
  h.push(esc((r.brands||[]).map(function(b){var x=B(b);return x?x.name:b;}).join(" ")));
  if(r.match){h.push(" "+esc(r.match.replace(/\\\./g,".").replace(/\|/g," / ")));}
  h.push("</div></div>");
  if(dk!==null){h.push("<span class='dl "+(dk>0?"up":"")+"'>"+(dk>0?"+":"")+dk+" % km</span>");}
  h.push("</div><div class='rns'>");
  h.push("<div class='rn ol'><div class='rl'>Ancien</div><div class='rv'>"+(r.oldKm?nf(r.oldKm)+" km":"sans echeance")+"</div><div class='mi'>"+(r.oldMo?moT(r.oldMo):"-")+"</div></div>");
  h.push("<span class='arw'>-&gt;</span>");
  h.push("<div class='rn nw'><div class='rl'>Revise</div><div class='rv'>"+nf(r.newKm)+" km</div><div class='mi'>"+(r.newMo?moT(r.newMo):"-")+"</div></div>");
  if(yrs){h.push("<div class='rn'><div class='rl'>A "+nf(USE.km)+" km/an</div><div class='rv' style='color:var(--cy)'>"+String(yrs).replace(".",",")+" ans</div></div>");}
  h.push("</div><div class='nt mg' style='margin-top:10px;font-size:12px'><b>"+esc(r.src)+".</b> "+esc(r.note)+" <b>Confirmer au VIN.</b></div></div>");
  return h.join("");
}

function planFor(e){
  var s=spec(e),rv=revsFor(e),f=USE.sev==="severe"?.6:(USE.sev==="mixte"?.8:1);
  var base=[15000,30000,60000,90000,120000,160000].map(function(k){return Math.max(5000,Math.round(k*f/5000)*5000);});
  var steps=base.concat(rv.map(function(r){return r.newKm;}).filter(function(k){return k>0&&k<=220000;}))
    .filter(function(k,i,a){return a.indexOf(k)===i;}).sort(function(a,b){return a-b;});
  var wet=/humide/.test(norm(s.dist)),chain=/chain/.test(norm(s.dist)),ev=s.ev,die=e.fuel==="D",hy=e.fuel==="H"||e.fuel==="P";
  var scr=/scr|adblue/.test(norm((e.tech||"")+" "+s.feed)),gpf=/gpf/.test(norm(e.tech||""));

  return steps.map(function(km,i){
    var ops=[];
    function add(t,c,r){ops.push({t:t,c:!!c,r:!!r});}
    rv.filter(function(r){return r.newKm===km;}).forEach(function(r){
      var tx=r.organ+" - intervalle revise : "+nf(r.newKm)+" km";
      if(r.newMo){tx+=" / "+moT(r.newMo);}
      if(r.oldKm){tx+=" (au lieu de "+nf(r.oldKm)+" km)";}
      add(tx,1,1);
    });

    if(ev){
      if(i===0){add("Controle visuel pack HV cablage orange et connecteurs");}
      add("Filtre habitacle charbon actif");
      add("Controle SOH batterie et delta de cellules");
      if(km>=30000){add("Controle liquide refroidissement pack HV");}
      if(km>=60000){add("Liquide de frein DOT 4 (2 ans)");}
      if(km>=90000){add("Controle circuit refroidissement pack (pompe LDR echangeur)");}
      if(km>=120000){add("Remplacement liquide pack HV",1);add("Controle isolement HV megohmetre",1);add("Huile de reducteur",1);}
      if(km>=160000){add("Controle complet pack contacteurs et chargeur embarque",1);}
      add("Nettoyage / graissage etriers (corrosion par regeneratif)");
      if(USE.clim==="froid"){add("Preconditionnement pack avant charge DC pompe a chaleur");}
      if(USE.clim==="chaud"){add("Controle temperature pack et debit en charge rapide");}
    }else{
      if(i===0||km%30000===0){add("Vidange huile normee constructeur + filtre a huile");}
      if(km%30000===0||km<=15000){add("Filtre habitacle");}
      if(km>=60000&&km%60000===0){add("Filtre a air moteur");}
      if(die&&km>=60000&&km%60000===0){add("Filtre a gasoil",1);}
      if(!die&&km>=40000&&km%40000===0){
        var tx="Bougies d'allumage";
        if(hy){tx+=" (iridium selon preco)";}
        add(tx);
      }
      if(km>=60000&&km%60000===0){add("Liquide de frein DOT 4 (2 ans)");}
      if(scr&&km%30000===0){add("Controle SCR : injecteur AdBlue pompe cristallisation",1);}
      if(die&&km%30000===0){add("Controle FAP : charge de suie delta P regenerations");}
      if(gpf&&km>=60000){add("Controle GPF / catalyseur (contre-pression)");}
      if(wet){if(km%30000===0){add("Controle largeur courroie humide au gabarit + debris carter",1);}}
      else if(chain){if(km>=120000){add("Controle allongement chaine ecoute a froid",1);}}
      else if(km>=120000){add("Kit distribution + galets + pompe a eau",1);}
      if(hy&&km%30000===0){add("Controle systeme hybride : onduleur LDR isolement HV");}
      if(km>=120000){add("Liquide de refroidissement moteur / onduleur");}
      if(km>=90000){add("Huile ponts / boite de transfert si AWD");}
      if(km>=120000){add("Controle trains roulants rotules et geometrie");}
      if(km>=160000){add("Controle turbo injecteurs (debits retour) et compressions",1);}
      if(USE.sev==="severe"&&km%20000===0){add("Usage severe : analyse huile nettoyage EGR controle turbo",1);}
      if(USE.clim==="froid"&&km%30000===0){add("Climat froid : 12 V prechauffage thermostat");}
      if(USE.clim==="chaud"&&km%30000===0){add("Climat chaud : clim condenseur circuit LDR");}
    }
    return {km:km,mo:Math.round(km/USE.km*12),ops:ops,rev:rv.some(function(x){return x.newKm===km;})};
  });
}

function renderGate(){
  var g=$("dGate");
  if(!g){return;}
  if(ready()){g.innerHTML="";return;}
  var b=B(SEL.brand),m=SEL.brand&&SEL.model?M(SEL.brand,SEL.model):null;
  var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam;})[0]:null;
  var st=[["1","Marque",SEL.brand,b?b.name:"","brand"],
    ["2","Modele",SEL.model,m?m.name+" ("+m.y0+"-"+m.y1+")":"","model"],
    ["3","Energie",SEL.fuel,SEL.fuel?FUEL[SEL.fuel]:"","fuel"],
    ["4","Cylindree type",SEL.fam,f?famL(f.e):"","fam"],
    ["5","Puissance reelle",SEL.hp,SEL.hp?SEL.hp+" ch":"","hp"]];
  var h=[];
  h.push("<div class='pn pd' style='margin-bottom:12px;border-color:rgba(255,179,0,.35)'>");
  h.push("<div class='sh'><div class='si k-am'><svg class='i'><use href='#i-lock'/></svg></div>");
  h.push("<div><h2>Correlation stricte requise</h2><div class='sb'>Energie + cylindree + puissance doivent correspondre exactement au modele et a la date de fabrication.</div></div>");
  h.push("<span class='sp'></span><button class='bt sm' type='button' id='gRand'><svg class='i'><use href='#i-dice'/></svg>Exemple complet</button></div>");
  h.push("<div class='g4s'>");
  st.forEach(function(p){
    h.push("<button class='gs"+(p[2]?" dn":"")+"' type='button' data-go='"+p[4]+"'><span class='gn'>"+(p[2]?"OK":p[0])+"</span>");
    h.push("<span style='min-width:0'><span class='gt'>"+esc(p[1])+"</span><span class='gv'>"+esc(p[3]||"a selectionner")+"</span></span></button>");
  });
  h.push("</div></div>");
  g.innerHTML=h.join("");
  [].forEach.call(g.querySelectorAll("[data-go]"),function(x){
    x.onclick=function(){
      if(x.dataset.go==="fuel"){var s=$("selFuel");if(s){s.scrollIntoView({block:"center",behavior:"smooth"});s.focus();}return;}
      var c=CO[x.dataset.go];
      if(c&&c.btn){c.btn.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){c.open();},250);}
    };
  });
  var gr=$("gRand");
  if(gr){gr.onclick=function(){var e=EIX.all;if(e.length){loadEng(e[Math.floor(Math.random()*e.length)]);}};}
}

function renderDiag(){
  renderGate();
  var dv=$("dVeh");if(dv){dv.innerHTML=ready()?vehCard():"";}
  var ds=$("dSpec");if(ds){ds.innerHTML=specPanel();bindEng(ds);}
  var box=$("dF"),tb=$("dT"),dd=$("dD");
  if(!ready()){
    if(box){box.innerHTML=ey("i-lock","En attente de correlation","Selectionnez marque modele energie motorisation et puissance.");}
    if(tb){tb.innerHTML=ey("i-book","En attente","Les TSB apparaitront pour la motorisation exacte.");}
    if(dd){dd.innerHTML=ey("i-bolt","En attente","Les DTC correles apparaitront apres selection.");}
    txt("dFSub","Selection incomplete");txt("dTSub","Selection incomplete");
    return;
  }
  var all=strictCur();
  var p=all.filter(function(f){return f.kind!=="tsb";});
  var t=all.filter(function(f){return f.kind==="tsb";});
  var nv=all.filter(function(f){return f.virt;}).length;
  var fSub=p.length+" fiche(s) "+SEL.hp+" ch";
  if(SEL.fuel){fSub+=" "+FUEL[SEL.fuel];}
  if(nv){fSub+=" dont "+nv+" renfort";}
  txt("dFSub",fSub);
  txt("dTSub",t.length+" bulletin(s) pour cette motorisation");
  if(box){
    box.innerHTML="";
    if(!p.length){box.innerHTML=ey("i-ok","Aucune fiche","Aucune panne ne correspond a cette combinaison et aux filtres actifs.");}
    else{p.slice(0,70).forEach(function(f){box.appendChild(fCard(f,false));});}
  }
  if(tb){
    tb.innerHTML="";
    if(!t.length){tb.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB pour cette correlation.");}
    else{t.slice(0,40).forEach(function(f){tb.appendChild(fCard(f,false));});}
  }
  var codes=uniq([].concat.apply([],all.map(function(f){return f.dtc||[];}))).sort();
  var ddHtml;
  if(codes.length){
    ddHtml=codes.slice(0,26).map(function(c){
      var d=DTC[c];
      var hh=["<div class='dsc' style='margin-bottom:7px'><div class='dsc-h'><span class='dtc'>"+esc(c)+"</span>"+(d?esc(d[0]):"Code correle")+"</div>"];
      if(d){hh.push("<div class='dsc-b' style='padding:9px 12px;font-size:12.5px'><b style='color:var(--am)'>Causes :</b> "+esc(d[1])+"<br><b style='color:var(--cy)'>Controle :</b> "+esc(d[2])+"</div>");}
      hh.push("</div>");
      return hh.join("");
    }).join("");
  }else{ddHtml=ey("i-bolt","Aucun DTC","Aucun code rattache.");}
  if(dd){dd.innerHTML=ddHtml;}
}

function renderFaults(){
  var fv=$("fVeh");if(fv){fv.innerHTML=vehCard();}
  var all=current();
  txt("fSub",nf(all.length)+" fiche(s) "+FSEL.length+" selectionnee(s)");
  var box=$("fList");
  if(!box){return;}
  box.innerHTML="";
  if(!all.length){box.innerHTML=ey("i-ok","Rien a signaler","Aucune fiche ne correspond aux filtres actifs.");}
  else{
    all.slice(0,fLimit).forEach(function(f){box.appendChild(fCard(f,canW()));});
    if(all.length>fLimit){
      var m=el("button","bt p","<svg class='i'><use href='#i-down'/></svg>Afficher 200 de plus ("+nf(all.length-fLimit)+")");
      m.type="button";m.onclick=function(){fLimit+=200;renderFaults();};
      box.appendChild(m);
    }
  }
  dis("bBulkDone",FSEL.length===0||!canW());
  dis("bBulkCopy",FSEL.length===0||!canW());
  txt("bF",nf(all.length));
}

function renderTsb(){
  var tv=$("tVeh");if(tv){tv.innerHTML=vehCard();}
  var all=pool(false).filter(function(f){return f.kind==="tsb";});
  var q=norm(tsbQ);
  if(q){all=all.filter(function(f){return norm([f.titre,f.sym,f.org,(f.dtc||[]).join(" ")].join(" ")).indexOf(q)>=0;});}
  all=applyF(all);
  txt("tSub",nf(all.length)+" bulletin(s) technique(s)");
  var box=$("tList");
  if(!box){return;}
  box.innerHTML="";
  if(!all.length){box.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB ne correspond a la correlation et au filtre.");}
  else{all.slice(0,120).forEach(function(f){box.appendChild(fCard(f,false));});}
  txt("bT",nf(all.length));
}

function renderServ(){
  var sv=$("sVeh");if(sv){sv.innerHTML=ready()?vehCard():"";}
  var ss=$("sSpec");if(ss){ss.innerHTML=specPanel();bindEng(ss);}
  var box=$("sPlan"),rl=$("revList");
  if(!ready()){
    if(rl){rl.innerHTML=ey("i-clock","Motorisation non identifiee","Selectionnez le vehicule complet pour les revisions applicables.");}
    if(box){box.innerHTML=ey("i-wrench","Selection incomplete","Le plan exact necessite energie motorisation et puissance identifiees.");}
    txt("rSub","En attente");txt("sSub","En attente");txt("bR","0");
    renderRevAll();return;
  }
  var e=resolved()[0],rv=revsFor(e),plan=planFor(e);
  txt("bR",rv.length);
  txt("rSub",rv.length?rv.length+" revision(s) applicable(s) a "+famL(e)+" "+e.hp+" ch":"Aucune revision documentee pour cette motorisation");
  if(rl){rl.innerHTML=rv.length?rv.slice(0,30).map(function(r){return revCard(r,e);}).join(""):ey("i-ok","Aucune revision","Les intervalles d'origine s'appliquent.");}
  txt("sSub",famL(e)+" "+e.hp+" ch "+FUEL[e.fuel]+" "+e.code+" "+nf(USE.km)+" km/an "+USE.sev+" "+USE.clim);
  if(box){
    box.innerHTML="";
    plan.forEach(function(st,i){
      var d=el("div","stp"+(st.rev?" rv":""));
      var hh=[];
      hh.push("<div class='kmb"+((st.rev||st.km>=120000)?" al":"")+"'><b>"+nf(st.km)+"</b><span>km"+(i<4?" entretien "+(i+1):"")+"</span><span class='tm'>~ "+moT(st.mo)+"</span></div><div class='ops'>");
      st.ops.forEach(function(o){
        hh.push("<div class='op2"+(o.r?" rv":(o.c?" cr":""))+"'><svg class='i'><use href='#"+(o.r?"i-clock":(o.c?"i-warn":"i-check"))+"'/></svg><span>"+esc(o.t));
        if(o.r){hh.push("<span class='ot rv'>revise</span>");}
        else if(o.c){hh.push("<span class='ot'>critique</span>");}
        hh.push("</span></div>");
      });
      hh.push("</div>");
      d.innerHTML=hh.join("");
      box.appendChild(d);
    });
  }
  renderRevAll();
}

function renderRevAll(){
  var box=$("revAllList");
  if(!box){return;}
  var rows=allRevs(),q=norm(revQ);
  if(q){rows=rows.filter(function(r){return norm([r.organ,r.src,r.note,(r.brands||[]).join(" ")].join(" ")).indexOf(q)>=0;});}
  txt("revAllSub",nf(rows.length)+" revision(s) sur "+nf(allRevs().length));
  box.innerHTML=rows.length?rows.slice(0,80).map(function(r){return revCard(r,null);}).join(""):ey("i-search","Aucune revision","Aucune entree ne correspond.");
}

function renderDom(){
  var p=pool(false),c={};
  p.forEach(function(f){(f.dom||[]).forEach(function(d){c[d]=(c[d]||0)+1;});});
  var s=$("domStrip");
  if(!s){return;}
  s.innerHTML="";
  DOM.forEach(function(dd){
    var b=el("button","dc"+(c[dd[0]]?"":" z"));
    b.type="button";
    b.dataset.on=FIL.dom.indexOf(dd[0])>=0?"1":"0";
    b.innerHTML="<svg class='i'><use href='#"+dd[2]+"'/></svg>"+esc(dd[1])+"<span class='q'>"+(c[dd[0]]||0)+"</span>";
    b.onclick=function(){
      var i=FIL.dom.indexOf(dd[0]);
      if(i>=0){FIL.dom.splice(i,1);}else{FIL.dom.push(dd[0]);}
      fLimit=200;renderDom();renderAll();
    };
    s.appendChild(b);
  });
  txt("domSel",FIL.dom.length?FIL.dom.map(function(d){return DM[d]?DM[d].n:d;}).join(", "):"tous");
}

function renderCov(){
  var p=pool(false),c={},cr={};
  p.forEach(function(f){(f.dom||[]).forEach(function(d){c[d]=(c[d]||0)+1;if(f.sev==="critique"){cr[d]=(cr[d]||0)+1;}});});
  txt("covSub",nf(p.length)+" fiche(s) "+Object.keys(c).length+"/"+DOM.length+" domaines documentes");
  var g=$("covGrid");
  if(!g){return;}
  g.innerHTML="";
  DOM.forEach(function(dd){
    var b=el("button","cvi"+(c[dd[0]]?"":" z"));
    b.type="button";
    var hh=["<span class='ci k-"+dd[3]+"'><svg class='i'><use href='#"+dd[2]+"'/></svg></span><span class='cn'>"+esc(dd[1])];
    if(cr[dd[0]]){hh.push("<div class='mi' style='color:var(--rd)'>"+cr[dd[0]]+" critique(s)</div>");}
    hh.push("</span><span class='cq' style='color:var(--"+dd[3]+")'>"+(c[dd[0]]||0)+"</span>");
    b.innerHTML=hh.join("");
    b.onclick=function(){FIL.dom=[dd[0]];fLimit=200;renderDom();renderAll();showView("faults");};
    g.appendChild(b);
  });
  var list=applyF(p),box=$("domList");
  if(!box){return;}
  box.innerHTML="";
  txt("domTitle",FIL.dom.length?"Fiches des domaines selectionnes":"Fiches du referentiel");
  txt("domSub",nf(list.length)+" fiche(s)");
  if(!list.length){box.innerHTML=ey("i-search","Aucune fiche","Aucune fiche pour ces filtres.");}
  else{list.slice(0,80).forEach(function(f){box.appendChild(fCard(f,false));});}
}

function renderCat(){
  var eng=EIX.all;
  html("catStats",[["Marques",CAT.length,"cy"],
    ["Modeles",CAT.reduce(function(a,b){return a+b.models.length;},0),"vi"],
    ["Motorisations",eng.length,"am"],
    ["Fiches",FAULTS.length+RULES.length,"rd"]]
    .map(function(p){return "<div class='st'><div class='sv' style='color:var(--"+p[2]+")'>"+nf(p[1])+"</div><div class='sl'>"+p[0]+"</div></div>";}).join(""));
  txt("bC",nf(eng.length));
  var rows=eng.slice(),q=norm(CUI.q);
  if(q){rows=rows.filter(function(e){return norm([e.brandName,e.modelName,famL(e),e.code,e.tech,FUEL[e.fuel],e.hp].join(" ")).indexOf(q)>=0;});}
  var k=CUI.sort,d=CUI.dir;
  rows.sort(function(a,b){
    var r=0;
    if(k==="brand"){r=norm(a.brandName).localeCompare(norm(b.brandName))||norm(a.modelName).localeCompare(norm(b.modelName));}
    else if(k==="model"){r=norm(a.modelName).localeCompare(norm(b.modelName));}
    else if(k==="years"){r=a.y0-b.y0;}
    else if(k==="fam"){r=norm(famL(a)).localeCompare(norm(famL(b)));}
    else if(k==="disp"){r=(spec(a).disp||0)-(spec(b).disp||0);}
    else if(k==="hp"||k==="kw"){r=a.hp-b.hp;}
    else if(k==="code"){r=a.code.localeCompare(b.code,"fr");}
    else if(k==="fuel"){r=a.fuel.localeCompare(b.fuel);}
    return r*d;
  });
  var pages=Math.max(1,Math.ceil(rows.length/CUI.size));
  CUI.page=clamp(CUI.page,0,pages-1);
  var sl=rows.slice(CUI.page*CUI.size,(CUI.page+1)*CUI.size),tb=$("catB");
  if(!tb){return;}
  tb.innerHTML="";
  sl.forEach(function(e){
    var s=spec(e),tr=el("tr",CUI.sel.indexOf(e.key)>=0?"sl":"");
    var hh=[];
    hh.push("<td><span class='fk' aria-checked='"+(CUI.sel.indexOf(e.key)>=0)+"'><svg class='i'><use href='#i-check'/></svg></span></td>");
    hh.push("<td class='tn'>"+esc(e.brandName)+"</td>");
    hh.push("<td class='tn'>"+esc(e.modelName)+"<div class='mi'>"+esc(e.seg)+"</div></td>");
    hh.push("<td class='mo'>"+e.y0+"-"+e.y1+"</td>");
    hh.push("<td class='tn'>"+esc(famL(e))+"</td>");
    hh.push("<td class='mo' style='color:var(--am)'>"+(s.ev?(s.kwh?s.kwh+" kWh":"-"):(s.disp||"-"))+"</td>");
    hh.push("<td class='mo' style='color:var(--rd);font-weight:800'>"+e.hp+"</td>");
    hh.push("<td class='mo'>"+kw(e.hp)+"</td>");
    hh.push("<td class='mo'>"+esc(e.code)+"</td>");
    hh.push("<td><span class='tg "+e.fuel+"'>"+FUEL[e.fuel]+"</span></td>");
    hh.push("<td class='mi'>"+esc(e.tech||"-")+"</td>");
    hh.push("<td><button class='bt sm' type='button' data-l='1'><svg class='i'><use href='#i-eye'/></svg></button></td>");
    tr.innerHTML=hh.join("");
    var c=tr.querySelector(".fk");
    if(c){
      c.onclick=function(ev){
        ev.stopPropagation();
        var i=CUI.sel.indexOf(e.key);
        if(i>=0){CUI.sel.splice(i,1);}else{CUI.sel.push(e.key);}
        renderCat();
      };
    }
    var lb=tr.querySelector("[data-l]");
    if(lb){lb.onclick=function(ev){ev.stopPropagation();loadEng(e);};}
    tr.ondblclick=function(){loadEng(e);};
    tb.appendChild(tr);
  });
  if(!sl.length){tb.innerHTML="<tr><td colspan='12'>"+ey("i-search","Aucun resultat","Aucune motorisation ne correspond.")+"</td></tr>";}
  txt("catSub",nf(rows.length)+" motorisation(s) tri "+k+" selection "+CUI.sel.length);
  txt("catPg","Page "+(CUI.page+1)+" / "+pages);
  dis("catP",CUI.page===0);
  dis("catN",CUI.page>=pages-1);
  dis("bCatLoad",CUI.sel.length===0);
  [].forEach.call(document.querySelectorAll("#catT th.so"),function(th){th.classList.toggle("ac",th.dataset.k===k);});
  renderViews();
}

function loadEng(e){
  SEL={brand:e.brand,model:e.model,year:String(clamp(Math.max(e.y0,2006),2006,2027)),
    fam:e.gk,hp:String(e.hp),fuel:e.fuel};
  var sf=$("selFuel");if(sf){sf.value=e.fuel;}
  fLimit=200;sync();renderDom();renderAll();
  toast(e.brandName+" "+e.modelName+" "+FUEL[e.fuel]+" "+famL(e)+" "+e.hp+" ch","ok");
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderViews(){
  var box=$("views");
  if(!box){return;}
  if(!VIEWS.length){box.innerHTML=ey("i-save","Aucune vue memorisee","Configurez le banc puis Memoriser. Glissez pour reordonner.");return;}
  box.innerHTML="";
  VIEWS.forEach(function(v,i){
    var d=el("div","sv2");
    d.draggable=canW();
    d.innerHTML="<span class='gr'><svg class='i'><use href='#i-grip'/></svg></span><div style='flex:1;min-width:0'>"+
      "<div style='font-weight:750;font-size:13px'>"+esc(v.name)+"</div><div class='mi'>"+esc(v.label)+"</div></div>"+
      "<button class='bt sm p' type='button' data-a='ap'>Appliquer</button>"+
      "<button class='bt sm r' type='button' data-a='de'"+(canW()?"":" disabled")+"><svg class='i'><use href='#i-trash'/></svg></button>";
    d.querySelector("[data-a='ap']").onclick=function(){
      SEL=Object.assign({fuel:""},v.sel);FIL.q=v.q||"";
      var qEl=$("q");if(qEl){qEl.value=FIL.q;}
      FIL.dom=(v.dom||[]).slice();USE=Object.assign({},v.use||USE);fLimit=200;
      var km=$("kmY");if(km){km.value=USE.km;}
      txt("kmYL",nf(USE.km)+" km/an");
      var ss=$("selSev");if(ss){ss.value=USE.sev;}
      var sc=$("selClim");if(sc){sc.value=USE.clim;}
      var sf=$("selFuel");if(sf){sf.value=SEL.fuel||"";}
      sync();renderDom();renderAll();toast("Vue appliquee","ok");
    };
    d.querySelector("[data-a='de']").onclick=function(){
      if(!canW()){return;}
      var rm=VIEWS.splice(i,1)[0];
      saveAux();renderViews();
      toast("Vue supprimee","wa",function(){VIEWS.splice(i,0,rm);saveAux();renderViews();});
    };
    d.addEventListener("dragstart",function(ev){
      if(!canW()){ev.preventDefault();return;}
      d.classList.add("dg");ev.dataTransfer.setData("text/plain",String(i));
    });
    d.addEventListener("dragend",function(){d.classList.remove("dg");});
    d.addEventListener("dragover",function(ev){if(canW()){ev.preventDefault();d.classList.add("o2");}});
    d.addEventListener("dragleave",function(){d.classList.remove("o2");});
    d.addEventListener("drop",function(ev){
      ev.preventDefault();d.classList.remove("o2");
      if(!canW()){return;}
      var f=+ev.dataTransfer.getData("text/plain");if(f===i){return;}
      var it=VIEWS.splice(f,1)[0];VIEWS.splice(i,0,it);
      saveAux();renderViews();
    });
    box.appendChild(d);
  });
}

function seenEngineKey(e){
  var s=spec(e);
  return String(e.brand||"").toLowerCase()+"|"+
         String(e.model||"").toLowerCase()+"|"+
         String(e.gk||e.famKey||"").toLowerCase()+"|"+
         String(Number(e.hp)||0)+"|"+
         String(e.code||"").toUpperCase()+"|"+
         String(s.kwh||"");
}

function isBlockedEngine(e){
  var b=String(e.brand||"").toLowerCase();
  var m=String(e.model||"").toLowerCase();
  var hp=Number(e.hp)||0;
  var fam=norm(e.fam||e.gk||"");

  for(var i=0;i<BLOCK_REAL.length;i++){
    var x=BLOCK_REAL[i];

    if(String(x[0]||"").toLowerCase()!==b){continue;}
    if(String(x[1]||"").toLowerCase()!==m){continue;}
    if(x[2]&&Number(x[2])!==hp){continue;}

    if(x[3]){
      var f=norm(x[3]);
      if(f!==fam&&fam.indexOf(f)<0&&f.indexOf(fam)<0){continue;}
    }

    return true;
  }

  return false;
}

function normalizeEngineForModel(m,e,idx){
  e.brand=m.brand;
  e.brandName=m.brandName;
  e.model=m.id;
  e.modelName=m.name;
  e.seg=m.seg;
  e.my0=Number(m.y0)||2006;
  e.my1=Number(m.y1)||2027;

  e.y0=Math.max(Number(e.y0)||e.my0,e.my0);
  e.y1=Math.min(Number(e.y1)||e.my1,e.my1);
  if(e.y1<e.y0){e.y1=e.y0;}

  var s=spec(e);
  e.gk=String(e.famKey||slug(e.fam||""))+(s.ev?"|"+(s.kwh||""):"");
  e.disp=s.ev?s.kwh:s.disp;
  e.key=String(e.brand)+"/"+String(e.model)+"/"+String(e.famKey||slug(e.fam||""))+"/"+String(Number(e.hp)||0)+"/"+String(idx||0);

  return e;
}

function addRealEngine(m,e,seen){
  if(!m||!e){return false;}

  e.hp=Number(e.hp)||0;
  if(e.hp<=0){return false;}

  if(!FUEL[e.fuel]){e.fuel="E";}

  normalizeEngineForModel(m,e,m.engines.length);

  if(isBlockedEngine(e)){return false;}

  var k=seenEngineKey(e);
  if(seen[k]){return false;}

  seen[k]=1;
  m.engines.push(e);
  return true;
}

function addParsedModelToBrand(b,line,r,seen){
  var mo=parseLine(b,line);
  if(!mo||!mo.engines||!mo.engines.length){return 0;}

  var target=null;
  for(var i=0;i<b.models.length;i++){
    var x=b.models[i];
    if(
      x.id===mo.id||
      slug(x.id)===slug(mo.id)||
      norm(x.name)===norm(mo.name)
    ){
      target=x;
      break;
    }
  }

  var parsed=mo.engines.slice();

  if(!target){
    target=mo;
    target.engines=[];
    b.models.push(target);
    r.models++;
  }

  var n=0;
  parsed.forEach(function(e){
    if(addRealEngine(target,e,seen)){n++;}
  });

  r.engines+=n;
  return n;
}

function discover(){
  var r={brands:0,models:0,engines:0};
  var seen={};

  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines.forEach(function(e){
        seen[seenEngineKey(e)]=1;
      });
    });
  });

  Object.keys(MISS).forEach(function(bid){
    if(B(bid)){return;}

    var arr=MISS[bid];
    var b={id:bid,name:arr[0],country:arr[1],models:[]};

    String(arr[2]).split("\n")
      .map(function(l){return l.trim();})
      .filter(Boolean)
      .forEach(function(l){
        addParsedModelToBrand(b,l,r,seen);
      });

    if(b.models.length){
      CAT.push(b);
      r.brands++;
    }
  });

  Object.keys(MISSMODELS).forEach(function(bid){
    var b=B(bid);
    if(!b){return;}

    String(MISSMODELS[bid]).split("\n")
      .map(function(l){return l.trim();})
      .filter(Boolean)
      .forEach(function(l){
        addParsedModelToBrand(b,l,r,seen);
      });
  });

  Object.keys(EXTEND).forEach(function(bid){
    var b=B(bid);
    if(!b){return;}

    var ext=EXTEND[bid];
    Object.keys(ext).forEach(function(key){
      addParsedModelToBrand(b,String(ext[key]),r,seen);
    });
  });

  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines=m.engines.filter(function(e){
        return e&&
          Number(e.hp)>0&&
          FUEL[e.fuel]&&
          Number(e.y0)<=Number(e.y1)&&
          !isBlockedEngine(e);
      });

      m.engines.sort(function(a,c){
        return (Number(a.hp)||0)-(Number(c.hp)||0)||
          norm(a.fam||"").localeCompare(norm(c.fam||""));
      });

      m.engines.forEach(function(e,i){
        normalizeEngineForModel(m,e,i);
      });

      var seen2={};
      m.engines=m.engines.filter(function(e){
        var k=seenEngineKey(e);
        if(seen2[k]){return false;}
        seen2[k]=1;
        return true;
      });
    });

    b.models=b.models.filter(function(m){
      return m&&m.engines&&m.engines.length>0;
    });
  });

  reindex();
  return r;
}

function scanGaps(){
  GAPS=[];
  Object.keys(MISS).forEach(function(bid){
    if(!B(bid)){GAPS.push({cat:"brand",id:"GB-"+bid,sev:"wa",t:"Marque absente : "+MISS[bid][0],d:"Marque commercialisee non presente dans la megabase.",fix:"brand",arg:bid});}
  });
  CAT.forEach(function(b){
    if(!b.models.length){GAPS.push({cat:"model",id:"GM-"+b.id,sev:"ba",t:b.name+" : aucun modele",d:"Marque sans modele exploitable.",fix:"dropBrand",arg:b.id});}
    b.models.forEach(function(m){
      if(!m.engines.length){GAPS.push({cat:"model",id:"GM-"+b.id+"-"+m.id,sev:"ba",t:b.name+" "+m.name+" : aucune motorisation",d:"Modele sans moteur correle.",fix:"dropModel",arg:b.id+"|"+m.id});}
      m.engines.forEach(function(e){
        var s=spec(e);
        if(!s.ev&&!s.disp){GAPS.push({cat:"engine",id:"GE-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : cylindree indeterminee",d:"Code moteur non reconnu et libelle sans cylindree.",fix:"disp",arg:e.key});}
        if(s.ev&&!s.kwh){GAPS.push({cat:"engine",id:"GK-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : capacite batterie manquante",d:"Renseignez la capacite utile en kWh.",fix:"form",arg:e.key});}
        if(!e.code||e.code==="-"){GAPS.push({cat:"engine",id:"GC-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : code moteur manquant",d:"Renseignez le code moteur reel.",fix:"form",arg:e.key});}
      });
      var cov=false;
      FAULTS.forEach(function(f){
        if(cov){return;}
        if(f.scope==="rule"){return;}
        if((f.brands||[]).indexOf(b.id)<0){return;}
        if(f.scope==="model"&&csv(f.target).indexOf(m.id)<0){return;}
        if(f.scope==="engine"){
          var hasFam=(EIX.byFam[b.id+"|"+slug(f.target)]||[]).some(function(x){return x.model===m.id;});
          if(!hasFam){return;}
        }
        cov=true;
      });
      if(!cov){GAPS.push({cat:"fault",id:"GF-"+b.id+"-"+m.id,sev:"wa",t:b.name+" "+m.name+" : aucune fiche affectee",d:"Aucune panne campagne ou rappel rattache a ce modele.",fix:"fault",arg:b.id+"|"+m.id});}
    });
  });
  var rvB={};
  allRevs().forEach(function(r){(r.brands||[]).forEach(function(b){rvB[b]=1;});});
  CAT.forEach(function(b){
    if(!rvB[b.id]){GAPS.push({cat:"serv",id:"GS-"+b.id,sev:"wa",t:b.name+" : aucun intervalle entretien",d:"Aucune revision applicable a la marque.",fix:"serv",arg:b.id});}
  });
  var cov={};
  FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1;});});
  RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1;});});
  RFT.forEach(function(t){cov[t[1]]=1;});
  DOM.forEach(function(dd){
    if(!cov[dd[0]]){GAPS.push({cat:"domain",id:"GD-"+dd[0],sev:"wa",t:"Domaine non couvert : "+dd[1],d:"Aucune fiche pour ce domaine.",fix:"domain",arg:dd[0]});}
  });
  return GAPS;
}

function fixGap(g){
  var n=0;
  if(g.fix==="brand"){
    var m=MISS[g.arg];
    if(m&&!B(g.arg)){
      var b={id:g.arg,name:m[0],country:m[1],models:[]};
      String(m[2]).split("\n").map(function(l){return l.trim();}).filter(Boolean).forEach(function(l){
        var mo=parseLine(b,l);
        if(mo&&mo.engines.length){b.models.push(mo);}
      });
      if(b.models.length){CAT.push(b);n=b.models.reduce(function(a,x){return a+x.engines.length;},0);}
    }
  }else if(g.fix==="dropBrand"){
    var i=-1;CAT.forEach(function(b,j){if(b.id===g.arg){i=j;}});
    if(i>=0){CAT.splice(i,1);n=1;}
  }else if(g.fix==="dropModel"){
    var p=g.arg.split("|"),b=B(p[0]);
    if(b){var k=-1;b.models.forEach(function(m,j){if(m.id===p[1]){k=j;}});if(k>=0){b.models.splice(k,1);n=1;}}
  }else if(g.fix==="disp"){
    var e=EIX.all.filter(function(x){return x.key===g.arg;})[0];
    if(e){var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1];if(fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n=1;}}
  }else if(g.fix==="fault"){
    var pp=g.arg.split("|"),b=B(pp[0]),m=b?M(pp[0],pp[1]):null;
    if(m){
      var id="GEN-M-"+pp[0]+"-"+pp[1];
      if(!FAULTS.some(function(f){return f.id===id;})){
        var eng=m.engines[0],s=eng?spec(eng):null;
        FAULTS.push({id:id,scope:"model",brands:[pp[0]],target:pp[1],kind:"panne",sev:"moyen",y0:m.y0,y1:m.y1,
          titre:b.name+" "+m.name+" - revue technique de plateforme",
          sym:"Controle cible sur ce modele : electronique de bord ouvrants eclairage sieges freinage et trains roulants.",
          pro:["Relever les defauts de tous les calculateurs","Controler 12 V masses et courant de repos","Inspecter ouvrants joints et infiltrations","Controler freinage trains et geometrie","Verifier eclairage combine et multimedia","Documenter et confirmer au VIN"],
          org:"Multiples selon domaine",dtc:s&&s.ev?["P0AA6","U0111"]:["P0562","U0101"],
          src:"Resolution de lacune protocole atelier",dom:["elec12","portes","eclairage","siege","freinage","train"]});
        n=1;
      }
    }
  }else if(g.fix==="serv"){
    var id2="GEN-S-"+g.arg;
    if(!allRevs().some(function(r){return r.id===id2;})){
      REVC.push({id:id2,brands:[g.arg],match:"",organ:"Liquide de frein DOT 4 + filtre habitacle",oldKm:60000,newKm:60000,oldMo:24,newMo:24,
        src:"Resolution de lacune protocole atelier",note:"Double echeance km et calendaire a confirmer au VIN.",y0:2006,y1:2027});
      n=1;
    }
  }else if(g.fix==="domain"){
    var id3="GEN-D-"+g.arg;
    if(!FAULTS.some(function(f){return f.id===id3;})){
      var r=RULES.filter(function(x){return x.dom.indexOf(g.arg)>=0;})[0];
      FAULTS.push({id:id3,scope:"brand",brands:CAT.map(function(b){return b.id;}),target:"",kind:"tsb",sev:"moyen",y0:2006,y1:2027,
        titre:(DM[g.arg]?DM[g.arg].n:g.arg)+" - protocole de controle transversal",
        sym:r?r.sym:"Controle du domaine a documenter selon symptomes.",
        pro:r?r.pro.slice():["Relever les defauts","Controler les organes du domaine","Appliquer la procedure constructeur"],
        org:r?r.org:"Selon domaine",dtc:r?r.dtc.slice():[],src:"Resolution de lacune protocole atelier",dom:[g.arg]});
      n=1;
    }
  }else if(g.fix==="form"){
    showView("adm");
    setTimeout(function(){var f=$("aeB");if(f){f.scrollIntoView({behavior:"smooth",block:"center"});f.focus();}},220);
    toast("Completez la fiche dans le tableau de bord","in");
    return 0;
  }
  reindex();
  return n;
}

function renderGaps(){
  var g=GAPS.length?GAPS:scanGaps();
  var c={brand:0,model:0,engine:0,fault:0,serv:0,domain:0};
  g.forEach(function(x){c[x.cat]=(c[x.cat]||0)+1;});
  html("gapStats",[["Lacunes detectees",g.length,g.length?"am":"gr"],
    ["Marques / modeles",c.brand+c.model,"vi"],
    ["Motorisations",c.engine,"cy"],
    ["Pannes / entretien",c.fault+c.serv,"mg"]]
    .map(function(p){return "<div class='st'><div class='sv' style='color:var(--"+p[2]+")'>"+nf(p[1])+"</div><div class='sl'>"+p[0]+"</div></div>";}).join(""));
  txt("bG",nf(g.length));
  var rows=gapFil?g.filter(function(x){return x.cat===gapFil}):g;
  txt("gapSub",nf(rows.length)+" lacune(s) affichee(s) sur "+nf(g.length)+" resolution appliquee comme mise a jour");
  var box=$("gapList");
  if(!box){return;}
  box.innerHTML="";
  if(!rows.length){box.innerHTML=ey("i-ok","Aucune lacune","La megabase est complete sur les categories controlees.");}
  else{
    rows.slice(0,160).forEach(function(x){
      var d=el("div","gap");
      var hh=["<span class='gi k-"+(x.sev==="ba"?"rd":"am")+"'><svg class='i'><use href='#i-warn'/></svg></span>"];
      hh.push("<div class='gb'><div class='gt'>"+esc(x.t)+"</div><div class='mi'>"+esc(x.d)+"</div>");
      hh.push("<div class='fm'><span class='pl'>"+esc(x.cat)+"</span></div></div>");
      hh.push(canW()?"<button class='bt sm g' type='button'><svg class='i'><use href='#i-wrench'/></svg>Resoudre</button>":"<span class='pl si'>lecture seule</span>");
      d.innerHTML=hh.join("");
      var b=d.querySelector("button");
      if(b){
        b.onclick=function(){
          snapshot();
          var n=fixGap(x);
          if(n){
            GAPLOG.unshift({ts:Date.now(),t:x.t,n:n});
            while(GAPLOG.length>20){GAPLOG.pop();}
            UPD.unshift({ts:Date.now(),src:"lacune : "+x.t,m:(x.cat==="brand"||x.cat==="model")?n:0,f:x.cat==="fault"?n:0});
            UPDMETA.last=Date.now();
            persist();scanGaps();audit();renderAudit();sync();renderDom();renderAll();
            toast("Lacune resolue +"+n+" element(s)","ok",undo);
          }else{toast("Resolution manuelle requise","wa");}
        };
      }
      box.appendChild(d);
    });
  }
  var lg=$("gapLog");
  if(lg){
    lg.innerHTML=GAPLOG.length?GAPLOG.map(function(x){
      return "<div class='sv2'><span class='gr'><svg class='i'><use href='#i-check'/></svg></span><div style='flex:1;min-width:0'>"+
        "<div style='font-weight:750;font-size:12.5px'>"+esc(x.t)+"</div><div class='mi'>"+dtT(x.ts)+" +"+x.n+" element(s)</div></div><span class='pl si'>resolue</span></div>";
    }).join(""):"<div class='nt'>Aucune resolution enregistree.</div>";
  }
}

function audit(){
  var iss=[];
  function add(s,c,m){iss.push({sev:s,code:c,msg:m});}
  var eng=EIX.all,keys={},dup=0,orph=0,yf=0,fuelBad=0;
  CAT.forEach(function(b){
    if(!b.models.length){add("ba","BRAND",b.name+" : aucun modele");}
    b.models.forEach(function(m){
      if(!m.engines.length){add("ba","MODEL",b.name+" "+m.name+" : aucun moteur");}
      m.engines.forEach(function(e){
        var s=spec(e);
        if(!(e.hp>0)){add("ba","HP",b.name+" "+m.name+" : puissance invalide");}
        if(!FUEL[e.fuel]){fuelBad++;add("ba","FUEL",b.name+" "+m.name+" : energie inconnue");}
        if(!s.ev&&!s.disp){add("wa","DISP",b.name+" "+m.name+" : cylindree indeterminee");}
        if(s.ev&&!s.kwh){add("wa","KWH",b.name+" "+m.name+" : capacite batterie manquante");}
        if(e.y0<m.y0||e.y1>m.y1){yf++;add("wa","YEARS",b.name+" "+m.name+" : annees hors production");}
        var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;
        if(keys[k]){dup++;add("wa","DUP","Doublon : "+b.name+" "+m.name);}
        keys[k]=1;
      });
    });
  });
  var bids={};
  CAT.forEach(function(b){bids[b.id]=1;});
  FAULTS.forEach(function(f){
    if(f.scope==="rule"){return;}
    if(!(f.brands||[]).some(function(b){return bids[b];})){add("wa","FB","Fiche "+f.id+" : marque inconnue");return;}
    var h=0;
    if(f.scope==="engine"||f.scope==="power"){
      var t=slug(f.target);
      (f.brands||[]).forEach(function(b){
        (EIX.byFam[b+"|"+t]||[]).forEach(function(e){
          if(f.scope==="power"&&e.hp!==f.hpv){return;}
          if(ov(f.y0,f.y1,e.y0,e.y1)){h++;}
        });
      });
    }else if(f.scope==="model"){
      (f.brands||[]).forEach(function(b){csv(f.target).forEach(function(m){h+=(EIX.byModel[b+"|"+m]||[]).length;});});
    }else{
      (f.brands||[]).forEach(function(b){h+=(EIX.byBrand[b]||[]).length;});
    }
    if(!h){orph++;add("wa","FO","Fiche orpheline : "+String(f.titre).slice(0,40));}
  });
  var cov={};
  FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1;});});
  RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1;});});
  RFT.forEach(function(t){cov[t[1]]=1;});
  DOM.forEach(function(dd){if(!cov[dd[0]]){add("wa","DG","Domaine non couvert : "+dd[1]);}});
  var rv=allRevs();
  rv.forEach(function(r){if(r.newKm<=0){add("ba","RK","Revision "+r.id+" : km invalide");}});
  var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024;}).length;},0);
  var vc=eng.length?virts(eng[0]).length:0,gp=GAPS.length||scanGaps().length;
  var fuels={};eng.forEach(function(e){fuels[e.fuel]=1;});
  var checks=[
    ["Marques vers modeles",CAT.every(function(b){return b.models.length>0;}),CAT.length+" marques "+CAT.reduce(function(a,b){return a+b.models.length;},0)+" modeles"],
    ["Modeles vers motorisations",CAT.every(function(b){return b.models.every(function(m){return m.engines.length>0;});}),nf(eng.length)+" motorisations"],
    ["Energies couvertes",Object.keys(fuels).length>=5,Object.keys(fuels).length+" types"],
    ["Couverture 2006 vers 2027",eng.some(function(e){return e.y0<=2006;})&&eng.some(function(e){return e.y1>=2027;}),"plage complete"],
    ["Millesimes 2024+",n24>=40,n24+" modeles des 2024"],
    ["Renfort par puissance",vc>0,vc+" fiches / motorisation"],
    ["Lacunes residuelles",gp===0,gp+" lacune(s)"],
    ["Annees moteur dans production",yf===0,yf?yf+" depassement(s)":"plages incluses"],
    ["Energies valides",fuelBad===0,fuelBad?fuelBad+" invalide(s)":"toutes reconnues"],
    ["Unicite des motorisations",dup===0,dup?dup+" doublon(s)":"aucun doublon"],
    ["Fiches correlees",orph===0,orph?orph+" orpheline(s)":"toutes correlees"],
    ["Couverture domaines",Object.keys(cov).length===DOM.length,Object.keys(cov).length+"/"+DOM.length],
    ["Intervalles revises",rv.length>20,nf(rv.length)+" revisions km + mois"],
    ["Dictionnaire DTC",Object.keys(DTC).length>50,Object.keys(DTC).length+" definitions"],
    ["Recherche sans accent",norm("Skoda")==="skoda"&&norm("Citroen")==="citroen","Skoda -> skoda"],
    ["Mode reel strict",USE_LADDER===false&&Object.keys(LADDER).length===0,"aucune puissance auto-inventee"]
  ];
  var bad=iss.filter(function(i){return i.sev==="ba";}).length;
  var warn=iss.filter(function(i){return i.sev==="wa";}).length;
  var tot=Math.max(1,eng.length+FAULTS.length+rv.length);
  AUDIT={issues:iss,checks:checks,score:clamp(Math.round(100-((bad*6+warn*1.1)/tot)*100),0,100),bad:bad,warn:warn,n:tot};
  return AUDIT;
}

function renderAudit(){
  var a=AUDIT||audit();
  var gv=$("gVal");if(gv){gv.style.strokeDashoffset=String(314-314*a.score/100);}
  txt("gTxt",a.score+"%");txt("nInt",a.score+"%");
  cls("chI",a.bad?"ba":(a.warn?"wa":"ok"));
  html("aStats",[["Controles reussis",a.checks.filter(function(x){return x[1];}).length+"/"+a.checks.length,"gr"],
    ["Bloquantes",a.bad,"rd"],["Avertissements",a.warn,"am"],["Elements audites",nf(a.n),"cy"]]
    .map(function(p){return "<div class='st'><div class='sv' style='color:var(--"+p[2]+")'>"+p[1]+"</div><div class='sl'>"+p[0]+"</div></div>";}).join(""));
  html("aChecks",a.checks.map(function(c){
    return "<div class='dsc'><div class='dsc-b' style='display:flex;align-items:center;gap:10px;padding:10px 12px'>"+
      "<svg class='i' style='width:17px;height:17px;color:"+(c[1]?"var(--gr)":"var(--am)")+"'><use href='#"+(c[1]?"i-check":"i-warn")+"'/></svg>"+
      "<div style='flex:1;min-width:0'><b style='font-size:13px'>"+esc(c[0])+"</b><div class='mi'>"+esc(c[2])+"</div></div>"+
      "<span class='pl' style='color:"+(c[1]?"var(--gr)":"var(--am)")+"'>"+(c[1]?"CONFORME":"A CORRIGER")+"</span></div></div>";
  }).join(""));
  html("aIssues",!a.issues.length?"<div class='nt ok'><b>Megabase integre.</b> Toutes les correlations sont verifiees.</div>":
    "<div class='dsc'><div class='dsc-h'>"+nf(a.issues.length)+" observation(s)</div><div class='dsc-b' style='max-height:300px;overflow-y:auto;padding:0'>"+
    a.issues.slice(0,150).map(function(i){
      return "<div style='padding:7px 12px;border-bottom:1px solid var(--ln2);font-size:12.3px;display:flex;gap:8px'>"+
        "<span class='pl "+(i.sev==="ba"?"sc":"se")+"' style='flex:none'>"+i.code+"</span><span style='color:var(--m1)'>"+esc(i.msg)+"</span></div>";
    }).join("")+"</div></div>");
}

function autoRepair(){
  if(!canW()){toast("Mode administrateur requis","ba");return;}
  snapshot();
  var n=0,seen={};
  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines=m.engines.filter(function(e){
        if(e.y0<m.y0||e.y1>m.y1){e.y0=Math.max(e.y0,m.y0);e.y1=Math.min(e.y1,m.y1);n++;}
        var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1];
        var s=spec(e);
        if(!s.ev&&!s.disp&&fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n++;}
        e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");
        var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;
        if(seen[k]){n++;return false;}
        seen[k]=1;return true;
      });
    });
  });
  reindex();scanGaps();persist();audit();renderAudit();sync();renderDom();renderAll();
  toast(n?n+" correction(s) appliquee(s)":"Aucune correction necessaire",n?"ok":"in",n?undo:null);
}

function openDw(){
  var sc=$("scrim");if(sc){sc.classList.add("on");}
  var dr=$("drawer");if(dr){dr.classList.add("on");dr.setAttribute("aria-hidden","false");}
  var x=$("dwX");if(x){x.focus();}
}
function closeDw(){
  var dr=$("drawer");if(dr){dr.classList.remove("on");dr.setAttribute("aria-hidden","true");}
  var nd=$("notifDw");if(nd&&!nd.classList.contains("on")){var sc=$("scrim");if(sc){sc.classList.remove("on");}}
}

function openF(f){
  var eng=EIX.all.filter(function(e){return hits(f,e);});
  var note=NOTES[f.id]||{};
  txt("dwT",f.titre);
  html("dwS","<span class='pl "+KCL[f.kind]+"'>"+KIND[f.kind]+"</span> <span class='pl "+SCL[f.sev]+"'>"+SEV[f.sev].n+"</span> <span class='pl'>"+f.y0+"-"+f.y1+"</span>");
  cls("dwI",f.sev==="critique"?"k-rd":(f.sev==="eleve"?"k-am":"k-vi"));
  var g={};
  eng.slice(0,300).forEach(function(e){
    var k=e.brandName+" "+e.modelName;
    if(!g[k]){g[k]=[];}
    g[k].push(FUEL[e.fuel]+" "+famL(e)+" "+e.hp+" ch");
  });
  var h=[];
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-grid'/></svg>Domaines de defaillance</div><div class='dsc-b'><div class='fm' style='margin:0'>"+(domPills(f)||"-")+"</div></div></div>");
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-warn'/></svg>Symptomes constates</div><div class='dsc-b'>"+esc(f.sym||"-")+"</div></div>");
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-brain'/></svg>Protocole de diagnostic</div><div class='dsc-b'><ol class='pt'>"+f.pro.map(function(p){return "<li>"+esc(p)+"</li>";}).join("")+"</ol></div></div>");
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-wrench'/></svg>Organes / pieces</div><div class='dsc-b'>"+esc(f.org||"-")+"</div></div>");
  if(f.dtc&&f.dtc.length){
    h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-bolt'/></svg>Codes DTC et definitions</div><div class='dsc-b'>");
    f.dtc.forEach(function(c){
      var d=DTC[c];
      var s="<div style='margin-bottom:9px'><span class='dtc'>"+esc(c)+"</span> <b>"+(d?esc(d[0]):"Code correle")+"</b>";
      if(d){s+="<div class='mi' style='margin-top:3px'>Causes : "+esc(d[1])+"<br>Controle : "+esc(d[2])+"</div>";}
      s+="</div>";
      h.push(s);
    });
    h.push("</div></div>");
  }
  var veh;
  if(f.scope==="rule"){veh="<span class='mi'>Protocole transversal - actif selon l'energie et la technologie reelles du moteur selectionne.</span>";}
  else if(f.scope==="power"){veh="<span class='mi'>Fiche correlee a la puissance exacte "+f.hpv+" ch.</span>";}
  else if(Object.keys(g).length){veh=Object.keys(g).slice(0,80).map(function(k){
    return "<div style='margin-bottom:8px'><b style='font-size:12.5px'>"+esc(k)+"</b><div class='mi'>"+esc(g[k].slice(0,6).join(" "))+"</div></div>";
  }).join("");}
  else{veh="<span class='mi'>Portee marque - s'applique a toute la gamme.</span>";}
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-car'/></svg>Vehicules correles ("+nf(eng.length)+")</div><div class='dsc-b' style='max-height:190px;overflow-y:auto'>"+veh+"</div></div>");
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-shield'/></svg>Source et verification</div><div class='dsc-b'><b>"+esc(f.src)+"</b>"+
    "<div class='nt wa' style='margin-top:9px;font-size:12px'>Confirmez l'eligibilite au <b>VIN</b> sur la source officielle avant intervention.</div></div></div>");
  h.push("<div class='dsc'><div class='dsc-h'><svg class='i'><use href='#i-save'/></svg>Note d'atelier "+(canW()?"":"- lecture seule")+"</div><div class='dsc-b'>"+
    "<textarea class='ct' id='dwNote' rows='3'"+(canW()?"":" disabled")+" placeholder='Observations mesures reference pieces...'>"+esc(note.txt||"")+"</textarea></div></div>");
  html("dwB",h.join(""));
  html("dwF","");
  function mk(c,i,t,fn,dis){
    var b=el("button","bt "+c,"<svg class='i'><use href='#"+i+"'/></svg>"+t);
    b.type="button";b.onclick=fn;if(dis){b.disabled=true;}
    var f=$("dwF");if(f){f.appendChild(b);}
  }
  mk(note.done?"":"g","i-check",note.done?"Marquer non traitee":"Marquer traitee",function(){
    NOTES[f.id]=Object.assign({},NOTES[f.id],{done:!note.done});
    saveAux();renderAll();openF(f);
  },!canW());
  mk("","i-save","Enregistrer la note",function(){
    var tn=$("dwNote");
    NOTES[f.id]=Object.assign({},NOTES[f.id],{txt:tn&&tn.value?tn.value:""});
    saveAux();renderAll();toast("Note enregistree","ok");
  },!canW());
  mk("","i-copy","Copier",function(){
    var t=f.titre+"\n"+KIND[f.kind]+" "+SEV[f.sev].n+" "+f.y0+"-"+f.y1+"\nSource : "+f.src+"\nSymptomes : "+f.sym+
      "\nProtocole :\n"+f.pro.map(function(p,i){return(i+1)+") "+p;}).join("\n")+"\nOrganes : "+f.org+"\nDTC : "+(f.dtc||[]).join(", ");
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast("Fiche copiee","ok");},function(){toast("Copie indisponible","wa");});}
    else{toast("Copie indisponible","wa");}
  });
  if(canW()&&!f.virt){
    mk("r","i-trash","Supprimer",function(){
      var i=-1;FAULTS.forEach(function(x,j){if(x.id===f.id){i=j;}});
      if(i<0){return;}
      snapshot();
      var rm=FAULTS.splice(i,1)[0];
      reindex();persist();closeDw();audit();renderDom();renderAll();
      toast("Fiche supprimee","wa",function(){FAULTS.splice(i,0,rm);reindex();persist();audit();renderDom();renderAll();});
    });
  }
  openDw();
}

function pending(){return TIERS.filter(function(t){return t.status==="pending";});}
function renderBell(){
  var un=NOTIF.filter(function(x){return !x.read;}).length+pending().length;
  var b=$("bellN");
  if(b){if(un>0){b.style.display="grid";b.textContent=un>99?"99+":un;}else{b.style.display="none";}}
  txt("bA",pending().length);
  txt("nfS",pending().length+" demande(s) en attente "+NOTIF.filter(function(x){return !x.read;}).length+" non lue(s)");
}

function renderNf(){
  var box=$("nfList");
  if(!box){return;}
  var items=[];
  pending().forEach(function(t){items.push({type:"req",txt:"Demande acces de "+t.name,meta:dtT(t.ts),ts:t.ts,read:false,go:true});});
  NOTIF.forEach(function(n){items.push(n);});
  items.sort(function(a,b){return b.ts-a.ts;});
  if(!items.length){box.innerHTML=ey("i-bell","Aucune notification","Les acces tiers mises a jour et resolutions apparaitront ici.");return;}
  box.innerHTML="";
  items.slice(0,50).forEach(function(n){
    var ic=n.type==="req"?["k-am","i-user"]:n.type==="grant"?["k-gr","i-unlock"]:n.type==="revoke"||n.type==="deny"?["k-rd","i-ban"]:
      n.type==="update"?["k-mg","i-refresh"]:n.type==="pw"?["k-te","i-key"]:["k-cy","i-info"];
    var d=el("div","ni"+(n.read?"":" un"));
    var hh=["<span class='nc "+ic[0]+"'><svg class='i'><use href='#"+ic[1]+"'/></svg></span><div class='nb'><div class='nt2'>"+esc(n.txt)+"</div>"];
    hh.push("<div class='nd'>"+esc(n.meta||dtT(n.ts))+"</div></div>");
    if(n.go){hh.push("<button class='bt sm t' type='button'>Ouvrir</button>");}
    d.innerHTML=hh.join("");
    box.appendChild(d);
  });
}

function openNf(){
  renderNf();
  var sc=$("scrim");if(sc){sc.classList.add("on");}
  var nd=$("notifDw");if(nd){nd.classList.add("on");nd.setAttribute("aria-hidden","false");}
  var x=$("nfX");if(x){x.focus();}
}
function closeNf(){
  var nd=$("notifDw");if(nd){nd.classList.remove("on");nd.setAttribute("aria-hidden","true");}
  var dr=$("drawer");if(dr&&!dr.classList.contains("on")){var sc=$("scrim");if(sc){sc.classList.remove("on");}}
}

function tierByName(n){var s=norm(n);return TIERS.filter(function(t){return norm(t.name)===s;})[0];}
function tierLogin(name,pwd){
  var n=String(name||"").trim().replace(/\s+/g," "),er=$("tErr");
  if(!/^[A-Za-z\u00C0-\u00FF' -]{2,24}$/.test(n)){if(er){er.textContent="Indiquez un prenom valide (2 a 24 lettres).";er.style.display="block";}return;}
  if(pwd!==tierPw()){if(er){er.textContent="Mot de passe tiers incorrect. Contactez l'administrateur.";er.style.display="block";}return;}
  if(er){er.style.display="none";}
  var t=tierByName(n);
  if(!t){t={id:"T"+Date.now().toString(36).toUpperCase(),name:n,ts:Date.now(),status:"pending",history:[]};TIERS.unshift(t);}
  if(t.status!=="granted"){t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"demande acces"});}
  else{t.last=Date.now();t.history.push({ts:Date.now(),a:"connexion"});}
  saveAcc();waitName=t.name;
  if(t.status==="pending"){
    notify("req","Demande acces de "+t.name,"mot de passe tiers valide");
    renderWait();renderBell();
    toast("Demande envoyee a l'administrateur","te");
  }else{
    var p=$("tPwd");if(p){p.value="";}
    K.unlock("tier",t.name);
  }
}

function setTier(id,status){
  if(!canW()){return;}
  var t=TIERS.filter(function(x){return x.id===id;})[0];
  if(!t){return;}
  var prev=t.status;
  t.status=status;t.decidedAt=Date.now();
  t.history.push({ts:Date.now(),a:status,by:"admin"});
  saveAcc();
  var lbl={granted:"Acces accorde a",revoked:"Acces revoque a"}[status]||"Statut modifie pour";
  notify(status==="granted"?"grant":"revoke",lbl+" "+t.name,"");
  renderTiers();renderBell();
  if(!ROLE&&waitName===t.name){renderWait();}
  toast(lbl+" "+t.name,status==="granted"?"ok":"wa",function(){
    t.status=prev;saveAcc();renderTiers();renderBell();if(!ROLE){renderWait();}
  });
}

function renderTiers(){
  if(!canW()){return;}
  var q=norm(($("tiersQ")||{}).value||"");
  var rows=TIERS.slice().sort(function(a,b){
    if(a.status==="pending"&&b.status!=="pending"){return -1;}
    if(b.status==="pending"&&a.status!=="pending"){return 1;}
    return (b.last||b.ts)-(a.last||a.ts);
  });
  if(q){rows=rows.filter(function(t){return norm(t.name).indexOf(q)>=0;});}
  var g=TIERS.filter(function(t){return t.status==="granted";}).length;
  var r=TIERS.filter(function(t){return t.status==="revoked";}).length;
  var p=pending().length;
  html("tiersStats",[["En attente",p,p?"am":"gr"],["Autorises",g,"gr"],["Revoques",r,"rd"],["Mot de passe",tierPw(),"te"]]
    .map(function(x){return "<div class='st'><div class='sv' style='font-size:19px;color:var(--"+x[2]+")'>"+esc(String(x[1]))+"</div><div class='sl'>"+x[0]+"</div></div>";}).join(""));
  txt("tiersSub",TIERS.length+" tiers "+p+" demande(s) en attente autorisation et revocation temps reel");
  var pc=$("pwCur");if(pc){pc.value=tierPw();}
  var box=$("tiersList");
  if(!box){return;}
  box.innerHTML="";
  if(!rows.length){box.innerHTML=ey("i-users","Aucun tiers","Les demandes acces apparaissent ici en temps reel avec le prenom du demandeur.");return;}
  rows.forEach(function(t){
    var d=el("div","tc "+t.status);
    var hh=[];
    hh.push("<div class='th'><span class='av'>"+esc((t.name||"?").slice(0,2).toUpperCase())+"</span>");
    hh.push("<div style='flex:1;min-width:0'><h3 style='font-size:15px'>"+esc(t.name)+"</h3><div class='mi'>Inscrit "+dtT(t.ts));
    if(t.last){hh.push(" derniere connexion "+dtT(t.last));}
    hh.push("</div></div><span class='pl "+(t.status==="granted"?"si":t.status==="pending"?"se":"sc")+"'>"+(t.status==="granted"?"Autorise":t.status==="pending"?"En attente":"Revoque")+"</span></div>");
    hh.push("<div class='tac'><button class='bt sm g' type='button' data-a='granted'"+(t.status==="granted"?" disabled":"")+"><svg class='i'><use href='#i-unlock'/></svg>Retablir</button>");
    hh.push("<button class='bt sm r' type='button' data-a='revoked'"+(t.status==="revoked"?" disabled":"")+"><svg class='i'><use href='#i-ban'/></svg>Revoquer</button>");
    hh.push("<span class='sp'></span><button class='bt sm r' type='button' data-a='del'><svg class='i'><use href='#i-trash'/></svg></button></div>");
    if(t.history.length){
      hh.push("<div class='thi'>"+t.history.slice(-4).map(function(x){return "<div>"+dtT(x.ts)+" - "+esc(x.a)+(x.by?" par "+esc(x.by):"")+"</div>";}).join("")+"</div>");
    }
    d.innerHTML=hh.join("");
    [].forEach.call(d.querySelectorAll("[data-a]"),function(b){
      b.onclick=function(){
        var a=b.dataset.a;
        if(a==="del"){
          var i=TIERS.indexOf(t);
          var rm=TIERS.splice(i,1)[0];
          saveAcc();renderTiers();renderBell();
          if(!ROLE){renderWait();}
          toast("Tiers supprime","wa",function(){TIERS.splice(i,0,rm);saveAcc();renderTiers();renderBell();});
        }else{setTier(t.id,a);}
      };
    });
    box.appendChild(d);
  });
}

function applyRole(){
  var chip=$("chR");
  if(chip){
    if(ROLE==="admin"){chip.className="ch ok";txt("nRole","ADMIN");var ex=$("exitB");if(ex){var sp=ex.querySelector("span");if(sp){sp.textContent="Verrouiller";}}}
    else if(ROLE==="tier"){chip.className="ch te";txt("nRole","TIERS "+(TIER||""));var ex2=$("exitB");if(ex2){var sp2=ex2.querySelector("span");if(sp2){sp2.textContent="Quitter";}}}
    else{chip.className="ch";txt("nRole","-");}
  }
  var tbAdm=$("tbAdm");if(tbAdm){tbAdm.classList.toggle("hid",ROLE!=="admin");}
  var ro=$("roB");if(ro){ro.style.display=ROLE==="tier"?"flex":"none";}
  var w=!canW();
  ["bSave","bUpdMan","bExp","bWipe","bClearN","bRepair","bRevAllT","bPwSet","bGapFix","bCatLoad","bCast","bAmp","bStorePersist","bStoreOpt","bCastPkg"].forEach(function(id){dis(id,w);});
  [].forEach.call(document.querySelectorAll("#addEng button[type=submit],#addF button[type=submit],#addRev button[type=submit]"),function(b){b.disabled=w;});
  var va=$("v-adm");
  if(ROLE!=="admin"&&va&&va.classList.contains("on")){showView("diag");}
}

function afterEnter(){
  applyRole();
  if(ROLE==="admin"){
    var t=Date.now()+30*60*1000;
    txt("admExp",new Date(t).toLocaleTimeString("fr-FR"));
    clearTimeout(admTimer);
    admTimer=setTimeout(function(){K.lock();toast("Session administrateur expiree","wa");},30*60*1000);
  }else{clearTimeout(admTimer);}
  safe(function(){sync();renderDom();renderAll();renderBell();},"rendu");
  toast(ROLE==="admin"?"Session administrateur ouverte (30 min)":"Mode tiers - lecture seule",ROLE==="admin"?"ok":"te");
  maybeAutoUpdate();
}

window.addEventListener("kf:unlock",function(e){ROLE=e.detail.role;TIER=e.detail.tier||null;waitName="";afterEnter();});
window.addEventListener("kf:lock",function(){ROLE=null;TIER=null;clearTimeout(admTimer);applyRole();safe(renderLaunch,"accueil");});
window.addEventListener("kf:tierlogin",function(e){safe(function(){tierLogin(e.detail.name,e.detail.pwd);},"demande tiers");});

function live(){
  loadAcc();loadNf();renderBell();
  if(ROLE==="tier"){
    var t=tierByName(TIER||"");
    if(!t||t.status!=="granted"){K.lock();toast("Acces tiers revoque par l'administrateur","wa");return;}
    if(tierPw()!==window.__pwSeen){window.__pwSeen=tierPw();K.lock();toast("Mot de passe tiers modifie - reconnectez-vous","wa");return;}
  }
  if(!ROLE&&waitName){safe(renderWait,"attente");}
  if(ROLE==="admin"){safe(renderTiers,"tiers");}
}

function renderAdm(){
  if(!canW()){return;}
  html("admStats",[["Motorisations",nf(EIX.all.length),"cy"],["Fiches",nf(FAULTS.length),"am"],
    ["Protocoles",RULES.length,"vi"],["Revisions",nf(allRevs().length),"mg"]]
    .map(function(p){return "<div class='st'><div class='sv' style='color:var(--"+p[2]+")'>"+p[1]+"</div><div class='sl'>"+p[0]+"</div></div>";}).join(""));
  renderTiers();
  var ta=$("tgAuto");if(ta){ta.setAttribute("aria-pressed",String(!!UPDMETA.auto));}
  var days=UPDMETA.last?Math.floor((Date.now()-UPDMETA.last)/86400000):null;
  txt("updSub","Manuelle admin - auto 30 jours pour admin et tiers");
  html("updStats",[["Derniere mise a jour",UPDMETA.last?dtT(UPDMETA.last):"jamais","mg"],
    ["Age",days===null?"-":days+" j",days!==null&&days>=30?"am":"gr"],
    ["Prochaine auto",UPDMETA.auto?(days===null?"au lancement":Math.max(0,30-days)+" j"):"desactivee","cy"],
    ["Integrations",UPD.length,"vi"]]
    .map(function(p){return "<div class='st'><div class='sv' style='font-size:17px;color:var(--"+p[2]+")'>"+esc(String(p[1]))+"</div><div class='sl'>"+p[0]+"</div></div>";}).join(""));
  html("updLog",UPD.length?UPD.slice(0,8).map(function(u){
    return "<div class='sv2'><span class='gr'><svg class='i'><use href='#i-clock'/></svg></span><div style='flex:1;min-width:0'>"+
      "<div style='font-weight:750;font-size:12.5px'>"+esc(u.src)+"</div><div class='mi'>"+dtT(u.ts)+" +"+u.m+" mot. +"+u.f+" fiches</div></div><span class='pl si'>integree</span></div>";
  }).join(""):"<div class='nt'>Aucune integration. La base livree est complete et hors ligne.</div>");
  txt("nUpd",UPDMETA.last?dtT(UPDMETA.last).split(" ")[0]:"-");
}

function ovlOn(on){
  var o=$("ovl");if(o){o.classList.toggle("on",on);}
  if(on){html("ovLog","");html("ovRes","");disp("ovX","none");var b=$("ovBar");if(b){b.style.width="0%";}}
}
function olog(m,c){
  var l=$("ovLog");if(!l){return;}
  var d=el("div","l"+(c||"i"),"["+new Date().toLocaleTimeString("fr-FR")+"] "+esc(m));
  l.appendChild(d);l.scrollTop=l.scrollHeight;
}
function ostep(p,d){
  var b=$("ovBar");if(b){b.style.width=clamp(p,0,100)+"%";}
  txt("ovPct",Math.round(clamp(p,0,100))+" %");
  txt("ovDet",d);
  txt("ovStep","Etape "+clamp(Math.ceil(p/12.5),1,8)+"/8");
}
function fGuess(f){
  var t=norm(f);
  if(/electrique|ev\b/.test(t)){return "EV";}
  if(/phev|e hybrid|dm i|4xe|erev/.test(t)){return "P";}
  if(/hybrid|hybride|mhev|e tech|e power/.test(t)){return "H";}
  if(/diesel|tdi|hdi|dci|crdi|multijet|jtd|ecoblue|cdi/.test(t)){return "D";}
  return "E";
}
function pYears(v){
  var s=String(v||""),m=s.match(/(20\d{2})\s*[-/]\s*(20\d{2})/);
  if(m){return [+m[1],+m[2]];}
  var o=s.match(/(20\d{2})/);
  return o?[+o[1],+o[1]]:[2006,2027];
}
function fom(bn,mn,y0,y1){
  var bid=slug(bn),b=B(bid);
  if(!b){b={id:bid,name:bn,country:"-",models:[]};CAT.push(b);}
  var m=null;
  b.models.forEach(function(x){if(slug(x.name)===slug(mn)){m=x;}});
  if(!m){m={id:bid+"-"+slug(mn),name:mn,y0:y0,y1:y1,seg:"Importe",brand:bid,brandName:b.name,engines:[]};b.models.push(m);}
  m.y0=Math.min(m.y0,y0);m.y1=Math.max(m.y1,y1);
  return {b:b,m:m};
}
function addEngTo(m,b,fam,hp,code,fuel,y0,y1,tech,dispO){
  var gk=slug(fam)+(fuel==="EV"?"|"+(dispO||""):"");
  var ex=null;
  m.engines.forEach(function(e){if(e.gk===gk&&e.hp===hp){ex=e;}});
  if(ex){return "none";}
  var e={key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+m.engines.length,fam:fam,famKey:slug(fam),hp:hp,code:code||"-",
    fuel:FUEL[fuel]?fuel:"E",y0:y0,y1:y1,tech:tech||"",brand:b.id,brandName:b.name,model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1};
  if(dispO&&e.fuel==="EV"&&!/kwh/i.test(e.tech)){e.tech=(e.tech?e.tech+" ":" ")+dispO+" kWh";}
  var s=spec(e);
  e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");
  e.disp=s.ev?s.kwh:s.disp;
  m.engines.push(e);
  return "add";
}

function ingest(data){
  var add=0,fa=0,rv=0;
  function pv(v){
    var bn=v.marque||v.brand||v.brandName,mn=v.modele||v.model||v.modelName;
    if(!bn||!mn){return;}
    var my=pYears(v.annee||v.years||v.year),o=fom(bn,mn,my[0],my[1]);
    var hp=parseInt((String(v.puissance||v.hp||v.power||"").match(/\d+/)||[])[0]||"0",10);
    var fam=v.motorisation||v.fam||v.motor||"Motorisation";
    if(addEngTo(o.m,o.b,fam,hp,v.codeMoteur||v.code||"-",v.typeCarburant||v.fuel||fGuess(fam),my[0],my[1],v.tech||v.notes||"",v.disp||v.battery)==="add"){add++;}
  }
  function pf(f){
    if(!f||!(f.titre||f.title)){return;}
    var id=f.id||"IMP-F-"+slug(f.titre||f.title).slice(0,40)+"-"+Math.random().toString(36).slice(2,6);
    if(FAULTS.some(function(x){return x.id===id;})){return;}
    var dom=(Array.isArray(f.dom)?f.dom:csv(f.dom)).filter(function(d){return DM[d];});
    FAULTS.push({id:id,scope:["engine","model","brand","power"].indexOf(f.scope)>=0?f.scope:"brand",hpv:f.hpv||0,
      brands:(f.brands||[slug(f.marque||f.brand||"")]).filter(Boolean),target:f.target||f.fam||f.modele||"",
      kind:KIND[f.kind]?f.kind:"panne",sev:SEV[f.sev]?f.sev:"moyen",y0:f.y0||2006,y1:f.y1||2027,
      titre:f.titre||f.title,sym:f.sym||f.detail||"",
      pro:Array.isArray(f.pro)?f.pro:String(f.pro||"Controle constructeur").split("|"),
      org:f.org||"",dtc:Array.isArray(f.dtc)?f.dtc:csv(f.dtc),
      src:f.src||f.source||"Import",dom:dom.length?dom:["moteur"]});
    fa++;
  }
  function pr(r){
    if(!r||!r.organ||!r.newKm){return;}
    var id=r.id||"IMP-R-"+slug(r.organ).slice(0,40);
    if(allRevs().some(function(x){return x.id===id;})){return;}
    REVC.push({id:id,brands:(r.brands||[]).map(slug).filter(Boolean),match:r.match||"",organ:r.organ,
      oldKm:+r.oldKm||0,newKm:+r.newKm,oldMo:+r.oldMo||0,newMo:+r.newMo||0,
      src:r.src||"Import",note:r.note||"",y0:2006,y1:2027});
    rv++;
  }
  if(Array.isArray(data)){
    data.forEach(function(x){
      if(x&&x.organ&&x.newKm){pr(x);}
      else if(x&&(x.titre||x.title)){pf(x);}
      else{pv(x);}
    });
  }else if(data&&typeof data==="object"){
    ["vehicles","customs","modelsExtra"].forEach(function(k){if(Array.isArray(data[k])){data[k].forEach(pv);}});
    ["faults","experts","recalls","tsb"].forEach(function(k){if(Array.isArray(data[k])){data[k].forEach(pf);}});
    ["revisions","revsCustom"].forEach(function(k){if(Array.isArray(data[k])){data[k].forEach(pr);}});
    if(Array.isArray(data.cat)&&data.cat.length&&data.cat[0].models){
      data.cat.forEach(function(b){
        b.models.forEach(function(m){
          m.engines.forEach(function(e){
            var o=fom(b.name,m.name,m.y0,m.y1);
            if(addEngTo(o.m,o.b,e.fam,e.hp,e.code,e.fuel,e.y0,e.y1,e.tech)==="add"){add++;}
          });
        });
      });
    }
    if(data.overrides&&typeof data.overrides==="object"){
      Object.keys(data.overrides).forEach(function(k){var v=data.overrides[k];if(v&&typeof v==="object"){pv(v);}});
    }
    if(Array.isArray(data.tiers)&&canW()){
      data.tiers.forEach(function(t){if(t&&t.name&&!tierByName(t.name)){TIERS.push(t);}});
    }
    if(typeof data.tierPassword==="string"&&data.tierPassword.length>=5&&canW()){
      try{localStorage.setItem(LS.pw,data.tierPassword);}catch(e){}
    }
  }
  reindex();
  return {add:add,fadd:fa,radd:rv};
}

function importFile(file){
  if(!canW()){toast("Import reserve a l'administrateur","ba");return;}
  ovlOn(true);
  txt("ovT","Import de fichier");txt("ovS",file.name);
  var before=EIX.all.length;
  txt("ovB",nf(before));txt("ovA","+0");txt("ovM","+0");
  ostep(20,"Lecture");olog("Lecture : "+file.name,"i");
  file.text().then(function(t){
    var data;
    try{data=JSON.parse(t);}catch(e){throw new Error("JSON invalide : "+e.message);}
    olog("JSON valide analyse du format","s");
    ostep(55,"Fusion par identifiants");
    snapshot();
    var r=ingest(data);
    txt("ovA","+"+r.add);txt("ovM","+"+r.fadd);
    olog(r.add+" motorisation(s), "+r.fadd+" fiche(s), "+r.radd+" revision(s)","s");
    if(!r.add&&!r.fadd&&!r.radd){
      ostep(100,"Termine");txt("ovAf",nf(EIX.all.length));
      html("ovRes","<div class='nt wa'><b>Fichier vide ou sans donnee compatible.</b> La base de <b>"+nf(before)+"</b> motorisations est <b>conservee intacte</b>.</div>");
      undoSnap=null;toast("Fichier vide - base conservee","wa");return;
    }
    UPD.unshift({ts:Date.now(),src:"fichier "+file.name,m:r.add,f:r.fadd});
    UPDMETA.last=Date.now();
    scanGaps();persist();audit();
    ostep(100,"Audit");txt("ovAf",nf(EIX.all.length));
    html("ovRes","<div class='nt ok'><b>Import integre.</b> "+nf(before)+" -> <b>"+nf(EIX.all.length)+"</b> motorisations <b>"+nf(FAULTS.length)+"</b> fiches <b>"+nf(allRevs().length)+"</b> revisions integrite <b>"+AUDIT.score+"%</b></div>");
    notify("update","Import : +"+r.add+" motorisations, +"+r.fadd+" fiches",file.name);
    sync();renderDom();renderAll();renderAudit();
    toast("Import reussi : +"+r.add+" motorisations","ok",undo);
  }).catch(function(e){
    olog("Echec : "+e.message,"e");
    html("ovRes","<div class='nt ba'><b>Import interrompu.</b> "+esc(e.message)+"<br>Base non modifiee.</div>");
  }).then(function(){disp("ovX","block");});
}

function exportDB(){
  if(!canW()){toast("Export reserve a l'administrateur","ba");return;}
  var p={app:"KEV FUSION 2026",version:38,exported:new Date().toISOString(),meta:UPDMETA,tierPassword:tierPw(),strictReal:true,
    integrity:AUDIT?{score:AUDIT.score,bad:AUDIT.bad,warn:AUDIT.warn}:null,gaps:GAPS,
    domains:DOM.map(function(d){return {id:d[0],name:d[1]};}),
    cat:CAT,faults:FAULTS,protocols:rules(null),
    revisions:REVS0,revisionsCustom:REVC,tiers:TIERS,notes:NOTES,views:VIEWS,dtc:DTC,updates:UPD};
  var b=new Blob([JSON.stringify(p)],{type:"application/json"}),a=el("a");
  a.href=URL.createObjectURL(b);
  a.download="kev-fusion-2026-"+new Date().toISOString().slice(0,10)+".json";
  document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);
  toast("Export complet telecharge","ok");
}

function maintain(){
  var r={rev:0},rids={};
  allRevs().forEach(function(x){rids[x.id]=1;});
  CAT.forEach(function(b){
    [["Liquide de frein DOT 4",60000,60000,24,24],["Filtre habitacle charbon actif",30000,15000,24,12],
      ["Liquide de refroidissement",120000,100000,120,60],["Courroie accessoires + galets",120000,90000,120,72]]
      .forEach(function(u){
        var id="GEN-S-"+b.id+"-"+slug(u[0]);
        if(rids[id]){return;}
        rids[id]=1;
        REVC.push({id:id,brands:[b.id],match:"",organ:u[0],oldKm:u[1],newKm:u[2],oldMo:u[3],newMo:u[4],
          src:"Plan entretien auto atelier",note:"Double echeance km et calendaire a confirmer au VIN.",y0:2006,y1:2027});
        r.rev++;
      });
    var fams={};
    (EIX.byBrand[b.id]||[]).forEach(function(e){fams[e.famKey]=e;});
    Object.keys(fams).forEach(function(fk){
      var c=String(fams[fk].code||"").toUpperCase(),kk=null;
      Object.keys(REVK).forEach(function(k){if(c.indexOf(k)===0){kk=k;}});
      if(!kk){return;}
      var id="GEN-R-"+b.id+"-"+kk;
      if(rids[id]){return;}
      rids[id]=1;
      var v=REVK[kk];
      REVC.push({id:id,brands:[b.id],match:kk,organ:v[0],oldKm:v[1],newKm:v[2],oldMo:v[3],newMo:v[4],
        src:"Plan entretien auto TSB famille "+kk,note:"Intervalle revise famille "+kk+" sur gamme "+b.name+".",y0:2006,y1:2027});
      r.rev++;
    });
    var evs=(EIX.byBrand[b.id]||[]).filter(function(e){return e.fuel==="EV";});
    if(evs.length){
      [["Huile de reducteur",0,120000,0,96],["Liquide refroidissement pack HV",0,120000,0,96],["Controle 12 V + DC-DC",0,30000,0,24]]
        .forEach(function(u,i){
          var id="GEN-EV-"+b.id+"-"+i;
          if(rids[id]){return;}
          rids[id]=1;
          REVC.push({id:id,brands:[b.id],match:"Electrique|EV|"+evs[0].code,organ:u[0],oldKm:u[1],newKm:u[2],oldMo:u[3],newMo:u[4],
            src:"Plan entretien auto EV",note:"Specifique vehicules electriques de la gamme.",y0:2006,y1:2027});
          r.rev++;
        });
    }
  });
  reindex();
  return r;
}

function runUpdate(auto){
  if(busy){return;}
  if(!auto&&!canW()){toast("Mise a jour manuelle reservee a l'administrateur","ba");return;}
  busy=true;snapshot();
  var res={brand:0,pow:0,yr:0,br:0,fam:0,rev:0,disc:0},fids={},rids={};
  FAULTS.forEach(function(f){fids[f.id]=1;});
  allRevs().forEach(function(r){rids[r.id]=1;});
  ovlOn(true);
  txt("ovT",auto?"Mise a jour automatique (30 jours)":"Mise a jour manuelle de la megabase");
  txt("ovS","Decouvertes puissances annees pannes intervalles");
  var b0=EIX.all.length,f0=FAULTS.length;
  txt("ovB",nf(b0));txt("ovAf",nf(b0));
  txt("ovA","+0");txt("ovM","+0");
  var tasks=[
    ["Decouverte marques modeles moteurs manquants",function(){var d=discover();res.disc=d.engines;res.brand=d.brands;}],
    ["Plages de fabrication",function(){
      CAT.forEach(function(b){
        b.models.forEach(function(m){
          m.engines.forEach(function(e){
            if(e.y0>m.y0){e.y0=m.y0;res.yr++;}
            if(e.y1<m.y1&&m.y1<=2027){e.y1=m.y1;res.yr++;}
          });
        });
      });
      reindex();
    }],
    ["Fiches marque x domaine",function(){
      var cov={};
      FAULTS.forEach(function(f){
        if(f.scope==="brand"){(f.brands||[]).forEach(function(b){(f.dom||[]).forEach(function(d){cov[b+"|"+d]=1;});});}
      });
      CAT.forEach(function(b){
        var eng=EIX.byBrand[b.id]||[];
        if(!eng.length){return;}
        var ok={};
        eng.forEach(function(e){rules(e).forEach(function(r){ok[r.id]=r;});});
        Object.keys(ok).forEach(function(rid){
          var r=ok[rid],dd=r.dom[0];
          if(!dd||cov[b.id+"|"+dd]){return;}
          var id="GEN-B-"+b.id+"-"+rid;
          if(fids[id]){return;}
          fids[id]=1;
          FAULTS.push({id:id,scope:"brand",brands:[b.id],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,
            titre:b.name+" - "+r.titre,sym:r.sym+" Gamme "+b.name+" motorisations concernees.",
            pro:r.pro.slice(),org:r.org,dtc:r.dtc.slice(),src:"Mise a jour megabase "+b.name,dom:r.dom.slice()});
          res.br++;cov[b.id+"|"+dd]=1;
        });
      });
      reindex();
    }],
    ["Extension fiches moteur",function(){
      FAULTS.filter(function(f){return f.scope==="engine"&&!/^GEN-/.test(f.id);}).forEach(function(f){
        var t=slug(f.target);
        Object.keys(EIX.byFam).forEach(function(k){
          var p=k.split("|");
          if(p[1]!==t){return;}
          var bid=p[0];
          if((f.brands||[]).indexOf(bid)>=0){return;}
          var id="GEN-E-"+f.id+"-"+bid;
          if(fids[id]){return;}
          var eng=EIX.byFam[k],y0=2027,y1=2006;
          eng.forEach(function(e){y0=Math.min(y0,e.y0);y1=Math.max(y1,e.y1);});
          if(y1<y0){return;}
          fids[id]=1;
          FAULTS.push({id:id,scope:"engine",brands:[bid],target:f.target,kind:f.kind,sev:f.sev,
            y0:Math.max(f.y0,y0),y1:Math.min(f.y1,y1),
            titre:f.titre,sym:f.sym,pro:f.pro.slice(),org:f.org,dtc:f.dtc.slice(),
            src:f.src+" extension",dom:f.dom.slice()});
          res.fam++;
        });
      });
      reindex();
    }],
    ["Plan entretien",function(){var m=maintain();res.rev=m.rev;}],
    ["Lacunes et audit",function(){scanGaps();persist();audit();}]
  ];
  var i=0;
  function step(){
    if(i>=tasks.length){
      UPDMETA.last=Date.now();
      UPD.unshift({ts:UPDMETA.last,src:auto?"mise a jour automatique 30 j":"mise a jour manuelle",m:res.brand+res.pow+res.disc,f:res.br+res.fam});
      while(UPD.length>16){UPD.pop();}
      persist();audit();
      ostep(100,"Termine");
      txt("ovAf",nf(EIX.all.length));
      txt("ovA","+"+nf(res.brand+res.pow+res.disc));
      txt("ovM","+"+nf(res.br+res.fam));
      var tot=res.brand+res.pow+res.yr+res.br+res.fam+res.rev+res.disc;
      olog("Decouvertes +"+res.disc+" marques +"+res.brand+" annees "+res.yr+" fiches +"+(res.br+res.fam)+" intervalles +"+res.rev,tot?"s":"w");
      html("ovRes","<div class='nt "+(tot?"ok":"in")+"'><b>"+(tot?"Megabase renforcee.":"Megabase deja a jour.")+"</b><br>Motorisations : "+
        nf(b0)+" -> <b>"+nf(EIX.all.length)+"</b> Fiches : "+nf(f0)+" -> <b>"+nf(FAULTS.length)+"</b> Revisions <b>"+nf(allRevs().length)+
        "</b> Integrite <b>"+AUDIT.score+"%</b> Lacunes <b>"+GAPS.length+"</b></div>");
      sync();renderDom();renderAll();renderAudit();
      busy=false;disp("ovX","block");
      notify("update",(auto?"Mise a jour automatique":"Mise a jour manuelle")+" : +"+nf(res.brand+res.pow+res.disc)+" motorisations","");
      if(tot){toast("Mise a jour : +"+nf(res.brand+res.pow+res.disc)+" motorisations","ok",undo);}
      if(auto){setTimeout(function(){if($("ovX")&&$("ovX").style.display!=="none"){ovlOn(false);}},1800);}
      return;
    }
    var t=tasks[i++];
    ostep(4+i*13,t[0]);safe(t[1],t[0]);olog(t[0]+" - termine","s");
    setTimeout(step,16);
  }
  setTimeout(step,60);
}

function maybeAutoUpdate(){
  if(!UPDMETA.auto||busy){return;}
  var due=!UPDMETA.last||(Date.now()-UPDMETA.last>=30*86400000);
  if(due){setTimeout(function(){safe(function(){runUpdate(true);},"mise a jour auto");},600);}
}

function renderAll(){
  txt("nBase",nf(EIX.all.length));
  txt("nFault",nf(FAULTS.length+(FIL.rules?RULES.length:0)));
  safe(renderDiag,"diagnostic");
  safe(renderFaults,"pannes");
  safe(renderTsb,"tsb");
  safe(renderServ,"entretien");
  safe(renderCov,"domaines");
  safe(renderCat,"catalogue");
  safe(renderGaps,"lacunes");
  if(canW()){safe(renderAdm,"admin");}
  safe(renderBell,"notifications");
}

function showView(v){
  [].forEach.call(document.querySelectorAll(".vw"),function(s){s.classList.toggle("on",s.id==="v-"+v);});
  [].forEach.call(document.querySelectorAll(".tb"),function(t){t.setAttribute("aria-selected",String(t.dataset.v===v));});
  if(v==="int"){safe(renderAudit,"audit");}
  if(v==="cat"){safe(renderCat,"catalogue");}
  if(v==="dom"){safe(renderCov,"domaines");}
  if(v==="serv"){safe(renderServ,"entretien");}
  if(v==="gap"){safe(renderGaps,"lacunes");}
  if(v==="adm"){safe(renderAdm,"admin");}
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderLaunch(){
  html("lStats",[["Motorisations",nf(EIX.all.length)],["Marques",CAT.length],
    ["Modeles",CAT.reduce(function(a,b){return a+b.models.length;},0)],
    ["Fiches",nf(FAULTS.length+RULES.length)],["Domaines",DOM.length],
    ["Revisions",nf(allRevs().length)]]
    .map(function(p){return "<span class='ch in'><b>"+p[1]+"</b> "+p[0]+"</span>";}).join(""));
  if(waitName&&tierByName(waitName)){renderWait();}
  else{disp("lWait","none");disp("lChoose","");}
}

function renderWait(){
  var t=tierByName(waitName||""),W=$("lWait"),C=$("lChoose");
  if(!t){if(W){W.style.display="none";}if(C){C.style.display="";}return;}
  if(W){W.style.display="";}if(C){C.style.display="none";}
  cls("wRing","wrg s-"+t.status);
  html("wIcon","<use href='#"+(t.status==="granted"?"i-unlock":t.status==="pending"?"i-hour":"i-ban")+"'/>");
  txt("wTitle",{pending:"Demande en attente de validation",granted:"Acces autorise",revoked:"Acces revoque"}[t.status]);
  txt("wMsg",{pending:"L'administrateur a recu votre demande. La reponse arrive en temps reel sur cet appareil.",
    granted:"Votre acces tiers est actif : consultation complete en lecture seule.",
    revoked:"L'administrateur a revoque cet acces. Vous pouvez deposer une nouvelle demande."}[t.status]);
  var wn=$("wName");if(wn){var b1=wn.querySelector("b");if(b1){b1.textContent=t.name;}}
  var wi=$("wId");if(wi){var b2=wi.querySelector("b");if(b2){b2.textContent=t.id;}}
  html("wNote","<b>Statut :</b> "+(t.status==="granted"?"Autorise":t.status==="pending"?"En attente":"Revoque")+" <b>Demande :</b> "+dtT(t.ts)+
    (t.decidedAt?" <b>Decision :</b> "+dtT(t.decidedAt):"")+".<br>Le tiers ne peut ni modifier la base ni importer ni exporter.");
  var act=$("wAct");
  if(act){
    act.innerHTML="";
    if(t.status==="granted"){
      var b=el("button","bt t","<svg class='i'><use href='#i-unlock'/></svg>Entrer en mode tiers");
      b.type="button";b.onclick=function(){var p=$("tPwd");if(p){p.value="";}K.unlock("tier",t.name);};
      act.appendChild(b);
    }
    if(t.status==="pending"){
      var c=el("button","bt","<svg class='i'><use href='#i-x'/></svg>Annuler ma demande");
      c.type="button";
      c.onclick=function(){TIERS=TIERS.filter(function(x){return x.id!==t.id;});saveAcc();waitName="";renderWait();renderBell();toast("Demande annulee","in");};
      act.appendChild(c);
    }
    if(t.status==="revoked"){
      var d=el("button","bt t","<svg class='i'><use href='#i-send'/></svg>Nouvelle demande");
      d.type="button";
      d.onclick=function(){t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"nouvelle demande"});
        saveAcc();notify("req","Nouvelle demande de "+t.name,"");renderWait();renderBell();};
      act.appendChild(d);
    }
  }
}

function kfUniqueChars(a){
  var out=[];
  for(var i=0;i<a.length;i++){
    if(out.indexOf(a[i])<0){out.push(a[i]);}
  }
  return out;
}

function kfAuditSource(){
  var script=document.currentScript;
  var url=script&&script.src?script.src:"app.js";
  var auditUrl=url+(url.indexOf("?")>=0?"&":"?")+"kfaudit="+Date.now();

  if(!window.fetch){
    K.sourceAudit={ok:true,url:auditUrl,total:0,issues:[],note:"fetch indisponible"};
    return Promise.resolve(K.sourceAudit);
  }

  return fetch(auditUrl,{cache:"no-store"})
    .then(function(r){
      if(!r.ok){throw new Error("HTTP "+r.status);}
      return r.text();
    })
    .then(function(src){
      src=String(src||"").replace(/^\uFEFF/,"");
      var lines=src.split(/\r?\n/);
      var issues=[];

      var dangerous=/[\u2010-\u2015\u2212\u2018\u2019\u201C\u201D\u00A0\u2026]/g;
      var nonAscii=/[^\x00-\x7F]/g;

      var badHyphenKey=/^[A-Za-z_$][A-Za-z0-9_$]*-[A-Za-z0-9_$]+\s*:/;
      var badDigitKey=/^[0-9][A-Za-z0-9_$]*\s*:/;
      var badHashKey=/^#[A-Za-z0-9_$]+\s*:/;

      for(var i=0;i<lines.length;i++){
        var line=lines[i];
        var trimmed=String(line).trim();

        var d=line.match(dangerous);
        var n=line.match(nonAscii);

        var hk=badHyphenKey.test(trimmed);
        var dk=badDigitKey.test(trimmed);
        var hashk=badHashKey.test(trimmed);

        if(d||n||hk||dk||hashk){
          issues.push({
            line:i+1,
            dangerous:d?kfUniqueChars(d):[],
            nonAsciiCount:n?n.length:0,
            unquotedHyphenKey:hk,
            unquotedDigitKey:dk,
            unquotedHashKey:hashk,
            sample:trimmed.slice(0,180)
          });
        }
      }

      K.sourceAudit={
        ok:issues.length===0,
        url:auditUrl,
        total:issues.length,
        issues:issues.slice(0,25)
      };

      if(issues.length){
        K.err("Audit source: "+issues.length+" ligne(s) non ASCII ou cle risquee. Ligne "+issues[0].line);
        if(typeof toast==="function"){toast("Audit source: caracteres non ASCII ou cle risquee","wa");}
      }

      return K.sourceAudit;
    })
    .catch(function(e){
      K.sourceAudit={
        ok:false,
        url:auditUrl,
        error:String(e&&e.message?e.message:e)
      };
      return K.sourceAudit;
    });
}

window.KF_AUDIT_SOURCE=kfAuditSource;

function selfCheck(){
  var L=[];
  function add(ok,l,d,f){L.push({ok:!!ok,l:l,d:d==null?"":String(d),f:!!f});}
  var lsOk=(function(){try{localStorage.setItem("kf.t","1");localStorage.removeItem("kf.t");return true;}catch(e){return false;}})();
  var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024;}).length;},0);
  var sa=K.sourceAudit;
  add(true,"data.js charge (megabase)","catalogue + pannes + protocoles + intervalles");
  add(CAT.length>0,"Catalogue construit",CAT.length+" marques",!CAT.length);
  add(EIX.all.length>200,"Motorisations correlees",nf(EIX.all.length),!EIX.all.length);
  add(FAULTS.length>20,"Fiches pannes / campagnes / rappels",nf(FAULTS.length),!FAULTS.length);
  add(RULES.length>20,"Protocoles par domaine",RULES.length);
  add(allRevs().length>20,"Intervalles entretien revises",nf(allRevs().length));
  add(n24>=40,"Millesimes 2024+",n24);
  add(!!$("selFuel"),"Filtre energie strict","elec essence diesel hybride PHEV GPL",!$("selFuel"));
  add(!!CO.brand&&!!CO.hp,"Banc de commande","5 listes + energie correlees",!CO.brand);
  add(!!$("admForm")&&$("admPwd")&&$("admPwd").type==="password"&&!$("admPwd").value,"Code admin masque et vide","efface a chaque lancement");
  add(!!$("tName")&&$("tName").type==="text","Champ prenom en clair","identifiant lisible");
  add(!!$("tPwd")&&$("tPwd").type==="text","Mot de passe tiers en clair",tierPw());
  add(!!AUDIT,"Audit integrite",AUDIT?AUDIT.score+"% "+AUDIT.bad+" bloquante(s)":"");
  add(!!$("v-gap"),"Recherche de lacunes",GAPS.length+" detectee(s)");
  add(!!sa&&sa.ok,"Audit source ASCII",sa?(sa.ok?"0 ligne problematique":sa.total+" ligne(s) problematique(s)"):"audit non execute",!sa||!sa.ok);
  add(
    USE_LADDER===false&&Object.keys(LADDER).length===0,
    "Mode reel strict",
    "aucune puissance auto-inventee",
    USE_LADDER||Object.keys(LADDER).length>0
  );
  add((K.errors||[]).length===0,"Aucune erreur JS",(K.errors||[]).length?(K.errors||[]).slice(-3).join(" | "):"ok",(K.errors||[]).length>0);
  return L;
}

window.KF_RECHECK=function(){safe(function(){scanGaps();audit();renderAudit();renderGaps();K.set(selfCheck());toast("Auto-verification relancee","in");},"recheck");};

function injectFuel(){
  var bts=document.querySelector(".bts");
  if(!bts||$("selFuel")){return;}
  var w=el("div","fl");
  w.style.minWidth="118px";
  w.innerHTML="<label class='la' for='selFuel'>Energie stricte</label><select class='ct' id='selFuel' style='height:31px;font-size:11.5px'><option value=''>Toutes</option><option value='E'>Essence</option><option value='D'>Diesel</option><option value='H'>Hybride</option><option value='P'>PHEV</option><option value='EV'>Electrique</option><option value='G'>GPL</option></select>";
  bts.insertBefore(w,bts.children[2]||null);
}

function bind(){
  injectFuel();

  CO.brand=new Combo($("cBrand"),"Toutes les marques",function(v){
    SEL={brand:v,model:"",year:"",fam:"",hp:"",fuel:SEL.fuel};FSEL=[];fLimit=200;sync();renderDom();renderAll();
  });
  CO.model=new Combo($("cModel"),"Choisir d'abord une marque",function(v){
    SEL.model=v;SEL.year="";SEL.fam="";SEL.hp="";FSEL=[];fLimit=200;sync();renderDom();renderAll();
  });
  CO.year=new Combo($("cYear"),"Toutes les annees",function(v){SEL.year=v;sync();renderDom();renderAll();});
  CO.fam=new Combo($("cFam"),"Toutes cylindrees types",function(v){SEL.fam=v;SEL.hp="";sync();renderDom();renderAll();});
  CO.hp=new Combo($("cHp"),"Toutes puissances",function(v){SEL.hp=v;sync();renderDom();renderAll();});

  onAll(".tb","onclick",function(ev){
    var t=ev.currentTarget||ev.target;
    while(t&&!t.classList.contains("tb")){t=t.parentNode;}
    if(!t||!t.dataset){return;}
    if(t.dataset.v==="adm"&&!canW()){toast("Reserve a l'administrateur","ba");return;}
    showView(t.dataset.v);
  });

  on("bellB","onclick",openNf);
  on("nfX","onclick",closeNf);
  on("nfRead","onclick",function(){NOTIF.forEach(function(n){n.read=true;});saveNf();renderBell();renderNf();toast("Notifications marquees lues","ok");});
  on("nfClear","onclick",function(){
    if(!canW()){toast("Reserve a l'administrateur","ba");return;}
    var s=NOTIF.slice();NOTIF=[];saveNf();renderBell();renderNf();
    toast("Notifications videes","wa",function(){NOTIF=s;saveNf();renderBell();renderNf();});
  });
  on("bNew","onclick",newSearch);

  var qEl=$("q");
  if(qEl){qEl.oninput=function(){FIL.q=qEl.value;fLimit=200;
    setTimeout(function(){safe(renderDiag,"q");safe(renderFaults,"q");safe(renderTsb,"q");safe(renderCov,"q");},170);};}

  var sv=$("sevSeg");
  if(sv){[].forEach.call(sv.querySelectorAll("button"),function(b){
    b.onclick=function(){
      var s=b.dataset.s,i=FIL.sev.indexOf(s);
      if(i>=0){FIL.sev.splice(i,1);}else{FIL.sev.push(s);}
      b.setAttribute("aria-pressed",String(i<0));fLimit=200;renderAll();
    };
  });}

  on("selKind","onchange",function(){FIL.kind=$("selKind").value;fLimit=200;renderAll();});
  on("selSort","onchange",function(){FIL.sort=$("selSort").value;renderAll();});
  var sfEl=$("selFuel");
  if(sfEl){sfEl.onchange=function(){SEL.fuel=sfEl.value;SEL.fam="";SEL.hp="";fLimit=200;sync();renderDom();renderAll();};}

  var kmEl=$("kmY");
  if(kmEl){kmEl.oninput=function(){USE.km=+kmEl.value;txt("kmYL",nf(USE.km)+" km/an");safe(renderServ,"km/an");};}
  on("selSev","onchange",function(){USE.sev=$("selSev").value;safe(renderServ,"sollicitation");});
  on("selClim","onchange",function(){USE.clim=$("selClim").value;safe(renderServ,"climat");});

  on("tgB","onclick",function(){FIL.bs=!FIL.bs;attr("tgB","aria-pressed",String(FIL.bs));fLimit=200;renderDom();renderAll();});
  on("tgR","onclick",function(){FIL.rules=!FIL.rules;attr("tgR","aria-pressed",String(FIL.rules));fLimit=200;renderDom();renderAll();});
  on("tgD","onclick",function(){FIL.done=!FIL.done;attr("tgD","aria-pressed",String(FIL.done));fLimit=200;renderDom();renderAll();});
  on("bDomAll","onclick",function(){FIL.dom=[];fLimit=200;renderDom();renderAll();});
  on("bCovClear","onclick",function(){FIL.dom=[];fLimit=200;renderDom();renderAll();});
  on("bRand","onclick",function(){var e=EIX.all;if(e.length){loadEng(e[Math.floor(Math.random()*e.length)]);}});

  on("bSave","onclick",function(){
    if(!canW()){toast("Reserve a l'administrateur","ba");return;}
    if(!SEL.brand){toast("Selectionnez au moins une marque","wa");return;}
    var b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null;
    var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam;})[0]:null;
    var parts=[];
    if(b){parts.push(b.name);}
    if(m){parts.push(m.name+" ("+m.y0+"-"+m.y1+")");}
    if(SEL.year){parts.push(SEL.year);}
    if(SEL.fuel){parts.push(FUEL[SEL.fuel]);}
    if(f){parts.push(famL(f.e));}
    if(SEL.hp){parts.push(SEL.hp+" ch");}
    var label=parts.filter(Boolean).join(" > ");
    var name=prompt("Nom de la vue memorisee :",label);
    if(!name){return;}
    VIEWS.unshift({name:name.slice(0,60),label:label,sel:Object.assign({},SEL),q:FIL.q,
      dom:FIL.dom.slice(),use:Object.assign({},USE)});
    saveAux();renderViews();toast("Vue memorisee","ok");
  });

  on("bDtc","onclick",function(){
    var c=($("dtcIn").value||"").trim().toUpperCase(),out=$("dtcOut");
    if(!c){if(out){out.innerHTML="";}return;}
    var d=DTC[c],rel=pool(false).filter(function(f){return (f.dtc||[]).indexOf(c)>=0;});
    var hh=[];
    if(d){hh.push("<div class='nt in'><b>"+esc(c)+" - "+esc(d[0])+"</b><br>Causes probables : "+esc(d[1])+"<br>Controle : "+esc(d[2])+"</div>");}
    else{hh.push("<div class='nt wa'><b>"+esc(c)+"</b> absent du dictionnaire local. Consultez OBD-Codes ou la documentation constructeur.</div>");}
    if(rel.length){
      hh.push("<div class='mi' style='margin-top:8px'>"+rel.length+" fiche(s) associee(s) :</div>");
      rel.slice(0,5).forEach(function(f){
        hh.push("<div class='fc "+f.sev+"' style='margin-top:7px;cursor:default'><div class='ft' style='font-size:13px'>"+esc(f.titre)+
          "</div><div class='fm'><span class='pl "+KCL[f.kind]+"'>"+KIND[f.kind]+"</span><span class='pl'>"+f.y0+"-"+f.y1+"</span></div></div>");
      });
    }
    if(out){out.innerHTML=hh.join("");}
  });
  var dtcEl=$("dtcIn");
  if(dtcEl){dtcEl.onkeydown=function(e){if(e.key==="Enter"){var bd=$("bDtc");if(bd){bd.click();}}};}

  on("bSelAll","onclick",function(){
    var a=current();
    if(FSEL.length===a.length){FSEL=[];}else{FSEL=a.slice(0,1500).map(function(f){return f.id;});}
    renderFaults();
  });
  on("bBulkDone","onclick",function(){
    if(!canW()){return;}
    var ids=FSEL.slice(),prev=ids.map(function(i){return[i,NOTES[i]?Object.assign({},NOTES[i]):null];});
    ids.forEach(function(i){NOTES[i]=Object.assign({},NOTES[i],{done:true});});
    saveAux();FSEL=[];renderAll();
    toast(ids.length+" fiche(s) traitee(s)","ok",function(){
      prev.forEach(function(p){if(p[1]){NOTES[p[0]]=p[1];}else{delete NOTES[p[0]];}});
      saveAux();renderAll();
    });
  });
  on("bBulkCopy","onclick",function(){
    var a=current().filter(function(f){return FSEL.indexOf(f.id)>=0;});
    var t=a.slice(0,250).map(function(f){
      return f.titre+" ["+KIND[f.kind]+" "+SEV[f.sev].n+" "+f.y0+"-"+f.y1+"]\n"+f.sym+"\n"+
        f.pro.map(function(p,i){return(i+1)+") "+p;}).join("\n")+"\nOrganes : "+f.org+"\nDTC : "+(f.dtc||[]).join(", ")+"\nSource : "+f.src;
    }).join("\n\n---\n\n");
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast(a.length+" fiche(s) copiee(s)","ok");},function(){toast("Copie indisponible","wa");});}
    else{toast("Copie indisponible","wa");}
  });
  on("bPrint","onclick",function(){window.print();});
  on("bCopyPlan","onclick",function(){
    if(!ready()){toast("Selectionnez une motorisation complete","wa");return;}
    var e=resolved()[0],s=spec(e),rv=revsFor(e);
    var t="PLAN D'ENTRETIEN - "+e.brandName+" "+e.modelName+" ("+e.my0+"-"+e.my1+") "+FUEL[e.fuel]+" "+famL(e)+" "+e.hp+" ch ("+kw(e.hp)+" kW)\nCode moteur "+
      e.code+" "+(s.ev?s.kwh+" kWh / "+s.volt+" V":s.disp+" cm3 / "+s.lay)+" moteur "+e.y0+"-"+e.y1+"\nUsage : "+nf(USE.km)+" km/an "+USE.sev+" "+USE.clim+"\n"+
      (rv.length?"\nINTERVALLES REVISES :\n"+rv.map(function(r){
        return " - "+r.organ+" : "+(r.oldKm?nf(r.oldKm)+" km":"sans echeance")+" -> "+nf(r.newKm)+" km"+
          (r.newMo?" / "+moT(r.newMo):"")+" ("+r.src+")";
      }).join("\n"):"")+
      planFor(e).map(function(x){
        return "\n"+nf(x.km)+" km (~ "+moT(x.mo)+")\n"+x.ops.map(function(o){
          return " - "+o.t+(o.r?" [REVISE]":(o.c?" [CRITIQUE]":""));
        }).join("\n");
      }).join("\n");
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast("Plan copie","ok");},function(){toast("Copie indisponible","wa");});}
    else{toast("Copie indisponible","wa");}
  });

  on("bRevAll","onclick",function(){
    var b=$("revAllBox");
    if(!b){return;}
    b.style.display=b.style.display==="none"?"block":"none";
    if(b.style.display==="block"){renderRevAll();b.scrollIntoView({behavior:"smooth",block:"start"});}
  });
  var rqEl=$("revQ");
  if(rqEl){rqEl.oninput=function(){revQ=rqEl.value;safe(renderRevAll,"revQ");};}
  var tqEl=$("tsbQ");
  if(tqEl){tqEl.oninput=function(){tsbQ=tqEl.value;safe(renderTsb,"tsbQ");};}
  var cqEl=$("catQ");
  if(cqEl){cqEl.oninput=function(){CUI.q=cqEl.value;CUI.page=0;safe(renderCat,"catQ");};}

  onAll("#catT th.so","onclick",function(ev){
    var th=ev.currentTarget||ev.target;
    var k=th.dataset.k;
    if(CUI.sort===k){CUI.dir*=-1;}else{CUI.sort=k;CUI.dir=1;}
    renderCat();
  });
  on("catP","onclick",function(){CUI.page--;renderCat();});
  on("catN","onclick",function(){CUI.page++;renderCat();});
  on("bCatAll","onclick",function(){
    if(CUI.sel.length){CUI.sel=[];}else{CUI.sel=EIX.all.slice(0,200).map(function(e){return e.key;});}
    renderCat();
  });
  on("bCatLoad","onclick",function(){
    var k=CUI.sel[0],e=EIX.all.filter(function(x){return x.key===k;})[0];
    if(e){loadEng(e);}
  });

  on("gapFil","onchange",function(){gapFil=$("gapFil").value;renderGaps();});
  on("bGapScan","onclick",function(){
    scanGaps();renderGaps();audit();renderAudit();
    toast(GAPS.length+" lacune(s) detectee(s)",GAPS.length?"wa":"ok");
  });
  on("bGapFix","onclick",function(){
    if(!canW()){toast("Reserve a l'administrateur","ba");return;}
    var list=(gapFil?GAPS.filter(function(x){return x.cat===gapFil}):GAPS).filter(function(x){return x.fix!=="form";});
    if(!list.length){toast("Aucune lacune automatiquement resoluble","in");return;}
    snapshot();
    var n=0,done=0;
    list.slice(0,400).forEach(function(g){
      var r=fixGap(g);
      if(r){n+=r;done++;GAPLOG.unshift({ts:Date.now(),t:g.t,n:r});}
    });
    while(GAPLOG.length>20){GAPLOG.pop();}
    UPD.unshift({ts:Date.now(),src:"resolution de lacunes ("+done+")",m:0,f:0});
    UPDMETA.last=Date.now();
    reindex();scanGaps();persist();audit();renderAudit();sync();renderDom();renderAll();
    toast(done+" lacune(s) resolue(s) +"+n+" element(s)","ok",undo);
  });

  on("bAudit","onclick",function(){
    scanGaps();audit();renderAudit();renderGaps();K.set(selfCheck());
    toast("Audit termine - integrite "+AUDIT.score+"%","ok");
  });
  on("bRepair","onclick",autoRepair);
  on("bLock","onclick",function(){K.lock();toast("Session verrouillee","in");});

  var tqrEl=$("tiersQ");
  if(tqrEl){tqrEl.oninput=function(){safe(renderTiers,"filtre tiers");};}
  on("bRevAllT","onclick",function(){
    if(!canW()){return;}
    var g=TIERS.filter(function(t){return t.status==="granted";});
    if(!g.length){toast("Aucun tiers autorise","in");return;}
    if(!confirm("Revoquer tous les acces tiers autorises ("+g.length+") ?")){return;}
    var prev=g.map(function(t){return t.status;});
    g.forEach(function(t){
      t.status="revoked";t.decidedAt=Date.now();
      t.history.push({ts:Date.now(),a:"revoked",by:"admin"});
    });
    saveAcc();renderTiers();renderBell();
    notify("revoke",g.length+" acces tiers revoques","");
    toast(g.length+" acces revoques","wa",function(){
      g.forEach(function(t,i){t.status=prev[i];});
      saveAcc();renderTiers();renderBell();
    });
  });
  on("bPwSet","onclick",function(){
    if(!canW()){return;}
    var v=($("pwNew").value||"").trim();
    if(v.length<5){toast("Mot de passe trop court (min. 5 caracteres)","wa");return;}
    try{localStorage.setItem(LS.pw,v);}catch(e){toast("Stockage indisponible","ba");return;}
    window.__pwSeen=v;
    var pn=$("pwNew");if(pn){pn.value="";}
    var pc=$("pwCur");if(pc){pc.value=v;}
    ping();
    notify("pw","Mot de passe tiers modifie par l'administrateur","application immediate");
    renderTiers();K.set(selfCheck());
    toast("Mot de passe tiers applique en temps reel","te");
  });
  on("tgAuto","onclick",function(){
    UPDMETA.auto=!UPDMETA.auto;
    attr("tgAuto","aria-pressed",String(UPDMETA.auto));
    persist();renderAdm();
    toast(UPDMETA.auto?"Mise a jour automatique 30 j activee":"Mise a jour automatique desactivee",UPDMETA.auto?"ok":"wa");
  });
  on("bUpdMan","onclick",function(){safe(function(){runUpdate(false);},"mise a jour manuelle");});

  var fiEl=$("fileImp");
  if(fiEl){fiEl.onchange=function(e){
    var f=e.target.files[0];
    if(f){safe(function(){importFile(f);},"import");}
    fiEl.value="";
  };}
  on("bExp","onclick",exportDB);
  on("bWipe","onclick",function(){
    if(!canW()){return;}
    if(!confirm("Reinitialiser la megabase livree ? Imports resolutions et notes de base seront perdus (annulable).")){return;}
    snapshot();resetSeed();scanGaps();newSearch();audit();renderAudit();renderAll();K.set(selfCheck());
    toast("Megabase reinitialisee","wa",undo);
  });
  on("bClearN","onclick",function(){
    if(!canW()){return;}
    var s=JSON.stringify(NOTES);NOTES={};saveAux();renderAll();
    toast("Notes et statuts effaces","wa",function(){NOTES=JSON.parse(s);saveAux();renderAll();});
  });

  on("ovX","onclick",function(){ovlOn(false);});
  on("dwX","onclick",closeDw);
  on("scrim","onclick",function(){closeDw();closeNf();});

  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"){
      if(openC){openC.close();}
      else if($("drawer")&&$("drawer").classList.contains("on")){closeDw();}
      else if($("notifDw")&&$("notifDw").classList.contains("on")){closeNf();}
      else if($("ovl")&&$("ovl").classList.contains("on")&&$("ovX")&&$("ovX").style.display!=="none"){ovlOn(false);}
    }
    if(e.altKey&&(e.key==="r"||e.key==="R")){e.preventDefault();newSearch();}
    if(e.altKey&&(e.key==="u"||e.key==="U")){e.preventDefault();if(canW()){runUpdate(false);}}
    if(e.key==="/"&&!/input|textarea|select/i.test((document.activeElement&&document.activeElement.tagName)||"")){e.preventDefault();var q=$("q");if(q){q.focus();}}
  });

  var af=$("afDom");
  if(af&&!af.children.length){
    DOM.forEach(function(dd){
      var b=el("button","dc");b.type="button";
      b.dataset.on="0";b.dataset.d=dd[0];
      b.innerHTML="<svg class='i'><use href='#"+dd[2]+"'/></svg>"+esc(dd[1]);
      b.onclick=function(){b.dataset.on=b.dataset.on==="1"?"0":"1";};
      af.appendChild(b);
    });
  }

  var aeForm=$("addEng");
  if(aeForm){aeForm.onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return;}
    var f=e.target,my=pYears(f.aeY.value),o=fom(f.aeB.value.trim(),f.aeM.value.trim(),my[0],my[1]);
    var r=addEngTo(o.m,o.b,f.aeF.value.trim(),parseInt(f.aeH.value,10)||0,f.aeC.value.trim(),
      f.aeU.value,my[0],my[1],f.aeT.value.trim(),f.aeD.value.trim());
    if(r==="none"){toast("Cette motorisation existe deja","wa");return;}
    snapshot();reindex();scanGaps();persist();sync();audit();renderAudit();renderDom();renderAll();f.reset();
    toast("Motorisation ajoutee a la megabase","ok",undo);
  };}

  var afForm=$("addF");
  if(afForm){afForm.onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return;}
    var brands=csv($("afB").value).map(slug).filter(Boolean);
    if(!brands.length){toast("Au moins une marque valide","wa");return;}
    var afDom=$("afDom");
    var dom=afDom?[].map.call(afDom.querySelectorAll("[data-on='1']"),function(b){return b.dataset.d;}):[];
    if(!dom.length){toast("Selectionnez au moins un domaine","wa");return;}
    snapshot();
    FAULTS.push({id:"USR-"+Date.now().toString(36),scope:$("afSc").value,brands:brands,target:$("afG").value.trim(),
      kind:$("afK").value,sev:$("afS").value,y0:+$("afY0").value||2006,y1:+$("afY1").value||2027,
      titre:$("afT").value.trim(),sym:$("afSy").value.trim(),
      pro:$("afP").value.split("\n").map(function(s){return s.trim();}).filter(Boolean),
      org:$("afO").value.trim(),dtc:csv($("afD").value).map(function(s){return s.toUpperCase();}),
      src:$("afSr").value.trim(),dom:dom});
    reindex();scanGaps();persist();audit();renderDom();renderAll();e.target.reset();
    var y0=$("afY0");if(y0){y0.value=2006;}
    var y1=$("afY1");if(y1){y1.value=2027;}
    if(afDom){[].forEach.call(afDom.querySelectorAll("[data-on]"),function(b){b.dataset.on="0";});}
    toast("Fiche enregistree","ok",undo);
  };}

  var arForm=$("addRev");
  if(arForm){arForm.onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return;}
    var brands=csv($("arB").value).map(slug).filter(Boolean);
    if(!brands.length){toast("Au moins une marque valide","wa");return;}
    snapshot();
    REVC.push({id:"USR-R-"+Date.now().toString(36),brands:brands,match:$("arM").value.trim(),organ:$("arO").value.trim(),
      oldKm:+$("arOK").value||0,newKm:+$("arNK").value||0,oldMo:+$("arOM").value||0,newMo:+$("arNM").value||0,
      src:$("arS").value.trim(),note:$("arN").value.trim(),y0:2006,y1:2027});
    persist();audit();renderAll();e.target.reset();
    var arOK=$("arOK");if(arOK){arOK.value=240000;}
    var arNK=$("arNK");if(arNK){arNK.value=160000;}
    var arOM=$("arOM");if(arOM){arOM.value=120;}
    var arNM=$("arNM");if(arNM){arNM.value=96;}
    toast("Intervalle revise enregistre","ok",undo);
  };}

  var admForm=$("admForm")||$("adminForm");
  if(admForm){admForm.onsubmit=function(e){
    e.preventDefault();
    var p=$("admPwd");
    if(p&&p.value===ADMIN_CODE){
      K.unlock("admin");
      if(p){p.value="";}
    }else{
      toast("Code administrateur incorrect","ba");
      if(p){p.value="";}
    }
  };}
  var admBtn=$("admGo")||$("bAdm");
  if(admBtn){admBtn.onclick=function(){
    var p=$("admPwd");
    if(p&&p.value===ADMIN_CODE){K.unlock("admin");p.value="";}
    else{toast("Code administrateur incorrect","ba");if(p){p.value="";}}
  };}

  var tierForm=$("tierForm")||$("tiersForm")||$("tForm");
  if(tierForm){tierForm.onsubmit=function(e){
    e.preventDefault();
    var n=$("tName"),p=$("tPwd");
    tierLogin(n?n.value:"",p?p.value:"");
  };}
  var tierBtn=$("tGo")||$("tierGo")||$("bTier");
  if(tierBtn){tierBtn.onclick=function(){
    var n=$("tName"),p=$("tPwd");
    tierLogin(n?n.value:"",p?p.value:"");
  };}
  var tPwdEl=$("tPwd");
  if(tPwdEl){tPwdEl.onkeydown=function(e){if(e.key==="Enter"){var tb=$("tGo")||$("tierGo")||$("bTier");if(tb){tb.click();}}};}

  var EC=[["eSpeed","speed","eSpeedL",function(v){return v.toFixed(1)+"x";}],
    ["eTraces","traces","eTracesL",function(v){return String(v);}],
    ["eAmp","amp","eAmpL",function(v){return String(v);}],
    ["eGlow","glow","eGlowL",function(v){return String(v);}],
    ["eDens","dens","eDensL",function(v){return String(v);}],
    ["eHue","hue","eHueL",function(v){return String(v);}],
    ["eVol","vol","eVolL",function(v){return Math.round(v*100)+" %";}]];
  function ecmApply(){
    EC.forEach(function(c){
      var i=$(c[0]);if(!i){return;}
      var v=parseFloat(i.value);
      E[c[1]]=c[1]==="vol"?v/100:v;
      var l=$(c[2]);if(l){l.textContent=c[3](E[c[1]]);}
    });
    var p=$("ePal");if(p){E.pal=parseInt(p.value,10)||0;}
    if(window.ECM_SETSOUND){window.ECM_SETSOUND(E.sound);}
  }
  EC.forEach(function(c){var i=$(c[0]);if(i){i.oninput=ecmApply;}});
  var ep=$("ePal");if(ep){ep.onchange=ecmApply;}
  ["eGrid","ePart"].forEach(function(id){
    var b=$(id);
    if(b){b.onclick=function(){
      var k=id==="eGrid"?"grid":"part";
      E[k]=!E[k];b.setAttribute("aria-pressed",String(E[k]));
    };}
  });
  on("ecmReset","onclick",function(){
    var d={eSpeed:1,eTraces:5,eAmp:60,eGlow:14,eDens:70,eHue:8,eVol:28};
    Object.keys(d).forEach(function(k){var i=$(k);if(i){i.value=d[k];}});
    var p=$("ePal");if(p){p.value="0";}
    E.grid=true;E.part=true;
    var eg=$("eGrid");if(eg){eg.setAttribute("aria-pressed","true");}
    var epp=$("ePart");if(epp){epp.setAttribute("aria-pressed","true");}
    ecmApply();toast("Fond ECM reinitialise","ok");
  });
  on("ecmRand","onclick",function(){
    function R(a,b,s){return Math.round((a+Math.random()*(b-a))/s)*s;}
    var d={eSpeed:R(.4,2.6,.1),eTraces:R(2,9,1),eAmp:R(25,130,5),eGlow:R(4,32,1),eDens:R(20,200,10),eHue:R(2,36,1),eVol:R(10,60,2)};
    Object.keys(d).forEach(function(k){var i=$(k);if(i){i.value=d[k];}});
    var p=$("ePal");if(p){p.value=String(Math.floor(Math.random()*4));}
    ecmApply();toast("Fond ECM randomise","te");
  });
  ecmApply();

  window.addEventListener("online",function(){toast("Connexion retablie","ok");});
  window.addEventListener("offline",function(){toast("Mode hors ligne - megabase locale active","wa");});
  try{if(BC){BC.onmessage=function(){loadAcc();loadNf();live();if(canW()){safe(renderAll,"sync");}};}}catch(e){}
  window.addEventListener("storage",function(e){
    if([LS.acc,LS.nf,LS.pw,LS.db].indexOf(e.key)>=0){
      loadAcc();loadNf();
      if(e.key===LS.db){loadDB();reindex();}
      live();
      if(canW()){safe(renderAll,"sync-storage");}
    }
  });
  setInterval(function(){safe(live,"temps reel");},1600);
}

function boot(){
  safe(function(){loadAux();loadAcc();loadNf();},"init-stockage");
  safe(function(){
    if(!loadDB()){resetSeed();}
    if(!CAT.length){resetSeed();}
    if(!FAULTS.length){FAULTS=FAULTS0.map(function(f){return Object.assign({},f);});}
  },"chargement-base");
  window.__pwSeen=tierPw();
  safe(discover,"enrichissement-motorisations");
  safe(reindex,"index");
  safe(persist,"sauvegarde-enrichie");
  safe(bind,"liaison");
  safe(sync,"cascade");
  safe(scanGaps,"lacunes");
  safe(function(){audit();renderDom();renderAll();renderBell();renderLaunch();},"premier-rendu");
  K.ready=true;
  safe(function(){K.set(selfCheck());},"auto-verification");
  if(K.clearAdmin){K.clearAdmin();}
  kfAuditSource().then(function(){
    safe(function(){K.set(selfCheck());},"refresh-selfcheck");
  }).catch(function(){});
  var ses=null;
  try{ses=JSON.parse(localStorage.getItem(LS.ses)||"null");}catch(e){}
  if(K.role){ROLE=K.role;TIER=K.tier;safe(afterEnter,"session active");}
  else if(ses&&ses.r==="tier"){
    var t=tierByName(ses.n||"");
    if(t&&t.status==="granted"){K.unlock("tier",t.name);}
    else{try{localStorage.removeItem(LS.ses);}catch(e){}safe(renderLaunch,"accueil");}
  }else{safe(renderLaunch,"accueil");}
  setTimeout(function(){if(K.clearAdmin){K.clearAdmin();}if(!ROLE){maybeAutoUpdate();}},900);
  if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(function(){});}
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}
else{boot();}

})();
