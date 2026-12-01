/* ═══ KEV FUSION 2026 — MOTEUR v29 · IndexedDB haute capacité ═══ */
(function(){
"use strict";
var K=window.KF,E=window.ECM,D=window.KFD;
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function el(t,c,h){var n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n}
function safe(f,n){try{return f()}catch(e){K.err(n+": "+((e&&e.message)||e));return null}}
if(!D||!D.RAW||!D.FAULTS){K.set([{ok:false,l:"data.js chargé",d:"absent ou incomplet",f:true}]);return}

/* ═══════════════════════════════════════════════════════════════
   COUCHE DE STOCKAGE : IndexedDB (prioritaire) + localStorage (repli)
   Fragmente les données en 4 clés pour éviter les blobs géants.
   ═══════════════════════════════════════════════════════════════ */
var Store=(function(){
  var DB_NAME="kev_fusion_2026",DB_VER=1,STORE="data";
  var db=null,ready=false,mode="none",lastErr=null;
  function open(){
    return new Promise(function(resolve){
      if(!window.indexedDB){mode="ls";resolve(false);return}
      try{
        var req=indexedDB.open(DB_NAME,DB_VER);
        var done=false;
        var timeout=setTimeout(function(){if(!done){done=true;mode="ls";resolve(false)}},3000);
        req.onupgradeneeded=function(ev){
          var d=ev.target.result;
          if(!d.objectStoreNames.contains(STORE))d.createObjectStore(STORE);
        };
        req.onsuccess=function(ev){
          if(done)return;done=true;clearTimeout(timeout);
          db=ev.target.result;ready=true;mode="idb";
          db.onversionchange=function(){try{db.close()}catch(e){}ready=false};
          resolve(true);
        };
        req.onerror=function(){if(!done){done=true;clearTimeout(timeout);mode="ls";resolve(false)}};
        req.onblocked=function(){if(!done){done=true;clearTimeout(timeout);mode="ls";resolve(false)}};
      }catch(e){lastErr=e;mode="ls";resolve(false)}
    });
  }
  function get(k){
    return new Promise(function(resolve){
      if(mode==="idb"&&ready){
        try{
          var tx=db.transaction(STORE,"readonly");
          var st=tx.objectStore(STORE);
          var r=st.get(k);
          r.onsuccess=function(){resolve(r.result===undefined?null:r.result)};
          r.onerror=function(){resolve(null)};
        }catch(e){resolve(null)}
      }else{
        try{
          var v=localStorage.getItem("kf.idb."+k);
          resolve(v?JSON.parse(v):null);
        }catch(e){resolve(null)}
      }
    });
  }
  function set(k,v){
    return new Promise(function(resolve){
      if(mode==="idb"&&ready){
        try{
          var tx=db.transaction(STORE,"readwrite");
          var st=tx.objectStore(STORE);
          st.put(v,k);
          tx.oncomplete=function(){resolve(true)};
          tx.onerror=function(){resolve(fallbackSet(k,v))};
          tx.onabort=function(){resolve(fallbackSet(k,v))};
        }catch(e){resolve(fallbackSet(k,v))}
      }else resolve(fallbackSet(k,v));
    });
  }
  function fallbackSet(k,v){
    try{
      localStorage.setItem("kf.idb."+k,JSON.stringify(v));
      mode="ls";return true;
    }catch(e){lastErr=e;return false}
  }
  function del(k){
    return new Promise(function(resolve){
      if(mode==="idb"&&ready){
        try{
          var tx=db.transaction(STORE,"readwrite");
          tx.objectStore(STORE).delete(k);
          tx.oncomplete=function(){resolve(true)};
          tx.onerror=function(){resolve(true)};
        }catch(e){resolve(true)}
      }else{try{localStorage.removeItem("kf.idb."+k);resolve(true)}catch(e){resolve(true)}}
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
  function clearAll(){
    return new Promise(function(resolve){
      if(mode==="idb"&&ready){
        try{
          var tx=db.transaction(STORE,"readwrite");
          tx.objectStore(STORE).clear();
          tx.oncomplete=function(){resolve(true)};
          tx.onerror=function(){resolve(true)};
        }catch(e){resolve(true)}
      }else{
        ["cat","faults","revs","meta"].forEach(function(k){
          try{localStorage.removeItem("kf.idb."+k)}catch(e){}
        });
        resolve(true);
      }
    });
  }
  function info(){return{mode:mode,ready:ready,idb:mode==="idb"&&ready,error:lastErr}}
  return{open:open,get:get,set:set,del:del,estimate:estimate,persist:persist,persisted:persisted,clearAll:clearAll,info:info};
})();

if(!D||!D.RAW||!D.FAULTS){K.set([{ok:false,l:"data.js chargé",d:"absent ou incomplet",f:true}]);return}
var FUEL=D.FUEL,SEV=D.SEV,KIND=D.KIND,DOM=D.DOM,TQ=D.TQ,DTC=D.DTC,P=D.P,SEG=D.SEG;
var DM={};DOM.forEach(function(d){DM[d[0]]={n:d[1],i:d[2],c:d[3]}});
var KCL={rappel:"kr",campagne:"kc",tsb:"kt",panne:"kp"},SCL={critique:"sc",eleve:"se",moyen:"sm",info:"si"};
var ENG=D.ENG.map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3],r[4],r[5]]});
var EVA=D.EVA.map(function(r){return[new RegExp(r[0]),r[1],r[2],r[3]]});
function NFD(s){return String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function norm(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function slug(s){return NFD(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function Y(v){var n=parseInt(v,10);if(isNaN(n))return 2006;return n<100?2000+n:n}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function nf(n){return Number(n).toLocaleString("fr-FR")}
function kw(h){return Math.round(h/1.35962)}
function csv(s){return String(s||"").split(",").map(function(x){return x.trim()}).filter(Boolean)}
function moT(m){if(!m)return"—";var y=Math.floor(m/12),r=m%12;return(y?y+" ans":"")+(y&&r?" ":"")+(r?r+" mois":"")}
function dtT(t){return new Date(t).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}
function bytes(n){if(!n)return"0 o";var u=["o","Ko","Mo","Go"],i=0;while(n>=1024&&i<3){n/=1024;i++}return(i?n.toFixed(1):Math.round(n))+" "+u[i]}

/* ── spec / helpers moteur ── */
function spec(e){var code=String(e.code||"").toUpperCase(),ev=e.fuel==="EV";
var b=(String(e.tech||"").match(/([\d]+[,.]?[\d]*)\s*kWh/i)||[])[1];
var kwh=b?parseFloat(String(b).replace(",",".")):null;
if(ev){var a=["Synchrone aimants permanents",400,"Plateforme EV"],i;
for(i=0;i<EVA.length;i++)if(EVA[i][0].test(code)){a=[EVA[i][1],EVA[i][2],EVA[i][3]];break}
var v=(String(e.tech||"").match(/(400|800)\s*V/i)||[])[1];
return{ev:1,kwh:kwh,arch:a[0],volt:v?+v:a[1],plat:a[2],disp:null,cyl:null,lay:e.hp>350?"Double moteur AWD":"Moteur unique",
feed:"Électrique · onduleur triphasé",dist:"Réducteur rapport fixe",tq:null,tqE:0,exact:1}}
var s=null,j;for(j=0;j<ENG.length;j++)if(ENG[j][0].test(code)){s=ENG[j];break}
var fl=(String(e.fam||"").match(/(\d[.,]\d)/)||[])[1];
var nom=fl?Math.round(parseFloat(fl.replace(",","."))*1000):null;
var disp=s?s[1]:nom,cyl=s?s[2]:(disp?(disp<1300?3:disp<2600?4:disp<3400?6:8):null);
var t=TQ[slug(String(e.code||"").split(/[^A-Za-z0-9-]/)[0])+"|"+e.hp]||TQ[slug(e.fam)+"|"+e.hp]||null;
var o={ev:0,kwh:null,disp:disp,exact:!!s,cyl:cyl,lay:s?s[3]:(cyl?cyl+" en ligne":"—"),
feed:s?s[4]:(e.fuel==="D"?"Diesel common rail":"Essence injection"),
dist:s?s[5]:(/chaîne|chaine/i.test(e.tech||"")?"Chaîne":(/courroie/i.test(e.tech||"")?"Courroie":"—")),tq:t,tqE:0};
if(!t&&e.hp){o.tq=Math.round(e.hp*1.36*(e.fuel==="D"?1.9:(/turbo/i.test(o.feed)?1.35:.95))*((disp||1600)/1600)*.62/5)*5;o.tqE=1}
return o}
function famL(e){var s=spec(e);
if(s.ev)return s.kwh?"Électrique "+String(s.kwh).replace(".",",")+" kWh":"Électrique";
var L=s.disp?(s.disp/1000).toFixed(1).replace(".",",")+" ":"";
return(L+String(e.fam||"").replace(/^\d[.,]\d\s*/,"").trim()).trim()||e.fam}
function famM(e){var s=spec(e);return s.ev?((s.kwh?s.kwh+" kWh · ":"")+s.volt+" V · "+s.plat):
((s.disp?s.disp+" cm³":"cyl. n.c.")+(s.cyl?" · "+s.cyl+" cyl.":"")+" · "+FUEL[e.fuel])}
function cond(c,e,s){switch(c){case"ice":return!s.ev;case"ev":return!!s.ev;
case"hv":return s.ev||e.fuel==="P"||e.fuel==="H";case"plug":return s.ev||e.fuel==="P";
case"diesel":return e.fuel==="D";case"petrol":return!s.ev&&e.fuel!=="D";
case"chain":return!s.ev&&/chaîne|chaine/i.test(s.dist);case"wet":return!s.ev&&/humide/i.test(s.dist);
case"dry":return!s.ev&&/courroie/i.test(s.dist)&&!/humide/i.test(s.dist);
case"turbo":return!s.ev&&/turbo/i.test(s.feed);case"scr":return/scr|adblue/i.test((e.tech||"")+" "+s.feed);
case"dpf":return e.fuel==="D"||/gpf/i.test(e.tech||"");case"egr":return e.fuel==="D"||/gpf/i.test(e.tech||"");
case"mhev":return!s.ev&&/48|mhev|isg|mild/i.test((e.tech||"")+" "+s.feed);
case"dct":return!s.ev&&/dct|dsg|e-dcs6|edc/i.test((e.tech||"")+" "+famL(e));default:return true}}
var RULES=D.RULES.map(function(r){return{id:r[0],dom:r[1].split(","),kind:r[2],sev:r[3],titre:r[4],sym:r[5],pro:r[6].split("|"),org:r[7],dtc:r[8]?r[8].split(","):[],cond:r[9]}});
function rules(e){return RULES.filter(function(r){return!e||cond(r.cond,e,spec(e))}).map(function(r){
return{id:r.id,scope:"rule",brands:[],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,titre:r.titre,sym:r.sym,
pro:r.pro.slice(),org:r.org,dtc:r.dtc.slice(),src:"Protocole atelier transversal",dom:r.dom.slice(),rule:1}})}
var RFT=[
["TAB1","tablette","panne","moyen","all","tablette multimédia : écran noir, tactile fantôme, reboots","Écran figé, touches fantômes, perte CarPlay, redémarrages.","Relever version et journaux|Contrôler nappe LVDS et masse|Mise à jour constructeur|Réinitialiser puis retester|Remplacer dalle si persistant","Dalle tactile, nappe LVDS, multimédia","U0101,U0121,B1000"],
["TAB2","tablette","panne","moyen","all","combiné : pixels, aiguilles, infos perdues","Combiné éteint, pixels morts, aiguilles figées.","Lire défauts combiné et CAN|Contrôler alimentation et masses|Vérifier version et re-flasher|Contrôler connecteur et soudures|Remplacer le combiné","Combiné, connecteur, CAN","U0155,B1000,U0073"],
["SIE1","siege","panne","moyen","all","sièges : réglages électriques, rails et mémoire","Réglage bloqué, mémoire inopérante, bruit de moteur.","Lire défauts module siège|Tester moteurs, relais, fins de course|Contrôler jeu des rails|Lubrifier et réapprendre|Remplacer moteur ou module","Moteurs, rails, module","B1000"],
["SIE2","siege","panne","moyen","all","siège : chauffage, ventilation, nappe de présence","Chauffage inopérant, voyant airbag passager erratique.","Mesurer résistance de chauffage|Contrôler nappe occupancy|Lire défauts SRS et module|Réparer connectique|Recalibrer la détection","Résistance chauffage, nappe","B0072,B0081,B1000"],
["ECL1","eclairage","panne","info","all","projecteurs LED/matrix, condensation","Phare embué, LED éteinte, clignotement.","Inspecter étanchéité et évents|Contrôler module LED|Lire défauts calculateur|Sécher ou remplacer|Recalibrer si matrix","Projecteur, module LED","B1000,U0100"],
["ECL2","eclairage","panne","info","all","feux AR, stop, clignotants, BCM","Feu inopérant, stop allumé, clignotant rapide.","Contrôler ampoules et porte-lampes|Lire défauts BCM|Mesurer tension et masses|Contrôler faisceau hayon|Remplacer module","BCM, porte-lampes, faisceau","B1000,U0100"],
["POR1","portes","panne","moyen","all","serrures, actionneurs, hayon","Porte non verrouillée, hayon bloqué.","Lire défauts modules|Tester actionneurs et micro-contacts|Contrôler alimentation|Lubrifier rails|Remplacer actionneur","Serrures, actionneurs","B1000,U0100"],
["POR2","portes","panne","info","all","ouvrants : poignées, joints, infiltrations","Eau dans habitacle, poignée décollée.","Inspecter joints, évents, évacuations|Tester poignée et câblage|Contrôler corrosion|Remplacer joint/poignée|Sécher et traiter masses","Joints, poignées","B1000"],
["CLE1","cle","panne","eleve","all","clé/carte : non-détection, antidémarrage","Clé non détectée, démarrage impossible.","Contrôler pile et lecteur secours|Mesurer 12 V repos/démarrage|Tester antennes BF|Écarter interférences|Reprogrammer la clé","Pile, antennes BF, transpondeur","B1000,U0100,P0562"],
["E12","elec12","panne","eleve","all","batterie 12 V : décharge, courant de repos","Non-démarrage après immobilisation, voyants multiples.","Mesurer courant de repos|Contrôler SOH, capacité, tension|Tester alternateur / DC-DC|Identifier parasite par fusibles|Nettoyer masses","Batterie 12 V, alternateur, DC-DC","P0562,U0111,U0101"],
["E48","elec48","campagne","eleve","mhev","réseau 48 V : batterie lithium, ISG, DC-DC","Stop start inopérant, à-coups au redémarrage.","Lire codes 48 V et DC-DC|Contrôler tension, SOH, équilibrage|Tester ISG, courroie|Vérifier masses|Appliquer mise à jour","Batterie 48 V, ISG, DC-DC","P0A7F,P0562,U0111"],
["HV1","hv","panne","critique","hv","haute tension : isolement, contacteurs","Alerte isolement, immobilisation, refus de charge.","Lire défaut et valeur isolement|Mesurer au mégohmmètre par branche|Isoler clim, chauffage, OBC, pack|Contrôler humidité connecteurs|Remplacer et revalider","Câblage HV, contacteurs, compresseur","P0AA6,P0AFA,U0111"],
["HV2","hv","panne","eleve","hv","batterie HV : SOH, delta cellules","Perte d'autonomie, charge plafonnée, jauge incohérente.","Lire SOH, delta, températures|Charge lente complète 100 %|Contrôler historique charges rapides|Appliquer MAJ BMS|Remplacer module si delta persiste","Modules, BMS, sondes","P0AA6,P0AFA,P0BBD"],
["CHG1","charge","panne","eleve","plug","charge AC : OBC, câble, connecteur","Charge AC impossible ou interrompue.","Lire codes OBC et verrou|Tester plusieurs bornes et câble|Contrôler résistances CP/PP|Thermographier broches|Remplacer OBC ou connecteur","OBC, connecteur, câble","P0D11,P0C76,P0D8F"],
["CHG2","charge","panne","moyen","plug","charge DC : bridage et préconditionnement","Charge rapide lente, arrêt prématuré.","Lire historique thermique|Contrôler boucle LDR et préconditionnement|Tester plusieurs bornes DC|Vérifier verrouillage|Appliquer MAJ","BMS, boucle LDR, contacteurs","P0C00,P0AA6,P0D0A"],
["THE1","thermique","panne","eleve","ice","refroidissement : thermostat, pompe, ventilateur","Température instable, surchauffe, chauffage faible.","Lire température LDR et consigne|Test pression à froid|Contrôler pompe à eau|Tester ventilateur|Purger et contrôler vase","Thermostat, pompe, ventilateur","P0128,P0217,P0480,P00B7"],
["THE2","thermique","panne","moyen","plug","thermique EV : pompe à chaleur, boucle pack","Chauffage absent, autonomie hivernale effondrée.","Lire codes circuit thermique|Contrôler charge fluide|Tester vannes, échangeur, pompe|Vérifier sondes pack|Appliquer MAJ","Pompe à chaleur, vannes","P0C00,P0A7A"],
["CLI1","thermique","panne","moyen","all","climatisation : compresseur, fuite","Froid insuffisant, bruit, buée.","Mesurer pressions HP/BP|Recherche fuite UV|Contrôler compresseur|Remplacer filtre habitacle|Recharger selon norme","Compresseur, détendeur","P0530"],
["ADA1","adas","tsb","eleve","all","ADAS : radar, caméra, freinages intempestifs","Freinage fantôme, régulateur désengagé.","Relever version et journaux|Contrôler propreté, fixation, alignement|Vérifier géométrie|Calibration statique puis dynamique|Contrôler cohérence caméra/radar","Radar, caméra, support","U0121,U0101,C1A00"],
["CAM1","camera","panne","moyen","all","caméras recul/360 : buée et perte signal","Image trouble, lignes figées, buée.","Contrôler étanchéité et buée|Vérifier alimentation, masse, vidéo|Nettoyer optique|Calibrer après intervention|Remplacer caméra","Caméra, faisceau hayon","U0121,B1000"],
["TEL1","telematique","panne","moyen","all","télématique : eSIM, services, géolocalisation","Application déconnectée, services muets.","Contrôler module, antenne, eSIM|Vérifier couverture|Lire journaux TCU|Relancer ou re-flasher|Remplacer TCU","TCU, antenne, eSIM","U0101,U0121,P0562"],
["OTA1","telematique","tsb","moyen","all","OTA : échec de mise à jour","MAJ interrompue, écran figé, fonctions perdues.","Relever version et journaux OTA|Contrôler 12 V pendant MAJ|Re-flasher selon procédure|Réinitialiser calculateurs|Valider par essai","TCU, head unit, 12 V","U0101,U0121,P0562"],
["FRN1","freinage","panne","eleve","all","freinage : disques, plaquettes, corrosion","Vibrations pédale, bruit, distance allongée.","Mesurer épaisseur et voile|Contrôler plaquettes|Vérifier mobilité colonnettes|Contrôler liquide|Remplacer par essieu et roder","Disques, plaquettes, étriers","C1365"],
["FRN2","freinage","panne","eleve","all","frein parking électrique : actuateurs","EPB ne serre ou libère pas, voyant rouge.","Lire défauts EPB|Contrôler câbles et étriers AR|Tester commande|Remplacer actuateur|Essai en pente","Actuateurs EPB, câbles","C1365,C0561,P0562"],
["ABS1","abs","panne","eleve","all","ABS/ESP : capteur roue, couronne, bloc","Voyant ABS/ESP, roue bloquée.","Lire vitesses 4 canaux|Contrôler couronne et entrefer|Vérifier faisceau|Contrôler bloc hydraulique|Effacer puis essai","Capteurs ABS, couronnes","C1365,C0035,C0040,U0121"],
["AIR1","airbag","panne","critique","all","SRS : connectique sous siège, prétensionneurs","Voyant airbag, occupancy erratique.","Lire défauts SRS et compteurs|Contrôler connecteurs jaunes|Mesurer résistance circuits|Vérifier prétensionneurs|Effacer sans shunt","Connectique SRS, prétensionneurs","B1000,B0072,B0081"],
["CEI1","ceinture","panne","moyen","all","ceintures : enrouleur, ancrage, limiteur","Ceinture non verrouillée, enrouleur bloqué.","Contrôler verrouillage|Inspecter ancrages|Tester témoin boucle|Contrôler limiteur|Remplacer selon campagne","Enrouleur, ancrage, boucle","B0072,B1000"],
["TRN1","train","panne","eleve","all","trains : rotules, silentblocs, amortisseurs","Claquement sur bosses, tenue route dégradée.","Contrôler jeu rotules|Inspecter silentblocs|Tester amortisseurs|Écouter roulements|Remplacer par paire puis géométrie","Rotules, silentblocs, amortisseurs",""],
["GEO1","geometrie","panne","moyen","all","géométrie : parallélisme, chasse, capteur angle","Usure pneus, volant décentré, véhicule qui tire.","Contrôler pressions et usure|Mesurer parallélisme, carrossage, chasse|Vérifier hauteur caisse|Calibrer capteur angle|Contrôler crémaillère","Pneus, ressorts, capteur angle","C1A00,U0121,C1B00"],
["CAR1","carrosserie","panne","info","all","carrosserie : infiltrations, corrosion","Humidité habitacle, buée, corrosion hayon.","Localiser infiltration|Contrôler évacuations|Inspecter corrosion|Vérifier connecteurs humides|Traiter et sécuriser masses","Joints, évents, passe-câbles","B1000,U0101"],
["TRM1","transmission","tsb","eleve","dct","boîte DCT : à-coups, apprentissage, huile","À-coups démarrage, hésitation 1-2, patinage.","Lire codes TCU, adaptations, température|Contrôler niveau huile|Appliquer MAJ TCU + apprentissage|Contrôler embrayages|Seuil remplacement","Mécatronique, embrayages, huile","P0700,P1750,P0218"],
["TRM2","transmission","tsb","eleve","ice","boîte auto : convertisseur, ATF, adaptations","À-coups basse vitesse, patinage, passages brutaux.","Lire adaptations et température|Contrôler niveau ATF normé|Analyser huile|Appliquer MAJ TCU|Vidanger selon intervalle","ATF, convertisseur, mécatronique","P0700,P1750,P0741"],
["ACO1","acoups","panne","moyen","all","NVH : supports moteur/boîte, cardans","Vibrations volant/siège, clonc, bruit sourd.","Qualifier régime, vitesse, charge|Contrôler supports|Vérifier cardans, soufflets|Contrôler équilibrage|Remplacer support/cardan","Supports, cardans, soufflets",""],
["MOT1","moteur","panne","eleve","ice","consommation huile, segmentation, PCV","Baisse niveau, fumée bleue, dépôt bougies.","Quantifier conso 1 000 km|Contrôler séparateur d'huile|Endoscopie cylindres|Mesurer compressions|Contrôler joints de queues","Segments, PCV, joints de queues","P0300,P0521,P0171"],
["INJ1","injection","panne","critique","ice","injection : pompe HP, rail, injecteurs","Démarrage difficile, mode dégradé, à-coups, calage.","Lire pression rail consigne/réel|Contrôler alimentation BP|Test débits retour|Contrôler régulateur|Remplacer pompe HP et rincer","Pompe HP, rail, injecteurs","P0087,P0088,P0191"],
["ALL1","allumage","panne","moyen","petrol","allumage : bougies, bobines, ratés","À-coups, voyant clignotant, perte puissance.","Lire compteurs ratés|Permuter bobines et bougies|Contrôler écartement, couple|Mesurer compressions|Respecter intervalle bougies","Bougies, bobines, faisceau","P0300,P0301,P0302"],
["SUR1","suralim","panne","eleve","turbo","suralimentation : turbo, GAV, fuites","Sifflement, perte puissance, mode dégradé.","Lire pression consigne/réel|Tester actionneur GAV|Recherche fuite fumée|Contrôler jeux et alim huile|Vérifier ΔP FAP","Turbo, GAV, wastegate, durites","P0299,P0234,P2263,P00AF"],
["DEP1","depol","panne","eleve","dpf","dépollution : EGR, FAP/GPF, régénérations","Perte puissance, fumée, régénérations rapprochées.","Lire position EGR et charge suie|Contrôler refroidisseur EGR et ΔP FAP|Vérifier niveau et odeur huile|Régénération forcée|Nettoyer ou remplacer","Vanne EGR, FAP, capteur ΔP","P0401,P2002,P2463,P242F"],
["DIS1","distribution","tsb","eleve","chain","distribution : chaîne, tendeur, calage","Claquement à froid, corrélation vilo/AAC.","Contrôler synchro oscilloscope|Mesurer allongement|Inspecter tendeur, patins|Vérifier pression huile|Remplacer kit complet","Kit chaîne, tendeur, patins","P0016,P0017,P0011,P0335"],
["DIS2","distribution","rappel","critique","wet","courroie humide : dégradation, crépine","Bruit courroie, débris huile, voyant pression.","Mesurer largeur au gabarit|Déposer carter et inspecter crépine|Contrôler pression à chaud|Remplacer kit + pompe + crépine|Vidange huile normée","Courroie humide, pompe, crépine","P0016,P0521,P0087,P0341"],
["AUT1","autonomie","panne","moyen","all","autonomie/consommation : écart au réel","Autonomie réelle inférieure, conso en hausse.","Comparer conso sur trajet témoin|Contrôler pressions et usure pneus|Vérifier freins traînants|Contrôler pompe à chaleur|Lire SOH et température pack","Pneus, étriers, pompe à chaleur","P0C00,P0AA6,C1365"]
];
function virts(e){var s=spec(e),out=[];RFT.forEach(function(t){if(!cond(t[4],e,s))return;
out.push({id:"RF-"+e.model+"-"+e.gk.replace("|","_")+"-"+e.hp+"-"+t[0],scope:"power",hpv:e.hp,brands:[e.brand],
target:e.famKey,kind:t[2],sev:t[3],y0:e.y0,y1:e.y1,titre:e.brandName+" "+e.modelName+" "+e.hp+" ch — "+t[5],
sym:t[6],pro:t[7].split("|"),org:t[8],dtc:csv(t[9]),src:"Renfort mégabase · "+e.hp+" ch",dom:[t[1]],virt:1})});return out}

var MISS={
geely:["Geely","CN","EX5|EX5|25|27|E|Électrique:218@60.2:SEA:EV\nStarray|Starray EM-i|25|27|E|1.5 PHEV:218,262:JLH:P\nCoolray|Coolray|24|27|U|1.5 Turbo:177:JLH"],
changan:["Changan","CN","CS75|CS75 Plus|24|27|E|1.5 Turbo:178,188:JLH\nUniK|Uni-K|24|27|W|1.5 PHEV:340:JLH:P"],
aion:["GAC Aion","CN","Y|Aion Y|24|27|E|Électrique:204@63.2,204@76.8:EV-AION:EV\nV|Aion V|24|27|W|Électrique:204@75.3,248@90:EV-AION:EV"],
denza:["Denza","CN","D9|D9|25|27|V|Électrique:313@103:BYD:EV;1.5 DM-i:408@40:BYD-DMI:P"],
liauto:["Li Auto","CN","L7|L7|24|27|W|1.5 EREV:449@42.8:RE-ROT:P\nL9|L9|24|27|W|1.5 EREV:449@52.3:RE-ROT:P"],
maxus:["Maxus","CN","Euniq5|Euniq 5|21|27|M|Électrique:177@52.5,177@70:EV-MX5:EV\nT90|T90 EV|22|27|P|Électrique:204@88.5:EV-MXT9:EV"],
dongfeng:["DFSK / Dongfeng","CN","S580|580 Glory|23|27|S|1.5 Turbo:145:JLH\nSeres5|Seres 5|24|27|E|Électrique:299@80:EV-SER5:EV"],
infiniti:["Infiniti","JP","Q30|Q30|17|20|K|1.6 Turbo:122,156:M270;2.0 Turbo:211:M274\nQ50|Q50|17|22|B|2.0 Turbo:211:M274;3.0 V6:405:VR38"],
alpina:["Alpina","DE","B3|B3|20|27|B|3.0 Biturbo:462,495:S58\nXD3|XD3|18|27|W|3.0 Diesel:388,408:B57:D"],
ineos:["Ineos","GB","Grenadier|Grenadier|23|27|W|3.0 Diesel:249,286:B57:D;3.0 Essence:360,405:B58"],
acura:["Acura","JP","MDX|MDX|17|24|W|3.5 V6:294:2GR\nZDX|ZDX|24|27|J|Électrique:358@102,500@102:EV-ULT:EV"],
buick:["Buick","US","EncoreGX|Encore GX|20|26|U|1.3 Turbo:155:A14\nElectraE5|Electra E5|24|27|J|Électrique:245@68:EV-ULT:EV"],
rivian:["Rivian","US","R1T|R1T|24|27|P|Électrique:542@135,1025@180:EV-RIV:EV\nR1S|R1S|24|27|W|Électrique:542@135:EV-RIV:EV"],
wuling:["Wuling","CN","MiniEV|Hongguang Mini EV|22|27|Y|Électrique:27@9.3,41@13.9:EV-WUL:EV\nBingo|Bingo|24|27|C|Électrique:68@31.9,102@37.9:EV-WUL:EV"],
exeed:["Exeed","CN","TXL|TXL|24|27|W|1.6 T-GDi:186:SQR;2.0 T-GDi:261:SQR"],
jetour:["Jetour","CN","Dashing|Dashing|24|27|E|1.6 T-GDi:186:SQR;1.5 PHEV:347:SQR:P"]
};
var LADDER={EB2:[75,82,100,110,130,155],EB2LTEDH:[100,136,145,156],DV5:[100,110,120,130],DV6:[75,90,100,110,112,120],
DW10:[120,130,145,150,160,163,177,180],EP6:[150,156,163,175,180,200,208,225,250,270],DKL:[95,110,115],DPC:[130,150],
DUV:[130,150],DSU:[115,150,200],DTU:[150,193],CZP:[190,220,230,245,265,280,300,310],B38:[102,136,140,156],
B48:[156,178,184,192,204,245,252,258,306],B58:[340,374,381,387],B47:[116,143,150,177,190,211],B57:[265,286,298,300,340],
M282:[136,163],M254:[170,190,204,258],OM654:[150,163,190,194,197,200,220,265],M15A:[116,125,130],M20A:[170,184,196,197,199],
A25A:[218,222,236,240,244,306,309,320,342],G3L:[90,100,110,120],G4FT:[150,180,198],G4LE:[141,183,215,230],
D4FE:[115,136],B3CA:[100,125,140,200],B7JA:[125,155],BKF:[105,130,170,185],K9K:[75,85,90,95,106,110,115],
H5H:[115,130,140,150,155,160],H4M:[140,145,155],GME:[200,268,280],SQR:[147,156,185,186],K4M:[105,110,115],TU5:[90,110,120]};

var LS={aux:"kf.aux.v28",acc:"kf.acc.v28",nf:"kf.nf.v28",pw:"kf.pw.v28"};
var REVS0=D.REVS.map(function(r){return{id:r[0],brands:r[1]==="ALL"?Object.keys(D.RAW):r[1].split(","),match:r[2],organ:r[3],oldKm:r[4],newKm:r[5],oldMo:r[6],newMo:r[7],src:r[8],note:r[9],y0:2006,y1:2027}});
var FAULTS0=D.FAULTS.map(function(x){return{id:x[0],scope:x[1],brands:x[2]==="ALL"?Object.keys(D.RAW):x[2].split(","),target:x[3],kind:x[4],sev:x[5],y0:x[6],y1:x[7],titre:x[8],sym:x[9],pro:x[10].split("|"),org:x[11],dtc:x[12]?x[12].split(","):[],src:x[13],dom:x[14].split(",")}});

var CAT=[],FAULTS=[],REVC=[],NOTES={},VIEWS=[],TIERS=[],NOTIF=[],AUDIT=null,UPD=[],GAPS=[],GAPLOG=[];
var UPDMETA={last:0,auto:true};
var ROLE=null,TIER=null,admTimer=null,CO={},openC=null,undoSnap=null,busy=false,waitName="";
var SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};
var FIL={q:"",sev:[],kind:"",sort:"sev",bs:true,rules:true,done:false,dom:[]};
var USE={km:15000,sev:"normal",clim:"tempere"};
var CUI={q:"",sort:"brand",dir:1,page:0,size:40,sel:[]};
var FSEL=[],revQ="",tsbQ="",fLimit=200,gapFil="";
var EIX={all:[],byBrand:{},byFam:{},byModel:{}},FIX={brand:{},engine:{},model:{},power:{},all:[]};
var STORAGE_CAP={usage:0,quota:0,persist:false,size:0};

function canW(){return ROLE==="admin"}
function tierPw(){try{return localStorage.getItem(LS.pw)||"Expert83"}catch(e){return"Expert83"}}
function B(id){for(var i=0;i<CAT.length;i++)if(CAT[i].id===id)return CAT[i];return null}
function M(b,m){var x=B(b);if(!x)return null;for(var i=0;i<x.models.length;i++)if(x.models[i].id===m)return x.models[i];return null}
function ov(a,b,c,d){return a<=d&&c<=b}
function allRevs(){return REVS0.concat(REVC)}

function reindex(){EIX={all:[],byBrand:{},byFam:{},byModel:{}};
CAT.forEach(function(b){b.models.forEach(function(m){m.engines.forEach(function(e){EIX.all.push(e);
(EIX.byBrand[b.id]=EIX.byBrand[b.id]||[]).push(e);
var kf=b.id+"|"+e.famKey;(EIX.byFam[kf]=EIX.byFam[kf]||[]).push(e);
var km=b.id+"|"+m.id;(EIX.byModel[km]=EIX.byModel[km]||[]).push(e)})})});
FIX={brand:{},engine:{},model:{},power:{},all:[]};
FAULTS.forEach(function(f){FIX.all.push(f);if(f.scope==="rule")return;
(f.brands||[]).forEach(function(b){
if(f.scope==="brand")(FIX.brand[b]=FIX.brand[b]||[]).push(f);
else if(f.scope==="engine"){var k=b+"|"+slug(f.target);(FIX.engine[k]=FIX.engine[k]||[]).push(f)}
else if(f.scope==="power"){var kp=b+"|"+slug(f.target)+"|"+f.hpv;(FIX.power[kp]=FIX.power[kp]||[]).push(f)}
else if(f.scope==="model")csv(f.target).forEach(function(m){var k=b+"|"+m;(FIX.model[k]=FIX.model[k]||[]).push(f)})})})}

/* ═══════════════════════════════════════════════════════════════
   PERSISTANCE ASYNCHRONE — fragmentation en 4 clés
   ═══════════════════════════════════════════════════════════════ */
function saveDB(){
  var cat=packCat(),faults=packFaults(),revs=packRevs(),meta={upd:UPD,meta:UPDMETA,gaplog:GAPLOG,v:29};
  return Promise.all([
    Store.set("cat",cat),Store.set("faults",faults),Store.set("revs",revs),Store.set("meta",meta)
  ]).then(function(results){
    var ok=results.every(function(x){return x!==false});
    if(!ok){
      toast("Stockage saturé — exportez la base pour la sauvegarder","ba");
      return false;
    }
    refreshCap();
    return true;
  });
}
function persist(){return saveDB()}
function loadDB(){
  return Promise.all([Store.get("cat"),Store.get("faults"),Store.get("revs"),Store.get("meta")])
    .then(function(r){
      var cat=r[0],faults=r[1],revs=r[2],meta=r[3];
      if(!cat||!cat.length){
        var migrated=migrateFromLocalStorage();
        if(migrated){cat=migrated.cat;faults=migrated.faults;revs=migrated.revs;meta=migrated.meta}
      }
      if(cat&&cat.length){
        CAT=unpackCat(cat);FAULTS=unpackFaults(faults||[]);REVC=unpackRevs(revs||[]);
        if(meta){UPD=meta.upd||[];GAPLOG=meta.gaplog||[];
          UPDMETA=Object.assign({last:0,lastMaint:0,lastAmp:0,auto:true},meta.meta||{})}
        return true;
      }
      return false;
    });
}
function migrateFromLocalStorage(){
  var keys=["kf.db.v28","kf.db.v26","kf.db.v25","kf.db.v23","kf.db.v16"];
  for(var i=0;i<keys.length;i++){
    try{
      var v=localStorage.getItem(keys[i]);
      if(!v)continue;
      var d=JSON.parse(v);
      if(d&&d.cat&&d.cat.length){
        localStorage.removeItem(keys[i]);
        var cat=packCatFromArray(d.cat),faults=packFaultsFromArray(d.faults||[]),
            revs=packRevsFromArray(d.revs||[]),meta={upd:d.upd||[],meta:d.meta||d.enr||{},gaplog:d.gaplog||[],v:29};
        Store.set("cat",cat);Store.set("faults",faults);Store.set("revs",revs);Store.set("meta",meta);
        toast("Migration depuis localStorage réussie","ok");
        return{cat:cat,faults:faults,revs:revs,meta:meta};
      }
    }catch(e){}
  }
  return null;
}
function saveAux(){try{localStorage.setItem(LS.aux,JSON.stringify({notes:NOTES,views:VIEWS}))}catch(e){}}
function loadAux(){try{var d=JSON.parse(localStorage.getItem(LS.aux)||"{}");NOTES=d.notes||{};VIEWS=d.views||[]}catch(e){NOTES={};VIEWS=[]}}
function saveAcc(){try{localStorage.setItem(LS.acc,JSON.stringify(TIERS));ping()}catch(e){}}
function loadAcc(){try{TIERS=JSON.parse(localStorage.getItem(LS.acc)||"[]")||[]}catch(e){TIERS=[]}}
function saveNf(){try{localStorage.setItem(LS.nf,JSON.stringify(NOTIF.slice(0,80)));ping()}catch(e){}}
function loadNf(){try{NOTIF=JSON.parse(localStorage.getItem(LS.nf)||"[]")||[]}catch(e){NOTIF=[]}}

/* ── packing/unpacking pour IndexedDB (optimisé) ── */
function packCat(){return CAT.map(function(b){return[b.id,b.name,b.country,b.models.map(function(m){
  return[m.id,m.name,m.y0,m.y1,m.seg,m.engines.map(function(e){
    return[e.fam,e.hp,e.code,e.fuel,e.y0,e.y1,e.tech]
  })]
})]})}
function unpackCat(arr){return(arr||[]).map(function(b){
  var bo={id:b[0],name:b[1],country:b[2]||"—",models:[]};
  (b[3]||[]).forEach(function(m){
    var mo={id:m[0],name:m[1],y0:m[2],y1:m[3],seg:m[4]||"Véhicule",brand:bo.id,brandName:bo.name,engines:[]};
    (m[5]||[]).forEach(function(e,i){
      var eng={key:bo.id+"/"+mo.id+"/"+slug(e[0])+"/"+e[1]+"/"+i,fam:e[0],famKey:slug(e[0]),hp:e[1],
        code:e[2]||"—",fuel:FUEL[e[3]]?e[3]:"E",y0:e[4],y1:e[5],tech:e[6]||"",
        brand:bo.id,brandName:bo.name,model:mo.id,modelName:mo.name,seg:mo.seg,my0:mo.y0,my1:mo.y1};
      var s=spec(eng);eng.gk=eng.famKey+(s.ev?"|"+(s.kwh||""):"");eng.disp=s.ev?s.kwh:s.disp;
      mo.engines.push(eng);
    });
    bo.models.push(mo);
  });
  return bo;
})}
function packFaults(){return FAULTS.map(function(f){return[f.id,f.scope,f.brands,f.target,f.kind,f.sev,f.y0,f.y1,f.titre,f.sym,f.pro,f.org,f.dtc,f.src,f.dom,f.hpv||0,f.detail||null]})}
function unpackFaults(arr){return(arr||[]).map(function(f){return{id:f[0],scope:f[1],brands:f[2]||[],target:f[3],kind:f[4],sev:f[5],y0:f[6],y1:f[7],titre:f[8],sym:f[9],pro:f[10]||[],org:f[11],dtc:f[12]||[],src:f[13],dom:f[14]||[],hpv:f[15]||0,detail:f[16]||null,q:f[16]?quality(f):0}})}
function packRevs(){return REVC.map(function(r){return[r.id,r.brands,r.match,r.organ,r.oldKm,r.newKm,r.oldMo,r.newMo,r.src,r.note,r.y0,r.y1]})}
function unpackRevs(arr){return(arr||[]).map(function(r){return{id:r[0],brands:r[1]||[],match:r[2],organ:r[3],oldKm:r[4],newKm:r[5],oldMo:r[6],newMo:r[7],src:r[8],note:r[9],y0:r[10]||2006,y1:r[11]||2027}})}
function packCatFromArray(arr){return arr}
function packFaultsFromArray(arr){return arr.map(function(f){return[f.id,f.scope,f.brands,f.target,f.kind,f.sev,f.y0,f.y1,f.titre,f.sym,f.pro,f.org,f.dtc,f.src,f.dom,f.hpv||0,f.detail||null]})}
function packRevsFromArray(arr){return arr.map(function(r){return[r.id,r.brands,r.match,r.organ,r.oldKm,r.newKm,r.oldMo,r.newMo,r.src,r.note,r.y0,r.y1]})}

function refreshCap(){
  Store.estimate().then(function(e){
    STORAGE_CAP.usage=e.usage||0;STORAGE_CAP.quota=e.quota||0;
    Store.persisted().then(function(p){STORAGE_CAP.persist=!!p;renderStore()});
  });
}

/* ── mkEng / parseLine / resetSeed ── */
function mkEng(b,m,fam,hps,code,fu,y0,y1,tech){var out=[];
String(hps).split(",").filter(Boolean).forEach(function(h,i){var q=h.split("@"),hp=parseInt(q[0],10)||0,kwh=q[1];
var t=(tech||"")+(kwh?((tech?" · ":"")+kwh+" kWh"):"");
var o={key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+i,fam:fam,famKey:slug(fam),hp:hp,code:code||"—",
fuel:FUEL[fu]?fu:"E",y0:y0,y1:y1,tech:t,brand:b.id,brandName:b.name,model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1};
var sp=spec(o);o.gk=o.famKey+(sp.ev?"|"+(sp.kwh||""):"");o.disp=sp.ev?sp.kwh:sp.disp;out.push(o)});return out}
function parseLine(b,line){var p=line.split("|");if(p.length<6)return null;
var y0=Y(p[2]),y1=Y(p[3]);if(y1<y0)y1=y0;
var mo={id:p[0],name:p[1],y0:y0,y1:y1,seg:SEG[p[4]]||p[4]||"Véhicule",brand:b.id,brandName:b.name,engines:[]};
String(p[5]).replace(/@([a-zA-Z0-9])/g,function(m,k){return P[k]||m}).split(";").filter(Boolean).forEach(function(t){
var e=t.split(":");if(!e[0])return;var yr=String(e[4]||"").split("-");
var a=yr[0]?Y(yr[0]):y0,z=yr[1]?Y(yr[1]):y1;
mo.engines=mo.engines.concat(mkEng(b,mo,e[0],e[1]||"0",e[2],e[3],Math.max(a,y0),Math.min(z,y1),e[5]||""))});
return mo}
function resetSeed(){CAT=[];Object.keys(D.RAW).forEach(function(bid){var r=D.RAW[bid];
var b={id:bid,name:r[0],country:r[1],models:[]};
String(r[2]).split("\n").map(function(l){return l.trim()}).filter(Boolean).forEach(function(l){
var mo=parseLine(b,l);if(mo&&mo.engines.length)b.models.push(mo)});
if(b.models.length)CAT.push(b)});
FAULTS=FAULTS0.map(function(f){return Object.assign({},f)});REVC=[];UPD=[];GAPLOG=[];reindex();return saveDB()}

var BC=null;try{BC=new BroadcastChannel("kf26")}catch(e){}
function ping(){try{if(BC)BC.postMessage({t:"s"})}catch(e){}}
function toast(m,t,un){var box=$("toasts");if(!box)return;t=t||"in";
var ic={ok:"i-check",ba:"i-warn",wa:"i-warn",in:"i-info",te:"i-user"}[t]||"i-info";
var n=el("div","to "+t,'<svg class="i"><use href="#'+ic+'"/></svg><div style="flex:1;min-width:0">'+esc(m)+'</div>');
if(un){var b=el("button","ud","Annuler");b.type="button";b.onclick=function(){un();n.remove()};n.appendChild(b)}
box.appendChild(n);setTimeout(function(){n.remove()},un?8000:4200)}
function notify(type,txt,meta){NOTIF.unshift({id:"N"+Date.now()+Math.random().toString(36).slice(2,5),type:type,txt:txt,meta:meta||"",ts:Date.now(),read:false});saveNf();renderBell()}
function snapshot(){undoSnap=JSON.stringify({cat:packCat(),faults:packFaults(),revs:packRevs()})}
function undo(){if(!undoSnap){toast("Rien à annuler","in");return}
var d=JSON.parse(undoSnap);CAT=unpackCat(d.cat);FAULTS=unpackFaults(d.faults);REVC=unpackRevs(d.revs);undoSnap=null;reindex();persist();
audit();renderAudit();sync();renderDom();renderAll();toast("Opération annulée","ok")}

/* ── combos / cascade / corrélation ── */
function Combo(host,ph,cb){this.h=host;this.ph=ph;this.cb=cb;this.items=[];this.value="";this.dis=true;this.sig="";
host.innerHTML="";this.btn=el("button","cb");this.btn.type="button";this.btn.setAttribute("aria-expanded","false");
this.clr=el("span","ccl",'<svg class="i"><use href="#i-x"/></svg>');
host.appendChild(this.btn);host.appendChild(this.clr);var s=this;
this.btn.onclick=function(){s.toggle()};this.clr.onclick=function(e){e.stopPropagation();s.pick("")};
this.btn.onkeydown=function(e){if(e.key==="ArrowDown"||e.key==="Enter"){e.preventDefault();s.open()}};this.render()}
Combo.prototype.set=function(it,v,dis){var sig=JSON.stringify(it.map(function(i){return[i.v,i.t,i.m]}))+"|"+v+"|"+!!dis;
if(sig===this.sig)return;this.sig=sig;this.items=it;this.value=v||"";this.dis=!!dis;this.render();if(openC===this)this.fill()};
Combo.prototype.cur=function(){var v=this.value;return this.items.filter(function(i){return String(i.v)===String(v)})[0]};
Combo.prototype.render=function(){var c=this.cur();this.h.dataset.f=this.value?"1":"0";this.btn.disabled=this.dis;
this.btn.innerHTML=(c?'<span class="v">'+esc(c.t)+'</span>'+(c.m?'<span class="m">'+esc(c.m)+'</span>':''):
'<span class="p">'+esc(this.ph)+'</span>')+'<svg class="i ar"><use href="#i-chev"/></svg>'};
Combo.prototype.toggle=function(){openC===this?this.close():this.open()};
Combo.prototype.open=function(){if(this.dis)return;if(openC&&openC!==this)openC.close();openC=this;
this.h.dataset.open="1";this.btn.setAttribute("aria-expanded","true");
var L=$("pop");L.innerHTML="";this.pop=el("div","pp");
var sb=el("div","pps");this.inp=el("input");this.inp.type="search";this.inp.placeholder="Filtrer sans accent…";sb.appendChild(this.inp);
this.list=el("div","ppl");this.foot=el("div","ppf");
this.pop.appendChild(sb);this.pop.appendChild(this.list);this.pop.appendChild(this.foot);L.appendChild(this.pop);
this.pop.style.pointerEvents="auto";this.place();this.fill();var s=this;
this.inp.oninput=function(){s.fill()};this.inp.onkeydown=function(e){s.key(e)};
if(this.items.length<=7)sb.style.display="none";
setTimeout(function(){if(s.items.length>7&&s.inp)s.inp.focus()},30);
this._o=function(e){if(s.pop&&!s.pop.contains(e.target)&&!s.h.contains(e.target))s.close()};
setTimeout(function(){document.addEventListener("pointerdown",s._o)},0);
this._r=function(){s.place()};window.addEventListener("scroll",this._r,true);window.addEventListener("resize",this._r)};
Combo.prototype.place=function(){if(!this.pop)return;var r=this.btn.getBoundingClientRect();
var w=Math.min(Math.max(r.width,230),window.innerWidth-16);
var below=window.innerHeight-r.bottom-12,up=below<200&&r.top>below;
this.pop.style.width=w+"px";this.pop.style.left=clamp(r.left,8,window.innerWidth-w-8)+"px";
this.pop.style.maxHeight=Math.min(330,Math.max(150,up?r.top-12:below))+"px";
if(up){this.pop.style.top="auto";this.pop.style.bottom=(window.innerHeight-r.top+6)+"px"}
else{this.pop.style.bottom="auto";this.pop.style.top=(r.bottom+6)+"px"}};
Combo.prototype.fill=function(){var q=this.inp.value||"",nq=norm(q),s=this;
var a=this.items.filter(function(i){return!nq||norm(i.t+" "+(i.m||"")).indexOf(nq)>=0});
this.view=a;this.idx=Math.max(0,a.map(function(i){return String(i.v)}).indexOf(String(this.value)));
this.list.innerHTML=a.length?"":'<div class="ey" style="padding:18px"><p>Aucun résultat — essayez sans accent</p></div>';
a.forEach(function(i,n){var d=el("div","op"+(n===s.idx?" cu":""));
d.setAttribute("aria-selected",String(String(i.v)===String(s.value)));
d.innerHTML='<div style="flex:1;min-width:0"><div class="t">'+esc(i.t)+'</div>'+(i.m?'<div class="s">'+esc(i.m)+'</div>':'')+'</div>'+(i.b?'<span class="b">'+esc(i.b)+'</span>':'');
d.onmouseenter=function(){s.idx=n};d.onclick=function(){s.pick(i.v)};s.list.appendChild(d)});
this.foot.innerHTML='<span>'+a.length+' / '+this.items.length+'</span><span>↑↓ · Entrée</span>';
var c=this.list.children[this.idx];if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest"})};
Combo.prototype.key=function(e){if(e.key==="Escape"){e.preventDefault();this.close();this.btn.focus()}
else if(e.key==="ArrowDown"){e.preventDefault();this.idx=Math.min(this.view.length-1,this.idx+1);this.fill()}
else if(e.key==="ArrowUp"){e.preventDefault();this.idx=Math.max(0,this.idx-1);this.fill()}
else if(e.key==="Enter"){e.preventDefault();var i=this.view[this.idx];if(i)this.pick(i.v)}};
Combo.prototype.pick=function(v){this.close();this.cb(String(v))};
Combo.prototype.close=function(){if(openC!==this)return;openC=null;this.h.dataset.open="0";
this.btn.setAttribute("aria-expanded","false");document.removeEventListener("pointerdown",this._o);
window.removeEventListener("scroll",this._r,true);window.removeEventListener("resize",this._r);$("pop").innerHTML="";this.pop=null};
function modelsOf(b,y,fu){var x=B(b);if(!x)return[];
return x.models.filter(function(m){return(!y||m.engines.some(function(e){return e.y0<=+y&&e.y1>=+y}))&&(!fu||m.engines.some(function(e){return e.fuel===fu}))})
.sort(function(a,c){return norm(a.name).localeCompare(norm(c.name))})}
function yearsOf(b,m,fu){var x=M(b,m);if(!x)return[];var s=[];
x.engines.forEach(function(e){if(fu&&e.fuel!==fu)return;for(var y=Math.max(e.y0,2006);y<=Math.min(e.y1,2027);y++)if(s.indexOf(y)<0)s.push(y)});
return s.sort(function(a,c){return c-a})}
function famsOf(b,m,y,fu){var x=M(b,m);if(!x)return[];var map={},order=[];
x.engines.filter(function(e){return(!y||(e.y0<=+y&&e.y1>=+y))&&(!fu||e.fuel===fu)}).forEach(function(e){
if(!map[e.gk]){map[e.gk]={k:e.gk,e:e,hp:[]};order.push(e.gk)}
if(map[e.gk].hp.indexOf(e.hp)<0)map[e.gk].hp.push(e.hp)});
return order.map(function(k){return map[k]})}
function hpsOf(b,m,y,g,fu){var x=M(b,m);if(!x)return[];
return x.engines.filter(function(e){return(!y||(e.y0<=+y&&e.y1>=+y))&&(!g||e.gk===g)&&(!fu||e.fuel===fu)}).sort(function(a,c){return a.hp-c.hp})}
function resolved(){if(!SEL.brand)return[];
return (EIX.byBrand[SEL.brand]||[]).filter(function(e){
return(!SEL.model||e.model===SEL.model)&&(!SEL.year||(e.y0<=+SEL.year&&e.y1>=+SEL.year))&&
(!SEL.fam||e.gk===SEL.fam)&&(!SEL.hp||e.hp===+SEL.hp)&&(!SEL.fuel||e.fuel===SEL.fuel)})}
function ready(){return!!(SEL.brand&&SEL.model&&SEL.fam&&SEL.hp)}
function sync(){if(!CO.brand)return;
CO.brand.set(CAT.slice().sort(function(a,b){return norm(a.name).localeCompare(norm(b.name))}).map(function(b){
var n=b.models.reduce(function(a,m){return a+m.engines.length},0);
return{v:b.id,t:b.name,m:b.models.length+" modèles · "+n+" mot.",b:b.country}}),SEL.brand,false);
var ms=SEL.brand?modelsOf(SEL.brand,SEL.year,SEL.fuel).map(function(m){
return{v:m.id,t:m.name,m:"Fabr. "+m.y0+"–"+m.y1+" · "+m.seg}}):[];
if(SEL.model&&!ms.some(function(m){return m.v===SEL.model}))SEL.model="";
CO.model.set(ms,SEL.model,!SEL.brand);
var mm=SEL.model?M(SEL.brand,SEL.model):null;
var ys=SEL.model?yearsOf(SEL.brand,SEL.model,SEL.fuel).map(function(y){
return{v:String(y),t:String(y),m:mm.engines.filter(function(e){return e.y0<=y&&e.y1>=y&&(!SEL.fuel||e.fuel===SEL.fuel)}).length+" motorisation(s)"}}):[];
if(SEL.year&&!ys.some(function(y){return y.v===SEL.year}))SEL.year="";
CO.year.set(ys,SEL.year,!SEL.model);
var fs=SEL.model?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).map(function(f){var h=f.hp.slice().sort(function(a,b){return a-b});
return{v:f.k,t:famL(f.e),m:famM(f.e),b:h.length>1?h[0]+"–"+h[h.length-1]+" ch":h[0]+" ch"}}):[];
if(SEL.fam&&!fs.some(function(f){return f.v===SEL.fam})){SEL.fam="";SEL.hp=""}
CO.fam.set(fs,SEL.fam,!SEL.model);
var hs=[],seen={};
(SEL.model?hpsOf(SEL.brand,SEL.model,SEL.year,SEL.fam,SEL.fuel):[]).forEach(function(e){var s=spec(e);
var o={v:String(e.hp),t:e.hp+" ch",m:kw(e.hp)+" kW"+(s.tq?" · "+(s.tqE?"≈":"")+s.tq+" N·m":"")+" · "+e.code};
var k=o.v+o.m;if(!seen[k]){seen[k]=1;hs.push(o)}});
if(SEL.hp&&!hs.some(function(h){return h.v===SEL.hp}))SEL.hp="";
CO.hp.set(hs,SEL.hp,!SEL.model);
[["s1",SEL.brand],["s2",SEL.model],["s3",SEL.year],["s4",SEL.fam],["s5",SEL.hp]].forEach(function(p){
var n=$(p[0]);if(n)n.classList.toggle("dn",!!p[1])});
var n=resolved().length,st=$("beState");
if(!SEL.brand){st.className="ch";st.textContent="Aucune sélection"}
else{st.className="ch "+(n?"ok":"wa");st.textContent=ready()?n+" motorisation corrélée":(n?n+" motorisation(s) — affinez":"Combinaison sans moteur")}
var b=B(SEL.brand),f=(SEL.fam&&mm)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
$("beHint").textContent=[b?b.name:null,mm?mm.name+" ("+mm.y0+"–"+mm.y1+")":null,SEL.year||null,SEL.fuel?FUEL[SEL.fuel]:null,f?famL(f.e):null,SEL.hp?SEL.hp+" ch":null].filter(Boolean).join(" › ")||"Recherche sans accent — tapez « skoda »";
var dl=$("brandList");if(dl)dl.innerHTML=CAT.map(function(x){return'<option value="'+esc(x.name)+'">'}).join("")}
function newSearch(){Object.keys(CO).forEach(function(k){CO[k].close()});
SEL={brand:"",model:"",year:"",fam:"",hp:"",fuel:""};FSEL=[];FIL.q="";$("q").value="";FIL.sev=[];FIL.kind="";FIL.dom=[];fLimit=200;
$("selKind").value="";var sf=$("selFuel");if(sf)sf.value="";
[].forEach.call($("sevSeg").querySelectorAll("button"),function(b){b.setAttribute("aria-pressed","false")});
sync();renderDom();renderAll();toast("Champs vidés — nouvelle recherche","ok")}

/* ── corrélation stricte ── */
function hits(f,e){if(f.y1<e.y0||f.y0>e.y1)return false;if(f.scope==="rule")return true;
if((f.brands||[]).indexOf(e.brand)<0)return false;
if(f.scope==="brand")return FIL.bs;
if(f.scope==="model")return csv(f.target).indexOf(e.model)>=0;
if(f.scope==="engine")return slug(f.target)===e.famKey;
if(f.scope==="power")return slug(f.target)===e.famKey&&f.hpv===e.hp;return false}
function pool(strict){var eng=resolved();if(strict&&!ready())return[];
var out=[],seen={};function add(f){if(!seen[f.id]){seen[f.id]=1;out.push(f)}}
if(eng.length){eng.forEach(function(e){
if(FIL.bs)(FIX.brand[e.brand]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
(FIX.engine[e.brand+"|"+e.famKey]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
(FIX.power[e.brand+"|"+e.famKey+"|"+e.hp]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
(FIX.model[e.brand+"|"+e.model]||[]).forEach(function(f){if(ov(f.y0,f.y1,e.y0,e.y1))add(f)});
virts(e).forEach(add)});
if(FIL.rules){var rs={};eng.forEach(function(e){rules(e).forEach(function(x){if(!rs[x.id]){rs[x.id]=1;out.push(x)}})})}
return out}
if(SEL.brand){if(FIL.bs)(FIX.brand[SEL.brand]||[]).forEach(add);
Object.keys(FIX.engine).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.engine[k].forEach(add)});
Object.keys(FIX.power).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.power[k].forEach(add)});
Object.keys(FIX.model).forEach(function(k){if(k.indexOf(SEL.brand+"|")===0)FIX.model[k].forEach(add)});
if(FIL.rules)out=out.concat(rules(null));return out}
out=FIX.all.slice();if(FIL.rules)out=out.concat(rules(null));return out}
function applyF(list){var o=list.slice(),q=norm(FIL.q);
if(q.length>=2){var t=q.split(/\s+/);o=o.filter(function(f){
var h=norm([f.titre,f.sym,f.org,f.src,KIND[f.kind],(f.dtc||[]).join(" "),f.pro.join(" "),
(f.dom||[]).map(function(d){return DM[d]?DM[d].n+" "+d:""}).join(" ")].join(" "));
return t.every(function(x){return h.indexOf(x)>=0})})}
if(FIL.sev.length)o=o.filter(function(f){return FIL.sev.indexOf(f.sev)>=0});
if(FIL.kind)o=o.filter(function(f){return f.kind===FIL.kind});
if(FIL.dom.length)o=o.filter(function(f){return(f.dom||[]).some(function(d){return FIL.dom.indexOf(d)>=0})});
if(!FIL.done)o=o.filter(function(f){return!(NOTES[f.id]&&NOTES[f.id].done)});
var s=FIL.sort;o.sort(function(a,b){if(s==="sev")return SEV[a.sev].r-SEV[b.sev].r||b.y1-a.y1;
if(s==="year")return b.y1-a.y1;if(s==="alpha")return norm(a.titre).localeCompare(norm(b.titre));
if(s==="src")return norm(a.src).localeCompare(norm(b.src));return 0});return o}
function current(){return applyF(pool(false))}
function strictCur(){return applyF(pool(true))}
function domPills(f){return(f.dom||[]).slice(0,5).map(function(d){var m=DM[d];if(!m)return"";
return'<span class="pl" style="border-color:var(--'+m.c+');color:var(--'+m.c+')"><svg class="i"><use href="#'+m.i+'"/></svg>'+esc(m.n)+'</span>'}).join("")}
function quality(f){var q=0;if(f.titre&&f.titre.length>25)q+=12;
if(f.sym&&f.sym.length>60)q+=14;else if(f.sym)q+=7;
if(f.pro&&f.pro.length>=5)q+=16;else if(f.pro&&f.pro.length>=3)q+=9;
if(f.org&&f.org.length>12)q+=10;if(f.dtc&&f.dtc.length)q+=12;
if(f.detail){if(f.detail.cond)q+=8;if(f.detail.mes&&f.detail.mes.length>=2)q+=10;
if(f.detail.ctrl&&f.detail.ctrl.length>=2)q+=10;if(f.detail.ref)q+=6;if(f.detail.grav)q+=6}
if(f.src&&f.src.length>10)q+=6;return clamp(q,0,100)}
function fCard(f,chk){var dn=NOTES[f.id]&&NOTES[f.id].done;
var d=el("div","fc "+f.sev+(dn?" dn":""));d.tabIndex=0;
d.innerHTML='<div class="fh">'+(chk?'<span class="fk" aria-checked="'+(FSEL.indexOf(f.id)>=0)+'"><svg class="i"><use href="#i-check"/></svg></span>':'')+
'<div class="ft">'+esc(f.titre)+'</div></div><div class="fm"><span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+
'</span><span class="pl '+SCL[f.sev]+'">'+SEV[f.sev].n+'</span><span class="pl">'+f.y0+'–'+f.y1+'</span>'+
'<span class="pl'+(f.scope==="engine"||f.scope==="power"?" mx":"")+'">'+
(f.scope==="power"?"Puissance exacte":f.scope==="engine"?"Moteur exact":f.scope==="model"?"Modèle":f.scope==="rule"?"Technologie":"Marque")+'</span>'+
(f.virt?'<span class="pl si">renfort</span>':'')+(dn?'<span class="pl si">Traitée</span>':'')+'</div>'+
'<div class="fm">'+domPills(f)+'</div><div class="fs">'+esc(f.sym)+'</div>'+
(f.dtc.length?'<div class="dr">'+f.dtc.map(function(c){return'<span class="dtc">'+esc(c)+'</span>'}).join("")+'</div>':'')+
'<div class="fsr">'+esc(f.src)+'</div>';
d.onclick=function(e){if(e.target.closest&&e.target.closest(".fk"))return;openF(f)};
d.onkeydown=function(e){if(e.key==="Enter")openF(f)};
if(chk){var c=d.querySelector(".fk");c.onclick=function(e){e.stopPropagation();
var i=FSEL.indexOf(f.id);if(i>=0)FSEL.splice(i,1);else FSEL.push(f.id);renderFaults()}}
return d}
function ey(i,t,x){return'<div class="ey"><svg class="i"><use href="#'+i+'"/></svg><h3 style="margin-bottom:6px">'+esc(t)+'</h3><p>'+x+'</p></div>'}
function vehCard(){if(!SEL.brand)return"";var eng=resolved(),b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null,e=eng[0];
var all=strictCur(),crit=all.filter(function(f){return f.sev==="critique"}).length,s=e?spec(e):null;
return'<div class="vc"><div class="vb">'+esc((b?b.name:"?").slice(0,3).toUpperCase())+'<br><span style="font-size:9px;color:var(--m2)">'+esc(b?b.country:"")+'</span></div>'+
'<div style="min-width:0"><div class="vt">'+esc([b?b.name:"",m?m.name:""].filter(Boolean).join(" "))+(SEL.year?' <span style="color:var(--cy);font-size:.7em">('+SEL.year+')</span>':'')+'</div>'+
'<div class="mo" style="font-size:13px;color:var(--cy);margin-top:4px">'+esc(e?famL(e)+" · "+e.hp+" ch ("+kw(e.hp)+" kW) · "+e.code:(m?m.engines.length+" motorisations":b.models.length+" modèles"))+'</div><div class="vm">'+
(m?'<span class="tg dt">Fabrication '+m.y0+'–'+m.y1+'</span><span class="tg">'+esc(m.seg)+'</span>':'')+
(e?'<span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span><span class="tg mo">'+esc(e.code)+'</span>':'')+
(s&&!s.ev&&s.disp?'<span class="tg mo">'+s.disp+' cm³</span>':'')+(s&&!s.ev&&s.cyl?'<span class="tg">'+s.cyl+' cyl.</span>':'')+
(s&&s.ev&&s.kwh?'<span class="tg mo">'+s.kwh+' kWh</span><span class="tg mo">'+s.volt+' V</span>':'')+
(e?'<span class="tg mo">moteur '+e.y0+'–'+e.y1+'</span>':'')+
(eng.length>1?'<span class="tg">'+eng.length+' variantes</span>':'')+'</div></div>'+
'<div class="vs"><div class="vst"><b style="color:'+(crit?"var(--rd)":"var(--gr)")+'">'+crit+'</b><span>Critiques</span></div>'+
'<div class="vst"><b style="color:var(--am)">'+all.length+'</b><span>Fiches</span></div>'+
'<div class="vst"><b style="color:var(--cy)">'+eng.length+'</b><span>Moteurs</span></div></div></div>'}
function specPanel(){var eng=resolved();if(!SEL.brand||!eng.length)return"";
if(!SEL.fam||!SEL.hp){var rows=eng.slice().sort(function(a,b){return a.hp-b.hp});
return'<div class="pn pd" style="margin-bottom:12px"><div class="sh"><div class="si k-te"><svg class="i"><use href="#i-piston"/></svg></div>'+
'<div><h2>Motorisations réelles du modèle</h2><div class="sb">'+rows.length+' variante(s) — choisissez la cylindrée puis la puissance</div></div></div>'+
'<div class="twrap"><table style="min-width:640px"><thead><tr><th>Cylindrée · type</th><th>Énergie</th><th>cm³ / kWh</th><th>Puissance</th><th>Couple</th><th>Code</th><th>Fabrication</th><th></th></tr></thead><tbody>'+
rows.slice(0,80).map(function(e){var s=spec(e);
return'<tr><td class="tn">'+esc(famL(e))+'</td><td><span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span></td><td class="mo" style="color:var(--am)">'+
(s.ev?(s.kwh?s.kwh+" kWh":"—"):(s.disp||"—"))+'</td><td class="mo" style="color:var(--rd);font-weight:800">'+e.hp+' ch<div class="mi">'+kw(e.hp)+' kW</div></td>'+
'<td class="mo" style="color:var(--gr)">'+(s.tq?(s.tqE?"≈":"")+s.tq:"—")+'</td><td class="mo">'+esc(e.code)+'</td><td class="mo">'+e.y0+'–'+e.y1+'</td>'+
'<td><button class="bt sm" type="button" data-eng="'+esc(e.key)+'"><svg class="i"><use href="#i-eye"/></svg></button></td></tr>'}).join("")+'</tbody></table></div></div>'}
var e=eng[0],s=spec(e);
var it=s.ev?[["","Batterie utile",(s.kwh?s.kwh+" kWh":"n.c."),s.plat],["d","Architecture HV",s.volt+" V",s.volt>=800?"Charge DC ultra-rapide":"Charge DC standard"],
["b","Puissance",e.hp+" ch",kw(e.hp)+" kW"],["d","Moteur",s.arch,s.lay],["","Transmission",s.dist,"Rapport fixe"],["a","Code moteur",e.code,e.y0+"–"+e.y1]]:
[["a","Cylindrée",(s.disp?s.disp+" cm³":"n.c."),(s.disp?(s.disp/1000).toFixed(1).replace(".",",")+" L":"")+(s.exact?" · exact":" · nominal")],
["d","Architecture",s.lay,s.cyl?s.cyl+" cylindres":""],["","Alimentation",s.feed,""],
["c","Couple maxi",s.tq?(s.tqE?"≈ "+s.tq+" N·m":s.tq+" N·m"):"n.c.",s.tqE?"estimation atelier":"valeur constructeur"],
["b","Puissance",e.hp+" ch",kw(e.hp)+" kW"],["","Distribution",s.dist,/humide/i.test(s.dist)?"⚠ bain d'huile":""],["a","Code moteur",e.code,e.y0+"–"+e.y1]];
return'<div class="pn pd" style="margin-bottom:12px"><div class="sh"><div class="si k-te"><svg class="i"><use href="#'+(s.ev?"i-batt":"i-piston")+'"/></svg></div>'+
'<div><h2>Fiche moteur — '+esc(famL(e))+' '+e.hp+' ch</h2><div class="sb">'+esc(e.brandName)+' '+esc(e.modelName)+' · '+esc(e.code)+' · '+esc(e.tech||"—")+'</div></div></div>'+
'<div class="spec">'+it.map(function(p){return'<div class="spi '+p[0]+'"><div class="sk">'+esc(p[1])+'</div><div class="sv">'+esc(p[2])+'</div>'+(p[3]?'<div class="sd">'+esc(p[3])+'</div>':'')+'</div>'}).join("")+'</div>'+
(!s.ev&&/humide/i.test(s.dist)?'<div class="nt wa" style="margin-top:11px"><b>Distribution en bain d\'huile.</b> Contrôle de la largeur au gabarit et inspection de la crépine à chaque entretien.</div>':'')+
(s.ev?'<div class="nt in" style="margin-top:11px"><b>Véhicule électrique.</b> Aucun entretien moteur thermique : pack HV, liquide dédié, réducteur et freinage régénératif.</div>':'')+'</div>'}
function bindEng(r){if(!r)return;[].forEach.call(r.querySelectorAll("[data-eng]"),function(b){
b.onclick=function(){var e=EIX.all.filter(function(x){return x.key===b.dataset.eng})[0];if(e)loadEng(e)}})}
function revsFor(e){var s=spec(e),hay=norm(e.fam+" "+e.code+" "+(e.tech||"")+" "+s.feed);
return allRevs().filter(function(r){if((r.brands||[]).indexOf(e.brand)<0)return false;
if(!ov(r.y0,r.y1,e.y0,e.y1))return false;if(!r.match)return true;
var re;try{re=new RegExp(r.match,"i")}catch(_){return norm(r.match).split(/\s+/).every(function(t){return hay.indexOf(t)>=0})}
return re.test(e.fam)||re.test(e.code)||re.test(e.tech||"")})}
function revCard(r,e){var dk=r.oldKm?Math.round((r.newKm-r.oldKm)/r.oldKm*100):null;
var yrs=(e&&r.newKm)?Math.round(r.newKm/USE.km*10)/10:null;
return'<div class="rc"><div class="rh"><div class="si k-mg" style="width:29px;height:29px"><svg class="i"><use href="#i-clock"/></svg></div>'+
'<div style="flex:1;min-width:0"><h3 style="font-size:14px">'+esc(r.organ)+'</h3><div class="mi">'+esc((r.brands||[]).map(function(b){var x=B(b);return x?x.name:b}).join(" · "))+
(r.match?" · "+esc(r.match.replace(/\\\./g,".").replace(/\|/g," / ")):"")+'</div></div>'+
(dk!==null?'<span class="dl '+(dk>0?"up":"")+'">'+(dk>0?"+":"")+dk+' % km</span>':'')+'</div>'+
'<div class="rns"><div class="rn ol"><div class="rl">Ancien</div><div class="rv">'+(r.oldKm?nf(r.oldKm)+" km":"sans échéance")+'</div><div class="mi">'+(r.oldMo?moT(r.oldMo):"—")+'</div></div>'+
'<span class="arw">→</span><div class="rn nw"><div class="rl">Révisé</div><div class="rv">'+nf(r.newKm)+' km</div><div class="mi">'+(r.newMo?moT(r.newMo):"—")+'</div></div>'+
(yrs?'<div class="rn"><div class="rl">À '+nf(USE.km)+' km/an</div><div class="rv" style="color:var(--cy)">'+String(yrs).replace(".",",")+' ans</div></div>':'')+'</div>'+
'<div class="nt mg" style="margin-top:10px;font-size:12px"><b>'+esc(r.src)+'.</b> '+esc(r.note)+' <b>Confirmer au VIN.</b></div></div>'}
function planFor(e){var s=spec(e),rv=revsFor(e),f=USE.sev==="severe"?.6:(USE.sev==="mixte"?.8:1);
var base=(s.ev?[30000,60000,90000,120000,160000]:[15000,30000,60000,90000,120000,160000]).map(function(k){return Math.max(5000,Math.round(k*f/5000)*5000)});
var steps=base.concat(rv.map(function(r){return r.newKm}).filter(function(k){return k>0&&k<=220000}))
.filter(function(k,i,a){return a.indexOf(k)===i}).sort(function(a,b){return a-b});
var wet=/humide/i.test(s.dist),chain=/chaîne|chaine/i.test(s.dist),ev=s.ev,die=e.fuel==="D",hy=e.fuel==="H"||e.fuel==="P";
var scr=/scr|adblue/i.test((e.tech||"")+" "+s.feed),gpf=/gpf/i.test(e.tech||"");
return steps.map(function(km,i){var ops=[];function add(t,c,r){ops.push({t:t,c:!!c,r:!!r})}
rv.filter(function(r){return r.newKm===km}).forEach(function(r){
add(r.organ+" — intervalle révisé : "+nf(r.newKm)+" km"+(r.newMo?" / "+moT(r.newMo):"")+(r.oldKm?" (au lieu de "+nf(r.oldKm)+" km)":""),1,1)});
if(ev){if(i===0)add("Contrôle visuel pack HV, câblage orange et connecteurs");
add("Filtre d'habitacle charbon actif");add("Contrôle SOH batterie et delta de cellules");
if(km>=60000)add("Liquide de frein DOT 4 (2 ans)");
if(km>=90000)add("Contrôle circuit de refroidissement pack (pompe LDR, échangeur)");
if(km>=120000){add("Liquide de refroidissement pack HV",1);add("Contrôle isolement HV au mégohmmètre",1);add("Huile de réducteur",1)}
if(km>=160000)add("Contrôle complet pack, contacteurs et chargeur embarqué",1);
add("Nettoyage / graissage étriers (corrosion par régénératif)");
if(USE.clim==="froid")add("Préconditionnement pack avant charge DC · pompe à chaleur");
if(USE.clim==="chaud")add("Contrôle température pack et débit en charge rapide")}
else{if(i===0||km%30000===0)add("Vidange huile normée constructeur + filtre à huile");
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
if(USE.clim==="chaud"&&km%30000===0)add("Climat chaud : clim, condenseur, circuit LDR")}
return{km:km,mo:Math.round(km/USE.km*12),ops:ops,rev:rv.some(function(x){return x.newKm===km})}})}

/* ── rendus ── */
function renderGate(){var g=$("dGate");if(ready()){g.innerHTML="";return}
var b=B(SEL.brand),m=SEL.brand&&SEL.model?M(SEL.brand,SEL.model):null;
var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
var st=[["1","Marque",SEL.brand,b?b.name:"","brand"],["2","Modèle",SEL.model,m?m.name+" ("+m.y0+"–"+m.y1+")":"","model"],
["3","Énergie",SEL.fuel,SEL.fuel?FUEL[SEL.fuel]:"","fuel"],["4","Cylindrée · type",SEL.fam,f?famL(f.e):"","fam"],["5","Puissance réelle",SEL.hp,SEL.hp?SEL.hp+" ch":"","hp"]];
g.innerHTML='<div class="pn pd" style="margin-bottom:12px;border-color:rgba(255,179,0,.35)">'+
'<div class="sh"><div class="si k-am"><svg class="i"><use href="#i-lock"/></svg></div>'+
'<div><h2>Corrélation stricte requise</h2><div class="sb">Énergie + cylindrée + puissance doivent correspondre exactement au modèle et à la date de fabrication.</div></div>'+
'<span class="sp"></span><button class="bt sm" type="button" id="gRand"><svg class="i"><use href="#i-dice"/></svg>Exemple complet</button></div>'+
'<div class="g4s">'+st.map(function(p){return'<button class="gs'+(p[2]?" dn":"")+'" type="button" data-go="'+p[4]+'"><span class="gn">'+(p[2]?"✓":p[0])+
'</span><span style="min-width:0"><span class="gt">'+esc(p[1])+'</span><span class="gv">'+esc(p[3]||"à sélectionner")+'</span></span></button>'}).join("")+'</div></div>';
[].forEach.call(g.querySelectorAll("[data-go]"),function(x){x.onclick=function(){
if(x.dataset.go==="fuel"){var s=$("selFuel");if(s){s.scrollIntoView({block:"center",behavior:"smooth"});s.focus()}return}
var c=CO[x.dataset.go];if(c){c.btn.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){c.open()},250)}}});
var gr=$("gRand");if(gr)gr.onclick=function(){var e=EIX.all;if(e.length)loadEng(e[Math.floor(Math.random()*e.length)])}}
function renderDiag(){renderGate();$("dVeh").innerHTML=ready()?vehCard():"";$("dSpec").innerHTML=specPanel();bindEng($("dSpec"));
var box=$("dF"),tb=$("dT"),dd=$("dD");
if(!ready()){box.innerHTML=ey("i-lock","En attente de corrélation","Sélectionnez marque, modèle, énergie, motorisation et puissance.");
tb.innerHTML=ey("i-book","En attente","Les TSB apparaîtront pour la motorisation exacte.");
dd.innerHTML=ey("i-bolt","En attente","Les DTC corrélés apparaîtront après sélection.");
$("dFSub").textContent="Sélection incomplète";$("dTSub").textContent="Sélection incomplète";return}
var all=strictCur(),p=all.filter(function(f){return f.kind!=="tsb"}),t=all.filter(function(f){return f.kind==="tsb"});
var nv=all.filter(function(f){return f.virt}).length;
$("dFSub").textContent=p.length+" fiche(s) · "+SEL.hp+" ch"+(SEL.fuel?" · "+FUEL[SEL.fuel]:"")+(nv?" · dont "+nv+" renfort":"");
$("dTSub").textContent=t.length+" bulletin(s) pour cette motorisation";
box.innerHTML="";if(!p.length)box.innerHTML=ey("i-ok","Aucune fiche","Aucune panne ne correspond à cette combinaison et aux filtres actifs.");
else p.slice(0,70).forEach(function(f){box.appendChild(fCard(f,false))});
tb.innerHTML="";if(!t.length)tb.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB pour cette corrélation.");
else t.slice(0,40).forEach(function(f){tb.appendChild(fCard(f,false))});
var codes=uniq([].concat.apply([],all.map(function(f){return f.dtc}))).sort();
dd.innerHTML=codes.length?codes.slice(0,26).map(function(c){var d=DTC[c];
return'<div class="dsc" style="margin-bottom:7px"><div class="dsc-h"><span class="dtc">'+esc(c)+'</span>'+(d?esc(d[0]):"Code corrélé")+'</div>'+
(d?'<div class="dsc-b" style="padding:9px 12px;font-size:12.5px"><b style="color:var(--am)">Causes :</b> '+esc(d[1])+'<br><b style="color:var(--cy)">Contrôle :</b> '+esc(d[2])+'</div>':'')+'</div>'}).join(""):ey("i-bolt","Aucun DTC","Aucun code rattaché.")}
function renderFaults(){$("fVeh").innerHTML=vehCard();var all=current();
$("fSub").textContent=nf(all.length)+" fiche(s) · "+FSEL.length+" sélectionnée(s)";
var box=$("fList");box.innerHTML="";
if(!all.length)box.innerHTML=ey("i-ok","Rien à signaler","Aucune fiche ne correspond aux filtres actifs.");
else{all.slice(0,fLimit).forEach(function(f){box.appendChild(fCard(f,canW()))});
if(all.length>fLimit){var m=el("button","bt p",'<svg class="i"><use href="#i-down"/></svg>Afficher 200 de plus ('+nf(all.length-fLimit)+')');
m.type="button";m.onclick=function(){fLimit+=200;renderFaults()};box.appendChild(m)}}
$("bBulkDone").disabled=$("bBulkCopy").disabled=(FSEL.length===0||!canW());$("bF").textContent=nf(all.length)}
function renderTsb(){$("tVeh").innerHTML=vehCard();
var all=pool(false).filter(function(f){return f.kind==="tsb"}),q=norm(tsbQ);
if(q)all=all.filter(function(f){return norm([f.titre,f.sym,f.org,(f.dtc||[]).join(" ")].join(" ")).indexOf(q)>=0});
all=applyF(all);$("tSub").textContent=nf(all.length)+" bulletin(s) technique(s)";
var box=$("tList");box.innerHTML="";
if(!all.length)box.innerHTML=ey("i-book","Aucun bulletin","Aucun TSB ne correspond à la corrélation et au filtre.");
else all.slice(0,120).forEach(function(f){box.appendChild(fCard(f,false))});
$("bT").textContent=nf(all.length)}
function renderServ(){$("sVeh").innerHTML=ready()?vehCard():"";$("sSpec").innerHTML=specPanel();bindEng($("sSpec"));
var box=$("sPlan"),rl=$("revList");
if(!ready()){rl.innerHTML=ey("i-clock","Motorisation non identifiée","Sélectionnez le véhicule complet pour les révisions applicables.");
box.innerHTML=ey("i-wrench","Sélection incomplète","Le plan exact nécessite énergie, motorisation et puissance identifiées.");
$("rSub").textContent="En attente";$("sSub").textContent="En attente";$("bR").textContent="0";renderRevAll();return}
var e=resolved()[0],rv=revsFor(e),plan=planFor(e);
$("bR").textContent=rv.length;
$("rSub").textContent=rv.length?rv.length+" révision(s) applicable(s) à "+famL(e)+" "+e.hp+" ch":"Aucune révision documentée pour cette motorisation";
rl.innerHTML=rv.length?rv.slice(0,30).map(function(r){return revCard(r,e)}).join(""):ey("i-ok","Aucune révision","Les intervalles d'origine s'appliquent.");
$("sSub").textContent=famL(e)+" · "+e.hp+" ch · "+FUEL[e.fuel]+" · "+e.code+" · "+nf(USE.km)+" km/an · "+USE.sev+" · "+USE.clim;
box.innerHTML="";plan.forEach(function(st,i){var d=el("div","stp"+(st.rev?" rv":""));
d.innerHTML='<div class="kmb'+((st.rev||st.km>=120000)?" al":"")+'"><b>'+nf(st.km)+'</b><span>km'+(i<4?" · entretien "+(i+1):"")+'</span><span class="tm">≈ '+moT(st.mo)+'</span></div><div class="ops">'+
st.ops.map(function(o){return'<div class="op2'+(o.r?" rv":(o.c?" cr":""))+'"><svg class="i"><use href="#'+(o.r?"i-clock":(o.c?"i-warn":"i-check"))+'"/></svg><span>'+esc(o.t)+
(o.r?'<span class="ot rv">révisé</span>':(o.c?'<span class="ot">critique</span>':''))+'</span></div>'}).join("")+'</div>';box.appendChild(d)});
renderRevAll()}
function renderRevAll(){var box=$("revAllList");if(!box)return;var rows=allRevs(),q=norm(revQ);
if(q)rows=rows.filter(function(r){return norm([r.organ,r.src,r.note,(r.brands||[]).join(" ")].join(" ")).indexOf(q)>=0});
$("revAllSub").textContent=nf(rows.length)+" révision(s) sur "+nf(allRevs().length);
box.innerHTML=rows.length?rows.slice(0,80).map(function(r){return revCard(r,null)}).join(""):ey("i-search","Aucune révision","Aucune entrée ne correspond.")}
function renderDom(){var p=pool(false),c={};p.forEach(function(f){(f.dom||[]).forEach(function(d){c[d]=(c[d]||0)+1})});
var s=$("domStrip");s.innerHTML="";
DOM.forEach(function(dd){var b=el("button","dc"+(c[dd[0]]?"":" z"));b.type="button";
b.dataset.on=FIL.dom.indexOf(dd[0])>=0?"1":"0";
b.innerHTML='<svg class="i"><use href="#'+dd[2]+'"/></svg>'+esc(dd[1])+'<span class="q">'+(c[dd[0]]||0)+'</span>';
b.onclick=function(){var i=FIL.dom.indexOf(dd[0]);if(i>=0)FIL.dom.splice(i,1);else FIL.dom.push(dd[0]);fLimit=200;renderDom();renderAll()};
s.appendChild(b)});
$("domSel").textContent=FIL.dom.length?FIL.dom.map(function(d){return DM[d]?DM[d].n:d}).join(", "):"tous"}
function renderCov(){var p=pool(false),c={},cr={};
p.forEach(function(f){(f.dom||[]).forEach(function(d){c[d]=(c[d]||0)+1;if(f.sev==="critique")cr[d]=(cr[d]||0)+1})});
$("covSub").textContent=nf(p.length)+" fiche(s) · "+Object.keys(c).length+"/"+DOM.length+" domaines documentés";
var g=$("covGrid");g.innerHTML="";
DOM.forEach(function(dd){var b=el("button","cvi"+(c[dd[0]]?"":" z"));b.type="button";
b.innerHTML='<span class="ci k-'+dd[3]+'"><svg class="i"><use href="#'+dd[2]+'"/></svg></span><span class="cn">'+esc(dd[1])+
(cr[dd[0]]?'<div class="mi" style="color:var(--rd)">'+cr[dd[0]]+' critique(s)</div>':'')+'</span><span class="cq" style="color:var(--'+dd[3]+')">'+(c[dd[0]]||0)+'</span>';
b.onclick=function(){FIL.dom=[dd[0]];fLimit=200;renderDom();renderAll();showView("faults")};g.appendChild(b)});
var list=applyF(p),box=$("domList");box.innerHTML="";
$("domTitle").textContent=FIL.dom.length?"Fiches des domaines sélectionnés":"Fiches du référentiel";
$("domSub").textContent=nf(list.length)+" fiche(s)";
if(!list.length)box.innerHTML=ey("i-search","Aucune fiche","Aucune fiche pour ces filtres.");
else list.slice(0,80).forEach(function(f){box.appendChild(fCard(f,false))})}
function renderCat(){var eng=EIX.all;
$("catStats").innerHTML=[["Marques",CAT.length,"cy"],["Modèles",CAT.reduce(function(a,b){return a+b.models.length},0),"vi"],
["Motorisations",eng.length,"am"],["Fiches",FAULTS.length+RULES.length,"rd"]]
.map(function(p){return'<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+nf(p[1])+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
$("bC").textContent=nf(eng.length);
var rows=eng.slice(),q=norm(CUI.q);
if(q)rows=rows.filter(function(e){return norm([e.brandName,e.modelName,famL(e),e.code,e.tech,FUEL[e.fuel],e.hp].join(" ")).indexOf(q)>=0});
var k=CUI.sort,d=CUI.dir;
rows.sort(function(a,b){var r=0;
if(k==="brand")r=norm(a.brandName).localeCompare(norm(b.brandName))||norm(a.modelName).localeCompare(norm(b.modelName));
else if(k==="model")r=norm(a.modelName).localeCompare(norm(b.modelName));
else if(k==="years")r=a.y0-b.y0;else if(k==="fam")r=norm(famL(a)).localeCompare(norm(famL(b)));
else if(k==="disp")r=(spec(a).disp||0)-(spec(b).disp||0);else if(k==="hp"||k==="kw")r=a.hp-b.hp;
else if(k==="code")r=a.code.localeCompare(b.code,"fr");else if(k==="fuel")r=a.fuel.localeCompare(b.fuel);
return r*d});
var pages=Math.max(1,Math.ceil(rows.length/CUI.size));CUI.page=clamp(CUI.page,0,pages-1);
var sl=rows.slice(CUI.page*CUI.size,(CUI.page+1)*CUI.size),tb=$("catB");tb.innerHTML="";
sl.forEach(function(e){var s=spec(e),tr=el("tr",CUI.sel.indexOf(e.key)>=0?"sl":"");
tr.innerHTML='<td><span class="fk" aria-checked="'+(CUI.sel.indexOf(e.key)>=0)+'"><svg class="i"><use href="#i-check"/></svg></span></td>'+
'<td class="tn">'+esc(e.brandName)+'</td><td class="tn">'+esc(e.modelName)+'<div class="mi">'+esc(e.seg)+'</div></td>'+
'<td class="mo">'+e.y0+'–'+e.y1+'</td><td class="tn">'+esc(famL(e))+'</td><td class="mo" style="color:var(--am)">'+
(s.ev?(s.kwh?s.kwh+" kWh":"—"):(s.disp||"—"))+'</td><td class="mo" style="color:var(--rd);font-weight:800">'+e.hp+'</td>'+
'<td class="mo">'+kw(e.hp)+'</td><td class="mo">'+esc(e.code)+'</td><td><span class="tg '+e.fuel+'">'+FUEL[e.fuel]+'</span></td>'+
'<td class="mi">'+esc(e.tech||"—")+'</td><td><button class="bt sm" type="button" data-l="1"><svg class="i"><use href="#i-eye"/></svg></button></td>';
var c=tr.querySelector(".fk");c.onclick=function(ev){ev.stopPropagation();
var i=CUI.sel.indexOf(e.key);if(i>=0)CUI.sel.splice(i,1);else CUI.sel.push(e.key);renderCat()};
tr.querySelector("[data-l]").onclick=function(ev){ev.stopPropagation();loadEng(e)};
tr.ondblclick=function(){loadEng(e)};tb.appendChild(tr)});
if(!sl.length)tb.innerHTML='<tr><td colspan="12">'+ey("i-search","Aucun résultat","Aucune motorisation ne correspond.")+'</td></tr>';
$("catSub").textContent=nf(rows.length)+" motorisation(s) · tri "+k+" · sélection "+CUI.sel.length;
$("catPg").textContent="Page "+(CUI.page+1)+" / "+pages;
$("catP").disabled=CUI.page===0;$("catN").disabled=CUI.page>=pages-1;$("bCatLoad").disabled=CUI.sel.length===0;
[].forEach.call(document.querySelectorAll("#catT th.so"),function(th){th.classList.toggle("ac",th.dataset.k===k)});
renderViews()}
function loadEng(e){SEL={brand:e.brand,model:e.model,year:String(clamp(Math.max(e.y0,2006),2006,2027)),fam:e.gk,hp:String(e.hp),fuel:e.fuel};
var sf=$("selFuel");if(sf)sf.value=e.fuel;
fLimit=200;sync();renderDom();renderAll();toast(e.brandName+" "+e.modelName+" · "+FUEL[e.fuel]+" · "+famL(e)+" "+e.hp+" ch","ok");
window.scrollTo({top:0,behavior:"smooth"})}
function renderViews(){var box=$("views");if(!box)return;
if(!VIEWS.length){box.innerHTML=ey("i-save","Aucune vue mémorisée","Configurez le banc puis « Mémoriser ». Glissez pour réordonner.");return}
box.innerHTML="";VIEWS.forEach(function(v,i){var d=el("div","sv2");d.draggable=canW();
d.innerHTML='<span class="gr"><svg class="i"><use href="#i-grip"/></svg></span><div style="flex:1;min-width:0">'+
'<div style="font-weight:750;font-size:13px">'+esc(v.name)+'</div><div class="mi">'+esc(v.label)+'</div></div>'+
'<button class="bt sm p" type="button" data-a="ap">Appliquer</button><button class="bt sm r" type="button" data-a="de"'+(canW()?"":" disabled")+'><svg class="i"><use href="#i-trash"/></svg></button>';
d.querySelector('[data-a="ap"]').onclick=function(){SEL=Object.assign({fuel:""},v.sel);FIL.q=v.q||"";$("q").value=FIL.q;
FIL.dom=(v.dom||[]).slice();USE=Object.assign({},v.use||USE);fLimit=200;
$("kmY").value=USE.km;$("kmYL").textContent=nf(USE.km)+" km/an";$("selSev").value=USE.sev;$("selClim").value=USE.clim;
var sf=$("selFuel");if(sf)sf.value=SEL.fuel||"";
sync();renderDom();renderAll();toast("Vue appliquée","ok")};
d.querySelector('[data-a="de"]').onclick=function(){if(!canW())return;var rm=VIEWS.splice(i,1)[0];saveAux();renderViews();
toast("Vue supprimée","wa",function(){VIEWS.splice(i,0,rm);saveAux();renderViews()})};
d.addEventListener("dragstart",function(ev){if(!canW()){ev.preventDefault();return}d.classList.add("dg");ev.dataTransfer.setData("text/plain",String(i))});
d.addEventListener("dragend",function(){d.classList.remove("dg")});
d.addEventListener("dragover",function(ev){if(canW()){ev.preventDefault();d.classList.add("o2")}});
d.addEventListener("dragleave",function(){d.classList.remove("o2")});
d.addEventListener("drop",function(ev){ev.preventDefault();d.classList.remove("o2");if(!canW())return;
var f=+ev.dataTransfer.getData("text/plain");if(f===i)return;var it=VIEWS.splice(f,1)[0];VIEWS.splice(i,0,it);saveAux();renderViews()});
box.appendChild(d)})}

/* ── lacunes ── */
function scanGaps(){GAPS=[];
Object.keys(MISS).forEach(function(bid){if(!B(bid))GAPS.push({cat:"brand",id:"GB-"+bid,sev:"wa",
t:"Marque absente : "+MISS[bid][0],d:"Marque commercialisée non présente dans la mégabase.",fix:"brand",arg:bid})});
CAT.forEach(function(b){if(!b.models.length)GAPS.push({cat:"model",id:"GM-"+b.id,sev:"ba",t:b.name+" : aucun modèle",d:"Marque sans modèle exploitable.",fix:"dropBrand",arg:b.id});
b.models.forEach(function(m){if(!m.engines.length)GAPS.push({cat:"model",id:"GM-"+b.id+"-"+m.id,sev:"ba",t:b.name+" "+m.name+" : aucune motorisation",d:"Modèle sans moteur corrélé.",fix:"dropModel",arg:b.id+"|"+m.id});
m.engines.forEach(function(e){var s=spec(e);
if(!s.ev&&!s.disp)GAPS.push({cat:"engine",id:"GE-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : cylindrée indéterminée",d:"Code moteur non reconnu et libellé sans cylindrée.",fix:"disp",arg:e.key});
if(s.ev&&!s.kwh)GAPS.push({cat:"engine",id:"GK-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : capacité batterie manquante",d:"Renseignez la capacité utile en kWh.",fix:"form",arg:e.key});
if(!e.code||e.code==="—")GAPS.push({cat:"engine",id:"GC-"+e.key,sev:"wa",t:b.name+" "+m.name+" "+e.hp+" ch : code moteur manquant",d:"Renseignez le code moteur réel.",fix:"form",arg:e.key})});
var cov=false;FAULTS.forEach(function(f){if(f.scope==="rule"||f.scope==="power")return;
if((f.brands||[]).indexOf(b.id)<0)return;
if(f.scope==="model"&&csv(f.target).indexOf(m.id)<0)return;
if(f.scope==="engine"&&!(EIX.byFam[b.id+"|"+slug(f.target)]||[]).some(function(x){return x.model===m.id}))return;
cov=true});
if(!cov)GAPS.push({cat:"fault",id:"GF-"+b.id+"-"+m.id,sev:"wa",t:b.name+" "+m.name+" : aucune fiche affectée",d:"Aucune panne, campagne ou rappel rattaché à ce modèle.",fix:"fault",arg:b.id+"|"+m.id})})});
var rvB={};allRevs().forEach(function(r){(r.brands||[]).forEach(function(b){rvB[b]=1})});
CAT.forEach(function(b){if(!rvB[b.id])GAPS.push({cat:"serv",id:"GS-"+b.id,sev:"wa",t:b.name+" : aucun intervalle d'entretien",d:"Aucune révision applicable à la marque.",fix:"serv",arg:b.id})});
var cov={};FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1})});
RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1})});RFT.forEach(function(t){cov[t[1]]=1});
DOM.forEach(function(dd){if(!cov[dd[0]])GAPS.push({cat:"domain",id:"GD-"+dd[0],sev:"wa",t:"Domaine non couvert : "+dd[1],d:"Aucune fiche pour ce domaine.",fix:"domain",arg:dd[0]})});
return GAPS}
function fixGap(g){var n=0;
if(g.fix==="brand"){var m=MISS[g.arg];if(m&&!B(g.arg)){var b={id:g.arg,name:m[0],country:m[1],models:[]};
String(m[2]).split("\n").map(function(l){return l.trim()}).filter(Boolean).forEach(function(l){var mo=parseLine(b,l);if(mo&&mo.engines.length)b.models.push(mo)});
if(b.models.length){CAT.push(b);n=b.models.reduce(function(a,x){return a+x.engines.length},0)}}}
else if(g.fix==="dropBrand"){var i=-1;CAT.forEach(function(b,j){if(b.id===g.arg)i=j});if(i>=0){CAT.splice(i,1);n=1}}
else if(g.fix==="dropModel"){var p=g.arg.split("|"),b=B(p[0]);if(b){var k=-1;b.models.forEach(function(m,j){if(m.id===p[1])k=j});if(k>=0){b.models.splice(k,1);n=1}}}
else if(g.fix==="disp"){var e=EIX.all.filter(function(x){return x.key===g.arg})[0];
if(e){var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1];if(fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n=1}}}
else if(g.fix==="fault"){var pp=g.arg.split("|"),b=B(pp[0]),m=b?M(pp[0],pp[1]):null;
if(m){var id="GEN-M-"+pp[0]+"-"+pp[1];if(!FAULTS.some(function(f){return f.id===id})){
var eng=m.engines[0],s=eng?spec(eng):null;
FAULTS.push({id:id,scope:"model",brands:[pp[0]],target:pp[1],kind:"panne",sev:"moyen",y0:m.y0,y1:m.y1,
titre:b.name+" "+m.name+" — revue technique de plateforme",
sym:"Contrôle ciblé à effectuer sur ce modèle : électronique de bord, ouvrants, éclairage, sièges, freinage et trains roulants.",
pro:["Relever les défauts de tous les calculateurs","Contrôler 12 V, masses et courant de repos","Inspecter ouvrants, joints et infiltrations","Contrôler freinage, trains et géométrie","Vérifier éclairage, combiné et multimédia","Documenter et confirmer au VIN"],
org:"Multiples selon domaine",dtc:s&&s.ev?["P0AA6","U0111"]:["P0562","U0101"],
src:"Résolution de lacune · protocole atelier",dom:["elec12","portes","eclairage","siege","freinage","train"]});n=1}}}
else if(g.fix==="serv"){var id2="GEN-S-"+g.arg;if(!allRevs().some(function(r){return r.id===id2})){
REVC.push({id:id2,brands:[g.arg],match:"",organ:"Liquide de frein DOT 4 + filtre habitacle",oldKm:60000,newKm:60000,oldMo:24,newMo:24,
src:"Résolution de lacune · protocole atelier",note:"Double échéance km et calendaire, à confirmer au VIN.",y0:2006,y1:2027});n=1}}
else if(g.fix==="domain"){var id3="GEN-D-"+g.arg;if(!FAULTS.some(function(f){return f.id===id3})){
var r=RULES.filter(function(x){return x.dom.indexOf(g.arg)>=0})[0];
FAULTS.push({id:id3,scope:"brand",brands:CAT.map(function(b){return b.id}),target:"",kind:"tsb",sev:"moyen",y0:2006,y1:2027,
titre:(DM[g.arg]?DM[g.arg].n:g.arg)+" — protocole de contrôle transversal",
sym:r?r.sym:"Contrôle du domaine à documenter selon symptômes.",
pro:r?r.pro.slice():["Relever les défauts","Contrôler les organes du domaine","Appliquer la procédure constructeur"],
org:r?r.org:"Selon domaine",dtc:r?r.dtc.slice():[],src:"Résolution de lacune · protocole atelier",dom:[g.arg]});n=1}}
else if(g.fix==="form"){showView("adm");setTimeout(function(){var f=$("aeB");if(f){f.scrollIntoView({behavior:"smooth",block:"center"});f.focus()}},220);
toast("Complétez la fiche motorisation dans le tableau de bord","in");return 0}
reindex();return n}
function renderGaps(){var g=GAPS.length?GAPS:scanGaps();
var c={brand:0,model:0,engine:0,fault:0,serv:0,domain:0};g.forEach(function(x){c[x.cat]=(c[x.cat]||0)+1});
$("gapStats").innerHTML=[["Lacunes détectées",g.length,g.length?"am":"gr"],["Marques / modèles",c.brand+c.model,"vi"],
["Motorisations",c.engine,"cy"],["Pannes / entretien",c.fault+c.serv,"mg"]]
.map(function(p){return'<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+nf(p[1])+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
$("bG").textContent=nf(g.length);
var rows=gapFil?g.filter(function(x){return x.cat===gapFil}):g;
$("gapSub").textContent=nf(rows.length)+" lacune(s) affichée(s) sur "+nf(g.length)+" · résolution appliquée comme mise à jour";
var box=$("gapList");box.innerHTML="";
if(!rows.length)box.innerHTML=ey("i-ok","Aucune lacune","La mégabase est complète sur les catégories contrôlées.");
else rows.slice(0,140).forEach(function(x){var d=el("div","gap");
d.innerHTML='<span class="gi k-'+(x.sev==="ba"?"rd":"am")+'"><svg class="i"><use href="#i-warn"/></svg></span>'+
'<div class="gb"><div class="gt">'+esc(x.t)+'</div><div class="mi">'+esc(x.d)+'</div>'+
'<div class="fm"><span class="pl">'+esc(x.cat)+'</span></div></div>'+
(canW()?'<button class="bt sm g" type="button"><svg class="i"><use href="#i-wrench"/></svg>Résoudre</button>':'<span class="pl si">lecture seule</span>');
var b=d.querySelector("button");if(b)b.onclick=function(){snapshot();var n=fixGap(x);
if(n){GAPLOG.unshift({ts:Date.now(),t:x.t,n:n});while(GAPLOG.length>14)GAPLOG.pop();
UPD.unshift({ts:Date.now(),src:"lacune : "+x.t,m:x.cat==="brand"?n:0,f:x.cat==="fault"||x.cat==="domain"?n:0});
UPDMETA.last=Date.now();persist();scanGaps();audit();renderAudit();sync();renderDom();renderAll();
toast("Lacune résolue · +"+n+" élément(s)","ok",undo)}else toast("Résolution manuelle requise","wa")};
box.appendChild(d)});
var lg=$("gapLog");lg.innerHTML=GAPLOG.length?GAPLOG.map(function(x){
return'<div class="sv2"><span class="gr"><svg class="i"><use href="#i-check"/></svg></span><div style="flex:1;min-width:0">'+
'<div style="font-weight:750;font-size:12.5px">'+esc(x.t)+'</div><div class="mi">'+dtT(x.ts)+' · +'+x.n+' élément(s)</div></div><span class="pl si">résolue</span></div>'}).join(""):
'<div class="nt">Aucune résolution enregistrée.</div>'}

/* ── audit ── */
function audit(){var iss=[];function add(s,c,m){iss.push({sev:s,code:c,msg:m})}
var eng=EIX.all,keys={},dup=0,orph=0,yf=0;
CAT.forEach(function(b){if(!b.models.length)add("ba","BRAND",b.name+" : aucun modèle");
b.models.forEach(function(m){if(!m.engines.length)add("ba","MODEL",b.name+" "+m.name+" : aucun moteur");
m.engines.forEach(function(e){var s=spec(e);
if(!(e.hp>0))add("ba","HP",b.name+" "+m.name+" : puissance invalide");
if(!s.ev&&!s.disp)add("wa","DISP",b.name+" "+m.name+" : cylindrée indéterminée");
if(s.ev&&!s.kwh)add("wa","KWH",b.name+" "+m.name+" : capacité batterie manquante");
if(e.y0<m.y0||e.y1>m.y1){yf++;add("wa","YEARS",b.name+" "+m.name+" : années hors production")}
var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;
if(keys[k]){dup++;add("wa","DUP","Doublon : "+b.name+" "+m.name)}keys[k]=1})})});
var bids={};CAT.forEach(function(b){bids[b.id]=1});
FAULTS.forEach(function(f){if(f.scope==="rule")return;
if(!(f.brands||[]).some(function(b){return bids[b]})){add("wa","FB","Fiche "+f.id+" : marque inconnue");return}
var h=0;if(f.scope==="engine"||f.scope==="power"){var t=slug(f.target);
(f.brands||[]).forEach(function(b){(EIX.byFam[b+"|"+t]||[]).forEach(function(e){if(f.scope==="power"&&e.hp!==f.hpv)return;if(ov(f.y0,f.y1,e.y0,e.y1))h++})})}
else if(f.scope==="model")(f.brands||[]).forEach(function(b){csv(f.target).forEach(function(m){h+=(EIX.byModel[b+"|"+m]||[]).length})});
else(f.brands||[]).forEach(function(b){h+=(EIX.byBrand[b]||[]).length});
if(!h){orph++;add("wa","FO","Fiche orpheline : "+String(f.titre).slice(0,40))}});
var cov={};FAULTS.forEach(function(f){(f.dom||[]).forEach(function(d){cov[d]=1})});
RULES.forEach(function(r){r.dom.forEach(function(d){cov[d]=1})});RFT.forEach(function(t){cov[t[1]]=1});
DOM.forEach(function(dd){if(!cov[dd[0]])add("wa","DG","Domaine non couvert : "+dd[1])});
var rv=allRevs();rv.forEach(function(r){if(r.newKm<=0)add("ba","RK","Révision "+r.id+" : km invalide")});
var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024}).length},0);
var vc=eng.length?virts(eng[0]).length:0,gp=GAPS.length||scanGaps().length;
var checks=[["Marques → modèles",CAT.every(function(b){return b.models.length>0}),CAT.length+" marques · "+CAT.reduce(function(a,b){return a+b.models.length},0)+" modèles"],
["Modèles → motorisations",CAT.every(function(b){return b.models.every(function(m){return m.engines.length>0})}),nf(eng.length)+" motorisations"],
["Couverture 2006 → 2027",eng.some(function(e){return e.y0<=2006})&&eng.some(function(e){return e.y1>=2027}),"plage complète"],
["Millésimes 2024+",n24>=40,n24+" modèles dès 2024"],["Škoda Epiq présent",!!M("skoda","Epiq"),"contrôle catalogue"],
["Renfort par puissance",vc>0,vc+" fiches / motorisation"],["Lacunes résiduelles",gp===0,gp+" lacune(s)"],
["Années moteur ⊂ production",yf===0,yf?yf+" dépassement(s)":"plages incluses"],
["Unicité des motorisations",dup===0,dup?dup+" doublon(s)":"aucun doublon"],
["Fiches corrélées",orph===0,orph?orph+" orpheline(s)":"toutes corrélées"],
["Couverture 29 domaines",Object.keys(cov).length===DOM.length,Object.keys(cov).length+"/"+DOM.length],
["Intervalles révisés",rv.length>20,nf(rv.length)+" révisions km + mois"],
["Dictionnaire DTC",Object.keys(DTC).length>50,Object.keys(DTC).length+" définitions"],
["Recherche sans accent",norm("Škoda")==="skoda"&&norm("Citroën")==="citroen","Škoda → skoda"]];
var bad=iss.filter(function(i){return i.sev==="ba"}).length,warn=iss.filter(function(i){return i.sev==="wa"}).length;
var tot=Math.max(1,eng.length+FAULTS.length+rv.length);
AUDIT={issues:iss,checks:checks,score:clamp(Math.round(100-((bad*6+warn*1.1)/tot)*100),0,100),bad:bad,warn:warn,n:tot};return AUDIT}
function renderAudit(){var a=AUDIT||audit();
$("gVal").style.strokeDashoffset=String(314-314*a.score/100);$("gTxt").textContent=a.score+"%";$("nInt").textContent=a.score+"%";
$("chI").className="ch "+(a.bad?"ba":(a.warn?"wa":"ok"));
$("aStats").innerHTML=[["Contrôles réussis",a.checks.filter(function(x){return x[1]}).length+"/"+a.checks.length,"gr"],
["Bloquantes",a.bad,"rd"],["Avertissements",a.warn,"am"],["Éléments audités",nf(a.n),"cy"]]
.map(function(p){return'<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+p[1]+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
$("aChecks").innerHTML=a.checks.map(function(c){return'<div class="dsc"><div class="dsc-b" style="display:flex;align-items:center;gap:10px;padding:10px 12px">'+
'<svg class="i" style="width:17px;height:17px;color:'+(c[1]?"var(--gr)":"var(--am)")+'"><use href="#'+(c[1]?"i-check":"i-warn")+'"/></svg>'+
'<div style="flex:1;min-width:0"><b style="font-size:13px">'+esc(c[0])+'</b><div class="mi">'+esc(c[2])+'</div></div>'+
'<span class="pl" style="color:'+(c[1]?"var(--gr)":"var(--am)")+'">'+(c[1]?"CONFORME":"À CORRIGER")+'</span></div></div>'}).join("");
$("aIssues").innerHTML=!a.issues.length?'<div class="nt ok"><b>Mégabase intègre.</b> Toutes les corrélations sont vérifiées.</div>':
'<div class="dsc"><div class="dsc-h">'+nf(a.issues.length)+' observation(s)</div><div class="dsc-b" style="max-height:300px;overflow-y:auto;padding:0">'+
a.issues.slice(0,150).map(function(i){return'<div style="padding:7px 12px;border-bottom:1px solid var(--ln2);font-size:12.3px;display:flex;gap:8px">'+
'<span class="pl '+(i.sev==="ba"?"sc":"se")+'" style="flex:none">'+i.code+'</span><span style="color:var(--m1)">'+esc(i.msg)+'</span></div>'}).join("")+'</div></div>'}
function autoRepair(){if(!canW()){toast("Mode administrateur requis","ba");return}
snapshot();var n=0,seen={};
CAT.forEach(function(b){b.models.forEach(function(m){m.engines=m.engines.filter(function(e){
if(e.y0<m.y0||e.y1>m.y1){e.y0=Math.max(e.y0,m.y0);e.y1=Math.min(e.y1,m.y1);n++}
var fl=(String(e.fam).match(/(\d[.,]\d)/)||[])[1];var s=spec(e);
if(!s.ev&&!s.disp&&fl){e.disp=Math.round(parseFloat(fl.replace(",","."))*1000);n++}
e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");
var k=e.brand+"|"+e.model+"|"+e.gk+"|"+e.hp+"|"+e.code;if(seen[k]){n++;return false}seen[k]=1;return true})})});
reindex();scanGaps();persist();audit();renderAudit();sync();renderDom();renderAll();
toast(n?n+" correction(s) appliquée(s)":"Aucune correction nécessaire",n?"ok":"in",n?undo:null)}

/* ── drawers ── */
function openDw(){$("scrim").classList.add("on");$("drawer").classList.add("on");$("drawer").setAttribute("aria-hidden","false");$("dwX").focus()}
function closeDw(){$("drawer").classList.remove("on");$("drawer").setAttribute("aria-hidden","true");
if(!$("notifDw").classList.contains("on"))$("scrim").classList.remove("on")}
function openF(f){var eng=EIX.all.filter(function(e){return hits(f,e)}),note=NOTES[f.id]||{};
$("dwT").textContent=f.titre;
$("dwS").innerHTML='<span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+'</span> <span class="pl '+SCL[f.sev]+'">'+SEV[f.sev].n+'</span> <span class="pl">'+f.y0+'–'+f.y1+'</span>';
$("dwI").className="si "+(f.sev==="critique"?"k-rd":(f.sev==="eleve"?"k-am":"k-vi"));
var g={};eng.slice(0,300).forEach(function(e){var k=e.brandName+" "+e.modelName;(g[k]=g[k]||[]).push(famL(e)+" "+e.hp+" ch")});
$("dwB").innerHTML='<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-grid"/></svg>Domaines de défaillance</div><div class="dsc-b"><div class="fm" style="margin:0">'+(domPills(f)||"—")+'</div></div></div>'+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-warn"/></svg>Symptômes constatés</div><div class="dsc-b">'+esc(f.sym||"—")+'</div></div>'+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-brain"/></svg>Protocole de diagnostic</div><div class="dsc-b"><ol class="pt">'+
f.pro.map(function(p){return"<li>"+esc(p)+"</li>"}).join("")+'</ol></div></div>'+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-wrench"/></svg>Organes / pièces</div><div class="dsc-b">'+esc(f.org||"—")+'</div></div>'+
(f.dtc.length?'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-bolt"/></svg>Codes DTC &amp; définitions</div><div class="dsc-b">'+
f.dtc.map(function(c){var d=DTC[c];return'<div style="margin-bottom:9px"><span class="dtc">'+esc(c)+'</span> <b>'+(d?esc(d[0]):"Code corrélé")+'</b>'+
(d?'<div class="mi" style="margin-top:3px">Causes : '+esc(d[1])+'<br>Contrôle : '+esc(d[2])+'</div>':'')+'</div>'}).join("")+'</div></div>':'')+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-car"/></svg>Véhicules corrélés ('+nf(eng.length)+')</div><div class="dsc-b" style="max-height:190px;overflow-y:auto">'+
(f.scope==="rule"?'<span class="mi">Protocole transversal — actif selon l\'énergie et la technologie réelles du moteur sélectionné.</span>':
(f.scope==="power"?'<span class="mi">Fiche corrélée à la puissance exacte '+f.hpv+' ch.</span>':
(Object.keys(g).length?Object.keys(g).slice(0,80).map(function(k){return'<div style="margin-bottom:8px"><b style="font-size:12.5px">'+esc(k)+
'</b><div class="mi">'+esc(g[k].slice(0,6).join(" · "))+'</div></div>'}).join(""):'<span class="mi">Portée marque — s\'applique à toute la gamme.</span>')))+'</div></div>'+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-shield"/></svg>Source &amp; vérification</div><div class="dsc-b"><b>'+esc(f.src)+'</b>'+
'<div class="nt wa" style="margin-top:9px;font-size:12px">Confirmez l\'éligibilité au <b>VIN</b> sur la source officielle avant intervention.</div></div></div>'+
'<div class="dsc"><div class="dsc-h"><svg class="i"><use href="#i-save"/></svg>Note d\'atelier '+(canW()?"":"— lecture seule")+'</div><div class="dsc-b">'+
'<textarea class="ct" id="dwNote" rows="3"'+(canW()?"":" disabled")+' placeholder="Observations, mesures, référence pièces…">'+esc(note.txt||"")+'</textarea></div></div>';
$("dwF").innerHTML="";
function mk(c,i,t,fn,dis){var b=el("button","bt "+c,'<svg class="i"><use href="#'+i+'"/></svg>'+t);b.type="button";b.onclick=fn;if(dis)b.disabled=true;$("dwF").appendChild(b)}
mk(note.done?"":"g","i-check",note.done?"Marquer non traitée":"Marquer traitée",function(){
NOTES[f.id]=Object.assign({},NOTES[f.id],{done:!note.done});saveAux();renderAll();openF(f)},!canW());
mk("","i-save","Enregistrer la note",function(){NOTES[f.id]=Object.assign({},NOTES[f.id],{txt:$("dwNote").value});saveAux();renderAll();toast("Note enregistrée","ok")},!canW());
mk("","i-copy","Copier",function(){var t=f.titre+"\n"+KIND[f.kind]+" · "+SEV[f.sev].n+" · "+f.y0+"-"+f.y1+"\nSource : "+f.src+"\nSymptômes : "+f.sym+
"\nProtocole :\n"+f.pro.map(function(p,i){return(i+1)+") "+p}).join("\n")+"\nOrganes : "+f.org+"\nDTC : "+f.dtc.join(", ");
if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast("Fiche copiée","ok")},function(){toast("Copie indisponible","wa")});else toast("Copie indisponible","wa")});
if(canW()&&!f.virt)mk("r","i-trash","Supprimer",function(){var i=-1;FAULTS.forEach(function(x,j){if(x.id===f.id)i=j});
if(i<0)return;snapshot();var rm=FAULTS.splice(i,1)[0];reindex();persist();closeDw();audit();renderDom();renderAll();
toast("Fiche supprimée","wa",function(){FAULTS.splice(i,0,rm);reindex();persist();audit();renderDom();renderAll()})});
openDw()}
function renderBell(){var un=NOTIF.filter(function(x){return!x.read}).length+pending().length,b=$("bellN");
if(un>0){b.style.display="grid";b.textContent=un>99?"99+":un}else b.style.display="none";
$("bA").textContent=pending().length;
$("nfS").textContent=pending().length+" demande(s) en attente · "+NOTIF.filter(function(x){return!x.read}).length+" non lue(s)"}
function renderNf(){var box=$("nfList"),items=[];
pending().forEach(function(t){items.push({type:"req",txt:"Demande d'accès de "+t.name,meta:dtT(t.ts),ts:t.ts,read:false,go:true})});
NOTIF.forEach(function(n){items.push(n)});items.sort(function(a,b){return b.ts-a.ts});
if(!items.length){box.innerHTML=ey("i-bell","Aucune notification","Les demandes, diffusions et mises à jour apparaîtront ici.");return}
box.innerHTML="";items.slice(0,50).forEach(function(n){
var ic=n.type==="req"?["k-am","i-user"]:n.type==="grant"?["k-gr","i-unlock"]:n.type==="revoke"?["k-rd","i-ban"]:
n.type==="diff"?["k-te","i-send"]:n.type==="update"?["k-mg","i-refresh"]:n.type==="pw"?["k-te","i-key"]:["k-cy","i-info"];
var d=el("div","ni"+(n.read?"":" un"));
d.innerHTML='<span class="nc '+ic[0]+'"><svg class="i"><use href="#'+ic[1]+'"/></svg></span><div class="nb"><div class="nt2">'+esc(n.txt)+
'</div><div class="nd">'+esc(n.meta||dtT(n.ts))+'</div></div>'+(n.go?'<button class="bt sm t" type="button">Ouvrir</button>':'');
var g=d.querySelector("button");if(g)g.onclick=function(){closeNf();if(canW())showView("adm");else toast("Réservé à l'administrateur","ba")};
box.appendChild(d)})}
function openNf(){renderNf();$("scrim").classList.add("on");$("notifDw").classList.add("on");$("notifDw").setAttribute("aria-hidden","false");$("nfX").focus()}
function closeNf(){$("notifDw").classList.remove("on");$("notifDw").setAttribute("aria-hidden","true");
if(!$("drawer").classList.contains("on"))$("scrim").classList.remove("on")}
function pending(){return TIERS.filter(function(t){return t.status==="pending"})}
/* ── tiers ── */
function tierByName(n){var s=norm(n);return TIERS.filter(function(t){return norm(t.name)===s})[0]}
function tierLogin(name,pwd){var n=String(name||"").trim().replace(/\s+/g," "),er=$("tErr");
if(!/^[A-Za-zÀ-ÿ' -]{2,24}$/.test(n)){er.textContent="Indiquez un prénom valide (2 à 24 lettres).";er.style.display="block";return}
if(pwd!==tierPw()){er.textContent="Mot de passe tiers incorrect. Contactez l'administrateur.";er.style.display="block";return}
er.style.display="none";
var t=tierByName(n);
if(!t){t={id:"T"+Date.now().toString(36).toUpperCase(),name:n,ts:Date.now(),status:"pending",history:[]};TIERS.unshift(t)}
if(t.status!=="granted"){t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"demande d'accès"})}
else{t.last=Date.now();t.history.push({ts:Date.now(),a:"connexion"})}
saveAcc();waitName=t.name;
if(t.status==="pending"){notify("req","Demande d'accès de "+t.name,"mot de passe tiers validé");renderWait();renderBell();
toast("Demande envoyée à l'administrateur","te")}
else{var p=$("tPwd");if(p)p.value="";K.unlock("tier",t.name)}}
function setTier(id,status){if(!canW())return;var t=TIERS.filter(function(x){return x.id===id})[0];if(!t)return;
var prev=t.status;t.status=status;t.decidedAt=Date.now();t.history.push({ts:Date.now(),a:status,by:"admin"});saveAcc();
var lbl={granted:"Accès accordé à",revoked:"Accès révoqué à"}[status]||"Statut modifié pour";
notify(status==="granted"?"grant":"revoke",lbl+" "+t.name,"");renderTiers();renderBell();
if(!ROLE&&waitName===t.name)renderWait();
toast(lbl+" "+t.name,status==="granted"?"ok":"wa",function(){t.status=prev;saveAcc();renderTiers();renderBell();if(!ROLE)renderWait()})}
function renderTiers(){if(!canW())return;var q=norm($("tiersQ").value);
var rows=TIERS.slice().sort(function(a,b){
if(a.status==="pending"&&b.status!=="pending")return -1;
if(b.status==="pending"&&a.status!=="pending")return 1;
return (b.last||b.ts)-(a.last||a.ts)});
if(q)rows=rows.filter(function(t){return norm(t.name).indexOf(q)>=0});
var g=TIERS.filter(function(t){return t.status==="granted"}).length,r=TIERS.filter(function(t){return t.status==="revoked"}).length,p=pending().length;
$("tiersStats").innerHTML=[["En attente",p,p?"am":"gr"],["Autorisés",g,"gr"],["Révoqués",r,"rd"],["Mot de passe",tierPw(),"te"]]
.map(function(x){return'<div class="st"><div class="sv" style="font-size:19px;color:var(--'+x[2]+')">'+esc(String(x[1]))+'</div><div class="sl">'+x[0]+'</div></div>'}).join("");
$("tiersSub").textContent=TIERS.length+" tiers · "+p+" demande(s) en attente · autorisation et révocation temps réel";
$("pwCur").value=tierPw();
var box=$("tiersList");box.innerHTML="";
if(!rows.length){box.innerHTML=ey("i-users","Aucun tiers","Les demandes d'accès apparaissent ici en temps réel.");return}
rows.forEach(function(t){var d=el("div","tc "+t.status);
d.innerHTML='<div class="th"><span class="av">'+esc((t.name||"?").slice(0,2).toUpperCase())+'</span>'+
'<div style="flex:1;min-width:0"><h3 style="font-size:15px">'+esc(t.name)+'</h3><div class="mi">Demande '+dtT(t.ts)+
(t.last?" · dernière connexion "+dtT(t.last):"")+'</div></div>'+
'<span class="pl '+(t.status==="granted"?"si":t.status==="pending"?"se":"sc")+'">'+STN[t.status]+'</span></div><div class="tac">'+
'<button class="bt sm g" type="button" data-a="granted"'+(t.status==="granted"?" disabled":"")+'><svg class="i"><use href="#i-unlock"/></svg>Autoriser</button>'+
'<button class="bt sm r" type="button" data-a="revoked"'+(t.status==="revoked"?" disabled":"")+'><svg class="i"><use href="#i-ban"/></svg>Révoquer</button>'+
'<span class="sp"></span><button class="bt sm r" type="button" data-a="del"><svg class="i"><use href="#i-trash"/></svg></button></div>'+
(t.history.length?'<div class="thi">'+t.history.slice(-4).map(function(h){return"<div>"+dtT(h.ts)+" — "+esc(h.a)+(h.by?" par "+esc(h.by):"")+"</div>"}).join("")+'</div>':'');
[].forEach.call(d.querySelectorAll("[data-a]"),function(b){b.onclick=function(){var a=b.dataset.a;
if(a==="del"){var i=TIERS.indexOf(t);snapshot();var rm=TIERS.splice(i,1)[0];saveAcc();renderTiers();renderBell();if(!ROLE)renderWait();
toast("Tiers supprimé","wa",function(){TIERS.splice(i,0,rm);saveAcc();renderTiers();renderBell()})}
else setTier(t.id,a)}});box.appendChild(d)})}
var STN={pending:"En attente",granted:"Autorisé",revoked:"Révoqué"};

/* ── rôle ── */
function applyRole(){var chip=$("chR");
if(ROLE==="admin"){chip.className="ch ok";$("nRole").textContent="ADMIN";$("exitB").querySelector("span").textContent="Verrouiller"}
else if(ROLE==="tier"){chip.className="ch te";$("nRole").textContent="TIERS · "+(TIER||"");$("exitB").querySelector("span").textContent="Quitter"}
else{chip.className="ch";$("nRole").textContent="—"}
$("tbAdm").classList.toggle("hid",ROLE!=="admin");$("roB").style.display=ROLE==="tier"?"flex":"none";
var w=!canW();
["bSave","bUpdMan","bExp","bWipe","bClearN","bRepair","bRevAllT","bPwSet","bGapFix","bCatLoad","bStoreOpt","bStorePersist"].forEach(function(id){var b=$(id);if(b)b.disabled=w});
[].forEach.call(document.querySelectorAll("#addEng button[type=submit],#addF button[type=submit],#addRev button[type=submit]"),function(b){b.disabled=w});
if(ROLE!=="admin"&&$("v-adm").classList.contains("on"))showView("diag")}
function afterEnter(){applyRole();
if(ROLE==="admin"){var t=Date.now()+30*60*1000;$("admExp").textContent=new Date(t).toLocaleTimeString("fr-FR");
clearTimeout(admTimer);admTimer=setTimeout(function(){K.lock();toast("Session administrateur expirée","wa")},30*60*1000);
maybeMaint15()}else clearTimeout(admTimer);
safe(function(){sync();renderDom();renderAll();renderBell()},"rendu");
toast(ROLE==="admin"?"Session administrateur ouverte (30 min)":"Mode tiers — lecture seule",ROLE==="admin"?"ok":"te");
maybeAutoUpdate()}
window.addEventListener("kf:unlock",function(e){ROLE=e.detail.role;TIER=e.detail.tier||null;waitName="";afterEnter()});
window.addEventListener("kf:lock",function(){ROLE=null;TIER=null;clearTimeout(admTimer);applyRole();
if(K.clearAdmin)K.clearAdmin();safe(renderLaunch,"accueil")});
window.addEventListener("kf:tierlogin",function(e){safe(function(){tierLogin(e.detail.name,e.detail.pwd)},"demande tiers")});
function live(){loadAcc();loadNf();renderBell();
if(ROLE==="tier"){var t=tierByName(TIER||"");
if(!t||t.status!=="granted"){K.lock();toast("Accès tiers révoqué par l'administrateur","wa");return}
if(tierPw()!==window.__pwSeen){window.__pwSeen=tierPw();K.lock();toast("Mot de passe tiers modifié — reconnectez-vous","wa");return}}
if(!ROLE&&waitName)safe(renderWait,"attente");
if(ROLE==="admin")safe(renderTiers,"tiers")}

/* ── admin + stockage ── */
function renderStore(){
  var box=$("storeStats");if(!box)return;
  var info=Store.info();
  var modeLabel=info.idb?"IndexedDB (haute capacité)":(info.mode==="ls"?"localStorage (repli)":"Non disponible");
  var modeColor=info.idb?"gr":(info.mode==="ls"?"am":"rd");
  var usagePct=STORAGE_CAP.quota?Math.min(100,Math.round(STORAGE_CAP.usage/STORAGE_CAP.quota*100)):0;
  $("storeStats").innerHTML=[
    ["Moteur de stockage",modeLabel,modeColor],
    ["Occupation",bytes(STORAGE_CAP.usage)+(STORAGE_CAP.quota?" / "+bytes(STORAGE_CAP.quota):""),usagePct>80?"rd":(usagePct>50?"am":"cy")],
    ["Persistance",STORAGE_CAP.persist?"activée":"désactivée",STORAGE_CAP.persist?"gr":"am"],
    ["Taille mégabase",bytes(STORAGE_CAP.size||estimateSize()),"vi"]
  ].map(function(p){return'<div class="st"><div class="sv" style="font-size:16px;color:var(--'+p[2]+')">'+esc(String(p[1]))+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
  var info2=$("storeInfo");if(info2)info2.textContent=info.idb?"IndexedDB actif : plusieurs centaines de Mo disponibles pour la mégabase":
    (info.mode==="ls"?"localStorage de repli — capacité limitée à ~5 Mo. Exportez régulièrement.":"Stockage indisponible — données en mémoire uniquement.");
}
function estimateSize(){try{return JSON.stringify(packCat()).length+JSON.stringify(packFaults()).length+JSON.stringify(packRevs()).length}catch(e){return 0}}
function renderAdm(){if(!canW())return;
$("admStats").innerHTML=[["Motorisations",nf(EIX.all.length),"cy"],["Fiches",nf(FAULTS.length),"am"],
["Protocoles",RULES.length,"vi"],["Révisions",nf(allRevs().length),"mg"]]
.map(function(p){return'<div class="st"><div class="sv" style="color:var(--'+p[2]+')">'+p[1]+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
renderTiers();renderStore();
$("tgAuto").setAttribute("aria-pressed",String(!!UPDMETA.auto));
var days=UPDMETA.last?Math.floor((Date.now()-UPDMETA.last)/86400000):null;
$("updStats").innerHTML=[["Dernière base",UPDMETA.last?dtT(UPDMETA.last):"jamais","mg"],
["Âge",days===null?"—":days+" j",days!==null&&days>=30?"am":"gr"],
["Prochaine auto",UPDMETA.auto?(days===null?"au lancement":Math.max(0,30-days)+" j"):"désactivée","cy"],
["Intégrations",UPD.length,"vi"]]
.map(function(p){return'<div class="st"><div class="sv" style="font-size:17px;color:var(--'+p[2]+')">'+esc(String(p[1]))+'</div><div class="sl">'+p[0]+'</div></div>'}).join("");
$("updLog").innerHTML=UPD.length?UPD.slice(0,8).map(function(u){
return'<div class="sv2"><span class="gr"><svg class="i"><use href="#i-clock"/></svg></span><div style="flex:1;min-width:0">'+
'<div style="font-weight:750;font-size:12.5px">'+esc(u.src)+'</div><div class="mi">'+dtT(u.ts)+" · +"+u.m+" mot. · +"+u.f+' fiches</div></div><span class="pl si">intégrée</span></div>'}).join(""):
'<div class="nt">Aucune intégration. La base livrée est complète et hors ligne.</div>';
$("nUpd").textContent=UPDMETA.last?dtT(UPDMETA.last).split(" ")[0]:"—"}
function ovlOn(on){$("ovl").classList.toggle("on",on);if(on){$("ovLog").innerHTML="";$("ovRes").innerHTML="";$("ovX").style.display="none";$("ovBar").style.width="0%"}}
function olog(m,c){var l=$("ovLog"),d=el("div","l"+(c||"i"),"["+new Date().toLocaleTimeString("fr-FR")+"] "+esc(m));l.appendChild(d);l.scrollTop=l.scrollHeight}
function ostep(p,d){$("ovBar").style.width=clamp(p,0,100)+"%";$("ovPct").textContent=Math.round(clamp(p,0,100))+" %";
$("ovDet").textContent=d;$("ovStep").textContent="Étape "+clamp(Math.ceil(p/11),1,9)+"/9"}
function fGuess(f){var t=norm(f);
if(/electrique|ev\b/.test(t))return"EV";if(/phev|e hybrid|dm i|4xe|erev/.test(t))return"P";
if(/hybrid|hybride|mhev|e tech|e power/.test(t))return"H";
if(/diesel|tdi|hdi|dci|crdi|multijet|jtd|ecoblue|cdi/.test(t))return"D";return"E"}
function pYears(v){var s=String(v||""),m=s.match(/(20\d{2})\s*[-–/]\s*(20\d{2})/);if(m)return[+m[1],+m[2]];
var o=s.match(/(20\d{2})/);return o?[+o[1],+o[1]]:[2006,2027]}
function fom(bn,mn,y0,y1){var bid=slug(bn),b=B(bid);
if(!b){b={id:bid,name:bn,country:"—",models:[]};CAT.push(b);mark("cat")}
var m=null;b.models.forEach(function(x){if(slug(x.name)===slug(mn))m=x});
if(!m){m={id:bid+"-"+slug(mn),name:mn,y0:y0,y1:y1,seg:"Importé",brand:bid,brandName:b.name,engines:[]};b.models.push(m);mark("cat")}
m.y0=Math.min(m.y0,y0);m.y1=Math.max(m.y1,y1);return{b:b,m:m}}
function mark(k){dirty[k]=1}
var dirty={};
function addEngTo(m,b,fam,hp,code,fuel,y0,y1,tech,dispO){
var gk=slug(fam)+(fuel==="EV"?"|"+(dispO||""):"");
var ex=null;m.engines.forEach(function(e){if(e.gk===gk&&e.hp===hp)ex=e});
if(ex)return"none";
var e={key:b.id+"/"+m.id+"/"+slug(fam)+"/"+hp+"/"+m.engines.length,fam:fam,famKey:slug(fam),hp:hp,code:code||"—",
fuel:FUEL[fuel]?fuel:"E",y0:y0,y1:y1,tech:tech||"",brand:b.id,brandName:b.name,model:m.id,modelName:m.name,seg:m.seg,my0:m.y0,my1:m.y1};
if(dispO&&e.fuel==="EV"&&!/kWh/i.test(e.tech))e.tech=(e.tech?e.tech+" · ":"")+dispO+" kWh";
var s=spec(e);e.gk=e.famKey+(s.ev?"|"+(s.kwh||""):"");e.disp=s.ev?s.kwh:s.disp;m.engines.push(e);mark("cat");return"add"}
function ingest(data){var add=0,fa=0,rv=0;
function pv(v){var bn=v.marque||v.brand||v.brandName,mn=v.modele||v.model||v.modelName;if(!bn||!mn)return;
var my=pYears(v.annee||v.years||v.year),o=fom(bn,mn,my[0],my[1]);
var hp=parseInt((String(v.puissance||v.hp||v.power||"").match(/\d+/)||[])[0]||"0",10);
var fam=v.motorisation||v.fam||v.motor||"Motorisation";
if(addEngTo(o.m,o.b,fam,hp,v.codeMoteur||v.code||"—",v.typeCarburant||v.fuel||fGuess(fam),my[0],my[1],v.tech||v.notes||"",v.disp||v.battery)==="add")add++}
function pf(f){if(!f||!(f.titre||f.title))return;
var id=f.id||"IMP-F-"+slug(f.titre||f.title).slice(0,40)+"-"+Math.random().toString(36).slice(2,6);
if(FAULTS.some(function(x){return x.id===id}))return;
var dom=(Array.isArray(f.dom)?f.dom:csv(f.dom)).filter(function(d){return DM[d]});
FAULTS.push({id:id,scope:["engine","model","brand","power"].indexOf(f.scope)>=0?f.scope:"brand",hpv:f.hpv||0,
brands:(f.brands||[slug(f.marque||f.brand||"")]).filter(Boolean),target:f.target||f.fam||f.modele||"",
kind:KIND[f.kind]?f.kind:"panne",sev:SEV[f.sev]?f.sev:"moyen",y0:f.y0||2006,y1:f.y1||2027,
titre:f.titre||f.title,sym:f.sym||f.detail||"",pro:Array.isArray(f.pro)?f.pro:String(f.pro||"Contrôle constructeur").split("|"),
org:f.org||"",dtc:Array.isArray(f.dtc)?f.dtc:csv(f.dtc),src:f.src||f.source||"Import",dom:dom.length?dom:["moteur"]});fa++;mark("faults")}
function pr(r){if(!r||!r.organ||!r.newKm)return;var id=r.id||"IMP-R-"+slug(r.organ).slice(0,40);
if(allRevs().some(function(x){return x.id===id}))return;
REVC.push({id:id,brands:(r.brands||[]).map(slug).filter(Boolean),match:r.match||"",organ:r.organ,oldKm:+r.oldKm||0,
newKm:+r.newKm,oldMo:+r.oldMo||0,newMo:+r.newMo||0,src:r.src||"Import",note:r.note||"",y0:2006,y1:2027});rv++;mark("revs")}
if(Array.isArray(data))data.forEach(function(x){if(x&&x.organ&&x.newKm)pr(x);else if(x&&(x.titre||x.title))pf(x);else pv(x)});
else if(data&&typeof data==="object"){
["vehicles","customs","modelsExtra"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pv)});
["faults","experts","recalls","tsb"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pf)});
["revisions","revsCustom"].forEach(function(k){if(Array.isArray(data[k]))data[k].forEach(pr)});
if(Array.isArray(data.cat)&&data.cat.length&&data.cat[0].models)data.cat.forEach(function(b){b.models.forEach(function(m){
m.engines.forEach(function(e){var o=fom(b.name,m.name,m.y0,m.y1);if(addEngTo(o.m,o.b,e.fam,e.hp,e.code,e.fuel,e.y0,e.y1,e.tech)==="add")add++})})});
if(data.overrides&&typeof data.overrides==="object")Object.keys(data.overrides).forEach(function(k){var v=data.overrides[k];if(v&&typeof v==="object")pv(v)});
if(Array.isArray(data.tiers)&&canW())data.tiers.forEach(function(t){if(t&&t.name&&!tierByName(t.name))TIERS.push(t)});
if(typeof data.tierPassword==="string"&&data.tierPassword.length>=5&&canW()){try{localStorage.setItem(LS.pw,data.tierPassword)}catch(e){}}}
reindex();return{add:add,fadd:fa,radd:rv}}
function importFile(file){if(!canW()){toast("Import réservé à l'administrateur","ba");return}
ovlOn(true);$("ovT").textContent="Import de fichier";$("ovS").textContent=file.name;
var before=EIX.all.length;$("ovB").textContent=nf(before);$("ovA").textContent="+0";$("ovM").textContent="+0";
ostep(20,"Lecture");olog("Lecture : "+file.name,"i");
file.text().then(function(txt){var data;try{data=JSON.parse(txt)}catch(e){throw new Error("JSON invalide : "+e.message)}
olog("JSON valide · analyse du format","s");ostep(55,"Fusion par identifiants");snapshot();
var r=ingest(data);$("ovA").textContent="+"+r.add;$("ovM").textContent="+"+r.fadd;
olog(r.add+" motorisation(s), "+r.fadd+" fiche(s), "+r.radd+" révision(s)","s");
if(!r.add&&!r.fadd&&!r.radd){ostep(100,"Terminé");$("ovAf").textContent=nf(EIX.all.length);
$("ovRes").innerHTML='<div class="nt wa"><b>Fichier vide ou sans donnée compatible.</b> Les tableaux <span class="mo">overrides / customs / recalls / tsb / tiers / modelsExtra</span> sont vides : la base de <b>'+nf(before)+'</b> motorisations est <b>conservée intacte</b>.</div>';
undoSnap=null;toast("Fichier vide — base conservée","wa");return}
UPD.unshift({ts:Date.now(),src:"fichier "+file.name,m:r.add,f:r.fadd});UPDMETA.last=Date.now();
scanGaps();persist();audit();ostep(100,"Audit");$("ovAf").textContent=nf(EIX.all.length);
$("ovRes").innerHTML='<div class="nt ok"><b>Import intégré.</b> '+nf(before)+' → <b>'+nf(EIX.all.length)+'</b> motorisations · <b>'+nf(FAULTS.length)+
'</b> fiches · <b>'+nf(allRevs().length)+'</b> révisions · intégrité <b>'+AUDIT.score+'%</b></div>';
notify("update","Import : +"+r.add+" motorisations, +"+r.fadd+" fiches",file.name);
sync();renderDom();renderAll();renderAudit();
toast("Import réussi : +"+r.add+" motorisations","ok",undo)}).catch(function(e){
olog("Échec : "+e.message,"e");$("ovRes").innerHTML='<div class="nt ba"><b>Import interrompu.</b> '+esc(e.message)+'<br>Base non modifiée.</div>'})
.then(function(){$("ovX").style.display="block"})}
function exportDB(){if(!canW()){toast("Export réservé à l'administrateur","ba");return}
var p={app:"KEV FUSION 2026",version:29,exported:new Date().toISOString(),meta:UPDMETA,tierPassword:tierPw(),
integrity:AUDIT?{score:AUDIT.score,bad:AUDIT.bad,warn:AUDIT.warn}:null,gaps:GAPS,
domains:DOM.map(function(d){return{id:d[0],name:d[1]}}),cat:CAT,faults:FAULTS,protocols:rules(null),
revisions:REVS0,revisionsCustom:REVC,tiers:TIERS,notes:NOTES,views:VIEWS,dtc:DTC,updates:UPD};
var b=new Blob([JSON.stringify(p)],{type:"application/json"}),a=el("a");
a.href=URL.createObjectURL(b);a.download="kev-fusion-2026-"+new Date().toISOString().slice(0,10)+".json";
document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);toast("Export complet téléchargé","ok")}

/* ── mise à jour ── */
function runUpdate(auto){if(busy)return;if(!auto&&!canW()){toast("Mise à jour manuelle réservée à l'administrateur","ba");return}
busy=true;snapshot();
var res={brand:0,pow:0,yr:0,br:0,fam:0,rev:0},fids={},rids={};
FAULTS.forEach(function(f){fids[f.id]=1});allRevs().forEach(function(r){rids[r.id]=1});
ovlOn(true);$("ovT").textContent=auto?"Mise à jour automatique (30 jours)":"Mise à jour manuelle de la mégabase";
$("ovS").textContent="Marques · puissances réelles · années · pannes · intervalles";
var b0=EIX.all.length,f0=FAULTS.length;$("ovB").textContent=nf(b0);$("ovAf").textContent=nf(b0);
$("ovA").textContent="+0";$("ovM").textContent="+0";
var tasks=[["Marques manquantes",function(){Object.keys(MISS).forEach(function(bid){if(B(bid))return;
var m=MISS[bid],b={id:bid,name:m[0],country:m[1],models:[]};
String(m[2]).split("\n").map(function(l){return l.trim()}).filter(Boolean).forEach(function(l){var mo=parseLine(b,l);if(mo&&mo.engines.length)b.models.push(mo)});
if(b.models.length){CAT.push(b);mark("cat");res.brand+=b.models.reduce(function(a,x){return a+x.engines.length},0)}});reindex()}],
["Puissances réelles par famille",function(){CAT.forEach(function(b){b.models.forEach(function(m){var have={};
m.engines.forEach(function(e){var c=String(e.code||"").toUpperCase();
Object.keys(LADDER).forEach(function(k){if(c.indexOf(k)===0){if(!have[k])have[k]=[];have[k].push(e)}})});
Object.keys(have).forEach(function(k){var ref=have[k][0],hps=have[k].map(function(e){return e.hp});
LADDER[k].forEach(function(hp){if(hps.indexOf(hp)>=0)return;
if(addEngTo(m,b,ref.fam,hp,ref.code,ref.fuel,ref.y0,ref.y1,ref.tech)==="add")res.pow++})})})});reindex()}],
["Plages de fabrication",function(){CAT.forEach(function(b){b.models.forEach(function(m){m.engines.forEach(function(e){
if(e.y0>m.y0){e.y0=m.y0;res.yr++;mark("cat")}if(e.y1<m.y1&&m.y1<=2027){e.y1=m.y1;res.yr++;mark("cat")}})})});reindex()}],
["Fiches marque × domaine",function(){var cov={};
FAULTS.forEach(function(f){if(f.scope==="brand")(f.brands||[]).forEach(function(b){(f.dom||[]).forEach(function(d){cov[b+"|"+d]=1})})});
CAT.forEach(function(b){var eng=EIX.byBrand[b.id]||[];if(!eng.length)return;var ok={};
eng.forEach(function(e){rules(e).forEach(function(r){ok[r.id]=r})});
Object.keys(ok).forEach(function(rid){var r=ok[rid],dd=r.dom[0];if(!dd||cov[b.id+"|"+dd])return;
var id="GEN-B-"+b.id+"-"+rid;if(fids[id])return;fids[id]=1;
FAULTS.push({id:id,scope:"brand",brands:[b.id],target:"",kind:r.kind,sev:r.sev,y0:2006,y1:2027,
titre:b.name+" — "+r.titre,sym:r.sym+" Gamme "+b.name+", motorisations concernées.",pro:r.pro.slice(),org:r.org,
dtc:r.dtc.slice(),src:"Mise à jour mégabase · "+b.name,dom:r.dom.slice()});mark("faults");res.br++;cov[b.id+"|"+dd]=1})});reindex()}],
["Extension des fiches moteur",function(){
FAULTS.filter(function(f){return f.scope==="engine"&&!/^GEN-/.test(f.id)}).forEach(function(f){var t=slug(f.target);
Object.keys(EIX.byFam).forEach(function(k){var p=k.split("|");if(p[1]!==t)return;var bid=p[0];
if((f.brands||[]).indexOf(bid)>=0)return;var id="GEN-E-"+f.id+"-"+bid;if(fids[id])return;
var eng=EIX.byFam[k],y0=2027,y1=2006;eng.forEach(function(e){y0=Math.min(y0,e.y0);y1=Math.max(y1,e.y1)});
if(y1<y0)return;fids[id]=1;
FAULTS.push({id:id,scope:"engine",brands:[bid],target:f.target,kind:f.kind,sev:f.sev,y0:Math.max(f.y0,y0),y1:Math.min(f.y1,y1),
titre:f.titre,sym:f.sym,pro:f.pro.slice(),org:f.org,dtc:f.dtc.slice(),src:f.src+" · extension",dom:f.dom.slice()});mark("faults");res.fam++})});reindex()}],
["Intervalles d'entretien",function(){CAT.forEach(function(b){
[["Liquide de frein DOT 4",60000,60000,24,24],["Filtre habitacle charbon actif",30000,15000,24,12],
["Liquide de refroidissement",120000,100000,120,60],["Courroie d'accessoires + galets",120000,90000,120,72]]
.forEach(function(u){var id="GEN-S-"+b.id+"-"+slug(u[0]);if(rids[id])return;rids[id]=1;
REVC.push({id:id,brands:[b.id],match:"",organ:u[0],oldKm:u[1],newKm:u[2],oldMo:u[3],newMo:u[4],
src:"Mise à jour mégabase · atelier",note:"Double échéance km et calendaire, à confirmer au VIN.",y0:2006,y1:2027});mark("revs");res.rev++})})}],
["Lacunes et audit",function(){scanGaps();audit()}],
["Écriture IndexedDB",function(){return persist()}]];
var i=0;function step(){if(i>=tasks.length){
UPDMETA.last=Date.now();UPD.unshift({ts:UPDMETA.last,src:auto?"mise à jour automatique 30 j":"mise à jour manuelle",m:res.brand+res.pow,f:res.br+res.fam});
while(UPD.length>16)UPD.pop();
audit();ostep(100,"Terminé");
$("ovAf").textContent=nf(EIX.all.length);$("ovA").textContent="+"+nf(res.brand+res.pow);$("ovM").textContent="+"+nf(res.br+res.fam);
var tot=res.brand+res.pow+res.yr+res.br+res.fam+res.rev;
olog("Marques +"+res.brand+" · puissances +"+res.pow+" · années "+res.yr+" · fiches +"+(res.br+res.fam)+" · intervalles +"+res.rev,tot?"s":"w");
$("ovRes").innerHTML='<div class="nt '+(tot?"ok":"in")+'"><b>'+(tot?"Mégabase renforcée.":"Mégabase déjà à jour.")+'</b><br>Motorisations : '+
nf(b0)+' → <b>'+nf(EIX.all.length)+'</b> · Fiches : '+nf(f0)+' → <b>'+nf(FAULTS.length)+'</b> · Révisions : <b>'+nf(allRevs().length)+
'</b> · Intégrité : <b>'+AUDIT.score+'%</b> · Lacunes : <b>'+GAPS.length+'</b><br>Stockage : <b>'+bytes(STORAGE_CAP.usage||estimateSize())+'</b>'+(STORAGE_CAP.quota?" / "+bytes(STORAGE_CAP.quota):"")+'</div>';
sync();renderDom();renderAll();renderAudit();busy=false;$("ovX").style.display="block";
notify("update",(auto?"Mise à jour automatique":"Mise à jour manuelle")+" : +"+nf(res.brand+res.pow)+" motorisations, +"+nf(res.br+res.fam)+" fiches","");
if(tot)toast("Mise à jour : +"+nf(res.brand+res.pow)+" motorisations, +"+nf(res.br+res.fam)+" fiches","ok",undo);
if(auto)setTimeout(function(){if($("ovX").style.display!=="none")ovlOn(false)},1800);return}
var t=tasks[i++];ostep(4+i*11,t[0]);var r=safe(t[1],t[0]);
if(r&&typeof r.then==="function"){r.then(function(){olog(t[0]+" — terminé","s");setTimeout(step,16)})}
else{olog(t[0]+" — terminé","s");setTimeout(step,16)}}
setTimeout(step,60)}
function maybeAutoUpdate(){if(!UPDMETA.auto||busy)return;
var due=!UPDMETA.last||(Date.now()-UPDMETA.last>=30*86400000);
if(due)setTimeout(function(){safe(function(){runUpdate(true)},"mise à jour auto")},800)}
function maybeMaint15(){if(!canW())return;
var due=!UPDMETA.lastMaint||(Date.now()-UPDMETA.lastMaint>=15*86400000);
if(!due||busy)return;
setTimeout(function(){safe(function(){
UPDMETA.lastMaint=Date.now();
var r={pow:0,rev:0,amp:0};
CAT.forEach(function(b){b.models.forEach(function(m){var have={};
m.engines.forEach(function(e){var c=String(e.code||"").toUpperCase();
Object.keys(LADDER).forEach(function(k){if(c.indexOf(k)===0){if(!have[k])have[k]=[];have[k].push(e)}})});
Object.keys(have).forEach(function(k){var ref=have[k][0],hps=have[k].map(function(e){return e.hp});
LADDER[k].forEach(function(hp){if(hps.indexOf(hp)>=0)return;
if(addEngTo(m,b,ref.fam,hp,ref.code,ref.fuel,ref.y0,ref.y1,ref.tech)==="add")r.pow++})})})});
scanGaps();UPD.unshift({ts:Date.now(),src:"plan entretien 15 j",m:r.pow,f:0});
while(UPD.length>16)UPD.pop();persist();audit();renderAudit();sync();renderDom();renderAll();
if(r.pow)notify("update","Plan entretien 15 j : +"+r.pow+" puissances complétées","");
},"auto-amélioration 15 j")},1000)}

function renderAll(){$("nBase").textContent=nf(EIX.all.length);
$("nFault").textContent=nf(FAULTS.length+(FIL.rules?RULES.length:0));
safe(renderDiag,"diagnostic");safe(renderFaults,"pannes");safe(renderTsb,"tsb");safe(renderServ,"entretien");
safe(renderCov,"domaines");safe(renderCat,"catalogue");safe(renderGaps,"lacunes");
if(canW())safe(renderAdm,"admin");safe(renderBell,"notifications")}
function showView(v){[].forEach.call(document.querySelectorAll(".vw"),function(s){s.classList.toggle("on",s.id==="v-"+v)});
[].forEach.call(document.querySelectorAll(".tb"),function(t){t.setAttribute("aria-selected",String(t.dataset.v===v))});
if(v==="int")safe(renderAudit,"audit");if(v==="cat")safe(renderCat,"catalogue");
if(v==="dom")safe(renderCov,"domaines");if(v==="serv")safe(renderServ,"entretien");
if(v==="gap")safe(renderGaps,"lacunes");if(v==="adm")safe(renderAdm,"admin");
window.scrollTo({top:0,behavior:"smooth"})}
function renderLaunch(){$("lStats").innerHTML=[["Motorisations",nf(EIX.all.length)],["Marques",CAT.length],
["Modèles",CAT.reduce(function(a,b){return a+b.models.length},0)],["Fiches",nf(FAULTS.length+RULES.length)],
["Domaines",DOM.length],["Révisions",nf(allRevs().length)]]
.map(function(p){return'<span class="ch in"><b>'+p[1]+'</b> '+p[0]+'</span>'}).join("")}
function renderWait(){var t=tierByName(waitName||""),W=$("lWait"),C=$("lChoose");
if(!t){W.style.display="none";C.style.display="";return}
W.style.display="";C.style.display="none";
$("wRing").className="wrg s-"+t.status;
$("wIcon").innerHTML='<use href="#'+(t.status==="granted"?"i-unlock":t.status==="pending"?"i-hour":"i-ban")+'"/>';
$("wTitle").textContent={pending:"Demande en attente de validation",granted:"Accès autorisé",revoked:"Accès révoqué"}[t.status];
$("wMsg").textContent={pending:"L'administrateur a reçu votre demande. La réponse arrive en temps réel sur cet appareil.",
granted:"Votre accès tiers est actif : consultation complète en lecture seule.",
revoked:"L'administrateur a révoqué cet accès. Vous pouvez déposer une nouvelle demande."}[t.status];
$("wName").querySelector("b").textContent=t.name;$("wId").querySelector("b").textContent=t.id;
$("wNote").innerHTML="<b>Statut :</b> "+STN[t.status]+" · <b>Demande :</b> "+dtT(t.ts)+
(t.decidedAt?" · <b>Décision :</b> "+dtT(t.decidedAt):"")+".<br>Le tiers ne peut ni modifier la base, ni importer, ni exporter, ni lancer de mise à jour.";
var act=$("wAct");act.innerHTML="";
if(t.status==="granted"){var b=el("button","bt t",'<svg class="i"><use href="#i-unlock"/></svg>Entrer en mode tiers');
b.type="button";b.onclick=function(){var p=$("tPwd");if(p)p.value="";K.unlock("tier",t.name)};act.appendChild(b)}
if(t.status==="pending"){var c=el("button","bt",'<svg class="i"><use href="#i-x"/></svg>Annuler ma demande');
c.type="button";c.onclick=function(){TIERS=TIERS.filter(function(x){return x.id!==t.id});saveAcc();waitName="";renderWait();renderBell();toast("Demande annulée","in")};act.appendChild(c)}
if(t.status==="revoked"){var d=el("button","bt t",'<svg class="i"><use href="#i-send"/></svg>Nouvelle demande');
d.type="button";d.onclick=function(){t.status="pending";t.ts=Date.now();t.history.push({ts:Date.now(),a:"nouvelle demande"});
saveAcc();notify("req","Nouvelle demande de "+t.name,"");renderWait();renderBell()};act.appendChild(d)}}
function selfCheck(){var L=[];function add(ok,l,d,f){L.push({ok:!!ok,l:l,d:d==null?"":String(d),f:!!f})}
var info=Store.info();
var lsOk=(function(){try{localStorage.setItem("kf.t","1");localStorage.removeItem("kf.t");return true}catch(e){return false}})();
var n24=CAT.reduce(function(a,b){return a+b.models.filter(function(m){return m.y0>=2024}).length},0);
add(true,"data.js chargé (mégabase)","catalogue + pannes + protocoles + intervalles");
add(CAT.length>0,"Catalogue construit",CAT.length+" marques",!CAT.length);
add(EIX.all.length>200,"Motorisations corrélées",nf(EIX.all.length),!EIX.all.length);
add(FAULTS.length>20,"Fiches pannes / campagnes / rappels",nf(FAULTS.length),!FAULTS.length);
add(RULES.length>20,"Protocoles par domaine",RULES.length);
add(allRevs().length>20,"Intervalles d'entretien révisés",nf(allRevs().length));
add(n24>=40,"Millésimes 2024+",n24);
add(info.idb,"Stockage IndexedDB haute capacité",info.idb?"actif":(info.mode==="ls"?"repli localStorage":"indisponible"),!info.idb);
add(lsOk,"Stockage local auxiliaire",lsOk?"accessible":"saturé",!lsOk);
add(!!CO.brand&&!!CO.hp,"Banc de commande","5 listes + énergie corrélées",!CO.brand);
add(typeof K.unlock==="function"&&!!$("admForm"),"Authentification admin","code requis");
add(!!$("tiersForm"),"Connexion tiers","prénom + mot de passe");
add(!!AUDIT,"Audit d'intégrité",AUDIT?AUDIT.score+"% · "+AUDIT.bad+" bloquante(s)":"");
add(!!$("v-gap"),"Recherche de lacunes",GAPS.length+" détectée(s)");
add((K.errors||[]).length===0,"Aucune erreur JS",(K.errors||[]).length?(K.errors||[]).slice(-3).join(" | "):"ok",(K.errors||[]).length>0);
return L}
window.KF_RECHECK=function(){safe(function(){scanGaps();audit();renderAudit();renderGaps();refreshCap();K.set(selfCheck());toast("Auto-vérification relancée","in")},"recheck")};

/* ── liaison ── */
function bind(){
CO.brand=new Combo($("cBrand"),"Toutes les marques",function(v){SEL={brand:v,model:"",year:"",fam:"",hp:"",fuel:SEL.fuel};FSEL=[];fLimit=200;sync();renderDom();renderAll()});
CO.model=new Combo($("cModel"),"Choisir d'abord une marque",function(v){SEL.model=v;SEL.year="";SEL.fam="";SEL.hp="";FSEL=[];fLimit=200;sync();renderDom();renderAll()});
CO.year=new Combo($("cYear"),"Toutes les années",function(v){SEL.year=v;sync();renderDom();renderAll()});
CO.fam=new Combo($("cFam"),"Toutes cylindrées / types",function(v){SEL.fam=v;SEL.hp="";sync();renderDom();renderAll()});
CO.hp=new Combo($("cHp"),"Toutes puissances",function(v){SEL.hp=v;sync();renderDom();renderAll()});
[].forEach.call(document.querySelectorAll(".tb"),function(t){t.onclick=function(){
if(t.dataset.v==="adm"&&!canW()){toast("Réservé à l'administrateur","ba");return}showView(t.dataset.v)}});
$("bellB").onclick=openNf;$("nfX").onclick=closeNf;
$("nfRead").onclick=function(){NOTIF.forEach(function(n){n.read=true});saveNf();renderBell();renderNf();toast("Notifications marquées lues","ok")};
$("nfClear").onclick=function(){if(!canW()){toast("Réservé à l'administrateur","ba");return}
var s=NOTIF.slice();NOTIF=[];saveNf();renderBell();renderNf();toast("Notifications vidées","wa",function(){NOTIF=s;saveNf();renderBell();renderNf()})};
$("bNew").onclick=newSearch;
var qt=null;$("q").oninput=function(){FIL.q=$("q").value;fLimit=200;clearTimeout(qt);
qt=setTimeout(function(){safe(renderDiag,"q");safe(renderFaults,"q");safe(renderTsb,"q");safe(renderCov,"q")},170)};
[].forEach.call($("sevSeg").querySelectorAll("button"),function(b){b.onclick=function(){
var s=b.dataset.s,i=FIL.sev.indexOf(s);if(i>=0)FIL.sev.splice(i,1);else FIL.sev.push(s);
b.setAttribute("aria-pressed",String(i<0));fLimit=200;renderAll()}});
$("selKind").onchange=function(){FIL.kind=$("selKind").value;fLimit=200;renderAll()};
$("selSort").onchange=function(){FIL.sort=$("selSort").value;renderAll()};
$("selFuel").onchange=function(){SEL.fuel=$("selFuel").value;SEL.fam="";SEL.hp="";fLimit=200;sync();renderDom();renderAll()};
$("kmY").oninput=function(){USE.km=+$("kmY").value;$("kmYL").textContent=nf(USE.km)+" km/an";safe(renderServ,"km/an")};
$("selSev").onchange=function(){USE.sev=$("selSev").value;safe(renderServ,"sollicitation")};
$("selClim").onchange=function(){USE.clim=$("selClim").value;safe(renderServ,"climat")};
$("tgB").onclick=function(){FIL.bs=!FIL.bs;$("tgB").setAttribute("aria-pressed",String(FIL.bs));fLimit=200;renderDom();renderAll()};
$("tgR").onclick=function(){FIL.rules=!FIL.rules;$("tgR").setAttribute("aria-pressed",String(FIL.rules));fLimit=200;renderDom();renderAll()};
$("tgD").onclick=function(){FIL.done=!FIL.done;$("tgD").setAttribute("aria-pressed",String(FIL.done));fLimit=200;renderDom();renderAll()};
$("bDomAll").onclick=function(){FIL.dom=[];fLimit=200;renderDom();renderAll()};
$("bCovClear").onclick=function(){FIL.dom=[];fLimit=200;renderDom();renderAll()};
$("bRand").onclick=function(){var e=EIX.all;if(e.length)loadEng(e[Math.floor(Math.random()*e.length)])};
$("bSave").onclick=function(){if(!canW()){toast("Réservé à l'administrateur","ba");return}
if(!SEL.brand){toast("Sélectionnez au moins une marque","wa");return}
var b=B(SEL.brand),m=SEL.model?M(SEL.brand,SEL.model):null;
var f=(SEL.fam&&m)?famsOf(SEL.brand,SEL.model,SEL.year,SEL.fuel).filter(function(x){return x.k===SEL.fam})[0]:null;
var label=[b.name,m?m.name+" ("+m.y0+"–"+m.y1+")":null,SEL.year||null,SEL.fuel?FUEL[SEL.fuel]:null,f?famL(f.e):null,SEL.hp?SEL.hp+" ch":null].filter(Boolean).join(" › ");
var name=prompt("Nom de la vue mémorisée :",label);if(!name)return;
VIEWS.unshift({name:name.slice(0,60),label:label,sel:Object.assign({},SEL),q:FIL.q,dom:FIL.dom.slice(),use:Object.assign({},USE)});
saveAux();renderViews();toast("Vue mémorisée","ok")};
$("bDtc").onclick=function(){var c=($("dtcIn").value||"").trim().toUpperCase(),out=$("dtcOut");
if(!c){out.innerHTML="";return}var d=DTC[c],rel=pool(false).filter(function(f){return f.dtc.indexOf(c)>=0});
out.innerHTML=(d?'<div class="nt in"><b>'+esc(c)+" — "+esc(d[0])+"</b><br>Causes probables : "+esc(d[1])+"<br>Contrôle : "+esc(d[2])+'</div>':
'<div class="nt wa"><b>'+esc(c)+'</b> absent du dictionnaire local. Consultez OBD-Codes ou la documentation constructeur.</div>')+
(rel.length?'<div class="mi" style="margin-top:8px">'+rel.length+" fiche(s) associée(s) :</div>"+
rel.slice(0,5).map(function(f){return'<div class="fc '+f.sev+'" style="margin-top:7px;cursor:default"><div class="ft" style="font-size:13px">'+esc(f.titre)+
'</div><div class="fm"><span class="pl '+KCL[f.kind]+'">'+KIND[f.kind]+'</span><span class="pl">'+f.y0+"–"+f.y1+'</span></div></div>'}).join(""):"")};
$("dtcIn").onkeydown=function(e){if(e.key==="Enter")$("bDtc").click()};
$("bSelAll").onclick=function(){var a=current();if(FSEL.length===a.length)FSEL=[];else FSEL=a.slice(0,1500).map(function(f){return f.id});renderFaults()};
$("bBulkDone").onclick=function(){if(!canW())return;var ids=FSEL.slice(),prev=ids.map(function(i){return[i,NOTES[i]?Object.assign({},NOTES[i]):null]});
ids.forEach(function(i){NOTES[i]=Object.assign({},NOTES[i],{done:true})});saveAux();FSEL=[];renderAll();
toast(ids.length+" fiche(s) traitée(s)","ok",function(){prev.forEach(function(p){if(p[1])NOTES[p[0]]=p[1];else delete NOTES[p[0]]});saveAux();renderAll()})};
$("bBulkCopy").onclick=function(){var a=current().filter(function(f){return FSEL.indexOf(f.id)>=0});
var t=a.slice(0,250).map(function(f){return f.titre+" ["+KIND[f.kind]+" · "+SEV[f.sev].n+" · "+f.y0+"-"+f.y1+"]\n"+f.sym+"\n"+
f.pro.map(function(p,i){return(i+1)+") "+p}).join("\n")+"\nOrganes : "+f.org+"\nDTC : "+f.dtc.join(", ")+"\nSource : "+f.src}).join("\n\n---\n\n");
if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast(a.length+" fiche(s) copiée(s)","ok")},function(){toast("Copie indisponible","wa")});else toast("Copie indisponible","wa")};
$("bPrint").onclick=function(){window.print()};
$("bCopyPlan").onclick=function(){if(!ready()){toast("Sélectionnez une motorisation complète","wa");return}
var e=resolved()[0],s=spec(e),rv=revsFor(e);
var t="PLAN D'ENTRETIEN — "+e.brandName+" "+e.modelName+" ("+e.my0+"–"+e.my1+") "+FUEL[e.fuel]+" "+famL(e)+" "+e.hp+" ch ("+kw(e.hp)+" kW)\nCode moteur "+
e.code+" · "+(s.ev?s.kwh+" kWh / "+s.volt+" V":s.disp+" cm³ / "+s.lay)+" · moteur "+e.y0+"–"+e.y1+"\nUsage : "+nf(USE.km)+" km/an · "+USE.sev+" · "+USE.clim+"\n"+
(rv.length?"\nINTERVALLES RÉVISÉS :\n"+rv.map(function(r){return" • "+r.organ+" : "+(r.oldKm?nf(r.oldKm)+" km":"sans échéance")+" → "+nf(r.newKm)+" km"+
(r.newMo?" / "+moT(r.newMo):"")+" ("+r.src+")"}).join("\n"):"")+
planFor(e).map(function(x){return"\n"+nf(x.km)+" km (≈ "+moT(x.mo)+")\n"+x.ops.map(function(o){return" • "+o.t+(o.r?" [RÉVISÉ]":(o.c?" [CRITIQUE]":""))}).join("\n")}).join("\n");
if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast("Plan copié","ok")},function(){toast("Copie indisponible","wa")});else toast("Copie indisponible","wa")};
$("bRevAll").onclick=function(){var b=$("revAllBox");b.style.display=b.style.display==="none"?"block":"none";
if(b.style.display==="block"){renderRevAll();b.scrollIntoView({behavior:"smooth",block:"start"})}};
var rqt=null;$("revQ").oninput=function(){revQ=$("revQ").value;clearTimeout(rqt);rqt=setTimeout(renderRevAll,160)};
var tqt=null;$("tsbQ").oninput=function(){tsbQ=$("tsbQ").value;clearTimeout(tqt);tqt=setTimeout(renderTsb,160)};
var ct=null;$("catQ").oninput=function(){CUI.q=$("catQ").value;CUI.page=0;clearTimeout(ct);ct=setTimeout(renderCat,160)};
[].forEach.call(document.querySelectorAll("#catT th.so"),function(th){th.onclick=function(){
var k=th.dataset.k;if(CUI.sort===k)CUI.dir*=-1;else{CUI.sort=k;CUI.dir=1}renderCat()}});
$("catP").onclick=function(){CUI.page--;renderCat()};$("catN").onclick=function(){CUI.page++;renderCat()};
$("bCatAll").onclick=function(){if(CUI.sel.length)CUI.sel=[];else CUI.sel=EIX.all.slice(0,200).map(function(e){return e.key});renderCat()};
$("bCatLoad").onclick=function(){var k=CUI.sel[0],e=EIX.all.filter(function(x){return x.key===k})[0];if(e)loadEng(e)};
$("gapFil").onchange=function(){gapFil=$("gapFil").value;renderGaps()};
$("bGapScan").onclick=function(){scanGaps();renderGaps();audit();renderAudit();toast(GAPS.length+" lacune(s) détectée(s)",GAPS.length?"wa":"ok")};
$("bGapFix").onclick=function(){if(!canW()){toast("Réservé à l'administrateur","ba");return}
var list=(gapFil?GAPS.filter(function(x){return x.cat===gapFil}):GAPS).filter(function(x){return x.fix!=="form"});
if(!list.length){toast("Aucune lacune automatiquement résoluble","in");return}
snapshot();var n=0,done=0;list.slice(0,200).forEach(function(g){var r=fixGap(g);if(r){n+=r;done++;GAPLOG.unshift({ts:Date.now(),t:g.t,n:r})}});
while(GAPLOG.length>14)GAPLOG.pop();
UPD.unshift({ts:Date.now(),src:"résolution de lacunes ("+done+")",m:0,f:0});UPDMETA.last=Date.now();
reindex();scanGaps();persist();audit();renderAudit();sync();renderDom();renderAll();
toast(done+" lacune(s) résolue(s) · +"+n+" élément(s)","ok",undo)};
$("bAudit").onclick=function(){scanGaps();audit();renderAudit();renderGaps();K.set(selfCheck());toast("Audit terminé — intégrité "+AUDIT.score+"%","ok")};
$("bRepair").onclick=autoRepair;
$("bLock").onclick=function(){K.lock();toast("Session verrouillée","in")};
$("tiersQ").oninput=function(){safe(renderTiers,"filtre tiers")};
$("bRevAllT").onclick=function(){if(!canW())return;var g=TIERS.filter(function(t){return t.status==="granted"});
if(!g.length){toast("Aucun tiers autorisé","in");return}
if(!confirm("Révoquer tous les accès tiers autorisés ("+g.length+") ?"))return;
var prev=g.map(function(t){return t.status});
g.forEach(function(t){t.status="revoked";t.decidedAt=Date.now();t.history.push({ts:Date.now(),a:"revoked",by:"admin"})});
saveAcc();renderTiers();renderBell();notify("revoke",g.length+" accès tiers révoqués","");
toast(g.length+" accès révoqués","wa",function(){g.forEach(function(t,i){t.status=prev[i]});saveAcc();renderTiers();renderBell()})};
$("bPwSet").onclick=function(){if(!canW())return;var v=($("pwNew").value||"").trim();
if(v.length<5){toast("Mot de passe trop court (min. 5 caractères)","wa");return}
try{localStorage.setItem(LS.pw,v)}catch(e){toast("Stockage indisponible","ba");return}
window.__pwSeen=v;$("pwNew").value="";$("pwCur").value=v;ping();
notify("pw","Mot de passe tiers modifié par l'administrateur","application immédiate");
renderTiers();K.set(selfCheck());toast("Mot de passe tiers appliqué en temps réel","te")};
$("tgAuto").onclick=function(){UPDMETA.auto=!UPDMETA.auto;$("tgAuto").setAttribute("aria-pressed",String(UPDMETA.auto));
mark("meta");persist();renderAdm();toast(UPDMETA.auto?"Mises à jour automatiques activées (30 j base / 15 j entretien)":"Mises à jour automatiques désactivées",UPDMETA.auto?"ok":"wa")};
$("bUpdMan").onclick=function(){safe(function(){runUpdate(false)},"mise à jour manuelle")};
$("fileImp").onchange=function(e){var f=e.target.files[0];if(f)safe(function(){importFile(f)},"import");e.target.value=""};
$("bExp").onclick=exportDB;
$("bStoreOpt").onclick=function(){if(!canW())return;
snapshot();mark("cat");mark("faults");mark("revs");mark("meta");
persist().then(function(ok){if(ok){STORAGE_CAP.size=estimateSize();renderStore();
toast("Stockage optimisé et réécrit ("+bytes(STORAGE_CAP.size)+")","ok")}
else toast("Échec de l'optimisation","ba")})};
$("bStorePersist").onclick=function(){if(!canW())return;
Store.persist().then(function(ok){STORAGE_CAP.persist=!!ok;renderStore();
toast(ok?"Stockage marqué persistant — pas d'éviction automatique":"Persistance refusée par le navigateur",ok?"ok":"wa")})};
$("bWipe").onclick=function(){if(!canW())return;
if(!confirm("Réinitialiser la mégabase livrée ? Imports, résolutions et notes de base seront perdus (annulable)."))return;
snapshot();resetSeed().then(function(){scanGaps();newSearch();audit();renderAudit();renderAll();K.set(selfCheck());
toast("Mégabase réinitialisée","wa",undo)})};
$("bClearN").onclick=function(){if(!canW())return;var s=JSON.stringify(NOTES);NOTES={};saveAux();renderAll();
toast("Notes et statuts effacés","wa",function(){NOTES=JSON.parse(s);saveAux();renderAll()})};
$("ovX").onclick=function(){ovlOn(false)};$("dwX").onclick=closeDw;
$("scrim").onclick=function(){closeDw();closeNf()};
document.addEventListener("keydown",function(e){
if(e.key==="Escape"){if(openC)openC.close();
else if($("drawer").classList.contains("on"))closeDw();
else if($("notifDw").classList.contains("on"))closeNf();
else if($("ovl").classList.contains("on")&&$("ovX").style.display!=="none")ovlOn(false)}
if(e.altKey&&(e.key==="r"||e.key==="R")){e.preventDefault();newSearch()}
if(e.altKey&&(e.key==="u"||e.key==="U")){e.preventDefault();if(canW())runUpdate(false)}
if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();$("q").focus()}});
var af=$("afDom");
if(af&&!af.children.length)DOM.forEach(function(dd){var b=el("button","dc");b.type="button";
b.dataset.on="0";b.dataset.d=dd[0];b.innerHTML='<svg class="i"><use href="#'+dd[2]+'"/></svg>'+esc(dd[1]);
b.onclick=function(){b.dataset.on=b.dataset.on==="1"?"0":"1"};af.appendChild(b)});
$("addEng").onsubmit=function(e){e.preventDefault();if(!canW()){toast("Mode administrateur requis","ba");return}
var f=e.target,my=pYears(f.aeY.value),o=fom(f.aeB.value.trim(),f.aeM.value.trim(),my[0],my[1]);
var r=addEngTo(o.m,o.b,f.aeF.value.trim(),parseInt(f.aeH.value,10)||0,f.aeC.value.trim(),f.aeU.value,my[0],my[1],f.aeT.value.trim(),f.aeD.value.trim());
if(r==="none"){toast("Cette motorisation existe déjà","wa");return}
snapshot();reindex();scanGaps();persist().then(function(){sync();audit();renderAudit();renderDom();renderAll();f.reset();
toast("Motorisation ajoutée à la mégabase","ok",undo)})};
$("addF").onsubmit=function(e){e.preventDefault();if(!canW()){toast("Mode administrateur requis","ba");return}
var brands=csv($("afB").value).map(slug).filter(Boolean);
if(!brands.length){toast("Au moins une marque valide","wa");return}
var dom=[].map.call($("afDom").querySelectorAll('[data-on="1"]'),function(b){return b.dataset.d});
if(!dom.length){toast("Sélectionnez au moins un domaine","wa");return}
snapshot();FAULTS.push({id:"USR-"+Date.now().toString(36),scope:$("afSc").value,brands:brands,target:$("afG").value.trim(),
kind:$("afK").value,sev:$("afS").value,y0:+$("afY0").value||2006,y1:+$("afY1").value||2027,titre:$("afT").value.trim(),
sym:$("afSy").value.trim(),pro:$("afP").value.split("\n").map(function(s){return s.trim()}).filter(Boolean),
org:$("afO").value.trim(),dtc:csv($("afD").value).map(function(s){return s.toUpperCase()}),src:$("afSr").value.trim(),dom:dom});
mark("faults");reindex();scanGaps();persist().then(function(){audit();renderDom();renderAll();e.target.reset();
$("afY0").value=2006;$("afY1").value=2027;
[].forEach.call($("afDom").querySelectorAll("[data-on]"),function(b){b.dataset.on="0"});
toast("Fiche enregistrée","ok",undo)})};
$("addRev").onsubmit=function(e){e.preventDefault();if(!canW()){toast("Mode administrateur requis","ba");return}
var brands=csv($("arB").value).map(slug).filter(Boolean);
if(!brands.length){toast("Au moins une marque valide","wa");return}
snapshot();REVC.push({id:"USR-R-"+Date.now().toString(36),brands:brands,match:$("arM").value.trim(),organ:$("arO").value.trim(),
oldKm:+$("arOK").value||0,newKm:+$("arNK").value||0,oldMo:+$("arOM").value||0,newMo:+$("arNM").value||0,
src:$("arS").value.trim(),note:$("arN").value.trim(),y0:2006,y1:2027});
mark("revs");persist().then(function(){audit();renderAll();e.target.reset();
$("arOK").value=240000;$("arNK").value=160000;$("arOM").value=120;$("arNM").value=96;
toast("Intervalle révisé enregistré","ok",undo)})};
/* ECM live */
var EC=[["eSpeed","speed","eSpeedL",function(v){return v.toFixed(1)+"×"}],["eTraces","traces","eTracesL",function(v){return String(v)}],
["eAmp","amp","eAmpL",function(v){return String(v)}],["eGlow","glow","eGlowL",function(v){return String(v)}],
["eDens","dens","eDensL",function(v){return String(v)}],["eHue","hue","eHueL",function(v){return String(v)}],
["eVol","vol","eVolL",function(v){return Math.round(v*100)+" %"}]];
function ecmApply(){EC.forEach(function(c){var i=$(c[0]);if(!i)return;var v=parseFloat(i.value);
E[c[1]]=c[1]==="vol"?v/100:v;var l=$(c[2]);if(l)l.textContent=c[3](E[c[1]])});
var p=$("ePal");if(p)E.pal=parseInt(p.value,10)||0;
if(window.ECM_SETSOUND)window.ECM_SETSOUND(E.sound)}
EC.forEach(function(c){var i=$(c[0]);if(i)i.oninput=ecmApply});
var ep=$("ePal");if(ep)ep.onchange=ecmApply;
["eGrid","ePart"].forEach(function(id){var b=$(id);if(b)b.onclick=function(){
var k=id==="eGrid"?"grid":"part";E[k]=!E[k];b.setAttribute("aria-pressed",String(E[k]))}});
$("ecmReset").onclick=function(){var d={eSpeed:1,eTraces:5,eAmp:60,eGlow:14,eDens:70,eHue:8,eVol:28};
Object.keys(d).forEach(function(k){var i=$(k);if(i)i.value=d[k]});var p=$("ePal");if(p)p.value="0";
E.grid=true;E.part=true;$("eGrid").setAttribute("aria-pressed","true");$("ePart").setAttribute("aria-pressed","true");
ecmApply();toast("Fond ECM réinitialisé","ok")};
$("ecmRand").onclick=function(){function R(a,b,s){return Math.round((a+Math.random()*(b-a))/s)*s}
var d={eSpeed:R(.4,2.6,.1),eTraces:R(2,9,1),eAmp:R(25,130,5),eGlow:R(4,32,1),eDens:R(20,200,10),eHue:R(2,36,1),eVol:R(10,60,2)};
Object.keys(d).forEach(function(k){var i=$(k);if(i)i.value=d[k]});
var p=$("ePal");if(p)p.value=String(Math.floor(Math.random()*4));ecmApply();toast("Fond ECM randomisé","te")};
ecmApply();
window.addEventListener("online",function(){toast("Connexion rétablie","ok")});
window.addEventListener("offline",function(){toast("Mode hors ligne — mégabase locale active","wa")});
try{if(BC)BC.onmessage=function(){loadAcc();loadNf();live();if(canW())safe(renderAll,"sync")}}catch(e){}
window.addEventListener("storage",function(e){if([LS.acc,LS.nf,LS.pw].indexOf(e.key)>=0){
loadAcc();loadNf();live();if(canW())safe(renderAll,"sync-storage")}});
setInterval(function(){safe(live,"temps réel")},1600)}

/* ── boot ── */
function boot(){
safe(function(){loadAux();loadAcc();loadNf()},"init-stockage");
Store.open().then(function(){
  return loadDB().then(function(loaded){
    if(!loaded||!CAT.length||!EIX.all.length){return resetSeed()}
    if(!FAULTS.length)FAULTS=FAULTS0.map(function(f){return Object.assign({},f)});
    return true;
  });
}).catch(function(e){K.err("boot : "+((e&&e.message)||e));return resetSeed()})
.then(function(){
  window.__pwSeen=tierPw();
  safe(reindex,"index");safe(bind,"liaison");safe(sync,"cascade");safe(scanGaps,"lacunes");
  safe(function(){audit();renderDom();renderAll();renderBell();renderLaunch()},"premier-rendu");
  K.ready=true;
  safe(function(){K.set(selfCheck())},"auto-vérification");
  refreshCap();
  if(K.clearAdmin)K.clearAdmin();
  var ses=null;try{ses=JSON.parse(localStorage.getItem("kf.ses")||"null")}catch(e){}
  if(K.role){ROLE=K.role;TIER=K.tier;safe(afterEnter,"session active")}
  else if(ses&&ses.r==="tier"){var t=tierByName(ses.n||"");
    if(t&&t.status==="granted"){K.unlock("tier",t.name)}else{try{localStorage.removeItem("kf.ses")}catch(e){}safe(renderLaunch,"accueil")}}
  else safe(renderLaunch,"accueil");
  setTimeout(function(){if(K.clearAdmin)K.clearAdmin();if(!ROLE)maybeAutoUpdate()},900);
  if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
