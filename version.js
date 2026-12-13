/* =========================================================
   LE CHAUDRON — version.js
   Le numéro de version de l'app et l'historique des changements.
   À CHAQUE mise à jour : change le numéro et ajoute une entrée
   EN HAUT de l'historique. C'est ce numéro qui dit aux téléphones
   qu'une nouvelle version est disponible.

   Numérotation X.Y.Z :
     X = grosse refonte, Y = nouvelle fonction, Z = petite correction
   ========================================================= */

const VERSION = { numero: '8.2.0', date: '2026-12-13' };

const HISTORIQUE = [
  { numero: '8.2.0', date: '2026-12-13', nouveautes: [
    "Plus d'écran « Au tour de… » ni d'écran de défausse : le nom de la sorcière passe rapidement sur l'écran de jeu, et on peut scanner tout de suite.",
    "Scanner une carte pendant que le chaudron parle lui coupe la parole, et la carte compte. Scannée juste après un brassage, elle passe au tour suivant et devient la 1re carte de la sorcière suivante.",
  ]},
  { numero: '8.1.0', date: '2026-12-13', nouveautes: [
    "De 2 à 4 sorcières : plus de couleur de fumée après un brassage (on connaît déjà les familles de sa recette).",
    "Plus d'appel de carte : en début de tour, on prend une carte visible au centre ou on pioche. Les échanges se font pendant la phase de table.",
    "Amulette de suie : elle protège maintenant d'une explosion (le téléphone la propose quand le chaudron explose).",
  ]},
  { numero: '8.0.0', date: '2026-12-13', nouveautes: [
    "De 2 à 4 sorcières : en début de manche, chacune découvre en secret les familles de sa recette. Apprentie : dans l'ordre. Sorcière : sans l'ordre. Archimage : toutes sauf une.",
    "Le secret se revoit à tout moment dans le grimoire (📖).",
    "Nouvelle option « Phase de table » : avant chaque tour de table, un sablier d'une minute pour échanger à la criée (on n'annonce que des familles).",
    "Nouvelle option « Recettes de 4 ingrédients » : main de 5 cartes, on brasse 4 cartes.",
  ]},
  { numero: '7.8.0', date: '2026-12-13', nouveautes: [
    "Aperçu de la caméra dans la case à scanner : il remplit toujours la case. Avant, sur certains téléphones, il apparaissait parfois en petit au milieu de la carte.",
  ]},
  { numero: '7.7.0', date: '2026-12-13', nouveautes: [
    "Une carte qui a reçu une croix rouge ne peut plus être scannée pendant la manche : le chaudron le dit (« Croix rouge ! Celui-là, je l'ai déjà recraché… »).",
  ]},
  { numero: '7.6.0', date: '2026-12-13', nouveautes: [
    "La caméra s'affiche dans l'emplacement de la carte à scanner : dans la 1 pour la première carte, puis dans la 2, puis dans la 3.",
    "En partie, la caméra a exactement les mêmes réglages que l'écran de test des QR codes (avant, une erreur la faisait lire au ralenti pendant toute la partie).",
    "L'option « Voir la caméra » est retirée : l'aperçu est maintenant dans les cartes.",
  ]},
  { numero: '7.5.0', date: '2026-12-13', nouveautes: [
    "Appel de carte : si l'adversaire a la carte, elle te la donne et tu lui donnes en échange une carte de ta main, au choix. Elle ne pioche plus, donc sa main reste à 4 cartes même si la pioche est vide.",
  ]},
  { numero: '7.4.0', date: '2026-12-13', nouveautes: [
    "En partie, la caméra lit aussi vite que dans l'écran de test dès qu'une carte peut être montrée (y compris pour choisir un pouvoir).",
    "La vidéo cachée de la caméra a retrouvé une vraie taille : certains téléphones ralentissaient une vidéo minuscule.",
    "Si l'image de la caméra se fige, l'app la relance toute seule.",
    "Nouvelle option « Voir la caméra » (⚙ et écran de préparation) : un petit cadre en haut montre ce que voit la caméra, pour bien viser.",
  ]},
  { numero: '7.3.0', date: '2026-12-13', nouveautes: [
    "Cartes lues de plus loin : l'app repère où se trouve le QR code dans l'image (là où le noir et blanc est le plus serré) et zoome dessus, même si la carte n'est pas au centre.",
    "Image rendue plus nette avant la lecture : aide pour les cartes loin (QR code minuscule) et pour les cartes trop près (floues).",
  ]},
  { numero: '7.2.0', date: '2026-12-12', nouveautes: [
    "Lecture des cartes plus rapide : l'app retient où les joueurs montrent leurs cartes et regarde d'abord à cet endroit, en zoom.",
    "Moins de batterie : quand rien ne bouge devant la caméra, l'app n'analyse presque plus l'image, et elle ne lit jamais deux fois la même image.",
    "Sur Android, le lecteur de QR code intégré au téléphone (rapide et économe) travaille plus souvent.",
  ]},
  { numero: '7.1.0', date: '2026-12-08', nouveautes: [
    "Les nouvelles cartes portent une adresse dans leur QR code : scannées avec l'appareil photo du téléphone, elles ouvrent l'app avec une page qui explique comment l'installer (iPhone ou Android).",
    "L'app lit les deux sortes de QR codes : les anciennes cartes (CHAUDRON-07) et les nouvelles (…/chaudron/?07).",
  ]},
  { numero: '7.0.2', date: '2026-12-05', nouveautes: [
    "La Pleine Lune reste cachée même si le téléphone garde en mémoire l'ancien écran d'accueil.",
  ]},
  { numero: '7.0.1', date: '2026-12-05', nouveautes: [
    "La Pleine Lune est désactivée pour l'instant : elle n'apparaît plus dans le menu de l'accueil.",
  ]},
  { numero: '7.0.0', date: '2026-12-05', nouveautes: [
    "Les règles illustrées du Concours sont dans l'app : bouton « Règles du Concours » sur l'écran de préparation, et bouton « Règles » dans ⚙ pendant la partie.",
  ]},
  { numero: '6.9.1', date: '2026-12-01', nouveautes: [
    "Le bouton « Tester les QR codes des cartes » est maintenant bien visible sur l'écran de préparation, juste au-dessus de « Commencer la quête » (il était caché au fond des options).",
  ]},
  { numero: '6.9.0', date: '2026-12-01', nouveautes: [
    "Moins gourmande en batterie : la caméra filme à 15 images/s et n'analyse vite que quand on attend une carte (sinon toutes les 0,6 s), le fond tourne à 24 images/s, rien n'est dessiné pendant la veille ni quand la fumée est cachée.",
    "Nouvelle option « Économie de batterie » (⚙ et options de jeu) : fond fixe qui ne bouge que pour changer de couleur, sans bulles. Elle s'active toute seule sous 20 % de batterie (Android).",
  ]},
  { numero: '6.8.0', date: '2026-12-01', nouveautes: [
    "Caméra plus solide : une erreur pendant la lecture d'une carte (par exemple après une carte pouvoir) ne peut plus arrêter la caméra, et l'app relance la caméra toute seule si le téléphone la coupe (téléphone collé à l'oreille, appel…).",
    "Nouvelle option de test (Préparation › Sortilèges) : « Tester les QR codes des cartes », pour vérifier les 30 cartes en les scannant une par une.",
  ]},
  { numero: '6.7.3', date: '2026-11-13', nouveautes: [
    "Le chaudron ne dit plus la phrase des ingrédients instables en début de manche : la partie enchaîne directement. Le rappel reste affiché en bas de sa boîte de dialogue.",
  ]},
  { numero: '6.7.2', date: '2026-11-11', nouveautes: [
    "Rythme plus rapide : 1 seconde avant les sons, entre deux icônes, après le dernier son et entre deux phrases du chaudron.",
  ]},
  { numero: '6.7.1', date: '2026-11-11', nouveautes: [
    "Plus rapide : images du chaudron, du titre, des sorcières et des icônes allégées (5 Mo → 0,8 Mo), et les anciennes illustrations cachées derrière les cartes ne sont plus téléchargées.",
    "Corrections : plus d'écran de passage ni d'écran de fin qui s'affiche par-dessus l'accueil quand on quitte une partie au mauvais moment ; un double appui sur « Au suivant » ne saute plus de joueuse ; plus d'image manquante au démarrage.",
  ]},
  { numero: '6.7.0', date: '2026-11-11', nouveautes: [
    "Pleine Lune et solo : comme au Concours, les cartes qui ne sont pas dans la recette sont éliminées (écran Défausse après chaque essai, cartes grisées dans la main). Plus de bouton d'annonce.",
    "La main ✋ montre les visuels des cartes, avec leur petit chiffre.",
    "Mode expert : les icônes de réponse remontent juste sous les cartes, centrées.",
  ]},
  { numero: '6.6.2', date: '2026-11-09', nouveautes: [
    "Icônes de réponse sous les cartes 10 % plus petites.",
  ]},
  { numero: '6.6.1', date: '2026-11-09', nouveautes: [
    "Rappel des instables : plus de symbole d'avertissement, une barre verticale entre les deux familles.",
  ]},
  { numero: '6.6.0', date: '2026-11-09', nouveautes: [
    "Les icônes des familles deviennent des ronds brillants de la couleur de chaque famille (préparation, main, rappel des instables, légende des fumées).",
  ]},
  { numero: '6.5.1', date: '2026-11-08', nouveautes: [
    "Main ✋ : les cartes défaussées pendant la manche sont grisées et ne peuvent plus être choisies.",
  ]},
  { numero: '6.5.0', date: '2026-11-08', nouveautes: [
    "L'explosion revient : 2 ingrédients instables par manche, hors de toutes les recettes. Le chaudron annonce leurs deux familles en début de manche, et un rappel reste affiché en bas de sa boîte de dialogue.",
    "Brasser les deux instables ensemble : explosion, la sorcière passe son prochain tour et défausse les deux cartes.",
  ]},
  { numero: '6.4.0', date: '2026-11-08', nouveautes: [
    "Les pouvoirs reviennent, dans la pioche : 2 à 4 par partie selon le nombre de familles (l'app les tire au sort et les annonce au début). Pioché, un pouvoir se pose devant soi ; un pouvoir par tour au maximum, puis il va à la défausse.",
    "Pouvoirs rééquilibrés : Œil de chouette (brassage secret), Langue de serpent (dit aussi la place), Amulette de suie (refuse un appel de carte), Sablier (défausse, refais ta main et rebrasse), Balai rapide (pioche 2, garde 1), Chat noir (échange une carte au hasard).",
  ]},
  { numero: '6.3.1', date: '2026-11-08', nouveautes: [
    "La couleur de la fumée revient à la fin du brassage, juste après les sons (une famille qui manque à la recette de la sorcière qui vient de brasser).",
  ]},
  { numero: '6.3.0', date: '2026-11-08', nouveautes: [
    "Écrans de passage simplifiés : début de manche (2,5 s), « Au tour de … » avec bouton Brasser, fin de tour avec le visuel des cartes à défausser et bouton Au suivant, victoire de manche avec le visuel de la recette et bouton Manche suivante.",
    "Rien ne peut être scanné pendant ces écrans.",
  ]},
  { numero: '6.2.0', date: '2026-11-08', nouveautes: [
    "Nouvelles icônes de réponse : coche verte (bonne place), flèches orange (mauvaise place), sorcières bleues (dans une autre recette), croix rouge (absent).",
    "La grande carte du scan est toujours la même image que la petite : images chargées dès le début de la partie, plus d'ancienne carte dessinée pendant le chargement, et plus de losange numéroté par-dessus.",
    "La fumée qui indique une famille manquante n'apparaît plus à la fin du brassage, mais au début du tour suivant de la même sorcière.",
  ]},
  { numero: '6.1.0', date: '2026-11-07', nouveautes: [
    "Nouvelles images des 24 cartes ingrédients (PDF Cartes_APP).",
    "Plus de nom sous les cartes : la grande icône de réponse est juste sous la carte.",
  ]},
  { numero: '6.0.1', date: '2026-11-07', nouveautes: [
    "L'écran de préparation (sorcières, familles, options) défile de nouveau au doigt.",
  ]},
  { numero: '6.0.0', date: '2026-11-07', nouveautes: [
    "Nouvelles règles de 2 à 4 sorcières : main de départ de 4 cartes, appel de carte chez une adversaire au début du tour, on brasse toujours 3 cartes (recettes de 3 ingrédients à chaque manche).",
    "À la fin du tour, l'app dit quelles cartes défausser (celles qui ne servent à aucune recette), puis on refait sa main à 4 cartes.",
    "La couleur de la fumée donne une famille qui manque à la recette de la sorcière dont c'est le tour.",
    "Retirés pour l'instant : pouvoirs, ingrédients instables (explosion), passer à gauche, mode expert automatique de la manche 3.",
    "Seule : on joue avec le principe de la Pleine Lune (une recette, un nombre d'essais limité), avec le choix de la taille de la recette.",
    "Si aucune carte n'est scannée pendant 3 minutes, l'app s'endort (caméra, musique et écran) ; un toucher la réveille.",
  ]},
  { numero: '5.9.0', date: '2026-11-07', nouveautes: [
    "Familles en jeu : avant la partie, on choisit les familles d'ingrédients utilisées (au moins assez pour les recettes : 2 à 5 selon le nombre de sorcières).",
    "Les recettes, les ingrédients instables, la main et la légende des fumées n'utilisent que ces familles. Scanner une carte d'une autre famille fait réagir le chaudron.",
  ]},
  { numero: '5.8.0', date: '2026-11-07', nouveautes: [
    "Le personnage de l'écran de jeu descend de 30 px.",
    "Plus de mots coupés dans le nom des cartes (un nom trop long rétrécit pour tenir dans son cadre).",
    "La main ne s'active qu'une fois que le chaudron a fini de parler.",
    "Nouveau fichier polices.css : les polices de l'app se changent avec l'assistant des polices.",
  ]},
  { numero: '5.7.1', date: '2026-11-07', nouveautes: [
    "Le nom des cartes est plus gros, dans un cadre doré au fond sombre (le même que les anciens mots de réponse).",
  ]},
  { numero: '5.7.0', date: '2026-11-07', nouveautes: [
    "Le nom de chaque carte est écrit en grand sous la carte, avec la grande icône de réponse en dessous.",
    "Plus de texte de fumée ni de texte sous les icônes de réponse.",
    "Quand toutes les cartes sont jetées, 3 secondes de pause avant les sons ; chaque icône apparaît avec son son ; 3 secondes de silence avant que le chaudron parle.",
    "La couleur du chaudron est plus dense et correspond mieux à la couleur de la famille.",
  ]},
  { numero: '5.6.1', date: '2026-11-07', nouveautes: [
    "Retour à l'écran de jeu debout de la version 5.5.0 (l'écran à l'horizontale de la 5.6.0 est annulé).",
  ]},
  { numero: '5.5.0', date: '2026-11-06', nouveautes: [
    "Lecture des QR codes : de plus près (carte floue ou très grande) et de plus loin (zoom automatique, y compris sur les côtés de l'image).",
    "Dans le noir : l'image de la caméra est éclaircie avant la lecture, et l'écran s'éclaire sur les bords pour éclairer les cartes (réglable dans ⚙).",
  ]},
  { numero: '5.4.0', date: '2026-11-06', nouveautes: [
    "Lecture des QR codes améliorée : image de la caméra plus nette, analyse plus rapide, centre de l'image lu en pleine résolution, et détecteur du téléphone quand il existe.",
    "Les cartes pouvoir ont un QR code : on les scanne pour choisir son pouvoir après une manche gagnée, puis pour l'utiliser au début de son tour.",
    "Le marché est retiré pour l'instant.",
  ]},
  { numero: '5.3.3', date: '2026-11-05', nouveautes: ["Plus de visages à côté des noms des sorcières."]},
  { numero: '5.3.2', date: '2026-11-05', nouveautes: ["Plus de numéro d'ordre sur les cartes jetées."]},
  { numero: '5.3.1', date: '2026-11-05', nouveautes: ["Numéro d'ordre des cartes plus petit, en bas à gauche."]},
  { numero: '5.3.0', date: '2026-11-05', nouveautes: ["Les cartes de l'app sont maintenant tes cartes illustrées (images/cartes-ingredients)."]},
  { numero: '5.2.7', date: '2026-11-05', nouveautes: ["Accueil : ombre portée plus diffuse."]},
  { numero: '5.2.6', date: '2026-11-05', nouveautes: ["Accueil : ombre portée sur le personnage et le titre pour les détacher du fond."]},
  { numero: '5.2.5', date: '2026-11-05', nouveautes: ["Portraits des sorcières plus grands : en jeu à côté du nom, et en grand sur l'écran « Au tour de… »."]},
  { numero: '5.2.4', date: '2026-11-04', nouveautes: ["Accueil : le personnage est plus grand et plus haut."]},
  { numero: '5.2.3', date: '2026-11-04', nouveautes: [
    "À chaque arrivée sur l'accueil, le chaudron prend une de ses 10 poses au hasard.",
  ]},
  { numero: '5.2.2', date: '2026-11-04', nouveautes: [
    "App allégée : images à la bonne taille, musiques et voix compressées (environ 3 fois moins à télécharger).",
    "Le fond animé calcule deux fois moins : le téléphone chauffe moins et la batterie dure plus longtemps.",
    "Le lecteur de QR codes est inclus dans l'app : elle marche entièrement hors ligne.",
  ]},
  { numero: '5.2.1', date: '2026-11-04', nouveautes: [
    "Plus de bouton Brasser : le brassage part quand toutes les cases sont remplies. « Au suivant » et la main sont toujours affichés : « Au suivant » s'allume après les résultats, la main se grise une fois les cartes choisies.",
    "Titres des cartes tous à la même taille, sur deux lignes si besoin. Portrait et cartes un peu plus bas ; personnage de l'accueil plus grand.",
  ]},
  { numero: '5.2.0', date: '2026-11-04', nouveautes: [
    "Les 4 sorcières ont leur portrait : en médaillon sur l'écran de préparation, et en buste à côté de son nom pendant son tour.",
  ]},
  { numero: '5.1.2', date: '2026-11-04', nouveautes: [
    "Correction : après avoir penché le téléphone, les boutons répondent de nouveau au toucher.",
  ]},
  { numero: '5.1.1', date: '2026-11-04', nouveautes: [
    "L'écran ne pivote plus quand on penche le téléphone : l'app reste toujours en portrait.",
  ]},
  { numero: '5.1.0', date: '2026-11-04', nouveautes: [
    "Nouvelles cartes d'après la maquette, avec les illustrations du dossier images/ingredients (même dessin que les cartes imprimées).",
    "Écran de jeu dans les polices de l'accueil ; polices incluses dans l'app (dossier polices/).",
    "Roue crantée à la place du livre : fenêtre d'options pour couper les voix, la musique et l'ambiance (et ouvrir le grimoire).",
    "Préparation : options de jeu dans un onglet déroulant. Les écrans ne glissent plus sous le doigt.",
    "La musique de l'accueil et de la manche 1 continue sans recommencer. Plus de flèche sur « Au suivant ».",
  ]},
  { numero: '5.0.0', date: '2026-11-04', nouveautes: [
    "Nouvelles règles du Concours à 2, 3 ou 4 sorcières : chacune a sa propre recette secrète (aucun ingrédient en commun). Pour gagner une manche, il faut brasser toute sa recette dans le bon ordre.",
    "Nouvelle réponse : l'Œil, quand l'ingrédient est dans la recette d'une autre sorcière. Les sons passent d'abord, puis les icônes et la fumée.",
    "Manches : Apprentie 3 ingrédients, Sorcière 4, Archimage 4 en mode expert.",
    "Plus de marché, plus d'ingrédient secret, plus d'annonce : à la fin de chaque tour, l'app rappelle de défausser jusqu'à 4 cartes et de passer une carte à gauche.",
    "L'Œil de triton devient la Queue de lézard. Le solo et la Pleine Lune gardent les anciennes règles.",
  ]},
  { numero: '4.2.1', date: '2026-11-03', nouveautes: [
    "Haut de l'écran de jeu d'après la maquette : la sorcière du tour et, collé à droite, le bouton Brasser ou Au suivant. Les cartes sont juste dessous et ne bougent plus.",
  ]},
  { numero: '4.2.0', date: '2026-11-03', nouveautes: [
    "Une musique par manche : manche 1, manche 2, manche 3, et une pour la Pleine Lune (dossier musique/). Elle change en fondu au début de chaque manche.",
    "L'écran d'accueil tient dans l'écran, sans défiler.",
  ]},
  { numero: '4.1.5', date: '2026-11-03', nouveautes: [
    "Plus rien ne bouge quand un bouton apparaît : personnage, boîte de dialogue et annonce restent fixés en bas, la fumée et les cartes gardent leur place.",
    "Le bouton « J'annonce la recette » reste affiché, grisé quand on ne peut pas annoncer.",
    "Cartes remontées à 20 px sous le bouton Brasser ; les pouvoirs passent sous la fumée.",
  ]},
  { numero: '4.1.4', date: '2026-11-03', nouveautes: [
    "Les cartes ne bougent plus quand les boutons changent : la place est réservée au-dessus.",
    "La fumée se place entre le personnage et le bord droit de l'écran.",
    "Boutons du jeu 5 % plus petits ; nom de la manche et de la sorcière dans la police du menu de l'accueil.",
  ]},
  { numero: '4.1.3', date: '2026-11-03', nouveautes: [
    "Personnage un peu plus grand, plus à gauche et plus haut ; boîte de dialogue remontée ; dégradés réduits.",
    "Les pictos des familles et des réponses sont en PNG (fam-….png, rep-….png). S'il en manque un, l'app reprend le .svg.",
  ]},
  { numero: '4.1.2', date: '2026-11-03', nouveautes: [
    "Personnage plus grand, rogné sur la gauche comme sur la maquette.",
    "Dégradé bordeaux en haut et en bas de l'écran de jeu.",
  ]},
  { numero: '4.1.1', date: '2026-11-03', nouveautes: [
    "Écran de jeu ajusté sur la nouvelle maquette : réponses dans une pastille sous chaque carte, fumée sous les cartes, boîte de dialogue sur toute la largeur, « J'annonce la recette » dessous, personnage plus grand.",
    "La boîte de dialogue n'affiche plus que les phrases du chaudron (plus de consignes).",
  ]},
  { numero: '4.1.0', date: '2026-11-03', nouveautes: [
    "Nouvel écran de jeu d'après la maquette : la sorcière du tour, Brasser, les cases des cartes, l'annonce et la boîte de dialogue en bas.",
    "Le personnage du chaudron apparaît à côté de la boîte de dialogue : 10 postures, une par phrase (colonne « Posture » du Google Sheet), avec un petit glissement à chaque phrase.",
    "Écran titre : le personnage derrière le logo.",
    "Pour retirer la dernière carte jetée, on la touche. Musique et ambiance se règlent dans le grimoire.",
  ]},
  { numero: '4.0.1', date: '2026-11-03', nouveautes: [
    "Il n'y a plus que les emplacements des cartes de la manche (3, 4 ou 5) : la case « facultatif » disparaît.",
    "Quand on quitte la partie, tout s'arrête aussitôt : voix, sons, musique, ambiance, caméra et annonces en attente.",
    "Les phrases affichées sont celles du Google Sheet (onglet « Voix à enregistrer ») : le texte correspond maintenant à la voix enregistrée.",
  ]},
  { numero: '4.0.0', date: '2026-11-03', nouveautes: [
    "Nouveau style « Cauldrons », façon jeu de rôle : logo, menu avec curseur, cadres dorés, boîte de dialogue du chaudron.",
    "Le fond est le chaudron vu de haut : un tourbillon animé avec une surface liquide et des bulles. Quand la fumée prend une couleur, une brume de cette couleur traverse l'écran et le fond perd ses couleurs pour la faire ressortir.",
    "L'image de la caméra n'est plus affichée : elle lit toujours les QR codes, en silence.",
    "Nouvelle icône pour installer l'app sur l'écran d'accueil.",
  ]},
  { numero: '3.2.1', date: '2026-11-02', nouveautes: [
    "Correction : l'app ne se fige plus si index.html n'est pas à jour (le bouton d'annonce est ajouté tout seul).",
    "En cas d'erreur, un message s'affiche à l'écran avec le numéro de version, au lieu d'une app figée.",
  ]},
  { numero: '3.2.0', date: '2026-11-02', nouveautes: [
    "Ingrédient secret : en début de manche, l'app appelle chaque sorcière à tour de rôle et lui montre en secret un ingrédient de la recette.",
    "L'annonce se fait avant de brasser, ou juste après avoir entendu sa réponse (bouton « J'annonce maintenant »). Une seule annonce par tour.",
    "Rappel « Le marché se refait » après chaque tour de table.",
  ]},
  { numero: '3.1.0', date: '2026-11-02', nouveautes: [
    "Nouvelle façon de gagner, comme au Cluedo : pendant ton tour, au lieu de brasser, tu peux annoncer la recette en secret (bouton « J'annonce la recette »), sans avoir besoin des cartes.",
    "Annonce juste : tu gagnes la manche. Annonce fausse : tu es chassée jusqu'à la fin de la manche (tu peux encore échanger). S'il ne reste qu'une sorcière, elle gagne.",
    "En solo, une annonce fausse compte 3 brassages de plus ; en Pleine Lune, elle coûte 2 essais.",
    "Retour aux brassages complets : la potion qui mijote, les points et l'impatience de la version 3.0.0 sont retirés.",
  ]},
  { numero: '3.0.0', date: '2026-11-02', nouveautes: [
    "Nouvelle règle « La potion mijote » : un ingrédient à la bonne place reste dans la potion (on pose la carte au centre), et les brassages suivants ne remplissent que les places libres.",
    "Points : chaque ingrédient posé dans la potion rapporte 1 point. Quand la potion est complète, la plus forte en points gagne la manche ; en cas d'égalité, celle qui a terminé la potion.",
    "« Le chaudron s'impatiente » : si toute la recette a été entendue et qu'un tour de table passe sans nouvel ingrédient, chacune donne une carte au hasard à sa voisine de gauche.",
    "Avec l'Œil de chouette, rien ne reste dans la potion ce tour-ci (pour garder le secret).",
    "En mode expert, les bonnes places se voient (elles restent dans la potion) ; les autres réponses restent mélangées.",
  ]},
  { numero: '2.5.0', date: '2026-11-02', nouveautes: [
    "Chaudron plus petit et cartes jetées beaucoup plus grandes (illustration et nom plus lisibles).",
    "Les cartes jetées prennent toute la largeur disponible : plus grandes à 3 ou 4 cartes, un peu moins à 5.",
    "Chaque carte jetée apparaît en grand au centre pendant un instant, puis se range (durée : dureeApercuCarte dans contenu.js).",
    "Tailles réglables dans theme.css : --taille-chaudron, --hauteur-scene, --largeur-carte.",
  ]},
  { numero: '2.4.0', date: '2026-11-02', nouveautes: [
    "La signification de la fumée est écrite sur le chaudron après chaque brassage (ex. « Fumée verte : il manque des Plantes »), et dans le grimoire.",
    "« Bonne place », « Mauvaise place » ou « Absent » s'affiche sous chaque icône de réponse, aussi en mode expert.",
    "Textes modifiables dans contenu.js : LIBELLES_REPONSES et TEXTES_FUMEE.",
  ]},
  { numero: '2.3.2', date: '2026-11-02', nouveautes: [
    "Correction du bouton « Mettre à jour » : il retélécharge maintenant chaque fichier depuis GitHub au lieu de reprendre ceux gardés en mémoire par le téléphone.",
    "Si la nouvelle version n'est pas encore arrivée sur le téléphone, le bandeau le dit au lieu de reproposer la même mise à jour.",
  ]},
  { numero: '2.3.1', date: '2026-11-02', nouveautes: [
    "2 secondes de silence entre deux phrases du chaudron (réglable avec pauseEntrePhrases dans contenu.js).",
    "Les phrases ne se coupent plus entre elles : elles passent toujours l'une après l'autre.",
  ]},
  { numero: '2.3.0', date: '2026-11-02', nouveautes: [
    "Musique de fond : tes morceaux du dossier musique/, ou une musique mystérieuse composée par l'app s'il n'y en a pas.",
    "Bouton 🎵 pendant la partie et option Musique sur l'écran de préparation.",
    "La musique baisse quand le chaudron parle, et le son se coupe quand l'app passe en arrière-plan.",
  ]},
  { numero: '2.2.0', date: '2026-11-02', nouveautes: [
    "Numéro de version affiché sur l'écran titre, avec l'historique des changements.",
    "Alerte quand une nouvelle version est en ligne, avec un bouton pour recharger.",
    "Le téléphone vérifie toujours s'il y a des fichiers plus récents avant d'utiliser ceux en mémoire.",
  ]},
  { numero: '2.1.0', date: '2026-11-02', nouveautes: [
    "Voix enregistrées : l'app joue les mp3 du dossier voix/ et lit elle-même les phrases manquantes.",
    "L'écran de préparation indique combien de voix ont été trouvées.",
  ]},
  { numero: '2.0.0', date: '2026-11-02', nouveautes: [
    "Refonte thématique : écran titre, chaudron animé, ciel étoilé, parchemins.",
    "Écrans séparés : titre, préparation, jeu, annonces de manche et de tour.",
    "Grimoire en tiroir, choix des ingrédients sans caméra, ambiance sonore.",
    "Fichiers séparés : contenu.js (textes), moteur.js (fonctionnement), images/ (icônes).",
  ]},
  { numero: '1.0.0', date: '2026-11-02', nouveautes: [
    "Première version : modes Concours et Pleine Lune, sons, fumée, lecture des QR codes.",
  ]},
];

/* ---------- Filet de sécurité : si une erreur survient, on l'affiche au lieu de figer l'app ---------- */
window.addEventListener('error', e => {
  try {
    let b = document.getElementById('bandeau-erreur');
    if (!b) {
      b = document.createElement('div'); b.id = 'bandeau-erreur';
      b.style.cssText = 'position:fixed;left:10px;right:10px;top:10px;z-index:999;padding:12px 14px;border-radius:12px;background:#5a1a1a;color:#fff;font:14px/1.35 sans-serif;box-shadow:0 6px 20px #0008';
      document.body.appendChild(b);
    }
    b.innerHTML = `<b>Oups, le chaudron a avalé une erreur.</b><br>${e.message || e}<br><small>Version ${VERSION.numero}. Vérifie que tous les fichiers de l'app sont à jour sur GitHub, puis recharge.</small>`;
  } catch (x) {}
});
