/* ============================================================
   articles.js : SOURCE DE VÉRITÉ du blog Actus Hygie.
   Ajouter un article = ajouter un objet ici (en premier)
   + créer le fichier HTML correspondant dans /articles/.
   Rubriques : libres, les filtres de l'accueil se construisent
   automatiquement à partir des rubriques présentes ici.
   RÈGLE : réutiliser une rubrique existante en priorité ;
   toute NOUVELLE rubrique doit être validée par Jeremy avant.
   "epingle": true = affiché en tête de liste, avant les
   articles triés par date (du plus récent au plus ancien).
   18/11/2026 : le blog est publié sur https://www.crossfit-hygie.fr/blog/
   dans la DA du site (généré par ~/hygie-site/blog.py sur le Pi, qui lit
   ce dépôt). actus.crossfit-hygie.fr renvoie en 301 vers /blog/<slug>/.
   "image" (facultatif) = visuel de la carte ; sinon la 1re image de
   l'article, sinon une photo de la box (N&B + rouge).
   ============================================================ */

const ARTICLES = [
  {
    "id": "newsletter-janvier-2027",
    "titre": "La newsletter de janvier 2027",
    "rubrique": "Newsletters",
    "date": "2026-12-31",
    "resume": "Bonnes fêtes ! Nouveau planning, cycle de force, vendredis Open, WOD marquants et défi squat snatch : tout ce qui t’attend en janvier.",
    "url": "articles/newsletter-janvier-2027.html"
  },
  {
    "id": "courir-sans-blessure-routine",
    "titre": "Courir sans te blesser : 20 minutes, deux fois par semaine",
    "rubrique": "Conseils",
    "date": "2026-12-27",
    "resume": "Tendon d’Achille, tibias, lombaires : ce que disent vraiment les études, le piège du kilométrage, et la routine Prévention course à activer dans l’app.",
    "url": "articles/courir-sans-blessure-routine.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/courir-sans-blessure-routine.jpg"
  },
  {
    "id": "newsletter-decembre-2026",
    "titre": "La newsletter de décembre 2026",
    "rubrique": "Newsletters",
    "date": "2026-12-01",
    "resume": "Décembre à la box : bar muscle-up, nouveau cycle et soirée de Noël 🎄",
    "url": "articles/newsletter-decembre-2026.html"
  },
  {
    "id": "challenge-decembre-100-back-squats",
    "titre": "Le défi de décembre : 100 back squats",
    "rubrique": "Challenges",
    "date": "2026-11-30",
    "resume": "100 back squats pour le temps, en :20 de travail / :10 de repos, cap 8 minutes. Test mardi 1er décembre dans le cours. Le format, les charges, et pourquoi il faut partir plus léger qu'on ne croit.",
    "url": "articles/challenge-decembre-100-back-squats.html"
  },
  {
    "id": "chad-wilkinson-1000-step-ups",
    "titre": "Chad : qui était l’homme derrière les 1 000 step-ups",
    "rubrique": "Communauté",
    "date": "2026-11-09",
    "resume": "Mercredi, on fait Chad. Avant de monter 1 000 fois sur une box, voilà qui était Chad Wilkinson, d’où vient ce WOD, et pourquoi il existe.",
    "url": "articles/chad-wilkinson-1000-step-ups.html"
  },
  {
    "id": "tension-mecanique-charge",
    "titre": "Tension mécanique : pourquoi le poids sur la barre ne fait pas tout",
    "rubrique": "Conseils",
    "date": "2026-11-08",
    "resume": "Pour gagner en force et en muscle, ce qui compte c'est la tension subie par le muscle. Ce que dit la science, ce qui fait débat, et comment on l'applique.",
    "url": "articles/tension-mecanique-charge.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/tension-mecanique-charge.jpg"
  },
  {
    "id": "frequence-cardiaque-repos-montre",
    "titre": "Fréquence cardiaque au repos : ce que ta montre ne te dit pas",
    "rubrique": "Conseils",
    "date": "2026-10-25",
    "resume": "Ta FC au repos en dit long sur ta forme, ta fatigue ou un rhume qui arrive. Comment la mesurer, la lire, et ce que ta montre ne sait pas de toi.",
    "url": "articles/frequence-cardiaque-repos-montre.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/frequence-cardiaque-repos-montre.jpg"
  },
  {
    "id": "separateur-metcon",
    "titre": "Metcon : trouve ton séparateur et gagne des places sans plus de cardio",
    "rubrique": "Conseils",
    "date": "2026-10-22",
    "resume": "Le mouvement qui te coûte le plus de temps décide de ton score. Comment le repérer, construire ton plan de split autour, et progresser en WOD sans plus de cardio.",
    "url": "articles/separateur-metcon.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/separateur-metcon.jpg"
  },
  {
    "id": "crossfit-open-2027",
    "titre": "L'Open 2027 du CrossFit : les dates sont tombées, et oui, c'est pour toi aussi",
    "rubrique": "Challenges",
    "date": "2026-10-16",
    "resume": "Open 2027 du CrossFit : du 18 février au 8 mars, 3 workouts, 3 niveaux, débutants compris. L'essentiel avant de le vivre chez Hygie à Seclin.",
    "url": "articles/crossfit-open-2027.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/crossfit-open-2027.jpg"
  },
  {
    "id": "cycle-double-under",
    "titre": "Le nouveau cycle skill, c'est le double under",
    "rubrique": "Prog & cycles",
    "date": "2026-10-14",
    "resume": "Du 21 octobre au 25 novembre, le créneau skill du mercredi 17h30 passe sur la corde à sauter : trois niveaux de progression, du premier double under à l'enchaînement sous le souffle.",
    "url": "articles/cycle-double-under.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/cycle-double-under.jpg"
  },
  {
    "id": "challenge-octobre-chemin-vers-chad",
    "titre": "Le challenge d'octobre : le chemin vers Chad",
    "rubrique": "Challenges",
    "date": "2026-10-05",
    "resume": "Le Step Up Challenge (AMRAP de box step-ups, 5 minutes de plus chaque semaine) et sept benchmarks dans les WOD, en route vers Chad : 1000 box step-ups for time.",
    "url": "articles/challenge-octobre-chemin-vers-chad.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/challenge-octobre-chemin-vers-chad.jpg"
  },
  {
    "id": "cycle-octobre-clean-jerk-deadlift",
    "titre": "Huit semaines de force : clean & jerk et deadlift",
    "rubrique": "Prog & cycles",
    "date": "2026-10-05",
    "resume": "Depuis le 5 octobre, un nouveau cycle Mayhem de huit semaines : power clean and jerk et deadlift, de 3 x 12 à 3 x 6, puis la même progression plus lourde.",
    "url": "articles/cycle-octobre-clean-jerk-deadlift.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/cycle-octobre-clean-jerk-deadlift.jpg"
  },
  {
    "id": "cycle-montee-de-corde",
    "titre": "Quatre semaines pour apprivoiser la corde",
    "rubrique": "Prog & cycles",
    "date": "2026-09-21",
    "resume": "Les mercredis de 17h30 à 18h30, du 16 septembre au 14 octobre : le cycle skill du moment, c'est la montée de corde, avec trois niveaux de progression et une version adaptée pour chacun.",
    "url": "articles/cycle-montee-de-corde.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/cycle-montee-de-corde.jpg"
  },
  {
    "id": "pieds-solides-courir-sans-blessure",
    "titre": "Des pieds solides pour courir sans te blesser",
    "rubrique": "Conseils",
    "date": "2026-09-13",
    "resume": "Mal aux tibias ou aux genoux en courant ? Ce que disent les études sur le rôle du pied, ce que valent les semelles, et une routine de 15 minutes, 3 fois par semaine.",
    "url": "articles/pieds-solides-courir-sans-blessure.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/pieds-solides-courir-sans-blessure.jpg"
  },
  {
    "id": "challenge-septembre-row-5000",
    "titre": "Le challenge de septembre : 5 000 m en binôme",
    "rubrique": "Challenges",
    "date": "2026-09-13",
    "resume": "5 000 m au rameur ou au ski, en équipe de 2 : test le 9 septembre, re-test la semaine du 28. Tout se joue sur les relais.",
    "url": "articles/challenge-septembre-row-5000.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/challenge-septembre-row-5000.jpg"
  },
  {
    "id": "septembre-phase-de-transition",
    "titre": "Septembre, la phase de transition",
    "rubrique": "Prog & cycles",
    "date": "2026-09-13",
    "resume": "Retests faits : jusqu'à fin septembre, un squat lourd et un complexe à la barre chaque semaine pour garder ta force, avant le nouveau cycle de la semaine du 5 octobre.",
    "url": "articles/septembre-phase-de-transition.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/septembre-phase-de-transition.jpg"
  },
  {
    "id": "hygie-training-club-hyrox",
    "titre": "Hygie est officiellement HYROX Training Club",
    "rubrique": "Prog & cycles",
    "date": "2026-08-24",
    "resume": "Notre cours Hybrid devient le cours Hyrox : 24 h d'avance et un tarif partenaire sur les inscriptions aux courses, programmation officielle, coachs formés, simulations et PFT à la box.",
    "url": "articles/hygie-training-club-hyrox.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/hygie-training-club-hyrox.jpg"
  },
  {
    "id": "7-programmes-skills",
    "titre": "7 programmes gratuits pour débloquer tes skills",
    "rubrique": "Conseils",
    "date": "2026-08-07",
    "resume": "Muscle up, chest to bar, HSPU, double under… 3 séances par semaine pendant tes créneaux Free pour débloquer le mouvement qui te résiste.",
    "url": "articles/7-programmes-skills.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/7-programmes-skills.jpg"
  },
  {
    "id": "cycle-aout-force",
    "titre": "Le cycle d'août : plus fort semaine après semaine",
    "rubrique": "Prog & cycles",
    "date": "2026-08-03",
    "resume": "8 semaines de force autour du front squat et du push press : références cette semaine, re-test en semaine 8. On t'explique tout.",
    "url": "articles/cycle-aout-force.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/cycle-aout-force.jpg"
  },
  {
    "id": "challenge-aout-bench-press",
    "titre": "Le challenge d'août : Bench Press",
    "rubrique": "Challenges",
    "date": "2026-08-03",
    "resume": "Le challenge est lancé : 2 minutes pour un max de reps au bench press, et re-test la semaine du 24 août pour mesurer ta progression.",
    "url": "articles/challenge-aout-bench-press.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/challenge-aout-bench-press.jpg"
  },
  {
    "id": "app-hygie-mode-demploi",
    "titre": "L’app Hygie : le mode d’emploi",
    "rubrique": "Tutos appli",
    "date": "2026-12-19",
    "resume": "Créer ton accès, noter tes scores, tes records, ton niveau, tes badges et tes programmes : le guide de l’app Hygie.",
    "url": "articles/app-hygie-mode-demploi.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/app-hygie-mode-demploi.jpg"
  },
  {
    "id": "des-mains-en-acier-pour-ta-gym",
    "titre": "Des mains en acier pour débloquer ta gym",
    "rubrique": "Conseils",
    "date": "2026-08-02",
    "resume": "Tractions, toes-to-bar, muscle-ups : c'est souvent le grip qui lâche en premier. Trois exercices simples pour construire une prise solide.",
    "url": "articles/des-mains-en-acier-pour-ta-gym.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/des-mains-en-acier-pour-ta-gym.jpg"
  },
  {
    "id": "lexique-crossfit",
    "titre": "Décode le tableau : le lexique CrossFit",
    "rubrique": "Pour démarrer",
    "date": "2026-08-02",
    "resume": "AMRAP, EMOM, RX, PR… le petit lexique pour comprendre tout ce qui est écrit au tableau et parler CrossFit comme un pro.",
    "url": "articles/lexique-crossfit.html",
    "image": "https://www.crossfit-hygie.fr/blog/assets/img/lexique-crossfit.jpg"
  },
  {
    "id": "bien-demarrer-chez-hygie",
    "titre": "Bien démarrer chez Hygie",
    "rubrique": "Pour démarrer",
    "date": "2026-08-02",
    "resume": "Nouveau membre ? Réserver sur Resawod, ta première séance, l’app Hygie, le groupe WhatsApp, le guide des cours : tout est là.",
    "url": "articles/bien-demarrer-chez-hygie.html",
    "epingle": true
  },
  {
    "id": "bienvenue-sur-les-actus",
    "titre": "Bienvenue sur les Actus Hygie",
    "rubrique": "Pour démarrer",
    "date": "2026-08-02",
    "resume": "Pourquoi cette page existe, ce que tu vas y trouver, et comment ne plus jamais perdre une info de la box.",
    "url": "articles/bienvenue-sur-les-actus.html"
  },
  {
    "id": "nouveau-track-extra",
    "titre": "Nouveau : le track Extra, pour aller plus loin",
    "rubrique": "Prog & cycles",
    "date": "2026-08-10",
    "resume": "Le complément quotidien du WOD pour pousser ton fitness un cran plus loin. Et l'occasion de faire le point sur tout ce que ton abonnement t'offre.",
    "url": "articles/nouveau-track-extra.html"
  }
];
