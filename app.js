/* ═══ KEV FUSION 2026 — MOTEUR v28 ═══
   Stockage IndexedDB haute capacité + repli compressé · amplification qualitative
   des pannes / campagnes / rappels / TSB · recherche pondérée à synonymes ·
   corrélation stricte énergie + cylindrée + puissance · lacunes · auto-amélioration
   15 j · diffusion aux tiers. ═══ */
(function(){
"use strict";
var K=window.KF,E=window.ECM,D=window.KFD;
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function el(t,c,h){var n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n}
function safe(f,n){try{return f()}catch(e){K.err(n+" : "+((e&&e.message)||e));return null}}
if(!D||!D.RAW||!D.FAULTS){K.set([{ok:false,l:"data.js chargé",d:"absent ou incomplet",f:true}]);return}

/* ── utilitaires ── */
var FUEL=D.FUEL,SEV=D.SEV,KIND=D.KIND,DOM=D.DOM,TQ=D.TQ,DTC=D.DTC,P=D.P,SEG=D.SEG;
var DM={};DOM.forEach(function(d){DM[d[0]]={n:d[1],i:d[2],c:d[3]}});
var KCL={rappel:"kr",campagne:"kc",tsb:"kt",panne:"kp"};
var SCL={critique:"sc",eleve:"se",moyen:"sm",info:"si"};
var ENG=D.ENG.map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3],r[4],r[5]]});
var EVA=D.EVA.map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3]]});
function NFD(s){return String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function norm(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function slug(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function Y(v){var n=parseInt(v,10);if(isNaN(n))return 2006;return n<100?2000+n:n}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function nf(n){return Number(n||0).toLocaleString("fr-FR")}
function kw(h){return Math.round(h/1.35962)}
function csv(s){return String(s||"").split(",").map(function(x){return x.trim()}).filter(Boolean)}
function moT(m){if(!m)return"—";var y=Math.floor(m/12),r=m%12;var a=[];if(y)a.push(y+" ans");if(r)a.push(r+" mois");return a.join(" ")||"—"}
function dtT(t){return new Date(t).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}
function bytes(n){if(!n)return"0 o";var u=["o","Ko","Mo","Go"],i=0;while(n>=1024&&i<3){n/=1024;i++}return (i?n.toFixed(1):Math.round(n))+" "+u[i]}

/* ── fiche moteur ── */
function spec(e){
  var code=String(e.code||"").toUpperCase(),ev=e.fuel==="EV";
  var b=(String(e.tech||"").match(/([\d]+[,.]?[\d]*)\s*kWh/i)||[])[1];
  var kwh=b?parseFloat(String(b).replace(",",".")):null;
  if(ev){
    var a=["Synchrone aimants permanents",400,"Plateforme EV"],i;
    for(i=0;i<EVA.length;i++){if(EVA[i][0].test(code)){a=[EVA[i][1],EVA[i][2],EVA[i][3]];break}}
    var v=(String(e.tech||"").match(/(400|800)\s*V/i)||[])[1];
    return{ev:1,kwh:kwh,arch:a[0],volt:v?+v:a[1],plat:a[2],disp:null,cyl:null,
      lay:e.hp>350?"Double moteur AWD":"Moteur unique",feed:"Électrique · onduleur triphasé",
      dist:"Réducteur rapport fixe",tq:null,tqE:0,exact:1};
  }
  var s=null,j;
  for(j=0;j<ENG.length;j++){if(ENG[j][0].test(code)){s=ENG[j];break}}
  var fl=(String(e.fam||"").match(/(\d[.,]\d)/)||[])[1];
  var nom=fl?Math.round(parseFloat(fl.replace(",","."))*1000):null;
  var disp=s?s[1]:nom;
  var cyl=s?s[2]:(disp?(disp<1300?3:disp<2600?4:disp<3400?6:8):null);
  var t=TQ[slug(String(e.code||"").split(/[^A-Za-z0-9-]/)[0])+"|"+e.hp]||TQ[slug(e.fam)+"|"+e.hp]||null;
  var o={ev:0,kwh:null,disp:disp,exact:!!s,cyl:cyl,lay:s?s[3]:(cyl?cyl+" en ligne":"—"),
    feed:s?s[4]:(e.fuel==="D"?"Diesel common rail":"Essence injection"),
    dist:s?s[5]:(/chaîne|chaine/i.test(e.tech||"")?"Chaîne":(/courroie/i.test(e.tech||"")?"Courroie":"—")),
    tq:t,tqE:0};
  if(!t&&e.hp){o.tq=Math.round(e.hp*1.36*(e.fuel==="D"?1.9:(/turbo/i.test(o.feed)?1.35:.95))*((disp||1600)/1600)*.62/5)*5;o.tqE=1}
  return o;
}
function famL(e){
  var s=spec(e);
  if(s.ev)return s.kwh?"Électrique "+String(s.kwh).replace(".",",")+" kWh":"Électrique";
  var L=s.disp?(s.disp/1000).toFixed(1).replace(".",",")+" ":"";
  return (L+String(e.fam||"").replace(/^\d[.,]\d\s*/,"").trim()).trim()||e.fam;
}
function famM(e){
  var s=spec(e);
  if(s.ev)return (s.kwh?s.kwh+" kWh · ":"")+s.volt+" V · "+s.plat;
  return (s.disp?s.disp+" cm³":"cyl. n.c.")+(s.cyl?" · "+s.cyl+" cyl.":"")+" · "+FUEL[e.fuel];
}
function cond(c,e,s){
  switch(c){
    case"ice":return !s.ev;
    case"ev":return !!s.ev;
    case"hv":return s.ev||e.fuel==="P"||e.fuel==="H";
    case"plug":return s.ev||e.fuel==="P";
    case"diesel":return e.fuel==="D";
    case"petrol":return !s.ev&&e.fuel!=="D";
    case"chain":return !s.ev&&/chaîne|chaine/i.test(s.dist);
    case"wet":return !s.ev&&/humide/i.test(s.dist);
    case"dry":return !s.ev&&/courroie/i.test(s.dist)&&!/humide/i.test(s.dist);
    case"turbo":return !s.ev&&/turbo/i.test(s.feed);
    case"scr":return /scr|adblue/i.test((e.tech||"")+" "+s.feed);
    case"dpf":return e.fuel==="D"||/gpf/i.test(e.tech||"");
    case"egr":return e.fuel==="D"||/gpf/i.test(e.tech||"");
    case"mhev":return !s.ev&&/48|mhev|isg|mild/i.test((e.tech||"")+" "+s.feed);
    case"dct":return !s.ev&&/dct|dsg|e-dcs6|edc/i.test((e.tech||"")+" "+famL(e));
    default:return true;
  }
}
var RULES=D.RULES.map(function(r){
  return{id:r[0],dom:r[1].split(","),kind:r[2],sev:r[3],titre:r[4],sym:r[5],
    pro:r[6].split("|"),org:r[7],dtc:r[8]?r[8].split(","):[],cond:r[9]};
});
function rules(e){
  return RULES.filter(function(r){return !e||cond(r.cond,e,spec(e))}).map(function(r){
    return{id:r.id,scope:"rule",brands:[],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,
      titre:r.titre,sym:r.sym,pro:r.pro.slice(),org:r.org,dtc:r.dtc.slice(),
      src:"Protocole atelier transversal",dom:r.dom.slice(),rule:1};
  });
}

/* ── gabarits de renfort par puissance ── */
var RFT=[
["TAB1","tablette","panne","moyen","all","tablette multimédia : écran noir, tactile fantôme, reboots","Écran figé ou noir, touches fantômes, perte CarPlay/Android Auto, redémarrages en boucle."],
["TAB2","tablette","panne","moyen","all","combiné / tableau de bord : pixels, aiguilles, informations perdues","Combiné partiellement éteint, pixels morts, aiguilles figées, warnings injustifiés."],
["SIE1","siege","panne","moyen","all","sièges : réglages électriques, rails et mémoire","Réglage bloqué, mémoire inopérante, bruit de moteur, jeu anormal des rails."],
["SIE2","siege","panne","moyen","all","siège : chauffage, ventilation et nappe de présence","Chauffage inopérant, voyant airbag passager erratique, détection d'occupant intermittente."],
["ECL1","eclairage","panne","info","all","projecteurs LED/matrix, condensation et module de puissance","Phare embué, barre LED partiellement éteinte, clignotement, défaut éclairage adaptatif."],
["ECL2","eclairage","panne","info","all","feux arrière, stop, clignotants et commande BCM","Feu inopérant, stop qui reste allumé, clignotant rapide, erreur ampoule malgré LED."],
["POR1","portes","panne","moyen","all","serrures, actionneurs, hayon et porte coulissante","Porte non verrouillée, hayon bloqué, anti-pincement en défaut, bruit d'actionneur."],
["POR2","portes","panne","info","all","ouvrants : poignées, joints et infiltration d'eau","Eau dans habitacle ou porte, poignée décollée, joint comprimé, corrosion de bas de porte."],
["CLE1","cle","panne","eleve","all","clé / carte : non-détection, antidémarrage, démarrage refusé","Clé non détectée, démarrage impossible, ouverture aléatoire, transpondeur non reconnu."],
["E12","elec12","panne","eleve","all","batterie 12 V : décharge, courant de repos et masses","Non-démarrage après immobilisation, voyants multiples, écrans qui redémarrent."],
["E48","elec48","campagne","eleve","mhev","réseau 48 V : batterie lithium, ISG et DC-DC","Stop&start inopérant, à-coups au redémarrage, voyant batterie, perte assistance ISG."],
["HV1","hv","panne","critique","hv","haute tension : isolement, contacteurs, coupure de sécurité","Alerte isolement, immobilisation, limitation de puissance, refus de charge."],
["HV2","hv","panne","eleve","hv","batterie HV : SOH, delta de cellules et équilibrage","Perte d'autonomie, charge plafonnée, jauge incohérente, limitation à froid ou à chaud."],
["CHG1","charge","panne","eleve","plug","charge AC : OBC, câble mode 2 et connecteur","Charge AC impossible ou interrompue, puissance réduite, odeur de chaud sur la prise."],
["CHG2","charge","panne","moyen","plug","charge DC : puissance bridée et préconditionnement","Charge rapide lente, arrêt prématuré, puissance plafonnée à froid."],
["THE1","thermique","panne","eleve","ice","refroidissement moteur : thermostat, pompe à eau, ventilateur","Température instable, surchauffe en charge, chauffage habitacle faible, fuite de LDR."],
["THE2","thermique","panne","moyen","plug","thermique EV : pompe à chaleur, boucle pack et habitacle","Chauffage absent, autonomie hivernale effondrée, charge DC lente à froid."],
["CLI1","thermique","panne","moyen","all","climatisation : compresseur, fuite et qualité d'air","Froid insuffisant, bruit de compresseur, odeur, buée persistante."],
["ADA1","adas","tsb","eleve","all","ADAS : radar, caméra et freinages intempestifs","Freinage fantôme, régulateur désengagé, alertes collision injustifiées."],
["CAM1","camera","panne","moyen","all","caméras recul / 360° : buée et perte de signal","Image trouble ou absente, lignes de guidage figées, buée interne."],
["TEL1","telematique","panne","moyen","all","télématique : eSIM, services connectés, géolocalisation","Application déconnectée, services à distance muets, SOS inopérant."],
["OTA1","telematique","tsb","moyen","all","OTA : échec de mise à jour et fonctions perdues","Mise à jour interrompue, écran figé après OTA, fonctions désactivées."],
["FRN1","freinage","panne","eleve","all","freinage : disques, plaquettes et corrosion","Vibrations à la pédale, bruit de frottement, distance allongée, disques voilés."],
["FRN2","freinage","panne","eleve","all","frein de parking électrique : actuateurs et câbles","EPB qui ne serre ou ne libère pas, voyant rouge, serrage partiel."],
["ABS1","abs","panne","eleve","all","ABS / ESP : capteur de roue, couronne et bloc hydraulique","Voyant ABS/ESP, freinage bloquant une roue, régulateur inopérant."],
["AIR1","airbag","panne","critique","all","SRS : connectique sous siège, prétensionneurs et voyant","Voyant airbag allumé, occupancy erratique, ceinture non verrouillée."],
["CEI1","ceinture","panne","moyen","all","ceintures : enrouleur, ancrage et limiteur d'effort","Ceinture non verrouillée, enrouleur bloqué, témoin de boucle erratique."],
["TRN1","train","panne","eleve","all","trains roulants : rotules, silentblocs, amortisseurs, roulements","Claquement sur bosses, tenue de route dégradée, usure pneus irrégulière."],
["GEO1","geometrie","panne","moyen","all","géométrie / direction : parallélisme, chasse, capteur d'angle","Usure anormale des pneus, volant décentré, véhicule qui tire, direction dure."],
["CAR1","carrosserie","panne","info","all","carrosserie : infiltrations, corrosion et étanchéité","Humidité habitacle, buée persistante, corrosion de hayon, connecteurs oxydés."],
["TRM1","transmission","tsb","eleve","dct","boîte double embrayage : à-coups, apprentissage et huile","À-coups au démarrage, hésitation 1-2, patinage à chaud, message boîte chaude."],
["TRM2","transmission","tsb","eleve","ice","boîte automatique : convertisseur, ATF et adaptations","À-coups basse vitesse, patinage, passages brutaux, vibration du convertisseur."],
["ACO1","acoups","panne","moyen","all","NVH : supports moteur / boîte, cardans et vibrations","Vibrations volant et siège, clonc au lâcher de pédale, bruit sourd à l'accélération."],
["MOT1","moteur","panne","eleve","ice","consommation d'huile, segmentation et PCV","Baisse de niveau, fumée bleue, dépôt sur bougies, blow-by, cliquetis à chaud."],
["INJ1","injection","panne","critique","ice","injection : pompe HP, rail et injecteurs","Démarrage difficile, mode dégradé, à-coups en charge, calage, odeur de carburant."],
["ALL1","allumage","panne","moyen","petrol","allumage : bougies, bobines et ratés","À-coups, voyant clignotant, perte de puissance, surconsommation, ratés au ralenti."],
["SUR1","suralim","panne","eleve","turbo","suralimentation : turbo, GAV et fuites d'air","Sifflement anormal, perte de puissance, mode dégradé, fumée, pression insuffisante."],
["DEP1","depol","panne","eleve","dpf","dépollution : EGR, FAP / GPF et régénérations","Perte de puissance bas régime, fumée, régénérations rapprochées, dilution d'huile."],
["DIS1","distribution","tsb","eleve","chain","distribution : chaîne, tendeur et calage","Claquement métallique à froid, corrélation vilo/AAC, démarrage difficile."],
["DIS2","distribution","rappel","critique","wet","courroie humide : dégradation et crépine colmatée","Bruit de courroie, débris dans l'huile, voyant pression huile, risque de casse."],
["AUT1","autonomie","panne","moyen","all","autonomie / consommation : écart au réel et dérives","Autonomie réelle inférieure à l'annonce, consommation en hausse, jauge optimiste."]
];

/* ── détail technique par domaine (amplification qualitative) ── */
var DET={
moteur:{cond:"Moteur à température de service, tous régimes et charges",mes:["Consommation huile ≤ 0,3 L / 1000 km","Pression huile ≥ 1,5 bar au ralenti chaud","Écart de compression ≤ 15 % entre cylindres"],ref:"Segments, pistons, PCV, joints de queues de soupape",ctrl:["Endoscopie des cylindres (rayures, glaçage)","Test de blow-by et dépressurisation carter","Analyse d'huile : limailles, glycol, dilution"],grav:"Casse moteur ou turbo en cascade",temps:"2,5 h"},
distribution:{cond:"Démarrage à froid, premiers 30 secondes, puis à chaud",mes:["Décalage de phase vilo/AAC ≤ 3° vilebrequin","Largeur de courroie au gabarit constructeur","Jeu de chaîne et sortie de tendeur dans tolérance"],ref:"Kit chaîne ou courroie, tendeur hydraulique, patins, guides, pignons",ctrl:["Synchro vilo/AAC à l'oscilloscope double voie","Contrôle du tendeur et des guides à la dépose","Pression d'huile d'alimentation du tendeur"],grav:"Rupture de distribution, destruction moteur",temps:"6 à 12 h selon accès"},
injection:{cond:"Démarrage, ralenti et charge partielle, moteur chaud ou froid",mes:["Pression rail consigne/réel écart ≤ 50 bar","Débits de retour injecteurs homogènes ± 20 %","Alimentation BP ≥ 3,5 bar en charge"],ref:"Pompe HP, rail, injecteurs, régulateur, vanne de dosage, filtre",ctrl:["Relevé pression rail et test des débits de retour","Banc injecteurs si hors tolérance","Contrôle qualité carburant et colmatage filtre"],grav:"Calage en roulant, limailles dans le circuit",temps:"3 h"},
allumage:{cond:"Ralenti, accélération franche et charge élevée",mes:["Compteurs de ratés par cylindre < 20 / 1000 tours","Écartement bougie conforme préco ± 0,1 mm","Résistance bobine dans la plage constructeur"],ref:"Bougies, bobines crayon, faisceau, connecteurs",ctrl:["Permutation bobines/bougies entre cylindres","Contrôle aspect et couple de serrage des bougies","Mesure de compression si ratés persistants"],grav:"Destruction du catalyseur par carburant imbrûlé",temps:"1 h"},
suralim:{cond:"Reprise en charge, montée en régime, autoroute",mes:["Pression suralimentation écart consigne/réel ≤ 150 mbar","Course actionneur GAV complète sans point dur","Jeux axial/radial turbo dans tolérance"],ref:"Turbo, géométrie variable, wastegate, durites, échangeur",ctrl:["Test fumée du circuit de suralimentation","Actionneur GAV piloté à la valise","Contrôle alimentation et retour d'huile turbo"],grav:"Emballement moteur ou casse turbo",temps:"3 h"},
depol:{cond:"Trajets courts, urbain, régénérations interrompues",mes:["Charge de suie et de cendres lues à la valise","ΔP FAP cohérent avec la charge annoncée","Qualité AdBlue 32,5 % ± 0,7 au réfractomètre"],ref:"Vanne EGR, refroidisseur, FAP/GPF, injecteur AdBlue, capteurs NOx",ctrl:["Régénération forcée puis essai routier long","Contrôle cristallisation injecteur et mélangeur","Réinitialisation des compteurs SCR après remplacement"],grav:"Mode dégradé puis non-redémarrage programmé",temps:"2 h"},
transmission:{cond:"Démarrage, passages 1-2 et reprise à chaud",mes:["Température d'huile boîte < 110 °C en usage normal","Niveau ATF contrôlé à température normée","Compteurs d'usure d'embrayage sous le seuil"],ref:"Mécatronique, embrayages, convertisseur, ATF, échangeur",ctrl:["Lecture des adaptations et compteurs d'usure","Analyse d'huile : particules, odeur de brûlé","Apprentissage constructeur puis essai de validation"],grav:"Perte de motricité, casse de mécatronique",temps:"4 h"},
acoups:{cond:"À froid, au lâcher de pédale et en charge légère",mes:["Amplitude vibratoire mesurée au relevé NVH","Jeu angulaire de volant bi-masse dans tolérance","Faux-rond roue et équilibrage conformes"],ref:"Supports moteur/boîte, volant bi-masse, cardans, silentblocs",ctrl:["Qualification régime / vitesse / charge de la vibration","Contrôle des supports et de leur affaissement","Essai routier avec relevé vibratoire"],grav:"Fatigue des organes voisins, inconfort majeur",temps:"2 h"},
freinage:{cond:"Freinage appuyé, à chaud et sur route dégradée",mes:["Épaisseur disque ≥ cote mini gravée","Voile ≤ 0,05 mm au comparateur","Humidité du liquide < 3 %"],ref:"Disques, plaquettes, étriers, colonnettes, flexible, liquide DOT",ctrl:["Mesure épaisseur et voile au comparateur","Mobilité des pistons et colonnettes","Remplacement par essieu puis rodage"],grav:"Distance de freinage allongée, perte de contrôle",temps:"1,5 h"},
abs:{cond:"Freinage d'urgence, sol à faible adhérence, virage",mes:["Vitesses des 4 roues cohérentes à ± 2 km/h","Entrefer capteur et état de couronne conformes","Résistance du faisceau sans coupure"],ref:"Capteurs de roue, couronnes magnétiques, bloc hydraulique",ctrl:["Lecture des 4 vitesses de roue en roulage","Contrôle du faisceau en mouvement","Test du bloc hydraulique piloté"],grav:"Roue bloquée, perte de stabilité",temps:"1,5 h"},
airbag:{cond:"Contact mis, véhicule roulant, occupant assis",mes:["Résistance des circuits dans la plage constructeur","Aucun compteur de déploiement anormal","Continuité des masses et connecteurs jaunes"],ref:"Connectique SRS sous siège, prétensionneurs, nappe occupancy",ctrl:["Lecture des défauts et compteurs SRS","Contrôle connectique sans shunt improvisé","Effacement après réparation uniquement"],grav:"Non-déploiement en choc, projection métallique",temps:"1 h"},
ceinture:{cond:"Traction rapide sur la sangle, choc, contrôle visuel",mes:["Verrouillage de l'enrouleur en traction rapide","Couple de serrage des ancrages conforme","Témoin de boucle cohérent"],ref:"Enrouleur, ancrage, boucle, limiteur d'effort, prétensionneur",ctrl:["Test de verrouillage et de retour de sangle","Inspection des ancrages et de la corrosion","Contrôle du limiteur d'effort"],grav:"Retention inefficace en choc",temps:"1 h"},
siege:{cond:"Réglage électrique, montée/descente d'occupant",mes:["Résistance de nappe de chauffage dans la plage","Fins de course moteur atteints sans blocage","Jeu de rail sous la tolérance constructeur"],ref:"Moteurs de siège, rails, nappe occupancy, résistance chauffante",ctrl:["Test des moteurs et fins de course","Contrôle de la nappe sous siège","Calibration des positions mémoire"],grav:"Voyant airbag passager, détection erratique",temps:"1,5 h"},
train:{cond:"Bosses, dos-d'âne, virage et freinage",mes:["Jeu rotule nul à la pince","Rebond amortisseur contrôlé sur banc","Roulement sans bruit en appui/délestage"],ref:"Rotules, biellettes, silentblocs, amortisseurs, roulements",ctrl:["Contrôle des jeux à la pince et au levier","Écoute des roulements roue levée","Géométrie après remplacement par paire"],grav:"Perte de guidage, usure pneus rapide",temps:"3 h"},
geometrie:{cond:"Ligne droite, volant au centre, pneus à pression normée",mes:["Parallélisme dans la plage constructeur","Chasse et carrossage symétriques","Hauteur de caisse conforme"],ref:"Pneus, ressorts, crémaillère, capteur d'angle volant",ctrl:["Mesure des 4 roues sur banc de géométrie","Calibration du capteur d'angle","Contrôle crémaillère et biellettes"],grav:"Usure pneus, ESP intempestif",temps:"1,5 h"},
portes:{cond:"Ouverture/fermeture à froid et après immobilisation",mes:["Course d'actionneur complète","Micro-contacts cohérents à la valise","Anti-pincement dans la plage d'apprentissage"],ref:"Serrures, actionneurs, modules de porte, rails, joints",ctrl:["Lecture des modules porte/hayon","Test des actionneurs pilotés","Contrôle des évacuations et joints"],grav:"Ouvrant bloqué, infiltration",temps:"2 h"},
cle:{cond:"Approche, appui sur start, pile usée, interférences",mes:["Tension de pile ≥ 2,9 V","12 V véhicule ≥ 12,2 V au repos","Antennes BF détectées à la valise"],ref:"Pile, télécommande, antennes BF, transpondeur, BSI/UCH",ctrl:["Test du lecteur de secours","Écartement des sources d'interférence","Reprogrammation selon procédure constructeur"],grav:"Immobilisation du véhicule",temps:"1 h"},
elec12:{cond:"Après 24 à 72 h d'immobilisation, tous consommateurs éteints",mes:["Courant de repos < 50 mA après mise en veille","SOH batterie ≥ 80 %","Tension de charge 13,8 à 14,8 V"],ref:"Batterie 12 V, alternateur, DC-DC, masses, IBS",ctrl:["Mesure du courant de repos après veille complète","Recherche de consommateur parasite par fusibles","Nettoyage et serrage des masses"],grav:"Non-démarrage, corruption de calculateurs",temps:"1,5 h"},
elec48:{cond:"Redémarrage stop&start, forte sollicitation électrique",mes:["Tension pack 48 V dans la plage","Équilibrage des cellules cohérent","Sortie DC-DC 12 V stabilisée"],ref:"Batterie 48 V, ISG, DC-DC, courroie, masses",ctrl:["Lecture des codes réseau 48 V","Contrôle de la courroie et du refroidissement ISG","Mise à jour logicielle puis revalidation"],grav:"Perte d'assistance, à-coups répétés",temps:"2 h"},
hv:{cond:"Charge, roulage, après choc ou intervention haute tension",mes:["Isolement ≥ 500 Ω/V selon norme","Delta de cellules ≤ 30 mV après équilibrage","Température pack homogène à ± 3 °C"],ref:"Pack HV, BMS, contacteurs, câblage orange, chauffage HV",ctrl:["Mégohmmètre par branche avec habilitation HV","Cycle de charge lente complet pour équilibrage","Contrôle humidité des connecteurs HV"],grav:"Immobilisation, risque d'incendie",temps:"3 h"},
charge:{cond:"Branchement AC ou DC, à froid comme à chaud",mes:["Résistances CP/PP conformes au câble","Puissance AC/DC conforme à la borne","Verrouillage confirmé avant transfert"],ref:"OBC, connecteur, câble mode 2, contacteurs DC, verrou",ctrl:["Essai croisé sur plusieurs bornes et câbles","Thermographie des broches en charge","Lecture des codes OBC et de précharge"],grav:"Charge impossible, échauffement de connecteur",temps:"2 h"},
autonomie:{cond:"Trajet témoin, températures extrêmes, charge répétée",mes:["Consommation mesurée sur trajet étalon","SOH pack et température moyenne","Pression pneus et monte conformes"],ref:"Pneus, étriers traînants, pompe à chaleur, BMS",ctrl:["Comparaison consommation réelle / annoncée","Contrôle des freins traînants","Vérification préconditionnement et pompe à chaleur"],grav:"Perte d'usage, plan de trajet faussé",temps:"1,5 h"},
thermique:{cond:"Montée en température, charge forte, climat extrême",mes:["Température LDR cohérente avec consigne thermostat","Pression circuit à froid dans la plage","Charge de fluide frigorigène conforme"],ref:"Thermostat, pompe à eau, ventilateur, vase, compresseur, échangeur",ctrl:["Test de pression du circuit à froid","Pilotage ventilateur et pompe électrique","Purge et contrôle du vase d'expansion"],grav:"Surchauffe, joint de culasse",temps:"2,5 h"},
adas:{cond:"Après pare-brise, géométrie, choc ou mise à jour",mes:["Calibration statique puis dynamique validée","Alignement radar dans la tolérance","Hauteur de caisse conforme"],ref:"Caméra pare-brise, radar, support, calculateur ADAS",ctrl:["Lecture version et journaux ADAS","Calibration sur cible puis essai routier","Contrôle cohérence caméra / radar"],grav:"Freinage intempestif, perte d'assistance",temps:"1,5 h"},
camera:{cond:"Marche arrière, humidité, lavage, après choc de hayon",mes:["Étanchéité du boîtier sans buée","Alimentation et masse vidéo conformes","Signal vidéo stable"],ref:"Caméra, faisceau de hayon, connecteur, calculateur vidéo",ctrl:["Contrôle buée et évacuation du boîtier","Mesure alimentation et continuité vidéo","Calibration après remplacement"],grav:"Perte de vision, obstacle non détecté",temps:"1 h"},
telematique:{cond:"Après OTA, changement eSIM, faible couverture",mes:["12 V stable pendant toute la mise à jour","Version TCU cohérente avec le serveur","Antenne et eSIM reconnues"],ref:"TCU, antenne, eSIM, head unit, 12 V",ctrl:["Lecture journaux et version","Re-flash selon procédure constructeur","Validation des services à distance"],grav:"Véhicule bloqué après OTA, SOS inopérant",temps:"1,5 h"},
tablette:{cond:"Forte chaleur, forte luminosité, usage prolongé",mes:["Alimentation dalle stable","Nappe LVDS sans faux contact","Version multimédia à jour"],ref:"Dalle tactile, nappe LVDS, calculateur multimédia, mémoire",ctrl:["Lecture version et journaux multimédia","Contrôle nappe, alimentation et masse","Réinitialisation puis remplacement dalle"],grav:"Perte de commandes véhicule intégrées",temps:"1,5 h"},
eclairage:{cond:"Nuit, humidité, lavage, après choc avant",mes:["Évents et joints de projecteur intacts","Alimentation module LED conforme","Absence de condensation persistante"],ref:"Projecteur, module LED, connectique, BCM, évents",ctrl:["Inspection étanchéité et évents","Lecture défauts calculateur éclairage","Calibration si éclairage matriciel"],grav:"Visibilité réduite, non-conformité contrôle",temps:"1 h"},
carrosserie:{cond:"Pluie, lavage haute pression, stationnement prolongé",mes:["Évacuations et évents dégagés","Absence de corrosion perforante","Connecteurs de zone humide secs"],ref:"Joints, évents, passe-câbles, bas de caisse, soudures",ctrl:["Test d'arrosage ciblé avec dépose des garnitures","Contrôle des évacuations de toit ouvrant","Traitement corrosion et sécurisation des masses"],grav:"Corrosion structurelle, défauts électriques",temps:"2 h"}
};
function detailFor(f,e){
  var d=f.detail||{},dom=(f.dom||[])[0]||"moteur",t=DET[dom]||DET.moteur;
  var s=e?spec(e):null;
  var out={
    cond:d.cond||t.cond,
    mes:(d.mes&&d.mes.length?d.mes:t.mes).slice(),
    ref:d.ref||t.ref,
    ctrl:(d.ctrl&&d.ctrl.length?d.ctrl:t.ctrl).slice(),
    grav:d.grav||t.grav,
    temps:d.temps||t.temps,
    vin:d.vin||(f.kind==="rappel"||f.kind==="campagne"?"Éligibilité à confirmer au VIN sur Rappel Conso / Safety Gate / NHTSA avant intervention":"Bulletin applicable selon plage de production et code moteur"),
    mesure:(d.mesure||[])
  };
  if(s){
    if(s.ev)out.mesure=["Isolement HV ≥ 500 Ω/V","Delta cellules ≤ 30 mV","Température pack ± 3 °C"];
    else if(e.fuel==="D")out.mesure=["Pression rail écart ≤ 50 bar","ΔP FAP cohérent charge suie","Qualité AdBlue 32,5 % ± 0,7"];
    else out.mesure=["Écart compression ≤ 15 %","Pression huile ≥ 1,5 bar ralenti chaud","Compteurs ratés < 20 / 1000 tr"];
    out.organe=e.brandName+" "+e.modelName+" · "+famL(e)+" "+e.hp+" ch · code "+e.code;
  }
  return out;
}
function quality(f){
  var q=0,d=f.detail||{};
  if(f.titre&&f.titre.length>25)q+=12;
  if(f.sym&&f.sym.length>60)q+=14;else if(f.sym)q+=7;
  if(f.pro&&f.pro.length>=5)q+=16;else if(f.pro&&f.pro.length>=3)q+=9;
  if(f.org&&f.org.length>12)q+=10;
  if(f.dtc&&f.dtc.length)q+=12;
  if(d.cond)q+=8;
  if(d.mes&&d.mes.length>=2)q+=10;
  if(d.ctrl&&d.ctrl.length>=2)q+=10;
  if(d.ref)q+=6;
  if(d.grav&&d.temps)q+=6;
  if(f.src&&f.src.length>10)q+=6;
  return clamp(q,0,100);
}
function virts(e){
  var s=spec(e),out=[];
  RFT.forEach(function(t){
    if(!cond(t[4],e,s))return;
    var f={id:"RF-"+e.model+"-"+e.gk.replace("|","_")+"-"+e.hp+"-"+t[0],scope:"power",hpv:e.hp,
      brands:[e.brand],target:e.famKey,kind:t[2],sev:t[3],y0:e.y0,y1:e.y1,
      titre:e.brandName+" "+e.modelName+" "+e.hp+" ch — "+t[5],sym:t[6],
      pro:(DET[t[1]]||DET.moteur).ctrl.slice(),org:(DET[t[1]]||DET.moteur).ref,
      dtc:[],src:"Renfort mégabase · "+FUEL[e.fuel]+" "+e.hp+" ch",dom:[t[1]],virt:1};
    f.pro=["Relever les défauts et le contexte gelé sur "+e.code].concat(f.pro);
    f.pro.push("Confirmer au VIN puis documenter l'intervention");
    f.detail=detailFor(f,e);
    f.q=quality(f);
    out.push(f);
  });
  return out;
}

/* ── catalogues de découverte / résolution ── */
var MISS={
geely:["Geely","CN","EX5|EX5|25|27|E|Électrique:218@60.2:SEA:EV\nStarray|Starray EM-i|25|27|E|1.5 PHEV:218,262:JLH:P\nCoolray|Coolray|24|27|U|1.5 Turbo:177:JLH"],
changan:["Changan","CN","CS75|CS75 Plus|24|27|E|1.5 Turbo:178,188:JLH\nUniK|Uni-K|24|27|W|1.5 PHEV:340:JLH:P\nDeepalS07|Deepal S07|25|27|J|Électrique:258@79.9:EV-DEE:EV"],
aion:["GAC Aion","CN","Y|Aion Y|24|27|E|Électrique:204@63.2,204@76.8:EV-AION:EV\nV|Aion V|24|27|W|Électrique:204@75.3,248@90:EV-AION:EV"],
denza:["Denza","CN","D9|D9|25|27|V|Électrique:313@103:BYD:EV;1.5 DM-i:408@40:BYD-DMI:P\nZ9GT|Z9 GT|25|27|N|Électrique:965@100:BYD:EV"],
liauto:["Li Auto","CN","L7|L7|24|27|W|1.5 EREV:449@42.8:RE-ROT:P\nL9|L9|24|27|W|1.5 EREV:449@52.3:RE-ROT:P"],
maxus:["Maxus","CN","Euniq5|Euniq 5|21|27|M|Électrique:177@52.5,177@70:EV-MX5:EV\nT90|T90 EV|22|27|P|Électrique:204@88.5:EV-MXT9:EV"],
dongfeng:["DFSK / Dongfeng","CN","S580|580 Glory|23|27|S|1.5 Turbo:145:JLH\nSeres5|Seres 5|24|27|E|Électrique:299@80:EV-SER5:EV"],
infiniti:["Infiniti","JP","Q30|Q30|17|20|K|1.6 Turbo:122,156:M270;2.0 Turbo:211:M274;2.2 D:170:OM651:D\nQ50|Q50|17|22|B|2.0 Turbo:211:M274;3.0 V6:405:VR38"],
alpina:["Alpina","DE","B3|B3|20|27|B|3.0 Biturbo:462,495:S58\nXD3|XD3|18|27|W|3.0 Diesel:388,408:B57:D"],
ineos:["Ineos","GB","Grenadier|Grenadier|23|27|W|3.0 Diesel:249,286:B57:D;3.0 Essence:360,405:B58"],
acura:["Acura","JP","MDX|MDX|17|24|W|3.5 V6:294:2GR\nZDX|ZDX|24|27|J|Électrique:358@102,500@102:EV-ULT:EV"],
rivian:["Rivian","US","R1T|R1T|24|27|P|Électrique:542@135,1025@180:EV-RIV:EV\nR1S|R1S|24|27|W|Électrique:542@135:EV-RIV:EV"],
wuling:["Wuling","CN","MiniEV|Hongguang Mini EV|22|27|Y|Électrique:27@9.3,41@13.9:EV-WUL:EV\nBingo|Bingo|24|27|C|Électrique:68@31.9:EV-WUL:EV"],
exeed:["Exeed","CN","TXL|TXL|24|27|W|1.6 T-GDi:186:SQR;2.0 T-GDi:261:SQR\nRX|RX|25|27|W|1.5 PHEV:347,530:SQR:P"],
jetour:["Jetour","CN","Dashing|Dashing|24|27|E|1.6 T-GDi:186:SQR\nT2|T2 Traveller|25|27|W|2.0 T-GDi:254:SQR"],
voyah:["Voyah","CN","Free|Free|24|27|W|1.5 EREV:510@43:RE-ROT:P;Électrique:510@106:EV-VOY:EV"],
avatr:["Avatr","CN","A11|11|25|27|N|Électrique:578@116:EV-AVT:EV"],
aito:["Aito / Seres","CN","M5|M5|24|27|W|1.5 EREV:496@40:RE-ROT:P\nM7|M7|25|27|W|1.5 EREV:496@42:RE-ROT:P"],
yangwang:["Yangwang","CN","U8|U8|25|27|W|2.0 EREV:1197@49:RE-ROT:P"],
onvo:["Onvo","CN","L60|L60|25|27|J|Électrique:326@60,326@85:EV-NIO:EV"],
galaxy:["Geely Galaxy","CN","E5|E5|25|27|E|Électrique:218@60.2:SEA:EV"],
forthing:["Forthing","CN","T5Evo|T5 Evo|24|27|E|1.5 T-GDi:177:4A15T"],
mahindra:["Mahindra","IN","XUV700|XUV700|23|27|W|2.0 Turbo:203:mStallion;2.2 Diesel:185:mHawk:D\nBE6|BE6|25|27|J|Électrique:231@59,286@79:EV-INGLO:EV"],
tata:["Tata","IN","NexonEV|Nexon EV|24|27|U|Électrique:143@40.5,143@45:EV-TATA:EV"],
ldv:["LDV","GB","D90|eDeliver 9|21|27|G|Électrique:204@88.5:EV-MXD9:EV"],
roewe:["Roewe","CN","i5|i5|23|27|B|Électrique:184@61.1:EV-RW:EV\nRX5|RX5|23|27|E|1.5 Turbo:181:15E4E"],
icar:["iCar","CN","I03|03|24|27|U|Électrique:184@65.7:EV-ICAR:EV"],
luxeed:["Luxeed","CN","S7|S7|24|27|Z|Électrique:496@100:EV-LX:EV"],
fangchengbao:["Fangchengbao","CN","Bao5|Bao 5|24|27|W|1.5 DMO PHEV:505:BYD-DMI:P"],
im:["IM Motors","CN","L6|L6|24|27|Z|Électrique:475@100:EV-IM:EV\nLS6|LS6|24|27|W|Électrique:578@100:EV-IM:EV"],
neta:["Neta","CN","V|V|23|26|U|Électrique:95@40.7:EV-NETA:EV"],
uaz:["UAZ","RU","Patriot|Patriot|17|27|W|2.7:135:ZMZ409"],
foton:["Foton","CN","Tunland|Tunland|22|27|P|2.0 Turbo Diesel:163:4F20:D"],
jmc:["JMC","CN","Vigus|Vigus|22|27|P|2.0 Turbo Diesel:141,177:JX4D20:D"]
};
var MISSMODELS={
peugeot:"108|108|14|21|Y|1.0 VTi:68,72:1KR;1.2 PureTech:82:EB2\niOn|iOn|10|21|Y|Électrique:67@16:EV-ION:EV\n607|607|06|10|Z|2.2 HDi:170:DW12:D;3.0 V6:211:ES9",
renault:"Twizy|Twizy|12|24|Q|Électrique:17@6.1:EV-TWZ:EV\nWind|Wind|10|13|R|1.2 Turbo:100:D4F;1.6:133:K4M\nLatitude|Latitude|10|15|B|2.0 dCi:150,175:M9R:D",
citroen:"C-Zero|C-Zero|10|21|Y|Électrique:67@16:EV-ION:EV\nC8|C8|06|14|V|2.0 HDi:136,163:DW10:D\nNemo|Nemo|08|18|L|1.3 HDi:75:DV4:D;1.4:73:TU3",
volkswagen:"Fox|Fox|06|11|Y|1.2:55,60:CHY;1.4:75:CHY\nEos|Eos|06|15|R|1.4 TSI:122,160:CZC;2.0 TSI:200,210:CZP",
mercedes:"SLK|SLK / SLC|06|20|R|1.8:156,184:M271;2.0:211,245:M274\nCLS|CLS|06|23|Z|2.2 d:170,204:OM651:D;3.0 d:231,286:OM656:D\nGLK|GLK|08|15|E|2.2 CDI:170:OM651:D;3.0 CDI:231:OM646:D",
toyota:"iQ|iQ|09|15|Y|1.0:68,72:1KR;1.33:99:1NR\nUrbanCruiser|Urban Cruiser|10|14|U|1.33:101:1NR;1.4 D-4D:90:1ND:D",
hyundai:"Veloster|Veloster|11|18|X|1.6 GDi:132,140:G4FD;1.6 T-GDi:186,204:G4FJ\nix20|ix20|10|19|U|1.4:100:G4FA;1.6 CRDi:115,128:D4FB:D",
volvo:"C30|C30|06|13|C|1.6:100:B4164;2.0:145:B4204;2.0 D:136:D4204:D\nXC70|XC70|07|16|T|2.4 D5:185,205,215:D5244:D",
fiat:"Fiorino|Fiorino|08|27|L|1.3 MJT:75,95:552:D;1.4:73:350A1",
mg:"MG6|MG6|11|27|K|1.8 Turbo:160:18K4G;Électrique:177@51:EV-MG6:EV"
};
var EXPECTED=["aixam","alfa","alpine","aston","audi","bentley","bmw","cadillac","chery","chevrolet","chrysler","citroen","cupra","dacia","daihatsu","dodge","ds","ferrari","fiat","ford","gmc","honda","hyundai","ineos","isuzu","iveco","jaguar","jeep","kia","kgm","lamborghini","lancia","landrover","lexus","lincoln","lotus","man","maserati","mazda","mclaren","mercedes","mg","mini","mitsubishi","nissan","opel","peugeot","porsche","ram","renault","rolls","seat","skoda","smart","subaru","suzuki","tesla","toyota","vauxhall","volkswagen","volvo","polestar","byd","xpeng","nio","zeekr","leapmotor","omoda","jaecoo","ora","lynk","gwm","vinfast","hongqi","fisker","lucid","aiways","lada","proton","perodua","buick","acura","infiniti","alpina","geely","changan","aion","denza","liauto","maxus","dongfeng","rivian","wuling","exeed","jetour","voyah","avatr","aito","yangwang","onvo","galaxy","forthing","mahindra","tata","ldv","roewe","icar","luxeed","fangchengbao","im","neta","uaz","foton","jmc","saab","hummer","ssangyong","daewoo"];
var LADDER={EB2:[75,82,100,110,130,155],EB2LTEDH:[100,136,145,156],DV5:[100,110,120,130],
DV6:[75,90,100,110,112,120],DW10:[120,130,145,150,160,163,177,180],
EP6:[150,156,163,175,180,200,208,225,250,270],DKL:[95,110,115],DPC:[130,150],DUV:[130,150],
DSU:[115,150,200],DTU:[150,193],CZP:[190,220,230,245,265,280,300,310],
B38:[102,136,140,156],B48:[156,178,184,192,204,245,252,258,306],B58:[340,374,381,387],
B47:[116,143,150,177,190,211],B57:[265,286,298,300,340],M282:[136,163],M254:[170,190,204,258],
OM654:[150,163,190,194,197,200,220,265],M15A:[116,125,130],M20A:[170,184,196,197,199],
A25A:[218,222,236,240,244,306,309,320,342],G3L:[90,100,110,120],G4FT:[150,180,198],
G4LE:[141,183,215,230],D4FE:[115,136],B3CA:[100,125,140,200],B7JA:[125,155],
BKF:[105,130,170,185],K9K:[75,85,90,95,106,110,115],H5H:[115,130,140,150,155,160],
H4M:[140,145,155],GME:[200,268,280],SQR:[147,156,185,186],K4M:[105,110,115],TU5:[90,110,120]};
var REVK={EB2:["Courroie distribution humide",180000,100000,120,72],EB2LTEDH:["Courroie accessoires + galets",0,90000,0,72],
DV5:["Chaîne AAC 7 vers 8 mm",0,120000,0,96],DV6:["Kit distribution + pompe eau",180000,150000,120,96],
DW10:["Kit distribution + pompe eau",200000,160000,120,96],EP6:["Contrôle chaîne + tendeur",0,120000,0,96],
DKL:["Contrôle chaîne + tendeur",0,150000,0,120],DPC:["Courroie distribution + galets",210000,180000,120,96],
DSU:["Kit distribution + pompe eau",210000,180000,120,96],DTU:["Kit distribution + pompe eau",210000,180000,120,96],
CZP:["Contrôle chaîne + tendeur",0,120000,0,96],B47:["Contrôle chaîne côté boîte",0,150000,0,120],
N47:["Contrôle chaîne côté boîte",0,150000,0,120],B48:["Bougies allumage",60000,40000,0,48],
B58:["Bougies allumage",60000,40000,0,48],M282:["Vidange huile + filtre",30000,20000,24,12],
M254:["Contrôle 48 V + DC-DC",0,60000,0,48],OM654:["Filtre / injecteur AdBlue",120000,80000,0,60],
OM651:["Contrôle chaîne + patins",0,180000,0,120],M271:["Contrôle chaîne + tendeur",0,140000,0,112],
G4FJ:["Vidange huile anti-LSPI",15000,7500,12,6],G4FT:["Vidange huile + filtre",15000,10000,12,12],
D4FE:["Nettoyage / contrôle FAP",120000,90000,0,72],B3CA:["Courroie distribution humide",240000,150000,120,72],
B7JA:["Courroie distribution humide",240000,150000,120,72],BKF:["Chaîne distribution",240000,160000,120,96],
YLC:["Chaîne distribution",240000,160000,120,96],K9K:["Kit distribution + pompe eau",160000,120000,72,60],
H5F:["Vidange huile + filtre",30000,15000,24,12],H5H:["Vidange huile + filtre",30000,20000,24,12],
M9T:["Contrôle chaîne + injecteurs",0,150000,0,96],PT204:["Contrôle chaîne distribution",0,150000,0,96],
"204DT":["Contrôle chaîne distribution",0,150000,0,96],"552":["Courroie distribution + pompe eau",150000,120000,120,84],
B4204:["Kit distribution + pompe eau",240000,160000,120,96],L15:["Vidange huile anti-dilution",20000,10000,12,6],
K14:["Contrôle courroie + bougies",120000,90000,120,72],EA888:["Contrôle chaîne + tendeur",0,120000,0,96]};

/* ── stockage : IndexedDB haute capacité + repli compressé ── */
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
function ascii(s){return s.replace(/[\u0080-\uffff]/g,function(c){return "\\u"+("000"+c.charCodeAt(0).toString(16)).slice(-4)})}
function lzwC(s){
  var d={},out=[],ph="",code=256,i;
  for(i=0;i<256;i++)d[String.fromCharCode(i)]=i;
  for(i=0;i<s.length;i++){
    var c=s.charAt(i),cc=ph+c;
    if(Object.prototype.hasOwnProperty.call(d,cc)){ph=cc}
    else{out.push(d[ph]);if(code<65000)d[cc]=code++;ph=c}
  }
  if(ph!=="")out.push(d[ph]);
  return out.map(function(n){return String.fromCharCode(n)}).join("");
}
function lzwD(s){
  if(!s)return"";
  var d={},code=256,i;
  for(i=0;i<256;i++)d[i]=String.fromCharCode(i);
  var w=s.charAt(0),out=w;
  for(i=1;i<s.length;i++){
    var k=s.charCodeAt(i);
    var e=Object.prototype.hasOwnProperty.call(d,k)?d[k]:(k===code?w+w.charAt(0):null);
    if(e===null)break;
    out+=e;
    if(code<65000)d[code++]=w+e.charAt(0);
    w=e;
  }
  return out;
}
var Store=(function(){
  var DB=null,ok=false,NAME="kf26",VER=1;
  function open(){
    return new Promise(function(res){
      if(!window.indexedDB){res(false);return}
      var r;
      try{r=indexedDB.open(NAME,VER)}catch(e){res(false);return}
      r.onupgradeneeded=function(){
        var d=r.result;
        if(!d.objectStoreNames.contains("kv"))d.createObjectStore("kv");
      };
      r.onsuccess=function(){DB=r.result;ok=true;
        DB.onversionchange=function(){try{DB.close()}catch(e){}ok=false};
        res(true)};
      r.onerror=function(){res(false)};
      r.onblocked=function(){res(false)};
      setTimeout(function(){if(!ok)res(false)},4000);
    });
  }
  function st(mode){return DB.transaction("kv",mode).objectStore("kv")}
  function get(k){
    return new Promise(function(res){
      if(!ok){res(null);return}
      try{
        var q=st("readonly").get(k);
        q.onsuccess=function(){res(q.result===undefined?null:q.result)};
        q.onerror=function(){res(null)};
      }catch(e){res(null)}
    });
  }
  function set(k,v){
    return new Promise(function(res){
      if(!ok){res(false);return}
      try{
        var t=DB.transaction("kv","readwrite");
        t.objectStore("kv").put(v,k);
        t.oncomplete=function(){res(true)};
        t.onerror=function(){res(false)};
        t.onabort=function(){res(false)};
      }catch(e){res(false)}
    });
  }
  function del(k){
    return new Promise(function(res){
      if(!ok){res(true);return}
      try{
        var t=DB.transaction("kv","readwrite");
        t.objectStore("kv").delete(k);
        t.oncomplete=function(){res(true)};
        t.onerror=function(){res(true)};
      }catch(e){res(true)}
    });
  }
  function estimate(){
    if(navigator.storage&&navigator.storage.estimate){
      return navigator.storage.estimate().catch(function(){return{usage:0,quota:0}});
    }
    return Promise.resolve({usage:0,quota:0});
  }
  function persist(){
    if(navigator.storage&&navigator.storage.persist){
      return navigator.storage.persist().catch(function(){return false});
    }
    return Promise.resolve(false);
  }
  function persisted(){
    if(navigator.storage&&navigator.storage.persisted){
      return navigator.storage.persisted().catch(function(){return false});
    }
    return Promise.resolve(false);
  }
  return{open:open,get:get,set:set,del:del,estimate:estimate,persist:persist,persisted:persisted,
    idb:function(){return ok}};
})();

/* ── état ── */
var LS={aux:"kf.aux.v28",acc:"kf.acc.v28",nf:"kf.nf.v28",pw:"kf.pw.v28",pack:"kf.pack.v28",ping:"kf.ping.v28"};
var REVS0=D.REVS.map(function(r){
  return{id:r[0],brands:r[1]==="ALL"?Object.keys(D.RAW):r[1].split(","),match:r[2],organ:r[3],
    oldKm:r[4],newKm:r[5],oldMo:r[6],newMo:r[7],src:r[8],note:r[9],y0:2006,y1:2027};
});
var FAULTS0=D.FAULTS.map(function(x){
  return{id:x[0],scope:x[1],brands:x[2]==="ALL"?Object.keys(D.RAW):x[2].split(","),target:x[3],
    kind:x[4],sev:x[5],y0:x[6],y1:x[7],titre:x[8],sym:x[9],pro:x[10].split("|"),org:x[11],
    dtc:x[12]?x[12].split(","):[],src:x[13],dom:x[14].split(",")};
});
var CAT=[],FAULTS=[],REVC=[],NOTES={},VIEWS=[],TIERS=[],NOTIF=[],AUDIT=null,UPD=[],GAPS=[],GAPLOG=[];
var UPDMETA={last:0,lastMaint:0,lastAmp:0,auto:true};
var BCAST=null,BCAPPLIED=0,ADDED={cat:[],faults:[],revs:[]};
var ROLE=null,TIER=null,admTimer=null,CO={},openC=null,undoSnap=null,busy=false,waitName="";
var SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};
var FIL={q:"",sev:[],kind:"",sort:"sev",bs:true,rules:true,done:false,dom:[]};
var USE={km:15000,sev:"normal",clim:"tempere"};
var CUI={q:"",sort:"brand",dir:1,page:0,size:40,sel:[]};
var FSEL=[],revQ="",tsbQ="",fLimit=200,gapFil="",dirty={};
var EIX={all:[],byBrand:{},byFam:{},byModel:{}},FIX={brand:{},engine:{},model:{},power:{},all:[]};
var CAP={usage:0,quota:0,persist:false,size:0};
function canW(){return ROLE==="admin"}
function tierPw(){try{return localStorage.getItem(LS.pw)||"Expert83"}catch(e){return"Expert83"}}
function B(id){for(var i=0;i<CAT.length;i++){if(CAT[i].id===id)return CAT[i]}return null}
function M(b,m){var x=B(b);if(!x)return null;for(var i=0;i<x.models.length;i++){if(x.models[i].id===m)return x.models[i]}return null}
function ov(a,b,c,d){return a<=d&&c<=b}
function allRevs(){return REVS0.concat(REVC)}
function mark(k){dirty[k]=1}

/* ── sérialisation compacte ── */
function engDSL(m){
  return m.engines.map(function(e){
    var s=e.fam+":"+e.hp+(e.fuel==="EV"&&e.disp?"@"+e.disp:"")+":"+e.code+":"+e.fuel;
    s+=":"+String(e.y0).slice(2)+"-"+String(e.y1).slice(2);
    if(e.tech)s+=":"+e.tech;
    return s;
  }).join(";");
}
function packCat(){
  return CAT.map(function(b){
    return[b.id,b.name,b.country,b.models.map(function(m){
      return m.id+"|"+m.name+"|"+String(m.y0).slice(2)+"|"+String(m.y1).slice(2)+"|"+m.seg+"|"+engDSL(m);
    }).join("\n")];
  });
}
function unpackCat(arr){
  var out=[];
  (arr||[]).forEach(function(r){
    var b={id:r[0],name:r[1],country:r[2]||"—",models:[]};
    String(r[3]||"").split("\n").forEach(function(l){
      l=l.trim();if(!l)return;
      var mo=parseLine(b,l);
      if(mo&&mo.engines.length)b.models.push(mo);
    });
    if(b.models.length)out.push(b);
  });
  return out;
}
function packFaults(){
  return FAULTS.map(function(f){
    var d=f.detail||{};
    return[f.id,f.scope,f.brands,f.target,f.kind,f.sev,f.y0,f.y1,f.titre,f.sym,f.pro,f.org,f.dtc,f.src,f.dom,f.hpv||0,
      [d.cond||"",d.mes||[],d.ref||"",d.ctrl||[],d.grav||"",d.temps||"",d.vin||"",d.mesure||[]]];
  });
}
function unpackFaults(arr){
  return(arr||[]).map(function(r){
    var d=r[16]||[];
    var f={id:r[0],scope:r[1],brands:r[2]||[],target:r[3],kind:r[4],sev:r[5],y0:r[6],y1:r[7],
      titre:r[8],sym:r[9],pro:r[10]||[],org:r[11],dtc:r[12]||[],src:r[13],dom:r[14]||[],hpv:r[15]||0};
    if(d[0]||（d[1]||[]).length){}
    f.detail={cond:d[0]||"",mes:d[1]||[],ref:d[2]||"",ctrl:d[3]||[],grav:d[4]||"",temps:d[5]||"",vin:d[6]||"",mesure:d[7]||[]};
    f.q=quality(f);
    return f;
  });
}
function packRevs(){
  return REVC.map(function(r){
    return[r.id,r.brands,r.match,r.organ,r.oldKm,r.newKm,r.oldMo,r.newMo,r.src,r.note,r.y0,r.y1];
  });
}
function unpackRevs(arr){
  return(arr||[]).map(function(r){
    return{id:r[0],brands:r[1]||[],match:r[2],organ:r[3],oldKm:r[4],newKm:r[5],oldMo:r[6],newMo:r[7],
      src:r[8],note:r[9],y0:r[10]||2006,y1:r[11]||2027};
  });
}

/* ── persistance ── */
function saveDB(){
  if(Store.idb()){
    var jobs=[];
    if(dirty.cat){jobs.push(Store.set("cat",packCat()))}
    if(dirty.faults){jobs.push(Store.set("faults",packFaults()))}
    if(dirty.revs){jobs.push(Store.set("revs",packRevs()))}
    if(dirty.meta){jobs.push(Store.set("meta",{upd:UPD,meta:UPDMETA,gaplog:GAPLOG}))}
    if(dirty.bc){jobs.push(Store.set("bc",BCAST));jobs.push(Store.set("bca",BCAPPLIED))}
    dirty={};
    if(!jobs.length)return Promise.resolve(true);
    return Promise.all(jobs).then(function(r){
      var ok=r.every(function(x){return x!==false});
      if(!ok)toast("Écriture IndexedDB partielle — exportez la base","wa");
      refreshCap();
      return ok;
    });
  }
  return Promise.resolve(savePack());
}
function savePack(){
  var payload={c:packCat(),f:packFaults(),r:packRevs(),u:UPD,m:UPDMETA,g:GAPLOG,b:BCAST,ba:BCAPPLIED,v:28};
  var json=ascii(JSON.stringify(payload));
  var packed=lzwC(json);
  dirty={};
  try{
    localStorage.setItem(LS.pack,packed);
    CAP.size=packed.length*2;
    return true;
  }catch(e){
    try{
      localStorage.removeItem(LS.pack);
      localStorage.setItem(LS.pack,packed);
      return true;
    }catch(e2){
      toast("Stockage saturé — passez sur un navigateur avec IndexedDB ou exportez","ba");
      return false;
    }
  }
}
function persist(){return saveDB()}
function loadAll(){
  return Store.open().then(function(){
    if(Store.idb()){
      return Promise.all([Store.get("cat"),Store.get("faults"),Store.get("revs"),Store.get("meta"),Store.get("bc"),Store.get("bca")])
        .then(function(r){
          if(r[0]&&r[0].length){
            CAT=unpackCat(r[0]);FAULTS=unpackFaults(r[1]);REVC=unpackRevs(r[2]);
            var m=r[3]||{};
            UPD=m.upd||[];GAPLOG=m.gaplog||[];
            UPDMETA=Object.assign({last:0,lastMaint:0,lastAmp:0,auto:true},m.meta||{});
            BCAST=r[4]||null;BCAPPLIED=r[5]||0;
            return true;
          }
          return migrate();
        });
    }
    var packed=null;
    try{packed=localStorage.getItem(LS.pack)}catch(e){}
    if(packed){
      try{
        var p=JSON.parse(lzwD(packed));
        CAT=unpackCat(p.c);FAULTS=unpackFaults(p.f);REVC=unpackRevs(p.r);
        UPD=p.u||[];GAPLOG=p.g||[];
        UPDMETA=Object.assign({last:0,lastMaint:0,lastAmp:0,auto:true},p.m||{});
        BCAST=p.b||null;BCAPPLIED=p.ba||0;
        CAP.size=packed.length*2;
        return true;
      }catch(e){K.err("repli stockage illisible")}
    }
    return migrate();
  });
}
function migrate(){
  var old=null,keys=["kf.db.v26","kf.db.v25","kf.db.v23","kf.db.v16"];
  for(var i=0;i<keys.length;i++){
    var v=lsGet(keys[i],null);
    if(v&&v.cat&&v.cat.length){old=v;lsDel(keys[i]);break}
  }
  if(old){
    CAT=old.cat;FAULTS=old.faults||[];REVC=old.revs||[];UPD=old.upd||[];GAPLOG=old.gaplog||[];
    UPDMETA=Object.assign({last:0,lastMaint:0,lastAmp:0,auto:true},old.meta||old.enr||{});
    BCAST=old.diff||null;
    mark("cat");mark("faults");mark("revs");mark("meta");mark("bc");
    return saveDB().then(function(){
      toast("Base migrée vers le stockage haute capacité","ok");
      return true;
    });
  }
  return false;
}
function refreshCap(){
  Store.estimate().then(function(e){
    CAP.usage=e.usage||0;CAP.quota=e.quota||0;
    Store.persisted().then(function(p){CAP.persist=!!p;renderStore()});
  });
}
function saveAux(){lsSet(LS.aux,{notes:NOTES,views:VIEWS})}
function loadAux(){var d=lsGet(LS.aux,{});NOTES=d.notes||{};VIEWS=d.views||[]}
function saveAcc(){lsSet(LS.acc,TIERS);ping()}
function loadAcc(){TIERS=lsGet(LS.acc,[])||[]}
function saveNf(){lsSet(LS.nf,NOTIF.slice(0,80));ping()}
function loadNf(){NOTIF=lsGet(LS.nf,[])||[]}
function ping(){try{localStorage.setItem(LS.ping,String(Date.now()))}catch(e){}}

/* ── construction catalogue ── */
function mkEng(b,m,fam,hps,code,fu,y0,y1,tech){
  var out=[];
  String(hps).split(",").filter(Boolean).forEach(function(h,i){
    var q=h.split("@"),hp=parseInt(q[0],10)||0,kwh=q[1];
    var t=(tech||"")+(kwh?((tech?" · ":"")+kwh+" kWh"):"");
    var o={key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+i,fam:fam,famKey:slug(fam),hp:hp,
      code:code||"—",fuel:FUEL[fu]?fu:"E",y0:y0,y1:y1,tech:t,brand:b.id,brandName:b.name,
      model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1};
    var sp=spec(o);
    o.gk=o.famKey+(sp.ev?"|"+(sp.kwh||""):"");
    o.disp=sp.ev?sp.kwh:sp.disp;
    out.push(o);
  });
  return out;
}
function parseLine(b,line){
  var p=line.split("|");
  if(p.length<6)return null;
  var y0=Y(p[2]),y1=Y(p[3]);
  if(y1<y0)y1=y0;
  var mo={id:p[0],name:p[1],y0:y0,y1:y1,seg:SEG[p[4]]||p[4]||"Véhicule",brand:b.id,brandName:b.name,engines:[]};
  var src=String(p[5]).replace(/@([a-zA-Z0-9])/g,function(mm,k){return P[k]||mm});
  src.split(";").filter(Boolean).forEach(function(t){
    var e=t.split(":");
    if(!e[0])return;
    var yr=String(e[4]||"").split("-");
    var a=yr[0]?Y(yr[0]):y0,z=yr[1]?Y(yr[1]):y1;
    mo.engines=mo.engines.concat(mkEng(b,mo,e[0],e[1]||"0",e[2],e[3],Math.max(a,y0),Math.min(z,y1),e[5]||""));
  });
  return mo;
}
function parseDSL(txt,b){
  return String(txt).split("\n").map(function(l){return l.trim()}).filter(Boolean)
    .map(function(l){return parseLine(b,l)}).filter(function(m){return m&&m.engines.length});
}
function resetSeed(){
  CAT=[];
  Object.keys(D.RAW).forEach(function(bid){
    var r=D.RAW[bid];
    var b={id:bid,name:r[0],country:r[1],models:[]};
    b.models=parseDSL(r[2],b);
    if(b.models.length)CAT.push(b);
  });
  FAULTS=FAULTS0.map(function(f){return Object.assign({},f)});
  REVC=[];UPD=[];GAPLOG=[];
  reindex();
  mark("cat");mark("faults");mark("revs");mark("meta");
  return saveDB();
}
var BC=null;try{BC=new BroadcastChannel("kf26")}catch(e){}
function toast(m,t,un){
  var box=$("toasts");if(!box)return;t=t||"in";
  var ic={ok:"i-check",ba:"i-warn",wa:"i-warn",in:"i-info",te:"i-user"}[t]||"i-info";
  var n=el("div","to "+t,'<svg class="i"><use href="#'+ic+'"/></svg><div style="flex:1;min-width:0">'+esc(m)+'</div>');
  if(un){var b=el("button","ud","Annuler");b.type="button";b.onclick=function(){un();n.remove()};n.appendChild(b)}
  box.appendChild(n);
  setTimeout(function(){n.remove()},un?8000:4200);
}
function notify(type,txt,meta){
  NOTIF.unshift({id:"N"+Date.now()+Math.random().toString(36).slice(2,5),type:type,txt:txt,
    meta:meta||"",ts:Date.now(),read:false});
  saveNf();renderBell();
}
function snapshot(){undoSnap=JSON.stringify({c:packCat(),f:packFaults(),r:packRevs()})}
function undo(){
  if(!undoSnap){toast("Rien à annuler","in");return}
  var d=JSON.parse(undoSnap);
  CAT=unpackCat(d.c);FAULTS=unpackFaults(d.f);REVC=unpackRevs(d.r);
  undoSnap=null;reindex();mark("cat");mark("faults");mark("revs");persist();
  audit();renderAudit();sync();renderDom();renderAll();
  toast("Opération annulée","ok");
}

/* ── index + recherche pondérée ── */
var SYN={courroie:["distribution","belt","humide","galet","tendeur"],chaine:["distribution","tendeur","calage"],
fap:["dpf","particules","suie","regeneration"],egr:["vanne","refroidisseur","encrassement"],
turbo:["suralimentation","gav","wastegate","sifflement"],boite:["transmission","dsg","dct","eat","cvt","embrayage"],
cle:["keyless","antidemarrage","transpondeur","carte"],batterie:["12v","hv","soh","cellules"],
frein:["disque","plaquette","epb","etrier","liquide"],abs:["esp","capteur","couronne"],
airbag:["srs","pretensionneur","takata","occupancy"],siege:["occupancy","chauffage","rail","memoire"],
ecran:["tablette","tactile","multimedia","combiné","dalle"],phare:["eclairage","led","matrix","buee"],
porte:["serrure","hayon","ouvrant","poignee","joint"],clim:["climatisation","compresseur","fluide","chaleur"],
refroidissement:["ldr","thermostat","pompe","surchauffe","ventilateur"],charge:["obc","ccs","type2","borne","iccu"],
autonomie:["consommation","soh","kwh","reel"],injecteur:["rail","pompe","hp","debit","common"],
bougie:["allumage","bobine","rate","prechauffage"],adblue:["scr","nox","uree","cristallisation"],
rappel:["campagne","securite","vin","conso"],tsb:["bulletin","technique","note","oem"],
claquement:["bruit","froid","tendeur","chaine"],vibration:["nvh","acoup","support","cardan","equilibrage"],
pneu:["usure","geometrie","parallelisme","pression"],fuite:["etancheite","infiltration","eau","huile","ldr"],
corrosion:["rouille","perforation","bas","caisse"],ota:["mise","jour","logiciel","telematique","esim"]};
function hay(f){
  if(f._h)return f._h;
  var d=f.detail||{};
  f._h={
    t:norm(f.titre),s:norm(f.sym),o:norm(f.org),c:norm((f.dtc||[]).join(" ")),
    p:norm((f.pro||[]).join(" ")),
    d:norm([d.cond,d.ref,d.grav,(d.mes||[]).join(" "),(d.ctrl||[]).join(" "),(d.mesure||[]).join(" ")].join(" ")),
    b:norm((f.brands||[]).join(" ")+" "+(f.target||"")+" "+f.src+" "+(f.dom||[]).map(function(x){return DM[x]?DM[x].n:x}).join(" "))
  };
  return f._h;
}
function expandTok(t){
  var a=[t],sy=SYN[t];
  if(sy)sy.forEach(function(s){var n=norm(s);if(n&&a.indexOf(n)<0)a.push(n)});
  return a;
}
function relScore(f,ts){
  var h=hay(f),total=0;
  for(var i=0;i<ts.length;i++){
    var alts=expandTok(ts[i]),best=0;
    for(var j=0;j<alts.length;j++){
      var t=alts[j],w=j===0?1:.62;
      if(h.c.indexOf(t)>=0)best=Math.max(best,10*w);
      if(h.t.indexOf(t)>=0)best=Math.max(best,8*w);
      if(h.b.indexOf(t)>=0)best=Math.max(best,6*w);
      if(h.s.indexOf(t)>=0)best=Math.max(best,5*w);
      if(h.o.indexOf(t)>=0)best=Math.max(best,5*w);
      if(h.d.indexOf(t)>=0)best=Math.max(best,4*w);
      if(h.p.indexOf(t)>=0)best=Math.max(best,3*w);
    }
    if(best===0)return -1;
    total+=best;
  }
  total+=(f.q||0)/25;
  return total;
}
function reindex(){
  EIX={all:[],byBrand:{},byFam:{},byModel:{}};
  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines.forEach(function(e){
        EIX.all.push(e);
        if(!EIX.byBrand[b.id])EIX.byBrand[b.id]=[];
        EIX.byBrand[b.id].push(e);
        var kf=b.id+"|"+e.famKey;
        if(!EIX.byFam[kf])EIX.byFam[kf]=[];
        EIX.byFam[kf].push(e);
        var km=b.id+"|"+m.id;
        if(!EIX.byModel[km])EIX.byModel[km]=[];
        EIX.byModel[km].push(e);
      });
    });
  });
  FIX={brand:{},engine:{},model:{},power:{},all:[]};
  FAULTS.forEach(function(f){
    if(!f.detail||!f.detail.cond)f.detail=detailFor(f,null);
    if(!f.q)f.q=quality(f);
    f._h=null;
    FIX.all.push(f);
    if(f.scope==="rule")return;
    (f.brands||[]).forEach(function(b){
      if(f.scope==="brand"){
        if(!FIX.brand[b])FIX.brand[b]=[];
        FIX.brand[b].push(f);
      }else if(f.scope==="engine"){
        var k=b+"|"+slug(f.target);
        if(!FIX.engine[k])FIX.engine[k]=[];
        FIX.engine[k].push(f);
      }else if(f.scope==="power"){
        var kp=b+"|"+slug(f.target)+"|"+f.hpv;
        if(!FIX.power[kp])FIX.power[kp]=[];
        FIX.power[kp].push(f);
      }else if(f.scope==="model"){
        csv(f.target).forEach(function(m){
          var k=b+"|"+m;
          if(!FIX.model[k])FIX.model[k]=[];
          FIX.model[k].push(f);
        });
      }
    });
  });
}

/* ── combobox ── */
function Combo(host,ph,cb){
  this.h=host;this.ph=ph;this.cb=cb;this.items=[];this.value="";this.dis=true;this.sig="";
  host.innerHTML="";
  this.btn=el("button","cb");this.btn.type="button";this.btn.setAttribute("aria-expanded","false");
  this.clr=el("span","ccl",'<svg class="i"><use href="#i-x"/></svg>');
  host.appendChild(this.btn);host.appendChild(this.clr);
  var s=this;
  this.btn.onclick=function(){s.toggle()};
  this.clr.onclick=function(e){e.stopPropagation();s.pick("")};
  this.btn.onkeydown=function(e){if(e.key==="ArrowDown"||e.key==="Enter"){e.preventDefault();s.open()}};
  this.render();
}
Combo.prototype.set=function(it,v,dis){
  var sig=JSON.stringify(it.map(function(i){return[i.v,i.t,i.m]}))+"|"+v+"|"+!!dis;
  if(sig===this.sig)return;
  this.sig=sig;this.items=it;this.value=v||"";this.dis=!!dis;this.render();
  if(openC===this)this.fill();
};
Combo.prototype.cur=function(){
  var v=this.value;
  return this.items.filter(function(i){return String(i.v)===String(v)})[0];
};
Combo.prototype.render=function(){
  var c=this.cur();
  this.h.dataset.f=this.value?"1":"0";
  this.btn.disabled=this.dis;
  var h=[];
  if(c){
    h.push('<span class="v">'+esc(c.t)+'</span>');
    if(c.m)h.push('<span class="m">'+esc(c.m)+'</span>');
  }else h.push('<span class="p">'+esc(this.ph)+'</span>');
  h.push('<svg class="i ar"><use href="#i-chev"/></svg>');
  this.btn.innerHTML=h.join("");
};
Combo.prototype.toggle=function(){if(openC===this)this.close();else this.open()};
Combo.prototype.open=function(){
  if(this.dis)return;
  if(openC&&openC!==this)openC.close();
  openC=this;
  this.h.dataset.open="1";this.btn.setAttribute("aria-expanded","true");
  var L=$("pop");L.innerHTML="";
  this.pop=el("div","pp");
  var sb=el("div","pps");
  this.inp=el("input");this.inp.type="search";this.inp.placeholder="Filtrer sans accent…";
  sb.appendChild(this.inp);
  this.list=el("div","ppl");this.foot=el("div","ppf");
  this.pop.appendChild(sb);this.pop.appendChild(this.list);this.pop.appendChild(this.foot);
  L.appendChild(this.pop);
  this.pop.style.pointerEvents="auto";
  this.place();this.fill();
  var s=this;
  this.inp.oninput=function(){s.fill()};
  this.inp.onkeydown=function(e){s.key(e)};
  if(this.items.length<=7)sb.style.display="none";
  setTimeout(function(){if(s.items.length>7&&s.inp)s.inp.focus()},30);
  this._o=function(e){if(s.pop&&!s.pop.contains(e.target)&&!s.h.contains(e.target))s.close()};
  setTimeout(function(){document.addEventListener("pointerdown",s._o)},0);
  this._r=function(){s.place()};
  window.addEventListener("scroll",this._r,true);
  window.addEventListener("resize",this._r);
};
Combo.prototype.place=function(){
  if(!this.pop)return;
  var r=this.btn.getBoundingClientRect();
  var w=Math.min(Math.max(r.width,230),window.innerWidth-16);
  var below=window.innerHeight-r.bottom-12,up=below<200&&r.top>below;
  this.pop.style.width=w+"px";
  this.pop.style.left=clamp(r.left,8,window.innerWidth-w-8)+"px";
  this.pop.style.maxHeight=Math.min(330,Math.max(150,up?r.top-12:below))+"px";
  if(up){this.pop.style.top="auto";this.pop.style.bottom=(window.innerHeight-r.top+6)+"px"}
  else{this.pop.style.bottom="auto";this.pop.style.top=(r.bottom+6)+"px"}
};
Combo.prototype.fill=function(){
  var q=this.inp.value||"",nq=norm(q),s=this;
  var a=this.items.filter(function(i){return !nq||norm(i.t+" "+(i.m||"")).indexOf(nq)>=0});
  this.view=a;
  this.idx=Math.max(0,a.map(function(i){return String(i.v)}).indexOf(String(this.value)));
  this.list.innerHTML=a.length?"":'<div class="ey" style="padding:18px"><p>Aucun résultat — essayez sans accent</p></div>';
  a.forEach(function(i,n){
    var d=el("div","op"+(n===s.idx?" cu":""));
    d.setAttribute("aria-selected",String(String(i.v)===String(s.value)));
    var h=['<div style="flex:1;min-width:0"><div class="t">'+esc(i.t)+'</div>'];
    if(i.m)h.push('<div class="s">'+esc(i.m)+'</div>');
    h.push('</div>');
    if(i.b)h.push('<span class="b">'+esc(i.b)+'</span>');
    d.innerHTML=h.join("");
    d.onmouseenter=function(){s.idx=n};
    d.onclick=function(){s.pick(i.v)};
    s.list.appendChild(d);
  });
  this.foot.innerHTML='<span>'+a.length+' / '+this.items.length+'</span><span>↑↓ · Entrée</span>';
  var c=this.list.children[this.idx];
  if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest"});
};
Combo.prototype.key=function(e){
  if(e.key==="Escape"){e.preventDefault();this.close();this.btn.focus()}
  else if(e.key==="ArrowDown"){e.preventDefault();this.idx=Math.min(this.view.length-1,this.idx+1);this.fill()}
  else if(e.key==="ArrowUp"){e.preventDefault();this.idx=Math.max(0,this.idx-1);this.fill()}
  else if(e.key==="Enter"){e.preventDefault();var i=this.view[this.idx];if(i)this.pick(i.v)}
};
Combo.prototype.pick=function(v){this.close();this.cb(String(v))};
Combo.prototype.close=function(){
  if(openC!==this)return;
  openC=null;this.h.dataset.open="0";
  this.btn.setAttribute("aria-expanded","false");
  document.removeEventListener("pointerdown",this._o);
  window.removeEventListener("scroll",this._r,true);
  window.removeEventListener("resize",this._r);
  $("pop").innerHTML="";this.pop=null;
};

/* ── cascade stricte ── */
function modelsOf(b,y,fu){
  var x=B(b);if(!x)return[];
  return x.models.filter(function(m){
    var okY=!y||m.engines.some(function(e){return e.y0<=+y&&e.y1>=+y});
    var okF=!fu||m.engines.some(function(e){return e.fuel===fu});
    return okY&&okF;
  }).sort(function(a,c){return norm(a.name).localeCompare(norm(c.name))});
}
function yearsOf(b,m,fu){
  var x=M(b,m);if(!x)return[];
  var s=[];
  x.engines.forEach(function(e){
    if(fu&&e.fuel!==fu)return;
    for(var y=Math.max(e.y0,2006);y<=Math.min(e.y1,2027);y++){if(s.indexOf(y)<0)s.push(y)}
  });
  return s.sort(function(a,c){return c-a});
}
function famsOf(b,m,y,fu){
  var x=M(b,m);if(!x)return[];
  var map={},order=[];
  x.engines.filter(function(e){
    return (!y||(e.y0<=+y&&e.y1>=+y))&&(!fu||e.fuel===fu);
  }).forEach(function(e){
    if(!map[e.gk]){map[e.gk]={k:e.gk,e:e,hp:[]};order.push(e.gk)}
    if(map[e.gk].hp.indexOf(e.hp)<0)map[e.gk].hp.push(e.hp);
  });
  return order.map(function(k){return map[k]});
}
function hpsOf(b,m,y,g,fu){
  var x=M(b,m);if(!x)return[];
  return x.engines.filter(function(e){
    return (!y||(e.y0<=+y&&e.y1>=+y))&&(!g||e.gk===g)&&(!fu||e.fuel===fu);
  }).sort(function(a,c){return a.hp-c.hp});
}
function resolved(){
  if(!SEL.brand)return[];
  return (EIX.byBrand[SEL.brand]||[]).filter(function(e){
    return (!SEL.model||e.model===SEL.model)&&
      (!SEL.year||(e.y0<=+SEL.year&&e.y1>=+SEL.year))&&
      (!SEL.fam||e.gk===SEL.fam)&&
      (!SEL.hp||e.hp===+SEL.hp)&&
      (!SEL.fuel||e.fuel===SEL.fuel);
  });
}
function ready(){return !!(SEL.brand&&SEL.model&&SEL.fam&&SEL.hp)}
function strictOK(){
  if(!ready())return false;
  var e=resolved()[0];
  if(!e)return false;
  if(SEL.fuel&&e.fuel!==SEL.fuel)return false;
  if(SEL.fam&&e.gk!==SEL.fam)return false;
  if(SEL.hp&&e.hp!==+SEL.hp)return false;
  return true;
}
function sync(){
  if(!CO.brand)return;
  CO.brand.set(CAT.slice().sort(function(a,b){return norm(a.name).localeCompare(norm(b.name))}).map(function(b){
    var n=b.models.reduce(function(a,m){return a+m.engines.length},0);
    return{v:b.id,t:b.name,m:b.models.length+" modèles · "+n+" mot.",b:b.country};
  }),SEL.brand,false);
  var ms=SEL.brand?modelsOf(SEL.brand,SEL.year,SEL.fuel).map(function(m){
    return{v:m.id,t:m.name,m:"Fabr. "+m.y0+"–"+m.y1+" · "+m.seg};
  }):[];
  if(SEL.model&&!ms.some(function(m){return m.v===SEL.model}))SEL.model="";
  CO.model.set(ms,SEL.model,!SEL.brand);
  var mm=SEL.model?M(SEL.brand,SEL.model):null;
  var ys=SEL.model?yearsOf(SEL.brand,SEL.model,SEL.fuel).map(function(y){
    var n=mm.engines.filter(function(e){return e.y0<=y&&e.y1>=y&&(!SEL.fuel||e.fuel===SEL.fuel)}).length;
    return{v:String(y),t:String(y),m:n+" motorisation(s)"};
  }):[];
  if(SEL.year&&!ys.some(function(y){return y.v===SEL.year}))SEL.year="";
  CO.year.set(ys,SEL.year,!SEL.model);
  var fs=SEL.model?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).map(function(f){
    var h=f.hp.slice().sort(function(a,b){return a-b});
    return{v:f.k,t:famL(f.e),m:famM(f.e)+" · "+FUEL[f.e.fuel],
      b:h.length>1?h[0]+"–"+h[h.length-1]+" ch":h[0]+" ch"};
  }):[];
  if(SEL.fam&&!fs.some(function(f){return f.v===SEL.fam})){SEL.fam="";SEL.hp=""}
  CO.fam.set(fs,SEL.fam,!SEL.model);
  var hs=[],seen={};
  (SEL.model?hpsOf(SEL.brand,SEL.model,SEL.year,SEL.fam,SEL.fuel):[]).forEach(function(e){
    var s=spec(e);
    var o={v:String(e.hp),t:e.hp+" ch",
      m:kw(e.hp)+" kW"+(s.tq?" · "+(s.tqE?"≈":"")+s.tq+" N·m":"")+" · "+e.code+" · "+FUEL[e.fuel]};
    var k=o.v+o.m;
    if(!seen[k]){seen[k]=1;hs.push(o)}
  });
  if(SEL.hp&&!hs.some(function(h){return h.v===SEL.hp}))SEL.hp="";
  CO.hp.set(hs,SEL.hp,!SEL.model);
  [["s1",SEL.brand],["s2",SEL.model],["s3",SEL.year],["s4",SEL.fam],["s5",SEL.hp]].forEach(function(p){
    var n=$(p[0]);if(n)n.classList.toggle("dn",!!p[1]);
  });
  var n=resolved().length,st=$("beState");
  if(!SEL.brand){st.className="ch";st.textContent="Aucune sélection"}
  else{
    st.className="ch "+(n?"ok":"wa");
    st.textContent=ready()?(strictOK()?n+" motorisation corrélée (stricte)":"corrélation incohérente")
      :(n?n+" motorisation(s) — affinez":"Combinaison sans moteur");
  }
  var b=B(SEL.brand);
  var f=(SEL.fam&&mm)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
  var hint=[b?b.name:null,mm?mm.name+" ("+mm.y0+"–"+mm.y1+")":null,SEL.year||null,
    SEL.fuel?FUEL[SEL.fuel]:null,f?famL(f.e):null,SEL.hp?SEL.hp+" ch":null].filter(Boolean).join(" › ");
  $("beHint").textContent=hint||"Corrélation stricte : énergie + cylindrée + puissance";
  var dl=$("brandList");
  if(dl)dl.innerHTML=CAT.map(function(x){return'<option value="'+esc(x.name)+'">'}).join("");
}
function newSearch(){
  Object.keys(CO).forEach(function(k){CO[k].close()});
  SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};
  FSEL=[];FIL.q="";$("q").value="";FIL.sev=[];FIL.kind="";FIL.dom=[];fLimit=200;
  $("selKind").value="";
  var sf=$("selFuel");if(sf)sf.value="";
  var ss=$("selSort");if(ss)ss.value="sev";FIL.sort="sev";
  [].forEach.call($("sevSeg").querySelectorAll("button"),function(b){b.setAttribute("aria-pressed","false")});
  sync();renderDom();renderAll();
  toast("Champs vidés — nouvelle recherche","ok");
}

/* ── corrélation des fiches ── */
function hits(f,e){
  if(f.y1<e.y0||f.y0>e.y1)return false;
  if(f.scope==="rule")return true;
  if((f.brands||[]).indexOf(e.brand)<0)return false;
  if(f.scope==="brand")return FIL.bs;
  if(f.scope==="model")return csv(f.target).indexOf(e.model)>=0;
  if(f.scope==="engine")return slug(f.target)===e.famKey;
  if(f.scope==="power")return slug(f.target)===e.famKey&&f.hpv===e.hp;
  return false;
}
function pool(strict){
  var eng=resolved();
  if(strict&&!ready())return[];
  var out=[],seen={};
  function add(f){if(!seen[f.id]){seen[f.id]=1;out.push(f)}}
  if(eng.length){
    eng.forEach(function(e){
      if(FIL.bs)(FIX.brand[e.brand]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
      (FIX.engine[e.brand+"|"+e.famKey]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
      (FIX.power[e.brand+"|"+e.famKey+"|"+e.hp]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
      (FIX.model[e.brand+"|"+e.model]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
      virts(e).forEach(add);
    });
    if(FIL.rules){
      var rs={};
      eng.forEach(function(e){rules(e).forEach(function(x){if(!rs[x.id]){rs[x.id]=1;out.push(x)}})});
    }
    return out;
  }
  if(SEL.brand){
    if(FIL.bs)(FIX.brand[SEL.brand]||[]).forEach(add);
    Object.keys(FIX.engine).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.engine[k].forEach(add)});
    Object.keys(FIX.power).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.power[k].forEach(add)});
    Object.keys(FIX.model).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.model[k].forEach(add)});
    if(FIL.rules)out=out.concat(rules(null));
    return out;
  }
  out=FIX.all.slice();
  if(FIL.rules)out=out.concat(rules(null));
  return out;
}
function applyF(list){
  var o=list.slice(),q=norm(FIL.q),ts=q.length>=2?q.split(/\s+/).filter(Boolean):[];
  if(ts.length){
    var scored=[];
    o.forEach(function(f){
      var s=relScore(f,ts);
      if(s>=0)scored.push({f:f,s:s});
    });
    scored.sort(function(a,b){return b.s-a.s});
    o=scored.map(function(x){x.f._rel=Math.round(x.s);return x.f});
  }else o.forEach(function(f){f._rel=0});
  if(FIL.sev.length)o=o.filter(function(f){return FIL.sev.indexOf(f.sev)>=0});
  if(FIL.kind)o=o.filter(function(f){return f.kind===FIL.kind});
  if(FIL.dom.length)o=o.filter(function(f){return (f.dom||[]).some(function(d){return FIL.dom.indexOf(d)>=0})});
  if(!FIL.done)o=o.filter(function(f){return !(NOTES[f.id]&&NOTES[f.id].done)});
  var s=FIL.sort;
  if(s==="rel"&&ts.length)return o;
  o.sort(function(a,b){
    if(s==="sev")return SEV[a.sev].r-SEV[b.sev].r||(b.q||0)-(a.q||0)||b.y1-a.y1;
    if(s==="year")return b.y1-a.y1;
    if(s==="alpha")return norm(a.titre).localeCompare(norm(b.titre));
    if(s==="src")return norm(a.src).localeCompare(norm(b.src));
    if(s==="qual")return (b.q||0)-(a.q||0);
    return 0;
  });
  return o;
}
function current(){return applyF(pool(false))}
function strictCur(){return applyF(pool(true))}
function domPills(f){
  return (f.dom||[]).slice(0,5).map(function(d){
    var m=DM[d];if(!m)return"";
    return '<span class="pl" style="border-color:var(--'+m.c+');color:var(--'+m.c+')"><svg class="i"><use href="#'+m.i+'"/></svg>'+esc(m.n)+'</span>';
  }).join("");
}
function qBadge(f){
  var q=f.q||quality(f);
  var c=q>=80?"si":q>=60?"sm":"se";
  return '<span class="pl '+c+'">détail '+q+'%</span>';
}
function fCard(f,chk){
  var dn=NOTES[f.id]&&NOTES[f.id].done;
  var d=el("div","fc "+f.sev+(dn?" dn":""));
  d.tabIndex=0;
  var h=[];
  h.push('<div class="fh">');
  if(chk)h.push('<span class="fk" aria-checked="'+(FSEL.indexOf(f.id)>=0)+'"><svg class="i"><use href="#i-check"/></svg></span>');
  h.push('<div class="ft">'+esc(f.titre)+'</div></div>');
  h.push('<div class="fm"><span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+'</span>');
  h.push('<span class="pl '+SCL[f.sev]+'">'+SEV[f.sev].n+'</span>');
  h.push('<span class="pl">'+f.y0+'–'+f.y1+'</span>');
  var scope=f.scope==="power"?"Puissance exacte":f.scope==="engine"?"Moteur exact":f.scope==="model"?"Modèle":f.scope==="rule"?"Technologie":"Marque";
  h.push('<span class="pl'+(f.scope==="engine"||f.scope==="power"?" mx":"")+'">'+scope+'</span>');
  h.push(qBadge(f));
  if(f.virt)h.push('<span class="pl si">renfort</span>');
  if(f._rel)h.push('<span class="pl mx">pertinence '+f._rel+'</span>');
  if(dn)h.push('<span class="pl si">Traitée</span>');
  h.push('</div><div class="fm">'+domPills(f)+'</div>');
  h.push('<div class="fs">'+esc(f.sym)+'</div>');
  if(f.dtc&&f.dtc.length){
    h.push('<div class="dr">'+f.dtc.map(function(c){return '<span class="dtc">'+esc(c)+'</span>'}).join("")+'</div>');
  }
  h.push('<div class="fsr">'+esc(f.src)+'</div>');
  d.innerHTML=h.join("");
  d.onclick=function(e){if(e.target.closest&&e.target.closest(".fk"))return;openF(f)};
  d.onkeydown=function(e){if(e.key==="Enter")openF(f)};
  if(chk){
    var c=d.querySelector(".fk");
    c.onclick=function(e){
      e.stopPropagation();
      var i=FSEL.indexOf(f.id);
      if(i>=0)FSEL.splice(i,1);else FSEL.push(f.id);
      renderFaults();
    };
  }
  return d;
}
function ey(i,t,x){
  return '<div class="ey"><svg class="i"><use href="#'+i+'"/></svg><h3 style="margin-bottom:6px">'+esc(t)+'</h3><p>'+x+'</p></div>';
}
function vehCard(){
  if(!SEL.brand)return"";
  var eng=resolved(),b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null,e=eng[0];
  var all=strictCur(),crit=all.filter(function(f){return f.sev==="critique"}).length;
  var s=e?spec(e):null;
  var h=[];
  h.push('<div class="vc"><div class="vb">'+esc((b?b.name:"?").slice(0,3).toUpperCase()));
  h.push('<br><span style="font-size:9px;color:var(--m2)">'+esc(b?b.country:"")+'</span></div>');
  h.push('<div style="min-width:0"><div class="vt">'+esc([b?b.name:"",m?m.name:""].filter(Boolean).join(" ")));
  if(SEL.year)h.push(' <span style="color:var(--cy);font-size:.7em">('+SEL.year+')</span>');
  h.push('</div><div class="mo" style="font-size:13px;color:var(--cy);margin-top:4px">');
  h.push(esc(e?famL(e)+" · "+e.hp+" ch ("+kw(e.hp)+" kW) · "+e.code:(m?m.engines.length+" motorisations":b.models.length+" modèles")));
  h.push('</div><div class="vm">');
  if(m)h.push('<span class="tg dt">Fabrication '+m.y0+'–'+m.y1+'</span><span class="tg">'+esc(m.seg)+'</span>');
  if(e)h.push('<span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span><span class="tg mo">'+esc(e.code)+'</span>');
  if(s&&!s.ev&&s.disp)h.push('<span class="tg mo">'+s.disp+' cm³</span>');
  if(s&&!s.ev&&s.cyl)h.push('<span class="tg">'+s.cyl+' cyl.</span>');
  if(s&&s.ev&&s.kwh)h.push('<span class="tg mo">'+s.kwh+' kWh</span><span class="tg mo">'+s.volt+' V</span>');
  if(e)h.push('<span class="tg mo">moteur '+e.y0+'–'+e.y1+'</span>');
  if(eng.length>1)h.push('<span class="tg">'+eng.length+' variantes</span>');
  if(ready()&&strictOK())h.push('<span class="tg dt">corrélation stricte ✓</span>');
  h.push('</div></div><div class="vs">');
  h.push('<div class="vst"><b style="color:'+(crit?"var(--rd)":"var(--gr)")+'">'+crit+'</b><span>Critiques</span></div>');
  h.push('<div class="vst"><b style="color:var(--am)">'+all.length+'</b><span>Fiches</span></div>');
  h.push('<div class="vst"><b style="color:var(--cy)">'+eng.length+'</b><span>Moteurs</span></div>');
  h.push('</div></div>');
  return h.join("");
}
function specPanel(){
  var eng=resolved();
  if(!SEL.brand||!eng.length)return"";
  if(!SEL.fam||!SEL.hp){
    var rows=eng.slice().sort(function(a,b){return a.hp-b.hp});
    var h=[];
    h.push('<div class="pn pd" style="margin-bottom:12px"><div class="sh"><div class="si k-te"><svg class="i"><use href="#i-piston"/></svg></div>');
    h.push('<div><h2>Motorisations réelles du modèle</h2><div class="sb">'+rows.length+' variante(s) — énergie, cylindrée puis puissance</div></div></div>');
    h.push('<div class="twrap"><table style="min-width:700px"><thead><tr><th>Cylindrée · type</th><th>Énergie</th><th>cm³ / kWh</th><th>Puissance</th><th>Couple</th><th>Code</th><th>Fabrication</th><th></th></tr></thead><tbody>');
    rows.slice(0,90).forEach(function(e){
      var s=spec(e);
      h.push('<tr><td class="tn">'+esc(famL(e))+'<div class="mi">'+esc(s.feed)+'</div></td>');
      h.push('<td><span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span></td>');
      h.push('<td class="mo" style="color:var(--am)">'+(s.ev?(s.kwh?s.kwh+" kWh":"—"):(s.disp||"—"))+'</td>');
      h.push('<td class="mo" style="color:var(--rd);font-weight:800">'+e.hp+' ch<div class="mi">'+kw(e.hp)+' kW</div></td>');
      h.push('<td class="mo" style="color:var(--gr)">'+(s.tq?(s.tqE?"≈":"")+s.tq:"—")+'</td>');
      h.push('<td class="mo">'+esc(e.code)+'</td><td class="mo">'+e.y0+'–'+e.y1+'</td>');
      h.push('<td><button class="bt sm" type="button" data-eng="'+esc(e.key)+'"><svg class="i"><use href="#i-eye"/></svg></button></td></tr>');
    });
    h.push('</tbody></table></div></div>');
    return h.join("");
  }
  var e=eng[0],s=spec(e);
  var it=[
    ["a","Énergie",FUEL[e.fuel],s.ev?s.plat:(s.feed||"")],
    ["a","Cylindrée / batterie",s.ev?(s.kwh?s.kwh+" kWh":"n.c."):(s.disp?s.disp+" cm³":"n.c."),s.ev?"capacité utile":(s.cyl?s.cyl+" cylindres":"")],
    ["b","Puissance",e.hp+" ch",kw(e.hp)+" kW"],
    ["c","Couple maxi",s.tq?(s.tqE?"≈ "+s.tq+" N·m":s.tq+" N·m"):"n.c.",s.tqE?"estimation atelier":"valeur constructeur"],
    ["d","Architecture",s.ev?s.arch:s.lay,s.ev?s.volt+" V":""],
    ["","Transmission / distribution",s.dist,/humide/i.test(s.dist)?"⚠ bain d'huile":"rapport fixe si EV"],
    ["","Code moteur",e.code,e.y0+"–"+e.y1]
  ];
  var h=[];
  h.push('<div class="pn pd" style="margin-bottom:12px"><div class="sh"><div class="si k-te"><svg class="i"><use href="#'+(s.ev?"i-batt":"i-piston")+'"/></svg></div>');
  h.push('<div><h2>Fiche moteur — '+esc(famL(e))+' '+e.hp+' ch</h2><div class="sb">'+esc(e.brandName)+' '+esc(e.modelName)+' · '+esc(e.code)+' · '+esc(e.tech||"—")+'</div></div>');
  h.push('<span class="pl mx">corrélation stricte</span></div><div class="spec">');
  it.forEach(function(p){
    h.push('<div class="spi '+p[0]+'"><div class="sk">'+esc(p[1])+'</div><div class="sv">'+esc(p[2])+'</div>');
    if(p[3])h.push('<div class="sd">'+esc(p[3])+'</div>');
    h.push('</div>');
  });
  h.push('</div>');
  if(!s.ev&&/humide/i.test(s.dist))h.push('<div class="nt wa" style="margin-top:11px"><b>Distribution en bain d\'huile.</b> Contrôle de la largeur au gabarit et inspection de la crépine à chaque entretien.</div>');
  if(s.ev)h.push('<div class="nt in" style="margin-top:11px"><b>Véhicule électrique.</b> Aucun entretien moteur thermique : pack HV, liquide dédié, réducteur et freinage régénératif.</div>');
  h.push('</div>');
  return h.join("");
}
function bindEng(r){
  if(!r)return;
  [].forEach.call(r.querySelectorAll("[data-eng]"),function(b){
    b.onclick=function(){
      var e=EIX.all.filter(function(x){return x.key===b.dataset.eng})[0];
      if(e)loadEng(e);
    };
  });
}
function revsFor(e){
  var s=spec(e),hay2=norm(e.fam+" "+e.code+" "+(e.tech||"")+" "+s.feed);
  return allRevs().filter(function(r){
    if((r.brands||[]).indexOf(e.brand)<0)return false;
    if(!ov(r.y0,r.y1,e.y0,e.y1))return false;
    if(!r.match)return true;
    var re;
    try{re=new RegExp(r.match,"i")}catch(_){
      return norm(r.match).split(/\s+/).every(function(t){return hay2.indexOf(t)>=0});
    }
    return re.test(e.fam)||re.test(e.code)||re.test(e.tech||"");
  });
}
function revCard(r,e){
  var dk=r.oldKm?Math.round((r.newKm-r.oldKm)/r.oldKm*100):null;
  var yrs=(e&&r.newKm)?Math.round(r.newKm/USE.km*10)/10:null;
  var h=[];
  h.push('<div class="rc"><div class="rh"><div class="si k-mg" style="width:29px;height:29px"><svg class="i"><use href="#i-clock"/></svg></div>');
  h.push('<div style="flex:1;min-width:0"><h3 style="font-size:14px">'+esc(r.organ)+'</h3><div class="mi">');
  h.push(esc((r.brands||[]).map(function(b){var x=B(b);return x?x.name:b}).join(" · ")));
  if(r.match)h.push(' · '+esc(r.match.replace(/\\\./g,".").replace(/\|/g," / ")));
  h.push('</div></div>');
  if(dk!==null)h.push('<span class="dl '+(dk>0?"up":"")+'">'+(dk>0?"+":"")+dk+' % km</span>');
  h.push('</div><div class="rns">');
  h.push('<div class="rn ol"><div class="rl">Ancien</div><div class="rv">'+(r.oldKm?nf(r.oldKm)+" km":"sans échéance")+'</div><div class="mi">'+(r.oldMo?moT(r.oldMo):"—")+'</div></div>');
  h.push('<span class="arw">→</span>');
  h.push('<div class="rn nw"><div class="rl">Révisé</div><div class="rv">'+nf(r.newKm)+' km</div><div class="mi">'+(r.newMo?moT(r.newMo):"—")+'</div></div>');
  if(yrs)h.push('<div class="rn"><div class="rl">À '+nf(USE.km)+' km/an</div><div class="rv" style="color:var(--cy)">'+String(yrs).replace(".",",")+' ans</div></div>');
  h.push('</div><div class="nt mg" style="margin-top:10px;font-size:12px"><b>'+esc(r.src)+'.</b> '+esc(r.note)+' <b>Confirmer au VIN.</b></div></div>');
  return h.join("");
}
function planFor(e){
  var s=spec(e),rv=revsFor(e),f=USE.sev==="severe"?.6:(USE.sev==="mixte"?.8:1);
  var base=[15000,30000,60000,90000,120000,160000].map(function(k){return Math.max(5000,Math.round(k*f/5000)*5000)});
  var steps=base.concat(rv.map(function(r){return r.newKm}).filter(function(k){return k>0&&k<=220000}))
    .filter(function(k,i,a){return a.indexOf(k)===i}).sort(function(a,b){return a-b});
  var wet=/humide/i.test(s.dist),chain=/chaîne|chaine/i.test(s.dist),ev=s.ev;
  var die=e.fuel==="D",hy=e.fuel==="H"||e.fuel==="P";
  var scr=/scr|adblue/i.test((e.tech||"")+" "+s.feed),gpf=/gpf/i.test(e.tech||"");
  return steps.map(function(km,i){
    var ops=[];
    function add(t,c,r){ops.push({t:t,c:!!c,r:!!r})}
    rv.filter(function(r){return r.newKm===km}).forEach(function(r){
      add(r.organ+" — intervalle révisé : "+nf(r.newKm)+" km"+(r.newMo?" / "+moT(r.newMo):"")+
        (r.oldKm?" (au lieu de "+nf(r.oldKm)+" km)":""),1,1);
    });
    if(ev){
      if(i===0)add("Contrôle visuel pack HV, câblage orange et connecteurs");
      add("Filtre d'habitacle charbon actif");
      add("Contrôle SOH batterie et delta de cellules");
      if(km>=30000)add("Contrôle liquide de refroidissement pack HV");
      if(km>=60000)add("Liquide de frein DOT 4 (2 ans)");
      if(km>=90000)add("Contrôle circuit de refroidissement pack (pompe LDR, échangeur)");
      if(km>=120000){add("Remplacement liquide pack HV",1);add("Contrôle isolement HV au mégohmmètre",1);add("Huile de réducteur",1)}
      if(km>=160000)add("Contrôle complet pack, contacteurs et chargeur embarqué",1);
      add("Nettoyage / graissage étriers (corrosion par régénératif)");
      if(USE.clim==="froid")add("Préconditionnement pack avant charge DC · pompe à chaleur");
      if(USE.clim==="chaud")add("Contrôle température pack et débit en charge rapide");
    }else{
      if(i===0||km%30000===0)add("Vidange huile normée constructeur + filtre à huile");
      if(km%30000===0||km<=15000)add("Filtre d'habitacle");
      if(km>=60000&&km%60000===0)add("Filtre à air moteur");
      if(die&&km>=60000&&km%60000===0)add("Filtre à gasoil",1);
      if(!die&&km>=40000&&km%40000===0)add("Bougies d'allumage"+(hy?" (iridium selon préco)":""));
      if(km>=60000&&km%60000===0)add("Liquide de frein DOT 4 (2 ans)");
      if(scr&&km%30000===0)add("Contrôle SCR : injecteur AdBlue, pompe, cristallisation",1);
      if(die&&km%30000===0)add("Contrôle FAP : charge de suie, ΔP, régénérations");
      if(gpf&&km>=60000)add("Contrôle GPF / catalyseur (contre-pression)");
      if(wet){if(km%30000===0)add("Contrôle largeur courroie humide au gabarit + débris carter",1)}
      else if(chain){if(km>=120000)add("Contrôle allongement chaîne, écoute à froid",1)}
      else if(km>=120000)add("Kit distribution + galets + pompe à eau",1);
      if(hy&&km%30000===0)add("Contrôle système hybride : onduleur, LDR, isolement HV");
      if(km>=120000)add("Liquide de refroidissement moteur / onduleur");
      if(km>=90000)add("Huile ponts / boîte de transfert si AWD");
      if(km>=120000)add("Contrôle trains roulants, rotules et géométrie");
      if(km>=160000)add("Contrôle turbo, injecteurs (débits retour) et compressions",1);
      if(USE.sev==="severe"&&km%20000===0)add("Usage sévère : analyse d'huile, nettoyage EGR, contrôle turbo",1);
      if(USE.clim==="froid"&&km%30000===0)add("Climat froid : 12 V, préchauffage, thermostat");
      if(USE.clim==="chaud"&&km%30000===0)add("Climat chaud : clim, condenseur, circuit LDR");
    }
    return{km:km,mo:Math.round(km/USE.km*12),ops:ops,rev:rv.some(function(x){return x.newKm===km})};
  });
}

/* ── rendus ── */
function renderGate(){
  var g=$("dGate");
  if(ready()){g.innerHTML="";return}
  var b=B(SEL.brand),m=SEL.brand&&SEL.model?M(SEL.brand,SEL.model):null;
  var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
  var st=[["1","Marque",SEL.brand,b?b.name:"","brand"],
    ["2","Modèle",SEL.model,m?m.name+" ("+m.y0+"–"+m.y1+")":"","model"],
    ["3","Énergie",SEL.fuel,SEL.fuel?FUEL[SEL.fuel]:"","fuel"],
    ["4","Cylindrée · type",SEL.fam,f?famL(f.e):"","fam"],
    ["5","Puissance réelle",SEL.hp,SEL.hp?SEL.hp+" ch":"","hp"]];
  var h=[];
  h.push('<div class="pn pd" style="margin-bottom:12px;border-color:rgba(255,179,0,.35)">');
  h.push('<div class="sh"><div class="si k-am"><svg class="i"><use href="#i-lock"/></svg></div>');
  h.push('<div><h2>Corrélation stricte requise</h2><div class="sb">Énergie + cylindrée + puissance doivent correspondre exactement au modèle et à la date de fabrication sélectionnés.</div></div>');
  h.push('<span class="sp"></span><button class="bt sm" type="button" id="gRand"><svg class="i"><use href="#i-dice"/></svg>Exemple complet</button></div><div class="g4s">');
  st.forEach(function(p){
    h.push('<button class="gs'+(p[2]?" dn":"")+'" type="button" data-go="'+p[4]+'"><span class="gn">'+(p[2]?"✓":p[0])+'</span>');
    h.push('<span style="min-width:0"><span class="gt">'+esc(p[1])+'</span><span class="gv">'+esc(p[3]||"à sélectionner")+'</span></span></button>');
  });
  h.push('</div></div>');
  g.innerHTML=h.join("");
  [].forEach.call(g.querySelectorAll("[data-go]"),function(x){
    x.onclick=function(){
      if(x.dataset.go==="fuel"){var s=$("selFuel");if(s){s.scrollIntoView({block:"center",behavior:"smooth"});s.focus()}return}
      var c=CO[x.dataset.go];
      if(c){c.btn.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){c.open()},250)}
    };
  });
  var gr=$("gRand");
  if(gr)gr.onclick=function(){var e=EIX.all;if(e.length)loadEng(e[Math.floor(Math.random()*e.length)])};
}
function renderDiag(){
  renderGate();
  $("dVeh").innerHTML=ready()?vehCard():"";
  $("dSpec").innerHTML=specPanel();
  bindEng($("dSpec"));
  var box=$("dF"),tb=$("dT"),dd=$("dD");
  if(!ready()){
    box.innerHTML=ey("i-lock","En attente de corrélation stricte","Sélectionnez marque, modèle, énergie, motorisation et puissance.");
    tb.innerHTML=ey("i-book","En attente","Les TSB apparaîtront pour la motorisation exacte.");
    dd.innerHTML=ey("i-bolt","En attente","Les DTC corrélés apparaîtront après sélection.");
    $("dFSub").textContent="Sélection incomplète";
    $("dTSub").textContent="Sélection incomplète";
    return;
  }
  var all=strictCur();
  var p=all.filter(function(f){return f.kind!=="tsb"});
  var t=all.filter(function(f){return f.kind==="tsb"});
  var nv=all.filter(function(f){return f.virt}).length;
  var avg=all.length?Math.round(all.reduce(function(a,f){return a+(f.q||0)},0)/all.length):0;
  $("dFSub").textContent=p.length+" fiche(s) · "+SEL.hp+" ch · "+(SEL.fuel?FUEL[SEL.fuel]:"toutes énergies")+
    (nv?" · dont "+nv+" renfort":"")+" · détail moyen "+avg+"%";
  $("dTSub").textContent=t.length+" bulletin(s) pour cette motorisation";
  box.innerHTML="";
  if(!p.length)box.innerHTML=ey("i-ok","Aucune fiche","Aucune panne ne correspond à cette combinaison stricte et aux filtres actifs.");
  else p.slice(0,70).forEach(function(f){box.appendChild(fCard(f,false))});
  tb.innerHTML="";
  if(!t.length)tb.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB pour cette corrélation.");
  else t.slice(0,40).forEach(function(f){tb.appendChild(fCard(f,false))});
  var codes=uniq([].concat.apply([],all.map(function(f){return f.dtc||[]}))).sort();
  dd.innerHTML=codes.length?codes.slice(0,26).map(function(c){
    var d=DTC[c];
    var h=['<div class="dsc" style="margin-bottom:7px"><div class="dsc-h"><span class="dtc">'+esc(c)+'</span>'+(d?esc(d[0]):"Code corrélé")+'</div>'];
    if(d)h.push('<div class="dsc-b" style="padding:9px 12px;font-size:12.5px"><b style="color:var(--am)">Causes :</b> '+esc(d[1])+'<br><b style="color:var(--cy)">Contrôle :</b> '+esc(d[2])+'</div>');
    h.push('</div>');
    return h.join("");
  }).join(""):ey("i-bolt","Aucun DTC","Aucun code rattaché.");
}
function renderFaults(){
  $("fVeh").innerHTML=vehCard();
  var all=current();
  $("fSub").textContent=nf(all.length)+" fiche(s) · "+FSEL.length+" sélectionnée(s)"+(FIL.q?" · tri pertinence actif":"");
  var box=$("fList");
  box.innerHTML="";
  if(!all.length)box.innerHTML=ey("i-ok","Rien à signaler","Aucune fiche ne correspond aux filtres actifs.");
  else{
    all.slice(0,fLimit).forEach(function(f){box.appendChild(fCard(f,canW()))});
    if(all.length>fLimit){
      var m=el("button","bt p",'<svg class="i"><use href="#i-down"/></svg>Afficher 200 de plus ('+nf(all.length-fLimit)+')');
      m.type="button";
      m.onclick=function(){fLimit+=200;renderFaults()};
      box.appendChild(m);
    }
  }
  $("bBulkDone").disabled=$("bBulkCopy").disabled=(FSEL.length===0||!canW());
  $("bF").textContent=nf(all.length);
}
function renderTsb(){
  $("tVeh").innerHTML=vehCard();
  var all=pool(false).filter(function(f){return f.kind==="tsb"});
  var q=norm(tsbQ);
  if(q)all=all.filter(function(f){return relScore(f,q.split(/\s+/).filter(Boolean))>=0});
  all=applyF(all);
  $("tSub").textContent=nf(all.length)+" bulletin(s) technique(s) · protocoles, mesures et tolérances inclus";
  var box=$("tList");
  box.innerHTML="";
  if(!all.length)box.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB ne correspond à la corrélation et au filtre.");
  else all.slice(0,120).forEach(function(f){box.appendChild(fCard(f,false))});
  $("bT").textContent=nf(all.length);
}
function renderServ(){
  $("sVeh").innerHTML=ready()?vehCard():"";
  $("sSpec").innerHTML=specPanel();
  bindEng($("sSpec"));
  var box=$("sPlan"),rl=$("revList");
  if(!ready()){
    rl.innerHTML=ey("i-clock","Motorisation non identifiée","Sélectionnez le véhicule complet pour les révisions applicables.");
    box.innerHTML=ey("i-wrench","Sélection incomplète","Le plan exact nécessite énergie, motorisation et puissance identifiées.");
    $("rSub").textContent="En attente";$("sSub").textContent="En attente";$("bR").textContent="0";
    renderRevAll();return;
  }
  var e=resolved()[0],rv=revsFor(e),plan=planFor(e);
  $("bR").textContent=rv.length;
  $("rSub").textContent=rv.length?rv.length+" révision(s) applicable(s) à "+famL(e)+" "+e.hp+" ch":"Aucune révision documentée pour cette motorisation";
  rl.innerHTML=rv.length?rv.slice(0,30).map(function(r){return revCard(r,e)}).join(""):ey("i-ok","Aucune révision","Les intervalles d'origine s'appliquent.");
  $("sSub").textContent=famL(e)+" · "+e.hp+" ch · "+FUEL[e.fuel]+" · "+e.code+" · "+nf(USE.km)+" km/an · "+USE.sev+" · "+USE.clim;
  box.innerHTML="";
  plan.forEach(function(st,i){
    var d=el("div","stp"+(st.rev?" rv":""));
    var h=[];
    h.push('<div class="kmb'+((st.rev||st.km>=120000)?" al":"")+'"><b>'+nf(st.km)+'</b><span>km'+(i<4?" · entretien "+(i+1):"")+'</span><span class="tm">≈ '+moT(st.mo)+'</span></div><div class="ops">');
    st.ops.forEach(function(o){
      h.push('<div class="op2'+(o.r?" rv":(o.c?" cr":""))+'"><svg class="i"><use href="#'+(o.r?"i-clock":(o.c?"i-warn":"i-check"))+'"/></svg><span>'+esc(o.t));
      if(o.r)h.push('<span class="ot rv">révisé</span>');
      else if(o.c)h.push('<span class="ot">critique</span>');
      h.push('</span></div>');
    });
    h.push('</div>');
    d.innerHTML=h.join("");
    box.appendChild(d);
  });
  renderRevAll();
}
function renderRevAll(){
  var box=$("revAllList");if(!box)return;
  var rows=allRevs(),q=norm(revQ);
  if(q)rows=rows.filter(function(r){return norm([r.organ,r.src,r.note,(r.brands||[]).join(" ")].join(" ")).indexOf(q)>=0});
  $("revAllSub").textContent=nf(rows.length)+" révision(s) sur "+nf(allRevs().length);
  box.innerHTML=rows.length?rows.slice(0,80).map(function(r){return revCard(r,null)}).join(""):ey("i-search","Aucune révision","Aucune entrée ne correspond.");
}
function renderDom(){
  var p=pool(false),c={};
  p.forEach(function(f){(f.dom||[]).forEach(function(d){c[d]=(c[d]||0)+1})});
  var s=$("domStrip");
  s.innerHTML="";
  DOM.forEach(function(dd){
    var b=el("button","dc"+(c[dd[0]]?"":" z"));
    b.type="button";
    b.dataset.on=FIL.dom.indexOf(dd[0])>=0?"1":"0";
    b.innerHTML='<svg class="i"><use href="#'+dd[2]+'"/></svg>'+esc(dd[1])+'<span class="q">'+(c[dd[0]]||0)+'</span>';
    b.onclick=function(){
      var i=FIL.dom.indexOf(dd[0]);
      if(i>=0)FIL.dom.splice(i,1);else FIL.dom.push(dd[0]);
      fLimit=200;renderDom();renderAll();
    };
    s.appendChild(b);
  });
  $("domSel").textContent=FIL.dom.length?FIL.dom.map(function(d){return DM[d]?DM[d].n:d}).join(", "):"tous";
}
function renderCov(){
  var p=pool(false),c={},cr={};
  p.forEach(function(f){
    (f.dom||[]).forEach(function(d){
      c[d]=(c[d]||0)+1;
      if(f.sev==="critique")cr[d]=(cr[d]||0)+1;
    });
  });
  $("covSub").textContent=nf(p.length)+" fiche(s) · "+Object.keys(c).length+"/"+DOM.length+" domaines documentés";
  var g=$("covGrid");
  g.innerHTML="";
  DOM.forEach(function(dd){
    var b=el("button","cvi"+(c[dd[0]]?"":" z"));
    b.type="button";
    var h=['<span class="ci k-'+dd[3]+'"><svg class="i"><use href="#'+dd[2]+'"/></svg></span><span class="cn">'+esc(dd[1])];
    if(cr[dd[0]])h.push('<div class="mi" style="color:var(--rd)">'+cr[dd[0]]+' critique(s)</div>');
    h.push('</span><span class="cq" style="color:var(--'+dd[3]+')">'+(c[dd[0]]||0)+'</span>');
    b.innerHTML=h.join("");
    b.onclick=function(){FIL.dom=[dd[0]];fLimit=200;renderDom();renderAll();showView("faults")};
    g.appendChild(b);
  });
  var list=applyF(p),box=$("domList");
  box.innerHTML="";
  $("domTitle").textContent=FIL.dom.length?"Fiches des domaines sélectionnés":"Fiches du référentiel";
  $("domSub").textContent=nf(list.length)+" fiche(s)";
  if(!list.length)box.innerHTML=ey("i-search","Aucune fiche","Aucune fiche pour ces filtres.");
  else list.slice(0,80).forEach(function(f){box.appendChild(fCard(f,false))});
}
function renderCat(){
  var eng=EIX.all;
  $("catStats").innerHTML=[["Marques",CAT.length,"cy"],
    ["Modèles",CAT.reduce(function(a,b){return a+b.models.length},0),"vi"],
    ["Motorisations",eng.length,"am"],["Fiches",FAULTS.length+RULES.length,"rd"]]
    .map(function(p){return '<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+nf(p[1])+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  $("bC").textContent=nf(eng.length);
  var rows=eng.slice(),q=norm(CUI.q);
  if(q)rows=rows.filter(function(e){
    return norm([e.brandName,e.modelName,famL(e),e.code,e.tech,FUEL[e.fuel],e.hp].join(" ")).indexOf(q)>=0;
  });
  var k=CUI.sort,d=CUI.dir;
  rows.sort(function(a,b){
    var r=0;
    if(k==="brand")r=norm(a.brandName).localeCompare(norm(b.brandName))||norm(a.modelName).localeCompare(norm(b.modelName));
    else if(k==="model")r=norm(a.modelName).localeCompare(norm(b.modelName));
    else if(k==="years")r=a.y0-b.y0;
    else if(k==="fam")r=norm(famL(a)).localeCompare(norm(famL(b)));
    else if(k==="disp")r=(spec(a).disp||0)-(spec(b).disp||0);
    else if(k==="hp"||k==="kw")r=a.hp-b.hp;
    else if(k==="code")r=a.code.localeCompare(b.code,"fr");
    else if(k==="fuel")r=a.fuel.localeCompare(b.fuel);
    return r*d;
  });
  var pages=Math.max(1,Math.ceil(rows.length/CUI.size));
  CUI.page=clamp(CUI.page,0,pages-1);
  var sl=rows.slice(CUI.page*CUI.size,(CUI.page+1)*CUI.size),tb=$("catB");
  tb.innerHTML="";
  sl.forEach(function(e){
    var s=spec(e),tr=el("tr",CUI.sel.indexOf(e.key)>=0?"sl":"");
    var h=[];
    h.push('<td><span class="fk" aria-checked="'+(CUI.sel.indexOf(e.key)>=0)+'"><svg class="i"><use href="#i-check"/></svg></span></td>');
    h.push('<td class="tn">'+esc(e.brandName)+'</td>');
    h.push('<td class="tn">'+esc(e.modelName)+'<div class="mi">'+esc(e.seg)+'</div></td>');
    h.push('<td class="mo">'+e.y0+'–'+e.y1+'</td>');
    h.push('<td class="tn">'+esc(famL(e))+'</td>');
    h.push('<td class="mo" style="color:var(--am)">'+(s.ev?(s.kwh?s.kwh+" kWh":"—"):(s.disp||"—"))+'</td>');
    h.push('<td class="mo" style="color:var(--rd);font-weight:800">'+e.hp+'</td>');
    h.push('<td class="mo">'+kw(e.hp)+'</td>');
    h.push('<td class="mo">'+esc(e.code)+'</td>');
    h.push('<td><span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span></td>');
    h.push('<td class="mi">'+esc(e.tech||"—")+'</td>');
    h.push('<td><button class="bt sm" type="button" data-l="1"><svg class="i"><use href="#i-eye"/></svg></button></td>');
    tr.innerHTML=h.join("");
    var c=tr.querySelector(".fk");
    c.onclick=function(ev){
      ev.stopPropagation();
      var i=CUI.sel.indexOf(e.key);
      if(i>=0)CUI.sel.splice(i,1);else CUI.sel.push(e.key);
      renderCat();
    };
    tr.querySelector("[data-l]").onclick=function(ev){ev.stopPropagation();loadEng(e)};
    tr.ondblclick=function(){loadEng(e)};
    tb.appendChild(tr);
  });
  if(!sl.length)tb.innerHTML='<tr><td colspan="12">'+ey("i-search","Aucun résultat","Aucune motorisation ne correspond.")+'</td></tr>';
  $("catSub").textContent=nf(rows.length)+" motorisation(s) · tri "+k+" · sélection "+CUI.sel.length;
  $("catPg").textContent="Page "+(CUI.page+1)+" / "+pages;
  $("catP").disabled=CUI.page===0;
  $("catN").disabled=CUI.page>=pages-1;
  $("bCatLoad").disabled=CUI.sel.length===0;
  [].forEach.call(document.querySelectorAll("#catT th.so"),function(th){th.classList.toggle("ac",th.dataset.k===k)});
  renderViews();
}
function loadEng(e){
  SEL={brand:e.brand,model:e.model,year:String(clamp(Math.max(e.y0,2006),2006,2027)),
    fam:e.gk,hp:String(e.hp),fuel:e.fuel};
  var sf=$("selFuel");if(sf)sf.value=e.fuel;
  fLimit=200;sync();renderDom();renderAll();
  toast(e.brandName+" "+e.modelName+" · "+FUEL[e.fuel]+" · "+famL(e)+" "+e.hp+" ch","ok");
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderViews(){
  var box=$("views");if(!box)return;
  if(!VIEWS.length){box.innerHTML=ey("i-save","Aucune vue mémorisée","Configurez le banc puis « Mémoriser ». Glissez pour réordonner.");return}
  box.innerHTML="";
  VIEWS.forEach(function(v,i){
    var d=el("div","sv2");
    d.draggable=canW();
    d.innerHTML='<span class="gr"><svg class="i"><use href="#i-grip"/></svg></span><div style="flex:1;min-width:0">'+
      '<div style="font-weight:750;font-size:13px">'+esc(v.name)+'</div><div class="mi">'+esc(v.label)+'</div></div>'+
      '<button class="bt sm p" type="button" data-a="ap">Appliquer</button>'+
      '<button class="bt sm r" type="button" data-a="de"'+(canW()?"":" disabled")+'><svg class="i"><use href="#i-trash"/></svg></button>';
    d.querySelector('[data-a="ap"]').onclick=function(){
      SEL=Object.assign({fuel:""},v.sel);
      FIL.q=v.q||"";$("q").value=FIL.q;
      FIL.dom=(v.dom||[]).slice();
      USE=Object.assign({},v.use||USE);
      fLimit=200;
      $("kmY").value=USE.km;$("kmYL").textContent=nf(USE.km)+" km/an";
      $("selSev").value=USE.sev;$("selClim").value=USE.clim;
      var sf=$("selFuel");if(sf)sf.value=SEL.fuel||"";
      sync();renderDom();renderAll();
      toast("Vue appliquée","ok");
    };
    d.querySelector('[data-a="de"]').onclick=function(){
      if(!canW())return;
      var rm=VIEWS.splice(i,1)[0];
      saveAux();renderViews();
      toast("Vue supprimée","wa",function(){VIEWS.splice(i,0,rm);saveAux();renderViews()});
    };
    d.addEventListener("dragstart",function(ev){
      if(!canW()){ev.preventDefault();return}
      d.classList.add("dg");ev.dataTransfer.setData("text/plain",String(i));
    });
    d.addEventListener("dragend",function(){d.classList.remove("dg")});
    d.addEventListener("dragover",function(ev){if(canW()){ev.preventDefault();d.classList.add("o2")}});
    d.addEventListener("dragleave",function(){d.classList.remove("o2")});
    d.addEventListener("drop",function(ev){
      ev.preventDefault();d.classList.remove("o2");
      if(!canW())return;
      var f=+ev.dataTransfer.getData("text/plain");
      if(f===i)return;
      var it=VIEWS.splice(f,1)[0];VIEWS.splice(i,0,it);
      saveAux();renderViews();
    });
    box.appendChild(d);
  });
}

/* ── lacunes ── */
function scanGaps(){
  GAPS=[];
  EXPECTED.forEach(function(bn){
    var id=slug(bn);
    if(!B(id))GAPS.push({cat:"brand",id:"GB-"+id,sev:"wa",t:"Marque attendue absente : "+bn,
      d:"Marque commercialisée 2006-2027 non présente dans la mégabase.",
      fix:MISS[id]?"brand":"formBrand",arg:id});
  });
  Object.keys(MISS).forEach(function(bid){
    if(!B(bid))GAPS.push({cat:"brand",id:"GM-"+bid,sev:"wa",t:"Marque absente : "+MISS[bid][0],
      d:"Catalogue de résolution disponible.",fix:"brand",arg:bid});
  });
  CAT.forEach(function(b){
    if(MISSMODELS[b.id]){
      MISSMODELS[b.id].split("\n").forEach(function(l){
        var id=l.split("|")[0];
        if(!M(b.id,id))GAPS.push({cat:"model",id:"GX-"+b.id+"-"+id,sev:"wa",
          t:b.name+" : modèle manquant « "+l.split("|")[1]+" »",
          d:"Modèle commercialisé absent du catalogue.",fix:"model",arg:b.id+"|"+id});
      });
    }
    if(!b.models.length)GAPS.push({cat:"model",id:"GE-"+b.id,sev:"ba",t:b.name+" : aucun modèle",
      d:"Marque sans modèle exploitable.",fix:"dropBrand",arg:b.id});
    b.models.forEach(function(m){
      if(!m.engines.length)GAPS.push({cat:"model",id:"GM0-"+b.id+"-"+m.id,sev:"ba",
        t:b.name+" "+m.name+" : aucune motorisation",d:"Modèle sans moteur corrélé.",fix:"dropModel",arg:b.id+"|"+m.id});
      m.engines.forEach(function(e){
        var s=spec(e);
        if(!s.ev&&!s.disp)GAPS.push({cat:"engine",id:"GD-"+e.key,sev:"wa",
          t:b.name+" "+m.name+" "+e.hp+" ch : cylindrée indéterminée",
          d:"Code moteur non reconnu et libellé sans cylindrée.",fix:"disp",arg:e.key});
        if(s.ev&&!s.kwh)GAPS.push({cat:"engine",id:"GK-"+e.key,sev:"wa",
          t:b.name+" "+m.name+" "+e.hp+" ch : capacité batterie manquante",
          d:"Renseignez la capacité utile en kWh.",fix:"form",arg:e.key});
        if(!e.code||e.code==="—")GAPS.push({cat:"engine",id:"GC-"+e.key,sev:"wa",
          t:b.name+" "+m.name+" "+e.hp+" ch : code moteur manquant",
          d:"Renseignez le code moteur réel.",fix:"form",arg:e.key});
        if(e.y0>m.y0||e.y1>m.y1)GAPS.push({cat:"engine",id:"GY-"+e.key,sev:"wa",
          t:b.name+" "+m.name+" : années moteur hors production",
          d:"Moteur "+e.y0+"-"+e.y1+" vs modèle "+m.y0+"-"+m.y1+".",fix:"years",arg:e.key});
        var c=String(e.code||"").toUpperCase();
        Object.keys(LADDER).forEach(function(k){
          if(c.indexOf(k)!==0)return;
          LADDER[k].forEach(function(hp){
            if(hp===e.hp)return;
            if(!m.engines.some(function(x){return x.famKey===e.famKey&&x.hp===hp})){
              GAPS.push({cat:"engine",id:"GP-"+e.key+"-"+hp,sev:"wa",
                t:b.name+" "+m.name+" : puissance "+hp+" ch manquante ("+e.fam+")",
                d:"Échelle réelle de la famille incomplète.",
                fix:"power",arg:m.brand+"|"+m.id+"|"+e.famKey+"|"+hp+"|"+e.code+"|"+e.fuel});
            }
          });
        });
      });
      var cov=false;
      FAULTS.forEach(function(f){
        if(cov||f.scope==="rule"||f.scope==="power")return;
        if((f.brands||[]).indexOf(b.id)<0)return;
        if(f.scope==="model"&&csv(f.target).indexOf(m.id)<0)return;
        if(f.scope==="engine"&&!(EIX.byFam[b.id+"|"+slug(f.target)]||[]).some(function(x){return x.model===m.id}))return;
        cov=true;
      });
      if(!cov)GAPS.push({cat:"fault",id:"GF-"+b.id+"-"+m.id,sev:"wa",
        t:b.name+" "+m.name+" : aucune fiche affectée",
        d:"Aucune panne, campagne ou rappel rattaché à ce modèle.",fix:"fault",arg:b.id+"|"+m.id});
      var fams={};
      m.engines.forEach(function(e){fams[e.famKey]=e});
      Object.keys(fams).forEach(function(fk){
        var has=FAULTS.some(function(f){return f.scope==="engine"&&slug(f.target)===fk&&(f.brands||[]).indexOf(b.id)>=0});
        if(!has)GAPS.push({cat:"fault",id:"GFF-"+b.id+"-"+fk,sev:"wa",
          t:b.name+" "+famL(fams[fk])+" : famille sans fiche moteur",
          d:"Aucune fiche corrélée à cette famille moteur.",fix:"famfault",arg:b.id+"|"+fk});
      });
    });
  });
  var rvB={};
  allRevs().forEach(function(r){(r.brands||[]).forEach(function(x){rvB[x]=1})});
  CAT.forEach(function(b){
    if(!rvB[b.id])GAPS.push({cat:"serv",id:"GS-"+b.id,sev:"wa",
      t:b.name+" : aucun intervalle d'entretien",d:"Aucune révision applicable à la marque.",fix:"serv",arg:b.id});
    var fams={};
    (EIX.byBrand[b.id]||[]).forEach(function(e){fams[e.famKey]=e});
    Object.keys(fams).forEach(function(fk){
      var c=String(fams[fk].code||"").toUpperCase();
      var known=Object.keys(REVK).some(function(k){return c.indexOf(k)===0});
      var has=allRevs().some(function(r){return (r.brands||[]).indexOf(b.id)>=0&&r.match&&norm(r.match).indexOf(fk)>=0});
      if(known&&!has)GAPS.push({cat:"serv",id:"GSF-"+b.id+"-"+fk,sev:"wa",
        t:b.name+" "+famL(fams[fk])+" : intervalle famille manquant",
        d:"Révision connue non appliquée à cette marque.",fix:"famserv",arg:b.id+"|"+fk});
    });
  });
  var thin=FAULTS.filter(function(f){return (f.q||quality(f))<70}).length;
  if(thin)GAPS.push({cat:"fault",id:"GQ-thin",sev:"wa",t:thin+" fiche(s) au détail insuffisant (< 70 %)",
    d:"Conditions, mesures, tolérances, références ou contrôles manquants.",fix:"amplify",arg:"all"});
  var cov={};
  FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1})});
  RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1})});
  RFT.forEach(function(t){cov[t[1]]=1});
  DOM.forEach(function(dd){
    if(!cov[dd[0]])GAPS.push({cat:"domain",id:"GDOM-"+dd[0],sev:"wa",
      t:"Domaine non couvert : "+dd[1],d:"Aucune fiche pour ce domaine.",fix:"domain",arg:dd[0]});
  });
  return GAPS;
}
function fixGap(g){
  var n=0;
  if(g.fix==="brand"){
    var src=MISS[g.arg];
    if(src&&!B(g.arg)){
      var b={id:g.arg,name:src[0],country:src[1],models:[]};
      b.models=parseDSL(src[2],b);
      if(b.models.length){CAT.push(b);n=b.models.reduce(function(a,x){return a+x.engines.length},0);mark("cat")}
    }
  }else if(g.fix==="model"){
    var pp=g.arg.split("|"),b=B(pp[0]);
    if(b&&MISSMODELS[b.id]){
      var line=MISSMODELS[b.id].split("\n").filter(function(l){return l.split("|")[0]===pp[1]})[0];
      if(line){var mo=parseLine(b,line);if(mo){b.models.push(mo);n=mo.engines.length;mark("cat")}}
    }
  }else if(g.fix==="dropBrand"){
    var i=-1;CAT.forEach(function(b,j){if(b.id===g.arg)i=j});
    if(i>=0){CAT.splice(i,1);n=1;mark("cat")}
  }else if(g.fix==="dropModel"){
    var p=g.arg.split("|"),b=B(p[0]);
    if(b){var k=-1;b.models.forEach(function(m,j){if(m.id===p[1])k=j});if(k>=0){b.models.splice(k,1);n=1;mark("cat")}}
  }else if(g.fix==="power"){
    var q=g.arg.split("|"),b=B(q[0]),m=b?M(q[0],q[1]):null;
    if(m){
      var ref=m.engines.filter(function(e){return e.famKey===q[2]})[0];
      if(ref&&addEngTo(m,b,ref.fam,parseInt(q[3],10),q[4],ref.fuel,ref.y0,ref.y1,ref.tech)==="add"){n=1;mark("cat")}
    }
  }else if(g.fix==="years"){
    var e=EIX.all.filter(function(x){return x.key===g.arg})[0];
    if(e){var m=M(e.brand,e.model);if(m){e.y0=Math.max(e.y0,m.y0);e.y1=Math.min(e.y1,m.y1);n=1;mark("cat")}}
  }else if(g.fix==="disp"){
    var e=EIX.all.filter(function(x){return x.key===g.arg})[0];
    if(e){var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1];if(fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n=1;mark("cat")}}
  }else if(g.fix==="fault"){
    var pp=g.arg.split("|"),b=B(pp[0]),m=b?M(pp[0],pp[1]):null;
    if(m){
      var id="GEN-M-"+pp[0]+"-"+pp[1];
      if(!FAULTS.some(function(f){return f.id===id})){
        var eng=m.engines[0],s=eng?spec(eng):null;
        var f={id:id,scope:"model",brands:[pp[0]],target:pp[1],kind:"panne",sev:"moyen",y0:m.y0,y1:m.y1,
          titre:b.name+" "+m.name+" — revue technique de plateforme",
          sym:"Contrôle ciblé sur ce modèle : électronique de bord, ouvrants, éclairage, sièges, freinage et trains roulants. Relever les défauts et le contexte gelé avant toute dépose.",
          pro:["Relever les défauts de tous les calculateurs","Contrôler 12 V, masses et courant de repos","Inspecter ouvrants, joints et infiltrations","Contrôler freinage, trains et géométrie","Vérifier éclairage, combiné et multimédia","Documenter et confirmer au VIN"],
          org:"Multiples selon domaine",dtc:s&&s.ev?["P0AA6","U0111"]:["P0562","U0101"],
          src:"Résolution de lacune · protocole atelier",dom:["elec12","portes","eclairage","siege","freinage","train"]};
        f.detail=detailFor(f,eng);f.q=quality(f);
        FAULTS.push(f);n=1;mark("faults");
      }
    }
  }else if(g.fix==="famfault"){
    var pp=g.arg.split("|"),b=B(pp[0]);
    if(b){
      var id="GEN-F-"+pp[0]+"-"+pp[1];
      if(!FAULTS.some(function(f){return f.id===id})){
        var eng=(EIX.byFam[pp[0]+"|"+pp[1]]||[])[0];
        if(eng){
          var s=spec(eng);
          var f={id:id,scope:"engine",brands:[pp[0]],target:eng.fam,kind:"panne",sev:"moyen",
            y0:eng.y0,y1:eng.y1,titre:b.name+" "+famL(eng)+" — contrôle famille moteur",
            sym:"Surveillance spécifique de la famille : distribution, lubrification, injection et dépollution selon énergie. Bruit à froid, voyant moteur, perte de puissance ou consommation anormale.",
            pro:["Lire les défauts moteur et le contexte gelé","Contrôler distribution (chaîne/courroie) et tension","Contrôler pression et qualité d'huile ou boucle LDR","Tester injection et dépollution selon énergie","Documenter et confirmer au VIN"],
            org:"Distribution, lubrification, injection, dépollution",
            dtc:s.ev?["P0AA6","P0C00"]:["P0016","P0521","P0087"],
            src:"Résolution de lacune · famille "+eng.famKey,dom:s.ev?["hv","thermique"]:["distribution","moteur","injection"]};
          f.detail=detailFor(f,eng);f.q=quality(f);
          FAULTS.push(f);n=1;mark("faults");
        }
      }
    }
  }else if(g.fix==="serv"){
    var id2="GEN-S-"+g.arg;
    if(!allRevs().some(function(r){return r.id===id2})){
      REVC.push({id:id2,brands:[g.arg],match:"",organ:"Liquide de frein DOT 4 + filtre habitacle",
        oldKm:60000,newKm:60000,oldMo:24,newMo:24,src:"Résolution de lacune · protocole atelier",
        note:"Double échéance km et calendaire, à confirmer au VIN.",y0:2006,y1:2027});
      n=1;mark("revs");
    }
  }else if(g.fix==="famserv"){
    var pp=g.arg.split("|"),b=B(pp[0]);
    if(b){
      var eng=(EIX.byFam[pp[0]+"|"+pp[1]]||[])[0];
      if(eng){
        var c=String(eng.code||"").toUpperCase(),kk=null;
        Object.keys(REVK).forEach(function(k){if(c.indexOf(k)===0)kk=k});
        if(kk){
          var v=REVK[kk],id3="GEN-R-"+pp[0]+"-"+kk;
          if(!allRevs().some(function(r){return r.id===id3})){
            REVC.push({id:id3,brands:[pp[0]],match:kk,organ:v[0],oldKm:v[1],newKm:v[2],oldMo:v[3],newMo:v[4],
              src:"Résolution de lacune · TSB famille "+kk,note:"Intervalle révisé appliqué à la famille "+kk+".",y0:2006,y1:2027});
            n=1;mark("revs");
          }
        }
      }
    }
  }else if(g.fix==="domain"){
    var id3="GEN-D-"+g.arg;
    if(!FAULTS.some(function(f){return f.id===id3})){
      var r=RULES.filter(function(x){return x.dom.indexOf(g.arg)>=0})[0];
      var f={id:id3,scope:"brand",brands:CAT.map(function(b){return b.id}),target:"",kind:"tsb",sev:"moyen",
        y0:2006,y1:2027,titre:(DM[g.arg]?DM[g.arg].n:g.arg)+" — protocole de contrôle transversal",
        sym:r?r.sym:"Contrôle du domaine à documenter selon symptômes constatés et conditions d'apparition.",
        pro:r?r.pro.slice():["Relever les défauts","Contrôler les organes du domaine","Appliquer la procédure constructeur"],
        org:r?r.org:"Selon domaine",dtc:r?r.dtc.slice():[],src:"Résolution de lacune · protocole atelier",dom:[g.arg]};
      f.detail=detailFor(f,null);f.q=quality(f);
      FAULTS.push(f);n=1;mark("faults");
    }
  }else if(g.fix==="amplify"){
    n=amplify(true);
  }else{
    showView("adm");
    setTimeout(function(){var f=$("aeB");if(f){f.scrollIntoView({behavior:"smooth",block:"center"});f.focus()}},220);
    toast("Complétez la fiche dans le tableau de bord","in");
    return 0;
  }
  reindex();
  return n;
}
function renderGaps(){
  var g=GAPS.length?GAPS:scanGaps();
  var c={brand:0,model:0,engine:0,fault:0,serv:0,domain:0};
  g.forEach(function(x){c[x.cat]=(c[x.cat]||0)+1});
  $("gapStats").innerHTML=[["Lacunes détectées",g.length,g.length?"am":"gr"],
    ["Marques / modèles",c.brand+c.model,"vi"],
    ["Motorisations / puissances",c.engine,"cy"],
    ["Pannes / entretien",c.fault+c.serv,"mg"]]
    .map(function(p){return '<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+nf(p[1])+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  $("bG").textContent=nf(g.length);
  var rows=gapFil?g.filter(function(x){return x.cat===gapFil}):g;
  $("gapSub").textContent=nf(rows.length)+" lacune(s) affichée(s) sur "+nf(g.length)+" · résolution appliquée comme mise à jour";
  var box=$("gapList");
  box.innerHTML="";
  if(!rows.length)box.innerHTML=ey("i-ok","Aucune lacune","La mégabase est complète sur les catégories contrôlées.");
  else rows.slice(0,160).forEach(function(x){
    var d=el("div","gap");
    var h=['<span class="gi k-'+(x.sev==="ba"?"rd":"am")+'"><svg class="i"><use href="#i-warn"/></svg></span>'];
    h.push('<div class="gb"><div class="gt">'+esc(x.t)+'</div><div class="mi">'+esc(x.d)+'</div>');
    h.push('<div class="fm"><span class="pl">'+esc(x.cat)+'</span></div></div>');
    h.push(canW()?'<button class="bt sm g" type="button"><svg class="i"><use href="#i-wrench"/></svg>Résoudre</button>':'<span class="pl si">lecture seule</span>');
    d.innerHTML=h.join("");
    var b=d.querySelector("button");
    if(b)b.onclick=function(){
      snapshot();
      var n=fixGap(x);
      if(n){
        GAPLOG.unshift({ts:Date.now(),t:x.t,n:n});
        while(GAPLOG.length>20)GAPLOG.pop();
        UPD.unshift({ts:Date.now(),src:"lacune : "+x.t,m:(x.cat==="brand"||x.cat==="model")?n:0,f:x.cat==="fault"?n:0});
        UPDMETA.last=Date.now();mark("meta");persist();
        scanGaps();audit();renderAudit();sync();renderDom();renderAll();
        toast("Lacune résolue · +"+n+" élément(s)","ok",undo);
      }else toast("Résolution manuelle requise","wa");
    };
    box.appendChild(d);
  });
  var lg=$("gapLog");
  lg.innerHTML=GAPLOG.length?GAPLOG.map(function(x){
    return '<div class="sv2"><span class="gr"><svg class="i"><use href="#i-check"/></svg></span><div style="flex:1;min-width:0">'+
      '<div style="font-weight:750;font-size:12.5px">'+esc(x.t)+'</div><div class="mi">'+dtT(x.ts)+' · +'+x.n+' élément(s)</div></div><span class="pl si">résolue</span></div>';
  }).join(""):'<div class="nt">Aucune résolution enregistrée.</div>';
}

/* ── amplification qualitative ── */
function amplify(force){
  var n=0;
  FAULTS.forEach(function(f){
    if(f.scope==="rule")return;
    var before=f.q||quality(f);
    var d=f.detail||{};
    var t=DET[(f.dom||[])[0]]||DET.moteur;
    if(!d.cond)d.cond=t.cond;
    if(!d.mes||!d.mes.length)d.mes=t.mes.slice();
    if(!d.ref)d.ref=f.org||t.ref;
    if(!d.ctrl||!d.ctrl.length)d.ctrl=t.ctrl.slice();
    if(!d.grav)d.grav=t.grav;
    if(!d.temps)d.temps=t.temps;
    if(!d.vin)d.vin=(f.kind==="rappel"||f.kind==="campagne")
      ?"Éligibilité à confirmer au VIN sur Rappel Conso / Safety Gate / NHTSA avant intervention"
      :"Bulletin applicable selon plage de production et code moteur";
    if(!d.mesure||!d.mesure.length){
      d.mesure=/diesel|bluehdi|tdi|dci|crdi/i.test(f.titre+" "+f.sym)
        ?["Pression rail écart ≤ 50 bar","ΔP FAP cohérent charge suie","Qualité AdBlue 32,5 % ± 0,7"]
        :/électrique|hv|batterie|charge/i.test(f.titre+" "+f.sym)
        ?["Isolement HV ≥ 500 Ω/V","Delta cellules ≤ 30 mV","Température pack ± 3 °C"]
        :["Écart compression ≤ 15 %","Pression huile ≥ 1,5 bar ralenti chaud","Compteurs ratés < 20 / 1000 tr"];
    }
    f.detail=d;
    if(!f.pro||f.pro.length<4){
      f.pro=(f.pro||[]).concat(t.ctrl).concat(["Confirmer au VIN puis documenter l'intervention"]);
      f.pro=uniq(f.pro).slice(0,7);
    }
    if(!f.dtc||!f.dtc.length){
      var r=RULES.filter(function(x){return x.dom.indexOf((f.dom||[])[0])>=0})[0];
      if(r&&r.dtc.length)f.dtc=r.dtc.slice(0,3);
    }
    if(f.sym&&f.sym.length<70)f.sym=f.sym+" Conditions : "+t.cond+". Gravité : "+t.grav+".";
    if(!f.org||f.org.length<12)f.org=t.ref;
    f.q=quality(f);
    f._h=null;
    if(force||f.q>before)n++;
  });
  if(n){mark("faults");UPDMETA.lastAmp=Date.now();mark("meta")}
  return n;
}

/* ── audit ── */
function audit(){
  var iss=[];
  function add(s,c,m){iss.push({sev:s,code:c,msg:m})}
  var eng=EIX.all,keys={},dup=0,orph=0,yf=0,fuelBad=0,thin=0;
  CAT.forEach(function(b){
    if(!b.models.length)add("ba","BRAND",b.name+" : aucun modèle");
    b.models.forEach(function(m){
      if(!m.engines.length)add("ba","MODEL",b.name+" "+m.name+" : aucun moteur");
      m.engines.forEach(function(e){
        var s=spec(e);
        if(!(e.hp>0))add("ba","HP",b.name+" "+m.name+" : puissance invalide");
        if(!FUEL[e.fuel]){fuelBad++;add("ba","FUEL",b.name+" "+m.name+" : énergie inconnue")}
        if(!s.ev&&!s.disp)add("wa","DISP",b.name+" "+m.name+" : cylindrée indéterminée");
        if(s.ev&&!s.kwh)add("wa","KWH",b.name+" "+m.name+" : capacité batterie manquante");
        if(e.y0<m.y0||e.y1>m.y1){yf++;add("wa","YEARS",b.name+" "+m.name+" : années hors production")}
        var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;
        if(keys[k]){dup++;add("wa","DUP","Doublon : "+b.name+" "+m.name)}
        keys[k]=1;
      });
    });
  });
  var bids={};CAT.forEach(function(b){bids[b.id]=1});
  FAULTS.forEach(function(f){
    if((f.q||0)<70)thin++;
    if(f.scope==="rule")return;
    if(!(f.brands||[]).some(function(b){return bids[b]})){add("wa","FB","Fiche "+f.id+" : marque inconnue");return}
    var h=0;
    if(f.scope==="engine"||f.scope==="power"){
      var t=slug(f.target);
      (f.brands||[]).forEach(function(b){
        (EIX.byFam[b+"|"+t]||[]).forEach(function(e){
          if(f.scope==="power"&&e.hp!==f.hpv)return;
          if(ov(f.y0,f.y1,e.y0,e.y1))h++;
        });
      });
    }else if(f.scope==="model"){
      (f.brands||[]).forEach(function(b){csv(f.target).forEach(function(m){h+=(EIX.byModel[b+"|"+m]||[]).length})});
    }else{
      (f.brands||[]).forEach(function(b){h+=(EIX.byBrand[b]||[]).length});
    }
    if(!h){orph++;add("wa","FO","Fiche orpheline : "+String(f.titre).slice(0,40))}
  });
  var cov={};
  FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1})});
  RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1})});
  RFT.forEach(function(t){cov[t[1]]=1});
  DOM.forEach(function(dd){if(!cov[dd[0]])add("wa","DG","Domaine non couvert : "+dd[1])});
  var rv=allRevs();
  rv.forEach(function(r){if(r.newKm<=0)add("ba","RK","Révision "+r.id+" : km invalide")});
  var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024}).length},0);
  var vc=eng.length?virts(eng[0]).length:0,gp=GAPS.length||scanGaps().length;
  var fuels={};eng.forEach(function(e){fuels[e.fuel]=1});
  var avgQ=FAULTS.length?Math.round(FAULTS.reduce(function(a,f){return a+(f.q||0)},0)/FAULTS.length):0;
  var checks=[
    ["Marques → modèles",CAT.every(function(b){return b.models.length>0}),CAT.length+" marques · "+CAT.reduce(function(a,b){return a+b.models.length},0)+" modèles"],
    ["Modèles → motorisations",CAT.every(function(b){return b.models.every(function(m){return m.engines.length>0})}),nf(eng.length)+" motorisations"],
    ["Énergies couvertes",Object.keys(fuels).length>=5,Object.keys(fuels).map(function(f){return FUEL[f]}).join(", ")],
    ["Couverture 2006 → 2027",eng.some(function(e){return e.y0<=2006})&&eng.some(function(e){return e.y1>=2027}),"plage complète"],
    ["Millésimes 2024+",n24>=40,n24+" modèles dès 2024"],
    ["Renfort par puissance",vc>0,vc+" fiches / motorisation"],
    ["Détail moyen des fiches",avgQ>=80,avgQ+" % · "+thin+" fiche(s) sous 70 %"],
    ["Stockage haute capacité",Store.idb()||CAP.size>0,Store.idb()?"IndexedDB actif":"repli compressé "+bytes(CAP.size)],
    ["Lacunes résiduelles",gp===0,gp+" lacune(s)"],
    ["Années moteur ⊂ production",yf===0,yf?yf+" dépassement(s)":"plages incluses"],
    ["Énergies valides",fuelBad===0,fuelBad?fuelBad+" invalide(s)":"toutes reconnues"],
    ["Unicité des motorisations",dup===0,dup?dup+" doublon(s)":"aucun doublon"],
    ["Fiches corrélées",orph===0,orph?orph+" orpheline(s)":"toutes corrélées"],
    ["Couverture 29 domaines",Object.keys(cov).length===DOM.length,Object.keys(cov).length+"/"+DOM.length],
    ["Intervalles révisés",rv.length>20,nf(rv.length)+" révisions km + mois"],
    ["Dictionnaire DTC",Object.keys(DTC).length>50,Object.keys(DTC).length+" définitions"],
    ["Recherche sans accent",norm("Škoda")==="skoda"&&norm("Citroën")==="citroen","Škoda → skoda"]
  ];
  var bad=iss.filter(function(i){return i.sev==="ba"}).length;
  var warn=iss.filter(function(i){return i.sev==="wa"}).length;
  var tot=Math.max(1,eng.length+FAULTS.length+rv.length);
  AUDIT={issues:iss,checks:checks,score:clamp(Math.round(100-((bad*6+warn*1.1)/tot)*100),0,100),bad:bad,warn:warn,n:tot,avgQ:avgQ};
  return AUDIT;
}
function renderAudit(){
  var a=AUDIT||audit();
  $("gVal").style.strokeDashoffset=String(314-314*a.score/100);
  $("gTxt").textContent=a.score+"%";
  $("nInt").textContent=a.score+"%";
  $("chI").className="ch "+(a.bad?"ba":(a.warn?"wa":"ok"));
  $("aStats").innerHTML=[["Contrôles réussis",a.checks.filter(function(x){return x[1]}).length+"/"+a.checks.length,"gr"],
    ["Bloquantes",a.bad,"rd"],["Avertissements",a.warn,"am"],["Détail moyen",a.avgQ+" %","cy"]]
    .map(function(p){return '<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+p[1]+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  $("aChecks").innerHTML=a.checks.map(function(c){
    return '<div class="dsc"><div class="dsc-b" style="display:flex;align-items:center;gap:10px;padding:10px 12px">'+
      '<svg class="i" style="width:17px;height:17px;color:'+(c[1]?"var(--gr)":"var(--am)")+'"><use href="#'+(c[1]?"i-check":"i-warn")+'"/></svg>'+
      '<div style="flex:1;min-width:0"><b style="font-size:13px">'+esc(c[0])+'</b><div class="mi">'+esc(c[2])+'</div></div>'+
      '<span class="pl" style="color:'+(c[1]?"var(--gr)":"var(--am)")+'">'+(c[1]?"CONFORME":"À CORRIGER")+'</span></div></div>';
  }).join("");
  $("aIssues").innerHTML=!a.issues.length?'<div class="nt ok"><b>Mégabase intègre.</b> Toutes les corrélations sont vérifiées.</div>':
    '<div class="dsc"><div class="dsc-h">'+nf(a.issues.length)+' observation(s)</div><div class="dsc-b" style="max-height:300px;overflow-y:auto;padding:0">'+
    a.issues.slice(0,150).map(function(i){
      return '<div style="padding:7px 12px;border-bottom:1px solid var(--ln2);font-size:12.3px;display:flex;gap:8px">'+
        '<span class="pl '+(i.sev==="ba"?"sc":"se")+'" style="flex:none">'+i.code+'</span><span style="color:var(--m1)">'+esc(i.msg)+'</span></div>';
    }).join("")+'</div></div>';
}
function autoRepair(){
  if(!canW()){toast("Mode administrateur requis","ba");return}
  snapshot();
  var n=0,seen={};
  CAT.forEach(function(b){
    b.models.forEach(function(m){
      m.engines=m.engines.filter(function(e){
        if(e.y0<m.y0||e.y1>m.y1){e.y0=Math.max(e.y0,m.y0);e.y1=Math.min(e.y1,m.y1);n++}
        var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1],s=spec(e);
        if(!s.ev&&!s.disp&&fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n++}
        e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");
        var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;
        if(seen[k]){n++;return false}
        seen[k]=1;return true;
      });
    });
  });
  n+=amplify(false);
  mark("cat");mark("faults");
  reindex();scanGaps();persist();audit();renderAudit();sync();renderDom();renderAll();
  toast(n?n+" correction(s) appliquée(s)":"Aucune correction nécessaire",n?"ok":"in",n?undo:null);
}

/* ── drawer fiche amplifiée ── */
function openDw(){
  $("scrim").classList.add("on");$("drawer").classList.add("on");
  $("drawer").setAttribute("aria-hidden","false");$("dwX").focus();
}
function closeDw(){
  $("drawer").classList.remove("on");$("drawer").setAttribute("aria-hidden","true");
  if(!$("notifDw").classList.contains("on"))$("scrim").classList.remove("on");
}
function sec(icon,title,body){
  return '<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#'+icon+'"/></svg>'+esc(title)+'</div><div class="dsc-b">'+body+'</div></div>';
}
function openF(f){
  var eng=EIX.all.filter(function(e){return hits(f,e)});
  var note=NOTES[f.id]||{};
  var d=detailFor(f,eng[0]||null);
  $("dwT").textContent=f.titre;
  $("dwS").innerHTML='<span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+'</span> <span class="pl '+SCL[f.sev]+'">'+
    SEV[f.sev].n+'</span> <span class="pl">'+f.y0+'–'+f.y1+'</span> '+qBadge(f);
  $("dwI").className="si "+(f.sev==="critique"?"k-rd":(f.sev==="eleve"?"k-am":"k-vi"));
  var g={};
  eng.slice(0,300).forEach(function(e){
    var k=e.brandName+" "+e.modelName;
    if(!g[k])g[k]=[];
    g[k].push(FUEL[e.fuel]+" "+famL(e)+" "+e.hp+" ch");
  });
  var h=[];
  h.push(sec("i-grid","Domaines de défaillance",'<div class="fm" style="margin:0">'+(domPills(f)||"—")+'</div>'));
  h.push(sec("i-warn","Symptômes constatés",esc(f.sym||"—")));
  h.push(sec("i-gauge","Conditions d'apparition",esc(d.cond)));
  h.push(sec("i-brain","Protocole de diagnostic",'<ol class="pt">'+f.pro.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+'</ol>'));
  h.push(sec("i-align","Mesures &amp; tolérances",'<ul style="margin:0;padding-left:18px">'+
    d.mes.concat(d.mesure||[]).map(function(m){return "<li>"+esc(m)+"</li>"}).join("")+'</ul>'));
  h.push(sec("i-wrench","Organes / pièces",esc(f.org||d.ref)));
  h.push(sec("i-list","Contrôles clés",'<ul style="margin:0;padding-left:18px">'+
    d.ctrl.map(function(m){return "<li>"+esc(m)+"</li>"}).join("")+'</ul>'));
  h.push(sec("i-clock","Gravité &amp; temps",'<b style="color:var(--rd)">'+esc(d.grav)+'</b><div class="mi" style="margin-top:4px">Temps atelier indicatif : '+esc(d.temps)+'</div>'));
  if(f.dtc&&f.dtc.length){
    h.push(sec("i-bolt","Codes DTC &amp; définitions",f.dtc.map(function(c){
      var dd=DTC[c];
      var s='<div style="margin-bottom:9px"><span class="dtc">'+esc(c)+'</span> <b>'+(dd?esc(dd[0]):"Code corrélé")+'</b>';
      if(dd)s+='<div class="mi" style="margin-top:3px">Causes : '+esc(dd[1])+'<br>Contrôle : '+esc(dd[2])+'</div>';
      return s+'</div>';
    }).join("")));
  }
  var veh=f.scope==="rule"?'<span class="mi">Protocole transversal — actif selon l\'énergie et la technologie réelles du moteur sélectionné.</span>'
    :f.scope==="power"?'<span class="mi">Fiche corrélée à la puissance exacte '+f.hpv+' ch.</span>'
    :Object.keys(g).length?Object.keys(g).slice(0,80).map(function(k){
      return '<div style="margin-bottom:8px"><b style="font-size:12.5px">'+esc(k)+'</b><div class="mi">'+esc(g[k].slice(0,6).join(" · "))+'</div></div>';
    }).join(""):'<span class="mi">Portée marque — s\'applique à toute la gamme.</span>';
  h.push(sec("i-car","Véhicules corrélés ("+nf(eng.length)+")",'<div style="max-height:190px;overflow-y:auto">'+veh+'</div>'));
  h.push(sec("i-shield","Portée campagne / bulletin",esc(d.vin)+'<div class="nt wa" style="margin-top:9px;font-size:12px"><b>'+esc(f.src)+'</b><br>Confirmez l\'éligibilité au <b>VIN</b> sur la source officielle avant intervention.</div>'));
  h.push(sec("i-save","Note d'atelier "+(canW()?"":"— lecture seule"),
    '<textarea class="ct" id="dwNote" rows="3"'+(canW()?"":" disabled")+' placeholder="Observations, mesures, référence pièces…">'+esc(note.txt||"")+'</textarea>'));
  $("dwB").innerHTML=h.join("");
  $("dwF").innerHTML="";
  function mk(c,i,t,fn,dis){
    var b=el("button","bt "+c,'<svg class="i"><use href="#'+i+'"/></svg>'+t);
    b.type="button";b.onclick=fn;if(dis)b.disabled=true;
    $("dwF").appendChild(b);
  }
  mk(note.done?"":"g","i-check",note.done?"Marquer non traitée":"Marquer traitée",function(){
    NOTES[f.id]=Object.assign({},NOTES[f.id],{done:!note.done});
    saveAux();renderAll();openF(f);
  },!canW());
  mk("","i-save","Enregistrer la note",function(){
    NOTES[f.id]=Object.assign({},NOTES[f.id],{txt:$("dwNote").value});
    saveAux();renderAll();toast("Note enregistrée","ok");
  },!canW());
  mk("","i-copy","Copier la fiche",function(){
    var t=[f.titre,KIND[f.kind]+" · "+SEV[f.sev].n+" · "+f.y0+"-"+f.y1,"Source : "+f.src,
      "Symptômes : "+f.sym,"Conditions : "+d.cond,"Protocole :",
      f.pro.map(function(p,i){return (i+1)+") "+p}).join("\n"),
      "Mesures : "+d.mes.concat(d.mesure||[]).join(" | "),
      "Organes : "+(f.org||d.ref),"Contrôles : "+d.ctrl.join(" | "),
      "Gravité : "+d.grav+" · Temps : "+d.temps,"DTC : "+(f.dtc||[]).join(", "),
      "Portée : "+d.vin].join("\n");
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast("Fiche complète copiée","ok")},function(){toast("Copie indisponible","wa")});
    else toast("Copie indisponible","wa");
  });
  if(canW()&&!f.virt)mk("r","i-trash","Supprimer",function(){
    var i=-1;FAULTS.forEach(function(x,j){if(x.id===f.id)i=j});
    if(i<0)return;
    snapshot();
    var rm=FAULTS.splice(i,1)[0];
    mark("faults");reindex();persist();closeDw();audit();renderDom();renderAll();
    toast("Fiche supprimée","wa",function(){
      FAULTS.splice(i,0,rm);mark("faults");reindex();persist();audit();renderDom();renderAll();
    });
  });
  openDw();
}
function pending(){return TIERS.filter(function(t){return t.status==="pending"})}
function renderBell(){
  var un=NOTIF.filter(function(x){return !x.read}).length+pending().length,b=$("bellN");
  if(un>0){b.style.display="grid";b.textContent=un>99?"99+":un}else b.style.display="none";
  $("bA").textContent=pending().length;
  $("nfS").textContent=pending().length+" demande(s) en attente · "+NOTIF.filter(function(x){return !x.read}).length+" non lue(s)";
}
function renderNf(){
  var box=$("nfList"),items=[];
  pending().forEach(function(t){items.push({type:"req",txt:"Demande d'accès de "+t.name,meta:dtT(t.ts),ts:t.ts,read:false,go:true})});
  NOTIF.forEach(function(n){items.push(n)});
  items.sort(function(a,b){return b.ts-a.ts});
  if(!items.length){box.innerHTML=ey("i-bell","Aucune notification","Les demandes d'accès, diffusions et mises à jour apparaîtront ici.");return}
  box.innerHTML="";
  items.slice(0,50).forEach(function(n){
    var ic=n.type==="req"?["k-am","i-user"]:n.type==="grant"?["k-gr","i-unlock"]:
      n.type==="revoke"?["k-rd","i-ban"]:n.type==="diff"?["k-te","i-send"]:
      n.type==="update"?["k-mg","i-refresh"]:n.type==="pw"?["k-te","i-key"]:["k-cy","i-info"];
    var d=el("div","ni"+(n.read?"":" un"));
    d.innerHTML='<span class="nc '+ic[0]+'"><svg class="i"><use href="#'+ic[1]+'"/></svg></span><div class="nb"><div class="nt2">'+
      esc(n.txt)+'</div><div class="nd">'+esc(n.meta||dtT(n.ts))+'</div></div>'+
      (n.go?'<button class="bt sm t" type="button">Ouvrir</button>':'');
    var g=d.querySelector("button");
    if(g)g.onclick=function(){closeNf();if(canW())showView("adm");else toast("Réservé à l'administrateur","ba")};
    box.appendChild(d);
  });
}
function openNf(){
  renderNf();$("scrim").classList.add("on");$("notifDw").classList.add("on");
  $("notifDw").setAttribute("aria-hidden","false");$("nfX").focus();
}
function closeNf(){
  $("notifDw").classList.remove("on");$("notifDw").setAttribute("aria-hidden","true");
  if(!$("drawer").classList.contains("on"))$("scrim").classList.remove("on");
}

/* ── tiers ── */
function tierByName(n){var s=norm(n);return TIERS.filter(function(t){return norm(t.name)===s})[0]}
var STN={pending:"En attente",granted:"Autorisé",revoked:"Révoqué"};
function tierLogin(name,pwd){
  var n=String(name||"").trim().replace(/\s+/g," "),er=$("tErr");
  if(!/^[A-Za-zÀ-ÿ' -]{2,24}$/.test(n)){er.textContent="Indiquez un prénom valide (2 à 24 lettres).";er.style.display="block";return}
  if(pwd!==tierPw()){er.textContent="Mot de passe tiers incorrect. Contactez l'administrateur.";er.style.display="block";return}
  er.style.display="none";
  var t=tierByName(n);
  if(!t){t={id:"T"+Date.now().toString(36).toUpperCase(),name:n,ts:Date.now(),status:"pending",history:[]};TIERS.unshift(t)}
  if(t.status!=="granted"){t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"demande d'accès"})}
  else{t.last=Date.now();t.history.push({ts:Date.now(),a:"connexion"})}
  saveAcc();waitName=t.name;
  if(t.status==="pending"){
    notify("req","Demande d'accès de "+t.name,"mot de passe tiers validé");
    renderWait();renderBell();
    toast("Demande envoyée à l'administrateur","te");
  }else{
    var p=$("tPwd");if(p)p.value="";
    K.unlock("tier",t.name);
  }
}
function renderWait(){
  var t=tierByName(waitName||""),W=$("lWait"),C=$("lChoose");
  if(!t){W.style.display="none";C.style.display="";return}
  W.style.display="";C.style.display="none";
  $("wRing").className="wrg s-"+t.status;
  $("wIcon").innerHTML='<use href="#'+(t.status==="granted"?"i-unlock":t.status==="pending"?"i-hour":"i-ban")+'"/>';
  $("wTitle").textContent={pending:"Demande en attente de validation",granted:"Accès autorisé",revoked:"Accès révoqué"}[t.status];
  $("wMsg").textContent={
    pending:"L'administrateur a reçu votre demande. La réponse arrive en temps réel sur cet appareil.",
    granted:"Votre accès tiers est actif : consultation complète en lecture seule, mises à jour diffusées incluses.",
    revoked:"L'administrateur a révoqué cet accès. Vous pouvez déposer une nouvelle demande."}[t.status];
  $("wName").querySelector("b").textContent=t.name;
  $("wId").querySelector("b").textContent=t.id;
  $("wNote").innerHTML="<b>Statut :</b> "+STN[t.status]+" · <b>Demande :</b> "+dtT(t.ts)+
    (t.decidedAt?" · <b>Décision :</b> "+dtT(t.decidedAt):"")+
    ".<br>Le tiers ne peut ni modifier la base, ni importer, ni exporter, ni lancer de mise à jour.";
  var act=$("wAct");
  act.innerHTML="";
  if(t.status==="granted"){
    var b=el("button","bt t",'<svg class="i"><use href="#i-unlock"/></svg>Entrer en mode tiers');
    b.type="button";
    b.onclick=function(){var p=$("tPwd");if(p)p.value="";K.unlock("tier",t.name)};
    act.appendChild(b);
  }
  if(t.status==="pending"){
    var c=el("button","bt",'<svg class="i"><use href="#i-x"/></svg>Annuler ma demande');
    c.type="button";
    c.onclick=function(){
      TIERS=TIERS.filter(function(x){return x.id!==t.id});
      saveAcc();waitName="";renderWait();renderBell();toast("Demande annulée","in");
    };
    act.appendChild(c);
  }
  if(t.status==="revoked"){
    var d=el("button","bt t",'<svg class="i"><use href="#i-send"/></svg>Nouvelle demande');
    d.type="button";
    d.onclick=function(){
      t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"nouvelle demande"});
      saveAcc();notify("req","Nouvelle demande de "+t.name,"");renderWait();renderBell();
    };
    act.appendChild(d);
  }
}
function setTier(id,status){
  if(!canW())return;
  var t=TIERS.filter(function(x){return x.id===id})[0];
  if(!t)return;
  var prev=t.status;
  t.status=status;t.decidedAt=Date.now();
  t.history.push({ts:Date.now(),a:status,by:"admin"});
  saveAcc();
  var lbl={granted:"Accès accordé à",revoked:"Accès révoqué à",pending:"Demande remise en attente pour"}[status];
  notify(status==="granted"?"grant":"revoke",lbl+" "+t.name,"");
  renderTiers();renderBell();
  if(!ROLE&&waitName===t.name)renderWait();
  toast(lbl+" "+t.name,status==="granted"?"ok":"wa",function(){
    t.status=prev;saveAcc();renderTiers();renderBell();if(!ROLE)renderWait();
  });
}
function renderTiers(){
  if(!canW())return;
  var q=norm($("tiersQ").value);
  var rows=TIERS.slice().sort(function(a,b){
    if(a.status==="pending"&&b.status!=="pending")return -1;
    if(b.status==="pending"&&a.status!=="pending")return 1;
    return (b.last||b.ts)-(a.last||a.ts);
  });
  if(q)rows=rows.filter(function(t){return norm(t.name).indexOf(q)>=0});
  var g=TIERS.filter(function(t){return t.status==="granted"}).length;
  var r=TIERS.filter(function(t){return t.status==="revoked"}).length;
  var p=pending().length;
  $("tiersStats").innerHTML=[["En attente",p,p?"am":"gr"],["Autorisés",g,"gr"],["Révoqués",r,"rd"],["Mot de passe",tierPw(),"te"]]
    .map(function(x){return '<div class="st"><div class="sv" style="font-size:19px;color:var(--'+x[2]+')">'+esc(String(x[1]))+'</div><div class="sl">'+x[0]+'</div></div>'}).join("");
  $("tiersSub").textContent=TIERS.length+" tiers · "+p+" demande(s) en attente · autorisation et révocation temps réel";
  $("pwCur").value=tierPw();
  var box=$("tiersList");
  box.innerHTML="";
  if(!rows.length){box.innerHTML=ey("i-users","Aucun tiers","Les demandes d'accès apparaissent ici en temps réel avec le prénom du demandeur.");return}
  rows.forEach(function(t){
    var d=el("div","tc "+t.status);
    var h=[];
    h.push('<div class="th"><span class="av">'+esc((t.name||"?").slice(0,2).toUpperCase())+'</span>');
    h.push('<div style="flex:1;min-width:0"><h3 style="font-size:15px">'+esc(t.name)+'</h3><div class="mi">Demande '+dtT(t.ts));
    if(t.last)h.push(' · dernière connexion '+dtT(t.last));
    if(BCAST)h.push(' · diffusion v'+BCAST.version);
    h.push('</div></div><span class="pl '+(t.status==="granted"?"si":t.status==="pending"?"se":"sc")+'">'+STN[t.status]+'</span></div>');
    h.push('<div class="tac"><button class="bt sm g" type="button" data-a="granted"'+(t.status==="granted"?" disabled":"")+'><svg class="i"><use href="#i-unlock"/></svg>Autoriser</button>');
    h.push('<button class="bt sm r" type="button" data-a="revoked"'+(t.status==="revoked"?" disabled":"")+'><svg class="i"><use href="#i-ban"/></svg>Révoquer</button>');
    h.push('<span class="sp"></span><button class="bt sm r" type="button" data-a="del"><svg class="i"><use href="#i-trash"/></svg></button></div>');
    if(t.history.length){
      h.push('<div class="thi">'+t.history.slice(-4).map(function(x){
        return "<div>"+dtT(x.ts)+" — "+esc(x.a)+(x.by?" par "+esc(x.by):"")+"</div>";
      }).join("")+'</div>');
    }
    d.innerHTML=h.join("");
    [].forEach.call(d.querySelectorAll("[data-a]"),function(b){
      b.onclick=function(){
        var a=b.dataset.a;
        if(a==="del"){
          var i=TIERS.indexOf(t);
          var rm=TIERS.splice(i,1)[0];
          saveAcc();renderTiers();renderBell();if(!ROLE)renderWait();
          toast("Tiers supprimé","wa",function(){TIERS.splice(i,0,rm);saveAcc();renderTiers();renderBell()});
        }else setTier(t.id,a);
      };
    });
    box.appendChild(d);
  });
}

/* ── rôle / session ── */
function applyRole(){
  var chip=$("chR");
  if(ROLE==="admin"){chip.className="ch ok";$("nRole").textContent="ADMIN";$("exitB").querySelector("span").textContent="Verrouiller"}
  else if(ROLE==="tier"){chip.className="ch te";$("nRole").textContent="TIERS · "+(TIER||"");$("exitB").querySelector("span").textContent="Quitter"}
  else{chip.className="ch";$("nRole").textContent="—"}
  $("tbAdm").classList.toggle("hid",ROLE!=="admin");
  $("roB").style.display=ROLE==="tier"?"flex":"none";
  var w=!canW();
  ["bSave","bUpdMan","bExp","bWipe","bClearN","bRepair","bRevAllT","bPwSet","bGapFix","bCatLoad","bCast","bAmp","bStoreOpt","bStorePersist"]
    .forEach(function(id){var b=$(id);if(b)b.disabled=w});
  [].forEach.call(document.querySelectorAll("#addEng button[type=submit],#addF button[type=submit],#addRev button[type=submit]"),function(b){b.disabled=w});
  if(ROLE!=="admin"&&$("v-adm").classList.contains("on"))showView("diag");
}
function afterEnter(){
  applyRole();
  if(ROLE==="admin"){
    var t=Date.now()+30*60*1000;
    $("admExp").textContent=new Date(t).toLocaleTimeString("fr-FR");
    clearTimeout(admTimer);
    admTimer=setTimeout(function(){K.lock();toast("Session administrateur expirée","wa")},30*60*1000);
    maybeMaint15();
  }else clearTimeout(admTimer);
  if(ROLE==="tier")applyPendingBroadcast();
  safe(function(){sync();renderDom();renderAll();renderBell()},"rendu");
  toast(ROLE==="admin"?"Session administrateur ouverte (30 min)":"Mode tiers — lecture seule",ROLE==="admin"?"ok":"te");
  maybeAutoUpdate();
}
window.addEventListener("kf:unlock",function(e){ROLE=e.detail.role;TIER=e.detail.tier||null;waitName="";afterEnter()});
window.addEventListener("kf:lock",function(){
  ROLE=null;TIER=null;clearTimeout(admTimer);applyRole();
  if(K.clearAdmin)K.clearAdmin();
  safe(renderLaunch,"accueil");
});
window.addEventListener("kf:tierlogin",function(e){safe(function(){tierLogin(e.detail.name,e.detail.pwd)},"demande tiers")});
function live(){
  loadAcc();loadNf();renderBell();
  if(ROLE==="tier"){
    var t=tierByName(TIER||"");
    if(!t||t.status!=="granted"){K.lock();toast("Accès tiers révoqué par l'administrateur","wa");return}
    if(tierPw()!==window.__pwSeen){window.__pwSeen=tierPw();K.lock();toast("Mot de passe tiers modifié — reconnectez-vous","wa");return}
    applyPendingBroadcast();
  }
  if(!ROLE&&waitName)safe(renderWait,"attente");
  if(ROLE==="admin")safe(renderTiers,"tiers");
}

/* ── tableau de bord admin ── */
function renderStore(){
  var box=$("storeStats");
  if(!box)return;
  var pct=CAP.quota?Math.round(CAP.usage/CAP.quota*100):0;
  $("storeStats").innerHTML=[
    ["Moteur",Store.idb()?"IndexedDB":"Repli compressé",Store.idb()?"gr":"am"],
    ["Occupé",bytes(CAP.usage||CAP.size),"cy"],
    ["Disponible",CAP.quota?bytes(CAP.quota):"n.c.","vi"],
    ["Persistant",CAP.persist?"oui":"non",CAP.persist?"gr":"am"]
  ].map(function(p){return '<div class="st"><div class="sv" style="font-size:17px;color:var(--'+p[2]+')">'+esc(String(p[1]))+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  var bar=$("storeBar");
  if(bar)bar.style.width=clamp(pct,1,100)+"%";
  var info=$("storeInfo");
  if(info)info.textContent=(Store.idb()?"IndexedDB haute capacité":"Repli localStorage compressé LZW")+
    " · base "+nf(EIX.all.length)+" motorisations / "+nf(FAULTS.length)+" fiches · "+pct+" % du quota";
}
function renderAdm(){
  if(!canW())return;
  $("admStats").innerHTML=[["Motorisations",nf(EIX.all.length),"cy"],["Fiches",nf(FAULTS.length),"am"],
    ["Détail moyen",(AUDIT?AUDIT.avgQ:0)+" %","gr"],["Révisions",nf(allRevs().length),"mg"]]
    .map(function(p){return '<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+p[1]+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  renderTiers();renderStore();
  $("tgAuto").setAttribute("aria-pressed",String(!!UPDMETA.auto));
  var days=UPDMETA.last?Math.floor((Date.now()-UPDMETA.last)/86400000):null;
  var md=UPDMETA.lastMaint?Math.floor((Date.now()-UPDMETA.lastMaint)/86400000):null;
  $("updSub").textContent="Manuelle admin · auto 30 j (base) · auto 15 j (entretien + découvertes + amplification) · diffusion aux tiers";
  $("updStats").innerHTML=[
    ["Dernière base",UPDMETA.last?dtT(UPDMETA.last):"jamais","mg"],
    ["Âge base",days===null?"—":days+" j",days!==null&&days>=30?"am":"gr"],
    ["Plan entretien",md===null?"jamais":md+" j",md!==null&&md>=15?"am":"gr"],
    ["Diffusion",BCAST?("v"+BCAST.version+" · "+dtT(BCAST.ts)):"aucune",BCAST?"te":"cy"]
  ].map(function(p){return '<div class="st"><div class="sv" style="font-size:16px;color:var(--'+p[2]+')">'+esc(String(p[1]))+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  $("updLog").innerHTML=UPD.length?UPD.slice(0,8).map(function(u){
    return '<div class="sv2"><span class="gr"><svg class="i"><use href="#i-clock"/></svg></span><div style="flex:1;min-width:0">'+
      '<div style="font-weight:750;font-size:12.5px">'+esc(u.src)+'</div><div class="mi">'+dtT(u.ts)+" · +"+u.m+" mot. · +"+u.f+' fiches</div></div><span class="pl si">intégrée</span></div>';
  }).join(""):'<div class="nt">Aucune intégration. La base livrée est complète et hors ligne.</div>';
  $("nUpd").textContent=UPDMETA.last?dtT(UPDMETA.last).split(" ")[0]:"—";
  var cb=$("bCast");
  if(cb)cb.disabled=!canW()||!(ADDED.cat.length||ADDED.faults.length||ADDED.revs.length);
}
function ovlOn(on){
  $("ovl").classList.toggle("on",on);
  if(on){$("ovLog").innerHTML="";$("ovRes").innerHTML="";$("ovX").style.display="none";$("ovBar").style.width="0%"}
}
function olog(m,c){
  var l=$("ovLog"),d=el("div","l"+(c||"i"),"["+new Date().toLocaleTimeString("fr-FR")+"] "+esc(m));
  l.appendChild(d);l.scrollTop=l.scrollHeight;
}
function ostep(p,d){
  $("ovBar").style.width=clamp(p,0,100)+"%";
  $("ovPct").textContent=Math.round(clamp(p,0,100))+" %";
  $("ovDet").textContent=d;
  $("ovStep").textContent="Étape "+clamp(Math.ceil(p/11),1,9)+"/9";
}
function fGuess(f){
  var t=norm(f);
  if(/electrique|ev\b/.test(t))return"EV";
  if(/phev|e hybrid|dm i|4xe|erev/.test(t))return"P";
  if(/hybrid|hybride|mhev|e tech|e power/.test(t))return"H";
  if(/diesel|tdi|hdi|dci|crdi|multijet|jtd|ecoblue|cdi/.test(t))return"D";
  return"E";
}
function pYears(v){
  var s=String(v||""),m=s.match(/(20\d{2})\s*[-–/]\s*(20\d{2})/);
  if(m)return[+m[1],+m[2]];
  var o=s.match(/(20\d{2})/);
  return o?[+o[1],+o[1]]:[2006,2027];
}
function fom(bn,mn,y0,y1){
  var bid=slug(bn),b=B(bid);
  if(!b){b={id:bid,name:bn,country:"—",models:[]};CAT.push(b);mark("cat")}
  var m=null;
  b.models.forEach(function(x){if(slug(x.name)===slug(mn))m=x});
  if(!m){
    m={id:bid+"-"+slug(mn),name:mn,y0:y0,y1:y1,seg:"Importé",brand:bid,brandName:b.name,engines:[]};
    b.models.push(m);mark("cat");
  }
  m.y0=Math.min(m.y0,y0);m.y1=Math.max(m.y1,y1);
  return{b:b,m:m};
}
function addEngTo(m,b,fam,hp,code,fuel,y0,y1,tech,dispO){
  var gk=slug(fam)+(fuel==="EV"?"|"+(dispO||""):"");
  var ex=null;
  m.engines.forEach(function(e){if(e.gk===gk&&e.hp===hp)ex=e});
  if(ex)return"none";
  var e={key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+m.engines.length,fam:fam,famKey:slug(fam),
    hp:hp,code:code||"—",fuel:FUEL[fuel]?fuel:"E",y0:y0,y1:y1,tech:tech||"",brand:b.id,
    brandName:b.name,model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1};
  if(dispO&&e.fuel==="EV"&&!/kWh/i.test(e.tech))e.tech=(e.tech?e.tech+" · ":"")+dispO+" kWh";
  var s=spec(e);
  e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");
  e.disp=s.ev?s.kwh:s.disp;
  m.engines.push(e);mark("cat");
  return"add";
}
function ingest(data){
  var add=0,fa=0,rv=0;
  function pv(v){
    var bn=v.marque||v.brand||v.brandName,mn=v.modele||v.model||v.modelName;
    if(!bn||!mn)return;
    var my=pYears(v.annee||v.years||v.year),o=fom(bn,mn,my[0],my[1]);
    var hp=parseInt((String(v.puissance||v.hp||v.power||"").match(/\d+/)||[])[0]||"0",10);
    var fam=v.motorisation||v.fam||v.motor||"Motorisation";
    if(addEngTo(o.m,o.b,fam,hp,v.codeMoteur||v.code||"—",v.typeCarburant||v.fuel||fGuess(fam),
      my[0],my[1],v.tech||v.notes||"",v.disp||v.battery)==="add")add++;
  }
  function pf(f){
    if(!f||!(f.titre||f.title))return;
    var id=f.id||"IMP-F-"+slug(f.titre||f.title).slice(0,40)+"-"+Math.random().toString(36).slice(2,6);
    if(FAULTS.some(function(x){return x.id===id}))return;
    var dom=(Array.isArray(f.dom)?f.dom:csv(f.dom)).filter(function(d){return DM[d]});
    var o={id:id,scope:["engine","model","brand","power"].indexOf(f.scope)>=0?f.scope:"brand",
      hpv:f.hpv||0,brands:(f.brands||[slug(f.marque||f.brand||"")]).filter(Boolean),
      target:f.target||f.fam||f.modele||"",kind:KIND[f.kind]?f.kind:"panne",
      sev:SEV[f.sev]?f.sev:"moyen",y0:f.y0||2006,y1:f.y1||2027,titre:f.titre||f.title,
      sym:f.sym||f.detail||"",pro:Array.isArray(f.pro)?f.pro:String(f.pro||"Contrôle constructeur").split("|"),
      org:f.org||"",dtc:Array.isArray(f.dtc)?f.dtc:csv(f.dtc),src:f.src||f.source||"Import",
      dom:dom.length?dom:["moteur"]};
    o.detail=detailFor(o,null);o.q=quality(o);
    FAULTS.push(o);fa++;mark("faults");
  }
  function pr(r){
    if(!r||!r.organ||!r.newKm)return;
    var id=r.id||"IMP-R-"+slug(r.organ).slice(0,40);
    if(allRevs().some(function(x){return x.id===id}))return;
    REVC.push({id:id,brands:(r.brands||[]).map(slug).filter(Boolean),match:r.match||"",organ:r.organ,
      oldKm:+r.oldKm||0,newKm:+r.newKm,oldMo:+r.oldMo||0,newMo:+r.newMo||0,src:r.src||"Import",
      note:r.note||"",y0:2006,y1:2027});
    rv++;mark("revs");
  }
  if(Array.isArray(data)){
    data.forEach(function(x){
      if(x&&x.organ&&x.newKm)pr(x);
      else if(x&&(x.titre||x.title))pf(x);
      else pv(x);
    });
  }else if(data&&typeof data==="object"){
    ["vehicles","customs","modelsExtra"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pv)});
    ["faults","experts","recalls","tsb"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pf)});
    ["revisions","revsCustom"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pr)});
    if(Array.isArray(data.cat)){
      data.cat.forEach(function(b){
        if(Array.isArray(b)&&b.length>=4&&typeof b[3]==="string"){
          var nb={id:b[0],name:b[1],country:b[2]||"—",models:[]};
          nb.models=parseDSL(b[3],nb);
          var ex=B(nb.id);
          if(!ex&&nb.models.length){CAT.push(nb);add+=nb.models.reduce(function(a,m){return a+m.engines.length},0);mark("cat")}
          else if(ex){
            nb.models.forEach(function(m){
              var o=fom(ex.name,m.name,m.y0,m.y1);
              m.engines.forEach(function(e){
                if(addEngTo(o.m,o.b,e.fam,e.hp,e.code,e.fuel,e.y0,e.y1,e.tech)==="add")add++;
              });
            });
          }
        }else if(b&&b.models&&b.name){
          b.models.forEach(function(m){
            var o=fom(b.name,m.name,m.y0||2006,m.y1||2027);
            var engs=m.engines;
            if(Array.isArray(engs)){
              engs.forEach(function(e){
                if(e&&typeof e==="object"&&addEngTo(o.m,o.b,e.fam,e.hp,e.code,e.fuel,e.y0,e.y1,e.tech)==="add")add++;
              });
            }
          });
        }
      });
    }
    if(data.overrides&&typeof data.overrides==="object"){
      Object.keys(data.overrides).forEach(function(k){var v=data.overrides[k];if(v&&typeof v==="object")pv(v)});
    }
    if(Array.isArray(data.tiers)&&canW()){
      data.tiers.forEach(function(t){if(t&&t.name&&!tierByName(t.name))TIERS.push(t)});
    }
    if(typeof data.tierPassword==="string"&&data.tierPassword.length>=5&&canW()){
      try{localStorage.setItem(LS.pw,data.tierPassword)}catch(e){}
    }
  }
  reindex();
  return{add:add,fadd:fa,radd:rv};
}
function importFile(file){
  if(!canW()){toast("Import réservé à l'administrateur","ba");return}
  ovlOn(true);
  $("ovT").textContent="Import de fichier";
  $("ovS").textContent=file.name;
  var before=EIX.all.length;
  $("ovB").textContent=nf(before);$("ovA").textContent="+0";$("ovM").textContent="+0";
  ostep(20,"Lecture");olog("Lecture : "+file.name,"i");
  file.text().then(function(txt){
    var data;
    try{data=JSON.parse(txt)}catch(e){throw new Error("JSON invalide : "+e.message)}
    olog("JSON valide · analyse du format","s");
    ostep(55,"Fusion par identifiants");
    snapshot();
    var r=ingest(data);
    $("ovA").textContent="+"+r.add;$("ovM").textContent="+"+r.fadd;
    olog(r.add+" motorisation(s), "+r.fadd+" fiche(s), "+r.radd+" révision(s)","s");
    if(!r.add&&!r.fadd&&!r.radd){
      ostep(100,"Terminé");
      $("ovAf").textContent=nf(EIX.all.length);
      $("ovRes").innerHTML='<div class="nt wa"><b>Fichier vide ou sans donnée compatible.</b> Les tableaux <span class="mo">overrides / customs / recalls / tsb / tiers / modelsExtra</span> sont vides : la base de <b>'+nf(before)+'</b> motorisations est <b>conservée intacte</b>.</div>';
      undoSnap=null;
      toast("Fichier vide — base conservée","wa");
      return;
    }
    amplify(false);
    UPD.unshift({ts:Date.now(),src:"fichier "+file.name,m:r.add,f:r.fadd});
    UPDMETA.last=Date.now();mark("meta");
    scanGaps();audit();
    return saveDB().then(function(){
      ostep(100,"Audit");
      $("ovAf").textContent=nf(EIX.all.length);
      $("ovRes").innerHTML='<div class="nt ok"><b>Import intégré.</b> '+nf(before)+' → <b>'+nf(EIX.all.length)+
        '</b> motorisations · <b>'+nf(FAULTS.length)+'</b> fiches · <b>'+nf(allRevs().length)+
        '</b> révisions · intégrité <b>'+AUDIT.score+'%</b></div>';
      notify("update","Import : +"+r.add+" motorisations, +"+r.fadd+" fiches",file.name);
      sync();renderDom();renderAll();renderAudit();
      toast("Import réussi : +"+r.add+" motorisations","ok",undo);
    });
  }).catch(function(e){
    olog("Échec : "+e.message,"e");
    $("ovRes").innerHTML='<div class="nt ba"><b>Import interrompu.</b> '+esc(e.message)+'<br>Base non modifiée.</div>';
  }).then(function(){$("ovX").style.display="block"});
}
function exportDB(){
  if(!canW()){toast("Export réservé à l'administrateur","ba");return}
  var p={app:"KEV FUSION 2026",version:28,exported:new Date().toISOString(),meta:UPDMETA,
    tierPassword:tierPw(),broadcast:BCAST,
    integrity:AUDIT?{score:AUDIT.score,bad:AUDIT.bad,warn:AUDIT.warn,avgQ:AUDIT.avgQ}:null,gaps:GAPS,
    domains:DOM.map(function(d){return{id:d[0],name:d[1]}}),
    cat:packCat(),faults:FAULTS,protocols:rules(null),revisions:REVS0,revisionsCustom:REVC,
    tiers:TIERS,notes:NOTES,views:VIEWS,dtc:DTC,updates:UPD};
  var b=new Blob([JSON.stringify(p)],{type:"application/json"}),a=el("a");
  a.href=URL.createObjectURL(b);
  a.download="kev-fusion-2026-"+new Date().toISOString().slice(0,10)+".json";
  document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);
  toast("Export complet téléchargé","ok");
}

/* ── découverte / entretien / mise à jour ── */
function discover(){
  var r={brands:0,models:0,engines:0};
  Object.keys(MISS).forEach(function(bid){
    if(B(bid))return;
    var m=MISS[bid];
    var b={id:bid,name:m[0],country:m[1],models:[]};
    b.models=parseDSL(m[2],b);
    if(b.models.length){
      CAT.push(b);r.brands++;r.models+=b.models.length;
      r.engines+=b.models.reduce(function(a,x){return a+x.engines.length},0);
      mark("cat");
    }
  });
  Object.keys(MISSMODELS).forEach(function(bid){
    var b=B(bid);if(!b)return;
    MISSMODELS[bid].split("\n").forEach(function(l){
      var id=l.split("|")[0];
      if(M(bid,id))return;
      var mo=parseLine(b,l);
      if(mo){b.models.push(mo);r.models++;r.engines+=mo.engines.length;mark("cat")}
    });
  });
  CAT.forEach(function(b){
    b.models.forEach(function(m){
      var have={};
      m.engines.forEach(function(e){
        var c=String(e.code||"").toUpperCase();
        Object.keys(LADDER).forEach(function(k){
          if(c.indexOf(k)===0){if(!have[k])have[k]=[];have[k].push(e)}
        });
      });
      Object.keys(have).forEach(function(k){
        var ref=have[k][0],hps=have[k].map(function(e){return e.hp});
        LADDER[k].forEach(function(hp){
          if(hps.indexOf(hp)>=0)return;
          if(addEngTo(m,b,ref.fam,hp,ref.code,ref.fuel,ref.y0,ref.y1,ref.tech)==="add")r.engines++;
        });
      });
    });
  });
  reindex();
  return r;
}
function maintain(){
  var r={rev:0},rids={};
  allRevs().forEach(function(x){rids[x.id]=1});
  CAT.forEach(function(b){
    [["Liquide de frein DOT 4",60000,60000,24,24],
     ["Filtre habitacle charbon actif",30000,15000,24,12],
     ["Liquide de refroidissement",120000,100000,120,60],
     ["Courroie d'accessoires + galets",120000,90000,120,72]]
    .forEach(function(u){
      var id="GEN-S-"+b.id+"-"+slug(u[0]);
      if(rids[id])return;
      rids[id]=1;
      REVC.push({id:id,brands:[b.id],match:"",organ:u[0],oldKm:u[1],newKm:u[2],oldMo:u[3],newMo:u[4],
        src:"Plan entretien auto · atelier",note:"Double échéance km et calendaire, à confirmer au VIN.",y0:2006,y1:2027});
      r.rev++;mark("revs");
    });
    var fams={};
    (EIX.byBrand[b.id]||[]).forEach(function(e){fams[e.famKey]=e});
    Object.keys(fams).forEach(function(fk){
      var c=String(fams[fk].code||"").toUpperCase(),kk=null;
      Object.keys(REVK).forEach(function(k){if(c.indexOf(k)===0)kk=k});
      if(!kk)return;
      var id="GEN-R-"+b.id+"-"+kk;
      if(rids[id])return;
      rids[id]=1;
      var v=REVK[kk];
      REVC.push({id:id,brands:[b.id],match:kk,organ:v[0],oldKm:v[1],newKm:v[2],oldMo:v[3],newMo:v[4],
        src:"Plan entretien auto · TSB famille "+kk,note:"Intervalle révisé famille "+kk+" sur gamme "+b.name+".",y0:2006,y1:2027});
      r.rev++;mark("revs");
    });
    var evs=(EIX.byBrand[b.id]||[]).filter(function(e){return e.fuel==="EV"});
    if(evs.length){
      [["Huile de réducteur",0,120000,0,96],
       ["Liquide refroidissement pack HV",0,120000,0,96],
       ["Contrôle 12 V + DC-DC",0,30000,0,24]]
      .forEach(function(u,i){
        var id="GEN-EV-"+b.id+"-"+i;
        if(rids[id])return;
        rids[id]=1;
        REVC.push({id:id,brands:[b.id],match:"Électrique|EV|"+evs[0].code,organ:u[0],
          oldKm:u[1],newKm:u[2],oldMo:u[3],newMo:u[4],src:"Plan entretien auto · EV",
          note:"Spécifique véhicules électriques de la gamme.",y0:2006,y1:2027});
        r.rev++;mark("revs");
      });
    }
  });
  reindex();
  return r;
}
function maybeMaint15(){
  if(!canW()||busy)return;
  var due=!UPDMETA.lastMaint||(Date.now()-UPDMETA.lastMaint>=15*86400000);
  if(!due)return;
  busy=true;snapshot();
  ovlOn(true);
  $("ovT").textContent="Auto-amélioration (15 jours)";
  $("ovS").textContent="Découvertes · plan d'entretien · amplification du détail des pannes";
  var b0=EIX.all.length,r0=allRevs().length;
  $("ovB").textContent=nf(b0);$("ovA").textContent="+0";$("ovM").textContent="+0";$("ovAf").textContent=nf(b0);
  ostep(12,"Recherche de marques et modèles manquants");
  var d=discover();
  olog("Découvertes : +"+d.brands+" marques, +"+d.models+" modèles, +"+d.engines+" motorisations","s");
  ostep(42,"Plan d'entretien renforcé");
  var m=maintain();
  olog("Intervalles : +"+m.rev+" révisions","s");
  ostep(66,"Amplification du détail des fiches");
  var a=amplify(false);
  olog("Fiches enrichies : "+a+" (conditions, mesures, tolérances, contrôles)","s");
  ostep(86,"Lacunes + audit");
  scanGaps();audit();
  UPDMETA.lastMaint=Date.now();
  UPD.unshift({ts:Date.now(),src:"auto-amélioration 15 j",m:d.engines,f:m.rev+a});
  while(UPD.length>16)UPD.pop();
  mark("meta");
  saveDB().then(function(){
    ostep(100,"Terminé");
    $("ovAf").textContent=nf(EIX.all.length);
    $("ovA").textContent="+"+nf(d.engines);
    $("ovM").textContent="+"+nf(m.rev+a);
    $("ovRes").innerHTML='<div class="nt ok"><b>Auto-amélioration terminée.</b><br>Motorisations : '+nf(b0)+' → <b>'+
      nf(EIX.all.length)+'</b> · Révisions : '+nf(r0)+' → <b>'+nf(allRevs().length)+
      '</b> · Détail moyen <b>'+AUDIT.avgQ+' %</b> · Lacunes <b>'+GAPS.length+'</b> · Intégrité <b>'+AUDIT.score+'%</b></div>';
    sync();renderDom();renderAll();renderAudit();
    busy=false;$("ovX").style.display="block";
    notify("update","Auto-amélioration 15 j : +"+d.engines+" motorisations, +"+(m.rev+a)+" enrichissements","");
    toast("Auto-amélioration : +"+d.engines+" motorisations, "+a+" fiches enrichies","ok",undo);
  });
}
function buildPackage(){
  return{app:"KEV FUSION 2026",type:"renfort",version:(BCAST?BCAST.version:0)+1,ts:Date.now(),
    status:"diffuse",by:"administrateur",cat:ADDED.cat,faults:ADDED.faults,revs:ADDED.revs};
}
function broadcast(){
  if(!canW()){toast("Réservé à l'administrateur","ba");return}
  if(!(ADDED.cat.length||ADDED.faults.length||ADDED.revs.length)){
    toast("Aucun ajout à diffuser — lancez d'abord une mise à jour","wa");return;
  }
  snapshot();
  var pkg=buildPackage();
  BCAST=pkg;mark("bc");
  saveDB().then(function(){
    var b=new Blob([JSON.stringify(pkg)],{type:"application/json"}),a=el("a");
    a.href=URL.createObjectURL(b);
    a.download="kev-renfort-diffuse-v"+pkg.version+".json";
    document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);
    TIERS.filter(function(t){return t.status==="granted"}).forEach(function(t){
      NOTIF.unshift({id:"N"+Date.now()+Math.random().toString(36).slice(2,5),type:"diff",
        txt:"Mise à jour diffusée v"+pkg.version+" pour "+t.name,meta:dtT(pkg.ts),ts:pkg.ts,read:false});
    });
    saveNf();
    UPD.unshift({ts:pkg.ts,src:"diffusion aux tiers v"+pkg.version,m:ADDED.cat.length,f:ADDED.faults.length});
    while(UPD.length>16)UPD.pop();
    ADDED={cat:[],faults:[],revs:[]};
    mark("meta");persist();renderBell();renderAdm();
    toast("Mise à jour v"+pkg.version+" diffusée aux tiers · paquet exporté","te",undo);
  });
}
function applyPendingBroadcast(){
  if(!BCAST||BCAST.status!=="diffuse"||BCAST.version<=BCAPPLIED)return;
  var r=ingest({cat:BCAST.cat,faults:BCAST.faults,revisions:BCAST.revs});
  BCAPPLIED=BCAST.version;mark("bc");
  amplify(false);
  saveDB().then(function(){
    reindex();sync();renderDom();renderAll();
    toast("Mise à jour diffusée v"+BCAST.version+" appliquée (+"+r.add+" mot., +"+r.fadd+" fiches)","te");
  });
}
function runUpdate(auto){
  if(busy)return;
  if(!auto&&!canW()){toast("Mise à jour manuelle réservée à l'administrateur","ba");return}
  busy=true;snapshot();
  var fBefore=FAULTS.map(function(f){return f.id});
  var rBefore=allRevs().map(function(r){return r.id});
  var bBefore=CAT.map(function(b){return b.id});
  var res={brand:0,pow:0,yr:0,br:0,fam:0,rev:0,disc:0,amp:0},fids={},rids={};
  FAULTS.forEach(function(f){fids[f.id]=1});
  allRevs().forEach(function(r){rids[r.id]=1});
  ovlOn(true);
  $("ovT").textContent=auto?"Mise à jour automatique (30 jours)":"Mise à jour manuelle de la mégabase";
  $("ovS").textContent="Découvertes · puissances · pannes · campagnes · TSB · entretien · amplification";
  var b0=EIX.all.length,f0=FAULTS.length;
  $("ovB").textContent=nf(b0);$("ovAf").textContent=nf(b0);
  $("ovA").textContent="+0";$("ovM").textContent="+0";
  var tasks=[
    ["Découverte marques / modèles / motorisations",function(){
      var d=discover();res.disc=d.engines;res.brand=d.brands;
    }],
    ["Puissances réelles par famille",function(){
      CAT.forEach(function(b){
        b.models.forEach(function(m){
          var have={};
          m.engines.forEach(function(e){
            var c=String(e.code||"").toUpperCase();
            Object.keys(LADDER).forEach(function(k){
              if(c.indexOf(k)===0){if(!have[k])have[k]=[];have[k].push(e)}
            });
          });
          Object.keys(have).forEach(function(k){
            var ref=have[k][0],hps=have[k].map(function(e){return e.hp});
            LADDER[k].forEach(function(hp){
              if(hps.indexOf(hp)>=0)return;
              if(addEngTo(m,b,ref.fam,hp,ref.code,ref.fuel,ref.y0,ref.y1,ref.tech)==="add")res.pow++;
            });
          });
        });
      });
      reindex();
    }],
    ["Plages de fabrication",function(){
      CAT.forEach(function(b){
        b.models.forEach(function(m){
          m.engines.forEach(function(e){
            if(e.y0>m.y0){e.y0=m.y0;res.yr++;mark("cat")}
            if(e.y1<m.y1&&m.y1<=2027){e.y1=m.y1;res.yr++;mark("cat")}
          });
        });
      });
      reindex();
    }],
    ["Fiches marque × domaine",function(){
      var cov={};
      FAULTS.forEach(function(f){
        if(f.scope==="brand")(f.brands||[]).forEach(function(b){
          (f.dom||[]).forEach(function(d){cov[b+"|"+d]=1});
        });
      });
      CAT.forEach(function(b){
        var eng=EIX.byBrand[b.id]||[];
        if(!eng.length)return;
        var ok={};
        eng.forEach(function(e){rules(e).forEach(function(r){ok[r.id]=r})});
        Object.keys(ok).forEach(function(rid){
          var r=ok[rid],dd=r.dom[0];
          if(!dd||cov[b.id+"|"+dd])return;
          var id="GEN-B-"+b.id+"-"+rid;
          if(fids[id])return;
          fids[id]=1;
          var f={id:id,scope:"brand",brands:[b.id],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,
            titre:b.name+" — "+r.titre,sym:r.sym+" Gamme "+b.name+", motorisations concernées.",
            pro:r.pro.slice(),org:r.org,dtc:r.dtc.slice(),src:"Mise à jour mégabase · "+b.name,dom:r.dom.slice()};
          f.detail=detailFor(f,eng[0]);f.q=quality(f);
          FAULTS.push(f);res.br++;mark("faults");
          cov[b.id+"|"+dd]=1;
        });
      });
      reindex();
    }],
    ["Extension des fiches moteur",function(){
      FAULTS.filter(function(f){return f.scope==="engine"&&!/^GEN-/.test(f.id)}).forEach(function(f){
        var t=slug(f.target);
        Object.keys(EIX.byFam).forEach(function(k){
          var p=k.split("|");
          if(p[1]!==t)return;
          var bid=p[0];
          if((f.brands||[]).indexOf(bid)>=0)return;
          var id="GEN-E-"+f.id+"-"+bid;
          if(fids[id])return;
          var eng=EIX.byFam[k],y0=2027,y1=2006;
          eng.forEach(function(e){y0=Math.min(y0,e.y0);y1=Math.max(y1,e.y1)});
          if(y1<y0)return;
          fids[id]=1;
          var nf2={id:id,scope:"engine",brands:[bid],target:f.target,kind:f.kind,sev:f.sev,
            y0:Math.max(f.y0,y0),y1:Math.min(f.y1,y1),titre:f.titre,sym:f.sym,pro:f.pro.slice(),
            org:f.org,dtc:f.dtc.slice(),src:f.src+" · extension",dom:f.dom.slice()};
          nf2.detail=detailFor(nf2,eng[0]);nf2.q=quality(nf2);
          FAULTS.push(nf2);res.fam++;mark("faults");
        });
      });
      reindex();
    }],
    ["Plan d'entretien",function(){var m=maintain();res.rev=m.rev}],
    ["Amplification du détail des pannes",function(){res.amp=amplify(false)}],
    ["Lacunes + audit + écriture",function(){scanGaps();audit()}]
  ];
  var i=0;
  function step(){
    if(i>=tasks.length){
      ADDED.cat=CAT.filter(function(b){return bBefore.indexOf(b.id)<0}).map(function(b){
        return[b.id,b.name,b.country,b.models.map(function(m){
          return m.id+"|"+m.name+"|"+String(m.y0).slice(2)+"|"+String(m.y1).slice(2)+"|"+m.seg+"|"+engDSL(m);
        }).join("\n")];
      });
      ADDED.faults=FAULTS.filter(function(f){return fBefore.indexOf(f.id)<0});
      ADDED.revs=allRevs().filter(function(r){return rBefore.indexOf(r.id)<0});
      UPDMETA.last=Date.now();UPDMETA.lastMaint=Date.now();
      UPD.unshift({ts:UPDMETA.last,src:auto?"mise à jour automatique 30 j":"mise à jour manuelle",
        m:res.brand+res.pow+res.disc,f:res.br+res.fam+res.amp});
      while(UPD.length>16)UPD.pop();
      mark("meta");
      saveDB().then(function(){
        audit();ostep(100,"Terminé");
        $("ovAf").textContent=nf(EIX.all.length);
        $("ovA").textContent="+"+nf(res.brand+res.pow+res.disc);
        $("ovM").textContent="+"+nf(res.br+res.fam+res.amp);
        var tot=res.brand+res.pow+res.yr+res.br+res.fam+res.rev+res.disc+res.amp;
        olog("Découvertes +"+res.disc+" · puissances +"+res.pow+" · fiches +"+(res.br+res.fam)+
          " · enrichies "+res.amp+" · intervalles +"+res.rev,tot?"s":"w");
        $("ovRes").innerHTML='<div class="nt '+(tot?"ok":"in")+'"><b>'+(tot?"Mégabase renforcée.":"Mégabase déjà à jour.")+
          '</b><br>Motorisations : '+nf(b0)+' → <b>'+nf(EIX.all.length)+'</b> · Fiches : '+nf(f0)+' → <b>'+nf(FAULTS.length)+
          '</b> · Détail moyen <b>'+AUDIT.avgQ+' %</b> · Révisions <b>'+nf(allRevs().length)+
          '</b> · Intégrité <b>'+AUDIT.score+'%</b> · Lacunes <b>'+GAPS.length+
          '</b><br><b>Prêt à diffuser aux tiers</b> (bouton Diffuser).</div>';
        sync();renderDom();renderAll();renderAudit();
        busy=false;$("ovX").style.display="block";
        notify("update",(auto?"Mise à jour automatique":"Mise à jour manuelle")+" : +"+
          nf(res.brand+res.pow+res.disc)+" motorisations, "+res.amp+" fiches enrichies","");
        if(tot)toast("Mise à jour : +"+nf(res.brand+res.pow+res.disc)+" motorisations, "+res.amp+" fiches enrichies","ok",undo);
        if(auto)setTimeout(function(){if($("ovX").style.display!=="none")ovlOn(false)},1800);
      });
      return;
    }
    var t=tasks[i++];
    ostep(4+i*12,t[0]);
    safe(t[1],t[0]);
    olog(t[0]+" — terminé","s");
    setTimeout(step,16);
  }
  setTimeout(step,60);
}
function maybeAutoUpdate(){
  if(!UPDMETA.auto||busy)return;
  var due=!UPDMETA.last||(Date.now()-UPDMETA.last>=30*86400000);
  if(due)setTimeout(function(){safe(function(){runUpdate(true)},"mise à jour auto")},700);
}

/* ── rendus globaux ── */
function renderAll(){
  $("nBase").textContent=nf(EIX.all.length);
  $("nFault").textContent=nf(FAULTS.length+(FIL.rules?RULES.length:0));
  safe(renderDiag,"diagnostic");
  safe(renderFaults,"pannes");
  safe(renderTsb,"tsb");
  safe(renderServ,"entretien");
  safe(renderCov,"domaines");
  safe(renderCat,"catalogue");
  safe(renderGaps,"lacunes");
  if(canW())safe(renderAdm,"admin");
  safe(renderBell,"notifications");
}
function showView(v){
  [].forEach.call(document.querySelectorAll(".vw"),function(s){s.classList.toggle("on",s.id==="v-"+v)});
  [].forEach.call(document.querySelectorAll(".tb"),function(t){t.setAttribute("aria-selected",String(t.dataset.v===v))});
  if(v==="int")safe(renderAudit,"audit");
  if(v==="cat")safe(renderCat,"catalogue");
  if(v==="dom")safe(renderCov,"domaines");
  if(v==="serv")safe(renderServ,"entretien");
  if(v==="gap")safe(renderGaps,"lacunes");
  if(v==="adm")safe(renderAdm,"admin");
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderLaunch(){
  $("lStats").innerHTML=[["Motorisations",nf(EIX.all.length)],["Marques",CAT.length],
    ["Modèles",CAT.reduce(function(a,b){return a+b.models.length},0)],
    ["Fiches",nf(FAULTS.length+RULES.length)],["Domaines",DOM.length],["Révisions",nf(allRevs().length)]]
    .map(function(p){return '<span class="ch in"><b>'+p[1]+'</b> '+p[0]+'</span>'}).join("");
  if(waitName&&tierByName(waitName))renderWait();
  else{$("lWait").style.display="none";$("lChoose").style.display=""}
}
function selfCheck(){
  var L=[];
  function add(ok,l,d,f){L.push({ok:!!ok,l:l,d:d==null?"":String(d),f:!!f})}
  var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024}).length},0);
  add(true,"data.js chargé (mégabase)","catalogue + pannes + protocoles + intervalles");
  add(CAT.length>0,"Catalogue construit",CAT.length+" marques",!CAT.length);
  add(EIX.all.length>200,"Motorisations corrélées",nf(EIX.all.length),!EIX.all.length);
  add(FAULTS.length>20,"Fiches pannes / campagnes / rappels",nf(FAULTS.length),!FAULTS.length);
  add(RULES.length>20,"Protocoles par domaine",RULES.length);
  add(allRevs().length>20,"Intervalles d'entretien révisés",nf(allRevs().length));
  add(n24>=40,"Millésimes 2024+",n24);
  add(Store.idb(),"Stockage haute capacité",Store.idb()?"IndexedDB actif":"repli compressé "+bytes(CAP.size),false);
  add(!!$("selFuel"),"Filtre énergie strict","élec / essence / diesel / hybride / PHEV / GPL",!$("selFuel"));
  add(!!CO.brand&&!!CO.hp,"Banc de commande","5 listes + énergie corrélées",!CO.brand);
  add(!!$("admForm")&&$("admPwd").type==="password"&&!$("admPwd").value,"Code admin masqué et vide","effacé à chaque lancement");
  add(!!$("tName")&&$("tName").type==="text","Champ prénom en clair","identifiant lisible");
  add(!!$("tPwd")&&$("tPwd").type==="text","Mot de passe tiers en clair",tierPw());
  add(!!AUDIT,"Audit d'intégrité",AUDIT?AUDIT.score+"% · détail "+AUDIT.avgQ+"%":"");
  add(!!$("v-gap"),"Recherche de lacunes",GAPS.length+" détectée(s)");
  add((K.errors||[]).length===0,"Aucune erreur JS",(K.errors||[]).length?(K.errors||[]).slice(-3).join(" | "):"ok",(K.errors||[]).length>0);
  return L;
}
window.KF_RECHECK=function(){
  safe(function(){
    scanGaps();audit();renderAudit();renderGaps();refreshCap();
    K.set(selfCheck());toast("Auto-vérification relancée","in");
  },"recheck");
};

/* ── injections d'interface ── */
function injectFuel(){
  var bts=document.querySelector(".bts");
  if(!bts||$("selFuel"))return;
  var w=el("div","fl");
  w.style.minWidth="118px";
  w.innerHTML='<label class="la" for="selFuel">Énergie stricte</label><select class="ct" id="selFuel" style="height:31px;font-size:11.5px">'+
    '<option value="">Toutes</option><option value="E">Essence</option><option value="D">Diesel</option>'+
    '<option value="H">Hybride</option><option value="P">PHEV</option><option value="EV">Électrique</option>'+
    '<option value="G">GPL</option></select>';
  bts.insertBefore(w,bts.children[2]||null);
  $("selFuel").onchange=function(){
    SEL.fuel=this.value;SEL.fam="";SEL.hp="";fLimit=200;
    sync();renderDom();renderAll();
  };
  var ss=$("selSort");
  if(ss&&!ss.querySelector('option[value="rel"]')){
    var o1=el("option");o1.value="rel";o1.textContent="Pertinence";ss.insertBefore(o1,ss.firstChild);
    var o2=el("option");o2.value="qual";o2.textContent="Détail ↓";ss.appendChild(o2);
  }
}
function injectStore(){
  var host=$("v-adm");
  if(!host||$("storePanel"))return;
  var p=el("div","pn pd");
  p.id="storePanel";
  p.style.marginBottom="12px";
  p.style.borderColor="rgba(0,229,255,.32)";
  p.innerHTML='<div class="sh"><div class="si k-cy"><svg class="i"><use href="#i-db"/></svg></div>'+
    '<div><h2>Stockage interne haute capacité</h2><div class="sb" id="storeInfo">—</div></div><span class="sp"></span>'+
    '<button class="bt sm" id="bStorePersist" type="button"><svg class="i"><use href="#i-shield"/></svg>Rendre persistant</button>'+
    '<button class="bt sm p" id="bStoreOpt" type="button"><svg class="i"><use href="#i-refresh"/></svg>Optimiser</button></div>'+
    '<div class="bb" style="margin-bottom:12px"><i id="storeBar"></i></div>'+
    '<div class="g4" id="storeStats"></div>'+
    '<div class="nt in" style="margin-top:12px">La mégabase est écrite dans <b>IndexedDB</b> (capacité liée au disque, plusieurs centaines de Mo) au lieu du localStorage limité à ~5 Mo. '+
    'Repli automatique : sérialisation compacte + compression LZW. Les mises à jour massives ne saturent plus le stockage.</div>';
  var ref=$("updStats");
  var anchor=ref?ref.parentNode:host.firstElementChild;
  host.insertBefore(p,anchor);
  $("bStorePersist").onclick=function(){
    Store.persist().then(function(ok){
      CAP.persist=!!ok;renderStore();
      toast(ok?"Stockage marqué persistant — pas d'éviction automatique":"Persistance refusée par le navigateur",ok?"ok":"wa");
    });
  };
  $("bStoreOpt").onclick=function(){
    mark("cat");mark("faults");mark("revs");mark("meta");mark("bc");
    saveDB().then(function(){
      refreshCap();
      toast("Stockage réécrit et compacté","ok");
    });
  };
}
function injectCast(){
  var host=$("updStats");
  if(!host||$("bCast"))return;
  var p=host.parentNode;
  var row=el("div");
  row.style.cssText="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px";
  row.innerHTML='<button class="bt t" id="bCast" type="button"><svg class="i"><use href="#i-send"/></svg>Diffuser aux tiers</button>'+
    '<button class="bt" id="bCastPkg" type="button"><svg class="i"><use href="#i-down"/></svg>Exporter le paquet</button>'+
    '<button class="bt v" id="bAmp" type="button"><svg class="i"><use href="#i-brain"/></svg>Amplifier le détail</button>'+
    '<span class="ch in" id="castInfo" style="height:33px">aucun ajout en attente</span>';
  p.insertBefore(row,host.nextSibling);
  $("bCast").onclick=broadcast;
  $("bCastPkg").onclick=function(){
    if(!canW())return;
    if(!(ADDED.cat.length||ADDED.faults.length||ADDED.revs.length)){toast("Aucun ajout à exporter","wa");return}
    var pkg=buildPackage();
    var b=new Blob([JSON.stringify(pkg)],{type:"application/json"}),a=el("a");
    a.href=URL.createObjectURL(b);
    a.download="kev-renfort-v"+pkg.version+".json";
    document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);
    toast("Paquet exporté — publiez-le en renfort.json pour la diffusion distante","ok");
  };
  $("bAmp").onclick=function(){
    if(!canW())return;
    snapshot();
    var n=amplify(true);
    reindex();mark("faults");persist();audit();renderAudit();renderAll();
    toast(n+" fiche(s) amplifiée(s) · détail moyen "+AUDIT.avgQ+" %","ok",undo);
  };
}

/* ── liaison ── */
function bind(){
  injectFuel();injectStore();injectCast();
  CO.brand=new Combo($("cBrand"),"Toutes les marques",function(v){
    SEL={brand:v,model:"",year:"",fam:"",hp:"",fuel:SEL.fuel};FSEL=[];fLimit=200;
    sync();renderDom();renderAll();
  });
  CO.model=new Combo($("cModel"),"Choisir d'abord une marque",function(v){
    SEL.model=v;SEL.year="";SEL.fam="";SEL.hp="";FSEL=[];fLimit=200;
    sync();renderDom();renderAll();
  });
  CO.year=new Combo($("cYear"),"Toutes les années",function(v){SEL.year=v;sync();renderDom();renderAll()});
  CO.fam=new Combo($("cFam"),"Toutes cylindrées / types",function(v){SEL.fam=v;SEL.hp="";sync();renderDom();renderAll()});
  CO.hp=new Combo($("cHp"),"Toutes puissances",function(v){SEL.hp=v;sync();renderDom();renderAll()});
  [].forEach.call(document.querySelectorAll(".tb"),function(t){
    t.onclick=function(){
      if(t.dataset.v==="adm"&&!canW()){toast("Réservé à l'administrateur","ba");return}
      showView(t.dataset.v);
    };
  });
  $("bellB").onclick=openNf;
  $("nfX").onclick=closeNf;
  $("nfRead").onclick=function(){
    NOTIF.forEach(function(n){n.read=true});
    saveNf();renderBell();renderNf();toast("Notifications marquées lues","ok");
  };
  $("nfClear").onclick=function(){
    if(!canW()){toast("Réservé à l'administrateur","ba");return}
    var s=NOTIF.slice();NOTIF=[];saveNf();renderBell();renderNf();
    toast("Notifications vidées","wa",function(){NOTIF=s;saveNf();renderBell();renderNf()});
  };
  $("bNew").onclick=newSearch;
  var qt=null;
  $("q").oninput=function(){
    FIL.q=$("q").value;fLimit=200;
    var ss=$("selSort");
    if(FIL.q.length>=2&&ss&&FIL.sort==="sev"){ss.value="rel";FIL.sort="rel"}
    if(!FIL.q&&ss&&FIL.sort==="rel"){ss.value="sev";FIL.sort="sev"}
    clearTimeout(qt);
    qt=setTimeout(function(){
      safe(renderDiag,"q");safe(renderFaults,"q");safe(renderTsb,"q");safe(renderCov,"q");
    },170);
  };
  [].forEach.call($("sevSeg").querySelectorAll("button"),function(b){
    b.onclick=function(){
      var s=b.dataset.s,i=FIL.sev.indexOf(s);
      if(i>=0)FIL.sev.splice(i,1);else FIL.sev.push(s);
      b.setAttribute("aria-pressed",String(i<0));
      fLimit=200;renderAll();
    };
  });
  $("selKind").onchange=function(){FIL.kind=$("selKind").value;fLimit=200;renderAll()};
  $("selSort").onchange=function(){FIL.sort=$("selSort").value;renderAll()};
  $("kmY").oninput=function(){
    USE.km=+$("kmY").value;
    $("kmYL").textContent=nf(USE.km)+" km/an";
    safe(renderServ,"km/an");
  };
  $("selSev").onchange=function(){USE.sev=$("selSev").value;safe(renderServ,"sollicitation")};
  $("selClim").onchange=function(){USE.clim=$("selClim").value;safe(renderServ,"climat")};
  $("tgB").onclick=function(){FIL.bs=!FIL.bs;$("tgB").setAttribute("aria-pressed",String(FIL.bs));fLimit=200;renderDom();renderAll()};
  $("tgR").onclick=function(){FIL.rules=!FIL.rules;$("tgR").setAttribute("aria-pressed",String(FIL.rules));fLimit=200;renderDom();renderAll()};
  $("tgD").onclick=function(){FIL.done=!FIL.done;$("tgD").setAttribute("aria-pressed",String(FIL.done));fLimit=200;renderDom();renderAll()};
  $("bDomAll").onclick=function(){FIL.dom=[];fLimit=200;renderDom();renderAll()};
  $("bCovClear").onclick=function(){FIL.dom=[];fLimit=200;renderDom();renderAll()};
  $("bRand").onclick=function(){var e=EIX.all;if(e.length)loadEng(e[Math.floor(Math.random()*e.length)])};
  $("bSave").onclick=function(){
    if(!canW()){toast("Réservé à l'administrateur","ba");return}
    if(!SEL.brand){toast("Sélectionnez au moins une marque","wa");return}
    var b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null;
    var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
    var label=[b.name,m?m.name+" ("+m.y0+"–"+m.y1+")":null,SEL.year||null,SEL.fuel?FUEL[SEL.fuel]:null,
      f?famL(f.e):null,SEL.hp?SEL.hp+" ch":null].filter(Boolean).join(" › ");
    var name=prompt("Nom de la vue mémorisée :",label);
    if(!name)return;
    VIEWS.unshift({name:name.slice(0,60),label:label,sel:Object.assign({},SEL),q:FIL.q,
      dom:FIL.dom.slice(),use:Object.assign({},USE)});
    saveAux();renderViews();toast("Vue mémorisée","ok");
  };
  $("bDtc").onclick=function(){
    var c=($("dtcIn").value||"").trim().toUpperCase(),out=$("dtcOut");
    if(!c){out.innerHTML="";return}
    var d=DTC[c],rel=pool(false).filter(function(f){return (f.dtc||[]).indexOf(c)>=0});
    var h=[];
    h.push(d?'<div class="nt in"><b>'+esc(c)+" — "+esc(d[0])+"</b><br>Causes probables : "+esc(d[1])+"<br>Contrôle : "+esc(d[2])+'</div>'
      :'<div class="nt wa"><b>'+esc(c)+'</b> absent du dictionnaire local. Consultez OBD-Codes ou la documentation constructeur.</div>');
    if(rel.length){
      h.push('<div class="mi" style="margin-top:8px">'+rel.length+" fiche(s) associée(s) :</div>");
      rel.slice(0,5).forEach(function(f){
        h.push('<div class="fc '+f.sev+'" style="margin-top:7px;cursor:default"><div class="ft" style="font-size:13px">'+esc(f.titre)+
          '</div><div class="fm"><span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+'</span><span class="pl">'+f.y0+"–"+f.y1+'</span>'+qBadge(f)+'</div></div>');
      });
    }
    out.innerHTML=h.join("");
  };
  $("dtcIn").onkeydown=function(e){if(e.key==="Enter")$("bDtc").click()};
  $("bSelAll").onclick=function(){
    var a=current();
    if(FSEL.length===a.length)FSEL=[];else FSEL=a.slice(0,1500).map(function(f){return f.id});
    renderFaults();
  };
  $("bBulkDone").onclick=function(){
    if(!canW())return;
    var ids=FSEL.slice(),prev=ids.map(function(i){return[i,NOTES[i]?Object.assign({},NOTES[i]):null]});
    ids.forEach(function(i){NOTES[i]=Object.assign({},NOTES[i],{done:true})});
    saveAux();FSEL=[];renderAll();
    toast(ids.length+" fiche(s) traitée(s)","ok",function(){
      prev.forEach(function(p){if(p[1])NOTES[p[0]]=p[1];else delete NOTES[p[0]]});
      saveAux();renderAll();
    });
  };
  $("bBulkCopy").onclick=function(){
    var a=current().filter(function(f){return FSEL.indexOf(f.id)>=0});
    var t=a.slice(0,250).map(function(f){
      var d=detailFor(f,null);
      return f.titre+" ["+KIND[f.kind]+" · "+SEV[f.sev].n+" · "+f.y0+"-"+f.y1+"]\n"+f.sym+
        "\nConditions : "+d.cond+"\n"+f.pro.map(function(p,i){return (i+1)+") "+p}).join("\n")+
        "\nMesures : "+d.mes.join(" | ")+"\nOrganes : "+f.org+"\nContrôles : "+d.ctrl.join(" | ")+
        "\nGravité : "+d.grav+" · Temps : "+d.temps+"\nDTC : "+(f.dtc||[]).join(", ")+"\nSource : "+f.src;
    }).join("\n\n---\n\n");
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast(a.length+" fiche(s) copiée(s)","ok")},function(){toast("Copie indisponible","wa")});
    else toast("Copie indisponible","wa");
  };
  $("bPrint").onclick=function(){window.print()};
  $("bCopyPlan").onclick=function(){
    if(!ready()){toast("Sélectionnez une motorisation complète","wa");return}
    var e=resolved()[0],s=spec(e),rv=revsFor(e);
    var t="PLAN D'ENTRETIEN — "+e.brandName+" "+e.modelName+" ("+e.my0+"–"+e.my1+") "+FUEL[e.fuel]+" "+
      famL(e)+" "+e.hp+" ch ("+kw(e.hp)+" kW)\nCode moteur "+e.code+" · "+
      (s.ev?s.kwh+" kWh / "+s.volt+" V":s.disp+" cm³ / "+s.lay)+" · moteur "+e.y0+"–"+e.y1+
      "\nUsage : "+nf(USE.km)+" km/an · "+USE.sev+" · "+USE.clim+"\n"+
      (rv.length?"\nINTERVALLES RÉVISÉS :\n"+rv.map(function(r){
        return " • "+r.organ+" : "+(r.oldKm?nf(r.oldKm)+" km":"sans échéance")+" → "+nf(r.newKm)+" km"+
          (r.newMo?" / "+moT(r.newMo):"")+" ("+r.src+")";
      }).join("\n"):"")+
      planFor(e).map(function(x){
        return "\n"+nf(x.km)+" km (≈ "+moT(x.mo)+")\n"+x.ops.map(function(o){
          return " • "+o.t+(o.r?" [RÉVISÉ]":(o.c?" [CRITIQUE]":""));
        }).join("\n");
      }).join("\n");
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast("Plan copié","ok")},function(){toast("Copie indisponible","wa")});
    else toast("Copie indisponible","wa");
  };
  $("bRevAll").onclick=function(){
    var b=$("revAllBox");
    b.style.display=b.style.display==="none"?"block":"none";
    if(b.style.display==="block"){renderRevAll();b.scrollIntoView({behavior:"smooth",block:"start"})}
  };
  var rqt=null;
  $("revQ").oninput=function(){revQ=$("revQ").value;clearTimeout(rqt);rqt=setTimeout(renderRevAll,160)};
  var tqt=null;
  $("tsbQ").oninput=function(){tsbQ=$("tsbQ").value;clearTimeout(tqt);tqt=setTimeout(renderTsb,160)};
  var ct=null;
  $("catQ").oninput=function(){CUI.q=$("catQ").value;CUI.page=0;clearTimeout(ct);ct=setTimeout(renderCat,160)};
  [].forEach.call(document.querySelectorAll("#catT th.so"),function(th){
    th.onclick=function(){
      var k=th.dataset.k;
      if(CUI.sort===k)CUI.dir*=-1;else{CUI.sort=k;CUI.dir=1}
      renderCat();
    };
  });
  $("catP").onclick=function(){CUI.page--;renderCat()};
  $("catN").onclick=function(){CUI.page++;renderCat()};
  $("bCatAll").onclick=function(){
    if(CUI.sel.length)CUI.sel=[];else CUI.sel=EIX.all.slice(0,200).map(function(e){return e.key});
    renderCat();
  };
  $("bCatLoad").onclick=function(){
    var k=CUI.sel[0],e=EIX.all.filter(function(x){return x.key===k})[0];
    if(e)loadEng(e);
  };
  $("gapFil").onchange=function(){gapFil=$("gapFil").value;renderGaps()};
  $("bGapScan").onclick=function(){
    scanGaps();renderGaps();audit();renderAudit();
    toast(GAPS.length+" lacune(s) détectée(s)",GAPS.length?"wa":"ok");
  };
  $("bGapFix").onclick=function(){
    if(!canW()){toast("Réservé à l'administrateur","ba");return}
    var list=(gapFil?GAPS.filter(function(x){return x.cat===gapFil}):GAPS)
      .filter(function(x){return x.fix!=="form"&&x.fix!=="formBrand"});
    if(!list.length){toast("Aucune lacune automatiquement résoluble","in");return}
    snapshot();
    var n=0,done=0;
    list.slice(0,400).forEach(function(g){
      var r=fixGap(g);
      if(r){n+=r;done++;GAPLOG.unshift({ts:Date.now(),t:g.t,n:r})}
    });
    while(GAPLOG.length>20)GAPLOG.pop();
    UPD.unshift({ts:Date.now(),src:"résolution massive de lacunes ("+done+")",m:0,f:0});
    UPDMETA.last=Date.now();mark("meta");
    reindex();scanGaps();audit();
    saveDB().then(function(){
      renderAudit();sync();renderDom();renderAll();
      toast(done+" lacune(s) résolue(s) · +"+n+" élément(s)","ok",undo);
    });
  };
  $("bAudit").onclick=function(){
    scanGaps();audit();renderAudit();renderGaps();refreshCap();K.set(selfCheck());
    toast("Audit terminé — intégrité "+AUDIT.score+"%","ok");
  };
  $("bRepair").onclick=autoRepair;
  $("bLock").onclick=function(){K.lock();toast("Session verrouillée","in")};
  $("tiersQ").oninput=function(){safe(renderTiers,"filtre tiers")};
  $("bRevAllT").onclick=function(){
    if(!canW())return;
    var g=TIERS.filter(function(t){return t.status==="granted"});
    if(!g.length){toast("Aucun tiers autorisé","in");return}
    if(!confirm("Révoquer tous les accès tiers autorisés ("+g.length+") ?"))return;
    var prev=g.map(function(t){return t.status});
    g.forEach(function(t){
      t.status="revoked";t.decidedAt=Date.now();
      t.history.push({ts:Date.now(),a:"revoked",by:"admin"});
    });
    saveAcc();renderTiers();renderBell();
    notify("revoke",g.length+" accès tiers révoqués","");
    toast(g.length+" accès révoqués","wa",function(){
      g.forEach(function(t,i){t.status=prev[i]});
      saveAcc();renderTiers();renderBell();
    });
  };
  $("bPwSet").onclick=function(){
    if(!canW())return;
    var v=($("pwNew").value||"").trim();
    if(v.length<5){toast("Mot de passe trop court (min. 5 caractères)","wa");return}
    try{localStorage.setItem(LS.pw,v)}catch(e){toast("Stockage indisponible","ba");return}
    window.__pwSeen=v;$("pwNew").value="";$("pwCur").value=v;ping();
    notify("pw","Mot de passe tiers modifié par l'administrateur","application immédiate");
    renderTiers();K.set(selfCheck());
    toast("Mot de passe tiers appliqué en temps réel","te");
  };
  $("tgAuto").onclick=function(){
    UPDMETA.auto=!UPDMETA.auto;
    $("tgAuto").setAttribute("aria-pressed",String(UPDMETA.auto));
    mark("meta");persist();renderAdm();
    toast(UPDMETA.auto?"Mises à jour automatiques activées (30 j base / 15 j entretien)":"Mises à jour automatiques désactivées",UPDMETA.auto?"ok":"wa");
  };
  $("bUpdMan").onclick=function(){safe(function(){runUpdate(false)},"mise à jour manuelle")};
  $("fileImp").onchange=function(e){
    var f=e.target.files[0];
    if(f)safe(function(){importFile(f)},"import");
    e.target.value="";
  };
  $("bExp").onclick=exportDB;
  $("bWipe").onclick=function(){
    if(!canW())return;
    if(!confirm("Réinitialiser la mégabase livrée ? Imports, résolutions et notes de base seront perdus (annulable)."))return;
    snapshot();
    resetSeed().then(function(){
      scanGaps();newSearch();audit();renderAudit();renderAll();K.set(selfCheck());
      toast("Mégabase réinitialisée","wa",undo);
    });
  };
  $("bClearN").onclick=function(){
    if(!canW())return;
    var s=JSON.stringify(NOTES);NOTES={};saveAux();renderAll();
    toast("Notes et statuts effacés","wa",function(){NOTES=JSON.parse(s);saveAux();renderAll()});
  };
  $("ovX").onclick=function(){ovlOn(false)};
  $("dwX").onclick=closeDw;
  $("scrim").onclick=function(){closeDw();closeNf()};
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"){
      if(openC)openC.close();
      else if($("drawer").classList.contains("on"))closeDw();
      else if($("notifDw").classList.contains("on"))closeNf();
      else if($("ovl").classList.contains("on")&&$("ovX").style.display!=="none")ovlOn(false);
    }
    if(e.altKey&&(e.key==="r"||e.key==="R")){e.preventDefault();newSearch()}
    if(e.altKey&&(e.key==="u"||e.key==="U")){e.preventDefault();if(canW())runUpdate(false)}
    if(e.altKey&&(e.key==="d"||e.key==="D")){e.preventDefault();if(canW())broadcast()}
    if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();$("q").focus()}
  });
  var af=$("afDom");
  if(af&&!af.children.length){
    DOM.forEach(function(dd){
      var b=el("button","dc");
      b.type="button";b.dataset.on="0";b.dataset.d=dd[0];
      b.innerHTML='<svg class="i"><use href="#'+dd[2]+'"/></svg>'+esc(dd[1]);
      b.onclick=function(){b.dataset.on=b.dataset.on==="1"?"0":"1"};
      af.appendChild(b);
    });
  }
  $("addEng").onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return}
    var f=e.target,my=pYears(f.aeY.value),o=fom(f.aeB.value.trim(),f.aeM.value.trim(),my[0],my[1]);
    var r=addEngTo(o.m,o.b,f.aeF.value.trim(),parseInt(f.aeH.value,10)||0,f.aeC.value.trim(),
      f.aeU.value,my[0],my[1],f.aeT.value.trim(),f.aeD.value.trim());
    if(r==="none"){toast("Cette motorisation existe déjà","wa");return}
    snapshot();reindex();scanGaps();audit();
    saveDB().then(function(){
      renderAudit();sync();renderDom();renderAll();f.reset();
      toast("Motorisation ajoutée à la mégabase","ok",undo);
    });
  };
  $("addF").onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return}
    var brands=csv($("afB").value).map(slug).filter(Boolean);
    if(!brands.length){toast("Au moins une marque valide","wa");return}
    var dom=[].map.call($("afDom").querySelectorAll('[data-on="1"]'),function(b){return b.dataset.d});
    if(!dom.length){toast("Sélectionnez au moins un domaine","wa");return}
    snapshot();
    var f={id:"USR-"+Date.now().toString(36),scope:$("afSc").value,brands:brands,target:$("afG").value.trim(),
      kind:$("afK").value,sev:$("afS").value,y0:+$("afY0").value||2006,y1:+$("afY1").value||2027,
      titre:$("afT").value.trim(),sym:$("afSy").value.trim(),
      pro:$("afP").value.split("\n").map(function(s){return s.trim()}).filter(Boolean),
      org:$("afO").value.trim(),dtc:csv($("afD").value).map(function(s){return s.toUpperCase()}),
      src:$("afSr").value.trim(),dom:dom};
    f.detail=detailFor(f,null);f.q=quality(f);
    FAULTS.push(f);mark("faults");
    reindex();scanGaps();audit();
    saveDB().then(function(){
      renderDom();renderAll();e.target.reset();
      $("afY0").value=2006;$("afY1").value=2027;
      [].forEach.call($("afDom").querySelectorAll("[data-on]"),function(b){b.dataset.on="0"});
      toast("Fiche enregistrée · détail "+f.q+" %","ok",undo);
    });
  };
  $("addRev").onsubmit=function(e){
    e.preventDefault();
    if(!canW()){toast("Mode administrateur requis","ba");return}
    var brands=csv($("arB").value).map(slug).filter(Boolean);
    if(!brands.length){toast("Au moins une marque valide","wa");return}
    snapshot();
    REVC.push({id:"USR-R-"+Date.now().toString(36),brands:brands,match:$("arM").value.trim(),
      organ:$("arO").value.trim(),oldKm:+$("arOK").value||0,newKm:+$("arNK").value||0,
      oldMo:+$("arOM").value||0,newMo:+$("arNM").value||0,src:$("arS").value.trim(),
      note:$("arN").value.trim(),y0:2006,y1:2027});
    mark("revs");audit();
    saveDB().then(function(){
      renderAll();e.target.reset();
      $("arOK").value=240000;$("arNK").value=160000;$("arOM").value=120;$("arNM").value=96;
      toast("Intervalle révisé enregistré","ok",undo);
    });
  };
  var EC=[["eSpeed","speed","eSpeedL",function(v){return v.toFixed(1)+"×"}],
    ["eTraces","traces","eTracesL",String],["eAmp","amp","eAmpL",String],
    ["eGlow","glow","eGlowL",String],["eDens","dens","eDensL",String],
    ["eHue","hue","eHueL",String],["eVol","vol","eVolL",function(v){return Math.round(v*100)+" %"}]];
  function ecmApply(){
    EC.forEach(function(c){
      var i=$(c[0]);if(!i)return;
      var v=parseFloat(i.value);
      E[c[1]]=c[1]==="vol"?v/100:v;
      var l=$(c[2]);if(l)l.textContent=c[3](E[c[1]]);
    });
    var p=$("ePal");if(p)E.pal=parseInt(p.value,10)||0;
    if(window.ECM_SETSOUND)window.ECM_SETSOUND(E.sound);
  }
  EC.forEach(function(c){var i=$(c[0]);if(i)i.oninput=ecmApply});
  var ep=$("ePal");if(ep)ep.onchange=ecmApply;
  ["eGrid","ePart"].forEach(function(id){
    var b=$(id);
    if(b)b.onclick=function(){
      var k=id==="eGrid"?"grid":"part";
      E[k]=!E[k];b.setAttribute("aria-pressed",String(E[k]));
    };
  });
  $("ecmReset").onclick=function(){
    var d={eSpeed:1,eTraces:5,eAmp:60,eGlow:14,eDens:70,eHue:8,eVol:28};
    Object.keys(d).forEach(function(k){var i=$(k);if(i)i.value=d[k]});
    var p=$("ePal");if(p)p.value="0";
    E.grid=true;E.part=true;
    $("eGrid").setAttribute("aria-pressed","true");
    $("ePart").setAttribute("aria-pressed","true");
    ecmApply();toast("Fond ECM réinitialisé","ok");
  };
  $("ecmRand").onclick=function(){
    function R(a,b,s){return Math.round((a+Math.random()*(b-a))/s)*s}
    var d={eSpeed:R(.4,2.6,.1),eTraces:R(2,9,1),eAmp:R(25,130,5),eGlow:R(4,32,1),
      eDens:R(20,200,10),eHue:R(2,36,1),eVol:R(10,60,2)};
    Object.keys(d).forEach(function(k){var i=$(k);if(i)i.value=d[k]});
    var p=$("ePal");if(p)p.value=String(Math.floor(Math.random()*4));
    ecmApply();toast("Fond ECM randomisé","te");
  };
  ecmApply();
  window.addEventListener("online",function(){toast("Connexion rétablie","ok")});
  window.addEventListener("offline",function(){toast("Mode hors ligne — mégabase locale active","wa")});
  try{
    if(BC)BC.onmessage=function(){loadAcc();loadNf();live();if(canW())safe(renderAll,"sync")};
  }catch(e){}
  window.addEventListener("storage",function(e){
    if([LS.acc,LS.nf,LS.pw,LS.ping].indexOf(e.key)>=0){
      loadAcc();loadNf();live();
      if(canW())safe(renderAll,"sync-storage");
    }
  });
  setInterval(function(){safe(live,"temps réel")},1600);
  setInterval(function(){
    var ci=$("castInfo");
    if(ci&&canW()){
      var n=ADDED.cat.length+ADDED.faults.length+ADDED.revs.length;
      ci.textContent=n?n+" ajout(s) prêt(s) à diffuser":"aucun ajout en attente";
      ci.className="ch "+(n?"te":"in");
    }
  },2000);
  setInterval(refreshCap,20000);
}

/* ── démarrage ── */
function boot(){
  safe(function(){loadAux();loadAcc();loadNf()},"init-stockage");
  window.__pwSeen=tierPw();
  loadAll().then(function(loaded){
    if(!loaded||!CAT.length){return resetSeed().then(function(){return true})}
    return true;
  }).catch(function(e){
    K.err("chargement base : "+((e&&e.message)||e));
    return resetSeed();
  }).then(function(){
    if(!FAULTS.length)FAULTS=FAULTS0.map(function(f){return Object.assign({},f)});
    reindex();
    amplify(false);
    safe(bind,"liaison");
    safe(sync,"cascade");
    safe(scanGaps,"lacunes");
    safe(function(){audit();renderDom();renderAll();renderBell();renderLaunch()},"premier-rendu");
    K.ready=true;
    safe(function(){K.set(selfCheck())},"auto-vérification");
    refreshCap();
    if(K.clearAdmin)K.clearAdmin();
    var ses=null;
    try{ses=JSON.parse(localStorage.getItem("kf.ses")||"null")}catch(e){}
    if(K.role){ROLE=K.role;TIER=K.tier;safe(afterEnter,"session active")}
    else if(ses&&ses.r==="tier"){
      var t=tierByName(ses.n||"");
      if(t&&t.status==="granted")K.unlock("tier",t.name);
      else{try{localStorage.removeItem("kf.ses")}catch(e){}safe(renderLaunch,"accueil")}
    }else safe(renderLaunch,"accueil");
    setTimeout(function(){
      if(K.clearAdmin)K.clearAdmin();
      if(!ROLE)maybeAutoUpdate();
    },900);
    if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
