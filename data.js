// Contenus du calendrier : à modifier ici, sans toucher au reste du code.
window.AVENT = {
  year: 2026,
  // URL publique du site (GitHub Pages), à renseigner puis relancer tools/build.py
  baseUrl: "https://cesi-strasbourg.github.io/advent-calendar/",
  siteUrl: "https://strasbourg.cesi.fr/",
  // Journée portes ouvertes affichée dans le panneau (disparaît le lendemain)
  event: {
    year: 2026, month: 12, day: 5,
    title: "Journée portes ouvertes",
    where: "Campus de Strasbourg",
    url: "https://www.cesi.fr/jpo/"
  },
  // Badges : débloqués quand N portes sont ouvertes (images générées par tools/build.py)
  badges: [
    { n: 6,  name: "Curieux·se",       img: "assets/badges/badge-6.png" },
    { n: 12, name: "Éclaireur·se",     img: "assets/badges/badge-12.png" },
    { n: 18, name: "Découvreur·se",    img: "assets/badges/badge-18.png" },
    { n: 24, name: "Explorateur·rice", img: "assets/badges/badge-24.png" }
  ],
  // Jours du calendrier ; l'ordre d'affichage est mélangé à chaque chargement de la page
  order: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],
  // Tuiles doubles, par POSITION affichée (0 = première tuile), selon le nombre de colonnes
  // (3 mobile, 4 tablette/portable, 6 grand écran)
  wide: { 3: [0, 11, 23], 4: [0, 5, 10, 23], 6: [0, 3, 6, 15, 18, 23] },
  // Motifs dessinés (voir index.html) répartis sur les tuiles
  motifs: ["tree", "gift", "star", "mug", "cane", "flake", "bauble", "hat", "stocking", "house", "holly", "mitten"],
  sectors: {
    qse:   { label: "QSE & Développement durable", icon: "🌱", color: "#2f9e74" },
    btp:   { label: "BTP & Génie civil",           icon: "🏗️", color: "#e8893a" },
    indus: { label: "Industrie & Innovation",      icon: "⚙️", color: "#3f7fd0" },
    info:  { label: "Informatique & Numérique",    icon: "💻", color: "#7c5ce0" },
    rh:    { label: "RH & Management",             icon: "🤝", color: "#d6457f" },
    all:   { label: "Tous secteurs",               icon: "🎁", color: "#dd3b4a" }
  },
  days: [
    { d: 1,  s: "btp", url: "https://www.cesi.fr/formation/mastere-professionnel-manager-de-direction-operationnelle-btp-en-alternance-2193884/",   riddle: "Qui monte un marché de Noël entier en 48 heures sans que rien ne s'effondre ?", hint: "Casque sur la tête et plans sous le bras.", job: "Conducteur·rice de travaux", blurb: "Organise et pilote un chantier : équipes, délais, budget et sécurité." },
    { d: 2,  s: "info", url: "https://www.cesi.fr/formation/bachelor-concepteur-trice-developpeur-se-informatique-2498869/",  riddle: "Qui fait en sorte que la liste de cadeaux en ligne ne plante pas la veille de Noël ?", hint: "Son métier s'écrit en lignes de code.", job: "Développeur·se web", blurb: "Conçoit et fait évoluer les sites et applications que nous utilisons tous les jours." },
    { d: 3,  s: "qse", url: "https://www.cesi.fr/formation/bachelor-responsable-qualite-securite-environnement-en-alternance-2498878/",   riddle: "Qui vérifie que le sapin, les guirlandes et les bougies ne transforment pas le salon en brasier ?", hint: "La prévention des risques, c'est son quotidien.", job: "Responsable QSE", blurb: "Veille à la qualité, à la sécurité et à l'environnement dans une entreprise ou sur un site." },
    { d: 4,  s: "rh", url: "https://www.cesi.fr/formation/mastere-professionnel-manager-des-ressources-humaines-en-alternance-2555146/",    riddle: "Qui recrute, forme et motive les centaines de lutins de l'atelier du Père Noël ?", hint: "Il ou elle s'occupe des équipes, pas des jouets.", job: "Responsable RH", blurb: "Recrute, accompagne et fait grandir les équipes d'une organisation." },
    { d: 5,  s: "indus", url: "https://strasbourg.cesi.fr/", riddle: "Qui règle la chaîne qui emballe des milliers de cadeaux à l'heure ?", hint: "Des machines, un atelier et zéro minute perdue.", job: "Ingénieur·e production", blurb: "Organise et optimise la fabrication pour produire mieux, plus vite et en sécurité." },
    { d: 6,  s: "info", url: "https://www.cesi.fr/formation/mastere-professionnel-manager-en-infrastructures-et-cybersecurite-des-si-en-alternance-2371644/",  riddle: "Qui protège la boutique en ligne des pirates qui voudraient voler les cadeaux ?", hint: "Un gardien… mais numérique.", job: "Expert·e en cybersécurité", blurb: "Protège les systèmes et les données contre les attaques informatiques." },
    { d: 7,  s: "btp", url: "https://www.cesi.fr/formation/ingenieur-e-btp-cursus-en-3-ans-par-lapprentissage-2513467/",   riddle: "Qui calcule qu'un toit de chalet tient sous 40 cm de neige ?", hint: "Les mathématiques servent à ne rien laisser tomber.", job: "Ingénieur·e structure", blurb: "Dimensionne les structures pour qu'un bâtiment soit solide, sûr et économe." },
    { d: 8,  s: "qse", url: "https://strasbourg.cesi.fr/",   riddle: "Qui fait baisser la facture énergétique des illuminations de la ville ?", hint: "Briller oui, gaspiller non.", job: "Chargé·e de transition énergétique", blurb: "Réduit la consommation d'énergie et accompagne le passage à des solutions durables." },
    { d: 9,  s: "rh", url: "https://www.cesi.fr/formation/bachelor-charge-e-des-ressources-humaines-en-alternance-2498881/",    riddle: "Qui construit un planning équitable pour que chacun puisse fêter Noël en famille ?", hint: "Il ou elle jongle avec les congés et les contraintes.", job: "Gestionnaire RH", blurb: "Gère les plannings, les contrats et la paie, et fait tourner le quotidien des équipes." },
    { d: 10, s: "indus", url: "https://strasbourg.cesi.fr/", riddle: "Qui invente le jouet de demain, de l'idée au prototype ?", hint: "Beaucoup de croquis, d'essais et de prototypes.", job: "Ingénieur·e R&D", blurb: "Conçoit et teste les produits et les procédés innovants de demain." },
    { d: 11, s: "info", url: "https://www.cesi.fr/formation/ingenieur-e-en-sciences-du-numerique-majeure-data-science-et-intelligence-artificielle-cursus-en-3-ans-2513522/",  riddle: "Qui suit un million de colis et repère les retards grâce aux données ?", hint: "Les chiffres lui parlent.", job: "Data analyst", blurb: "Collecte et analyse les données pour aider à prendre de meilleures décisions." },
    { d: 12, s: "btp", url: "https://www.cesi.fr/formation/bachelor-charge-e-daffaires-btp-cursus-en-1-an-en-alternance-2169026/",   riddle: "Qui rénove un vieux bâtiment pour qu'il consomme moins, sans changer sa façade ?", hint: "Isolation, chauffage et patrimoine.", job: "Chargé·e d'affaires en rénovation", blurb: "Pilote des projets de rénovation, du devis à la livraison." },
    { d: 13, s: "qse", url: "https://www.cesi.fr/formation/bachelor-responsable-qualite-securite-environnement-en-alternance-2498878/",   riddle: "Qui prépare le plan d'évacuation d'un marché qui accueille 5 000 visiteurs ?", hint: "Il ou elle pense à tout ce qui pourrait mal tourner, pour que rien ne tourne mal.", job: "Responsable prévention des risques", blurb: "Identifie les risques et met en place les mesures qui protègent les personnes et les biens." },
    { d: 14, s: "rh", url: "https://strasbourg.cesi.fr/",    riddle: "Qui aide une équipe à rester soudée quand le stress de décembre monte ?", hint: "Son meilleur outil : l'écoute.", job: "Manager d'équipe", blurb: "Coordonne une équipe, fixe le cap et donne à chacun les moyens de réussir." },
    { d: 15, s: "indus", url: "https://www.cesi.fr/formation/bachelor-responsable-performance-industrielle-en-alternance-2498873/", riddle: "Qui fait rouler les camions de livraison sans panne ni gaspillage ?", hint: "Chaque trajet compte.", job: "Responsable logistique", blurb: "Organise les flux de marchandises, des stocks jusqu'à la livraison." },
    { d: 16, s: "info", url: "https://www.cesi.fr/formation/bachelor-concepteur-trice-developpeur-se-informatique-2498869/",  riddle: "Qui crée l'appli qui indique où se trouve ton colis en temps réel ?", hint: "Il ou elle dessine l'écran et fait marcher les coulisses.", job: "Concepteur·rice développeur·se d'applications", blurb: "Imagine, développe et maintient des applications, du besoin à la mise en ligne." },
    { d: 17, s: "btp", url: "https://www.cesi.fr/formation/ingenieur-e-btp-cursus-en-3-ans-par-lapprentissage-2513467/",   riddle: "Qui dessine les plans de la patinoire avant le premier coup de pelle ?", hint: "Un écran, un crayon et beaucoup de précision.", job: "Projeteur·se BIM", blurb: "Réalise les plans et les maquettes numériques des bâtiments avant leur construction." },
    { d: 18, s: "qse", url: "https://strasbourg.cesi.fr/",   riddle: "Qui mesure les déchets des fêtes… et cherche comment les réduire ?", hint: "Le meilleur déchet est celui qu'on ne produit pas.", job: "Responsable environnement", blurb: "Réduit l'impact environnemental d'une organisation : déchets, énergie, eau, carbone." },
    { d: 19, s: "indus", url: "https://strasbourg.cesi.fr/", riddle: "Qui veille sur les robots qui trient les colis pendant que tout le monde dort ?", hint: "Les machines tombent en panne… sauf si on s'en occupe.", job: "Technicien·ne en automatisme et maintenance", blurb: "Installe, règle et répare les systèmes automatisés des usines." },
    { d: 20, s: "info", url: "https://www.cesi.fr/formation/bachelor-administrateur-trice-systemes-et-reseaux-en-alternance-2498870/",  riddle: "Qui fait tenir le réseau pour que la visio en famille ne coupe pas ?", hint: "Câbles, serveurs et Wi-Fi.", job: "Administrateur·rice systèmes et réseaux", blurb: "Installe et maintient les infrastructures qui font fonctionner les entreprises." },
    { d: 21, s: "rh", url: "https://strasbourg.cesi.fr/",    riddle: "Qui accompagne un·e alternant·e de son premier jour à son premier poste ?", hint: "Un métier tourné vers les gens et leur avenir.", job: "Responsable de formation", blurb: "Conçoit, anime et suit des parcours de formation, en lien étroit avec les entreprises." },
    { d: 22, s: "indus", url: "https://strasbourg.cesi.fr/", riddle: "Qui imagine l'usine du futur, qui consomme beaucoup moins d'énergie ?", hint: "Automatisation, numérique et efficacité.", job: "Ingénieur·e industrie du futur", blurb: "Modernise les sites industriels grâce au numérique, à l'automatisation et à la sobriété énergétique." },
    { d: 23, s: "btp", url: "https://strasbourg.cesi.fr/",   riddle: "Qui garantit que le chantier avance dans les délais et dans le budget ?", hint: "Un planning, un tableur et un téléphone qui sonne.", job: "Chef·fe de projet BTP", blurb: "Coordonne tous les acteurs d'un projet de construction, du début à la fin." },
    { d: 24, s: "all", url: "https://strasbourg.cesi.fr/",   riddle: "Et toi, quelle porte vas-tu ouvrir ?", hint: "Il y en avait 24, et ce n'est que le début.", job: "À toi de choisir !", blurb: "Informatique, BTP, industrie, QSE, RH : toutes les portes sont ouvertes au campus de Strasbourg.", final: true }
  ]
};
