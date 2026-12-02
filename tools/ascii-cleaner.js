const fs = require('fs');

const file = process.argv[2] || 'app.js';
let content = fs.readFileSync(file, 'utf8');
const original = content;

// Remplacement de tous les caractères problématiques
content = content.replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-'); // Tous types de tirets -> tiret ASCII
content = content.replace(/[\u2018\u2019\u201A\u201B\u275B\u275C\u275D\u275E\u276E\u276F\u0060\u00B4\u02B9\u02BC\u02C8\u02CA\u02CB\u02CD\u0301\u0300\u0302\u0303\u0304\u0305\u0306\u0307\u0308\u0309\u030A\u030B\u030C\u030D\u030E\u030F\u0310\u0311\u0312\u0313\u0314\u0315\u0316\u0317\u0318\u0319\u031A\u031B\u031C\u031D\u031E\u031F\u0320\u0321\u0322\u0323\u0324\u0325\u0326\u0327\u0328\u0329\u032A\u032B\u032C\u032D\u032E\u032F\u0330\u0331\u0332\u0333\u0334\u0335\u0336\u0337\u0338\u0339\u033A\u033B\u033C\u033D\u033E\u033F\u0340\u0341\u0342\u0343\u0344\u0345\u0346\u0347\u0348\u0349\u034A\u034B\u034C\u034D\u034E\u034F\u0350\u0351\u0352\u0353\u0354\u0355\u0356\u0357\u0358\u0359\u035A\u035B\u035C\u035D\u035E\u035F\u0360\u0361\u0362\u0363\u0364\u0365\u0366\u0367\u0368\u0369\u036A\u036B\u036C\u036D\u036E\u036F]/g, "'"); // Apostrophes courbes -> apostrophe droite
content = content.replace(/[\u201C\u201D\u201E\u201F\u275F\u2760\u2761\u2762\u2763\u2764\u2765\u2766\u2767\u2768\u2769\u276A\u276B\u276C\u276D\u276E\u276F\u2770\u2771\u2772\u2773\u2774\u2775\u00AB\u00BB\u2039\u203A\u300C\u300D\u300E\u300F\u3010\u3011\u3014\u3015\u3016\u3017\u3018\u3019\u301A\u301B\uFE41\uFE42\uFE43\uFE44\uFF02\uFF07\uFF62\uFF63]/g, '"'); // Guillemets typographiques -> guillemets droits
content = content.replace(/\u00A0/g, ' '); // Espace insécable -> espace normal
content = content.replace(/\u2026/g, '...'); // Points de suspension unicode -> trois points
content = content.replace(/\u00B0/g, ' deg'); // Degré -> " deg"
content = content.replace(/\u00B7/g, '.'); // Point médian -> point
content = content.replace(/\u2019/g, "'"); // Apostrophe courbe fermante
content = content.replace(/\u2018/g, "'"); // Apostrophe courbe ouvrante
content = content.replace(/\u201C/g, '"'); // Guillemet courbe ouvrant
content = content.replace(/\u201D/g, '"'); // Guillemet courbe fermant
content = content.replace(/\u2013/g, '-'); // Tiret demi-cadratin
content = content.replace(/\u2014/g, '-'); // Tiret cadratin
content = content.replace(/\u2015/g, '-'); // Tiret de citation
content = content.replace(/\u2212/g, '-'); // Signe moins
content = content.replace(/\uFE58/g, '-'); // Petit tiret moins
content = content.replace(/\uFE63/g, '-'); // Petit tiret d'union
content = content.replace(/\uFF0D/g, '-'); // Tiret pleine chasse
content = content.replace(/\u00E9/g, 'e'); // é -> e
content = content.replace(/\u00E8/g, 'e'); // è -> e
content = content.replace(/\u00EA/g, 'e'); // ê -> e
content = content.replace(/\u00EB/g, 'e'); // ë -> e
content = content.replace(/\u00E0/g, 'a'); // à -> a
content = content.replace(/\u00E2/g, 'a'); // â -> a
content = content.replace(/\u00E4/g, 'a'); // ä -> a
content = content.replace(/\u00E7/g, 'c'); // ç -> c
content = content.replace(/\u00EE/g, 'i'); // î -> i
content = content.replace(/\u00EF/g, 'i'); // ï -> i
content = content.replace(/\u00F4/g, 'o'); // ô -> o
content = content.replace(/\u00F6/g, 'o'); // ö -> o
content = content.replace(/\u00F9/g, 'u'); // ù -> u
content = content.replace(/\u00FB/g, 'u'); // û -> u
content = content.replace(/\u00FC/g, 'u'); // ü -> u
content = content.replace(/\u00FF/g, 'y'); // ÿ -> y
content = content.replace(/\u00C9/g, 'E'); // É -> E
content = content.replace(/\u00C8/g, 'E'); // È -> E
content = content.replace(/\u00CA/g, 'E'); // Ê -> E
content = content.replace(/\u00CB/g, 'E'); // Ë -> E
content = content.replace(/\u00C0/g, 'A'); // À -> A
content = content.replace(/\u00C2/g, 'A'); // Â -> A
content = content.replace(/\u00C4/g, 'A'); // Ä -> A
content = content.replace(/\u00C7/g, 'C'); // Ç -> C
content = content.replace(/\u00CE/g, 'I'); // Î -> I
content = content.replace(/\u00CF/g, 'I'); // Ï -> I
content = content.replace(/\u00D4/g, 'O'); // Ô -> O
content = content.replace(/\u00D6/g, 'O'); // Ö -> O
content = content.replace(/\u00D9/g, 'U'); // Ù -> U
content = content.replace(/\u00DB/g, 'U'); // Û -> U
content = content.replace(/\u00DC/g, 'U'); // Ü -> U

fs.writeFileSync(file, content, 'utf8');

if (content !== original) {
  console.log('✓ Fichier nettoyé : ' + file);
  console.log('  Caractères remplacés : ' + (original.length - content.length + content.split('').filter((c, i) => c !== original[i]).length));
} else {
  console.log('✓ Aucun caractère problématique détecté dans ' + file);
}

// Vérification finale
const nonAscii = content.match(/[^\x00-\x7F]/g);
if (nonAscii) {
  console.error('✗ ATTENTION : ' + nonAscii.length + ' caractère(s) non-ASCII restant(s)');
  const unique = [...new Set(nonAscii)].map(c => c + ' (U+' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0') + ')');
  console.error('  Caractères : ' + unique.join(', '));
  process.exit(1);
} else {
  console.log('✓ Vérification : 100% ASCII pur');
}
