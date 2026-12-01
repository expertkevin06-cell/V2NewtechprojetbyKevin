/* ═══ KEV FUSION 2026 — MÉGABASE 2006→2027 ═══ */
window.KFD=(function(){
"use strict";
var FUEL={E:"Essence",D:"Diesel",H:"Hybride",P:"PHEV",EV:"Électrique",G:"GPL"};
var SEV={critique:{n:"Critique",r:0},eleve:{n:"Élevé",r:1},moyen:{n:"Moyen",r:2},info:{n:"Info",r:3}};
var KIND={rappel:"Rappel",campagne:"Campagne",tsb:"TSB",panne:"Panne"};
var DOM=[["moteur","Moteur / mécanique","i-piston","am"],["distribution","Distribution","i-chain","rd"],
["injection","Injection / pompe HP","i-inj","am"],["allumage","Allumage / préchauffage","i-spark","am"],
["suralim","Turbo / suralimentation","i-turbo","bl"],["depol","Dépollution EGR/FAP/SCR","i-filter","gr"],
["transmission","Boîte / transmission","i-gear","vi"],["acoups","À-coups / vibrations","i-wave","mg"],
["freinage","Freinage","i-brake","rd"],["abs","ABS / ESP","i-abs","rd"],["airbag","Airbag / prétensionneurs","i-airbag","rd"],
["ceinture","Ceintures / ancrages","i-belt","am"],["siege","Sièges / occupancy","i-seat","vi"],
["train","Trains roulants","i-wheel","bl"],["geometrie","Géométrie / direction","i-align","bl"],
["portes","Ouvrants / serrures","i-door","te"],["cle","Clé / antidémarrage","i-key","te"],
["elec12","Batterie 12 V","i-batt","am"],["elec48","Réseau 48 V","i-batt","gr"],["hv","Batterie haute tension","i-hv","cy"],
["charge","Charge AC / DC","i-plug","cy"],["autonomie","Autonomie / consommation","i-gauge","gr"],
["thermique","Refroidissement / clim","i-temp","bl"],["adas","ADAS / radar","i-radar","vi"],
["camera","Caméras / vision","i-cam","vi"],["telematique","Télématique / OTA","i-wifi","mg"],
["tablette","Écran / combiné","i-screen","mg"],["eclairage","Éclairage","i-light","am"],
["carrosserie","Carrosserie / étanchéité","i-body","te"]];
var ENG=[["^EB2LTEDH",1199,3,"3 en ligne Miller","Turbo VGT + MHEV 48 V","Chaîne"],["^EB2LTED",1199,3,"3 en ligne","Turbo injection directe","Chaîne"],
["^EB2",1199,3,"3 en ligne","Turbo injection directe","Courroie humide"],["^EP6",1598,4,"4 en ligne","Turbo injection directe","Chaîne"],
["^DV5",1499,4,"4 en ligne","Diesel BlueHDi + SCR","Courroie + chaîne AAC"],["^DV6",1560,4,"4 en ligne","Diesel HDi/BlueHDi","Courroie"],
["^DV4",1397,4,"4 en ligne","Diesel HDi","Courroie"],["^DW10",1997,4,"4 en ligne","Diesel BlueHDi + SCR","Courroie"],
["^DW12",2179,4,"4 en ligne","Diesel HDi + SCR","Courroie"],["^DT17",2720,6,"V6","Diesel HDi biturbo","Courroie"],
["^TU5",1587,4,"4 en ligne","Atmosphérique MPI","Courroie"],["^TU3",1360,4,"4 en ligne","Atmosphérique MPI","Courroie"],
["^TU1",1124,4,"4 en ligne","Atmosphérique MPI","Courroie"],["^EW",1997,4,"4 en ligne","Atmosphérique essence","Courroie"],
["^ES9",2946,6,"V6","Atmosphérique essence","Courroie"],["^1KR",998,3,"3 en ligne","Atmosphérique MPI","Chaîne"],
["^K12",1242,4,"4 en ligne","Atmosphérique","Courroie"],["^K10",998,3,"3 en ligne","Turbo Boosterjet","Chaîne"],
["^M13",1328,4,"4 en ligne","Atmosphérique","Chaîne"],["^M12",1197,4,"4 en ligne","Atmosphérique","Chaîne"],
["^H4B",898,3,"3 en ligne","Turbo MPI TCe","Chaîne"],["^H4D",999,3,"3 en ligne","TCe / SCe","Chaîne"],
["^H5F",1197,4,"4 en ligne","Turbo DI TCe","Chaîne"],["^H5H",1332,4,"4 en ligne","Turbo DI + GPF","Chaîne"],
["^H4M",1598,4,"4 en ligne Atkinson","Hybride E-Tech","Chaîne"],["^HR0",898,3,"3 en ligne","Turbo IG-T","Chaîne"],
["^HR1",1199,3,"3 en ligne","Turbo DI","Chaîne"],["^HR16",1598,4,"4 en ligne","Atkinson e-POWER","Chaîne"],
["^MR16",1618,4,"4 en ligne","Turbo DIG-T","Chaîne"],["^KR15",1497,3,"3 en ligne VC-Turbo","Compression variable","Chaîne"],
["^K9K",1461,4,"4 en ligne","Diesel dCi","Courroie"],["^K4M",1598,4,"4 en ligne","Atmosphérique essence","Courroie"],
["^F4R",1998,4,"4 en ligne","Atmo / turbo essence","Courroie"],["^F9Q",1870,4,"4 en ligne","Diesel dCi","Courroie"],
["^D4F",1149,4,"4 en ligne","Atmosphérique essence","Courroie"],["^M9R",1995,4,"4 en ligne","Diesel dCi","Chaîne"],
["^M9T",2299,4,"4 en ligne","Diesel dCi + SCR","Chaîne"],["^R9M",1598,4,"4 en ligne","Diesel dCi biturbo","Chaîne"],
["^M5P",1798,4,"4 en ligne","Turbo injection directe","Chaîne"],["^M5M",1618,4,"4 en ligne","Turbo injection directe","Chaîne"],
["^CHY",999,3,"3 en ligne","Atmosphérique MPI","Chaîne"],["^(CHZ|DKL)",999,3,"3 en ligne","Turbo TSI DI","Chaîne"],
["^(CZC|DPC|DPB|DUV)",1498,4,"4 en ligne","Turbo TSI ACT EA211 evo","Chaîne"],
["^(CZP|DNN|DKT|DNF|CJX|CYR|CVK|DKN|CDN|CAWB|CCZ|BWA|EA888)",1984,4,"4 en ligne","Turbo TSI/TFSI EA888","Chaîne"],
["^(BKD|BMS|BMM|CFH|CFFB|CDBA|CRL|DSU|DTU|DFG|DEU|DETA|DDVE|DDXC|DTSA|CXH|DMZ|DDYA|CYY|CBAB|CLJA)",1968,4,"4 en ligne","Diesel TDI PD/CR + SCR","Courroie"],
["^(DNW|DNE)",2480,5,"5 en ligne","Turbo TFSI","Chaîne"],["^DGE",1395,4,"4 en ligne","TSI + électrique PHEV","Chaîne"],
["^DKUA",2995,6,"V6","Turbo TFSI / hybride","Chaîne"],["^B38",1499,3,"3 en ligne","Turbo Valvetronic","Chaîne"],
["^B37",1496,3,"3 en ligne","Diesel common rail","Chaîne"],["^B48",1998,4,"4 en ligne","Turbo Valvetronic","Chaîne"],
["^B47",1995,4,"4 en ligne","Diesel common rail","Chaîne côté boîte"],["^N47",1995,4,"4 en ligne","Diesel common rail","Chaîne côté boîte"],
["^N45",1596,4,"4 en ligne","Atmosphérique essence","Chaîne"],["^N46",1995,4,"4 en ligne","Atmosphérique Valvetronic","Chaîne"],
["^B57",2993,6,"6 en ligne","Diesel biturbo","Chaîne"],["^B58",2998,6,"6 en ligne","Turbo TwinPower","Chaîne"],
["^S58",2993,6,"6 en ligne","Biturbo M","Chaîne"],["^S63",4395,8,"V8","Biturbo M","Chaîne"],
["^N63",4395,8,"V8","Biturbo","Chaîne"],["^N12",1598,4,"4 en ligne","Atmosphérique essence","Chaîne"],
["^N14",1598,4,"4 en ligne","Turbo injection directe","Chaîne"],["^N16",1598,4,"4 en ligne","Atmo / turbo","Chaîne"],
["^N18",1598,4,"4 en ligne","Turbo injection directe","Chaîne"],["^M282",1332,4,"4 en ligne","Turbo injection directe","Chaîne"],
["^M260",1991,4,"4 en ligne","Turbo DI","Chaîne"],["^M254",1999,4,"4 en ligne","Turbo + ISG 48 V","Chaîne"],
["^M256",2999,6,"6 en ligne","Turbo + EQ Boost","Chaîne"],["^M266",1699,4,"4 en ligne","Atmosphérique essence","Chaîne"],
["^M270",1595,4,"4 en ligne","Turbo DI","Chaîne"],["^M271",1796,4,"4 en ligne","Turbo / compresseur","Chaîne"],
["^M139",1991,4,"4 en ligne","Turbo AMG","Chaîne"],["^M177",3982,8,"V8","Biturbo AMG","Chaîne"],
["^M176",3982,8,"V8","Biturbo","Chaîne"],["^OM608",1461,4,"4 en ligne","Diesel dCi","Courroie"],
["^OM622",1598,4,"4 en ligne","Diesel CDI","Courroie"],["^OM651",2143,4,"4 en ligne","Diesel common rail","Chaîne"],
["^OM654",1950,4,"4 en ligne","Diesel + SCR","Chaîne"],["^OM656",2925,6,"6 en ligne","Diesel + SCR","Chaîne"],
["^OM639",1493,3,"3 en ligne","Diesel CDI","Chaîne"],["^M132",999,3,"3 en ligne","Turbo essence","Chaîne"],
["^OM660",799,3,"3 en ligne","Diesel cdi","Chaîne"],["^M15A",1490,3,"3 en ligne Dynamic Force","Atkinson hybride","Chaîne"],
["^M20A",1987,4,"4 en ligne Dynamic Force","Atkinson hybride","Chaîne"],["^A25A",2487,4,"4 en ligne","Hybride / PHEV","Chaîne"],
["^2AR",2494,4,"4 en ligne Atkinson","Hybride","Chaîne"],["^2ZR",1798,4,"4 en ligne Atkinson","Hybride HSD / Valvematic","Chaîne"],
["^1NZ",1497,4,"4 en ligne","Hybride HSD","Chaîne"],["^1NR",1329,4,"4 en ligne","Dual VVT-i","Chaîne"],
["^2NR",1496,4,"4 en ligne","Dual VVT-i","Chaîne"],["^8NR",1197,4,"4 en ligne","Turbo D-4T","Chaîne"],
["^1AD",2231,4,"4 en ligne","Diesel D-4D","Chaîne"],["^2AD",2231,4,"4 en ligne","Diesel D-4D","Chaîne"],
["^1GD",2755,4,"4 en ligne","Diesel D-4D","Chaîne"],["^2GD",2393,4,"4 en ligne","Diesel D-4D","Chaîne"],
["^1KD",2982,4,"4 en ligne","Diesel D-4D","Courroie"],["^2KD",2494,4,"4 en ligne","Diesel D-4D","Courroie"],
["^1ND",1398,4,"4 en ligne","Diesel D-4D","Courroie"],["^1WW",1598,4,"4 en ligne","Diesel D-4D","Chaîne"],
["^G16E",1618,3,"3 en ligne","Turbo GR","Chaîne"],["^T24A",2393,4,"4 en ligne","Turbo hybride MAX","Chaîne"],
["^3MZ",3311,6,"V6","Hybride","Courroie"],["^G3L",998,3,"3 en ligne","MPi / T-GDi","Chaîne"],
["^G4L",1197,4,"4 en ligne","MPi / T-GDi","Chaîne"],["^G4FA",1396,4,"4 en ligne","Atmosphérique Gamma","Chaîne"],
["^G4FD",1591,4,"4 en ligne","GDi atmosphérique","Chaîne"],["^G4FJ",1591,4,"4 en ligne","Turbo T-GDi","Chaîne"],
["^G4FT",1598,4,"4 en ligne Smartstream","Turbo T-GDi CVVD","Chaîne"],["^G4LE",1580,4,"4 en ligne Atkinson","GDi hybride / PHEV","Chaîne"],
["^G4KH",1998,4,"4 en ligne","Turbo T-GDi Performance","Chaîne"],["^G4KL",1998,4,"4 en ligne","Turbo T-GDi","Chaîne"],
["^G4KN",2497,4,"4 en ligne","Turbo T-GDi","Chaîne"],["^G4NC",1999,4,"4 en ligne","GDi atmosphérique","Chaîne"],
["^G4LA",1248,4,"4 en ligne","Atmosphérique Kappa","Chaîne"],["^G4LC",1368,4,"4 en ligne","Atmosphérique","Chaîne"],
["^G6DP",3342,6,"V6","Biturbo T-GDi","Chaîne"],["^D4FC",1396,4,"4 en ligne","Diesel CRDi","Chaîne"],
["^D4FB",1582,4,"4 en ligne","Diesel CRDi VGT","Chaîne"],["^D4FD",1685,4,"4 en ligne","Diesel CRDi","Chaîne"],
["^D4FE",1598,4,"4 en ligne","Diesel CRDi + SCR","Chaîne"],["^D4HB",2199,4,"4 en ligne","Diesel CRDi","Chaîne"],
["^D4HC",2199,4,"4 en ligne","Diesel CRDi","Chaîne"],["^D4EA",1991,4,"4 en ligne","Diesel CRDi","Courroie"],
["^B3CA",999,3,"3 en ligne","Turbo EcoBoost","Courroie humide"],["^B7JA",999,3,"3 en ligne","EcoBoost + MHEV 48 V","Courroie humide"],
["^B3CB",1499,3,"3 en ligne Dragon","Turbo EcoBoost","Courroie humide"],["^B7DA",1499,4,"4 en ligne","Diesel EcoBlue","Courroie humide"],
["^(YLC|BKF)",1995,4,"4 en ligne","Diesel EcoBlue + SCR","Courroie humide"],["^XVJ",1499,4,"4 en ligne","Diesel TDCi","Courroie humide"],
["^T1DA",1560,4,"4 en ligne","Diesel TDCi","Courroie"],["^UFDA",1997,4,"4 en ligne","Diesel TDCi","Courroie"],
["^DRFF",2198,4,"4 en ligne","Diesel TDCi","Courroie"],["^P4AT",2198,4,"4 en ligne","Diesel TDCi","Courroie"],
["^SA2R",3198,5,"5 en ligne","Diesel TDCi","Courroie"],["^YVC",2261,4,"4 en ligne","EcoBoost performance","Chaîne"],
["^BGCA",2488,4,"4 en ligne Atkinson","Hybride / PHEV","Chaîne"],["^SFJ",998,3,"3 en ligne","Atmosphérique Sigma","Courroie"],
["^Coyote",4951,8,"V8","Atmosphérique Ti-VCT","Chaîne"],["^LEB",1498,4,"4 en ligne Atkinson","Hybride e:HEV","Chaîne"],
["^LFA",1993,4,"4 en ligne Atkinson","Hybride e:HEV DI","Chaîne"],["^L13",1339,4,"4 en ligne","i-VTEC","Chaîne"],
["^L12",1198,4,"4 en ligne","i-VTEC","Chaîne"],["^L15",1498,4,"4 en ligne","Turbo VTEC / i-VTEC","Chaîne"],
["^P10",988,3,"3 en ligne","Turbo VTEC","Chaîne"],["^K20",1996,4,"4 en ligne","Turbo VTEC / i-VTEC","Chaîne"],
["^R18",1799,4,"4 en ligne","i-VTEC","Chaîne"],["^R20",1997,4,"4 en ligne","i-VTEC","Chaîne"],
["^R16",1597,4,"4 en ligne","i-VTEC","Chaîne"],["^N22",2204,4,"4 en ligne","Diesel i-DTEC","Chaîne"],
["^N16D",1597,4,"4 en ligne","Diesel i-DTEC","Chaîne"],["^LDA",1339,4,"4 en ligne","IMA Hybrid","Chaîne"],
["^P5-VPS",1496,4,"4 en ligne Skyactiv-G","Atmosphérique","Chaîne"],["^PE-VPS",1998,4,"4 en ligne Skyactiv-G","Atmosphérique","Chaîne"],
["^PY-VPS",2488,4,"4 en ligne Skyactiv-G","Atmo / PHEV","Chaîne"],["^S5-DPTS",1499,4,"4 en ligne Skyactiv-D","Diesel","Chaîne"],
["^S8-DPTS",1759,4,"4 en ligne Skyactiv-D","Diesel","Chaîne"],["^SH-VPTS",2191,4,"4 en ligne Skyactiv-D","Diesel biturbo","Chaîne"],
["^SPCCI",1998,4,"4 en ligne Skyactiv-X","Allumage par compression","Chaîne"],["^T3-VPT",3283,6,"6 en ligne","Diesel MHEV 48 V","Chaîne"],
["^ZJ",1349,4,"4 en ligne","Atmosphérique","Courroie"],["^Z6",1598,4,"4 en ligne","Atmosphérique","Courroie"],
["^LF",1999,4,"4 en ligne","Atmosphérique","Chaîne"],["^BP",1839,4,"4 en ligne","Atmosphérique","Courroie"],
["^K14",1373,4,"4 en ligne","Turbo Boosterjet","Chaîne"],["^K15",1462,4,"4 en ligne","Atmo / Strong Hybrid","Chaîne"],
["^Z12E",1197,3,"3 en ligne","Mild Hybrid 12 V","Chaîne"],["^M16A",1586,4,"4 en ligne","Atmosphérique VVT","Chaîne"],
["^D16",1586,4,"4 en ligne","Diesel DDiS","Courroie"],["^FB",1995,4,"Boxer 4 à plat","Atmo / e-Boxer","Chaîne"],
["^EL15",1498,4,"Boxer 4 à plat","Atmosphérique","Courroie"],["^EJ20",1994,4,"Boxer 4 à plat","Turbo / atmo","Courroie"],
["^EJ25",2457,4,"Boxer 4 à plat","Turbo / atmo","Courroie"],["^EE20",1998,4,"Boxer 4 à plat","Diesel","Chaîne"],
["^FA20",1998,4,"Boxer 4 à plat","Atmosphérique DI","Chaîne"],["^FA24",2387,4,"Boxer 4 à plat","Atmosphérique DI","Chaîne"],
["^4B12",2360,4,"4 en ligne Atkinson","PHEV Twin Motor","Chaîne"],["^4B40",1499,4,"4 en ligne MIVEC","Turbo","Chaîne"],
["^4N13",1798,4,"4 en ligne DI-D","Diesel","Chaîne"],["^4N14",2268,4,"4 en ligne DI-D","Diesel","Chaîne"],
["^4N15",2442,4,"4 en ligne DI-D","Diesel","Chaîne"],["^4D56",2477,4,"4 en ligne DI-D","Diesel","Courroie"],
["^4M41",3200,4,"4 en ligne DI-D","Diesel","Chaîne"],["^(4A9|3A9)",1193,3,"3 en ligne MIVEC","Atmosphérique","Chaîne"],
["^4B11",1998,4,"4 en ligne MIVEC","Atmosphérique","Chaîne"],["^B4204",1969,4,"4 en ligne","Drive-E turbo","Courroie"],
["^B4164",1596,4,"4 en ligne","Turbo essence","Courroie"],["^B3154",1477,3,"3 en ligne","Drive-E turbo","Courroie"],
["^D4204",1969,4,"4 en ligne","Drive-E diesel","Courroie"],["^D4164",1560,4,"4 en ligne","Diesel D2","Courroie"],
["^D5244",2401,5,"5 en ligne","Diesel D5","Courroie"],["^B6324",3192,6,"6 en ligne","Atmosphérique essence","Courroie"],
["^224DT",2179,4,"4 en ligne","Diesel TD4/SD4","Courroie"],["^276DT",2720,6,"V6","Diesel TDV6","Courroie"],
["^306DT",2993,6,"V6","Diesel TDV6/SDV6","Courroie"],["^368DT",3628,8,"V8","Diesel TDV8","Courroie"],
["^448DT",4367,8,"V8","Diesel TDV8","Courroie"],["^PT204",1997,4,"4 en ligne Ingenium","Turbo essence","Chaîne"],
["^PT15",1498,3,"3 en ligne Ingenium","Turbo essence","Chaîne"],["^204DT",1999,4,"4 en ligne Ingenium","Diesel turbo","Chaîne"],
["^AJ200D",2996,6,"6 en ligne","Diesel MHEV 48 V","Chaîne"],["^AJ300",2996,6,"6 en ligne","Essence MHEV","Chaîne"],
["^AJ126",2995,6,"V6","Compresseur","Chaîne"],["^AJ133",5000,8,"V8","Compresseur / atmo","Chaîne"],
["^ZSD4",2402,4,"4 en ligne","Diesel TDCi","Courroie"],["^9A2B",1988,4,"Flat-4","Turbo","Chaîne"],
["^9A2",2981,6,"Flat-6","Biturbo","Chaîne"],["^9A1",3995,6,"Flat-6","Atmosphérique","Chaîne"],
["^CWV",2995,6,"V6","Turbo / E-Hybrid","Chaîne"],["^CSZ",2894,6,"V6","Biturbo","Chaîne"],
["^EA825",3996,8,"V8","Biturbo","Chaîne"],["^GME",1995,4,"4 en ligne MultiAir","Turbo essence","Chaîne"],
["^690T",2891,6,"V6 90°","Biturbo","Chaîne"],["^940B",1742,4,"4 en ligne","Turbo MultiAir","Chaîne"],
["^552",1598,4,"4 en ligne","Diesel MultiJet II","Courroie"],["^939A",1910,4,"4 en ligne","Diesel JTDm","Courroie"],
["^939B",1956,4,"4 en ligne","Diesel JTDm","Courroie"],["^F1AGL",2179,4,"4 en ligne","Diesel MultiJet III","Courroie"],
["^GSE",999,3,"3 en ligne FireFly","Turbo / MHEV 12 V","Chaîne"],["^312A1",1368,4,"4 en ligne T-Jet","Turbo MultiAir","Courroie"],
["^312A2",875,2,"2 en ligne TwinAir","Turbo MultiAir","Chaîne"],["^(169A4|843A1)",1242,4,"4 en ligne Fire","Atmosphérique MPI","Courroie"],
["^VM",2987,6,"V6","Diesel common rail","Chaîne"],["^EC1",1995,4,"4 en ligne","Turbo / PHEV","Chaîne"],
["^ED6",2360,4,"4 en ligne","Atmosphérique Tigershark","Chaîne"],["^SQR",1598,4,"4 en ligne","Turbo TGDi","Chaîne"],
["^JLH",1477,3,"3 en ligne","Turbo / PHEV","Chaîne"],["^JLE",1799,4,"4 en ligne","Turbo essence","Chaîne"],
["^15E4E",1490,4,"4 en ligne","Turbo T-GDi","Chaîne"],["^10E4E",999,3,"3 en ligne","Turbo T-GDi","Chaîne"],
["^15S4C",1498,4,"4 en ligne","Atmosphérique VTi","Chaîne"],["^BYD-DMI",1498,4,"4 en ligne","DM-i série/parallèle","Chaîne"],
["^MG3-HEV",1498,4,"4 en ligne Atkinson","Hybrid+ 3 rapports","Chaîne"],["^GW4B15",1499,4,"4 en ligne","Turbo / hybride","Chaîne"],
["^GW4C20",1998,4,"4 en ligne","Turbo","Chaîne"],["^GW4D20",1996,4,"4 en ligne","Diesel","Chaîne"],
["^Z20",1956,4,"4 en ligne","Diesel CDTI/VCDi","Chaîne"],["^Z17",1686,4,"4 en ligne","Diesel CDTI","Courroie"],
["^B16",1598,4,"4 en ligne","Diesel CDTI","Chaîne"],["^B13",1248,4,"4 en ligne","Diesel CDTI","Courroie"],
["^A14",1364,4,"4 en ligne","Turbo essence","Courroie"],["^A12",1229,4,"4 en ligne","Atmosphérique","Courroie"],
["^A10",999,3,"3 en ligne","Atmosphérique","Courroie"],["^A16",1598,4,"4 en ligne","Atmosphérique","Courroie"],
["^B15",1490,4,"4 en ligne","Turbo DI","Chaîne"],["^B20",1998,4,"4 en ligne","Turbo DI","Chaîne"],
["^LUU",1398,4,"4 en ligne","EREV Voltec","Chaîne"],["^F16D",1598,4,"4 en ligne","Atmosphérique","Courroie"],
["^F18D",1796,4,"4 en ligne","Atmosphérique","Courroie"],["^LE2",1399,4,"4 en ligne","Turbo essence","Chaîne"],
["^LE5",2384,4,"4 en ligne","Atmosphérique","Chaîne"],["^F8CV",796,3,"3 en ligne","Atmosphérique","Courroie"],
["^B10D",995,4,"4 en ligne","Atmosphérique","Chaîne"],["^B12D",1206,4,"4 en ligne","Atmosphérique","Chaîne"],
["^LSY",1998,4,"4 en ligne","Turbo DI","Chaîne"],["^LGX",3649,6,"V6","Atmosphérique","Chaîne"],
["^L87",6162,8,"V8","Atmosphérique","Chaîne"],["^LM2",2993,6,"6 en ligne","Diesel Duramax","Chaîne"],
["^LZ0",2993,6,"6 en ligne","Diesel Duramax","Chaîne"],["^EcoBoost35",3496,6,"V6","Biturbo EcoBoost","Chaîne"],
["^EcoBoost",1999,4,"4 en ligne","Turbo EcoBoost","Chaîne"],["^DT",2993,6,"6 en ligne","Biturbo Hurricane","Chaîne"],
["^EXJ",2987,6,"V6","Diesel EcoDiesel","Chaîne"],["^HEMI",5654,8,"V8","Atmosphérique HEMI","Chaîne"],
["^ERC",3604,6,"V6","Atmosphérique / PHEV","Chaîne"],["^EER",2736,6,"V6","Atmosphérique","Courroie"],
["^F1A",2287,4,"4 en ligne","Diesel Daily","Courroie"],["^F1C",2998,4,"4 en ligne","Diesel Daily","Courroie"],
["^4JK1",2499,4,"4 en ligne","Diesel Ddi","Chaîne"],["^4JJ1",2999,4,"4 en ligne","Diesel Ddi","Chaîne"],
["^RZ4E",1898,4,"4 en ligne","Diesel Ddi","Chaîne"],["^21213",1580,4,"4 en ligne","Atmosphérique essence","Courroie"],
["^21214",1690,4,"4 en ligne","Atmosphérique essence","Courroie"],["^21129",1598,4,"4 en ligne","Atmosphérique essence","Courroie"],
["^21179",1774,4,"4 en ligne","Atmosphérique essence","Courroie"],["^11186",1598,4,"4 en ligne","Atmosphérique essence","Courroie"],
["^K3VE",1298,4,"4 en ligne","Atmosphérique","Courroie"],["^3SZ",1495,4,"4 en ligne","Atmosphérique","Chaîne"],
["^2GR",3456,6,"V6","Atmo / compresseur","Chaîne"],["^AM11",5935,12,"V12","Atmosphérique","Chaîne"],
["^AE31",5204,12,"V12","Biturbo","Chaîne"],["^M838",3799,8,"V8","Biturbo","Chaîne"],
["^M840",3994,8,"V8","Biturbo","Chaîne"],["^M630",2993,6,"V6","Biturbo + hybride","Chaîne"],
["^N73",6749,12,"V12","Atmosphérique","Chaîne"],["^N74",6592,12,"V12","Biturbo","Chaîne"],
["^W12",5950,12,"W12","Biturbo","Chaîne"],["^F136",4499,8,"V8","Atmosphérique","Chaîne"],
["^F154",3902,8,"V8","Biturbo","Chaîne"],["^F163",2992,6,"V6","Biturbo + hybride","Chaîne"],
["^F140",6496,12,"V12","Atmosphérique","Chaîne"],["^L500",4961,10,"V10","Atmosphérique","Chaîne"],
["^L520",5204,10,"V10","Atmosphérique","Chaîne"],["^L539",6498,12,"V12","Atmosphérique / hybride","Chaîne"],
["^CEH",3996,8,"V8","Biturbo","Chaîne"],["^M156",2979,6,"V6 Nettuno","Biturbo préchambre","Chaîne"],
["^F160",2979,6,"V6","Biturbo","Chaîne"],["^RE-ROT",1498,4,"4 en ligne","Générateur range extender","Chaîne"],
["^D16DT",1598,4,"4 en ligne","Diesel e-XDi","Chaîne"],["^D20DT",1998,4,"4 en ligne","Diesel e-XDi","Chaîne"],
["^D27DT",2696,5,"5 en ligne","Diesel XDi","Chaîne"],["^G16",1591,4,"4 en ligne","Atmosphérique e-XGi","Chaîne"],
["^G15T",1497,4,"4 en ligne","Turbo essence","Chaîne"],["^VR38",3799,6,"V6","Biturbo","Chaîne"],
["^VQ35",3498,6,"V6","Atmosphérique","Chaîne"],["^YD25",2488,4,"4 en ligne","Diesel dCi","Chaîne"],
["^YS23",2298,4,"4 en ligne","Diesel dCi","Chaîne"],["^CR14",1386,4,"4 en ligne","Atmosphérique","Chaîne"]];
var EVA=[["^(APP|MEB)","Synchrone aimants permanents",400,"MEB"],["^PPE","Synchrone aimants permanents",800,"PPE"],
["^EM(17|21|23)","Synchrone aimants permanents",800,"E-GMP 800 V"],["^EM16","Synchrone aimants permanents",400,"E-GMP 400 V"],
["^(5AM|6AK|EV-R|EV-TWI)","Synchrone rotor bobiné",400,"AmpR"],["^GEN5","Synchrone rotor bobiné",400,"BMW Gen5"],
["^NK","Synchrone rotor bobiné Gen6",800,"Neue Klasse"],["^IB1","Synchrone hybride eDrive",400,"BMW i"],
["^J1","Synchrone aimants permanents",800,"J1"],["^(3D|TS|TX|CT)","Synchrone + asynchrone",400,"Tesla"],
["^(EVA|MMA|EAS)","Synchrone aimants permanents",800,"Mercedes EVA/MMA"],["^BYD","Synchrone · Blade LFP",400,"e-Platform 3.0"],
["^1YM","Synchrone aimants permanents",400,"e-TNGA"],["^EM57","Synchrone aimants permanents",400,"Nissan EV"],
["^(ZKX|EM0|STLA)","Synchrone aimants permanents",400,"Stellantis"],["^SEA","Synchrone aimants permanents",400,"SEA"],
["^EV-ULT","Synchrone aimants permanents",400,"Ultium"],["^EV-","Synchrone aimants permanents",400,"Plateforme EV"]];
var TQ={"eb2|110":205,"eb2|130":230,"eb2ltedh|136":230,"dv5|130":300,"dv6|110":270,"dw10|180":400,"ep6|225":300,
"h5h|140":240,"h5h|160":270,"k9k|115":260,"m9t|180":400,"dkl|110":200,"dpc|150":250,"czp|190":320,"dsu|150":360,
"b48|184":300,"b48|258":400,"b58|340":500,"b47|190":400,"n47|184":380,"b57|286":650,"m282|163":250,"m254|204":320,
"om654|190":400,"om651|170":400,"g4ft|180":265,"d4fe|136":320,"b7ja|155":240,"bkf|170":405,"lfa|184":335,"gme|280":400,
"pt204|250":365,"204dt|204":430,"sqr|185":310,"k4m|105":148,"f4r|140":195,"tu5|110":150,"m271|184":270,"m9r|150":340};
var P={a:"1.2 PureTech:75,82,100,110,130:EB2",b:"1.2 Hybrid:100,136:EB2LTEDH:H",c:"1.5 BlueHDi:100,110,130:DV5:D",
d:"1.6 PureTech:180,225:EP6",e:"1.6 PHEV:180,225:EP6:P",f:"2.0 BlueHDi:150,160,180:DW10:D",
g:"1.6 HDi:75,90,110,112:DV6:D",h:"Électrique:136@50,156@51:ZKX:EV",i:"Électrique:156@54:EM0:EV",
j:"Électrique:210@73,230@97:STLA:EV",k:"1.0 TSI:95,110,115:DKL",l:"1.4 TSI:125,150:CZC",
m:"1.5 TSI:130,150:DPC",n:"1.5 eTSI:130,150:DPC:H",o:"2.0 TDI:115,150,200:DSU:D",
p:"2.0 TSI:190,245,265,310:CZP",q:"1.4 eHybrid:204,245:DGE:P",r:"1.5 eHybrid:204,272:DUV:P",
t:"1.0 TCe:90,100:H4D",u:"1.3 TCe:130,140,155:H5H",v:"1.5 dCi:85,90,110,115:K9K:D",w:"1.6 E-Tech:140,145:H4M:H",
x:"1.6 T-GDi:150,180:G4FT",y:"1.6 Hybrid:215,230:G4FT:H",z:"1.6 PHEV:253,265:G4FT:P",A:"1.6 CRDi:115,136:D4FE:D",
B:"1.8 Hybrid:122,140:2ZR:H",C:"2.0 Hybrid:184,196:M20A:H",D:"2.5 Hybrid:218,222,244:A25A:H",
F:"2.0 Turbo:184,245,258:B48",G:"2.0 Diesel:150,190:B47:D",I:"1.3 Turbo:136,163:M282",
K:"2.0 Diesel:150,190,200:OM654:D",L:"1.0 EcoBoost:100,125,140:B3CA",M:"2.0 EcoBlue:105,130,170,185:BKF:D",
O:"1.5 Hybrid:130,160:GSE:H",Q:"1.6 MultiJet:120,130:552:D",S:"2.0 Turbo:200,280:GME",
T:"2.2 JTDm:150,180,210:552:D",U:"2.0 P:200,250,300:PT204",V:"2.0 D:163,180,204:204DT:D",
W:"1.5 PHEV:309:PT15:P",X:"2.0 B4:197:B4204:H",Y:"2.0 B5:250:B4204:H",Z:"2.0 T8:455:B4204:P",
1:"1.6 essence:110,115:K4M",2:"1.6 16v:90,110:TU5",3:"1.4 essence:75,90:TU3",4:"2.0 essence:140,143:EW",
5:"1.9 TDI:105,110:BKD:D",6:"1.6 TDI:90,105,115:CFFB:D",7:"2.0 TDI:140,150,170:CBAB:D",
8:"1.4 MPI:60,75:CHY",9:"1.2 essence:60,70:1KR"};
var SEG={C:"Citadine",Y:"Micro-citadine",K:"Compacte",B:"Berline",T:"Break",S:"SUV",U:"SUV urbain",E:"SUV compact",
W:"SUV premium",M:"Monospace",L:"Ludospace",F:"Utilitaire",G:"Grand utilitaire",V:"Van",P:"Pickup",R:"Roadster",
X:"Coupé sport",Q:"Quadricycle",Z:"Berline premium",H:"Berline électrique",J:"SUV électrique",N:"SUV coupé"};
var RAW={
peugeot:["Peugeot","FR",`107|107|06|14|Y|@9
206|206|06|12|C|1.1 essence:60:TU1;1.4 essence:75:TU3;1.6 16v:110:TU5;1.4 HDi:70:DV4:D
207|207|06|14|C|1.4 essence:75,90:TU3;1.6 16v:110,120:TU5;1.6 THP:150,175:EP6;1.6 HDi:90,110:DV6:D
208|208 I/II/III|12|27|C|@a;@b;@c;@g;@h
307|307|06|08|K|1.6 16v:110:TU5;2.0 essence:140:EW;1.6 HDi:110:DV6:D;2.0 HDi:136:DW10:D
308|308 I/II/III|07|27|K|@a;@b;@c;@d;@e;@g;@f;@i
407|407|06|11|B|2.0 essence:140:EW;2.0 HDi:136:DW10:D;2.7 V6 HDi:204:DT17:D
508|508 I/II|11|27|B|@d;@c;@f;1.6 PHEV:225,360:EP6:P
2008|2008 I/II|13|27|U|@a;@b;@c;@g;@h
3008|3008 I/II/III|09|27|E|@a;@b;@c;@d;@f;@g;1.6 PHEV:225,300:EP6:P;@j
5008|5008 I/II/III|09|27|S|@a;@b;@c;@d;@f;@j
408|408|22|27|N|@b;@e;@j
RCZ|RCZ|10|15|X|1.6 THP:156,200,270:EP6
Partner|Partner|08|27|L|@a;@c;@g;@h
Expert|Expert|07|27|F|@c;@f;Électrique:136@75:ZKX:EV
Boxer|Boxer|06|27|G|2.2 BlueHDi:120,140,165:DW12:D;Électrique:122@70:EV-BOX:EV
Rifter|Rifter|18|27|L|@a;@c;@h
Traveller|Traveller|16|27|V|@c;@f;Électrique:136@75:ZKX:EV`],
renault:["Renault","FR",`Clio|Clio III/IV/V/VI|06|27|C|@1;@9;1.2 TCe:100,120:H5F;@t;1.0 SCe:65,75:H4D;1.0 ECO-G:100:H4D:G;@u;@v;@w
Twingo|Twingo II/III|07|24|Y|1.2 essence:60,75:D4F;@9;0.9 TCe:90:H4B;1.0 SCe:65,70:H4D
TwingoE|Twingo E-Tech|26|27|Y|Électrique:82@27.5,95@27.5:EV-TWI:EV
Megane|Mégane II/III/IV|06|24|K|@1;1.2 TCe:115,130:H5F;@u;@v;1.9 dCi:130:F9Q:D;2.0 dCi:150,165:M9R:D;1.8 RS:280,300:M5P
MeganeE|Mégane E-Tech|22|27|J|Électrique:130@40,220@60:6AK:EV
Scenic|Scénic III/IV|09|22|M|@u;@v;1.7 Blue dCi:120,150:R9M:D
ScenicE|Scénic E-Tech|24|27|J|Électrique:170@60,220@87:6AK:EV
Captur|Captur I/II|13|27|U|@9;0.9 TCe:90:H4B;@t;@u;@v;@w;1.6 PHEV:160:H4M:P
Kadjar|Kadjar|15|22|E|1.2 TCe:130:H5F;@u;@v;1.7 Blue dCi:150:R9M:D
Austral|Austral|22|27|E|1.2 TCe MHEV:130:HR1:H;1.2 E-Tech:200:HR1:H
Symbioz|Symbioz|24|27|E|1.3 TCe MHEV:140:H5H:H;@w
Rafale|Rafale|24|27|N|1.2 E-Tech:200:HR1:H;1.2 E-Tech 4Control:300:HR1:P
Arkana|Arkana|21|27|N|1.3 TCe MHEV:140,160:H5H:H;@w
Espace|Espace IV/V/VI|06|27|M|2.0 Turbo:170,225:F4R;2.0 dCi:150,175,200:M9R:D;1.8 TCe:225:M5P;1.2 E-Tech:200:HR1:H
Koleos|Koleos|08|22|W|2.0 dCi:150,175:M9R:D;1.7 Blue dCi:150:R9M:D
Talisman|Talisman|16|22|B|1.6 TCe:150,200:M5M;1.6 dCi:130,160:R9M:D
Laguna|Laguna III|07|15|B|@1;2.0 Turbo:170,205:F4R;2.0 dCi:150,175:M9R:D
Fluence|Fluence|09|16|B|@1;@v;1.6 dCi:110:R9M:D
Zoe|Zoe|12|24|C|Électrique:92@41,108@41,135@52:5AM:EV
R4|Renault 4 E-Tech|25|27|J|Électrique:122@52,150@52:EV-R4:EV
R5|Renault 5 E-Tech|24|27|J|Électrique:95@40,122@52,150@52:EV-R5:EV
Kangoo|Kangoo II/III|08|27|L|@1;@v;@u;Électrique:60@33,122@45:EV-KAN:EV
Trafic|Trafic II/III|06|27|F|2.0 dCi:90,115,150,170:M9R:D;1.6 dCi:95,125,145:R9M:D;Électrique:122@52:EV-TRA:EV
Master|Master III|06|27|G|2.3 dCi:100,130,150,165,180:M9T:D;Électrique:76@52,143@87:EV-MAS:EV
Modus|Modus|06|12|M|1.2 essence:75:D4F;@1;@v`],
citroen:["Citroën","FR",`C1|C1|06|14|Y|@9
C2|C2|06|09|Y|1.1 essence:60:TU1;@3;1.6 16v:110:TU5;1.4 HDi:70:DV4:D
C3|C3 I/II/III/IV|06|27|C|@3;@a;@b;@c;@g;Électrique:113@44:EV-C3:EV
C3air|C3 Aircross|17|27|U|@a;@b;@c;@g;Électrique:113@44:EV-C3:EV
C4|C4 I/II/III|06|27|K|@2;@a;@b;@c;@g;@f;Électrique:136@50,156@54:ZKX:EV
C4Picasso|C4 Picasso / SpaceTourer|06|22|M|@2;@a;@c;@g;@f
C4Cactus|C4 Cactus|14|20|K|@a;@3;@g
C5|C5 I/II|06|17|B|@4;@g;@f;2.7 V6 HDi:204:DT17:D
C5air|C5 Aircross I/II|18|27|E|@a;@b;@c;@d;@f;1.6 PHEV:225,195:EP6:P;@j
C5X|C5 X|21|27|T|@a;@d;@e
C6|C6|06|12|Z|2.7 V6 HDi:204:DT17:D;3.0 V6:215:ES9
Berlingo|Berlingo II/III|08|27|L|@a;@c;@g;@h
Jumpy|Jumpy II/III|07|27|F|@c;@f;@g;Électrique:136@75:ZKX:EV
Jumper|Jumper|06|27|G|2.2 BlueHDi:120,140,165:DW12:D;Électrique:122@70:EV-BOX:EV
Ami|Ami|20|27|Q|Électrique:8@5.5:AMI:EV
CElysee|C-Elysée|12|20|B|@a;@g`],
ds:["DS Automobiles","FR",`DS3|DS 3 / Crossback|10|26|C|@a;@c;@g;1.6 THP:156,208:EP6;@h
DS4|DS 4 I/II|11|27|K|@a;@c;@d;@e;@g
DS5|DS 5|11|18|B|1.6 THP:156,200:EP6;@f;2.0 Hybrid4:200:DW10:H
DS7|DS 7 Crossback|17|27|W|@a;@c;@d;@f;E-Tense:225,300,360:EP6:P
DS9|DS 9|21|27|Z|1.6 PureTech:225:EP6;E-Tense:250,360:EP6:P
DSN8|DS N°8|25|27|H|Électrique:230@74,350@97:STLA:EV`],
dacia:["Dacia","RO",`Sandero|Sandero I/II/III|08|27|C|1.2 essence:75:D4F;@9;1.0 SCe:65,75:H4D;@t;1.0 ECO-G:100:H4D:G;@v
Logan|Logan I/II/III|06|27|B|@9;@1;@t;@v;1.0 ECO-G:100:H4D:G
Duster|Duster I/II/III|10|27|E|@1;@t;@u;@v;1.0 ECO-G:100:H4D:G;1.2 TCe MHEV:130:HR1:H;1.6 Hybrid:140:H4M:H
Lodgy|Lodgy|12|22|M|@t;@v;@u
Dokker|Dokker|12|21|L|@t;@v
Jogger|Jogger|22|27|M|1.0 TCe:110:H4D;1.0 ECO-G:100:H4D:G;1.6 Hybrid:140:H4M:H
Spring|Spring|21|27|Y|Électrique:45@26.8,65@26.8:EV-SPR:EV
Bigster|Bigster|25|27|S|1.0 ECO-G:100:H4D:G;1.2 TCe MHEV:140:HR1:H;1.6 Hybrid:155:H4M:H`],
alpine:["Alpine","FR",`A110|A110|17|27|X|1.8 TCe:252,292,300,350:M5P
A290|A290|24|27|C|Électrique:180@52,220@52:EV-R5:EV
A390|A390|25|27|N|Électrique:400@89,470@89,540@89:EV-A39:EV`],
volkswagen:["Volkswagen","DE",`Polo|Polo IV/V/VI|06|27|C|@8;@9;@k;@l;@m;1.4 TDI:75,90:BMS:D;@6;2.0 TSI GTI:200,207:CZP
Golf|Golf V/VI/VII/VIII|06|27|K|@8;@k;@l;@m;@n;@5;@6;@7;@o;1.4 GTE:204:DGE:P;@q;@r;2.0 TSI GTI:210,230,245,265,300:CZP;2.0 TSI R:300,320,333:DNF
Passat|Passat B6/B7/B8/B9|06|27|B|@l;@m;@5;@7;@o;2.0 TSI:190,272:CZP;@r
Tiguan|Tiguan I/II/III|07|27|E|@l;@m;@7;@o;2.0 TSI:180,190,230,245:CZP;1.5 eTSI:130,150:DUV:H;2.0 TDI:150,193:DTU:D;@q;@r
Touareg|Touareg I/II/III|06|27|W|3.0 TDI:225,231,286:DDVE:D;3.0 TSI:340:DKUA;4.0 TDI V8:421:DDVE:D;3.0 eHybrid:381,462:DKUA:P
Touran|Touran|06|22|M|@k;@l;@m;@6;@7
Sharan|Sharan|06|22|V|@l;@7
Scirocco|Scirocco|08|17|X|@l;@m;2.0 TSI:200,265:CZP
Arteon|Arteon|17|24|N|@m;2.0 TSI:190,280,320:CZP;@7;1.4 eHybrid:218,272:DGE:P
TRoc|T-Roc|17|27|E|@k;@m;@o;2.0 TSI:190,300:CZP
TCross|T-Cross|19|27|U|@k;@m
Tayron|Tayron|25|27|S|1.5 eTSI:150:DUV:H;2.0 TDI:150,193:DTU:D;@r
up|up! / e-up!|11|23|Y|@8;1.0 TSI GTI:115:DKL;Électrique:82@36.8:EV-UP:EV
ID3|ID.3|20|27|J|Électrique:150@58,170@58,204@77,326@79:APP:EV
ID4|ID.4|21|27|J|Électrique:148@52,174@77,204@77,286@77,340@79:APP:EV
ID5|ID.5|22|27|J|Électrique:174@77,204@77,299@77:APP:EV
ID7|ID.7|23|27|H|Électrique:286@77,286@86,340@86:APP550:EV
IDBuzz|ID. Buzz|22|27|V|Électrique:204@77,340@86:APP:EV
Caddy|Caddy III/IV/V|06|27|L|@8;@6;@7;1.5 TSI:114:DPB;2.0 TDI:75,102,122:DTSA:D;@r
Transporter|Transporter T5/T6/T7|06|27|F|@5;@7;2.0 TDI:90,110,150,199:CXH:D;Électrique:136@64:EV-TRA:EV
Crafter|Crafter|06|27|G|2.0 TDI:102,140,177:DMZ:D;Électrique:136@35:EV-CRA:EV
Amarok|Amarok|10|27|P|2.0 TDI:140,180,204:CDBA:D;3.0 TDI:204,240,258:DDXC:D
Beetle|Coccinelle|11|19|C|@l;@m;@6`],
audi:["Audi","DE",`A1|A1|10|27|C|@k;@l;@m;2.0 TFSI:200,207:CZP
A3|A3 8P/8V/8Y|06|27|K|@k;@l;@m;@5;@6;@7;@o;2.0 TFSI S3:265,300,310,333:DNF;2.5 TFSI RS3:340,400:DNW;@q
A4|A4 B7/B8/B9|06|24|B|@l;2.0 TFSI:150,190,245,265:CVK;@5;@7;2.0 TDI:136,163,190,204:DEU:D;3.0 TDI:204,286:DDVE:D
A5|A5 B8/B9/B10|07|27|X|2.0 TFSI:190,204,245,265,272:DKN;2.0 TDI:190,204:DETA:D;3.0 TFSI S5:333,354,367:DKUA;2.9 TFSI RS5:450:CSZ
A6|A6 C6/C7/C8|06|27|Z|2.0 TFSI:204,265:DNN;2.0 TDI:190,204:DETA:D;3.0 TDI:204,231,286,344:DDVE:D;2.0 TFSI e:299,367:CYR:P
A6e|A6 e-tron|24|27|H|Électrique:245@83,300@83,380@83,503@83:PPE:EV
A7|A7|10|27|N|2.0 TFSI:245,265:DNN;3.0 TDI:231,286:DDVE:D;3.0 TFSI:340:DKUA
A8|A8 D3/D4/D5|06|27|Z|3.0 TFSI:340:DKUA;4.0 TFSI S8:520,571:CWV;3.0 TDI:231,286:DDVE:D
Q2|Q2|16|27|U|@k;@m;@o;2.0 TFSI SQ2:300:DNF
Q3|Q3 I/II|11|27|E|@l;@m;@7;2.0 TFSI:190,230,245:DKT;2.5 TFSI RS Q3:340,400:DNW;@q
Q4|Q4 e-tron|21|27|J|Électrique:170@52,204@77,299@77:APP:EV
Q5|Q5 I/II|08|27|W|2.0 TFSI:204,245,265:DKT;2.0 TDI:163,190,204:DEU:D;3.0 TFSI SQ5:354,367:CWV;2.0 TFSI e:299,367:CYR:P
Q6|Q6 e-tron|24|27|J|Électrique:292@94.9,388@94.9,517@94.9:PPE:EV
Q7|Q7 I/II|06|27|W|3.0 TDI:231,286:DDVE:D;3.0 TFSI:340:DKUA;4.0 TDI SQ7:435:DDVE:D;3.0 TFSI e:381,462,490:DKUA:P
Q8|Q8|18|27|N|3.0 TFSI:340:DKUA;3.0 TDI:286:DDVE:D;4.0 TFSI SQ8:507:CWV;4.0 TFSI RS Q8:600,640:CWV
Q8e|Q8 e-tron|19|27|J|Électrique:340@71,408@95,503@114:EAS:EV
etronGT|e-tron GT / RS|21|27|H|Électrique:476@93,598@93,646@93,925@105:J1:EV
TT|TT / TTS / TT RS|06|23|X|2.0 TFSI:197,230,245,306:CZP;2.5 TFSI:340,400:DNW`],
skoda:["Škoda","CZ",`Fabia|Fabia I/II/III/IV|06|27|C|@8;@9;@k;@l;@m;1.4 TDI:80,90:CYY:D;@6
Octavia|Octavia II/III/IV|06|27|K|@8;@k;@l;@m;@n;@5;@6;@7;@o;2.0 TSI RS:200,230,245,265:DNNA;@q
Superb|Superb II/III/IV|08|27|B|@l;@m;@7;@o;2.0 TSI:190,272,280:CZP;1.5 TSI MHEV:150:DUV:H;2.0 TDI:150,193:DTU:D;@r
Yeti|Yeti|09|17|E|@l;@6;@7
Kamiq|Kamiq|19|27|U|@k;@m
Karoq|Karoq|17|27|E|@k;@m;@o
Kodiaq|Kodiaq I/II|16|27|S|@l;@m;@7;@o;2.0 TSI:180,190,245:CZP;1.5 TSI MHEV:150:DUV:H;@r
Scala|Scala|19|27|K|@k;@m
Rapid|Rapid|12|19|K|@8;@6
Citigo|Citigo / e|11|21|Y|@8;Électrique:83@36.8:EV-CIT:EV
Enyaq|Enyaq|21|27|J|Électrique:180@58,204@77,286@77,340@79:APP:EV
Elroq|Elroq|24|27|J|Électrique:170@52,204@59,286@77:APP:EV
Epiq|Epiq|26|27|J|Électrique:116@38,150@52,204@52:MEB:EV`],
seat:["SEAT","ES",`Ibiza|Ibiza III/IV/V|06|27|C|@8;@9;@k;@l;@m;@6;1.4 TDI:80:BMS:D
Leon|Leon II/III/IV|06|27|K|@k;@l;@m;@n;@5;@6;@7;@o;2.0 TSI Cupra:230,265,290,300,310:CJX;@q
Ateca|Ateca|16|27|E|@k;@m;@o;2.0 TSI:190,300:CZP
Arona|Arona|17|27|U|@k;@m;@6
Tarraco|Tarraco|18|27|S|@m;@o;2.0 TSI:190,245:CZP;@q
Alhambra|Alhambra|06|22|V|@l;@7
Mii|Mii / electric|11|21|Y|@8;Électrique:83@36.8:EV-MII:EV
Toledo|Toledo|06|19|K|@8;@6
Exeo|Exeo|09|13|B|@l;@7`],
cupra:["Cupra","ES",`Formentor|Formentor|20|27|N|@m;2.0 TSI:190,245,310,333:CZP;2.5 TFSI VZ5:390:DNE;@o;1.4 e-Hybrid:204,245:DGE:P;@r
Born|Born|21|27|J|Électrique:150@58,204@77,231@77,326@79:APP:EV
Leon|Cupra Leon|20|27|K|2.0 TSI:245,300,310,333:DNNA;@q;@r
Ateca|Cupra Ateca|18|24|E|2.0 TSI:300:CZP
Tavascan|Tavascan|24|27|J|Électrique:286@77,340@77:APP550:EV
Terramar|Terramar|24|27|E|1.5 eTSI:150:DUV:H;2.0 TSI:204,272:DTU;@r
Raval|Raval|26|27|C|Électrique:218@52,226@79:MEB:EV`],
bmw:["BMW","DE",`S1|Série 1 E87/F20/F40/F70|06|27|K|1.6 essence:115,122:N45;2.0 essence:129,156,170:N46;1.5 118i:136,140,156:B38;2.0 120i:170,178:B48;2.0 M135i:265,306:B48;2.0 118d:143,150:B47:D;2.0 120d:177,190:B47:D;2.0 123d:204:N47:D
S2|Série 2|14|27|X|1.5 218i:136:B38;2.0 220i:184:B48;2.0 230i:245:B48;3.0 M240i:340,374:B58;2.0 M235i:306:B48;3.0 M2:460,480:S58
S3|Série 3 E90/F30/G20|06|27|B|2.0 320i:150,170,184:N46;@F;3.0 330i:258,272:B58;3.0 M340i:374,387:B58;2.0 318d:143,150:B47:D;2.0 320d:163,177,190:B47:D;3.0 330d:231,286:B57:D;2.0 330e:252,292:B48:P;3.0 M3:431,480,510:S58
S4|Série 4|13|27|X|2.0 420i:184:B48;2.0 430i:245,258:B48;3.0 M440i:326,374:B58;2.0 420d:190:B47:D;3.0 M4:431,480,510:S58
S5|Série 5 E60/F10/G30/G60|06|27|Z|2.0 520i:170,184,208:B48;2.0 530i:252:B48;3.0 540i:333,340,381:B58;2.0 520d:163,177,190:B47:D;3.0 530d:235,258,286:B57:D;2.0 530e:252,292,299:B48:P;3.0 M550e:489:B58:P
S7|Série 7|08|27|Z|3.0 740i:326,381:B58;3.0 740d:300,340:B57:D;4.4 M760e:571,727:S63:P
X1|X1 E84/F48/U11|09|27|E|1.5 sDrive18i:136:B38;2.0 sDrive20i:170,178,192:B48;2.0 sDrive18d:143,150:B47:D;2.0 xDrive20d:177,190,211:B47:D;1.5 xDrive25e:220:B38:P;1.5 xDrive30e:326:B38:P
X2|X2|18|27|N|1.5 sDrive18i:136:B38;2.0 sDrive20i:178,192:B48;2.0 M35i:306,317:B48;2.0 sDrive18d:150:B47:D
X3|X3 E83/F25/G01/G45|06|27|W|2.0 xDrive20i:184:B48;2.0 xDrive30i:252:B48;3.0 M40i:354,360,398:B58;2.0 xDrive20d:177,190:B47:D;3.0 xDrive30d:235,286:B57:D;2.0 xDrive30e:292:B48:P
X5|X5 E70/F15/G05|06|27|W|3.0 xDrive40i:333,340,381:B58;3.0 xDrive30d:235,258,286,298:B57:D;3.0 xDrive40d:306,340:B57:D;4.4 M50i:530:N63;3.0 xDrive50e:489:B58:P
X6|X6|08|27|N|3.0 xDrive40i:333,340,381:B58;3.0 xDrive30d:258,286,298:B57:D;4.4 M60i:530:S63
X7|X7|19|27|W|3.0 xDrive40i:333,340,381:B58;3.0 xDrive40d:340,352:B57:D;4.4 M60i:530:S63
Z4|Z4 E85/E89/G29|06|27|R|2.0 sDrive20i:184,197:B48;2.0 sDrive30i:258:B48;3.0 M40i:340,382:B58
i3|i3|13|22|C|Électrique:170@33,184@42.2:IB1:EV
i4|i4|21|27|H|Électrique:286@70.2,340@83.9,544@83.9:GEN5:EV
i5|i5|23|27|H|Électrique:340@81.2,389@81.2,601@81.2:GEN5:EV
i7|i7|22|27|H|Électrique:455@101.7,544@101.7,660@101.7:GEN5:EV
iX|iX|21|27|J|Électrique:326@76.6,385@76.6,523@111.5,619@111.5:GEN5:EV
iX1|iX1 / iX2|22|27|J|Électrique:204@64.7,272@64.7,313@64.7:GEN5:EV
iX3|iX3|20|27|J|Électrique:286@80:GEN5:EV;Électrique:313@108,469@108:NK:EV`],
mini:["MINI","GB",`Hatch|MINI 3/5 portes|06|27|C|1.4 One:95:N12;1.6 Cooper:120:N12;1.6 Cooper S:175,184:N14;1.5 One:102:B38;1.5 Cooper:136:B38;2.0 Cooper S:178,192:B48;2.0 JCW:231:B48;1.6 Cooper D:110:N47:D
Clubman|Clubman|07|24|T|1.5 Cooper:136:B38;2.0 Cooper S:192:B48;2.0 JCW:306:B48;2.0 Cooper D:150:B47:D
Countryman|Countryman R60/F60/U25|10|27|E|1.6 Cooper:122:N16;1.6 Cooper S:184,190:N18;1.5 Cooper:136:B38;2.0 Cooper S:178,192,218,245:B48;1.5 C:170:B38:H;2.0 JCW:300,317:B48;1.5 PHEV:220:B38:P;Électrique:204@64.7,313@64.7:EV-CM:EV
CooperE|Cooper E / SE|19|27|C|Électrique:184@32.6,190@40.7,218@54.2,258@54.2:EV-CO:EV
Aceman|Aceman|24|27|U|Électrique:190@42.5,218@54.2,260@54.2:SEA:EV`],
mercedes:["Mercedes-Benz","DE",`ClasseA|Classe A W169/W176/W177|06|27|K|1.5 A160:95:M266;1.7 A180:116:M266;1.6 A180:122:M270;@I;2.0 A250:211,224:M260;2.0 A35 AMG:306:M260;2.0 A45 S:387,421:M139;1.8 A180d:109:OM651:D;2.0 A200d:136,150:OM654:D;1.3 A250e:218:M282:P
ClasseB|Classe B W245/W246/W247|06|27|M|1.7 B180:116:M266;@I;2.0 B200d:136,150:OM654:D;1.3 B250e:218:M282:P
ClasseC|Classe C W204/W205/W206|06|27|B|1.8 C180:156:M271;2.0 C200:184,204:M254:H;2.0 C300:245,258:M254:H;2.0 C43 AMG:367,390,408:M139:H;2.0 C63 S E:680:M139:P;2.2 C220d:170,194,200:OM651:D;2.0 C300d:245,265:OM654:D;2.0 C300e:313:M254:P
ClasseE|Classe E W211/W212/W213/W214|06|27|Z|2.0 E200:184,204:M254:H;2.0 E300:245,258:M254:H;3.0 E450:367,381:M256:H;2.2 E220d:170,194:OM651:D;2.0 E220d:194,197:OM654:D;3.0 E350d:258,286:OM656:D;2.0 E300e:312,320:M254:P
ClasseS|Classe S W221/W222/W223|06|27|Z|3.0 S450:367,381:M256:H;3.0 S500:435,449:M256:H;4.0 S580:469,503:M176:H;3.0 S400d:330,340:OM656:D;3.0 S580e:510:M256:P
CLA|CLA C117/C118|13|27|N|@I;2.0 CLA250:211,224:M260;2.0 CLA35:306:M260;2.0 CLA45 S:421:M139;1.3 CLA250e:218:M282:P
CLAev|CLA électrique|25|27|H|Électrique:272@85,354@85:MMA:EV
GLA|GLA X156/H247|13|27|U|@I;2.0 GLA250:211,224:M260;2.0 GLA35:306:M260;2.0 GLA200d:136,150:OM654:D;1.3 GLA250e:218:M282:P
GLB|GLB|19|27|E|@I;2.0 GLB250:224:M260;2.0 GLB200d:150:OM654:D
GLC|GLC X253/X254|08|27|W|2.0 GLC200:184,204:M254:H;2.0 GLC300:245,258:M254:H;2.2 GLC220d:170,194:OM651:D;2.0 GLC300d:245,269:OM654:D;2.0 GLC300e:313,320:M254:P
GLCev|GLC électrique|26|27|J|Électrique:360@94,490@94:MMA:EV
GLE|GLE ML/W166/V167|06|27|W|3.0 GLE450:367,381:M256:H;3.0 GLE400d:330:OM656:D;2.0 GLE350de:333:OM654:P;4.0 GLE63 S:612:M177:H
GLS|GLS|06|27|W|3.0 GLS450:367,381:M256:H;3.0 GLS400d:330:OM656:D;4.0 GLS580:489,510:M176:H
ClasseG|Classe G|06|27|W|4.0 G500:421:M176;4.0 G63 AMG:571,585:M177
Vito|Vito / Classe V|06|27|F|1.6 110 CDI:88,102:OM622:D;2.2 114 CDI:136:OM651:D;2.0 119 CDI:190:OM654:D;2.0 124 CDI:239:OM654:D;Électrique:204@90:EV-VIT:EV
Sprinter|Sprinter|06|27|G|2.2 313 CDI:129:OM651:D;2.0 314 CDI:143:OM654:D;2.0 317 CDI:170:OM654:D;2.0 319 CDI:190:OM654:D;Électrique:116@55,116@113:EV-SPR:EV
Citan|Citan|12|27|L|1.5 110 CDI:95:OM608:D;Électrique:122@45:EV-EQT:EV
EQA|EQA / EQB|21|27|J|Électrique:190@66.5,228@66.5,292@66.5:EVA:EV
EQE|EQE / EQE SUV|22|27|H|Électrique:245@89,292@96,408@90.6,544@90.6:EVA:EV
EQS|EQS / EQS SUV|21|27|H|Électrique:333@107.8,360@107.8,453@107.8,523@107.8,544@107.8:EVA:EV
EQC|EQC|19|24|J|Électrique:408@80:EVA:EV`],
opel:["Opel","DE",`Corsa|Corsa D/E/F|06|27|C|1.0 essence:60,65:A10;1.2 essence:70,75,80:A12;@a;@b;1.4 Turbo:100,150:A14;1.3 CDTI:75,95:B13:D;1.5 Diesel:100:DV5:D;@h
Astra|Astra H/J/K/L|06|27|K|1.4 essence:90:A14;1.4 Turbo:125,140,150:A14;@a;@b;@c;@e;1.6 CDTI:110,136:B16:D;1.7 CDTI:110,125:Z17:D;@i
Insignia|Insignia A/B|08|22|B|1.5 Turbo:140,165:B15;2.0 Turbo:220,230,260:B20;1.6 CDTI:110,136:B16:D;2.0 CDTI:160,170,210:Z20:D
Mokka|Mokka / Mokka X / B|12|27|U|1.4 Turbo:140:A14;@a;1.6 CDTI:110,136:B16:D;1.5 Diesel:110:DV5:D;Électrique:136@50,156@54:ZKX:EV
Crossland|Crossland|17|24|U|@a;1.5 Diesel:110,120:DV5:D
Grandland|Grandland X / II|17|27|E|@a;@b;@c;1.6 Diesel:120:DV6:D;1.6 PHEV:225,300:EP6:P;@j
Zafira|Zafira B/C / Life|06|27|M|1.6 essence:115:A16;1.7 CDTI:110,125:Z17:D;2.0 CDTI:130,170:Z20:D;@c;@f;Électrique:136@50:ZKX:EV
Meriva|Meriva|06|17|M|1.4 essence:100,120:A14;1.7 CDTI:100,130:Z17:D
Adam|Adam|13|19|Y|1.2 essence:70:A12;1.4 essence:87,100:A14;1.0 Turbo:90,115:B10
Combo|Combo|11|27|L|@a;@c;@h
Vivaro|Vivaro|06|27|F|@c;@f;1.6 CDTI:90,120,145:R9M:D;Électrique:136@75:ZKX:EV
Movano|Movano|06|27|G|2.3 CDTI:100,130,150,165,180:M9T:D;Électrique:76@52,143@87:EV-MAS:EV
Frontera|Frontera|24|27|E|@b;Électrique:113@44,156@51:EM0:EV
Ampera|Ampera / e|12|16|K|1.4 EREV:150:LUU:P`],
ford:["Ford","US",`Fiesta|Fiesta VI/VII|06|23|C|1.0 essence:65,80:SFJ;@L;1.0 EcoBoost MHEV:125,155:B7JA:H;1.6 TDCi:90,95:T1DA:D;1.5 TDCi:85,120:XVJ:D;1.5 ST:200:B3CA
Focus|Focus II/III/IV|06|27|K|1.0 EcoBoost:100,125:B3CA;1.0 EcoBoost MHEV:125,155:B7JA:H;1.6 TDCi:90,105,115:T1DA:D;1.5 EcoBlue:95,120:B7DA:D;2.0 EcoBlue:150:YLC:D;2.3 EcoBoost ST:280,347:YVC
Mondeo|Mondeo III/IV/V|06|22|B|2.0 TDCi:130,140,150,180,190:UFDA:D;2.0 Hybrid:187:BGCA:H
Kuga|Kuga I/II/III|08|27|E|1.5 EcoBoost:150,182:B3CB;2.0 TDCi:140,150,180:UFDA:D;2.0 EcoBlue:150,190:YLC:D;2.5 PHEV:225,243:BGCA:P;2.5 FHEV:190:BGCA:H
EcoSport|EcoSport|13|22|U|1.0 EcoBoost:125,140:B3CA;1.5 TDCi:90,100:XVJ:D
Puma|Puma|19|27|U|1.0 EcoBoost MHEV:125,155:B7JA:H;1.0 EcoBoost ST:200:B3CA;Électrique:168@43:EV-PUM:EV
SMax|S-MAX / Galaxy|06|22|V|2.0 TDCi:130,140,150,180,190,240:UFDA:D
CMax|C-MAX / Grand|06|19|M|1.6 TDCi:90,105,115:T1DA:D;2.0 TDCi:136,150:UFDA:D
Ka|Ka+|06|21|Y|1.2 essence:70,85:SFJ
Transit|Transit / Custom|06|27|F|2.2 TDCi:100,125,155:DRFF:D;2.0 EcoBlue:105,130,170,185:BKF:D;Électrique:184@64,269@68:EV-TRA:EV
Ranger|Ranger|06|27|P|2.2 TDCi:150:P4AT:D;3.2 TDCi:200:SA2R:D;2.0 EcoBlue:130,170,205:BKF:D;3.0 V6:250:BKF:D
Mustang|Mustang|15|27|X|2.3 EcoBoost:290,317,350:YVC;5.0 V8:421,450,460:Coyote
MachE|Mustang Mach-E|21|27|J|Électrique:269@70,294@91,351@91,487@91:EV-MAC:EV
Explorer|Explorer EV|24|27|J|Électrique:170@52,286@77,340@79:APP:EV
Capri|Capri EV|24|27|J|Électrique:170@52,286@77,340@79:APP:EV`],
toyota:["Toyota","JP",`Aygo|Aygo I/II/X|06|27|Y|@9;1.0 Hybrid:116:1KR:H
Yaris|Yaris II/III/IV|06|27|C|@9;1.33 Dual VVT-i:99:1NR;1.5 VVT-i:110,125:2NR;1.5 Hybrid:100,116,130:M15A:H;1.6 GR:261,280,300:G16E
YarisCross|Yaris Cross|21|27|U|1.5 VVT-i:125:M15A;1.5 Hybrid:116,130:M15A:H
Corolla|Corolla / Auris|06|27|K|1.4 D-4D:90:1ND:D;1.2 Turbo:116:8NR;@B;@C
Prius|Prius II/III/IV/V|06|27|B|1.8 Hybrid:122,136,220:2ZR:H;2.0 PHEV:223:M20A:P
Camry|Camry|18|27|B|2.5 Hybrid:218,230:A25A:H
CHR|C-HR I/II|16|27|N|1.2 Turbo:116:8NR;@B;@C;2.0 PHEV:223:M20A:P
RAV4|RAV4 III/IV/V/VI|06|27|E|2.2 D-4D:136,150,177:2AD:D;@D;2.5 PHEV:306,309,320,342:A25A:P
Highlander|Highlander|21|27|W|2.5 Hybrid:248:A25A:H
LandCruiser|Land Cruiser|06|27|W|3.0 D-4D:173,190:1KD:D;2.8 D-4D:177,204,205:1GD:D
Hilux|Hilux|06|27|P|2.5 D-4D:120,144:2KD:D;2.4 D-4D:150:2GD:D;2.8 D-4D:177,204:1GD:D
Proace|Proace / City|13|27|F|@c;@f;@h
bZ4X|bZ4X|22|27|J|Électrique:204@71.4,218@71.4,313@71.4:1YM:EV
Avensis|Avensis|06|18|B|1.8 Valvematic:147:2ZR;2.0 D-4D:124,126,150:1AD:D
Verso|Verso|09|18|M|1.6 D-4D:112:1WW:D;1.8 Valvematic:147:2ZR
GT86|GR86 / GT86|12|27|X|2.0 Boxer:200:FA20;2.4 Boxer:234:FA24
Supra|GR Supra|19|27|X|2.0 Turbo:258:B48;3.0 Turbo:340,382:B58`],
lexus:["Lexus","JP",`CT|CT 200h|11|22|K|1.8 Hybrid:136:2ZR:H
IS|IS 220d / 300h|06|27|B|2.2 D-4D:177:2AD:D;2.5 Hybrid:223:2AR:H
UX|UX 250h / 300h / 300e|18|27|U|2.0 Hybrid:184,199:M20A:H;Électrique:204@54.3,204@72.8:EV-UX:EV
NX|NX 300h / 350h / 450h+|14|27|W|2.5 Hybrid:197,244:A25A:H;2.5 PHEV:309:A25A:P
RX|RX 400h / 450h / 500h|06|27|W|3.3 Hybrid:272:3MZ:H;2.5 PHEV:309:A25A:P;2.4 Turbo Hybrid:371:T24A:H
ES|ES 300h|18|27|Z|2.5 Hybrid:218:A25A:H
RZ|RZ 300e / 450e|23|27|J|Électrique:204@71.4,313@71.4:EV-RZ:EV
LBX|LBX|23|27|U|1.5 Hybrid:136:M15A:H`],
nissan:["Nissan","JP",`Micra|Micra K12/K13/K14/VI|06|27|C|1.2 essence:65,80:HR1;0.9 IG-T:90:HR0;1.0 IG-T:100,117:HR1;@v;Électrique:95@40,122@52:EV-R5:EV
Note|Note|06|22|M|1.4 essence:88:CR14;1.5 dCi:86,90:K9K:D;1.2 e-POWER:109:HR1:H
Juke|Juke I/II|10|27|U|1.6 essence:94,117:HR16;1.0 DIG-T:114,117:HR1;1.6 DIG-T:190,200:MR16;@v;1.6 Hybrid:143:HR16:H
Qashqai|Qashqai I/II/III|06|27|E|1.5 dCi:106,110:K9K:D;1.6 dCi:130:R9M:D;1.2 DIG-T:115:HR1;1.3 DIG-T:140,158,160:HR1;1.3 DIG-T MHEV:140,158:HR1:H;1.5 e-POWER:190:KR15:H
XTrail|X-Trail I/II/III/IV|06|27|S|2.0 dCi:150,173:M9R:D;1.6 dCi:130:R9M:D;1.7 dCi:150:R9M:D;1.5 e-POWER:204,213:KR15:H
Leaf|Leaf I/II|10|26|J|Électrique:109@24,150@40,217@62:EM57:EV
Ariya|Ariya|22|27|J|Électrique:218@63,242@87,306@87,394@87:EV-ARI:EV
Navara|Navara / NP300|06|27|P|2.5 dCi:171,190:YD25:D;2.3 dCi:163,190:YS23:D
Pulsar|Pulsar|14|18|K|1.2 DIG-T:115:HR1;1.5 dCi:110:K9K:D
Townstar|Townstar|21|27|L|1.3 DIG-T:130:HR1;@v;Électrique:122@45:EV-KAN:EV
Primastar|Primastar|21|27|F|2.0 dCi:110,150,170:M9R:D
Interstar|Interstar|21|27|G|2.3 dCi:130,150,180:M9T:D;Électrique:76@52:EV-MAS:EV
GTR|GT-R R35|09|22|X|3.8 V6 Biturbo:485,550,570,600:VR38
Murano|Murano|08|16|W|3.5 V6:256:VQ35`],
honda:["Honda","JP",`Jazz|Jazz II/III/IV|06|27|Y|1.2 i-VTEC:78:L12;1.4 i-VTEC:100:L13;1.3 i-VTEC:102:L13;1.5 e:HEV:109:LEB:H
Civic|Civic VIII/IX/X/XI|06|27|K|1.8 i-VTEC:140:R18;2.2 i-DTEC:140:N22:D;1.6 i-DTEC:120:N16D:D;1.0 VTEC Turbo:129:P10;1.5 VTEC Turbo:182:L15;2.0 e:HEV:184:LFA:H;2.0 Type R:201,310,320,329:K20
HRV|HR-V I/II/III|06|27|U|1.6 i-VTEC:124:R16;1.5 i-VTEC:130:L15;1.6 i-DTEC:120:N16D:D;1.5 e:HEV:131:LEB:H
CRV|CR-V III/IV/V/VI|06|27|E|2.2 i-DTEC:140,150:N22:D;1.6 i-DTEC:120,160:N16D:D;1.5 VTEC Turbo:173,193:L15;2.0 e:HEV:184:LFA:H;2.0 e:PHEV:184:LFA:P
ZRV|ZR-V e:HEV|23|27|E|2.0 e:HEV:184:LFA:H
Accord|Accord VIII|06|15|B|2.0 i-VTEC:156:R20;2.2 i-DTEC:150,180:N22:D
Insight|Insight|09|14|B|1.3 IMA Hybrid:98:LDA:H
eNy1|e:Ny1|24|27|J|Électrique:204@68.4:EV-ENY:EV`],
mazda:["Mazda","JP",`Mazda2|Mazda 2|06|27|C|1.3 essence:75,86:ZJ;1.5 Skyactiv-G:75,90,115:P5-VPS;1.5 Skyactiv-D:105:S5-DPTS:D;1.5 Hybrid:116:M15A:H
Mazda3|Mazda 3|06|27|K|1.6 essence:105:Z6;2.0 Skyactiv-G:120,122,150,165:PE-VPS;2.0 Skyactiv-X:180,186:SPCCI;2.2 Skyactiv-D:150:SH-VPTS:D
Mazda6|Mazda 6|06|24|B|2.0 Skyactiv-G:145,165:PE-VPS;2.5 Skyactiv-G:192:PY-VPS;2.2 Skyactiv-D:150,175,184:SH-VPTS:D
Mazda6e|Mazda 6e|25|27|H|Électrique:258@68.8,245@80:EV-MZ6:EV
CX3|CX-3|15|22|U|2.0 Skyactiv-G:121,150:PE-VPS;1.8 Skyactiv-D:115:S8-DPTS:D
CX30|CX-30|19|27|U|2.0 Skyactiv-G:122,150:PE-VPS;2.0 Skyactiv-X:186:SPCCI
CX5|CX-5|12|27|E|2.0 Skyactiv-G:165:PE-VPS;2.5 Skyactiv-G:194:PY-VPS;2.2 Skyactiv-D:150,175,184:SH-VPTS:D
CX60|CX-60|22|27|W|3.3 e-Skyactiv D:200,254:T3-VPT:D;2.5 PHEV:327:PY-VPS:P
CX80|CX-80|24|27|W|3.3 e-Skyactiv D:254:T3-VPT:D;2.5 PHEV:327:PY-VPS:P
MX5|MX-5 NB/NC/ND|06|27|R|1.8 essence:126:BP;2.0 essence:160:LF;1.5 Skyactiv-G:131:P5-VPS;2.0 Skyactiv-G:160,184:PE-VPS
MX30|MX-30|20|26|U|Électrique:143@35.5:EV-MX:EV;0.8 R-EV:170:RE-ROT:P`],
suzuki:["Suzuki","JP",`Swift|Swift III/IV/V|06|27|C|1.2 essence:92,94:M12;1.3 essence:92:M13;1.2 Dualjet:83,90:K12:H;1.0 Boosterjet:111:K10;1.4 Sport:140:K14;1.2 Mild Hybrid:82:Z12E:H
Ignis|Ignis|16|27|Y|1.2 Dualjet:83,90:K12:H
Baleno|Baleno|16|22|C|1.0 Boosterjet:111:K10;1.2 Dualjet:90:K12:H
Vitara|Vitara / Grand Vitara|06|27|U|1.6 essence:120:M16A;1.0 Boosterjet:111:K10;1.4 Boosterjet:140:K14;1.4 Boosterjet Hybrid:129:K14:H;1.5 Strong Hybrid:115:K15:H
SCross|S-Cross / SX4|06|27|E|1.6 essence:120:M16A;1.0 Boosterjet:111:K10;1.4 Boosterjet:140:K14;1.4 Hybrid:129:K14:H;1.5 Hybrid:115:K15:H;1.6 DDiS:120:D16:D
Jimny|Jimny III/IV/V|06|27|U|1.3 essence:85:M13;1.5 essence:102:K15
Across|Across|20|27|E|2.5 PHEV:306:A25A:P
Swace|Swace|20|27|T|1.8 Hybrid:122:2ZR:H
eVitara|e Vitara|25|27|J|Électrique:144@49,174@61,184@61:EV-EVT:EV`],
mitsubishi:["Mitsubishi","JP",`SpaceStar|Space Star|12|27|Y|1.0 MIVEC:71:3A9;1.2 MIVEC:80:3A9
ASX|ASX|10|27|U|1.6 MIVEC:117:4A9;2.0 MIVEC:150:4B11;1.8 DI-D:115,150:4N13:D;1.3 Turbo:140,158:HR1
EclipseCross|Eclipse Cross|17|27|E|1.5 MIVEC Turbo:163:4B40;2.2 DI-D:150:4N14:D;2.4 PHEV:188:4B12:P
Outlander|Outlander II/III/IV|06|27|S|2.0 DI-D:140:4N14:D;2.2 DI-D:150:4N14:D;2.4 PHEV:203,248,306:4B12:P
L200|L200|06|27|P|2.5 DI-D:136,178:4D56:D;2.2 DI-D:150,180:4N14:D;2.4 DI-D:154,181:4N15:D
Colt|Colt|06|13|C|1.1 essence:75:3A9;1.3 essence:95:4A9;1.5 DI-D:95:OM639:D
Pajero|Pajero|06|21|W|3.2 DI-D:170,190,200:4M41:D`],
subaru:["Subaru","JP",`Impreza|Impreza|06|27|K|1.5 essence:105:EL15;2.0 essence:150:EJ20;1.6i:114:FB16;2.0i e-Boxer:150:FB20:H
XV|XV / Crosstrek|12|27|U|1.6i:114:FB16;2.0i:150:FB20;2.0i e-Boxer:150:FB20:H
Forester|Forester|06|27|E|2.0 essence:150,158:EJ20;2.0D:147:EE20:D;2.0i e-Boxer:150:FB20:H;2.5i:169:FB25
Outback|Outback|06|27|T|2.0D:150:EE20:D;2.5i:169,175:FB25;2.4 Turbo:260:FA24
Legacy|Legacy|06|19|B|2.0D:150:EE20:D;2.5i:167:EJ25
Solterra|Solterra|22|27|J|Électrique:218@71.4,343@71.4:1YM:EV
BRZ|BRZ|12|27|X|2.0 Boxer:200:FA20;2.4 Boxer:234:FA24
WRX|WRX / STI|06|21|X|2.5 Turbo:230,265,300:EJ25`],
hyundai:["Hyundai","KR",`i10|i10 I/II/III|08|27|Y|1.0 MPi:67:G3L;1.2 MPi:84,87:G4LA;1.0 T-GDi:90,100:G3L
i20|i20 I/II/III|08|27|C|1.2 MPi:78,84:G4LA;1.4 CRDi:75,90:D4FC:D;1.0 T-GDi:100,120:G3L;1.0 T-GDi MHEV:100,120:G3L:H;1.0 T-GDi N:204:G3L
i30|i30 I/II/III|07|27|K|1.4 essence:109:G4FA;1.6 CRDi:115,128,136:D4FB:D;1.0 T-GDi:120:G3L;1.4 T-GDi:140:G4L;1.5 T-GDi:160:G4L;@A;2.0 T-GDi N:250,275,280:G4KH
i40|i40|11|19|B|1.7 CRDi:115,136,141:D4FD:D;2.0 GDi:177:G4NC
Bayon|Bayon|21|27|U|1.2 MPi:84:G4LA;1.0 T-GDi:100:G3L;1.0 T-GDi MHEV:120:G3L:H
Kona|Kona I/II|17|27|U|1.0 T-GDi:120:G3L;1.6 T-GDi:177:G4FJ;1.6 T-GDi:150,198:G4FT;@A;1.6 Hybrid:141:G4LE:H;Électrique:136@39.2,204@64,156@48.4,218@65.4:EM16:EV
Tucson|Tucson I/II/III/IV|06|27|E|2.0 CRDi:136,140,185:D4EA:D;@x;1.6 T-GDi MHEV:150:G4FT:H;@y;@z;@A;1.6 CRDi MHEV:136:D4FE:H
SantaFe|Santa Fe II/III/IV/V|06|27|W|2.2 CRDi:150,197,200,202:D4HB:D;1.6 T-GDi Hybrid:230,239:G4FT:H;1.6 T-GDi PHEV:265,288:G4FT:P
Ioniq|Ioniq|16|22|K|1.6 Hybrid:141:G4LE:H;1.6 PHEV:141:G4LE:P;Électrique:136@38.3:EM16:EV
Ioniq5|Ioniq 5|21|27|J|Électrique:170@58,229@77.4,325@77.4,650@84:EM17:EV
Ioniq6|Ioniq 6|22|27|H|Électrique:151@53,229@77.4,325@77.4:EM17:EV
Ioniq9|Ioniq 9|25|27|J|Électrique:218@110.3,315@110.3,435@110.3:EM23:EV
Inster|Inster|24|27|Y|Électrique:97@42,115@49:EM16:EV
Nexo|Nexo|18|27|E|Électrique:163@1.56:EV-NEXO:EV
Staria|Staria|21|27|V|2.2 CRDi:177:D4HB:D;1.6 T-GDi Hybrid:230:G4FT:H
ix35|ix35 / ix20|10|19|E|1.6 GDi:135:G4FD;1.7 CRDi:115:D4FD:D;2.0 CRDi:136,184:D4EA:D`],
kia:["Kia","KR",`Picanto|Picanto I/II/III|06|27|Y|1.0 MPi:67:G3L;1.2 MPi:84:G4LA;1.0 T-GDi:100:G3L
Rio|Rio II/III/IV|06|27|C|1.2 MPi:84:G4LA;1.4 CRDi:90:D4FC:D;1.0 T-GDi:100,120:G3L;1.0 T-GDi MHEV:100,120:G3L:H
Ceed|Ceed / ProCeed / XCeed|06|27|K|1.4 essence:109:G4FA;1.6 CRDi:115,128,136:D4FB:D;1.0 T-GDi:120:G3L;1.4 T-GDi:140:G4L;1.5 T-GDi:160:G4L;@A;1.6 PHEV:141:G4LE:P;2.0 T-GDi GT:204:G4KH
Stonic|Stonic|17|27|U|1.0 T-GDi:100,120:G3L;1.0 T-GDi MHEV:100,120:G3L:H;1.4 MPi:100:G4LC
Niro|Niro I/II|16|27|E|1.6 Hybrid:141:G4LE:H;1.6 PHEV:141,183:G4LE:P;Électrique:204@64,204@64.8:EM16:EV
Sportage|Sportage II/III/IV/V|06|27|E|2.0 CRDi:136,140,184:D4EA:D;@x;1.6 T-GDi MHEV:150:G4FT:H;@y;@z;1.6 CRDi MHEV:136:D4FE:H
Sorento|Sorento II/III/IV|06|27|W|2.2 CRDi:197,200,202:D4HB:D;1.6 T-GDi Hybrid:230:G4FT:H;1.6 T-GDi PHEV:265:G4FT:P
EV3|EV3|24|27|J|Électrique:204@58.3,204@81.4:EM16:EV
EV4|EV4|25|27|H|Électrique:170@58.3,204@81.4:EM16:EV
EV5|EV5|25|27|J|Électrique:218@81.4:EM16:EV
EV6|EV6|21|27|J|Électrique:170@58,229@77.4,325@77.4,585@77.4,650@84:EM21:EV
EV9|EV9|23|27|J|Électrique:204@99.8,385@99.8,508@99.8:EM23:EV
Stinger|Stinger|17|23|Z|2.0 T-GDi:247,255:G4KL;3.3 T-GDi GT:370:G6DP
Venga|Venga|09|19|M|1.4 essence:90:G4FA;1.6 CRDi:115,128:D4FB:D
Soul|Soul|09|19|U|1.6 CRDi:128:D4FB:D;1.6 GDi:132:G4FD;Électrique:110@27,204@64:EM16:EV
Optima|Optima|10|20|B|1.7 CRDi:136,141:D4FD:D;2.0 T-GDi:245:G4KH
Carens|Carens|06|19|M|1.7 CRDi:115,136,141:D4FD:D;1.6 GDi:135:G4FD`],
genesis:["Genesis","KR",`G70|G70|21|27|B|2.0 T-GDi:245:G4KL;3.3 T-GDi:370:G6DP;2.2 CRDi:210:D4HC:D
G80|G80|21|27|Z|2.5 T-GDi:304:G4KN;3.5 T-GDi:380:G6DP;Électrique:370@87.2:EV-G80:EV
GV60|GV60|22|27|J|Électrique:229@77.4,318@77.4,490@77.4:EM17:EV
GV70|GV70|21|27|W|2.5 T-GDi:304:G4KN;2.2 CRDi:210:D4HC:D;Électrique:490@77.4:EV-GV70:EV
GV80|GV80|21|27|W|2.5 T-GDi:304:G4KN;3.5 T-GDi:380:G6DP;2.2 CRDi:210:D4HC:D`],
tesla:["Tesla","US",`ModelS|Model S|13|27|H|Électrique:382@85,670@100,750@100,1020@100:TS:EV
Model3|Model 3|17|27|H|Électrique:283@60,351@75,440@79,460@79,498@75,510@79:3D3:EV
ModelX|Model X|16|27|J|Électrique:525@100,670@100,1020@100:TX:EV
ModelY|Model Y|20|27|J|Électrique:299@60,440@79,534@79,510@75:3D3:EV
Cybertruck|Cybertruck|23|27|P|Électrique:600@123,845@123:CT:EV`],
volvo:["Volvo","SE",`S40|S40 / V50|06|12|B|1.6 essence:100:B4164;2.0 essence:145:B4204;1.6 D:110:D4164:D;2.0 D:136:D4204:D
S60|S60 I/II/III|06|27|B|2.0 T:203,240:B4204;@X;@Y;2.0 D3:136,150:D4204:D;2.0 D4:181,190:D4204:D;2.0 T8:405,455:B4204:P
S90|S90 / V90|16|27|Z|@Y;2.0 T8:405,455:B4204:P;2.0 D4:190:D4204:D;2.0 D5:235:D4204:D
V40|V40|12|19|K|1.6 T2:120:B4164;2.0 T4:180,190:B4204;2.0 D2:115,120:D4204:D;2.0 D3:150:D4204:D
V60|V60 I/II|10|27|T|2.0 T:203,240:B4204;@X;@Y;2.0 D3:136,163:D4204:D;2.0 D4:181,190:D4204:D;2.0 T6:340,350:B4204:P;@Z
V70|V70 / XC70|06|16|T|2.4 D5:185,205,215:D5244:D;2.0 T:203:B4204
XC40|XC40|17|27|E|1.5 T3:163:B3154;2.0 T4:190:B4204;@X;2.0 D3:150:D4204:D;2.0 D4:190:D4204:D;1.5 T5 PHEV:262:B3154:P;Électrique:231@69,252@82,408@82:EV-EX4:EV
XC60|XC60 I/II|08|27|W|2.4 D5:205,215,220:D5244:D;@X;@Y;2.0 D4:181,190:D4204:D;2.0 T6:340,350:B4204:P;@Z
XC90|XC90 I/II|06|27|W|2.4 D5:185,200,225:D5244:D;@Y;2.0 B6:300:B4204:H;2.0 T8:400,405,455:B4204:P
EX30|EX30|23|27|J|Électrique:272@51,272@69,428@69:SEA:EV
EX90|EX90|24|27|J|Électrique:313@111,408@111,517@111:EV-EX9:EV
ES90|ES90|25|27|H|Électrique:333@111,453@111,680@111:EV-EX9:EV
C30|C30|06|13|C|1.6 essence:100:B4164;2.0 D:136:D4204:D`],
polestar:["Polestar","SE",`PS2|Polestar 2|20|27|H|Électrique:231@64,272@69,299@82,408@78,476@78:EV-PS2:EV
PS3|Polestar 3|24|27|J|Électrique:489@111,517@111:EV-PS3:EV
PS4|Polestar 4|24|27|N|Électrique:272@100,544@100:SEA:EV
PS5|Polestar 5|25|27|Z|Électrique:450@106,650@106,884@106:PPE:EV`],
porsche:["Porsche","DE",`911|911 997/991/992|06|27|X|3.6 Carrera:325,345:9A1;3.0 Carrera:370,385,394,450,480:9A2;3.6 GTS T-Hybrid:541:9A2:H;3.8 Turbo S:580,607,650,711:9A2
Cayman|718 Boxster / Cayman|06|27|X|2.7 essence:265:9A1;2.0 Turbo:300:9A2B;2.5 GTS:350,365:9A2B;4.0 GTS/GT4:400,420,500:9A1
Panamera|Panamera|09|27|Z|3.0 V6:330,353:CSZ;4.0 Turbo S:630,680:EA825;2.9 E-Hybrid:462,470:CSZ:P
Cayenne|Cayenne|06|27|W|3.0 V6:340,353:CWV;2.9 S:440,474:CSZ;4.0 Turbo GT:640,659:EA825;3.0 E-Hybrid:462,470:CWV:P
Macan|Macan / Macan Electric|14|27|W|2.0 Turbo:245,265:EA888;2.9 S GTS:354,380,440:CSZ;Électrique:360@100,408@100,476@100,639@100:PPE:EV
Taycan|Taycan|19|27|H|Électrique:408@79.2,435@93.4,476@93.4,530@93.4,598@93.4,680@93.4,761@93.4,1034@105:J1:EV`],
landrover:["Land Rover","GB",`Freelander|Freelander 2|06|14|E|2.2 TD4:150,160,190:224DT:D;3.2 i6:233:B6324
Evoque|Range Rover Evoque I/II|11|27|E|2.2 SD4:190:224DT:D;@U;2.0 D150:150:204DT:D;2.0 D165:163:204DT:D;2.0 D180:180:204DT:D;2.0 D200:204:204DT:D;@W
DiscoverySport|Discovery Sport|14|27|E|@U;2.0 D150:150:204DT:D;@V;@W
Discovery|Discovery 3/4/5|06|27|W|2.7 TDV6:190:276DT:D;3.0 SDV6:256,306:306DT:D;@V;3.0 D250:249:AJ200D:D;3.0 D300:300:AJ200D:D;3.0 P360:360:AJ300
Velar|Range Rover Velar|17|27|N|@U;2.0 D180:180:204DT:D;2.0 D200:204:204DT:D;3.0 D300:300:AJ200D:D;3.0 P400:400:AJ300;2.0 P400e:404:PT204:P
RangeRover|Range Rover III/IV/L460|06|27|W|3.6 TDV8:272:368DT:D;4.4 TDV8:313,339:448DT:D;3.0 TDV6:258,275:306DT:D;@V;3.0 D300:300:AJ200D:D;3.0 D350:350:AJ200D:D;4.4 P530:530:N63;3.0 P460e:460:AJ300:P;3.0 P550e:550:AJ300:P
RRSport|Range Rover Sport|06|27|W|2.7 TDV6:190:276DT:D;3.0 SDV6:256,292,306:306DT:D;@V;3.0 D300:300:AJ200D:D;3.0 D350:350:AJ200D:D;4.4 P635 SV:635:N63;3.0 P460e:460:AJ300:P
Defender|Defender / L663|06|27|W|2.4 TDCi:122:ZSD4:D;2.2 TDCi:122:ZSD4:D;2.0 P300:300:PT204;3.0 D200:200:AJ200D:D;3.0 D250:249:AJ200D:D;3.0 D300:300:AJ200D:D;3.0 P400:400:AJ300;5.0 P525 V8:525:AJ133`],
jaguar:["Jaguar","GB",`XE|XE|15|24|B|@U;2.0 D180:180:204DT:D
XF|XF I/II|08|24|Z|2.2 D:190,202:224DT:D;3.0 D:240,275,300:306DT:D;@U;3.0 D300:300:AJ200D:D
XJ|XJ|06|19|Z|3.0 TDV6:275:306DT:D;5.0 V8:385,510,550:AJ133
FType|F-Type|13|24|X|2.0 P300:300:PT204;3.0 V6:340,380,400:AJ126;5.0 V8 R:550,575:AJ133
FPace|F-Pace|16|27|W|@U;2.0 D163:163:204DT:D;2.0 D180:180:204DT:D;2.0 D204:204:204DT:D;3.0 D300:300:AJ200D:D;3.0 P400:400:AJ300;2.0 P400e:404:PT204:P;5.0 P550 SVR:550:AJ133
EPace|E-Pace|17|24|E|@U;2.0 D150:150:204DT:D;2.0 D180:180:204DT:D;@W
IPace|I-Pace|18|27|J|Électrique:400@90:EV-JLR:EV`],
fiat:["Fiat","IT",`500|500 / 500e|07|27|Y|1.2 Fire:69:169A4;0.9 TwinAir:85,105:312A2;1.0 FireFly Hybrid:70:GSE:H;1.3 MultiJet:95:552:D;Électrique:95@23.8,118@42:EV-500:EV
Panda|Panda II/III / Grande Panda|06|27|Y|1.2 Fire:60,69:169A4;0.9 TwinAir:85:312A2;1.0 FireFly Hybrid:70:GSE:H;1.3 MultiJet:75,80,95:552:D;@b;Électrique:113@44:EV-C3:EV
Punto|Punto / Grande Punto|06|18|C|1.2 Fire:65,69:169A4;@3;1.3 MultiJet:75,90,95:552:D;1.4 T-Jet:120,155:312A1
Tipo|Tipo / Egea|15|27|K|1.4 Fire:95:843A1;1.0 FireFly:100:GSE;1.4 T-Jet:120:312A1;1.3 MultiJet:95:552:D;@Q;1.5 Hybrid:130:GSE:H
500L|500L|12|22|M|@3;0.9 TwinAir:105:312A2;1.3 MultiJet:95:552:D;@Q
500X|500X|14|24|U|1.0 T3:120:GSE;1.3 T4:150,180:GSE;1.3 MultiJet:95:552:D;@Q;1.5 Hybrid:130:GSE:H
600|600 / 600e|23|27|U|@b;@i
Doblo|Doblò II/III|06|27|L|1.6 MultiJet:105,120:552:D;2.0 MultiJet:135:552:D;@a;@c;@h
Ducato|Ducato|06|27|G|2.3 MultiJet:120,140,160,180:F1AGL:D;2.2 MultiJet:120,140,180:F1AGL:D;Électrique:122@70,270@110:EV-DUC:EV
Scudo|Scudo|07|27|F|@c;@f;@h
Qubo|Qubo|08|19|L|@3;1.3 MultiJet:75,95:552:D
Bravo|Bravo|07|14|K|@3;1.4 T-Jet:120,150:312A1;1.6 MultiJet:105,120:552:D;2.0 MultiJet:165:552:D
Freemont|Freemont|11|16|S|2.0 MultiJet:140,170:552:D
Topolino|Topolino|23|27|Q|Électrique:8@5.5:AMI:EV`],
abarth:["Abarth","IT",`595|595 / 695|08|24|Y|1.4 T-Jet:135,145,160,165,180,190:312A1
124|124 Spider|16|20|R|1.4 MultiAir Turbo:140,170:312A1
500e|500e / 595e|23|27|Y|Électrique:155@42:EV-500A:EV
600e|600e|24|27|U|Électrique:240@54:EM0:EV`],
alfa:["Alfa Romeo","IT",`Mito|MiTo|08|18|C|@3;0.9 TwinAir:105:312A2;1.4 T-Jet:120,155,170:312A1;1.3 JTDm:95:552:D
Giulietta|Giulietta|10|20|K|1.4 TB:120,170:312A1;1.75 TBi:235,240:940B;1.6 JTDm:105,120:552:D;2.0 JTDm:140,150,175:552:D
Giulia|Giulia|16|27|B|@S;@T;2.9 V6 QV:510,520:690T
Stelvio|Stelvio|17|27|W|@S;2.2 JTDm:160,180,190,210:552:D;2.9 V6 QV:510:690T
Tonale|Tonale|22|27|E|@O;1.3 PHEV Q4:280:GSE:P;2.0 Turbo:268:GME;1.6 JTDm:130:552:D
Junior|Junior|24|27|U|1.2 Hybrid:136,156:EB2LTEDH:H;Électrique:156@54,240@54,280@54:EM0:EV
4C|4C|13|20|X|1.75 TBi:240:940B
159|159 / Brera|06|11|B|1.9 JTDM:120,150:939A:D;2.0 JTDM:136,170:939B:D;2.4 JTDM:200,210:939A:D`],
lancia:["Lancia","IT",`Ypsilon|Ypsilon III/IV|06|27|C|1.2 Fire:60,69:169A4;0.9 TwinAir:85:312A2;1.0 FireFly Hybrid:70:GSE:H;1.3 MultiJet:75,95:552:D;1.2 Turbo:100:EB2LTED;@b;Électrique:156@51:EM0:EV
Delta|Delta|08|14|K|1.4 T-Jet:120,140:312A1;1.6 MultiJet:120:552:D;2.0 MultiJet:165:552:D
Musa|Musa|06|12|M|@3;1.3 MultiJet:70,90:552:D
Thema|Thema|11|14|Z|3.0 V6 MultiJet:190,239:VM:D`],
jeep:["Jeep","US",`Renegade|Renegade|14|27|U|1.0 T3:120:GSE;1.3 T4:150,180:GSE;@Q;2.0 MultiJet:140,170:552:D;1.3 PHEV 4xe:190,240:GSE:P
Compass|Compass I/II|07|27|E|1.3 T4:130,150,180:GSE;@Q;2.0 MultiJet:140,170:552:D;1.3 PHEV 4xe:240:GSE:P;1.5 Hybrid:130:GSE:H
Cherokee|Cherokee KL|08|23|E|2.0 MultiJet:140,170:552:D;2.4 Tigershark:177:ED6
Wrangler|Wrangler JK/JL|06|27|W|2.8 CRD:177,200:VM:D;2.2 MultiJet:200:552:D;2.0 Turbo:272:EC1;2.0 PHEV 4xe:380:EC1:P
GrandCherokee|Grand Cherokee|06|27|W|3.0 CRD:218,241,250:VM:D;2.0 PHEV 4xe:380:EC1:P
Avenger|Avenger|23|27|U|1.2 Turbo:100:EB2LTED;@b;@i
Gladiator|Gladiator|20|27|P|3.0 V6 MultiJet:264:VM:D
WagoneerS|Wagoneer S|24|27|J|Électrique:600@100:EV-WGS:EV`],
mg:["MG","CN",`ZS|ZS / ZS EV|19|27|U|1.5 VTi:106:15S4C;1.0 T-GDi:111:10E4E;1.5 Hybrid+:194:MG3-HEV:H;Électrique:143@44.5,156@51,156@72:EV-ZS:EV
MG3|MG3 Hybrid+|24|27|C|1.5 Hybrid+:194:MG3-HEV:H
MG4|MG4|22|27|K|Électrique:170@51,204@64,245@77,435@64:EV-MG4:EV
MG5|MG5 EV|21|27|T|Électrique:156@50.3,177@61.1:EV-MG5:EV
HS|HS / EHS|18|27|E|1.5 T-GDi:162:15E4E;1.5 PHEV:258:15E4E:P;1.5 Hybrid+:194:MG3-HEV:H
Cyberster|Cyberster|24|27|R|Électrique:314@64,340@77,544@77:EV-CYB:EV
MarvelR|Marvel R|21|24|E|Électrique:180@70,288@70:EV-MVR:EV
S5|MG S5 EV|25|27|E|Électrique:170@49,231@64:EV-MGS5:EV`],
byd:["BYD","CN",`Atto3|Atto 3|22|27|E|Électrique:204@60.5:BYD:EV
Atto2|Atto 2|25|27|U|Électrique:177@51.1:BYD:EV
Dolphin|Dolphin / Surf|23|27|C|Électrique:95@44.9,176@60.4,204@60.4,88@30,115@43.2:BYD:EV
Seal|Seal|23|27|H|Électrique:313@82.5,530@82.5:BYD:EV
Sealion|Sealion 7|25|27|J|Électrique:313@82.5,530@82.5,570@91.3:BYD:EV
SealU|Seal U DM-i|24|27|E|1.5 DM-i:218,324:BYD-DMI:P
Seal6|Seal 6 DM-i|25|27|B|1.5 DM-i:184,238:BYD-DMI:P
Tang|Tang EV|23|27|W|Électrique:517@108.8:BYD:EV
Han|Han EV|23|27|Z|Électrique:517@85.4:BYD:EV`],
xpeng:["XPeng","CN",`G6|G6|24|27|J|Électrique:258@66,286@87.5,487@87.5:EV-XG6:EV
G9|G9|23|27|J|Électrique:313@98,551@98:EV-XG9:EV
P7|P7 / P7+|23|27|H|Électrique:276@86.2,473@86.2,505@86.2:EV-XP7:EV
X9|X9|25|27|V|Électrique:320@101.5:EV-X9:EV`],
nio:["NIO","CN",`ET5|ET5 / ET5T|23|27|H|Électrique:490@75,490@100:EV-NIO:EV
ET7|ET7|23|27|Z|Électrique:653@100:EV-NIO:EV
EL6|EL6 / ES6|23|27|J|Électrique:490@75,490@100:EV-NIO:EV
EL7|EL7 / ES7|23|27|J|Électrique:653@100:EV-NIO:EV
EL8|EL8 / ES8|23|27|W|Électrique:653@100,653@150:EV-NIO:EV`],
zeekr:["Zeekr","CN",`X|X|24|27|U|Électrique:272@66,428@66:SEA:EV
Z001|001|24|27|N|Électrique:272@100,544@100,580@100:SEA:EV
Z007|007|25|27|H|Électrique:422@75,646@100:SEA:EV
Z7X|7X|25|27|J|Électrique:421@75,646@100:SEA:EV`],
leapmotor:["Leapmotor","CN",`T03|T03|23|27|Y|Électrique:95@37.3,109@41.3:EV-LM:EV
C10|C10|24|27|J|Électrique:218@69.9:EV-LM:EV;1.5 EREV:218@28.4:RE-ROT:P
B10|B10|25|27|E|Électrique:218@67.1:EV-LM:EV
C01|C01|25|27|H|Électrique:272@90:EV-LM:EV`],
omoda:["Omoda","CN",`O5|5 / C5|24|27|N|1.6 T-GDi:147,185:SQR;1.5 T-GDi:156:SQR
OE5|E5|24|27|J|Électrique:204@61:EV-OM:EV
O7|7|25|27|E|1.6 T-GDi:147:SQR;1.5 PHEV:347:SQR:P
O9|9 / E9|25|27|W|Électrique:408@80:EV-OM9:EV`],
jaecoo:["Jaecoo","CN",`J7|7 / J7|24|27|E|1.6 T-GDi:147,185:SQR;1.5 PHEV:347:SQR:P
J8|8 / J8|25|27|W|1.5 PHEV:347,530:SQR:P
J5|5 / J5|25|27|U|1.5 T-GDi:147:SQR;Électrique:204@61:EV-JC:EV`],
ora:["Ora","CN",`O03|03 / Funky Cat|23|27|C|Électrique:171@48,171@63:EV-ORA:EV
O07|07 / Lightning Cat|24|27|H|Électrique:204@83.5,408@83.5:EV-ORA7:EV`],
lynk:["Lynk & Co","CN",`L01|01|21|27|E|1.5 PHEV:261,276:JLH:P;1.5 HEV:150:JLH:H
L02|02|24|27|N|Électrique:272@66:SEA:EV
L08|08|25|27|W|1.5 PHEV:280,544:JLH:P`],
chery:["Chery","CN",`Tiggo7|Tiggo 7 Pro|24|27|E|1.6 T-GDi:147,186:SQR;1.5 PHEV:347:SQR:P
Tiggo8|Tiggo 8 Pro|24|27|S|1.6 T-GDi:186:SQR;1.5 PHEV:347:SQR:P
Tiggo9|Tiggo 9|25|27|W|1.5 PHEV:347,530:SQR:P`],
gwm:["GWM / Haval","CN",`Jolion|Jolion|23|27|U|1.5 Turbo:143:GW4B15;1.5 HEV:190:GW4B15:H
H6|H6|24|27|E|1.5 Turbo:150:GW4B15;2.0 Turbo:204:GW4C20;1.5 PHEV:326:GW4B15:P
Wey05|Wey 05 / Coffee 01|24|27|W|2.0 PHEV:476:GW4C20:P
Poer|Poer / Wingle|24|27|P|2.0 Turbo Diesel:163:GW4D20:D`],
smart:["smart","DE",`fortwo|fortwo / forfour EQ|06|24|Y|1.0 essence:71,84:M132;0.8 cdi:45,54:OM660:D;Électrique:82@17.6:EV-FTW:EV
S1|#1 / #3|22|27|U|Électrique:272@49,272@66,428@66:SEA:EV
S5|#5|25|27|E|Électrique:360@76,360@100,646@100:SEA:EV`],
kgm:["KGM / SsangYong","KR",`Tivoli|Tivoli|15|27|U|1.6 e-XGi:128:G16;1.5 T-GDi:163:G15T;1.6 e-XDi:115,136:D16DT:D
Korando|Korando|06|27|E|2.0 e-XDi:175,181:D20DT:D;1.5 T-GDi:163:G15T;1.6 e-XDi:136:D16DT:D;Électrique:190@61.5:EV-KOR:EV
Torres|Torres|22|27|W|1.5 T-GDi:163:G15T;Électrique:207@73.4:EV-TOR:EV
Rexton|Rexton|06|27|W|2.0 e-XDi:155,181,202:D20DT:D;2.7 XDi:165,186:D27DT:D
Musso|Musso|18|27|P|2.2 e-XDi:181,202:D20DT:D;Électrique:207@73.4:EV-MUS:EV`],
isuzu:["Isuzu","JP",`DMax|D-Max|06|27|P|2.5 Ddi:136,163:4JK1:D;3.0 Ddi:163,190:4JJ1:D;1.9 Ddi:150,163:RZ4E:D
MUX|MU-X|21|27|W|1.9 Ddi:150:RZ4E:D;3.0 Ddi:190:4JJ1:D`],
iveco:["Iveco","IT",`Daily|Daily|06|27|G|2.3 F1A:106,126,136,156:F1A:D;3.0 F1C:140,160,180,210:F1C:D;Électrique:190@74,190@111:EV-DAY:EV`],
man:["MAN","DE",`TGE|TGE|17|27|G|2.0 TDI:102,140,177:DMZ:D;Électrique:136@35:EV-TGE:EV`],
chevrolet:["Chevrolet","US",`Spark|Spark|06|19|Y|0.8 essence:52:F8CV;1.0 essence:68:B10D;1.2 essence:82:B12D
Aveo|Aveo|06|14|C|1.2 essence:70,86:B12D;@3;2.0 VCDi:125,163:Z20:D
Cruze|Cruze|09|19|K|1.6 essence:113,124:F16D;1.4 Turbo:140,150:LE2;2.0 VCDi:125,150,163:Z20:D;@Q
Orlando|Orlando|11|19|M|1.8 essence:141:F18D;2.0 VCDi:130,163:Z20:D
Captiva|Captiva|06|18|S|2.0 VCDi:127,150,163,184:Z20:D;2.4 essence:136,167:LE5
Trax|Trax|13|19|U|1.6 essence:115:F16D;1.4 Turbo:140:LE2;1.7 CDTI:130:Z17:D
Volt|Volt / Ampera|11|16|K|1.4 EREV:150:LUU:P`],
cadillac:["Cadillac","US",`XT4|XT4|19|24|E|2.0 Turbo:237:LSY
XT5|XT5|17|24|W|3.6 V6:314:LGX;2.0 Turbo:237:LSY
Lyriq|Lyriq|23|27|J|Électrique:340@102,500@102:EV-ULT:EV
Escalade|Escalade|21|27|W|6.2 V8:426:L87;3.0 Diesel:281:LM2:D`],
lincoln:["Lincoln","US",`Corsair|Corsair|20|27|E|2.0 Turbo:250:EcoBoost;2.5 PHEV:266:BGCA:P
Aviator|Aviator|20|27|W|3.0 V6:400:EcoBoost35;3.0 PHEV:494:EcoBoost35:P
Navigator|Navigator|18|27|W|3.5 V6:450:EcoBoost35`],
dodge:["Dodge","US",`Hornet|Hornet|23|27|E|2.0 Turbo:272:GME;1.3 PHEV:288:GSE:P
Journey|Journey|08|20|S|2.0 CRD:140,170:VM:D;2.7 V6:185:EER
Charger|Charger|23|27|X|3.0 I6:420,550:DT;Électrique:496@100.5:EV-STLA:EV`],
ram:["Ram","US",`R1500|1500|19|27|P|3.0 I6:420,540:DT;3.0 Diesel:260:EXJ:D;5.7 V8:395:HEMI
REV|1500 REV / Ramcharger|25|27|P|Électrique:663@168:EV-STLA:EV;3.6 V6 EREV:663@92:RE-ROT:P`],
gmc:["GMC","US",`HummerEV|Hummer EV|23|27|P|Électrique:635@212,1000@212:EV-ULT:EV
Sierra|Sierra|19|27|P|6.2 V8:426:L87;3.0 Diesel:305:LZ0:D`],
chrysler:["Chrysler","US",`Pacifica|Pacifica|17|24|V|3.6 V6:291:ERC;3.6 PHEV:264:ERC:P
300C|300C|06|15|Z|3.0 CRD:218:VM:D;5.7 V8:340:HEMI`],
vauxhall:["Vauxhall","GB",`Corsa|Corsa|06|27|C|1.2 essence:70,75:A12;@a;@b;@c;@h
Astra|Astra|06|27|K|1.4 Turbo:125,140,150:A14;@a;@b;@c;@e;@i
Mokka|Mokka|12|27|U|1.4 Turbo:140:A14;@a;Électrique:136@50,156@54:ZKX:EV
Grandland|Grandland|17|27|E|@a;@b;@c;1.6 PHEV:225,300:EP6:P;@j`],
aiways:["Aiways","CN",`U5|U5|20|25|E|Électrique:204@63:EV-AIW:EV
U6|U6|22|25|N|Électrique:218@72:EV-AIW:EV`],
fisker:["Fisker","US",`Ocean|Ocean|23|25|J|Électrique:282@113,564@113:EV-OCN:EV`],
lucid:["Lucid","US",`Air|Air|24|27|H|Électrique:480@88,620@112,1234@118:EV-AIR:EV
Gravity|Gravity|25|27|J|Électrique:828@123:EV-GRV:EV`],
vinfast:["VinFast","VN",`VF6|VF 6|24|27|U|Électrique:177@59.6,204@59.6:EV-VF6:EV
VF7|VF 7|24|27|E|Électrique:204@75.3,354@75.3:EV-VF7:EV
VF8|VF 8|23|27|W|Électrique:354@87.7,408@87.7:EV-VF8:EV
VF9|VF 9|24|27|W|Électrique:408@123:EV-VF9:EV`],
hongqi:["Hongqi","CN",`EHS9|E-HS9|22|27|W|Électrique:435@99,551@120:EV-HQ9:EV
EH9|E-H9|24|27|Z|Électrique:394@111:EV-HQ9S:EV`],
maserati:["Maserati","IT",`Ghibli|Ghibli|13|24|Z|3.0 V6:330,350,410,430:F160;3.0 V6 Diesel:250,275:VM:D;2.0 Hybrid:330:GME:H
Levante|Levante|16|24|W|3.0 V6:350,430:F160;3.8 V8 Trofeo:550,580:F154;3.0 Diesel:275:VM:D
Grecale|Grecale|22|27|W|2.0 GT:300,330:GME:H;3.0 Trofeo:530:M156;Électrique:410@105:EV-GRC:EV
GranTurismo|GranTurismo / GranCabrio|08|27|X|4.2 V8:405,440,460:F136;3.0 Modena:490:M156;3.0 Trofeo:550:M156;Électrique:761@92.5:EV-GT:EV
MC20|MC20 / MCPura|21|27|X|3.0 Nettuno:630:M156`],
bentley:["Bentley","GB",`Continental|Continental GT / GTC|06|27|X|6.0 W12:560,608,635,659:W12;4.0 V8:507,528,550:EA825;4.0 V8 Hybrid:782:EA825:P
Bentayga|Bentayga|16|27|W|6.0 W12:608,635:W12;4.0 V8:550:EA825;3.0 V6 Hybrid:449,462,544:CWV:P
FlyingSpur|Flying Spur|06|27|Z|6.0 W12:560,625,635:W12;4.0 V8:507,550:EA825;4.0 V8 Hybrid:680:EA825:P`],
ferrari:["Ferrari","IT",`458|458 Italia / Spider|09|15|X|4.5 V8:570,605:F136
488|488 GTB / Pista|15|19|X|3.9 V8:670,720:F154
F8|F8 Tributo / Spider|19|23|X|3.9 V8:720:F154
812|812 Superfast / Competizione|17|24|X|6.5 V12:800,830:F140
Roma|Roma / Spider|20|27|X|3.9 V8:620,663:F154
296|296 GTB / GTS|22|27|X|3.0 V6 PHEV:830:F163:P
SF90|SF90 Stradale / Spider|20|27|X|4.0 V8 PHEV:1000:F154:P
Purosangue|Purosangue|23|27|W|6.5 V12:725:F140`],
lamborghini:["Lamborghini","IT",`Gallardo|Gallardo|06|13|X|5.0 V10:500,520,560:L500
Aventador|Aventador|11|22|X|6.5 V12:700,740,770,780:L539
Huracan|Huracán|14|24|X|5.2 V10:580,610,640:L520
Urus|Urus / SE|18|27|W|4.0 V8:650,666:CEH;4.0 V8 PHEV:800:CEH:P
Revuelto|Revuelto|23|27|X|6.5 V12 PHEV:1015:L539:P
Temerario|Temerario|25|27|X|4.0 V8 PHEV:920:CEH:P`],
aston:["Aston Martin","GB",`DB9|DB9 / Rapide|06|20|X|6.0 V12:450,477,517,558:AM11
Vantage|Vantage|06|27|X|4.3 V8:385,426:AM11;4.0 V8:510,550,665:M177
DB11|DB11|16|23|X|4.0 V8:510:M177;5.2 V12:608,639:AE31
DB12|DB12|23|27|X|4.0 V8:680:M177
DBX|DBX / DBX707|20|27|W|4.0 V8:550,707:M177`],
mclaren:["McLaren","GB",`MP4|MP4-12C / 650S|11|17|X|3.8 V8:600,650:M838
570|570S / 540C / 600LT|15|21|X|3.8 V8:540,570,600:M838
720S|720S / 750S / 765LT|17|27|X|4.0 V8:720,750,765:M840
Artura|Artura|22|27|X|3.0 V6 PHEV:680,700:M630:P
GT|GT|19|25|X|4.0 V8:620:M840`],
rolls:["Rolls-Royce","GB",`Phantom|Phantom VII/VIII|06|27|Z|6.75 V12:460,571:N73
Ghost|Ghost I/II|09|27|Z|6.6 V12:571,600:N74
Wraith|Wraith / Dawn|13|23|X|6.6 V12:624,632:N74
Cullinan|Cullinan / Series II|18|27|W|6.75 V12:571,600:N74
Spectre|Spectre|23|27|X|Électrique:585@102:EV-RR:EV`],
lotus:["Lotus","GB",`Evora|Evora / Exige|06|21|X|3.5 V6:276,350,400,430:2GR
Emira|Emira|22|27|X|2.0 Turbo:365:M139;3.5 V6:405:2GR
Eletre|Eletre|24|27|J|Électrique:612@112,918@112:SEA:EV
Emeya|Emeya|24|27|Z|Électrique:612@102,918@102:SEA:EV`],
lada:["Lada","RU",`Niva|Niva / Travel|06|27|U|1.6 essence:80,83:21213;1.7 essence:83:21214
Vesta|Vesta|15|27|B|1.6 essence:106,113:21129;1.8 essence:122:21179
Granta|Granta|11|27|C|1.6 essence:87,106:11186`],
daihatsu:["Daihatsu","JP",`Terios|Terios|06|27|U|1.3 essence:91:K3VE;1.5 essence:105:3SZ
Sirion|Sirion|06|13|Y|1.0 essence:70:1KR;1.3 essence:91:K3VE`],
proton:["Proton","MY",`X50|X50|22|27|U|1.5 Turbo:150,177:JLH
X70|X70|22|27|E|1.8 Turbo:184:JLE`],
perodua:["Perodua","MY",`Myvi|Myvi|06|27|C|1.3 essence:95:1NR;1.5 essence:103:2NR
Axia|Axia|14|27|Y|1.0 essence:67:1KR
Alza|Alza|09|27|M|1.5 essence:106:2NR`]
};
var FAULTS=[
["F-EB2-BELT","engine","peugeot,citroen,ds,opel,fiat,alfa,jeep,lancia,vauxhall","1.2 PureTech","rappel","critique",2013,2024,"Courroie humide 1.2 PureTech — dégradation, débris et colmatage de crépine","Bruit de courroie à froid, voyant pression huile rouge, débris noirs dans l'huile, perte de puissance, mode dégradé, risque de casse moteur et turbo.","Vérifier l'éligibilité VIN de la campagne Stellantis|Mesurer la largeur de courroie au gabarit constructeur|Déposer le carter et inspecter la crépine de pompe à huile|Contrôler la pression d'huile manométrique à chaud|Remplacer kit courroie + pompe + crépine, rinçage et vidange huile normée|Effacer adaptations et recontrôler","Kit courroie humide, pompe à huile, crépine, tendeur","P0016,P0011,P0521,P0341,P0087","Rappel Conso · Stellantis EB2","distribution,moteur,injection"],
["F-DV5-CHAIN","engine","peugeot,citroen,ds,opel,toyota,vauxhall","1.5 BlueHDi","campagne","eleve",2017,2023,"Chaîne d'arbres à cames 7 mm — allongement et rupture","Claquement métallique à froid, défaut corrélation vilo/AAC, calage décalé, démarrage difficile, casse moteur si rupture.","Contrôler jeu et allongement de chaîne AAC 7 mm|Vérifier référence kit renforcé 8 mm au VIN|Remplacer chaîne + tendeur + pignons|Reprendre le calage et effacer adaptations|Essai avec relevé de corrélation","Kit chaîne AAC 8 mm, tendeur, pignons","P0016,P0017,P0340,P0341","Campagne Stellantis DV5","distribution,moteur"],
["F-DV5-SCR","engine","peugeot,citroen,ds,opel,vauxhall","1.5 BlueHDi","rappel","eleve",2017,2025,"SCR AdBlue — cristallisation injecteur, pompe et capteurs NOx","Compte à rebours de non-redémarrage, voyant AdBlue, perte de puissance programmée, défaut rendement NOx.","Lire P20EE/P204F et compteurs SCR|Mesurer débit pompe et pression d'injection|Inspecter cristallisation injecteur et mélangeur|Remplacer selon campagne puis réinitialiser compteurs|Contrôler qualité AdBlue au réfractomètre","Pompe AdBlue, injecteur SCR, capteurs NOx","P20EE,P204F,P207F,P2201,P229F","Rappel Conso · Stellantis SCR","depol,injection"],
["F-DV6-TURBO","engine","peugeot,citroen,ds,opel,fiat,ford,mini,mazda,suzuki,volvo,vauxhall","1.6 HDi","panne","eleve",2006,2018,"1.6 HDi/TDCi DV6 — turbo encrassé et crépine d'alimentation colmatée","Sifflement, perte de puissance, fumée noire, casse turbo répétée, huile noircie très rapidement.","Contrôler la crépine d'alimentation d'huile du turbo|Vidange et rinçage circuit, remplacement crépine|Contrôler jeux et géométrie variable du turbo|Vérifier vanne EGR et FAP en aval|Huile 5W30 C2 et intervalle réduit","Turbo, crépine d'huile, durite, EGR, FAP","P0299,P0234,P2263,P0521","Retour terrain DV6 / TDCi","suralim,moteur,depol"],
["F-EP6-CHAIN","engine","peugeot,citroen,ds,opel,mini,bmw,vauxhall","1.6 PureTech","panne","eleve",2007,2023,"Chaîne EP6 / Prince — tendeur hydraulique et décalage de calage","Claquement métallique à froid, ralenti instable, ratés, voyant moteur, consommation d'huile.","Contrôler synchro vilo/AAC à l'oscilloscope|Inspecter tendeur, patins et guides|Remplacer kit chaîne complet référence révisée|Vérifier pression d'huile et déphaseur AAC|Contrôler consommation d'huile et segmentation","Kit chaîne, tendeur, patins, déphaseur","P0016,P0011,P0341,P0300,P0521","TSB PSA / BMW EP6 Prince","distribution,moteur,allumage"],
["F-EB2-HYB","engine","peugeot,citroen,ds,opel,fiat,alfa,jeep,lancia,vauxhall","1.2 Hybrid","tsb","moyen",2023,2027,"e-DCS6 — apprentissage boîte, à-coups et chaîne","À-coups au démarrage, hésitation 1↔2, broutage à chaud, bruit de chaîne à froid, voyant 48 V.","Lire adaptations et compteurs d'usure e-DCS6|Appliquer calibration TCU constructeur|Exécuter apprentissage d'embrayage|Contrôler huile de boîte et chaîne|Essai routier à froid et à chaud","Boîte e-DCS6, chaîne, TCU, ISG 48 V","P0700,P1750,P0A7F","TSB Stellantis e-DCS6","transmission,acoups,distribution,elec48"],
["F-PSA-SCREEN","brand","peugeot,citroen,ds,opel,vauxhall","","panne","moyen",2010,2027,"Tablette tactile — touches fantômes, délaminage et redémarrages","Écran qui clique seul, reboot en boucle, perte CarPlay/Android Auto, bulles sous la dalle, tactile inerte à chaud.","Relever version logicielle et journaux|Contrôler nappe LVDS, alimentation et masse|Appliquer mise à jour multimédia|Réinitialiser puis retester le tactile|Remplacer la dalle si persistant","Dalle tactile, nappe LVDS, calculateur multimédia","U0101,U0121,B1000","Retour terrain Stellantis","tablette,telematique,elec12"],
["F-PSA-KEY","brand","peugeot,citroen,ds,opel,vauxhall","","panne","moyen",2006,2027,"Keyless / BSI — non-détection de clé, démarrage refusé","Clé non détectée, démarrage impossible, ouverture aléatoire, verrouillage intempestif, voyant antidémarrage.","Contrôler pile de télécommande|Vérifier 12 V et chute au démarrage|Tester antennes BF et lecteur de secours|Contrôler interférences badge/téléphone/chargeur|Reprogrammer la clé selon procédure BSI","Pile, antennes BF, BSI, 12 V, transpondeur","B1000,U0100,P0562","Retour terrain Stellantis","cle,elec12,portes"],
["F-H5F-OIL","engine","renault,dacia,nissan","1.2 TCe","panne","critique",2012,2019,"1.2 TCe H5Ft — consommation d'huile, segmentation et casse moteur","Consommation >0,5 L/1000 km, fumée bleue, cliquetis, casse turbo, rayures de cylindres.","Mesurer consommation sur 1 000 km|Contrôler pression d'huile et crépine|Endoscopie cylindres (rayures, segments collés)|Vérifier éligibilité campagne moteur|Contrôler turbo et dépressurisation carter","Segments, pistons, turbo, PCV, crépine","P0301,P0521,P0299,P0016","Campagne Renault H5Ft / DIG-T","moteur,suralim,injection"],
["F-H5H-CHAIN","engine","renault,dacia,nissan,mercedes","1.3 TCe","tsb","eleve",2018,2025,"1.3 TCe H5Ht / M282 — chaîne, huile et GPF","Claquement à froid, voyant moteur, baisse de niveau, colmatage filtre à particules essence, ratés.","Contrôler synchro AAC/vilebrequin|Inspecter tendeur et guides|Mesurer consommation d'huile|Vérifier GPF et pression différentielle|Appliquer mise à jour logicielle moteur","Kit chaîne, tendeur, guides, GPF, PCV","P0016,P0420,P0299,P2002","TSB Alliance H5H / M282","distribution,moteur,depol"],
["F-K9K-EGR","engine","renault,dacia,nissan","1.5 dCi","campagne","eleve",2006,2024,"EGR et refroidisseur — encrassement, fuite de LDR","Perte de puissance bas régime, fumée noire, baisse du niveau LDR, vanne EGR bloquée, FAP colmaté.","Lire P0401 et position EGR consigne/réel|Mettre circuit LDR sous pression|Contrôler encrassement refroidisseur et mélangeur|Nettoyer ou remplacer puis réinitialiser|Vérifier impact FAP et dilution huile","Vanne EGR, refroidisseur, capteur, joints","P0401,P0402,P0490,P040B","Campagne Renault dCi K9K","depol,thermique,moteur"],
["F-RN-EDC","brand","renault,dacia,alpine","","tsb","moyen",2010,2027,"EDC / boîte multimode — à-coups, surchauffe et usure d'embrayage","Broutage au démarrage, à-coups 1↔2, message boîte chaude, patinage, passages brutaux.","Lire adaptations et température d'embrayage|Contrôler niveau et état d'huile de boîte|Appliquer mise à jour TCU et apprentissage|Contrôler embrayage, butée et actionneur|Essai à froid et à chaud","Embrayage EDC, mécatronique, TCU, butée","P0700,P1750,P0218","TSB Renault EDC / Getrag","transmission,acoups"],
["F-AMP-BMS","model","renault,nissan,dacia,alpine","R5,R4,TwingoE,Micra,A290,A390,ScenicE,MeganeE","tsb","moyen",2022,2027,"AmpR — BMS, estimation SOC, équilibrage et préconditionnement","Jauge imprécise, charge lente à froid, delta de cellules élevé, perte d'autonomie brutale.","Lire delta cellules, SOH et températures|Cycle de charge lente complet à 100 %|Appliquer mise à jour BMS|Réapprendre estimation SOC|Contrôler pompe LDR et préconditionnement","BMS, modules, sondes, pompe LDR","P0AA6,P0C00,U0111,P0AFA","TSB Renault AmpR","hv,autonomie,charge,thermique"],
["F-ZOE-OBC","model","renault","Zoe","campagne","eleve",2013,2024,"Chargeur embarqué Caméléon / Type 2 — échauffement","Charge AC interrompue, odeur de chaud, broches noircies, charge limitée à 7 kW au lieu de 22.","Inspecter broches véhicule et câble|Thermographie en charge AC|Contrôler codes chargeur embarqué|Remplacer connecteur / OBC selon campagne|Tester plusieurs bornes et câbles","Connecteur Type 2, OBC, faisceau HV","P0D11,P0C00,U0111","Campagne Renault Zoe","charge,hv,elec12"],
["F-SPR-BRAKE","model","dacia","Spring","rappel","critique",2021,2026,"Spring — servofrein électrique défaillant","Pédale dure, distance de freinage allongée, voyant freinage rouge, perte d'assistance intermittente.","Vérifier éligibilité VIN|Tester assistance et lire codes|Contrôler capteur de course de pédale|Remplacer servofrein selon campagne|Essai de freinage de validation","Servofrein électrique, capteur pédale, 12 V","C1365,P0562,U0121","Rappel Conso / Safety Gate","freinage,abs,elec12"],
["F-BIG-SPRING","model","dacia","Bigster,Duster","rappel","critique",2024,2027,"Ressorts arrière — risque de rupture","Claquement arrière sur bosses, véhicule penché, fissure visible, risque de perte de contrôle.","Vérifier VIN sur Rappel Conso / Safety Gate|Lever le véhicule roues arrière suspendues|Inspecter les deux ressorts|Remplacer ressorts + coupelles et butées|Serrer aux couples puis géométrie","Ressorts AR, coupelles, butées","","Rappel Conso / Safety Gate","train,geometrie"],
["F-EA211","engine","volkswagen,audi,skoda,seat,cupra","1.5 TSI","tsb","moyen",2017,2027,"EA211 evo — courroie, désactivation ACT et à-coups","Bruit de courroie, à-coups bas régime, voyant moteur, secousses à la réactivation des cylindres.","Contrôler état et tension de courroie crantée|Lire défauts de désactivation ACT|Vérifier consommation d'huile|Appliquer mise à jour logicielle moteur|Contrôler bougies et PCV","Courroie, tendeur, ACT, bougies, PCV","P0016,P0300,P0301,P0171","TSB VAG EA211 evo","distribution,acoups,moteur,allumage"],
["F-EA888","engine","volkswagen,audi,skoda,seat,cupra,porsche","2.0 TSI","panne","eleve",2006,2022,"EA888 — tendeur de chaîne et consommation d'huile","Claquement au démarrage à froid, ratés, baisse de niveau, décalage de calage, casse moteur.","Contrôler corrélation vilo/AAC oscilloscope|Inspecter tendeur (référence révisée)|Mesurer consommation sur 1 000 km|Contrôler PCV et segmentation|Remplacer kit chaîne et recaler","Kit chaîne, tendeur, PCV, segments","P0016,P0011,P0300,P0521","TSB VAG EA888","distribution,moteur,allumage"],
["F-EA288-SCR","engine","volkswagen,audi,skoda,seat,cupra","2.0 TDI","campagne","eleve",2008,2027,"EA288 / EA189 — SCR, capteurs NOx et pompe AdBlue","Voyant AdBlue, compte à rebours, défaut rendement NOx, perte de puissance, mode dégradé.","Lire P20EE et valeurs NOx amont/aval|Tester débit pompe AdBlue|Contrôler cristallisation injecteur|Appliquer mise à jour NOx et réinitialiser|Contrôler qualité AdBlue","Pompe AdBlue, injecteur, capteurs NOx","P20EE,P2201,P204F,P229F","Campagne VAG EA288 / EA189","depol,injection"],
["F-TDI-PD","engine","volkswagen,audi,skoda,seat","1.9 TDI","panne","eleve",2006,2012,"TDI injecteur-pompe — arbre à cames et poussoirs usés","Claquement fort, perte de puissance progressive, ratés, démarrage difficile, usure des poussoirs.","Contrôler usure AAC et poussoirs d'injecteurs|Vérifier jeu aux soupapes et culbuteurs|Remplacer AAC + poussoirs référence renforcée|Contrôler pression et qualité d'huile (505.01)|Reprendre calage et réglages injecteurs","Arbre à cames, poussoirs, injecteurs-pompes","P0201,P0300,P0087,P0016","Retour terrain TDI PD","moteur,distribution,injection"],
["F-VAG-DSG","brand","volkswagen,audi,skoda,seat,cupra","","tsb","eleve",2006,2027,"DSG DQ200 / DQ250 / DQ381 — mécatronique et huile","À-coups au démarrage, vitesses non engagées, patinage, boîte chaude, mode secours.","Lire codes TCU et adaptations|Contrôler niveau et état d'huile|Vérifier pression hydraulique mécatronique|Appliquer mise à jour TCU + apprentissage|Remplacer mécatronique si hors tolérance","Mécatronique, embrayages, huile DSG","P0700,P1750,P189C,P0218","TSB VAG DSG","transmission,acoups"],
["F-MEB-12V","model","volkswagen,audi,skoda,cupra,ford","ID3,ID4,ID5,ID7,IDBuzz,Enyaq,Elroq,Epiq,Born,Q4,Capri,Explorer,Tavascan,Tayron,Raval","campagne","eleve",2020,2027,"MEB — décharge 12 V et logiciel ICU/ICAS","Non démarrable après immobilisation, écrans qui redémarrent, perte de fonctions, 12 V à plat.","Mesurer courant de repos après veille complète|Contrôler SOH de la 12 V (Li-ion ou AGM)|Appliquer campagne logicielle ICU/ICAS|Remplacer la 12 V si dégradée|Contrôler DC-DC et stratégie de recharge","Batterie 12 V, DC-DC, ICAS, TCU","U0111,P0562,P0AA6,U0101","Campagne VW MEB","elec12,hv,telematique,tablette"],
["F-MEB-BRAKE","model","volkswagen,audi,skoda,cupra","ID3,ID4,ID5,ID7,Enyaq,Elroq,Born,Epiq,Q4,Tavascan","tsb","moyen",2020,2027,"MEB — régénératif et corrosion des disques arrière","Bruit au freinage, freinage arrière faible, à-coups en décélération, disques corrodés.","Contrôler épaisseur et voile des disques AR|Vérifier mobilité des étriers|Appliquer calibration régénératif|Nettoyer étriers et remplacer disques|Rodage puis essai","Disques AR, étriers, logiciel freinage","C1365","TSB VW MEB","freinage,abs,acoups"],
["F-PPE-800","model","audi,porsche,polestar","A6e,Q6,etronGT,Macan,Taycan,PS5","tsb","eleve",2019,2027,"PPE / J1 800 V — contacteurs DC, précharge et thermique","Claquement à la connexion, charge DC refusée, alerte HV, puissance limitée.","Lire codes contacteurs et précharge|Contrôler tension de précharge|Inspecter contacteurs DC et verrouillage|Appliquer mise à jour gestion de charge|Revalider sur borne 800 V","Contacteurs DC, précharge, BMS, OBC","P0AA6,P0D11,P0C00","TSB PPE / J1","charge,hv,thermique"],
["F-N47-CHAIN","engine","bmw,mini","2.0 Diesel","panne","eleve",2007,2024,"N47 / B47 — chaîne de distribution côté boîte de vitesses","Claquement à froid, bruit côté tablier, démarrage difficile, casse de chaîne destructrice.","Contrôler synchro AAC/vilebrequin|Écouter le bruit côté boîte|Déposer la boîte pour accès au kit|Remplacer chaîne + tendeur + patins complets|Contrôler guides et pompe à huile","Kit chaîne N47/B47, tendeur, patins","P0016,P0017,P0335,P0341","TSB BMW N47 / B47","distribution,moteur"],
["F-B47-EGR","model","bmw,mini","S3,X3,X1,S1,S5,X5,S4,X2,S7,S2","rappel","critique",2010,2022,"Refroidisseur EGR — fuite de LDR et risque d'incendie","Odeur de liquide chaud, fumée blanche, baisse du niveau LDR, risque d'inflammation des dépôts.","Vérifier éligibilité VIN campagne|Circuit sous pression et localisation fuite|Contrôler présence de LDR dans admission|Remplacer refroidisseur référence révisée|Contrôler FAP en aval","Refroidisseur EGR, joints, durites, FAP","P0401,P0402,P0217","Rappel BMW · NHTSA / KBA","depol,thermique,moteur"],
["F-BM-IDRIVE","brand","bmw,mini","","panne","moyen",2006,2027,"iDrive / CIC / NBT — écran noir, reboot et caméra perdue","Écran figé, redémarrages, perte CarPlay, caméra de recul absente, navigation perdue.","Relever version et journaux head unit|Contrôler alimentation et nappe vidéo|Appliquer mise à jour logicielle|Contrôler mémoire interne eMMC|Remplacer head unit si persistant","Head unit, nappe vidéo, mémoire, TCU","U0101,U0121,B1000","Retour terrain BMW","tablette,telematique,camera"],
["F-OM651","engine","mercedes","2.2 C220d","panne","eleve",2008,2021,"OM651 — chaîne, patins et injecteurs","Claquement à froid, bruit de distribution, ratés, démarrage difficile, injecteurs défaillants.","Contrôler allongement de chaîne et patins|Inspecter tendeur hydraulique|Remplacer kit complet|Contrôler injecteurs selon campagne VIN|Vérifier pression et qualité d'huile","Kit chaîne OM651, tendeur, patins, injecteurs","P0016,P0017,P0201,P0087","TSB Mercedes OM651","distribution,moteur,injection"],
["F-OM654-NOX","engine","mercedes","2.0 Diesel","campagne","eleve",2016,2027,"OM654 — capteurs NOx, injecteur AdBlue et compteurs SCR","Voyant AdBlue, compte à rebours, perte de puissance, défaut rendement SCR.","Lire valeurs capteurs NOx amont/aval|Contrôler cristallisation injecteur|Tester débit pompe|Remplacer puis réinitialiser compteurs|Contrôler qualité AdBlue","Capteurs NOx, injecteur AdBlue, pompe","P20EE,P2201,P204F","Campagne Mercedes OM654","depol,injection"],
["F-MB-48V","model","mercedes","ClasseA,ClasseB,ClasseC,ClasseE,GLA,GLB,GLC,GLE,CLA","campagne","eleve",2018,2027,"Alterno-démarreur 48 V / EQ Boost et DC-DC","Non-démarrage, voyant batterie, stop&start inopérant, perte d'assistance, à-coups.","Lire codes réseau 48 V et DC-DC|Contrôler tension et SOH batterie 48 V|Vérifier éligibilité campagne|Contrôler masses et faisceau|Appliquer mise à jour logicielle","Alterno-démarreur, batterie 48 V, DC-DC","P0562,U0111,P0A7F","Campagne Mercedes 48 V","elec48,elec12,acoups"],
["F-MB-MBUX","brand","mercedes,smart","","panne","moyen",2018,2027,"MBUX / Hyperscreen — tactile inopérant, reboot, assistant vocal","Écran noir, tactile inerte, assistant vocal indisponible, navigation perdue.","Relever version MBUX et journaux|Contrôler alimentation dalle et nappe|Appliquer mise à jour|Contrôler module télématique|Remplacer dalle si nécessaire","Dalle MBUX, télématique, nappe vidéo","U0101,U0121,B1000","Retour terrain Mercedes","tablette,telematique"],
["F-THETA","engine","hyundai,kia","1.6 T-GDi","tsb","eleve",2011,2023,"Theta / G4FJ — cliquetis LSPI et coussinets de bielle","Claquement sourd à chaud, limailles dans l'huile, perte de puissance, casse moteur.","Analyser l'huile (limailles)|Contrôler compteurs de cliquetis|Vérifier éligibilité campagne moteur|Contrôler pression d'huile|Huile normée anti-LSPI et intervalle réduit","Coussinets de bielle, pistons, pompe à huile","P0301,P0521,P0234,P0300","Campagne Hyundai/Kia Theta · NHTSA","moteur,injection,suralim"],
["F-ICCU","model","hyundai,kia,genesis","Ioniq5,Ioniq6,Ioniq9,EV3,EV4,EV5,EV6,EV9,GV60,GV70","rappel","critique",2021,2027,"ICCU E-GMP — chargeur intégré et DC-DC défaillants","Non-charge AC et DC, 12 V à plat, immobilisation, perte de V2L, voyant système électrique.","Lire codes ICCU et état DC-DC|Contrôler tension 12 V après repos|Vérifier éligibilité VIN campagne|Remplacer ICCU et 12 V selon procédure|Contrôler fusible HV et réinitialiser","ICCU, DC-DC, batterie 12 V, fusible HV","P1B77,P0AA6,U0111,P0562","Rappel Hyundai/Kia E-GMP · NHTSA","charge,elec12,hv"],
["F-KONA-BAT","model","hyundai","Kona,Ioniq","rappel","critique",2018,2022,"Batterie haute tension — cellules et risque d'incendie en charge","Odeur inhabituelle, perte d'autonomie brutale, alerte batterie, risque d'incendie véhicule éteint.","Vérifier éligibilité VIN campagne batterie|Lire delta cellules et températures|Appliquer limitation de charge provisoire|Remplacer modules ou pack selon campagne|Ne pas charger à 100 % avant intervention","Modules HV, BMS, contacteurs","P0AA6,P0AFA,U0111","Rappel Hyundai Kona / Ioniq EV","hv,charge,autonomie"],
["F-HK-DCT","brand","hyundai,kia","","tsb","moyen",2011,2027,"DCT7 / DCT6 hybride — à-coups et apprentissage d'embrayage","Broutage au démarrage, hésitation en reprise, à-coups à chaud, patinage.","Lire adaptations et température|Appliquer mise à jour TCU|Exécuter apprentissage constructeur|Contrôler huile et actionneur|Essai de validation","Embrayages DCT, actionneur, TCU","P0700,P1750,P0218","TSB Hyundai/Kia DCT","transmission,acoups"],
["F-TOY-PUMP","model","toyota,lexus","RAV4,Corolla,CHR,NX,UX,ES,Prius,Avensis","rappel","critique",2017,2021,"Pompe à carburant basse pression Denso — calage et non-démarrage","Calage en roulant, démarrage impossible, ralenti instable, perte de puissance soudaine.","Vérifier éligibilité VIN campagne pompe|Lire pression rail au démarrage|Contrôler relais et alimentation|Remplacer pompe BP référence révisée|Essai routier et recontrôle","Pompe carburant BP, relais, filtre","P0087,P0230,P0627","Rappel Toyota/Lexus Denso · NHTSA","injection,moteur"],
["F-TOY-HSD","engine","toyota,lexus,suzuki","2.5 Hybrid","tsb","moyen",2006,2027,"HSD — pompe à eau électrique d'onduleur et filtre HV","Voyant système hybride, surchauffe onduleur, perte de puissance, mode dégradé.","Lire codes onduleur et température|Contrôler débit pompe à eau électrique|Vérifier niveau et état du LDR onduleur|Nettoyer filtre de refroidissement HV|Remplacer pompe si débit insuffisant","Pompe à eau onduleur, LDR, filtre HV","P0A93,P0A7A,P0AA6","TSB Toyota HSD","thermique,hv,autonomie"],
["F-BZ4X-WHEEL","model","toyota,subaru","bZ4X,Solterra","rappel","critique",2022,2024,"Boulons de roue — desserrage et risque de perte de roue","Bruit de roue, vibration, risque de perte de roue dès les premiers kilomètres.","Vérifier éligibilité VIN campagne|Contrôler couple de serrage des boulons|Remplacer boulons référence révisée avec rondelle|Reprendre serrage au couple|Contrôle après 500 km","Boulons de roue, moyeu","C1365","Rappel Toyota bZ4X / Subaru Solterra","train,geometrie,acoups"],
["F-LEAF-SOH","model","nissan","Leaf","panne","eleve",2010,2026,"Leaf — dégradation accélérée du SOH et charge bridée","Perte d'autonomie importante, barres de capacité qui disparaissent, charge rapide bridée.","Lire SOH et nombre de charges rapides|Contrôler delta de cellules|Vérifier éligibilité garantie batterie|Contrôler thermique passive|Limiter charges rapides répétées","Modules batterie, BMS, chargeur","P0AA6,P0AFA,P0C00","Retour terrain / garantie Nissan Leaf","hv,autonomie,charge,thermique"],
["F-NIS-CVT","brand","nissan","","tsb","eleve",2006,2024,"CVT Xtronic JATCO — broutage, surchauffe et huile NS-3","Broutage à basse vitesse, perte de puissance, message transmission, surchauffe en côte.","Lire température et codes CVT|Contrôler état et niveau d'huile NS-3|Appliquer mise à jour TCU|Contrôler chaîne et poulies|Remplacer huile selon intervalle révisé","CVT, huile NS-3, échangeur, poulies","P0700,P1750,P0218","TSB Nissan Xtronic","transmission,acoups,thermique"],
["F-HON-DIL","engine","honda","1.5 VTEC Turbo","tsb","eleve",2016,2024,"1.5 VTEC Turbo — dilution d'huile par le carburant","Niveau d'huile qui monte, odeur d'essence, cliquetis, usure anormale, trajets courts à froid.","Contrôler niveau et odeur de l'huile|Appliquer mise à jour injection/thermique|Réduire intervalle de vidange en urbain froid|Contrôler thermostat et montée en température|Analyse d'huile si doute","Injecteurs, thermostat, huile moteur","P0128,P0172,P0521","TSB Honda 1.5T","injection,moteur,thermique"],
["F-MAZDA-D","engine","mazda","2.2 Skyactiv-D","panne","eleve",2012,2022,"Skyactiv-D 2.2 — calamine admission et dilution d'huile","Perte de puissance, fumée, niveau d'huile qui monte, FAP colmaté, calamine importante.","Lire charge de suie et régénérations|Endoscopie admission|Contrôler injecteurs et dilution|Décalaminage et remplacement FAP si nécessaire|Vidange rapprochée en urbain","Admission, EGR, FAP, injecteurs","P2002,P2463,P0401,P0521","Retour terrain Mazda Skyactiv-D","depol,moteur,injection"],
["F-FORD-WET","engine","ford","1.0 EcoBoost","panne","critique",2012,2023,"EcoBoost 1.0 — courroie humide et intrusion de LDR","Surchauffe, perte de LDR, fumée blanche, ratés après stationnement, casse moteur.","Contrôler état de courroie humide (débris, largeur)|Test de pression circuit de refroidissement|Endoscopie cylindres (intrusion LDR)|Remplacer kit courroie + pompe à eau|Contrôler joint de culasse et chemises","Courroie humide, pompe à eau, joint de culasse","P0300,P0301,P0217,P0016","TSB Ford EcoBoost","distribution,thermique,moteur"],
["F-FORD-EB","engine","ford","2.0 EcoBlue","tsb","critique",2016,2027,"2.0 EcoBlue — chaîne de distribution : 240 000 → 160 000 km","Claquement à froid, allongement de chaîne, décalage de calage, casse moteur.","Contrôler allongement et tendeur hydraulique|Écouter bruit à froid côté distribution|Vérifier pression et état d'huile|Appliquer intervalle révisé 160 000 km / 8 ans|Remplacer kit chaîne + tendeur + guides","Kit chaîne, tendeur hydraulique, guides","P0016,P0017,P0521,P0341","TSB Ford EcoBlue · révision d'intervalle","distribution,moteur"],
["F-KUGA-BAT","model","ford","Kuga","rappel","critique",2020,2022,"Kuga PHEV — batterie HV et risque d'incendie en charge","Odeur de chaud, fumée, véhicule qui ne démarre plus, alerte batterie HV.","Vérifier éligibilité VIN|Ne pas recharger avant intervention|Lire codes BMS et isolement HV|Remplacer modules ou pack selon campagne|Contrôler connecteur de charge","Pack batterie HV, BMS, contacteurs","P0AA6,P0AFA,U0111","Rappel Ford Kuga PHEV · Safety Gate","hv,charge"],
["F-FORD-PS","brand","ford","","tsb","eleve",2010,2023,"PowerShift DPS6 — broutage d'embrayage sec","Vibrations au démarrage, à-coups basse vitesse, patinage, mode secours, odeur d'embrayage.","Lire adaptations d'embrayage|Appliquer apprentissage et mise à jour TCU|Contrôler kit sec et fourchette|Remplacer kit si hors tolérance|Contrôler joints d'entrée de boîte","Kit embrayage, fourchette, TCU, joints","P0700,P1750,P0218","TSB Ford PowerShift · NHTSA","transmission,acoups"],
["F-TESLA-MCU","model","tesla","Model3,ModelY,ModelS,ModelX","rappel","eleve",2013,2023,"MCU — usure de la mémoire eMMC","Écran tactile noir, lenteurs extrêmes, perte caméra de recul, Bluetooth instable, reboot.","Lire journaux de redémarrage MCU|Contrôler santé eMMC en mode service|Vérifier éligibilité campagne MCU|Remplacer ou mettre à niveau le MCU|Revalider caméra et connectivité","MCU, mémoire eMMC","U0101,U0121","Rappel Tesla MCU · NHTSA","tablette,telematique,camera"],
["F-TESLA-PHANTOM","model","tesla","Model3,ModelY,ModelS,ModelX","campagne","eleve",2021,2027,"Freinage fantôme en Autopilot / ACC","Freinages intempestifs sans obstacle, désengagements ACC, alertes collision injustifiées.","Relever version logicielle et journaux|Contrôler propreté et calibration caméras|Appliquer mise à jour logicielle|Recalibrer après remplacement de pare-brise|Essai routier avec relevé","Caméras, calculateur ADAS","U0121,U0101,C1A00","Campagne Tesla · NHTSA","adas,camera,freinage"],
["F-VOLVO-BMS","model","volvo,polestar","EX30,EX90,ES90,PS2,PS3,PS4,XC40","rappel","eleve",2023,2027,"Logiciel BMS — surchauffe, limitation et charge bridée","Limitation de puissance, alerte batterie, charge bridée, perte d'autonomie.","Vérifier éligibilité VIN campagne logicielle|Lire températures et delta cellules|Appliquer mise à jour BMS|Contrôler boucle de refroidissement et pompe|Revalider charge DC","BMS, pompe LDR, modules, OBC","P0AA6,P0C00","Rappel Volvo EX30 · Safety Gate","hv,thermique,charge"],
["F-JLR-AIR","brand","landrover,jaguar","","panne","eleve",2006,2027,"Suspension pneumatique — fuites de coussins et compresseur","Véhicule affaissé après stationnement, défaut suspension, compresseur qui tourne en permanence.","Test de fuite au produit moussant|Contrôler temps de montée du compresseur|Lire capteurs de hauteur|Remplacer coussin / compresseur|Calibrer les hauteurs","Coussins, compresseur, capteurs, dessiccateur","C1A00,U0121,C2200","Retour terrain JLR","train,geometrie,elec12"],
["F-JLR-ING","engine","landrover,jaguar","2.0 D","campagne","eleve",2015,2024,"Ingenium diesel — chaîne de distribution et équilibrage","Claquement à froid, bruit côté boîte, voyant moteur, allongement de chaîne.","Contrôler allongement de chaîne|Inspecter tendeur et guides|Vérifier consommation d'huile|Remplacer kit chaîne selon TSB|Contrôler arbres d'équilibrage","Kit chaîne, tendeur, guides, équilibrage","P0016,P0017,P0341","TSB JLR Ingenium","distribution,moteur"],
["F-MG-12V","model","mg","MG4,ZS,MG3,HS,Cyberster,MG5,S5,MarvelR","campagne","eleve",2019,2027,"MG — décharge 12 V, DC-DC et écran figé","12 V à plat après 48 h, non démarrable, écrans figés, perte iSMART, reboot multimédia.","Mesurer courant de repos|Tester sortie du DC-DC|Appliquer mise à jour logicielle|Remplacer 12 V si SOH dégradé|Contrôler module télématique","DC-DC, batterie 12 V, télématique","U0111,P0562,U0101","Campagne MG","elec12,telematique,tablette"],
["F-BYD-CTB","model","byd","Seal,Sealion,Atto3,Dolphin,Atto2,Tang,Han","tsb","moyen",2022,2027,"Blade LFP / CTB — capteurs de cellule et équilibrage","Delta de cellules après charge rapide, charge plafonnée, SOC imprécis, autonomie incohérente.","Lire delta cellules et températures|Cycle lent complet d'équilibrage|Contrôler capteurs de cellule|Appliquer mise à jour BMS|Revalider charge DC et SOC","BMS, capteurs cellule, modules Blade","P0AA6,P0AFA,P0C00","TSB BYD Blade","hv,charge,autonomie"],
["F-MJT","engine","jeep,fiat,alfa,lancia,chevrolet","1.6 MultiJet","panne","eleve",2006,2022,"MultiJet / JTDm — injecteurs et FAP","Claquement, fumée, ratés, régénérations fréquentes, démarrage difficile, dilution d'huile.","Test débits de retour injecteurs|Banc injecteurs si hors tolérance|Contrôler ΔP FAP|Remplacer et coder injecteurs (IMA)|Contrôler qualité gazole et filtre","Injecteurs, FAP, pompe HP, rail","P0201,P0202,P2002,P0087","Retour terrain MultiJet / JTDm","injection,depol,moteur"],
["F-ALFA-ELEC","model","alfa","Giulia,Stelvio,Tonale,Junior,Giulietta","tsb","moyen",2010,2027,"Électronique de bord — 12 V, masses et défauts multiples","Défauts multiples au tableau de bord, démarrage aléatoire, direction assistée intermittente.","Contrôler SOH et tension de la 12 V|Vérifier masses (corrosion connue)|Lire défauts CAN|Appliquer mises à jour calculateurs|Contrôler faisceau de hayon","Batterie 12 V, masses, faisceau CAN, EPS","U0101,U0121,P0562,C1A00","TSB Alfa Romeo","elec12,geometrie,telematique"],
["F-TAKATA","brand","ALL","","rappel","critique",2006,2021,"Airbags Takata — générateur de gaz susceptible de rupture","Voyant airbag, campagne ouverte au VIN, risque de projection métallique au déploiement.","Vérifier impérativement éligibilité VIN|Ne pas désactiver sans procédure constructeur|Remplacer inflateur référence de campagne|Effacer défauts et contrôler voyant|Documenter l'intervention","Inflateur airbag conducteur/passager","","Rappel Takata · Rappel Conso / NHTSA","airbag,ceinture"],
["F-ADAS-CAL","brand","ALL","","tsb","moyen",2006,2027,"ADAS — recalibration caméra / radar après intervention","Défaut calibration, freinage intempestif, régulateur inopérant après pare-brise ou géométrie.","Lire défauts de calibration|Contrôler propreté et fixation support|Calibration statique puis dynamique|Contrôler géométrie et hauteur caisse|Documenter la calibration","Caméra pare-brise, radar, support","U0121,U0101,C1A00","TSB multi-constructeurs ADAS","adas,camera,geometrie"],
["F-EV-TRAP","brand","ALL","","campagne","eleve",2018,2027,"Trappe de charge — verrou, joints et infiltration d'eau","Verrou bloqué, eau dans la trappe, charge refusée par sécurité, connecteur oxydé.","Inspecter verrou, joints et évacuations|Contrôler actuateur et faisceau|Sécher et tester isolement|Appliquer campagne verrou / joints|Revalider charge AC et DC","Actuateur verrou, joints, connecteur","B1000,P0D11,P0AA6","Campagnes multi-constructeurs EV","charge,portes,carrosserie"],
["F-OTA-FAIL","brand","ALL","","tsb","moyen",2018,2027,"OTA — échec de mise à jour et retour atelier","Véhicule bloqué après OTA, fonctions perdues, écran figé, calculateurs incohérents.","Relever version et journaux OTA|Contrôler 12 V pendant mise à jour|Re-flasher selon procédure|Réinitialiser calculateurs concernés|Valider par essai complet","TCU, head unit, calculateurs, 12 V","U0101,U0121,P0562","TSB multi-constructeurs OTA","telematique,tablette,elec12"],
["F-12V","brand","ALL","","panne","eleve",2006,2027,"Batterie 12 V — décharge, courant de repos et masses","Non-démarrage après immobilisation, voyants multiples, écrans qui redémarrent, start&stop HS.","Mesurer courant de repos après veille|Contrôler SOH, capacité, tension|Tester alternateur / DC-DC en charge|Identifier parasite par fusibles|Nettoyer masses et remplacer","Batterie 12 V, alternateur, DC-DC, masses","P0562,U0111,U0101","Protocole atelier 12 V","elec12,telematique"],
["F-BRAKE","brand","ALL","","panne","moyen",2006,2027,"Freinage — disques, plaquettes et corrosion","Vibrations à la pédale, bruit de frottement, distance allongée, disques voilés ou corrodés.","Mesurer épaisseur et voile au comparateur|Contrôler état et montage plaquettes|Vérifier mobilité colonnettes et pistons|Contrôler liquide (humidité, échéance)|Remplacer par essieu et roder","Disques, plaquettes, étriers, liquide DOT","C1365","Protocole atelier freinage","freinage,train"],
["F-SRS","brand","ALL","","panne","critique",2006,2027,"SRS — connectique sous siège et prétensionneurs","Voyant airbag, détection d'occupant erratique, ceinture non verrouillée, défaut prétensionneur.","Lire défauts SRS et compteurs déploiement|Contrôler connecteurs jaunes sous siège|Mesurer résistance circuits (procédure)|Vérifier prétensionneurs et ancrages|Effacer sans shunt","Connectique SRS, prétensionneurs, occupancy","B1000,B0072,B0081","Protocole atelier SRS","airbag,ceinture,siege"],
["F-SUSP","brand","ALL","","panne","eleve",2006,2027,"Trains roulants — rotules, silentblocs, amortisseurs","Claquement sur bosses, tenue de route dégradée, bruit de roulement, usure pneus irrégulière.","Contrôler jeu rotules et biellettes|Inspecter silentblocs et berceau|Tester amortisseurs (rebond, fuite)|Écouter roulements en appui/délestage|Remplacer par paire puis géométrie","Rotules, silentblocs, amortisseurs, roulements","","Protocole atelier trains","train,geometrie,acoups"],
["F-SEAT","brand","ALL","","panne","moyen",2006,2027,"Sièges — réglages, rails, chauffage et nappe de présence","Réglage inopérant, siège qui bouge, voyant airbag passager, chauffage HS, mémoire perdue.","Lire défauts module siège et SRS|Tester moteurs, fins de course, alimentation|Contrôler jeu des rails et serrage|Vérifier nappe et résistance de chauffage|Calibrer les positions","Moteurs de siège, rails, nappe occupancy","B1000,B0072,B0081","Protocole atelier sièges","siege,airbag"],
["F-LIGHT","brand","ALL","","panne","info",2006,2027,"Éclairage — condensation, modules LED et commande BCM","Phare embué, LED partiellement éteinte, clignotement, erreur ampoule, feux AR inopérants.","Inspecter étanchéité et évents|Contrôler connecteurs et module LED|Vérifier alimentation, masses, 12 V|Lire défauts calculateur / BCM|Remplacer et calibrer si matriciel","Projecteur, module LED, connectique, BCM","B1000,U0100","Protocole atelier éclairage","eclairage,elec12,carrosserie"],
["F-DOOR","brand","ALL","","panne","moyen",2006,2027,"Ouvrants — serrures, actionneurs, hayon et infiltrations","Porte qui ne s'ouvre pas, hayon inopérant, eau dans l'habitacle, anti-pincement en défaut.","Lire défauts modules porte / hayon|Contrôler actionneurs et micro-contacts|Vérifier alimentation et masses|Inspecter joints, évents, évacuations|Tester déverrouillage de secours","Serrures, actionneurs, modules, joints","B1000,U0100","Protocole atelier ouvrants","portes,cle,carrosserie"],
["F-CLIM","brand","ALL","","panne","info",2006,2027,"Climatisation — compresseur, fuite et qualité d'air","Froid insuffisant, bruit de compresseur, odeur, buée persistante, consommation anormale.","Mesurer pressions HP/BP et charge|Recherche de fuite UV / électronique|Contrôler compresseur, embrayage, détendeur|Remplacer filtre habitacle, traiter évaporateur|Recharger selon norme et tester","Compresseur, détendeur, condenseur, filtre","P0530","Protocole atelier climatisation","thermique,carrosserie"]
];
var RULES=[
["DR-OIL","moteur","panne","eleve","Consommation d'huile — segmentation, PCV et joints de queues","Baisse de niveau, fumée bleue, dépôt sur bougies, blow-by.","Quantifier consommation sur 1 000 km|Contrôler séparateur d'huile et carter|Endoscopie cylindres|Mesurer compressions et blow-by|Contrôler joints de queues et turbo","Segments, PCV, joints de queues, turbo","P0300,P0521,P0171","ice"],
["DR-HEAD","moteur,thermique","panne","critique","Joint de culasse — intrusion de liquide de refroidissement","Surchauffe, LDR qui disparaît, fumée blanche persistante, mayonnaise.","Test de pression circuit à froid|Recherche de CO₂ au vase d'expansion|Endoscopie cylindres|Contrôle plan de joint et serrage|Analyse d'huile (glycol)","Joint de culasse, chemises, culasse","P0217,P0300,P0301","ice"],
["DR-CHAIN","distribution,moteur","tsb","eleve","Chaîne de distribution — allongement, tendeur et guides","Claquement métallique à froid, corrélation vilo/AAC, démarrage difficile.","Contrôler synchro à l'oscilloscope|Mesurer décalage de phase|Inspecter tendeur, patins, guides|Vérifier pression d'huile du tendeur|Remplacer kit complet et recaler","Kit chaîne, tendeur, patins, guides","P0016,P0017,P0011,P0335","chain"],
["DR-WET","distribution,moteur","rappel","critique","Courroie en bain d'huile — dégradation et colmatage crépine","Bruit de courroie, débris dans l'huile, voyant pression huile.","Mesurer largeur au gabarit|Déposer carter et inspecter crépine|Contrôler pression d'huile à chaud|Remplacer kit + pompe + crépine|Vidange huile strictement normée","Courroie humide, pompe à huile, crépine","P0016,P0521,P0087,P0341","wet"],
["DR-DRY","distribution","tsb","eleve","Courroie de distribution sèche — double échéance km et années","Bruit, fissures, usure des galets, risque de rupture.","Contrôler état, tension, alignement|Inspecter galets, tendeur, pompe à eau|Vérifier absence de fuite d'huile|Respecter km ET années|Remplacer kit complet + pompe à eau","Kit courroie, galets, tendeur, pompe à eau","P0016,P0017","dry"],
["DR-INJD","injection,moteur","panne","eleve","Injecteurs diesel — débits de retour et codage","Claquement, fumée, ratés, démarrage difficile, common rail.","Lire corrections de débit par cylindre|Test débits de retour à chaud et démarrage|Banc injecteurs si hors tolérance|Remplacer et coder (IMA/IQA)|Contrôler filtre et qualité carburant","Injecteurs, joints d'embase, filtre, rail","P0201,P0202,P0203,P0204,P0087","diesel"],
["DR-INJE","injection,allumage","panne","eleve","Injection directe essence — calamine admission et injecteurs","Ratés à froid, ralenti instable, cliquetis LSPI, calamine.","Lire corrections et compteurs de ratés|Endoscopie soupapes d'admission|Contrôler étanchéité injecteurs DI|Décalaminage puis réapprentissage|Vérifier huile anti-LSPI","Injecteurs DI, soupapes, joints, PCV","P0300,P0301,P0171,P0201","petrol"],
["DR-HP","injection","panne","critique","Pompe haute pression — pression rail insuffisante","Démarrage difficile, mode dégradé, à-coups en charge, calage.","Lire pression rail consigne/réel|Contrôler alimentation BP et filtre|Test débits de retour|Contrôler régulateur / vanne de dosage|Remplacer pompe HP et rincer si limailles","Pompe HP, régulateur, vanne, rail","P0087,P0088,P0191,P025A","ice"],
["DR-ALL","allumage","panne","moyen","Bougies / bobines essence — ratés d'allumage","À-coups, voyant clignotant, perte de puissance, surconsommation.","Lire compteurs de ratés par cylindre|Permuter bobines et bougies|Contrôler écartement, aspect, couple|Mesurer compressions si persistant|Respecter intervalle bougies","Bougies, bobines, faisceau","P0300,P0301,P0302,P0303","petrol"],
["DR-GLOW","allumage,elec12","panne","moyen","Préchauffage diesel — bougies et boîtier","Démarrage difficile à froid, fumée blanche, voyant préchauffage.","Contrôler résistance de chaque bougie|Tester boîtier / relais et alimentation|Vérifier 12 V au démarrage|Lire temps de préchauffage|Remplacer par jeu complet","Bougies de préchauffage, boîtier, relais","P0380,P0671,P0672,P0673","diesel"],
["DR-TURBO","suralim,moteur","panne","eleve","Turbo — géométrie variable, wastegate et fuites d'air","Sifflement, perte de puissance, mode dégradé, fumée.","Lire pression suralimentation consigne/réel|Tester actionneur GAV / wastegate|Recherche de fuite au générateur de fumée|Contrôler jeux et alimentation d'huile|Vérifier ΔP FAP en aval","Turbo, GAV, wastegate, durites","P0299,P0234,P2263,P00AF","turbo"],
["DR-EGR","depol,moteur","panne","eleve","EGR et refroidisseur — encrassement et fuite","Perte de puissance bas régime, fumée, LDR qui baisse.","Lire position EGR consigne/réel|Mettre circuit LDR sous pression|Contrôler encrassement refroidisseur|Nettoyer ou remplacer puis réinitialiser|Vérifier impact FAP","Vanne EGR, refroidisseur, capteur","P0401,P0402,P0490,P040B","egr"],
["DR-FAP","depol","panne","eleve","FAP / GPF — colmatage et régénérations incomplètes","Régénérations rapprochées, perte de puissance, dilution d'huile.","Lire charge de suie, cendres et ΔP|Compter régénérations et distance moyenne|Contrôler niveau et odeur d'huile|Régénération forcée puis essai long|Remplacer si irréversible","FAP/GPF, capteur ΔP, sondes","P2002,P2463,P246C,P242F","dpf"],
["DR-SCR","depol","campagne","eleve","SCR AdBlue — pompe, injecteur, capteurs NOx et qualité","Compte à rebours, voyant AdBlue, défaut rendement NOx.","Lire P20EE/P204F et compteurs|Mesurer débit pompe et pression|Inspecter cristallisation|Contrôler qualité au réfractomètre|Remplacer et réinitialiser","Pompe AdBlue, injecteur, capteurs NOx","P20EE,P204F,P207F,P2201","scr"],
["DR-AT","transmission,acoups","tsb","eleve","Boîte automatique — huile « à vie », adaptations et à-coups","À-coups, patinage, message boîte chaude.","Lire codes TCU, adaptations, température|Contrôler niveau ATF à température normée|Analyser huile (particules, odeur)|Appliquer mise à jour TCU puis apprentissage|Vidanger selon intervalle révisé","ATF, mécatronique, convertisseur","P0700,P1750,P0218","ice"],
["DR-DCT","transmission,acoups","tsb","moyen","DCT / e-DCS6 / DSG — usure et apprentissage","Compteurs d'usure élevés, à-coups à chaud, patinage.","Lire compteurs d'usure d'embrayage|Contrôler température et adaptations|Appliquer apprentissage constructeur|Contrôler huile et actionneur|Planifier remplacement si seuil atteint","Embrayages DCT, mécatronique, huile","P0700,P1750,P0218","dct"],
["DR-CLUT","transmission,acoups","panne","eleve","Embrayage / volant bi-masse — broutage et vibrations","Vibrations au démarrage, bruit de grelot au ralenti.","Essai routier à froid et à chaud|Contrôler jeu angulaire volant bi-masse|Contrôler course de commande|Mesurer usure disque et mécanisme|Remplacer kit + volant si hors tolérance","Kit embrayage, volant bi-masse, butée","P0700,P1750","ice"],
["DR-RED","transmission,acoups","tsb","moyen","Réducteur électrique — bruit, jeu et huile","Ronflement, claquement en décélération, à-coups.","Écouter en montée / décélération|Contrôler jeu et supports moteur|Vérifier état et niveau d'huile|Appliquer mise à jour gestion de couple|Remplacer huile selon intervalle révisé","Réducteur, huile, supports, cardans","P0A7A","ev"],
["DR-NVH","acoups,train","panne","moyen","Vibrations — moteur, transmission ou roues","Vibrations volant / siège, bruit sourd, clonc.","Qualifier la vibration (régime, vitesse, charge)|Contrôler supports moteur et boîte|Vérifier équilibrage et faux-rond|Contrôler cardans et rotules|Essai avec relevé vibratoire","Supports, cardans, roues, silentblocs","","all"],
["DR-BRAKE","freinage","panne","eleve","Freinage — disques, plaquettes, corrosion","Vibrations à la pédale, bruit, distance allongée.","Mesurer épaisseur et voile au comparateur|Contrôler état et montage plaquettes|Vérifier mobilité colonnettes et pistons|Contrôler liquide (humidité, échéance)|Remplacer par essieu et roder","Disques, plaquettes, étriers, liquide","C1365","all"],
["DR-EPB","freinage,elec12","panne","eleve","Frein de parking électrique — actuateurs et câbles","EPB ne serre / ne libère pas, voyant rouge.","Lire défauts EPB et courant actuateurs|Contrôler câbles et étriers arrière|Tester commande et alimentation|Remplacer actuateur puis réinitialiser|Essai de maintien en pente","Actuateurs EPB, câbles, étriers","C1365,C0561,P0562","all"],
["DR-ABS","abs,freinage","panne","eleve","ABS / ESP — capteur de roue, couronne et bloc","Voyant ABS/ESP, freinage bloquant une roue.","Lire vitesses de roue 4 canaux|Contrôler couronne / cible et entrefer|Vérifier faisceau (coupure, oxydation)|Contrôler bloc hydraulique et alimentation|Effacer puis essai","Capteurs ABS, couronnes, bloc","C1365,C0035,C0040,U0121","all"],
["DR-AIRBAG","airbag,ceinture","panne","critique","SRS — connectique sous siège et prétensionneurs","Voyant airbag, occupancy erratique, ceinture non verrouillée.","Lire défauts SRS et compteurs|Contrôler connecteurs jaunes sous siège|Mesurer résistance circuits (procédure)|Vérifier prétensionneurs et ancrages|Effacer sans shunt","Connectique SRS, prétensionneurs, occupancy","B1000,B0072,B0081","all"],
["DR-SEAT","siege,airbag","panne","moyen","Sièges — réglages, rails, nappe de présence","Réglage inopérant, voyant airbag passager, chauffage HS.","Lire défauts module siège|Tester moteurs et fins de course|Contrôler jeu des rails et serrage|Vérifier nappe et chauffage|Calibrer les positions","Moteurs de siège, rails, nappe","B1000,B0072","all"],
["DR-TRAIN","train,acoups","panne","eleve","Trains roulants — rotules, silentblocs, amortisseurs","Claquement sur bosses, tenue de route dégradée.","Contrôler jeu rotules à la pince|Inspecter silentblocs et berceau|Tester amortisseurs (rebond, fuite)|Écouter roulements|Remplacer par paire puis géométrie","Rotules, silentblocs, amortisseurs","","all"],
["DR-GEO","geometrie,train","panne","moyen","Géométrie / direction — parallélisme, chasse, capteur d'angle","Usure anormale pneus, volant décentré, véhicule qui tire.","Contrôler pressions et usure par plage|Mesurer parallélisme, carrossage, chasse|Vérifier hauteur de caisse et ressorts|Calibrer capteur d'angle volant|Contrôler crémaillère","Pneus, ressorts, crémaillère, capteur","C1A00,U0121,C1B00","all"],
["DR-DOOR","portes,cle","panne","moyen","Ouvrants — serrures, actionneurs, hayon","Porte qui ne s'ouvre pas, hayon inopérant.","Lire défauts modules de porte|Contrôler actionneurs et micro-contacts|Vérifier alimentation et masses|Lubrifier rails et anti-pincement|Tester déverrouillage de secours","Serrures, actionneurs, modules, rails","B1000,U0100","all"],
["DR-KEY","cle,elec12","panne","eleve","Clé / antidémarrage — non-reconnaissance","Clé non détectée, démarrage impossible, ouverture aléatoire.","Contrôler pile télécommande / carte|Mesurer 12 V repos et démarrage|Tester antennes BF et lecteur secours|Écarter interférences|Contrôler calculateur antidémarrage","Pile, antennes BF, transpondeur, BSI","B1000,U0100,P0562","all"],
["DR-12V","elec12,telematique","panne","eleve","Batterie 12 V — décharge, courant de repos, masses","Non-démarrage après immobilisation, voyants multiples.","Mesurer courant de repos après veille|Contrôler SOH, capacité, tension|Tester alternateur / DC-DC|Identifier parasite par fusibles|Nettoyer masses","Batterie 12 V, alternateur, DC-DC","P0562,U0111,U0101","all"],
["DR-48V","elec48,acoups","campagne","eleve","Réseau 48 V — batterie lithium, DC-DC, ISG","Stop&start inopérant, à-coups au redémarrage.","Lire codes réseau 48 V et DC-DC|Contrôler tension, SOH, équilibrage|Tester ISG et courroie|Vérifier DC-DC 48/12 V et masses|Appliquer mise à jour","Batterie 48 V, ISG, DC-DC, courroie","P0A7F,P0562,U0111","mhev"],
["DR-HVISO","hv","panne","critique","Isolement haute tension — défaut et coupure sécurité","Alerte isolement, immobilisation, refus de charge.","Lire défaut et valeur d'isolement|Mesurer au mégohmmètre (habilitation HV)|Isoler branches clim, chauffage, OBC, pack|Contrôler humidité connecteurs|Remplacer et revalider","Câblage HV, compresseur clim, chauffage HV","P0AA6,P0AFA,U0111","hv"],
["DR-HVCELL","hv,autonomie","panne","eleve","Batterie HV — SOH, delta de cellules, équilibrage","Perte d'autonomie, charge plafonnée, jauge incohérente.","Lire SOH, delta de tension, températures|Cycle de charge lente complet|Contrôler historique charges rapides|Appliquer mise à jour BMS et réapprendre SOC|Remplacer module si delta persiste","Modules, BMS, sondes, contacteurs","P0AA6,P0AFA,U0111","hv"],
["DR-AC","charge,hv","panne","eleve","Charge AC — OBC, câble mode 2, connecteur","Charge AC impossible ou interrompue, charge lente.","Lire codes OBC|Tester plusieurs bornes et autre câble|Contrôler résistances CP/PP|Inspecter et thermographier broches|Remplacer OBC ou connecteur","OBC, connecteur, câble mode 2","P0D11,P0C00,U0111","plug"],
["DR-DC","charge,hv,thermique","panne","moyen","Charge DC — puissance bridée et préconditionnement","Charge rapide lente, arrêt de charge à froid.","Lire historique thermique et température pack|Contrôler préconditionnement et boucle LDR|Tester plusieurs bornes DC|Vérifier verrouillage et contacteurs|Appliquer mise à jour","BMS, boucle LDR, contacteurs DC","P0C00,P0AA6,P0D11","plug"],
["DR-RANGE","autonomie,thermique","panne","moyen","Autonomie / consommation excessive — écart au réel","Autonomie réelle très inférieure à l'annonce.","Comparer consommation mesurée sur trajet témoin|Contrôler pressions, monte, usure pneus|Vérifier freins traînants|Contrôler pompe à chaleur et préconditionnement|Lire SOH et température pack","Pneus, étriers, pompe à chaleur, BMS","P0C00,P0AA6,C1365","all"],
["DR-THERM","thermique,moteur","panne","eleve","Refroidissement — thermostat, pompe à eau, ventilateur","Température instable, surchauffe en charge, chauffage faible.","Lire température LDR et consigne thermostat|Test de pression à froid|Contrôler pompe à eau et courroie|Tester ventilateur et commande|Purger et contrôler vase","Thermostat, pompe à eau, ventilateur","P0128,P0217,P0480,P00B7","ice"],
["DR-THERMEV","thermique,hv,autonomie","panne","moyen","Thermique EV — pompe à chaleur et boucle pack","Chauffage absent, autonomie hivernale effondrée.","Lire codes circuit thermique|Contrôler charge de fluide et compresseur|Tester vannes, échangeur, pompe LDR|Vérifier sondes pack et préconditionnement|Appliquer mise à jour","Pompe à chaleur, vannes, échangeur","P0C00,P0A7A","plug"],
["DR-CAM","camera,adas","panne","moyen","Caméras — buée, perte de signal, calibration","Image trouble, caméra de recul inopérante.","Contrôler étanchéité et buée|Vérifier alimentation, masse, liaison vidéo|Nettoyer optique et support|Calibrer après intervention|Remplacer si signal absent","Caméra, faisceau hayon, connecteur","U0121,U0101,B1000","all"],
["DR-ADAS","adas,camera,freinage","tsb","eleve","ADAS — radar, calibration, freinage intempestif","Freinages fantômes, régulateur qui se désengage.","Relever version et journaux ADAS|Contrôler propreté, fixation, alignement|Vérifier carrosserie et géométrie|Calibration statique puis dynamique|Contrôler cohérence caméra/radar","Radar, caméra, support, ADAS","U0121,U0101,C1A00","all"],
["DR-TEL","telematique,tablette,elec12","panne","moyen","Télématique / OTA — connexion, eSIM, services","Application déconnectée, OTA qui échoue.","Contrôler module (alimentation, antenne, eSIM)|Vérifier 12 V (coupures corrompent les OTA)|Lire journaux et version|Relancer ou re-flasher|Vérifier abonnement et réseau","TCU, antenne, eSIM, 12 V","U0101,U0121,P0562","all"],
["DR-SCREEN","tablette,telematique","panne","moyen","Écran / combiné — tactile fantôme, délaminage, reboot","Touches fantômes, écran noir, bulles, pixels morts.","Relever version et journaux|Contrôler nappe vidéo, alimentation, masse|Inspecter la dalle|Appliquer mise à jour puis réinitialiser|Remplacer la dalle si persistant","Dalle tactile, nappe LVDS, combiné","U0101,U0121,U0155","all"],
["DR-LIGHT","eclairage,elec12","panne","info","Éclairage — LED, condensation, modules","Phare embué, LED partiellement éteinte, clignotement.","Inspecter étanchéité et évents|Contrôler connecteurs et module LED|Vérifier alimentation et masses|Lire défauts calculateur|Remplacer et calibrer si matriciel","Projecteur, module LED, connectique","B1000,U0100","all"],
["DR-BODY","carrosserie,portes,elec12","panne","info","Carrosserie / étanchéité — infiltrations et corrosion","Humidité habitacle, buée persistante, connecteurs oxydés.","Localiser infiltration (arrosage, joints, évents)|Contrôler évacuations et toit ouvrant|Inspecter corrosion et soudures|Vérifier connecteurs zone humide|Traiter et sécuriser masses","Joints, évents, passe-câbles, connecteurs","B1000,U0101","all"],
["DR-HYBRID","hv,thermique,moteur","tsb","eleve","Système hybride — onduleur, LDR, isolement, 12 V","Voyant système hybride, surchauffe onduleur, perte de puissance.","Lire codes onduleur et températures|Contrôler débit pompe LDR et niveau|Vérifier isolement HV et connecteurs|Contrôler DC-DC et 12 V en mode READY|Nettoyer filtre HV","Onduleur, pompe LDR, DC-DC, filtre","P0A93,P0A7A,P0AA6,P0562","hv"]
];
var REVS=[
["RV-FORD-EB","ford","2\\.0 EcoBlue|YLC|BKF","Chaîne de distribution",240000,160000,120,96,"TSB Ford EcoBlue","Allongement de chaîne et usure du tendeur : 160 000 km / 8 ans."],
["RV-FORD-PUMP","ford","2\\.0 EcoBlue|YLC|BKF","Courroie de pompe à huile",240000,150000,120,96,"TSB Ford EcoBlue","Débris colmatant la crépine : remplacement avec la chaîne."],
["RV-FORD-ECO","ford","1\\.0 EcoBoost|B3CA|B7JA|B3CB","Courroie de distribution humide",240000,150000,120,72,"TSB Ford EcoBoost","Dégradation en bain d'huile : 150 000 km / 6 ans."],
["RV-PSA-BELT","peugeot,citroen,ds,opel,fiat,jeep,alfa,lancia,vauxhall","1\\.2 PureTech|EB2","Courroie de distribution humide",180000,100000,120,72,"Campagne Stellantis · Rappel Conso","Usure accélérée et colmatage crépine : 100 000 km / 6 ans."],
["RV-PSA-PUMP","peugeot,citroen,ds,opel,fiat,alfa,jeep,lancia","1\\.2 PureTech|EB2","Pompe à huile + crépine",180000,100000,120,72,"Campagne Stellantis","Remplacement systématique avec le kit courroie."],
["RV-PSA-DV5","peugeot,citroen,ds,opel,toyota,vauxhall","1\\.5 BlueHDi|DV5|1\\.5 D-4D","Chaîne AAC 7 → 8 mm",0,120000,0,96,"Campagne Stellantis DV5","Organe sans échéance : kit renforcé à 120 000 km."],
["RV-DV6","peugeot,citroen,ds,opel,fiat,ford,mini,mazda,suzuki,volvo","1\\.6 HDi|DV6|1\\.6 TDCi|1\\.6 D","Crépine d'alimentation turbo + vidange",30000,15000,24,12,"TSB DV6 / TDCi","Colmatage crépine entraînant la casse turbo : intervalle divisé par deux."],
["RV-PSA-ATF","peugeot,citroen,ds,opel,toyota","EAT6|EAT8|EP6|DW10","Huile de boîte EAT6 / EAT8",0,100000,0,96,"TSB Stellantis Aisin","Fin de l'huile « à vie » : 100 000 km / 8 ans."],
["RV-STA-48","peugeot,citroen,ds,opel,fiat,alfa,jeep,lancia","1\\.2 Hybrid|EB2LTEDH","Courroie d'accessoires + galets",0,90000,0,72,"TSB Stellantis e-DCS6","Contrôle ajouté à 90 000 km / 6 ans sur 48 V."],
["RV-RN-H5F","renault,dacia,nissan","1\\.2 TCe|H5F","Vidange huile + filtre",30000,15000,24,12,"Campagne Renault H5Ft","Consommation d'huile et dilution : intervalle divisé par deux."],
["RV-RN-K9K","renault,dacia,nissan","1\\.5 (Blue )?dCi|K9K","Kit distribution + pompe à eau",160000,120000,72,60,"Révision Renault dCi","Ruptures constatées : 120 000 km / 5 ans."],
["RV-H5H","renault,dacia,nissan,mercedes","1\\.3 TCe|H5H|M282","Vidange huile + filtre",30000,20000,24,12,"TSB Alliance H5H / M282","DI et GPF : huile normée, intervalle réduit en urbain."],
["RV-RN-EDC","renault,dacia,alpine","E-Tech|H4M|Multimode|EDC","Huile de boîte EDC / multimode",0,120000,0,96,"TSB Renault EDC","Vidange et contrôle d'usure d'embrayage."],
["RV-AMPR","renault,nissan,dacia,alpine","EV-R|6AK|5AM|EV-TWI|EV-A39","Mise à jour BMS + contrôle SOH",0,30000,0,24,"TSB AmpR","Mise à jour BMS et contrôle SOH tous 30 000 km / 2 ans."],
["RV-EA888","volkswagen,audi,skoda,seat,cupra,porsche","2\\.0 TSI|2\\.0 TFSI|CZP|DNN|DNF|EA888","Contrôle chaîne + tendeur",0,120000,0,96,"TSB VAG EA888","Organe « à vie » : contrôle d'allongement à 120 000 km."],
["RV-TDI-PD","volkswagen,audi,skoda,seat","1\\.9 TDI|BKD|BMS","Arbre à cames + poussoirs injecteurs",0,150000,0,120,"Retour terrain TDI PD","Usure AAC/poussoirs : contrôle et huile norme 505.01."],
["RV-DSG","volkswagen,audi,skoda,seat,cupra","DSG|DQ250|DQ381|2\\.0 TDI|2\\.0 TSI","Huile + filtre DSG",60000,60000,0,48,"TSB VAG DSG","Échéance calendaire ajoutée : 60 000 km ou 4 ans."],
["RV-DQ200","volkswagen,audi,skoda,seat,cupra","1\\.0 TSI|1\\.5 TSI|DKL|DPC","Huile mécatronique DQ200",0,120000,0,96,"TSB VAG DQ200","Annoncée sans entretien : vidange à 120 000 km."],
["RV-MEB12","volkswagen,audi,skoda,seat,cupra,ford","APP|MEB","Contrôle 12 V lithium",0,60000,0,48,"TSB VAG MEB+","SOH et connexions à 60 000 km / 4 ans."],
["RV-PPE","audi,porsche,polestar","PPE|J1","Liquide boucle 800 V",0,120000,0,96,"TSB PPE / J1","Remplacement du liquide 800 V : 120 000 km / 8 ans."],
["RV-N47","bmw,mini","B47|N47|B37|2\\.0 .*d|1\\.5 .*d","Contrôle chaîne de distribution",0,150000,0,120,"TSB BMW N47 / B47","Chaîne côté boîte : contrôle 150 000 km / 10 ans."],
["RV-ZF8","bmw,mini,landrover,jaguar","B48|B58|B47|B57|ZF8|8HP","Huile de boîte ZF 8HP",0,100000,0,96,"TSB ZF / BMW","Fin de l'huile « à vie » : 100 000 km / 8 ans."],
["RV-BMWPLUG","bmw,mini,toyota","B58|B48|M340|M40|Supra","Bougies d'allumage",60000,40000,0,48,"TSB BMW M Performance","Usage sportif : bougies 40 000 km."],
["RV-OM651","mercedes","OM651|2\\.2 .*d","Contrôle chaîne + patins",0,180000,0,120,"TSB Mercedes OM651","Usure des patins : contrôle 180 000 km."],
["RV-9G","mercedes","9G|OM654|M254|M256","Huile de boîte 9G-Tronic",0,100000,0,80,"TSB Mercedes 9G","ATF + filtre 100 000 km / 80 mois."],
["RV-MB48","mercedes","M254|M256|48","Contrôle 48 V + DC-DC",0,60000,0,48,"Campagne Mercedes 48 V","SOH et équilibrage à 60 000 km."],
["RV-THETA","hyundai,kia,genesis","1\\.6 T-GDi|2\\.0 T-GDi|G4FJ|G4KH|G4FT","Vidange huile + filtre",15000,7500,12,6,"Campagne Hyundai/Kia Theta","Usage sévère / LSPI : divisé par deux, huile anti-LSPI."],
["RV-HKDCT","hyundai,kia","DCT|G4LE|G4FT","Huile de boîte DCT",0,90000,0,72,"TSB Hyundai/Kia DCT","Annoncée sans entretien : 90 000 km / 6 ans."],
["RV-EGMP","hyundai,kia,genesis","EM17|EM21|EM23|EM16","Contrôle ICCU + V2L",0,60000,0,48,"Campagne E-GMP","ICCU et V2L ajoutés à 60 000 km / 4 ans."],
["RV-HSD","toyota,lexus,suzuki","Hybrid|HSD|A25A|M20A|2ZR|PHEV|Swace|Across","Contrôle pompe à eau onduleur",0,90000,0,120,"TSB Toyota HSD","Contrôle de débit ajouté à 90 000 km."],
["RV-HVFILT","toyota,lexus,honda","Hybrid|PHEV|HSD|e:HEV|e:PHEV","Nettoyage filtre batterie HV",0,30000,0,24,"TSB Toyota HSD","Encrassement du filtre HV : 30 000 km / 2 ans."],
["RV-HON15","honda","1\\.5 VTEC Turbo|L15|1\\.0 VTEC","Vidange huile + filtre",20000,10000,12,6,"TSB Honda dilution","Dilution en urbain froid : intervalle divisé par deux."],
["RV-MAZDA","mazda","Skyactiv-D|SH-VPTS|2\\.2","Vidange huile + filtre",20000,10000,12,6,"Retour terrain Skyactiv-D","Dilution par régénérations FAP en urbain."],
["RV-SUZ48","suzuki","Boosterjet Hybrid|K14|Dualjet|SHVS","Contrôle batterie lithium + ISG",0,60000,0,48,"TSB Suzuki SHVS","SOH et courroie ISG à 60 000 km."],
["RV-VOLVO","volvo","B4204|B3154|D4204|D5244","Kit distribution + pompe à eau",240000,160000,120,96,"Révision Volvo Drive-E / 5 cyl.","Ruptures constatées : 160 000 km / 8 ans."],
["RV-JLR","landrover,jaguar","PT204|PT15|204DT|Ingenium|224DT","Contrôle chaîne de distribution",0,150000,0,96,"TSB JLR Ingenium","Allongement : contrôle 150 000 km / 8 ans."],
["RV-JLRAIR","landrover,jaguar","","Dessiccateur suspension pneumatique",0,120000,0,96,"Protocole atelier JLR","Remplacement du dessiccateur de compresseur."],
["RV-NISCVT","nissan","CVT|Xtronic|e-POWER|KR15","Huile CVT NS-3",60000,40000,0,48,"TSB Nissan Xtronic","Usage urbain / charge : 40 000 km."],
["RV-MITPHEV","mitsubishi","PHEV|4B12","Contrôle pack HV + onduleur",0,60000,0,48,"TSB Mitsubishi PHEV","SOH et boucle onduleur à 60 000 km."],
["RV-SUB","subaru","e-Boxer|FB20|FB25|EJ","Vidange + contrôle CVT",15000,10000,12,12,"Protocole atelier Subaru","Usage sévère AWD : intervalle réduit."],
["RV-PDK","porsche","PDK|Carrera|9A2|CSZ","Huile de boîte PDK",0,80000,0,72,"TSB Porsche PDK","PDK + filtre 80 000 km / 6 ans."],
["RV-EVRED","ALL","Électrique|EV|APP|PPE|EM1|EM2|GEN5|J1|3D|EVA|MMA|ZKX|STLA|1YM|BYD|MEB|SEA|ULT","Huile de réducteur",0,120000,0,96,"TSB constructeurs EV","Réducteur « à vie » : vidange / contrôle 120 000 km / 8 ans."],
["RV-EVCOOL","ALL","Électrique|EV|APP|PPE|EM1|EM2|GEN5|J1|3D|EVA|MMA|ZKX|STLA|1YM|BYD|MEB|SEA|ULT","Liquide de refroidissement pack HV",0,120000,0,96,"TSB constructeurs EV","Circuit HV sans entretien : 120 000 km / 8 ans."],
["RV-EV12","ALL","Électrique|EV|APP|PPE|EM1|EM2|GEN5|3D|EVA|MMA|ZKX|STLA|1YM|BYD|MEB|SEA|ULT","Contrôle 12 V + DC-DC",0,30000,0,24,"Campagne / TSB EV","Décharge récurrente : SOH et DC-DC 30 000 km."],
["RV-EVBRAKE","ALL","Électrique|EV|Hybrid|PHEV|e:HEV|HSD","Nettoyage / graissage étriers",0,30000,0,24,"Protocole atelier EV / hybride","Faible sollicitation : corrosion, graissage annuel."],
["RV-GDI","ALL","TSI|TFSI|T-GDi|EcoBoost|PureTech|TCe|VTEC|Skyactiv-G|TGDi|Turbo","Bougies d'allumage (iridium inclus)",60000,40000,0,48,"TSB multi-constructeurs GDI turbo","DI turbo : bougies 40 000 km / 4 ans."],
["RV-DPF","ALL","BlueHDi|dCi|TDI|EcoBlue|CRDi|Skyactiv-D|DI-D|JTDm|MultiJet|D-4D|CDI|TDCi|Ddi|CRD","Nettoyage / contrôle FAP",120000,90000,0,72,"Protocole atelier diesel","Urbain : nettoyage préventif 90 000 km."],
["RV-ADBLUE","ALL","BlueHDi|TDI|EcoBlue|CRDi|CDI|SCR|dCi|MultiJet|D-4D","Filtre / injecteur AdBlue",120000,80000,0,60,"Campagnes SCR","Cristallisation : remplacement anticipé."],
["RV-BRAKE","ALL","","Liquide de frein DOT 4 / DOT 4 LV",60000,60000,24,24,"Protocole atelier · norme constructeur","60 000 km OU 24 mois, contrôle d'humidité annuel."],
["RV-CABIN","ALL","","Filtre d'habitacle charbon actif",30000,15000,24,12,"Protocole atelier · qualité d'air","Urbain / pollué : 15 000 km / 12 mois."],
["RV-ACC","ALL","","Courroie d'accessoires + galets",120000,90000,120,72,"Protocole atelier","Rupture entraînant la distribution : anticipé."],
["RV-AIR","ALL","","Filtre à air moteur",60000,40000,0,48,"Protocole atelier","Urbain / poussiéreux : remplacement anticipé."],
["RV-COOL","ALL","","Liquide de refroidissement moteur",120000,100000,120,60,"Protocole atelier · norme constructeur","Long-life : 100 000 km / 5 ans, contrôle du pH."],
["RV-4X4","ALL","4Motion|xDrive|4MATIC|quattro|AWD|4xe|ALL4|4Control|e-4ORCE|AllGrip","Huile ponts / boîte de transfert",0,90000,0,72,"Protocole atelier AWD","Transmission intégrale : 90 000 km."],
["RV-LCV","peugeot,citroen,ds,opel,fiat,renault,nissan,ford,volkswagen,mercedes,toyota,iveco,man,isuzu","Daily|Transit|Master|Trafic|Ducato|Boxer|Sprinter|Vito|Crafter","Vidange usage intensif + filtre gasoil",40000,20000,24,12,"Protocole atelier utilitaires","Charge, remorquage, urbain : intervalle divisé par deux."]
];
var DTC={P0011:["AAC A calage trop avancé","Chaîne allongée, déphaseur, pression huile","Calage, tendeur, VVT, pression"],
P0016:["Corrélation vilo / AAC A rangée 1","Chaîne ou courroie décalée, tendeur usé","Oscilloscope synchro, kit distribution"],
P0017:["Corrélation vilo / AAC B rangée 1","Décalage distribution, capteur AAC B","Calage et capteurs"],
P0087:["Pression rail trop basse","Pompe HP, filtre colmaté, injecteurs, crépine","Pression consigne/réel, débits retour"],
P0088:["Pression rail trop haute","Régulateur, vanne de dosage","Régulateur et consigne rail"],
P00AF:["Commande turbo performance","Actionneur GAV, wastegate, faisceau","Course actionneur, alimentation"],
P00B7:["Débit LDR insuffisant","Pompe à eau, thermostat, air circuit","Débit, purge, pompe"],
P0101:["Débitmètre MAF plage","MAF encrassé, fuite admission, PCV","MAF vs MAP, test fumée"],
P0128:["Température LDR sous seuil","Thermostat bloqué ouvert, sonde","Thermostat, montée en température"],
P0171:["Mélange trop pauvre rangée 1","Prise d'air, débitmètre, injecteurs","Test fumée, sonde O2"],
P0172:["Mélange trop riche rangée 1","Injecteur qui fuit, pression haute","Injecteurs, pression rail"],
P0191:["Capteur pression rail performance","Capteur rail, faisceau","Capteur vs manomètre"],
P0201:["Circuit injecteur cylindre 1","Injecteur, faisceau, calculateur","Résistance, débit retour"],
P0202:["Circuit injecteur cylindre 2","Injecteur, faisceau","Résistance, débit retour"],
P0203:["Circuit injecteur cylindre 3","Injecteur, faisceau","Résistance, débit retour"],
P0204:["Circuit injecteur cylindre 4","Injecteur, faisceau","Résistance, débit retour"],
P0217:["Surchauffe moteur","Pompe à eau, thermostat, joint de culasse","Pression circuit, pompe, ventilateur"],
P0218:["Huile boîte surchauffe","Niveau ATF, échangeur, usage intensif","Niveau, échangeur, adaptations"],
P0230:["Circuit primaire pompe carburant","Relais, alimentation, pompe BP","Relais, tension, masse"],
P0234:["Suralimentation excessive","Wastegate grippée, GAV, capteur","Actionneur turbo, MAP"],
P025A:["Commande module pompe carburant","Calculateur pompe, faisceau","Commande et alimentation"],
P0299:["Suralimentation insuffisante","Fuite durite, GAV, échangeur, EGR","Test fumée, GAV, consigne"],
P0300:["Ratés allumage multiples","Bougies, bobines, injecteurs, compression","Compteurs ratés, permutation"],
P0301:["Ratés cylindre 1","Bougie, bobine, injecteur, compression","Permutation, compression"],
P0302:["Ratés cylindre 2","Bougie, bobine, injecteur","Permutation, compression"],
P0303:["Ratés cylindre 3","Bougie, bobine, injecteur","Permutation, compression"],
P0335:["Capteur position vilebrequin","Capteur CKP, cible, faisceau","Signal CKP oscilloscope"],
P0340:["Capteur position AAC circuit","Capteur CMP, faisceau, calage","Signal CMP, alimentation"],
P0341:["Capteur AAC performance","Capteur CMP, chaîne allongée","Synchro vilo AAC"],
P0380:["Circuit bougies préchauffage","Relais boîtier, bougies, faisceau","Résistance et commande"],
P0401:["EGR débit insuffisant","Vanne encrassée, refroidisseur, ΔP","Position consigne/réel, nettoyage"],
P0402:["EGR débit excessif","Vanne bloquée ouverte, capteur","Étanchéité vanne fermée"],
P040B:["Capteur température EGR","Sonde EGR, faisceau","Températures, résistance"],
P0420:["Rendement catalyseur sous seuil","Catalyseur vieilli, sonde aval, fuite","Sondes, contre-pression"],
P0480:["Commande ventilateur","Relais, résistance, moteur","Commande et alimentation"],
P0490:["Commande EGR signal haut","Faisceau, vanne, calculateur","Alimentation commande"],
P0521:["Capteur pression huile performance","Niveau huile, crépine, pompe","Pression manométrique à chaud"],
P0530:["Capteur pression clim","Capteur, charge fluide, faisceau","Pression circuit clim"],
P0562:["Tension système basse","Batterie 12 V, alternateur DC-DC, masses","Charge et courant repos"],
P0627:["Commande pompe carburant ouvert","Relais, faisceau, pompe BP","Continuité et commande"],
P0671:["Bougie préchauffage cylindre 1","Bougie, boîtier, faisceau","Résistance bougie 1"],
P0672:["Bougie préchauffage cylindre 2","Bougie, boîtier","Résistance bougie 2"],
P0673:["Bougie préchauffage cylindre 3","Bougie, boîtier","Résistance bougie 3"],
P0700:["Commande boîte défaut signalé","TCU mécatronique","Codes TCU détaillés"],
P0741:["Convertisseur patinage excessif","Convertisseur, huile, lock-up","Température et adaptations"],
P0A7A:["Batterie onduleur performance","Modules, BMS, refroidissement","SOH, delta cellules"],
P0A7F:["Batterie hybride 48 V dégradation","Vieillissement modules, déséquilibre","Capacité et delta"],
P0A93:["Refroidissement onduleur","Pompe à eau électrique, LDR","Débit pompe, niveau LDR"],
P0AA6:["Isolement haute tension défaut","Câblage HV, clim, batterie, chauffage","Mégohmmètre par branche"],
P0AFA:["Batterie HV déséquilibre cellules","Module dégradé, BMS","Delta cellules, équilibrage"],
P0BBD:["Batterie HV déséquilibre important","Module dégradé, BMS","Delta cellules, équilibrage"],
P0C00:["Refroidissement batterie traction","Pompe LDR, échangeur, vanne, logiciel","Débit, températures, mise à jour"],
P0C76:["Chargeur embarqué circuit","OBC, alimentation, faisceau","Test AC et codes OBC"],
P0D0A:["Charge DC verrouillage","Verrou, capteur, faisceau","Test verrouillage"],
P0D11:["Chargeur embarqué performance","OBC, connecteur, câble, borne","Test AC multi-bornes"],
P0D8F:["Charge AC signal pilote","CP, câble, borne","Mesure CP / PP"],
P1750:["Boîte défaut mécanique hydraulique","Mécatronique, huile, embrayage","Adaptations, niveau, codes TCU"],
P189C:["Pression hydraulique boîte insuffisante","Pompe, accumulateur, fuite interne","Pression et niveau ATF"],
P1B77:["ICCU charge défaut interne","ICCU, DC-DC, fusible HV","Codes ICCU, 12 V, fusible"],
P2002:["FAP efficacité sous seuil","FAP colmaté, capteur ΔP","Charge suie, ΔP, régénération"],
P204F:["SCR performance rangée 1","Pompe injecteur AdBlue, qualité","Débit pompe, cristallisation"],
P207F:["Qualité réactif SCR insuffisante","AdBlue contaminé ou dilué","Réfractomètre, vidange"],
P2201:["Capteur NOx circuit plage","Capteur NOx, faisceau, module","Comparaison amont aval"],
P2263:["Turbo performance","GAV grippée, fuite, capteur","Actionneur et étanchéité"],
P229F:["Capteur NOx 2 performance","Capteur aval, faisceau","Valeurs et alimentation"],
P242F:["FAP restriction cendres","Accumulation de cendres","Charge cendres, remplacement"],
P2452:["Capteur ΔP FAP circuit","Capteur, tuyaux, faisceau","Pression vs manomètre"],
P2463:["FAP accumulation suie","Trajets courts, régénérations","Régénération forcée, dilution"],
P246C:["FAP restriction excessive","FAP colmaté irréversible","Remplacement, réinitialisation"],
U0073:["Bus CAN coupure","Faisceau, terminaison, calculateur","Oscilloscope CAN"],
U0100:["Perte communication ECM PCM","Faisceau CAN, alimentation","CAN, masses"],
U0101:["Perte communication moteur TCU","Faisceau CAN, alimentations","CAN, masses"],
U0111:["Perte communication batterie énergie","Faisceau, BMS, DC-DC, 12 V","Réseau, tension 12 V"],
U0121:["Perte communication ABS ADAS","Faisceau CAN, capteurs","CAN et calibration ADAS"],
U0155:["Perte communication combiné","Faisceau CAN, combiné","CAN et alimentation"],
B0072:["Circuit prétensionneur ceinture","Prétensionneur, connectique SRS","Résistance circuit procédure"],
B0081:["Capteur présence passager","Nappe occupancy, connectique","Nappe et connecteur"],
B1000:["Défaut module électronique bord","Module, alimentation, faisceau","Défauts module, alimentation"],
B1318:["Tension batterie basse module","12 V, masses, alternateur","Charge et courant repos"],
C0035:["Capteur vitesse roue AV gauche","Capteur ABS, couronne","Vitesses roue, cible"],
C0040:["Capteur vitesse roue AV droite","Capteur ABS, couronne","Vitesses roue, cible"],
C0561:["Frein parking défaut système","Actuateur, câbles, alimentation","Actuateurs et commande"],
C1365:["Freinage assistance régénératif","Servofrein, capteur pédale, logiciel","Assistance, calibration"],
C1A00:["ADAS suspension calibration requise","Caméra radar non calibré","Calibration constructeur"],
C1B00:["Capteur angle volant calibration","Capteur, colonne","Calibration capteur angle"],
C2200:["Suspension pneumatique pression","Compresseur, coussins, fuites","Fuite et temps de montée"]};
return{FUEL:FUEL,SEV:SEV,KIND:KIND,DOM:DOM,ENG:ENG,EVA:EVA,TQ:TQ,P:P,SEG:SEG,RAW:RAW,
FAULTS:FAULTS,RULES:RULES,REVS:REVS,DTC:DTC};
})();
