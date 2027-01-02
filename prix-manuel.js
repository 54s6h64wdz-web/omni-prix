// PRIX MANUELS — compléments à prix-omni.js, saisis à la main (Claude, à la demande de Mounir)
// Ce fichier est publié sur GitHub (dépôt omni-prix, à côté de prix-omni.js) et lu par Simultoo et le Simulateur smartphones.
// Il contient ce qu'OMNI ne trouve pas sur boutique.orange.fr : bonus reprise accessoires et grilles spéciales, ODR sans lien
// sur le site (Black Friday, iPhone + objets connectés…), ODR Orange des accessoires, bundles (prix d'un accessoire acheté avec
// un mobile), accessoires vendus en boutique mais absents du site, corrections de prix.
// Toutes les dates sont au format AAAA-MM-JJ, incluses. Une ligne dont la date de fin est passée est ignorée automatiquement.
// « modeles » / « declencheur » / « match » = expressions régulières testées sur « Marque Modèle » (ex. « Google Pixel 11 Pro XL 5G+ »).
// odrArchive : ODR terminées à garder dans l'historique de l'outil « ODR » de Simultoo (nom, type, montant, debut, fin, lien, cibles, conditions).
// lien: null = formulaire pas encore connu → la ligne s'affiche sans lien « formulaire ».
// articlesBoutique (03/12/2026) : EAN des articles maison (Zagg Ultra Eco, Configuration experte…) pour la douchette et les codes-barres de caisse.
// smartTv (03/12/2026) : prix des Smart TV Samsung (offres Livebox + Smart TV) saisis à la main, utilisés par Simultoo tant que le relevé TV d'OMNI est plus ancien.
// pack31 (05/12/2026) : articles du panneau 3+1 (4e accessoire à 1 € ou 19 €) avec leurs EAN, pour le badge « 3+1 » et la douchette du Simulateur smartphones.
// bonusReprise (07/12/2026) : grille du 03 au 16/12/2026 ; Sunset jusqu'au 05/01/2027. fraicheur (08/12/2026) : bonus du site comptés seulement si relevés au dernier passage d'OMNI ; fin de vie après 7 jours d'absence.
window.PRIX_MANUEL = {
 "format": 1,
 "majLe": "2027-01-02",
 "auteur": "Mounir (ajouts manuels, saisis par Claude)",
 "sources": [
  "Kit de com équipements Black Friday 2026 (DCGP, 06/11/2026) et ses 2 feuilles de calcul",
  "Bonus Black Friday 1re partie (10 au 18/11)",
  "Bonus Black Friday 2e partie (19/11 au 02/12/2026)",
  "Formulaire ODR Privilège Android Premium Orange (20101), push « Privilège Android 158 € » — photos de Mounir du 19/11/2026",
  "Formulaire ODR Privilège Android Orange (20074), push « Privilège Android 100 € » — photos de Mounir du 19/11/2026",
  "Formulaire ODR « Mobile Orange Merci » (20004), lu le 20/11/2026",
  "Formulaires ODR Objets connectés Orange, iPhone neuf et objets connectés Orange, Black Friday mobile Orange",
  "Prix des Smart TV Samsung (offres Livebox + Smart TV) et « Promotions sur des Smart TV Samsung (03/12/2026) », transmis par Mounir le 03/12/2026",
  "EAN des articles maison (étiquette Zagg Ultra Eco, Configuration experte mobile), transmis par Mounir le 03/12/2026",
  "Panneau 3+1 (articles à 1 € et à 19 € comme 4e accessoire, avec leurs EAN), transmis par Mounir le 05/12/2026",
  "Grille des bonus reprise du 03 au 16/12/2026 (et opération Sunset jusqu'au 05/01/2027), transmise par Mounir le 07/12/2026",
  "Grille des bonus reprise du 17/12/2026 au 05/01/2027 et bonus exceptionnel du 11/12/2026 au 05/01/2027, transmis par Mounir le 17/12/2026",
  "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
 ],
 "bonusReprise": {
  "seuils": {
   "Apple": 10,
   "Samsung": 1,
   "autres": 0,
   "reconditionne": 0,
   "montres": 0
  },
  "maxParPanier": 2,
  "regle": "1 bonus « smartphone » maximum par mobile acheté et mobile repris. Bonus accessoires et objets connectés : en boutique uniquement (grille seulement), seuls ou cumulables avec un bonus smartphone. v247/v248 — Fraîcheur : le bonus affiché sur orange.fr (prix-omni.js) compte si sa période « valable du … au … » couvre le jour même, même si la fiche n'est plus relevée ou si la grille suivante n'est pas arrivée ; sans période affichée, seulement si la fiche a été relevée au dernier passage d'OMNI (passage de moins de « fraicheur.omniMaxHeures »). Les lignes « mobiles » (grilles transmises par Mounir, avec leurs dates) confirment le bonus, ou le donnent quand la fiche n'est pas fraîche (mobile plus relevé). Site frais et grille différents : le montant le plus bas. Aucune source sûre : pas de bonus (« non confirmé ») — dans le doute, on annonce plus cher. « sansSeuil » : mobiles sans minimum de valeur pour le mobile repris — jamais pour un Samsung neuf (toujours un minimum), sauf exception écrite sur la grille officielle (« samsungNeuf »: true, ex. Galaxy A37 / A57 du 11/12/2026 au 05/01/2027).",
  "mobiles": [
   {
    "nom": "Bonus reprise Black Friday — reconditionnés",
    "montant": 50,
    "reconditionne": true,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "modeles": [
     "^Apple iPhone 13 mini\\b",
     "^Apple iPhone 13 Pro Max\\b",
     "^Apple iPhone 14( |$)(?!Pro|Plus)",
     "^Apple iPhone 14 Pro( |$)(?!Max)",
     "^Apple iPhone 14 Pro Max\\b",
     "^Apple iPhone 15 Pro( |$)(?!Max)",
     "^Apple iPhone 16( |$)(?!Pro|Plus|e)",
     "^Samsung Galaxy S23\\b(?! FE| Ultra| Plus)"
    ]
   },
   {
    "nom": "Bonus reprise 200 € — Pixel 11 Pro Fold, 11 Pro XL",
    "montant": 200,
    "reconditionne": false,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^Google Pixel 11 Pro Fold\\b",
     "^Google Pixel 11 Pro XL\\b"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Bonus reprise 150 € — Pixel 11 Pro, Find X10 Pro Max",
    "montant": 150,
    "reconditionne": false,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^Google Pixel 11 Pro(?!\\s*(Fold|XL))\\b",
     "^Oppo Find X10 Pro Max\\b"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Bonus reprise 100 € — edge 70, Signature, Signature 27, Xiaomi 18 Pro Max, Pixel 11",
    "montant": 100,
    "reconditionne": false,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^Motorola (moto )?edge 70(?!\\s*fusion)\\b",
     "^Motorola (moto )?Signature\\b",
     "^Xiaomi 18 Pro Max\\b",
     "^Google Pixel 11(?!\\s*(Pro|a))\\b"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Bonus reprise 80 € — Xiaomi 17 Ultra",
    "montant": 80,
    "reconditionne": false,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^Xiaomi 17 Ultra\\b"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Bonus reprise 50 € — Honor, Motorola, Xiaomi, Samsung, Pixel 10a",
    "montant": 50,
    "reconditionne": false,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^HONOR 600( 5G\\+?)?$",
     "^HONOR Magic ?8 Lite\\b",
     "^Motorola (moto )?edge 70 fusion\\b",
     "^Xiaomi 17T\\b",
     "^Xiaomi 18 Pro(?!\\s*Max)\\b",
     "^Xiaomi (REDMI )?Note 17 Pro\\b",
     "^Samsung Galaxy Z Flip ?8\\b",
     "^Samsung Galaxy Z Fold ?8\\b",
     "^Samsung Galaxy S26\\b",
     "^Samsung Galaxy A57\\b",
     "^Samsung Galaxy S25( 5G\\+?)?$",
     "^Google Pixel 10a\\b"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Bonus reprise 50 € — iPhone 13, 14, 15 reconditionnés",
    "montant": 50,
    "reconditionne": true,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "modeles": [
     "^Apple iPhone 1[345]( 5G\\+?)?$"
    ],
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026",
    "note": "REC IPH 13, REC IPH 14, REC IPH 15 (modèles de base)"
   },
   {
    "nom": "Bonus reprise 200 € — Pixel 11 Pro Fold, 11 Pro XL, Xiaomi 18 Pro Max",
    "montant": 200,
    "reconditionne": false,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^Google Pixel 11 Pro Fold\\b",
     "^Google Pixel 11 Pro XL\\b",
     "^Xiaomi 18 Pro Max\\b"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Bonus reprise 150 € — Pixel 11 Pro, Find X10 Pro Max",
    "montant": 150,
    "reconditionne": false,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^Google Pixel 11 Pro(?!\\s*(Fold|XL))\\b",
     "^Oppo Find X10 Pro Max\\b"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Bonus reprise 100 € — edge 70, Signature, Signature 27, Xiaomi 18 Pro, Pixel 11",
    "montant": 100,
    "reconditionne": false,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^Motorola (moto )?edge 70(?!\\s*fusion)\\b",
     "^Motorola (moto )?Signature\\b",
     "^Xiaomi 18 Pro(?!\\s*Max)\\b",
     "^Google Pixel 11(?!\\s*(Pro|a))\\b"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Bonus reprise 80 € — Xiaomi 17 Ultra",
    "montant": 80,
    "reconditionne": false,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^Xiaomi 17 Ultra\\b"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Bonus reprise 50 € — Honor, Motorola, Xiaomi, Samsung, Pixel 10a",
    "montant": 50,
    "reconditionne": false,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^HONOR 600( 5G\\+?)?$",
     "^HONOR Magic ?8 Lite\\b",
     "^Motorola (moto )?edge 70 fusion\\b",
     "^Xiaomi 17T\\b",
     "^Xiaomi (REDMI )?Note 17 Pro\\b",
     "^Samsung Galaxy Z Flip ?8\\b",
     "^Samsung Galaxy Z Fold ?8\\b",
     "^Samsung Galaxy S26\\b",
     "^Google Pixel 10a\\b"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026",
    "note": "HON 600, HON MAGIC8LIT ; MOT EDGE70FUS ; Xiaomi 17T, 17T Pro, Redmi Note 17 Pro Max, Redmi Note 17 Pro 5G ; Z Flip8, Z Fold8, Z Fold8 Ultra, S26, S26 Plus, S26 Ultra, S26 FE ; Pixel 10A. Le Galaxy A57 passe au bonus exceptionnel (100 €)."
   },
   {
    "nom": "Bonus reprise 50 € — iPhone 15 reconditionné",
    "montant": 50,
    "reconditionne": true,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "modeles": [
     "^Apple iPhone 15( 5G\\+?)?$"
    ],
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026",
    "note": "REC IPH 15 (modèle de base) — les REC IPH 13 et 14 ne sont plus dans la grille"
   },
   {
    "nom": "Bonus exceptionnel 50 € — iPhone neufs",
    "montant": 50,
    "reconditionne": false,
    "debut": "2026-12-11",
    "fin": "2027-01-05",
    "modeles": [
     "^Apple iPhone Duo\\b",
     "^Apple iPhone 18 Pro\\b",
     "^Apple iPhone 17 Pro\\b",
     "^Apple iPhone Air\\b",
     "^Apple iPhone 17( 5G\\+?)?$",
     "^Apple iPhone 17e\\b",
     "^Apple iPhone 16( 5G\\+?)?$",
     "^Apple iPhone 16e\\b"
    ],
    "source": "Bonus exceptionnel du 11/12/2026 au 05/01/2027 transmis par Mounir le 17/12/2026",
    "note": "IPH Duo, 18 Pro Max, 18 Pro, 17 Pro Max, 17 Pro, Air, 17, 17e, 16, 16e — mobile repris d'une valeur de 10 € et plus"
   },
   {
    "nom": "Bonus exceptionnel 50 € — Galaxy A37",
    "montant": 50,
    "reconditionne": false,
    "debut": "2026-12-11",
    "fin": "2027-01-05",
    "modeles": [
     "^Samsung Galaxy A37\\b"
    ],
    "source": "Bonus exceptionnel du 11/12/2026 au 05/01/2027 transmis par Mounir le 17/12/2026",
    "note": "Sans minimum de valeur pour le mobile repris (voir sansSeuil)"
   },
   {
    "nom": "Bonus exceptionnel 100 € — Galaxy A57",
    "montant": 100,
    "reconditionne": false,
    "debut": "2026-12-11",
    "fin": "2027-01-05",
    "modeles": [
     "^Samsung Galaxy A57\\b"
    ],
    "source": "Bonus exceptionnel du 11/12/2026 au 05/01/2027 transmis par Mounir le 17/12/2026",
    "note": "Sans minimum de valeur pour le mobile repris (voir sansSeuil)"
   },
   {
    "nom": "Bonus reprise 200 € — Pixel 11 Pro Fold, 11 Pro XL (janvier)",
    "montant": 200,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^Google Pixel 11 Pro Fold\\b",
     "^Google Pixel 11 Pro XL\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Bonus reprise 150 € — Pixel 11 Pro, Find X10 Pro Max (janvier)",
    "montant": 150,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^Google Pixel 11 Pro(?!\\s*(Fold|XL))\\b",
     "^Oppo Find X10 Pro Max\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Bonus reprise 100 € — edge 70, Signature, Signature 27, Xiaomi 18 Pro Max, Pixel 11",
    "montant": 100,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^Motorola (moto )?edge 70(?!\\s*fusion)\\b",
     "^Motorola (moto )?Signature\\b",
     "^Xiaomi 18 Pro Max\\b",
     "^Google Pixel 11(?!\\s*(Pro|a))\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Bonus reprise 90 € — iPhone 18 Pro, 18 Pro Max",
    "montant": 90,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-02-17",
    "modeles": [
     "^Apple iPhone 18 Pro\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026",
    "note": "Bonus de collection, du 06/01 au 17/02/2027 — mobile repris d'une valeur de 10 € et plus"
   },
   {
    "nom": "Bonus reprise 80 € — Xiaomi 17 Ultra (janvier)",
    "montant": 80,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^Xiaomi 17 Ultra\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Bonus reprise 50 € — Honor, Motorola, Xiaomi, Samsung, Pixel 10a (janvier)",
    "montant": 50,
    "reconditionne": false,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^HONOR 600( 5G\\+?)?$",
     "^HONOR Magic ?8 Lite\\b",
     "^Motorola (moto )?edge 70 fusion\\b",
     "^Xiaomi 17T\\b",
     "^Xiaomi 18 Pro(?!\\s*Max)\\b",
     "^Xiaomi (REDMI )?Note 17 Pro\\b",
     "^Samsung Galaxy Z Flip ?8\\b",
     "^Samsung Galaxy Z Fold ?8\\b",
     "^Samsung Galaxy S26\\b",
     "^Samsung Galaxy A57\\b",
     "^Google Pixel 10a\\b"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026",
    "note": "HON 600, HON MAGIC8LIT ; MOT EDGE70FUS ; Xiaomi 17T, 17T Pro, 18 Pro, Redmi Note 17 Pro Max, Redmi Note 17 Pro 5G ; Z Flip8, Z Fold8, Z Fold8 Ultra, S26, S26 Plus, S26 Ultra, S26 FE, A57 5G (de nouveau 1 € minimum) ; Pixel 10A"
   },
   {
    "nom": "Bonus reprise 50 € — iPhone 13 reconditionné",
    "montant": 50,
    "reconditionne": true,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "modeles": [
     "^Apple iPhone 13( 5G\\+?)?$"
    ],
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026",
    "note": "REC IPH 13 (modèle de base), bonus spécifique à la période — le REC IPH 15 n'est plus dans la grille"
   }
  ],
  "sunset": {
   "nom": "Bonus reprise opération Sunset (mobile 2G repris)",
   "montant": 50,
   "debut": "2026-11-19",
   "fin": "2027-01-05",
   "condition": "Le mobile repris est un mobile 2G : pas de condition de valeur de reprise",
   "modeles": [
    "^MobiWire Hinto 2\\b",
    "^Doro Leva L30\\b",
    "^Doro Aurora A30\\b",
    "^Xiaomi Redmi A5\\b",
    "^Xiaomi Redmi A7 Pro\\b",
    "^TCL Onetouch 4043\\b",
    "^HONOR X5c Plus\\b",
    "^Motorola moto g67\\b",
    "^Samsung Galaxy A17 5G\\b"
   ],
   "source": "Opération Sunset jusqu'au 05/01/2027 (grilles du 19/11 et du 03/12 transmises par Mounir)"
  },
  "accessoires": [
   {
    "nom": "Galaxy Watch Ultra (2025) / Ultra2",
    "montant": 100,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-samsung-galaxy-watch-ultra-4g",
     "acc-samsung-galaxy-watch-ultra2-4g"
    ],
    "match": "^Samsung Galaxy Watch Ultra"
   },
   {
    "nom": "Galaxy Watch8 Classic",
    "montant": 80,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-samsung-galaxy-watch8-classic-4g"
    ],
    "match": "^Samsung Galaxy Watch\\s?8 Classic"
   },
   {
    "nom": "Galaxy Watch8 / Watch9",
    "montant": 50,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-samsung-galaxy-watch8-4g",
     "acc-samsung-galaxy-watch8-bluetooth",
     "acc-samsung-galaxy-watch9-4g-40mm-creme",
     "acc-samsung-galaxy-watch9-4g-44mm-graphite",
     "acc-samsung-galaxy-watch9-bluetooth"
    ],
    "match": "^Samsung Galaxy Watch\\s?(8|9)(?!\\s*Classic)"
   },
   {
    "nom": "Huawei Watch GT 7 Pro 46 mm",
    "montant": 50,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-huawei-watch-gt-7-pro-bluetooth"
    ],
    "match": "^Huawei Watch GT ?7 Pro"
   },
   {
    "nom": "Huawei Watch Fit 5 Pro / GT7 41 mm",
    "montant": 30,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-huawei-watch-fit-5-pro-bluetooth",
     "acc-huawei-watch-gt7-bluetooth"
    ],
    "match": "^Huawei Watch (Fit 5 Pro|GT ?7(?! Pro))"
   },
   {
    "nom": "Galaxy Buds4 Pro / Buds4 / Buds3 FE",
    "montant": 30,
    "debut": "2026-11-10",
    "fin": "2026-11-18",
    "ids": [
     "acc-ecouteurs-samsung-galaxy-buds4-pro",
     "acc-ecouteurs-samsung-galaxy-buds4",
     "acc-ecouteurs-samsung-galaxy-buds3-fe"
    ],
    "match": "Samsung Galaxy Buds\\s?(4 Pro|4|3 FE)\\b"
   },
   {
    "nom": "Huawei Watch GT 7 Pro 46 mm (noir)",
    "montant": 50,
    "debut": "2026-11-19",
    "fin": "2026-12-02",
    "ids": [
     "acc-huawei-watch-gt-7-pro-bluetooth"
    ],
    "match": "^Huawei Watch GT ?7 Pro"
   },
   {
    "nom": "Huawei Watch Fit 5 Pro (noir) / GT7 41 mm (rose)",
    "montant": 30,
    "debut": "2026-11-19",
    "fin": "2026-12-02",
    "ids": [
     "acc-huawei-watch-fit-5-pro-bluetooth",
     "acc-huawei-watch-gt7-bluetooth"
    ],
    "match": "^Huawei Watch (Fit 5 Pro|GT ?7(?! Pro))"
   },
   {
    "nom": "Galaxy Buds4 Pro / Buds4 / Buds3 FE",
    "montant": 30,
    "debut": "2026-11-19",
    "fin": "2026-12-02",
    "ids": [
     "acc-ecouteurs-samsung-galaxy-buds4-pro",
     "acc-ecouteurs-samsung-galaxy-buds4",
     "acc-ecouteurs-samsung-galaxy-buds3-fe"
    ],
    "match": "Samsung Galaxy Buds\\s?(4 Pro|4|3 FE)\\b"
   },
   {
    "nom": "Huawei Watch GT 7 Pro 46 mm (noir)",
    "montant": 50,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "ids": [
     "acc-huawei-watch-gt-7-pro-bluetooth"
    ],
    "match": "^Huawei Watch GT ?7 Pro",
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Huawei Watch Fit 5 Pro (noir) / GT7 41 mm (rose)",
    "montant": 30,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "ids": [
     "acc-huawei-watch-fit-5-pro-bluetooth",
     "acc-huawei-watch-gt7-bluetooth"
    ],
    "match": "^Huawei Watch (Fit 5 Pro|GT ?7(?! Pro))",
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Galaxy Buds4 Pro / Buds4 / Buds3 FE",
    "montant": 30,
    "debut": "2026-12-03",
    "fin": "2026-12-16",
    "ids": [
     "acc-ecouteurs-samsung-galaxy-buds4-pro",
     "acc-ecouteurs-samsung-galaxy-buds4",
     "acc-ecouteurs-samsung-galaxy-buds3-fe"
    ],
    "match": "Samsung Galaxy Buds\\s?(4 Pro|4|3 FE)\\b",
    "source": "Grille des bonus reprise du 03 au 16/12/2026 transmise par Mounir le 07/12/2026"
   },
   {
    "nom": "Galaxy Watch Ultra (2025) / Ultra2",
    "montant": 100,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-samsung-galaxy-watch-ultra-4g",
     "acc-samsung-galaxy-watch-ultra2-4g"
    ],
    "match": "^Samsung Galaxy Watch Ultra",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026",
    "note": "Bonus Watch Samsung du 17/12 jusqu'à la fin de la collection"
   },
   {
    "nom": "Galaxy Watch8 Classic",
    "montant": 80,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-samsung-galaxy-watch8-classic-4g"
    ],
    "match": "^Samsung Galaxy Watch\\s?8 Classic",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026",
    "note": "Bonus Watch Samsung du 17/12 jusqu'à la fin de la collection"
   },
   {
    "nom": "Galaxy Watch8 / Watch9",
    "montant": 50,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-samsung-galaxy-watch8-4g",
     "acc-samsung-galaxy-watch8-bluetooth",
     "acc-samsung-galaxy-watch9-4g-40mm-creme",
     "acc-samsung-galaxy-watch9-4g-44mm-graphite",
     "acc-samsung-galaxy-watch9-bluetooth"
    ],
    "match": "^Samsung Galaxy Watch\\s?(8|9)(?!\\s*Classic)",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026",
    "note": "Bonus Watch Samsung du 17/12 jusqu'à la fin de la collection"
   },
   {
    "nom": "Huawei Watch GT 7 Pro 46 mm (noir)",
    "montant": 50,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-huawei-watch-gt-7-pro-bluetooth"
    ],
    "match": "^Huawei Watch GT ?7 Pro",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Huawei Watch Fit 5 Pro (noir) / GT7 41 mm (rose)",
    "montant": 30,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-huawei-watch-fit-5-pro-bluetooth",
     "acc-huawei-watch-gt7-bluetooth"
    ],
    "match": "^Huawei Watch (Fit 5 Pro|GT ?7(?! Pro))",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Galaxy Buds4 Pro / Buds4 / Buds3 FE",
    "montant": 30,
    "debut": "2026-12-17",
    "fin": "2027-01-05",
    "ids": [
     "acc-ecouteurs-samsung-galaxy-buds4-pro",
     "acc-ecouteurs-samsung-galaxy-buds4",
     "acc-ecouteurs-samsung-galaxy-buds3-fe"
    ],
    "match": "Samsung Galaxy Buds\\s?(4 Pro|4|3 FE)\\b",
    "source": "Grille des bonus reprise du 17/12/2026 au 05/01/2027 transmise par Mounir le 17/12/2026"
   },
   {
    "nom": "Galaxy Watch Ultra (2025) / Ultra2",
    "montant": 100,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "ids": [
     "acc-samsung-galaxy-watch-ultra-4g",
     "acc-samsung-galaxy-watch-ultra2-4g"
    ],
    "match": "^Samsung Galaxy Watch Ultra",
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Galaxy Watch8 Classic",
    "montant": 80,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "ids": [
     "acc-samsung-galaxy-watch8-classic-4g"
    ],
    "match": "^Samsung Galaxy Watch\\s?8 Classic",
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Galaxy Watch8 / Watch9",
    "montant": 50,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "ids": [
     "acc-samsung-galaxy-watch8-4g",
     "acc-samsung-galaxy-watch8-bluetooth",
     "acc-samsung-galaxy-watch9-4g-40mm-creme",
     "acc-samsung-galaxy-watch9-4g-44mm-graphite",
     "acc-samsung-galaxy-watch9-bluetooth"
    ],
    "match": "^Samsung Galaxy Watch\\s?(8|9)(?!\\s*Classic)",
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026"
   },
   {
    "nom": "Galaxy Buds4 Pro / Buds4 / Buds3 FE / Buds On",
    "montant": 30,
    "debut": "2027-01-06",
    "fin": "2027-01-19",
    "ids": [
     "acc-ecouteurs-samsung-galaxy-buds4-pro",
     "acc-ecouteurs-samsung-galaxy-buds4",
     "acc-ecouteurs-samsung-galaxy-buds3-fe"
    ],
    "match": "Samsung Galaxy Buds\\s?(4 Pro|4|3 FE|On)\\b",
    "source": "Grille des bonus reprise du 06 au 19/01/2027 transmise par Mounir le 30/12/2026",
    "note": "Buds On : sortie vers mi-janvier 2027, compté dès qu'ils sont au catalogue"
   }
  ],
  "sansSeuil": [
   {
    "nom": "Black Friday 2e partie : bonus Galaxy S25 sans minimum de valeur du mobile repris",
    "debut": "2026-11-19",
    "fin": "2026-12-02",
    "modeles": [
     "^Samsung Galaxy S25( 5G\\+?)?$"
    ]
   },
   {
    "nom": "Bonus exceptionnel Galaxy A37 (50 €) et A57 (100 €) : pas de minimum de valeur pour le mobile repris",
    "debut": "2026-12-11",
    "fin": "2027-01-05",
    "samsungNeuf": true,
    "modeles": [
     "^Samsung Galaxy A37\\b",
     "^Samsung Galaxy A57\\b"
    ],
    "source": "Bonus exceptionnel du 11/12/2026 au 05/01/2027 transmis par Mounir le 17/12/2026",
    "note": "Exception écrite sur la grille (« Pas de minimum de valeur pour bonus Galaxy A37 50 € et A57 100 € ») : samsungNeuf = autorisé pour un Samsung neuf, qui sinon a toujours un minimum."
   }
  ]
 },
 "odrMobiles": [
  {
   "id": "odr-bf-mobile",
   "nom": "ODR Black Friday mobile Orange",
   "orange": true,
   "client": "clients mobile Orange",
   "debut": "2026-11-10",
   "fin": "2026-11-18",
   "finDemande": "2026-12-18",
   "lien": "https://formulaires.odr.orange.fr/19672",
   "conditions": "Particuliers clients mobile Orange (France métropolitaine) : achat en boutique ou service clients entre le 10 et le 18/11/2026, demande par internet avant le 18/12/2026 minuit (courrier refusé). Non cumulable avec une autre ODR Orange sur le mobile ni avec un code promo ; cumulable avec un bonus reprise. Mobiles vendus par un tiers sur orange.fr exclus. Remboursement sous forme d'avoir sur facture à partir de la 2e ou 3e facture ; arrêté en cas de résiliation ou de rétractation. Un remboursement par mobile (IMEI) et par forfait.",
   "paliers": [
    {
     "montant": 100,
     "modeles": [
      "^Google Pixel 11( |$)(?!Pro)",
      "^Google Pixel 11 Pro( |$)(?!XL|Fold)",
      "^Google Pixel 11 Pro XL\\b"
     ]
    },
    {
     "montant": 50,
     "reconditionne": true,
     "modeles": [
      "^Apple iPhone 13 Pro Max\\b",
      "^Apple iPhone 14 Pro( |$)(?!Max)",
      "^Apple iPhone 14 Pro Max\\b",
      "^Apple iPhone 15 Pro( |$)(?!Max)",
      "^Apple iPhone 16( |$)(?!Pro|Plus|e)"
     ]
    },
    {
     "montant": 50,
     "reconditionne": false,
     "modeles": [
      "^Google Pixel 10( |$)(?!Pro|a)",
      "^Motorola edge 70 fusion\\b",
      "^Xiaomi 17T( |$)(?!Pro)",
      "^Xiaomi REDMI Note 17 Pro Max\\b",
      "^HONOR 600 5G",
      "^Samsung Galaxy S26( 5G|$)(?! FE| Plus| Ultra)",
      "^Samsung Galaxy Z Fold8( 5G|$)(?! Ultra)"
     ]
    },
    {
     "montant": 30,
     "reconditionne": false,
     "modeles": [
      "^Crosscall CORE-M6\\b",
      "^Crosscall STELLAR-M6\\b",
      "^Fairphone (\\(Gen )?6",
      "^HONOR 600 Lite\\b",
      "^Samsung Galaxy A37\\b"
     ]
    },
    {
     "montant": 30,
     "reconditionne": true,
     "modeles": [
      "^Apple iPhone 14( |$)(?!Pro|Plus)",
      "^Apple iPhone 13 mini\\b",
      "^Samsung Galaxy S23\\b(?! FE| Ultra| Plus)",
      "^Samsung Galaxy A56\\b",
      "^Samsung Galaxy A53\\b",
      "^Samsung Galaxy A23\\b"
     ]
    }
   ]
  },
  {
   "id": "odr-privilege-android",
   "nom": "ODR Privilège Android Premium",
   "orange": true,
   "ciblage": true,
   "client": "clients mobile Orange ciblés (push « Privilège Android 158 € » reçu par SMS ou e-mail)",
   "debut": "2026-11-19",
   "fin": "2026-12-31",
   "finDemande": "2027-01-31",
   "lien": "https://formulaires.odr.orange.fr/20101",
   "conditions": "Offre personnalisée : réservée aux clients mobile Orange ciblés à qui Orange a envoyé un code promo (SMS ou e-mail) pour un des mobiles éligibles, et qui achètent en boutique Orange ou au service clients entre le 19/11 et le 31/12/2026 ; la remise du code promo est alors versée en remboursement différé de 158 €. Formulaire à envoyer par internet avant le 31/01/2027 minuit. À cocher seulement si le client a reçu le push.",
   "paliers": [
    {
     "montant": 158,
     "reconditionne": false,
     "modeles": [
      "^Google Pixel 10( 5G\\+?)?$",
      "^Google Pixel 11( 5G\\+?)?$",
      "^Google Pixel 11 Pro( 5G\\+?)?$",
      "^Google Pixel 11 Pro XL\\b",
      "^Google Pixel 11 Pro Fold\\b",
      "^Samsung Galaxy S26( 5G\\+?)?$",
      "^Samsung Galaxy S26 Plus\\b",
      "^Samsung Galaxy S26 Ultra\\b",
      "^Samsung Galaxy Z Flip8( 5G\\+?)?$",
      "^Samsung Galaxy Z Fold8( 5G\\+?)?$",
      "^Samsung Galaxy Z Fold8 Ultra\\b"
     ]
    }
   ]
  },
  {
   "id": "odr-privilege-android-100",
   "nom": "ODR Privilège Android",
   "orange": true,
   "ciblage": true,
   "client": "clients mobile Orange ciblés (push « Privilège Android » reçu par SMS ou e-mail)",
   "debut": "2026-11-19",
   "fin": "2026-12-31",
   "finDemande": "2027-01-31",
   "lien": "https://formulaires.odr.orange.fr/20074",
   "conditions": "Offre personnalisée : réservée aux clients mobile Orange ciblés à qui Orange a envoyé un code promo (SMS ou e-mail) pour un des mobiles éligibles, et qui achètent en boutique Orange ou au service clients entre le 19/11 et le 31/12/2026. Non cumulable avec un code promo ; cumulable avec un bonus reprise ; limitée aux lignes mobiles ciblées. Un remboursement par mobile (IMEI) et par forfait. Formulaire à envoyer par internet avant le 31/01/2027 minuit. À cocher seulement si le client a reçu le push.",
   "paliers": [
    {
     "montant": 100,
     "reconditionne": false,
     "modeles": [
      "^Google Pixel 10a\\b",
      "^Samsung Galaxy A57\\b"
     ]
    }
   ]
  },
  {
   "id": "odr-orange-merci",
   "nom": "ODR Mobile Orange Merci",
   "orange": true,
   "ciblage": true,
   "seuil": 300,
   "client": "clients mobile Orange ou Sosh ciblés par Orange",
   "debut": "2026-11-19",
   "fin": "2027-02-03",
   "finDemande": "2027-03-03",
   "lien": "https://formulaires.odr.orange.fr/20004",
   "conditions": "Offre personnalisée : clients mobile Orange ou Sosh ciblés par Orange, achat d'un nouveau mobile vendu par Orange ou Sosh d'au moins 300 € après déduction des remises (hors bonus reprise), entre le 19/11/2026 et le 03/02/2027. Formulaire par internet avant le 03/03/2027 minuit. Un remboursement par client et par mobile (IMEI) ; arrêt en cas de résiliation ou de rétractation. À cocher seulement si le client est ciblé.",
   "paliers": [
    {
     "montant": 50,
     "modeles": [
      ".*"
     ]
    }
   ]
  }
 ],
 "odrIphone": {
  "id": "odr-iphone-objets",
  "nom": "ODR iPhone neuf + objets connectés Apple",
  "orange": true,
  "debut": "2026-11-10",
  "fin": "2027-01-05",
  "finDemande": "2027-02-05",
  "lien": "https://formulaires.odr.orange.fr/19969",
  "conditions": "Clients mobile Orange : iPhone neuf + accessoire(s) Apple achetés chez Orange. Une seule demande par mobile. Non cumulable avec une autre ODR Orange sur le mobile. Pas avec un iPhone reconditionné.",
  "iphones": [
   "iPhone 15",
   "iPhone 16",
   "iPhone 16e",
   "iPhone 16 Plus",
   "iPhone 17",
   "iPhone 17e",
   "iPhone 17 Pro",
   "iPhone 17 Pro Max",
   "iPhone 18 Pro",
   "iPhone 18 Pro Max",
   "iPhone Air",
   "iPhone Duo"
  ],
  "montres": "^Apple Watch (Ultra (3|4)|Series (11|12)|SE 3)\\b",
  "paliers": [
   {
    "montant": 158,
    "watch": true,
    "airpodsPro3": true
   },
   {
    "montant": 100,
    "watch": true
   },
   {
    "montant": 100,
    "airpodsPro3": true
   },
   {
    "montant": 50,
    "airpods45": true
   }
  ]
 },
 "odrAccessoires": [
  {
   "id": "odr-objets-connectes",
   "nom": "ODR Objets connectés Orange",
   "montant": 50,
   "orange": true,
   "debut": "2026-11-10",
   "fin": "2027-01-05",
   "finDemande": "2027-02-05",
   "lien": "https://formulaires.odr.orange.fr/20058",
   "lienSosh": "https://formulaires.sosh.fr/20067",
   "client": "clients mobile Orange ou Sosh",
   "marques": [
    "Even Realities",
    "Google",
    "Meta",
    "Samsung",
    "Xiaomi"
   ],
   "categories": [
    "montres",
    "ecouteurs",
    "lunettes"
   ],
   "prixStrictementSuperieurA": 100,
   "conditions": "Objet connecté de plus de 100 € (Even Realities, Google, Meta, Samsung, Xiaomi) acheté du 10/11/2026 au 05/01/2027, formulaire avant le 05/02/2027. Cumulable avec les ODR constructeurs, les prix remisés et un bonus reprise ; non cumulable avec une autre ODR Orange sur un objet connecté."
  }
 ],
 "bundles": [
  {
   "id": "bundle-honor-600",
   "nom": "Bundle HONOR 600",
   "declencheur": "^HONOR 600 5G",
   "debut": "2026-10-19",
   "fin": "2026-12-02",
   "unSeul": true,
   "note": "Achat en même temps qu'un HONOR 600 ; les deux bundles ne sont pas cumulables entre eux",
   "articles": [
    {
     "ids": [
      "acc-ecouteurs-honor-choice-earbuds-s8"
     ],
     "prix": 19.99
    },
    {
     "ids": [
      "acc-honor-choice-watch-2-pro"
     ],
     "prix": 49.99
    }
   ]
  },
  {
   "id": "bundle-redmi-note-17-pro",
   "nom": "Bundle Redmi Note 17 Pro",
   "declencheur": "^Xiaomi REDMI Note 17 Pro",
   "debut": "2026-10-08",
   "fin": "2026-11-18",
   "note": "Achat en même temps qu'un Redmi Note 17 Pro 5G (kit de com : aussi présenté avec le Pro Max)",
   "articles": [
    {
     "ids": [
      "man-xiaomi-redmi-watch-6-active"
     ],
     "prix": 19
    }
   ]
  }
 ],
 "prixAccessoires": [
  {
   "ids": [
    "acc-huawei-watch-gt7-bluetooth"
   ],
   "prix": 249.99,
   "debut": "2026-11-10",
   "fin": "2026-12-02",
   "note": "Huawei GT7 41 mm rose : 249,99 € au Black Friday (le site affichait encore 299,99 €)"
  }
 ],
 "accessoires": [
  {
   "id": "man-shokz-openrun-mini",
   "categorie": "ecouteurs",
   "nom": "Casque à conduction osseuse Shokz OpenRun Mini",
   "marque": "Shokz",
   "prix": 99.99,
   "cat": 139.99,
   "remise": 40.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "0810092679868",
     "couleur": "noir",
     "nom": "Casque à conduction osseuse Shokz OpenRun Mini noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-shokz-openrun",
   "categorie": "ecouteurs",
   "nom": "Casque à conduction osseuse Shokz OpenRun",
   "marque": "Shokz",
   "prix": 99.99,
   "cat": 139.99,
   "remise": 40.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "0810092679837",
     "couleur": "noir",
     "nom": "Casque à conduction osseuse Shokz OpenRun noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-lexibook-casque-chat",
   "categorie": "ecouteurs",
   "nom": "Casque sans fil lumineux oreilles de chat Lexibook",
   "marque": "Lexibook",
   "prix": 24.99,
   "cat": 29.99,
   "remise": 5.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "3380743099224",
     "couleur": "",
     "nom": "Casque sans fil lumineux oreilles de chat Lexibook",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-sound-origin-anc",
   "categorie": "ecouteurs",
   "nom": "Casque Sound Origin ANC",
   "marque": "Sound Origin",
   "prix": 19.99,
   "cat": 29.99,
   "remise": 10.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "3499550391008",
     "couleur": "noir",
     "nom": "Casque Sound Origin ANC noir",
     "dispo": true
    },
    {
     "ean": "3499550391022",
     "couleur": "blanc",
     "nom": "Casque Sound Origin ANC blanc",
     "dispo": true
    },
    {
     "ean": "3499550391046",
     "couleur": "vert",
     "nom": "Casque Sound Origin ANC vert",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-noise-master-buds-max",
   "categorie": "ecouteurs",
   "nom": "Casque Noise Master Buds Max",
   "marque": "Noise",
   "prix": 59,
   "cat": 159,
   "remise": 100,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "8906174626478",
     "couleur": "noir",
     "nom": "Casque Noise Master Buds Max noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-marshall-monitor-3",
   "categorie": "ecouteurs",
   "nom": "Casque Marshall Monitor 3",
   "marque": "Marshall",
   "prix": 199.99,
   "cat": 349.99,
   "remise": 150.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "7340055401777",
     "couleur": "noir",
     "nom": "Casque Marshall Monitor 3 noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-marshall-major-4",
   "categorie": "ecouteurs",
   "nom": "Casque Marshall Major 4",
   "marque": "Marshall",
   "prix": 79.99,
   "cat": 129.99,
   "remise": 50.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "7340055379458",
     "couleur": "noir",
     "nom": "Casque Marshall Major 4 noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-motorola-buds-2-plus",
   "categorie": "ecouteurs",
   "nom": "Ecouteurs Motorola Buds 2 Plus",
   "marque": "Motorola",
   "prix": 49.99,
   "cat": 149.99,
   "remise": 100.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "0840493609485",
     "couleur": "noir",
     "nom": "Ecouteurs Motorola Buds 2 Plus noir",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-hisense-hs2000",
   "categorie": "enceintes",
   "nom": "Barre de son Hisense HS2000",
   "marque": "Hisense",
   "prix": 59.99,
   "cat": 99.99,
   "remise": 40.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "6942351411514",
     "couleur": "",
     "nom": "Barre de son Hisense HS2000",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-veilleuse-echo-lapin",
   "categorie": "autres",
   "nom": "Veilleuse Echo Lapin",
   "marque": "Echo",
   "prix": 14.99,
   "cat": 19.99,
   "remise": 5.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "3662515088392",
     "couleur": "assis",
     "nom": "Veilleuse Echo Lapin assis",
     "dispo": true
    },
    {
     "ean": "3662515088408",
     "couleur": "couché",
     "nom": "Veilleuse Echo Lapin couché",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-lexibook-talkie-walkie",
   "categorie": "autres",
   "nom": "Talkie-walkie avec appel vidéo Lexibook",
   "marque": "Lexibook",
   "prix": 34.99,
   "cat": 49.99,
   "remise": 15.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "3380743130224",
     "couleur": "bleu",
     "nom": "Talkie-walkie avec appel vidéo Lexibook bleu",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-weconnect-cable-usbc-aimante",
   "categorie": "chargeurs",
   "nom": "Câble USB-C aimanté 3A 60W WECONNECT 1 m",
   "marque": "WECONNECT",
   "prix": 9.99,
   "cat": 19.99,
   "remise": 10.0,
   "promoFin": "2026-12-02",
   "variantes": [
    {
     "ean": "3304490438686",
     "couleur": "noir",
     "nom": "Câble USB-C aimanté 3A 60W WECONNECT 1 m noir",
     "dispo": true
    },
    {
     "ean": "3304490438860",
     "couleur": "blanc",
     "nom": "Câble USB-C aimanté 3A 60W WECONNECT 1 m blanc",
     "dispo": true
    },
    {
     "ean": "3304490438709",
     "couleur": "rose",
     "nom": "Câble USB-C aimanté 3A 60W WECONNECT 1 m rose",
     "dispo": true
    },
    {
     "ean": "3304490438693",
     "couleur": "vert",
     "nom": "Câble USB-C aimanté 3A 60W WECONNECT 1 m vert",
     "dispo": true
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-xiaomi-redmi-watch-6-active",
   "categorie": "montres",
   "nom": "Xiaomi Redmi Watch 6 Active",
   "marque": "Xiaomi",
   "prix": 59,
   "cat": 59,
   "remise": 0,
   "promoFin": null,
   "variantes": [
    {
     "ean": "6932554406103",
     "couleur": "",
     "nom": "Xiaomi Redmi Watch 6 Active",
     "dispo": true
    }
   ],
   "promos": [
    {
     "prix": 39,
     "debut": "2026-11-19",
     "fin": "2026-12-02"
    }
   ],
   "source": "Kit de com Black Friday 2026"
  },
  {
   "id": "man-film-perso-zagg",
   "categorie": "autres",
   "nom": "Film de protection personnalisé ZAGG",
   "marque": "ZAGG",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "0840390376923",
     "couleur": "",
     "nom": "Film de protection personnalisé ZAGG",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-belkin-soundform-motion",
   "categorie": "ecouteurs",
   "nom": "Écouteurs Belkin SoundForm Motion",
   "marque": "Belkin",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "0745883858002",
     "couleur": "blanc",
     "nom": "Écouteurs Belkin SoundForm Motion blanc",
     "dispo": true
    },
    {
     "ean": "0745883855117",
     "couleur": "noir",
     "nom": "Écouteurs Belkin SoundForm Motion noir",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-belkin-soundform-rhythm",
   "categorie": "ecouteurs",
   "nom": "Écouteurs Belkin SoundForm Rhythm",
   "marque": "Belkin",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "0745883878192",
     "couleur": "noir",
     "nom": "Écouteurs Belkin SoundForm Rhythm noir",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-casque-energy-sistem",
   "categorie": "ecouteurs",
   "nom": "Casque Energy Sistem",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426457700",
     "couleur": "indigo",
     "nom": "Casque Energy Sistem indigo",
     "dispo": true
    },
    {
     "ean": "8432426457694",
     "couleur": "crème",
     "nom": "Casque Energy Sistem crème",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-casque-energy-sistem-style-3",
   "categorie": "ecouteurs",
   "nom": "Casque Energy Sistem Style 3",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426453030",
     "couleur": "gris",
     "nom": "Casque Energy Sistem Style 3 gris",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-casque-echo-stage",
   "categorie": "ecouteurs",
   "nom": "Casque ECHO Stage",
   "marque": "Echo",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "3662515082338",
     "couleur": "noir",
     "nom": "Casque ECHO Stage noir",
     "dispo": true
    },
    {
     "ean": "3662515085773",
     "couleur": "crème",
     "nom": "Casque ECHO Stage crème",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-enceinte-ledwood-cosmo-50",
   "categorie": "enceintes",
   "nom": "Enceinte Ledwood Cosmo 50",
   "marque": "Ledwood",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "3666630008402",
     "couleur": "",
     "nom": "Enceinte Ledwood Cosmo 50",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-enceinte-urban-box-2-radio",
   "categorie": "enceintes",
   "nom": "Enceinte Energy Sistem Urban Box 2 Radio",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426453146",
     "couleur": "gris",
     "nom": "Enceinte Energy Sistem Urban Box 2 Radio gris",
     "dispo": true
    },
    {
     "ean": "8432426453153",
     "couleur": "bleue",
     "nom": "Enceinte Energy Sistem Urban Box 2 Radio bleue",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-enceinte-urban-box-2",
   "categorie": "enceintes",
   "nom": "Enceinte Energy Sistem Urban Box 2",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426452149",
     "couleur": "noire",
     "nom": "Enceinte Energy Sistem Urban Box 2 noire",
     "dispo": true
    },
    {
     "ean": "8432426459162",
     "couleur": "bleue",
     "nom": "Enceinte Energy Sistem Urban Box 2 bleue",
     "dispo": true
    },
    {
     "ean": "8432426459155",
     "couleur": "bordeaux",
     "nom": "Enceinte Energy Sistem Urban Box 2 bordeaux",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-enceinte-urban-box",
   "categorie": "enceintes",
   "nom": "Enceinte Energy Sistem Urban Box",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426449323",
     "couleur": "noire",
     "nom": "Enceinte Energy Sistem Urban Box noire",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-lampe-lyvn-design",
   "categorie": "autres",
   "nom": "Lampe Energy Sistem Lyvn Design",
   "marque": "Energy Sistem",
   "prix": 49,
   "cat": 49,
   "prixReference": true,
   "variantes": [
    {
     "ean": "8432426008018",
     "couleur": "noire",
     "nom": "Lampe Energy Sistem Lyvn Design noire",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 1 €) — absent du site ; prix hors pack de référence 49 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-jbl-vibe-flex",
   "categorie": "ecouteurs",
   "nom": "Écouteurs JBL Vibe Flex",
   "marque": "JBL",
   "prix": 99,
   "cat": 99,
   "prixReference": true,
   "variantes": [
    {
     "ean": "6925281961687",
     "couleur": "blancs",
     "nom": "Écouteurs JBL Vibe Flex blancs",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 19 €) — absent du site ; prix hors pack de référence 99 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-jbl-wave-beam",
   "categorie": "ecouteurs",
   "nom": "Écouteurs JBL Wave Beam",
   "marque": "JBL",
   "prix": 99,
   "cat": 99,
   "prixReference": true,
   "variantes": [
    {
     "ean": "6925281947100",
     "couleur": "noirs",
     "nom": "Écouteurs JBL Wave Beam noirs",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 19 €) — absent du site ; prix hors pack de référence 99 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-philips-neopix-110",
   "categorie": "autres",
   "nom": "Vidéoprojecteur Philips NeoPix 110",
   "marque": "Philips",
   "prix": 99,
   "cat": 99,
   "prixReference": true,
   "variantes": [
    {
     "ean": "7640186967785",
     "couleur": "",
     "nom": "Vidéoprojecteur Philips NeoPix 110",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 19 €) — absent du site ; prix hors pack de référence 99 € (saisie manuelle, à corriger si le vrai prix est connu)"
  },
  {
   "id": "man-philips-neopix-100",
   "categorie": "autres",
   "nom": "Vidéoprojecteur Philips NeoPix 100",
   "marque": "Philips",
   "prix": 99,
   "cat": 99,
   "prixReference": true,
   "variantes": [
    {
     "ean": "7640186960458",
     "couleur": "",
     "nom": "Vidéoprojecteur Philips NeoPix 100",
     "dispo": true
    }
   ],
   "source": "Panneau 3+1 (4e accessoire à 19 €) — absent du site ; prix hors pack de référence 99 € (saisie manuelle, à corriger si le vrai prix est connu)"
  }
 ],
 "odrArchive": [],
 "regleCiblage": "« ciblage »: true = ODR réservée aux clients ciblés par un push : affichée dans le simulateur mais décochée par défaut, jamais déduite du prix de la liste.",
 "regleSeuil": "« seuil » (ODR mobiles) : l'ODR n'est proposée que si le mobile coûte au moins ce montant après remises (remise salarié et MMV comprises, bonus reprise non déduit).",
 "smartTv": {
  "releveLe": "2026-12-03",
  "source": "Saisie manuelle de Mounir du 03/12/2026. Prix constatés hors promotion au 01/10/2026 sur le site du fournisseur.",
  "regle": "Remplace les prix des Smart TV de prix-omni.js (même modèle, même taille) tant que le relevé TV d'OMNI est plus ancien que « releveLe » (module TV d'OMNI en panne depuis le 19/11/2026). Dès qu'OMNI relève de nouveau les TV, ses prix reprennent la main. « prix » = prix avec l'offre Livebox + Smart TV hors promo ; « prixConstate » = prix public sur internet ; une promo en cours remplace « prix ». Paiement en une fois sur les 1res factures internet, pas de remise salarié.",
  "tv": [
   {
    "modele": "U7005H",
    "gamme": "Crystal UHD",
    "pouces": 43,
    "prix": 79,
    "prixConstate": 349
   },
   {
    "modele": "U7005H",
    "gamme": "Crystal UHD",
    "pouces": 50,
    "prix": 169,
    "prixConstate": 429
   },
   {
    "modele": "U7005H",
    "gamme": "Crystal UHD",
    "pouces": 55,
    "prix": 229,
    "prixConstate": 479
   },
   {
    "modele": "U7005H",
    "gamme": "Crystal UHD",
    "pouces": 65,
    "prix": 359,
    "prixConstate": 579
   },
   {
    "modele": "U7005H",
    "gamme": "Crystal UHD",
    "pouces": 75,
    "prix": 539,
    "prixConstate": 829
   },
   {
    "modele": "M70H",
    "gamme": "Mini LED",
    "pouces": 43,
    "prix": 169,
    "prixConstate": 429
   },
   {
    "modele": "M70H",
    "gamme": "Mini LED",
    "pouces": 50,
    "prix": 249,
    "prixConstate": 529
   },
   {
    "modele": "M70H",
    "gamme": "Mini LED",
    "pouces": 55,
    "prix": 279,
    "prixConstate": 549
   },
   {
    "modele": "M70H",
    "gamme": "Mini LED",
    "pouces": 65,
    "prix": 429,
    "prixConstate": 729
   },
   {
    "modele": "M70H",
    "gamme": "Mini LED",
    "pouces": 75,
    "prix": 619,
    "prixConstate": 990
   },
   {
    "modele": "S85H",
    "gamme": "OLED",
    "pouces": 55,
    "prix": 799,
    "prixConstate": 1490
   },
   {
    "modele": "LS03HA",
    "gamme": "The Frame",
    "pouces": 55,
    "prix": 549,
    "prixConstate": 1390
   }
  ],
  "promos": [
   {
    "nom": "Promotions sur des Smart TV Samsung (03/12/2026)",
    "modele": "U7005H",
    "pouces": 55,
    "prix": 49,
    "debut": "2026-12-03",
    "fin": "2027-01-05"
   },
   {
    "nom": "Promotions sur des Smart TV Samsung (03/12/2026)",
    "modele": "M70H",
    "pouces": 75,
    "prix": 399,
    "debut": "2026-12-03",
    "fin": "2027-01-05"
   },
   {
    "nom": "Promotions sur des Smart TV Samsung (03/12/2026) — prolongation de la promotion commencée le 10/11/2026",
    "modele": "S85H",
    "pouces": 55,
    "prix": 649,
    "debut": "2026-11-10",
    "fin": "2027-01-05"
   }
  ]
 },
 "articlesBoutique": [
  {
   "id": "zagg",
   "nom": "Protection écran Zagg Ultra Eco",
   "ean": "0840390330376",
   "prix": 34.99
  },
  {
   "id": "config",
   "modele": "experte",
   "nom": "Configuration experte mobile",
   "ean": "3561292278777",
   "prix": 24
  }
 ],
 "regleArticlesBoutique": "articlesBoutique : EAN des articles vendus en boutique hors catalogue du site (id = article du Simulateur smartphones : zagg, config, sac, coque, airtag… ; « modele » = variante : experte, flash, perso…). Sert à la douchette et à la feuille codes-barres « Passage en caisse » de Simultoo. « prix » pour mémoire : le prix utilisé reste celui du Simulateur.",
 "pack31": {
  "source": "Panneau 3+1 transmis par Mounir le 05/12/2026 (le plus récent connu ; articles « soldes 24 juin » : panneau de juin 2026 ; + implantation Pack 3+1 et liste « produits non implantés disponibles » du 05/12/2026)",
  "majLe": "2026-12-05",
  "articles": [
   {
    "ean": "0745883898930",
    "libelle": "BATT 30W 20A BELKIN NOIR",
    "prix": 1
   },
   {
    "ean": "0745883898947",
    "libelle": "BATT 30W 20A BELKIN BLEU",
    "prix": 1,
    "id": "acc-batterie-externe-belkin-power-delivery-20-000-mah-et-30w"
   },
   {
    "ean": "0840390330390",
    "libelle": "CHARGEUR MAGSAFE MOPHIE",
    "prix": 1
   },
   {
    "ean": "0840390376923",
    "libelle": "FILM PERSO ZAGG",
    "prix": 1
   },
   {
    "ean": "3571211513001",
    "libelle": "BATT MAG 5000MAH FORCE G",
    "prix": 1
   },
   {
    "ean": "3571211525141",
    "libelle": "BATT MAG 5000MAH FORCE N",
    "prix": 1
   },
   {
    "ean": "3571211525172",
    "libelle": "BATT MAG 5000MAH FORCE R",
    "prix": 1
   },
   {
    "ean": "3662515082116",
    "libelle": "MONTRE ECHO RAINBOW NOIR",
    "prix": 1
   },
   {
    "ean": "3662515082109",
    "libelle": "MONTRE ECHO RAINBOW ROSE",
    "prix": 1
   },
   {
    "ean": "3662515085803",
    "libelle": "MONTRE ECHO NYLON BLEUE",
    "prix": 1
   },
   {
    "ean": "3662515085810",
    "libelle": "MONTRE ECHO NYLON TITANE",
    "prix": 1
   },
   {
    "ean": "0745883858002",
    "libelle": "ECOUT BELKIN MOTION BLA",
    "prix": 1
   },
   {
    "ean": "0745883855117",
    "libelle": "ECOUT BELKIN MOTION NOI",
    "prix": 1
   },
   {
    "ean": "0745883919505",
    "libelle": "ECOUT BELKIN RHYTHM 2 NO",
    "prix": 1
   },
   {
    "ean": "0745883929702",
    "libelle": "ECOUT BELKIN RHYTHM 2 BL",
    "prix": 1
   },
   {
    "ean": "0745883878192",
    "libelle": "ECOUT BELKIN RYTHM NOIR",
    "prix": 1,
    "note": "liste « produits non implantés disponibles » du 05/12/2026"
   },
   {
    "ean": "8432426457700",
    "libelle": "CASQ ENERGY SYSTEM INDIG",
    "prix": 1
   },
   {
    "ean": "8432426457694",
    "libelle": "CASQ ENERGY SYSTEM CREME",
    "prix": 1
   },
   {
    "ean": "3662515082338",
    "libelle": "CASQUE ECHO STAGE NOIR",
    "prix": 1
   },
   {
    "ean": "3662515085773",
    "libelle": "CASQUE ECHO STAGE CREME",
    "prix": 1
   },
   {
    "ean": "8432426453030",
    "libelle": "CASQ ENERGSIST STYLE3 GR",
    "prix": 1
   },
   {
    "ean": "3666630008402",
    "libelle": "ENCEIN LEDWOOD COSMO 50",
    "prix": 1
   },
   {
    "ean": "3662515082345",
    "libelle": "ENCEIN ECHO TRIANGUL NOI",
    "prix": 1
   },
   {
    "ean": "3662515085711",
    "libelle": "ENCEIN ECHO TRIANGUL BLE",
    "prix": 1
   },
   {
    "ean": "8432426453146",
    "libelle": "ENCEIN URBAN BOX2 RAD GR",
    "prix": 1
   },
   {
    "ean": "8432426453153",
    "libelle": "ENCEIN URBAN BOX2 RAD BL",
    "prix": 1
   },
   {
    "ean": "8432426452149",
    "libelle": "ENCEINTE URBAN BOX 2 NO",
    "prix": 1
   },
   {
    "ean": "8432426459162",
    "libelle": "ENCEINTE URBAN BOX 2 BLE",
    "prix": 1
   },
   {
    "ean": "8432426459155",
    "libelle": "ENCEINTE URBAN BOX 2 BOR",
    "prix": 1
   },
   {
    "ean": "8432426449323",
    "libelle": "ENCEINTE URBAN BOX NOIR",
    "prix": 1
   },
   {
    "ean": "8432426008018",
    "libelle": "LAMPE LYVN DESIGN NOIR",
    "prix": 1
   },
   {
    "ean": "4895173323966",
    "libelle": "MONTRE ICE SMART 2 NOIR",
    "prix": 19
   },
   {
    "ean": "4895173323980",
    "libelle": "MONTRE ICE SMART 2 BLANC",
    "prix": 19
   },
   {
    "ean": "3662515086213",
    "libelle": "MONTRE ECHO RAINBO GPS N",
    "prix": 19
   },
   {
    "ean": "6925281961687",
    "libelle": "ECOUT JBL VIBE FLEX BLAN",
    "prix": 19
   },
   {
    "ean": "6925281947100",
    "libelle": "ECOUT JBL WAVE BEAM NOI",
    "prix": 19
   },
   {
    "ean": "0840056191341",
    "libelle": "CHARG MAGSAF 3EN1 MOPHIE",
    "prix": 19
   },
   {
    "ean": "7640186967785",
    "libelle": "VIDEOPROJ PHIL NEOPIX110",
    "prix": 19,
    "note": "fin de vie (implantation du 05/12/2026)"
   },
   {
    "ean": "7640186960458",
    "libelle": "VIDEOPROJ PHILIPS NEOPIX100",
    "prix": 19,
    "note": "nouveau (implantation Pack 3+1 du 05/12/2026, zone des articles à 19 €) — prix à confirmer"
   }
  ]
 },
 "reglePack31": "pack31 : articles du panneau 3+1 (les articles absents du site sont aussi dans « accessoires » avec « prixReference »: true : 49 € hors pack pour ceux à 1 €, 99 € pour ceux à 19 €, tant que le vrai prix n'est pas connu) — détail : (EAN, libellé du panneau, prix comme 4e accessoire : 1 € ou 19 €). Le Simulateur smartphones retrouve l'article du catalogue en ligne par l'EAN (ou par « id » quand le coloris n'est pas en ligne) et lui met le badge « 3+1 » ; un article du panneau absent du catalogue, scanné à la douchette, devient l'« Accessoire bonus 3+1 » (1 € ou 19 €) avec le libellé du panneau. Remplace la liste fixe du simulateur.",
 "fraicheur": {
  "omniMaxHeures": 48,
  "finDeVieJours": 7,
  "regle": "omniMaxHeures : au-delà, un bonus d'orange.fr SANS période affichée n'est plus compté (sans grille) ; un bonus avec période « valable du … au … » compte jusqu'à sa fin. finDeVieJours : un mobile absent d'orange.fr depuis ce nombre de jours (dernier relevé de sa fiche) passe dans « Fin de vie / indisponible », tout en bas des listes."
 }
};
