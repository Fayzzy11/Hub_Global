"use strict";
/* ============================================================
   0. Données de démonstration (utilisées seulement si les JSON
      du dépôt sont introuvables : aperçu local, fichier ouvert
      par double-clic). Injectées à la construction.
   ============================================================ */
const DEMO = /*DEMO*/{"projects":{"version":1,"projets":[{"id":"networking","nom":"Networking","type":"projet Claude","statut":"actif","objectif":"Structurer mes prises de contact et mes relances pour la recherche de stage.","resume":"FICHE D'EXEMPLE. Projet Claude qui prépare les messages, suit les réponses et propose les relances. Le carnet réseau du hub en est le miroir.","decisions":["Messages courts, personnalisés, jamais plus de 2 relances","Suivi centralisé dans le tracker du hub"],"points_ouverts":["Choisir les 10 prochaines cibles","Décider du rythme hebdomadaire d'envoi"],"prochaines_actions":["Relancer les contacts en attente depuis plus de 10 jours","Mettre à jour le tracker après chaque échange"],"fichiers_cles":["data/networking.json"],"liens":{"depot":"","site":"","projet_claude":""},"tags":["réseau","stage","linkedin","relance","contacts"],"derniere_maj":"2026-11-11","liens_projets":["reseau","veille-marche"],"couleur":"#2B5FA8","icone":"bulle"},{"id":"cours-master","nom":"Cours du master","type":"projet Claude","statut":"actif","objectif":"Construire les notes de cours, les fiches et les examens blancs à partir des supports.","resume":"FICHE D'EXEMPLE. Chaque cours a sa fiche : supports fournis, notes construites par Claude, format d'examen. La base de cours du hub en est la bibliothèque consultable.","decisions":["Une fiche par cours dans la base du hub","Distinguer ce qui est fourni par l'école et ce qui est créé par Claude"],"points_ouverts":["Où stocker les fichiers lourds (slides, PDF)"],"prochaines_actions":["Importer les notes existantes dans la base de cours","Préparer le prochain examen"],"fichiers_cles":["data/courses.json"],"liens":{"depot":"","site":"","projet_claude":""},"tags":["cours","master","examen","notes","révision"],"derniere_maj":"2026-11-05","liens_projets":["cours","projet-gestion"],"couleur":"#6B4FA0","icone":"banque"},{"id":"veille-marche","nom":"Veille de marché","type":"projet Claude","statut":"actif","objectif":"Recevoir chaque matin un brief de marché court et le retrouver dans la bibliothèque.","resume":"FICHE D'EXEMPLE. Projet Claude qui résume l'actualité des marchés ; les briefs sont rangés dans la Bibliothèque.","decisions":[],"points_ouverts":["Choisir les thèmes suivis"],"prochaines_actions":["Déposer le premier brief"],"fichiers_cles":[],"liens":{"depot":"","site":"","projet_claude":""},"tags":["marché","brief","macro"],"derniere_maj":"2026-10-20","liens_projets":[],"couleur":"#55627A"},{"id":"site-perso","nom":"Site perso","type":"site","statut":"en ligne","objectif":"Présenter mes analyses et mes projets.","resume":"FICHE D'EXEMPLE. Site statique publié avec GitHub Pages.","decisions":[],"points_ouverts":[],"prochaines_actions":["Publier la première analyse"],"fichiers_cles":[],"liens":{"depot":"","site":"","projet_claude":""},"tags":["site","analyses"],"derniere_maj":"2026-11-11","liens_projets":["projet-gestion"],"couleur":"#1F7A6B","icone":"livre"},{"id":"projet-gestion","nom":"Projet de gestion","type":"site","statut":"en ligne","objectif":"Construire et suivre un portefeuille fictif pour un cours.","resume":"FICHE D'EXEMPLE. Projet de groupe : allocation, suivi mensuel de la performance, présentation finale.","decisions":["Rééquilibrage mensuel"],"points_ouverts":[],"prochaines_actions":["Mettre à jour la performance du mois"],"fichiers_cles":[],"liens":{"depot":"","site":"","projet_claude":""},"tags":["portefeuille","cours"],"derniere_maj":"2026-10-28","liens_projets":["cours-master","site-perso"],"couleur":"#1B2A4A","icone":"camembert"},{"id":"bot-alertes","nom":"Bot d'alerte","type":"bot","statut":"actif","objectif":"Envoyer des alertes sur Discord, deux fois par jour.","resume":"FICHE D'EXEMPLE. Bot existant, non modifié par le hub.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":[],"liens":{"depot":"","site":"","discord":"","actions":"","projet_claude":""},"derniere_execution":"","tags":["bot","discord","alerte"],"derniere_maj":"2026-11-11","liens_projets":["reseau"],"couleur":"#C2452F","icone":"bot"},{"id":"marche","nom":"Marché","type":"outil","vue":"marche","statut":"actif","objectif":"Suivre mes tickers (cours différés).","resume":"Tableau et mini-graphiques alimentés par data/market.json.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":["data/market.json","config/tickers.json"],"liens":{"projet_claude":""},"tags":["marché","cours","tickers","indices","bourse"],"derniere_maj":"2026-11-11","liens_projets":["bibliotheque"],"couleur":"#B8862B","icone":"bougies"},{"id":"bibliotheque","nom":"Bibliothèque","type":"outil","vue":"bibliotheque","statut":"actif","objectif":"Retrouver n'importe quel morning brief.","resume":"Recherche plein texte et filtres sur les briefs, ouverture du PDF.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":["data/morning-brief.json","pdf/"],"liens":{"projet_claude":""},"tags":["morning brief","brief","pdf","macro","actualité"],"derniere_maj":"2026-11-12","liens_projets":[],"couleur":"#C0692B","icone":"bibliotheque"},{"id":"cours","nom":"Cours","type":"outil","vue":"cours","statut":"actif","objectif":"Base de données de mes cours.","resume":"Fiches de cours, notes et documents, fournis par l'école ou créés par Claude.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":["data/courses.json"],"liens":{"projet_claude":""},"tags":["cours","notes","examen","révision"],"derniere_maj":"2026-11-05","liens_projets":[],"couleur":"#8A4F9E","icone":"cours"},{"id":"reseau","nom":"Carnet réseau","type":"outil","vue":"reseau","statut":"actif","objectif":"Suivre mes contacts et mes relances.","resume":"Tracker de contacts, relances à faire, modèles de messages.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":["data/networking.json"],"liens":{"projet_claude":""},"tags":["contacts","relance","réseau"],"derniere_maj":"2026-11-02","liens_projets":[],"couleur":"#2E7D9A","icone":"reseau"},{"id":"calendrier","nom":"Calendrier","type":"outil","statut":"actif","objectif":"Voir d'un coup d'œil les cours, examens, relances et rendez-vous.","resume":"Événements modifiables dans l'application, catégories en couleur, rappels envoyés vers l'agenda du téléphone. Les examens des cours et les relances du carnet réseau s'y ajoutent tout seuls.","decisions":[],"points_ouverts":[],"prochaines_actions":[],"fichiers_cles":[],"liens":{"projet_claude":""},"tags":["calendrier","agenda","planning","emploi du temps","rappel"],"derniere_maj":"2026-11-13","liens_projets":["cours","reseau"],"couleur":"#2E7D9A","icone":"calendrier","vue":"calendrier"}]},"networking":{"version":2,"contacts":[{"id":"c1","nom":"Camille Durand","entreprise":"Gestion Exemple AM","poste":"Gérante actions Europe","statut":"En discussion","derniere_interaction":"2026-11-03","prochaine_relance":"2026-11-13","canal":"LinkedIn","notes":"CONTACT FICTIF. A proposé un appel de 20 min, attend mes disponibilités."},{"id":"c2","nom":"Thomas Leroy","entreprise":"Banque Privée Démo","poste":"Analyste multi-actifs","statut":"Contacté","derniere_interaction":"2026-10-27","prochaine_relance":"2026-11-10","canal":"E-mail","notes":"CONTACT FICTIF. Premier message envoyé, pas de réponse."},{"id":"c3","nom":"Sarah Benali","entreprise":"Fonds Fictif Capital","poste":"Portfolio manager","statut":"À contacter","derniere_interaction":"","prochaine_relance":"2026-11-20","canal":"LinkedIn","notes":"CONTACT FICTIF. Ancienne du MSc, recommandée par un camarade."}],"modeles":[{"id":"m1","titre":"Prise de contact","texte":"Bonjour {prenom},\n\nJe suis étudiant(e) en master de finance. Votre parcours chez {entreprise} en tant que {poste} m'intéresse beaucoup.\n\nAuriez-vous 15 minutes pour un échange sur votre métier et vos conseils pour débuter en gestion d'actifs ?\n\nMerci d'avance,\nAlex"},{"id":"m2","titre":"Relance","texte":"Bonjour {prenom},\n\nJe me permets de revenir vers vous au sujet de mon message précédent. Je comprends que votre agenda soit chargé : un échange de 10 à 15 minutes, au moment qui vous convient, me serait déjà très utile.\n\nBien à vous,\nAlex"},{"id":"m3","titre":"Remerciement","texte":"Bonjour {prenom},\n\nMerci pour le temps que vous m'avez accordé. Vos conseils sur le métier de {poste} chez {entreprise} m'aident à préciser mon projet.\n\nJe vous tiendrai au courant de la suite.\n\nBien à vous,\nAlex"}],"liens":{"page_checklist":"","projet_claude":""},"jour":{"date":"2026-11-13","genere_at":"le 13/11 à 07 h 55","resume":"JOURNÉE FICTIVE. Deux messages à envoyer et un appel à préparer.","lien_claude":"","faits":1,"total":3,"actions":[{"rang":1,"categorie":"Relance","titre":"Relance · Thomas Leroy","texte":"EXEMPLE. Relance unique, premier message il y a 9 jours.","qui":"Thomas Leroy · Banque Privée Démo","canal":"E-mail","langue":"FR · vous","echeance":"aujourd'hui","echeance_iso":"2026-11-13","message":"Thomas Leroy · Banque Privée Démo · E-mail :\nJe me permets de revenir vers vous au sujet de mon message de la semaine dernière. Auriez-vous 5 minutes pour un petit call ?\nMerci beaucoup,\nAlex","nb_messages":1,"fait":true,"fait_page":true,"fait_app":false},{"rang":2,"categorie":"Message","titre":"Message · Sarah Benali","texte":"EXEMPLE. Premier message à une ancienne du MSc.","qui":"Sarah Benali · Fonds Fictif Capital","canal":"LinkedIn","langue":"FR · vous","echeance":"aujourd'hui","echeance_iso":"2026-11-13","message":"Sarah Benali · Fonds Fictif Capital · LinkedIn :\nBonjour Sarah,\nJe suis étudiant(e) en master de finance et votre rôle de gérante m'intéresse beaucoup. Auriez-vous 5 minutes pour un petit call ?\nMerci beaucoup,\nAlex","nb_messages":1,"fait":false,"fait_page":false,"fait_app":false},{"rang":3,"categorie":"Call","titre":"Call · Camille Durand","texte":"EXEMPLE. Appel de 20 minutes, préparer trois questions.","qui":"Camille Durand · Gestion Exemple AM","canal":"Appel","langue":"FR · vous","echeance":"demain","echeance_iso":"2026-11-14","message":"","nb_messages":0,"fait":false,"fait_page":false,"fait_app":false}]},"historique":[],"compteurs":{"en_attente":1,"plus_ancien_premier_msg":"2026-10-27","relances_dues":1,"relances_faites":0,"reponses":0,"calls_faits":0,"remercies":0,"vivier":1,"offres_ouvertes":0,"contacts_total":3,"prochaine_echeance":{"date":"2026-11-13","quoi":"Camille Durand"}},"journal":[]},"courses":{"version":1,"cours":[{"id":"financial-econometrics-1","nom":"Financial Econometrics I","programme":"Master finance (exemple)","professeur":"","sessions":6,"statut":"en cours","evaluation":"50 % travail de groupe, 50 % examen","examen":{"date":"2026-12-14","format":"Questions ouvertes, 1 heure"},"resume":"Fiche pré-remplie à compléter : ajoute les supports reçus et les notes construites par Claude.","chapitres":[],"notes":[{"id":"n1","titre":"Exemple de note : rappels sur la régression linéaire (MCO)","origine":"créé par Claude","date":"2026-11-04","tags":["MCO","régression"],"contenu":"NOTE D'EXEMPLE à remplacer.\n\nModèle : y = Xβ + ε.\nEstimateur des moindres carrés ordinaires : β̂ = (X'X)⁻¹X'y.\nHypothèses de Gauss-Markov : linéarité, exogénéité, homoscédasticité, absence d'autocorrélation.\nSous ces hypothèses, β̂ est le meilleur estimateur linéaire sans biais (BLUE)."}],"documents":[{"id":"d1","titre":"Slides session 1 (exemple)","origine":"fourni par l'école","type":"slides","fichier":"","date":"2026-11-03"}],"liens":{"projet_claude":""},"tags":[],"derniere_maj":"2026-11-10"},{"id":"equity-research","nom":"Equity Research","programme":"Master finance (exemple)","professeur":"","sessions":4,"statut":"en cours","evaluation":"","examen":{"date":"","format":""},"resume":"Fiche pré-remplie à compléter.","chapitres":[],"notes":[],"documents":[],"liens":{"projet_claude":""},"tags":[],"derniere_maj":"2026-11-09"},{"id":"portfolio-management","nom":"Portfolio Management","programme":"Master finance (exemple)","professeur":"","sessions":5,"statut":"terminé","evaluation":"Examen écrit et présentation de groupe","examen":{"date":"2026-10-30","format":"Examen écrit + présentation de groupe"},"resume":"Fiche pré-remplie à compléter.","chapitres":[],"notes":[],"documents":[],"liens":{"projet_claude":""},"tags":[],"derniere_maj":"2026-10-30"},{"id":"fixed-income-1","nom":"Fixed Income I","programme":"Master finance (exemple)","professeur":"","sessions":6,"statut":"terminé","evaluation":"Examen final","examen":{"date":"2026-10-19","format":"QCM"},"resume":"Fiche pré-remplie à compléter.","chapitres":[],"notes":[],"documents":[],"liens":{"projet_claude":""},"tags":[],"derniere_maj":"2026-10-19"}]},"market":{"exemple":true,"derniere_maj":"2026-11-11T17:45:00+01:00","source":"exemple fictif","tickers":[{"symbole":"^FCHI","nom":"CAC 40","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":8820.3,"variation_pct":0.09,"cloture_precedente":8812.33,"historique":[{"d":"2026-10-09","c":8734.48},{"d":"2026-10-12","c":8655.64},{"d":"2026-10-13","c":8666.49},{"d":"2026-10-14","c":8566.57},{"d":"2026-10-15","c":8564.14},{"d":"2026-10-16","c":8527.63},{"d":"2026-10-19","c":8388.0},{"d":"2026-10-20","c":8411.48},{"d":"2026-10-21","c":8465.89},{"d":"2026-10-22","c":8632.95},{"d":"2026-10-23","c":8696.22},{"d":"2026-10-26","c":8646.67},{"d":"2026-10-27","c":8592.78},{"d":"2026-10-28","c":8658.84},{"d":"2026-10-29","c":8470.9},{"d":"2026-10-30","c":8636.17},{"d":"2026-11-02","c":8625.04},{"d":"2026-11-03","c":8639.46},{"d":"2026-11-04","c":8745.15},{"d":"2026-11-05","c":8817.04},{"d":"2026-11-06","c":8912.48},{"d":"2026-11-09","c":8910.92},{"d":"2026-11-10","c":8812.33},{"d":"2026-11-11","c":8820.3}]},{"symbole":"^STOXX50E","nom":"Euro Stoxx 50","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":5775.27,"variation_pct":-2.02,"cloture_precedente":5894.41,"historique":[{"d":"2026-10-09","c":6118.26},{"d":"2026-10-12","c":6026.72},{"d":"2026-10-13","c":6026.91},{"d":"2026-10-14","c":5966.8},{"d":"2026-10-15","c":5966.7},{"d":"2026-10-16","c":6104.14},{"d":"2026-10-19","c":6018.4},{"d":"2026-10-20","c":6006.18},{"d":"2026-10-21","c":6044.71},{"d":"2026-10-22","c":6053.17},{"d":"2026-10-23","c":6106.08},{"d":"2026-10-26","c":6024.71},{"d":"2026-10-27","c":6080.58},{"d":"2026-10-28","c":6032.09},{"d":"2026-10-29","c":5969.87},{"d":"2026-10-30","c":6003.41},{"d":"2026-11-02","c":6032.3},{"d":"2026-11-03","c":5996.31},{"d":"2026-11-04","c":5955.75},{"d":"2026-11-05","c":5948.31},{"d":"2026-11-06","c":5950.97},{"d":"2026-11-09","c":5945.13},{"d":"2026-11-10","c":5894.41},{"d":"2026-11-11","c":5775.27}]},{"symbole":"^STOXX","nom":"Stoxx Europe 600","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":562.62,"variation_pct":0.17,"cloture_precedente":561.64,"historique":[{"d":"2026-10-09","c":566.97},{"d":"2026-10-12","c":576.22},{"d":"2026-10-13","c":574.87},{"d":"2026-10-14","c":580.27},{"d":"2026-10-15","c":569.69},{"d":"2026-10-16","c":566.47},{"d":"2026-10-19","c":571.65},{"d":"2026-10-20","c":575.42},{"d":"2026-10-21","c":568.1},{"d":"2026-10-22","c":567.89},{"d":"2026-10-23","c":571.89},{"d":"2026-10-26","c":571.26},{"d":"2026-10-27","c":569.68},{"d":"2026-10-28","c":564.57},{"d":"2026-10-29","c":563.21},{"d":"2026-10-30","c":562.77},{"d":"2026-11-02","c":567.83},{"d":"2026-11-03","c":556.55},{"d":"2026-11-04","c":554.32},{"d":"2026-11-05","c":557.55},{"d":"2026-11-06","c":559.85},{"d":"2026-11-09","c":559.92},{"d":"2026-11-10","c":561.64},{"d":"2026-11-11","c":562.62}]},{"symbole":"^GDAXI","nom":"DAX","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":23715.08,"variation_pct":1.15,"cloture_precedente":23445.97,"historique":[{"d":"2026-10-09","c":22091.77},{"d":"2026-10-12","c":22257.13},{"d":"2026-10-13","c":22176.73},{"d":"2026-10-14","c":22254.05},{"d":"2026-10-15","c":22183.71},{"d":"2026-10-16","c":22163.68},{"d":"2026-10-19","c":22015.13},{"d":"2026-10-20","c":22471.05},{"d":"2026-10-21","c":22466.98},{"d":"2026-10-22","c":22248.71},{"d":"2026-10-23","c":22644.56},{"d":"2026-10-26","c":22971.64},{"d":"2026-10-27","c":22938.49},{"d":"2026-10-28","c":22811.04},{"d":"2026-10-29","c":22667.71},{"d":"2026-10-30","c":22925.78},{"d":"2026-11-02","c":22865.84},{"d":"2026-11-03","c":22727.23},{"d":"2026-11-04","c":22906.01},{"d":"2026-11-05","c":22858.06},{"d":"2026-11-06","c":22854.33},{"d":"2026-11-09","c":23258.48},{"d":"2026-11-10","c":23445.97},{"d":"2026-11-11","c":23715.08}]},{"symbole":"^FTSE","nom":"FTSE 100","devise":"GBP","groupe":"Indices actions","sous_groupe":"Europe","cours":8846.5,"variation_pct":-0.05,"cloture_precedente":8850.73,"historique":[{"d":"2026-10-09","c":9141.71},{"d":"2026-10-12","c":9136.4},{"d":"2026-10-13","c":9116.35},{"d":"2026-10-14","c":9106.2},{"d":"2026-10-15","c":9194.3},{"d":"2026-10-16","c":9134.17},{"d":"2026-10-19","c":9139.31},{"d":"2026-10-20","c":9100.8},{"d":"2026-10-21","c":9212.48},{"d":"2026-10-22","c":9258.62},{"d":"2026-10-23","c":9190.66},{"d":"2026-10-26","c":9137.87},{"d":"2026-10-27","c":9027.72},{"d":"2026-10-28","c":9050.9},{"d":"2026-10-29","c":9027.23},{"d":"2026-10-30","c":9072.58},{"d":"2026-11-02","c":9043.06},{"d":"2026-11-03","c":9088.23},{"d":"2026-11-04","c":8997.67},{"d":"2026-11-05","c":8905.53},{"d":"2026-11-06","c":8929.25},{"d":"2026-11-09","c":8942.02},{"d":"2026-11-10","c":8850.73},{"d":"2026-11-11","c":8846.5}]},{"symbole":"^SSMI","nom":"SMI","devise":"CHF","groupe":"Indices actions","sous_groupe":"Europe","cours":12041.06,"variation_pct":0.46,"cloture_precedente":11986.0,"historique":[{"d":"2026-10-09","c":11873.22},{"d":"2026-10-12","c":11789.76},{"d":"2026-10-13","c":11763.73},{"d":"2026-10-14","c":11728.29},{"d":"2026-10-15","c":11824.12},{"d":"2026-10-16","c":11784.44},{"d":"2026-10-19","c":11829.32},{"d":"2026-10-20","c":11794.72},{"d":"2026-10-21","c":11903.29},{"d":"2026-10-22","c":11905.57},{"d":"2026-10-23","c":11931.03},{"d":"2026-10-26","c":11799.3},{"d":"2026-10-27","c":11860.89},{"d":"2026-10-28","c":11811.55},{"d":"2026-10-29","c":11888.26},{"d":"2026-10-30","c":11934.03},{"d":"2026-11-02","c":11982.95},{"d":"2026-11-03","c":12080.62},{"d":"2026-11-04","c":12116.08},{"d":"2026-11-05","c":12045.89},{"d":"2026-11-06","c":12062.91},{"d":"2026-11-09","c":12081.02},{"d":"2026-11-10","c":11986.0},{"d":"2026-11-11","c":12041.06}]},{"symbole":"^IBEX","nom":"IBEX 35","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":14887.85,"variation_pct":1.39,"cloture_precedente":14684.16,"historique":[{"d":"2026-10-09","c":14768.13},{"d":"2026-10-12","c":14633.78},{"d":"2026-10-13","c":14511.15},{"d":"2026-10-14","c":14546.58},{"d":"2026-10-15","c":14428.64},{"d":"2026-10-16","c":14306.25},{"d":"2026-10-19","c":14220.22},{"d":"2026-10-20","c":13984.47},{"d":"2026-10-21","c":13989.66},{"d":"2026-10-22","c":13871.81},{"d":"2026-10-23","c":13875.43},{"d":"2026-10-26","c":14097.53},{"d":"2026-10-27","c":14179.33},{"d":"2026-10-28","c":13901.31},{"d":"2026-10-29","c":13982.23},{"d":"2026-10-30","c":14218.03},{"d":"2026-11-02","c":14261.95},{"d":"2026-11-03","c":14233.58},{"d":"2026-11-04","c":14173.17},{"d":"2026-11-05","c":14346.33},{"d":"2026-11-06","c":14498.49},{"d":"2026-11-09","c":14698.41},{"d":"2026-11-10","c":14684.16},{"d":"2026-11-11","c":14887.85}]},{"symbole":"FTSEMIB.MI","nom":"FTSE MIB","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":43816.66,"variation_pct":0.41,"cloture_precedente":43636.12,"historique":[{"d":"2026-10-09","c":42008.51},{"d":"2026-10-12","c":42669.11},{"d":"2026-10-13","c":42504.95},{"d":"2026-10-14","c":42853.48},{"d":"2026-10-15","c":42895.37},{"d":"2026-10-16","c":43039.8},{"d":"2026-10-19","c":43148.37},{"d":"2026-10-20","c":43389.47},{"d":"2026-10-21","c":42804.56},{"d":"2026-10-22","c":42233.6},{"d":"2026-10-23","c":42283.51},{"d":"2026-10-26","c":42498.64},{"d":"2026-10-27","c":42305.65},{"d":"2026-10-28","c":42273.29},{"d":"2026-10-29","c":41693.95},{"d":"2026-10-30","c":42102.03},{"d":"2026-11-02","c":42304.09},{"d":"2026-11-03","c":42944.7},{"d":"2026-11-04","c":42781.91},{"d":"2026-11-05","c":42751.33},{"d":"2026-11-06","c":42791.25},{"d":"2026-11-09","c":43382.25},{"d":"2026-11-10","c":43636.12},{"d":"2026-11-11","c":43816.66}]},{"symbole":"^AEX","nom":"AEX","devise":"EUR","groupe":"Indices actions","sous_groupe":"Europe","cours":953.55,"variation_pct":-0.11,"cloture_precedente":954.58,"historique":[{"d":"2026-10-09","c":946.3},{"d":"2026-10-12","c":936.67},{"d":"2026-10-13","c":927.53},{"d":"2026-10-14","c":929.37},{"d":"2026-10-15","c":926.41},{"d":"2026-10-16","c":930.4},{"d":"2026-10-19","c":924.34},{"d":"2026-10-20","c":924.84},{"d":"2026-10-21","c":922.83},{"d":"2026-10-22","c":927.26},{"d":"2026-10-23","c":934.22},{"d":"2026-10-26","c":930.42},{"d":"2026-10-27","c":931.29},{"d":"2026-10-28","c":933.36},{"d":"2026-10-29","c":937.0},{"d":"2026-10-30","c":952.0},{"d":"2026-11-02","c":946.42},{"d":"2026-11-03","c":956.3},{"d":"2026-11-04","c":957.94},{"d":"2026-11-05","c":969.26},{"d":"2026-11-06","c":957.5},{"d":"2026-11-09","c":961.64},{"d":"2026-11-10","c":954.58},{"d":"2026-11-11","c":953.55}]},{"symbole":"^GSPC","nom":"S&P 500","devise":"USD","groupe":"Indices actions","sous_groupe":"États-Unis","cours":6122.3,"variation_pct":-1.45,"cloture_precedente":6212.23,"historique":[{"d":"2026-10-09","c":6205.91},{"d":"2026-10-12","c":6208.33},{"d":"2026-10-13","c":6129.31},{"d":"2026-10-14","c":6154.7},{"d":"2026-10-15","c":6223.39},{"d":"2026-10-16","c":6246.52},{"d":"2026-10-19","c":6294.09},{"d":"2026-10-20","c":6334.72},{"d":"2026-10-21","c":6320.99},{"d":"2026-10-22","c":6375.59},{"d":"2026-10-23","c":6365.02},{"d":"2026-10-26","c":6315.83},{"d":"2026-10-27","c":6254.29},{"d":"2026-10-28","c":6306.98},{"d":"2026-10-29","c":6343.77},{"d":"2026-10-30","c":6376.95},{"d":"2026-11-02","c":6350.0},{"d":"2026-11-03","c":6259.87},{"d":"2026-11-04","c":6300.04},{"d":"2026-11-05","c":6296.91},{"d":"2026-11-06","c":6268.0},{"d":"2026-11-09","c":6239.14},{"d":"2026-11-10","c":6212.23},{"d":"2026-11-11","c":6122.3}]},{"symbole":"^NDX","nom":"Nasdaq 100","devise":"USD","groupe":"Indices actions","sous_groupe":"États-Unis","cours":28906.54,"variation_pct":-0.91,"cloture_precedente":29173.41,"historique":[{"d":"2026-10-09","c":27575.1},{"d":"2026-10-12","c":27040.66},{"d":"2026-10-13","c":27222.2},{"d":"2026-10-14","c":27647.14},{"d":"2026-10-15","c":28334.6},{"d":"2026-10-16","c":28262.7},{"d":"2026-10-19","c":28392.44},{"d":"2026-10-20","c":28325.36},{"d":"2026-10-21","c":28247.42},{"d":"2026-10-22","c":27874.13},{"d":"2026-10-23","c":28052.62},{"d":"2026-10-26","c":27951.19},{"d":"2026-10-27","c":27797.46},{"d":"2026-10-28","c":27754.76},{"d":"2026-10-29","c":27941.78},{"d":"2026-10-30","c":27444.26},{"d":"2026-11-02","c":27730.57},{"d":"2026-11-03","c":27794.59},{"d":"2026-11-04","c":28101.33},{"d":"2026-11-05","c":28481.89},{"d":"2026-11-06","c":28406.25},{"d":"2026-11-09","c":28325.39},{"d":"2026-11-10","c":29173.41},{"d":"2026-11-11","c":28906.54}]},{"symbole":"^DJI","nom":"Dow Jones","devise":"USD","groupe":"Indices actions","sous_groupe":"États-Unis","cours":45627.83,"variation_pct":0.77,"cloture_precedente":45279.18,"historique":[{"d":"2026-10-09","c":46021.75},{"d":"2026-10-12","c":45954.96},{"d":"2026-10-13","c":45926.93},{"d":"2026-10-14","c":45691.71},{"d":"2026-10-15","c":45706.02},{"d":"2026-10-16","c":45383.95},{"d":"2026-10-19","c":45163.21},{"d":"2026-10-20","c":45124.58},{"d":"2026-10-21","c":45110.14},{"d":"2026-10-22","c":45755.57},{"d":"2026-10-23","c":45489.2},{"d":"2026-10-26","c":45151.57},{"d":"2026-10-27","c":45361.78},{"d":"2026-10-28","c":45551.2},{"d":"2026-10-29","c":45775.51},{"d":"2026-10-30","c":45746.26},{"d":"2026-11-02","c":45279.32},{"d":"2026-11-03","c":45177.68},{"d":"2026-11-04","c":44790.09},{"d":"2026-11-05","c":44777.28},{"d":"2026-11-06","c":45327.75},{"d":"2026-11-09","c":45238.27},{"d":"2026-11-10","c":45279.18},{"d":"2026-11-11","c":45627.83}]},{"symbole":"^RUT","nom":"Russell 2000","devise":"USD","groupe":"Indices actions","sous_groupe":"États-Unis","cours":2337.1,"variation_pct":-1.28,"cloture_precedente":2367.43,"historique":[{"d":"2026-10-09","c":2368.34},{"d":"2026-10-12","c":2400.84},{"d":"2026-10-13","c":2393.35},{"d":"2026-10-14","c":2395.97},{"d":"2026-10-15","c":2406.0},{"d":"2026-10-16","c":2422.72},{"d":"2026-10-19","c":2387.63},{"d":"2026-10-20","c":2367.17},{"d":"2026-10-21","c":2340.53},{"d":"2026-10-22","c":2350.42},{"d":"2026-10-23","c":2376.27},{"d":"2026-10-26","c":2370.93},{"d":"2026-10-27","c":2362.58},{"d":"2026-10-28","c":2346.37},{"d":"2026-10-29","c":2329.42},{"d":"2026-10-30","c":2328.57},{"d":"2026-11-02","c":2348.44},{"d":"2026-11-03","c":2365.83},{"d":"2026-11-04","c":2387.4},{"d":"2026-11-05","c":2406.68},{"d":"2026-11-06","c":2386.52},{"d":"2026-11-09","c":2357.61},{"d":"2026-11-10","c":2367.43},{"d":"2026-11-11","c":2337.1}]},{"symbole":"^N225","nom":"Nikkei 225","devise":"JPY","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":41595.42,"variation_pct":-1.11,"cloture_precedente":42063.47,"historique":[{"d":"2026-10-09","c":42959.27},{"d":"2026-10-12","c":42006.6},{"d":"2026-10-13","c":42555.38},{"d":"2026-10-14","c":42379.76},{"d":"2026-10-15","c":42733.61},{"d":"2026-10-16","c":41416.71},{"d":"2026-10-19","c":41258.16},{"d":"2026-10-20","c":41582.82},{"d":"2026-10-21","c":41542.96},{"d":"2026-10-22","c":42424.56},{"d":"2026-10-23","c":42846.87},{"d":"2026-10-26","c":43356.9},{"d":"2026-10-27","c":43685.12},{"d":"2026-10-28","c":43548.26},{"d":"2026-10-29","c":43118.15},{"d":"2026-10-30","c":42671.11},{"d":"2026-11-02","c":43284.85},{"d":"2026-11-03","c":43166.83},{"d":"2026-11-04","c":42061.35},{"d":"2026-11-05","c":42136.56},{"d":"2026-11-06","c":42153.33},{"d":"2026-11-09","c":41882.68},{"d":"2026-11-10","c":42063.47},{"d":"2026-11-11","c":41595.42}]},{"symbole":"^HSI","nom":"Hang Seng","devise":"HKD","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":27715.28,"variation_pct":0.2,"cloture_precedente":27661.34,"historique":[{"d":"2026-10-09","c":26936.28},{"d":"2026-10-12","c":27124.15},{"d":"2026-10-13","c":26936.38},{"d":"2026-10-14","c":27467.72},{"d":"2026-10-15","c":27801.45},{"d":"2026-10-16","c":28169.27},{"d":"2026-10-19","c":28226.38},{"d":"2026-10-20","c":28322.3},{"d":"2026-10-21","c":28268.99},{"d":"2026-10-22","c":28988.66},{"d":"2026-10-23","c":28646.64},{"d":"2026-10-26","c":28946.95},{"d":"2026-10-27","c":29216.85},{"d":"2026-10-28","c":28207.51},{"d":"2026-10-29","c":28183.61},{"d":"2026-10-30","c":28755.03},{"d":"2026-11-02","c":28895.58},{"d":"2026-11-03","c":28249.96},{"d":"2026-11-04","c":28020.45},{"d":"2026-11-05","c":28367.91},{"d":"2026-11-06","c":28435.73},{"d":"2026-11-09","c":28169.68},{"d":"2026-11-10","c":27661.34},{"d":"2026-11-11","c":27715.28}]},{"symbole":"000001.SS","nom":"Shanghai Composite","devise":"CNY","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":4026.11,"variation_pct":-0.81,"cloture_precedente":4058.94,"historique":[{"d":"2026-10-09","c":4234.38},{"d":"2026-10-12","c":4217.36},{"d":"2026-10-13","c":4198.56},{"d":"2026-10-14","c":4173.75},{"d":"2026-10-15","c":4177.83},{"d":"2026-10-16","c":4183.26},{"d":"2026-10-19","c":4145.78},{"d":"2026-10-20","c":4116.96},{"d":"2026-10-21","c":4124.83},{"d":"2026-10-22","c":4105.43},{"d":"2026-10-23","c":4087.74},{"d":"2026-10-26","c":4053.19},{"d":"2026-10-27","c":3986.42},{"d":"2026-10-28","c":3977.01},{"d":"2026-10-29","c":3940.2},{"d":"2026-10-30","c":3936.85},{"d":"2026-11-02","c":3925.81},{"d":"2026-11-03","c":3911.15},{"d":"2026-11-04","c":3941.94},{"d":"2026-11-05","c":3912.42},{"d":"2026-11-06","c":3952.53},{"d":"2026-11-09","c":3964.44},{"d":"2026-11-10","c":4058.94},{"d":"2026-11-11","c":4026.11}]},{"symbole":"^NSEI","nom":"Nifty 50","devise":"INR","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":25311.65,"variation_pct":-0.25,"cloture_precedente":25374.58,"historique":[{"d":"2026-10-09","c":25326.88},{"d":"2026-10-12","c":25309.99},{"d":"2026-10-13","c":25315.79},{"d":"2026-10-14","c":25320.68},{"d":"2026-10-15","c":25295.67},{"d":"2026-10-16","c":25397.69},{"d":"2026-10-19","c":25415.72},{"d":"2026-10-20","c":25300.34},{"d":"2026-10-21","c":25292.85},{"d":"2026-10-22","c":25223.51},{"d":"2026-10-23","c":25314.16},{"d":"2026-10-26","c":25622.53},{"d":"2026-10-27","c":25700.48},{"d":"2026-10-28","c":25672.02},{"d":"2026-10-29","c":25524.12},{"d":"2026-10-30","c":25396.49},{"d":"2026-11-02","c":25345.38},{"d":"2026-11-03","c":25296.61},{"d":"2026-11-04","c":25385.7},{"d":"2026-11-05","c":25401.97},{"d":"2026-11-06","c":25592.44},{"d":"2026-11-09","c":25449.8},{"d":"2026-11-10","c":25374.58},{"d":"2026-11-11","c":25311.65}]},{"symbole":"^KS11","nom":"KOSPI","devise":"KRW","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":4191.97,"variation_pct":-0.23,"cloture_precedente":4201.68,"historique":[{"d":"2026-10-09","c":4112.74},{"d":"2026-10-12","c":4076.44},{"d":"2026-10-13","c":4093.82},{"d":"2026-10-14","c":4071.87},{"d":"2026-10-15","c":4023.8},{"d":"2026-10-16","c":4008.62},{"d":"2026-10-19","c":4061.11},{"d":"2026-10-20","c":4004.16},{"d":"2026-10-21","c":3957.93},{"d":"2026-10-22","c":3886.22},{"d":"2026-10-23","c":3858.29},{"d":"2026-10-26","c":3900.47},{"d":"2026-10-27","c":3936.36},{"d":"2026-10-28","c":3963.98},{"d":"2026-10-29","c":3989.25},{"d":"2026-10-30","c":4064.18},{"d":"2026-11-02","c":4139.81},{"d":"2026-11-03","c":4221.18},{"d":"2026-11-04","c":4177.93},{"d":"2026-11-05","c":4147.09},{"d":"2026-11-06","c":4187.97},{"d":"2026-11-09","c":4226.46},{"d":"2026-11-10","c":4201.68},{"d":"2026-11-11","c":4191.97}]},{"symbole":"^AXJO","nom":"ASX 200","devise":"AUD","groupe":"Indices actions","sous_groupe":"Asie-Pacifique","cours":9065.42,"variation_pct":0.29,"cloture_precedente":9038.77,"historique":[{"d":"2026-10-09","c":9298.97},{"d":"2026-10-12","c":9307.28},{"d":"2026-10-13","c":9298.67},{"d":"2026-10-14","c":9319.95},{"d":"2026-10-15","c":9289.72},{"d":"2026-10-16","c":9299.77},{"d":"2026-10-19","c":9338.83},{"d":"2026-10-20","c":9257.44},{"d":"2026-10-21","c":9131.16},{"d":"2026-10-22","c":9025.52},{"d":"2026-10-23","c":9063.81},{"d":"2026-10-26","c":9102.17},{"d":"2026-10-27","c":9127.75},{"d":"2026-10-28","c":9033.32},{"d":"2026-10-29","c":8973.23},{"d":"2026-10-30","c":9001.33},{"d":"2026-11-02","c":8877.31},{"d":"2026-11-03","c":8763.44},{"d":"2026-11-04","c":8914.55},{"d":"2026-11-05","c":8866.7},{"d":"2026-11-06","c":8906.71},{"d":"2026-11-09","c":8904.27},{"d":"2026-11-10","c":9038.77},{"d":"2026-11-11","c":9065.42}]},{"symbole":"^BVSP","nom":"Bovespa","devise":"BRL","groupe":"Indices actions","sous_groupe":"Amérique latine","cours":143451.92,"variation_pct":0.13,"cloture_precedente":143266.08,"historique":[{"d":"2026-10-09","c":142521.89},{"d":"2026-10-12","c":143491.81},{"d":"2026-10-13","c":144545.08},{"d":"2026-10-14","c":143811.67},{"d":"2026-10-15","c":142595.4},{"d":"2026-10-16","c":140462.58},{"d":"2026-10-19","c":140868.85},{"d":"2026-10-20","c":140912.16},{"d":"2026-10-21","c":141151.76},{"d":"2026-10-22","c":137723.27},{"d":"2026-10-23","c":137185.76},{"d":"2026-10-26","c":135634.89},{"d":"2026-10-27","c":137145.62},{"d":"2026-10-28","c":138281.24},{"d":"2026-10-29","c":139361.49},{"d":"2026-10-30","c":140267.43},{"d":"2026-11-02","c":142120.45},{"d":"2026-11-03","c":142575.62},{"d":"2026-11-04","c":141362.04},{"d":"2026-11-05","c":141663.58},{"d":"2026-11-06","c":141809.38},{"d":"2026-11-09","c":142419.82},{"d":"2026-11-10","c":143266.08},{"d":"2026-11-11","c":143451.92}]},{"symbole":"^MXX","nom":"IPC Mexique","devise":"MXN","groupe":"Indices actions","sous_groupe":"Amérique latine","cours":70271.64,"variation_pct":-1.52,"cloture_precedente":71355.69,"historique":[{"d":"2026-10-09","c":68880.69},{"d":"2026-10-12","c":68938.27},{"d":"2026-10-13","c":70111.49},{"d":"2026-10-14","c":70140.2},{"d":"2026-10-15","c":70226.08},{"d":"2026-10-16","c":69905.18},{"d":"2026-10-19","c":69610.02},{"d":"2026-10-20","c":69393.18},{"d":"2026-10-21","c":70096.52},{"d":"2026-10-22","c":70616.22},{"d":"2026-10-23","c":70329.59},{"d":"2026-10-26","c":71335.89},{"d":"2026-10-27","c":70849.56},{"d":"2026-10-28","c":70785.11},{"d":"2026-10-29","c":70874.91},{"d":"2026-10-30","c":70858.4},{"d":"2026-11-02","c":71064.58},{"d":"2026-11-03","c":70537.96},{"d":"2026-11-04","c":71336.3},{"d":"2026-11-05","c":70780.39},{"d":"2026-11-06","c":70324.3},{"d":"2026-11-09","c":70471.17},{"d":"2026-11-10","c":71355.69},{"d":"2026-11-11","c":70271.64}]},{"symbole":"^IRX","nom":"Taux US 3 mois","devise":"%","groupe":"Taux et obligations","sous_groupe":"Taux souverains US","cours":3.7975,"variation_pct":0.22,"cloture_precedente":3.7893,"historique":[{"d":"2026-10-09","c":3.8049},{"d":"2026-10-12","c":3.8255},{"d":"2026-10-13","c":3.8593},{"d":"2026-10-14","c":3.8258},{"d":"2026-10-15","c":3.8368},{"d":"2026-10-16","c":3.8193},{"d":"2026-10-19","c":3.8145},{"d":"2026-10-20","c":3.8246},{"d":"2026-10-21","c":3.8293},{"d":"2026-10-22","c":3.8242},{"d":"2026-10-23","c":3.8274},{"d":"2026-10-26","c":3.8332},{"d":"2026-10-27","c":3.7613},{"d":"2026-10-28","c":3.7821},{"d":"2026-10-29","c":3.7988},{"d":"2026-10-30","c":3.8074},{"d":"2026-11-02","c":3.8045},{"d":"2026-11-03","c":3.8409},{"d":"2026-11-04","c":3.8332},{"d":"2026-11-05","c":3.8455},{"d":"2026-11-06","c":3.8289},{"d":"2026-11-09","c":3.784},{"d":"2026-11-10","c":3.7893},{"d":"2026-11-11","c":3.7975}]},{"symbole":"^FVX","nom":"Taux US 5 ans","devise":"%","groupe":"Taux et obligations","sous_groupe":"Taux souverains US","cours":4.2029,"variation_pct":2.26,"cloture_precedente":4.1099,"historique":[{"d":"2026-10-09","c":3.7267},{"d":"2026-10-12","c":3.8048},{"d":"2026-10-13","c":3.8546},{"d":"2026-10-14","c":3.9045},{"d":"2026-10-15","c":3.9685},{"d":"2026-10-16","c":3.9497},{"d":"2026-10-19","c":3.8366},{"d":"2026-10-20","c":3.9043},{"d":"2026-10-21","c":3.9906},{"d":"2026-10-22","c":3.9731},{"d":"2026-10-23","c":3.9778},{"d":"2026-10-26","c":3.9993},{"d":"2026-10-27","c":3.981},{"d":"2026-10-28","c":3.9655},{"d":"2026-10-29","c":4.0229},{"d":"2026-10-30","c":4.0469},{"d":"2026-11-02","c":4.0844},{"d":"2026-11-03","c":4.0723},{"d":"2026-11-04","c":4.1272},{"d":"2026-11-05","c":4.0148},{"d":"2026-11-06","c":4.0345},{"d":"2026-11-09","c":4.0285},{"d":"2026-11-10","c":4.1099},{"d":"2026-11-11","c":4.2029}]},{"symbole":"^TNX","nom":"Taux US 10 ans","devise":"%","groupe":"Taux et obligations","sous_groupe":"Taux souverains US","cours":3.8666,"variation_pct":-0.7,"cloture_precedente":3.8937,"historique":[{"d":"2026-10-09","c":4.2289},{"d":"2026-10-12","c":4.2751},{"d":"2026-10-13","c":4.2968},{"d":"2026-10-14","c":4.1864},{"d":"2026-10-15","c":4.2171},{"d":"2026-10-16","c":4.1745},{"d":"2026-10-19","c":4.1506},{"d":"2026-10-20","c":4.1597},{"d":"2026-10-21","c":4.0713},{"d":"2026-10-22","c":4.051},{"d":"2026-10-23","c":4.0676},{"d":"2026-10-26","c":4.1084},{"d":"2026-10-27","c":4.1593},{"d":"2026-10-28","c":4.1826},{"d":"2026-10-29","c":4.0328},{"d":"2026-10-30","c":4.0516},{"d":"2026-11-02","c":4.0005},{"d":"2026-11-03","c":3.9076},{"d":"2026-11-04","c":3.9243},{"d":"2026-11-05","c":3.9735},{"d":"2026-11-06","c":3.9692},{"d":"2026-11-09","c":3.9525},{"d":"2026-11-10","c":3.8937},{"d":"2026-11-11","c":3.8666}]},{"symbole":"^TYX","nom":"Taux US 30 ans","devise":"%","groupe":"Taux et obligations","sous_groupe":"Taux souverains US","cours":4.3179,"variation_pct":0.44,"cloture_precedente":4.2991,"historique":[{"d":"2026-10-09","c":4.6431},{"d":"2026-10-12","c":4.6109},{"d":"2026-10-13","c":4.5775},{"d":"2026-10-14","c":4.4844},{"d":"2026-10-15","c":4.379},{"d":"2026-10-16","c":4.3267},{"d":"2026-10-19","c":4.3208},{"d":"2026-10-20","c":4.3203},{"d":"2026-10-21","c":4.2734},{"d":"2026-10-22","c":4.2001},{"d":"2026-10-23","c":4.2684},{"d":"2026-10-26","c":4.2302},{"d":"2026-10-27","c":4.3098},{"d":"2026-10-28","c":4.2806},{"d":"2026-10-29","c":4.2655},{"d":"2026-10-30","c":4.2695},{"d":"2026-11-02","c":4.2782},{"d":"2026-11-03","c":4.2925},{"d":"2026-11-04","c":4.3702},{"d":"2026-11-05","c":4.3322},{"d":"2026-11-06","c":4.4021},{"d":"2026-11-09","c":4.3569},{"d":"2026-11-10","c":4.2991},{"d":"2026-11-11","c":4.3179}]},{"symbole":"SHY","nom":"Trésor US 1-3 ans (SHY)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Obligations d'État","cours":79.18,"variation_pct":-0.21,"cloture_precedente":79.35,"historique":[{"d":"2026-10-09","c":79.05},{"d":"2026-10-12","c":79.19},{"d":"2026-10-13","c":79.41},{"d":"2026-10-14","c":79.43},{"d":"2026-10-15","c":79.42},{"d":"2026-10-16","c":79.53},{"d":"2026-10-19","c":79.52},{"d":"2026-10-20","c":79.58},{"d":"2026-10-21","c":79.54},{"d":"2026-10-22","c":79.54},{"d":"2026-10-23","c":79.42},{"d":"2026-10-26","c":79.46},{"d":"2026-10-27","c":79.26},{"d":"2026-10-28","c":79.2},{"d":"2026-10-29","c":79.24},{"d":"2026-10-30","c":79.31},{"d":"2026-11-02","c":79.45},{"d":"2026-11-03","c":79.52},{"d":"2026-11-04","c":79.53},{"d":"2026-11-05","c":79.61},{"d":"2026-11-06","c":79.48},{"d":"2026-11-09","c":79.33},{"d":"2026-11-10","c":79.35},{"d":"2026-11-11","c":79.18}]},{"symbole":"IEF","nom":"Trésor US 7-10 ans (IEF)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Obligations d'État","cours":101.66,"variation_pct":-0.18,"cloture_precedente":101.84,"historique":[{"d":"2026-10-09","c":101.55},{"d":"2026-10-12","c":102.12},{"d":"2026-10-13","c":101.91},{"d":"2026-10-14","c":101.32},{"d":"2026-10-15","c":101.82},{"d":"2026-10-16","c":102.24},{"d":"2026-10-19","c":102.42},{"d":"2026-10-20","c":102.92},{"d":"2026-10-21","c":102.1},{"d":"2026-10-22","c":102.38},{"d":"2026-10-23","c":102.45},{"d":"2026-10-26","c":102.51},{"d":"2026-10-27","c":102.11},{"d":"2026-10-28","c":101.89},{"d":"2026-10-29","c":101.82},{"d":"2026-10-30","c":101.71},{"d":"2026-11-02","c":101.3},{"d":"2026-11-03","c":101.79},{"d":"2026-11-04","c":101.53},{"d":"2026-11-05","c":101.36},{"d":"2026-11-06","c":101.52},{"d":"2026-11-09","c":101.55},{"d":"2026-11-10","c":101.84},{"d":"2026-11-11","c":101.66}]},{"symbole":"TLT","nom":"Trésor US 20 ans et plus (TLT)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Obligations d'État","cours":81.13,"variation_pct":-1.74,"cloture_precedente":82.57,"historique":[{"d":"2026-10-09","c":84.21},{"d":"2026-10-12","c":83.53},{"d":"2026-10-13","c":82.95},{"d":"2026-10-14","c":82.76},{"d":"2026-10-15","c":82.95},{"d":"2026-10-16","c":81.72},{"d":"2026-10-19","c":82.02},{"d":"2026-10-20","c":81.91},{"d":"2026-10-21","c":82.32},{"d":"2026-10-22","c":82.09},{"d":"2026-10-23","c":82.63},{"d":"2026-10-26","c":83.1},{"d":"2026-10-27","c":82.92},{"d":"2026-10-28","c":82.69},{"d":"2026-10-29","c":81.64},{"d":"2026-10-30","c":80.32},{"d":"2026-11-02","c":80.57},{"d":"2026-11-03","c":79.4},{"d":"2026-11-04","c":79.74},{"d":"2026-11-05","c":80.25},{"d":"2026-11-06","c":80.29},{"d":"2026-11-09","c":80.93},{"d":"2026-11-10","c":82.57},{"d":"2026-11-11","c":81.13}]},{"symbole":"TIP","nom":"Trésor US indexé inflation (TIP)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Obligations d'État","cours":107.43,"variation_pct":0.05,"cloture_precedente":107.38,"historique":[{"d":"2026-10-09","c":108.57},{"d":"2026-10-12","c":108.29},{"d":"2026-10-13","c":108.58},{"d":"2026-10-14","c":108.43},{"d":"2026-10-15","c":108.74},{"d":"2026-10-16","c":108.3},{"d":"2026-10-19","c":107.94},{"d":"2026-10-20","c":108.37},{"d":"2026-10-21","c":108.05},{"d":"2026-10-22","c":107.83},{"d":"2026-10-23","c":107.69},{"d":"2026-10-26","c":107.81},{"d":"2026-10-27","c":107.45},{"d":"2026-10-28","c":107.43},{"d":"2026-10-29","c":106.62},{"d":"2026-10-30","c":107.03},{"d":"2026-11-02","c":107.4},{"d":"2026-11-03","c":108.06},{"d":"2026-11-04","c":107.95},{"d":"2026-11-05","c":107.93},{"d":"2026-11-06","c":107.77},{"d":"2026-11-09","c":107.72},{"d":"2026-11-10","c":107.38},{"d":"2026-11-11","c":107.43}]},{"symbole":"IEGA.L","nom":"État zone euro (IEGA)","devise":"EUR","groupe":"Taux et obligations","sous_groupe":"Obligations d'État","cours":118.06,"variation_pct":-0.14,"cloture_precedente":118.23,"historique":[{"d":"2026-10-09","c":118.13},{"d":"2026-10-12","c":117.61},{"d":"2026-10-13","c":117.9},{"d":"2026-10-14","c":117.7},{"d":"2026-10-15","c":118.1},{"d":"2026-10-16","c":118.07},{"d":"2026-10-19","c":117.66},{"d":"2026-10-20","c":117.21},{"d":"2026-10-21","c":117.3},{"d":"2026-10-22","c":117.43},{"d":"2026-10-23","c":117.37},{"d":"2026-10-26","c":117.17},{"d":"2026-10-27","c":117.29},{"d":"2026-10-28","c":117.72},{"d":"2026-10-29","c":117.89},{"d":"2026-10-30","c":118.17},{"d":"2026-11-02","c":118.25},{"d":"2026-11-03","c":118.44},{"d":"2026-11-04","c":118.75},{"d":"2026-11-05","c":118.16},{"d":"2026-11-06","c":118.15},{"d":"2026-11-09","c":117.8},{"d":"2026-11-10","c":118.23},{"d":"2026-11-11","c":118.06}]},{"symbole":"LQD","nom":"Crédit investment grade USD (LQD)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Crédit","cours":113.55,"variation_pct":0.01,"cloture_precedente":113.54,"historique":[{"d":"2026-10-09","c":112.59},{"d":"2026-10-12","c":112.21},{"d":"2026-10-13","c":112.57},{"d":"2026-10-14","c":112.87},{"d":"2026-10-15","c":113.39},{"d":"2026-10-16","c":113.96},{"d":"2026-10-19","c":113.6},{"d":"2026-10-20","c":113.74},{"d":"2026-10-21","c":113.5},{"d":"2026-10-22","c":113.98},{"d":"2026-10-23","c":113.83},{"d":"2026-10-26","c":114.36},{"d":"2026-10-27","c":114.33},{"d":"2026-10-28","c":114.3},{"d":"2026-10-29","c":114.44},{"d":"2026-10-30","c":115.02},{"d":"2026-11-02","c":114.73},{"d":"2026-11-03","c":114.25},{"d":"2026-11-04","c":114.23},{"d":"2026-11-05","c":113.78},{"d":"2026-11-06","c":114.47},{"d":"2026-11-09","c":114.1},{"d":"2026-11-10","c":113.54},{"d":"2026-11-11","c":113.55}]},{"symbole":"HYG","nom":"Haut rendement USD (HYG)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Crédit","cours":80.83,"variation_pct":0.24,"cloture_precedente":80.64,"historique":[{"d":"2026-10-09","c":82.14},{"d":"2026-10-12","c":81.99},{"d":"2026-10-13","c":82.1},{"d":"2026-10-14","c":81.75},{"d":"2026-10-15","c":81.9},{"d":"2026-10-16","c":82.03},{"d":"2026-10-19","c":82.15},{"d":"2026-10-20","c":82.08},{"d":"2026-10-21","c":81.88},{"d":"2026-10-22","c":81.67},{"d":"2026-10-23","c":81.84},{"d":"2026-10-26","c":81.47},{"d":"2026-10-27","c":81.54},{"d":"2026-10-28","c":81.45},{"d":"2026-10-29","c":81.38},{"d":"2026-10-30","c":80.9},{"d":"2026-11-02","c":80.61},{"d":"2026-11-03","c":80.11},{"d":"2026-11-04","c":80.37},{"d":"2026-11-05","c":80.52},{"d":"2026-11-06","c":80.75},{"d":"2026-11-09","c":80.73},{"d":"2026-11-10","c":80.64},{"d":"2026-11-11","c":80.83}]},{"symbole":"IEAC.L","nom":"Crédit investment grade EUR (IEAC)","devise":"EUR","groupe":"Taux et obligations","sous_groupe":"Crédit","cours":120.0,"variation_pct":0.22,"cloture_precedente":119.74,"historique":[{"d":"2026-10-09","c":119.57},{"d":"2026-10-12","c":119.41},{"d":"2026-10-13","c":119.46},{"d":"2026-10-14","c":119.49},{"d":"2026-10-15","c":119.15},{"d":"2026-10-16","c":119.02},{"d":"2026-10-19","c":119.31},{"d":"2026-10-20","c":119.19},{"d":"2026-10-21","c":118.9},{"d":"2026-10-22","c":118.91},{"d":"2026-10-23","c":118.96},{"d":"2026-10-26","c":118.76},{"d":"2026-10-27","c":118.68},{"d":"2026-10-28","c":118.58},{"d":"2026-10-29","c":118.7},{"d":"2026-10-30","c":118.78},{"d":"2026-11-02","c":118.92},{"d":"2026-11-03","c":119.17},{"d":"2026-11-04","c":119.49},{"d":"2026-11-05","c":119.83},{"d":"2026-11-06","c":119.77},{"d":"2026-11-09","c":119.59},{"d":"2026-11-10","c":119.74},{"d":"2026-11-11","c":120.0}]},{"symbole":"IHYG.L","nom":"Haut rendement EUR (IHYG)","devise":"EUR","groupe":"Taux et obligations","sous_groupe":"Crédit","cours":97.5,"variation_pct":0.01,"cloture_precedente":97.49,"historique":[{"d":"2026-10-09","c":96.17},{"d":"2026-10-12","c":96.29},{"d":"2026-10-13","c":96.34},{"d":"2026-10-14","c":96.5},{"d":"2026-10-15","c":96.77},{"d":"2026-10-16","c":96.95},{"d":"2026-10-19","c":97.32},{"d":"2026-10-20","c":97.06},{"d":"2026-10-21","c":96.95},{"d":"2026-10-22","c":97.16},{"d":"2026-10-23","c":96.93},{"d":"2026-10-26","c":96.91},{"d":"2026-10-27","c":96.92},{"d":"2026-10-28","c":96.74},{"d":"2026-10-29","c":96.94},{"d":"2026-10-30","c":96.99},{"d":"2026-11-02","c":97.31},{"d":"2026-11-03","c":97.36},{"d":"2026-11-04","c":97.64},{"d":"2026-11-05","c":97.62},{"d":"2026-11-06","c":97.55},{"d":"2026-11-09","c":97.35},{"d":"2026-11-10","c":97.49},{"d":"2026-11-11","c":97.5}]},{"symbole":"EMB","nom":"Dette émergente USD (EMB)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Crédit","cours":95.67,"variation_pct":0.13,"cloture_precedente":95.55,"historique":[{"d":"2026-10-09","c":97.6},{"d":"2026-10-12","c":97.4},{"d":"2026-10-13","c":97.08},{"d":"2026-10-14","c":96.72},{"d":"2026-10-15","c":95.68},{"d":"2026-10-16","c":96.04},{"d":"2026-10-19","c":96.35},{"d":"2026-10-20","c":96.0},{"d":"2026-10-21","c":95.66},{"d":"2026-10-22","c":95.1},{"d":"2026-10-23","c":95.11},{"d":"2026-10-26","c":95.67},{"d":"2026-10-27","c":95.56},{"d":"2026-10-28","c":96.22},{"d":"2026-10-29","c":95.91},{"d":"2026-10-30","c":96.87},{"d":"2026-11-02","c":96.73},{"d":"2026-11-03","c":96.31},{"d":"2026-11-04","c":95.88},{"d":"2026-11-05","c":95.69},{"d":"2026-11-06","c":95.71},{"d":"2026-11-09","c":95.83},{"d":"2026-11-10","c":95.55},{"d":"2026-11-11","c":95.67}]},{"symbole":"AGG","nom":"Agrégat obligataire US (AGG)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Agrégats","cours":101.9,"variation_pct":0.19,"cloture_precedente":101.71,"historique":[{"d":"2026-10-09","c":102.29},{"d":"2026-10-12","c":101.81},{"d":"2026-10-13","c":101.85},{"d":"2026-10-14","c":102.18},{"d":"2026-10-15","c":102.06},{"d":"2026-10-16","c":101.3},{"d":"2026-10-19","c":100.94},{"d":"2026-10-20","c":100.83},{"d":"2026-10-21","c":100.7},{"d":"2026-10-22","c":101.01},{"d":"2026-10-23","c":100.9},{"d":"2026-10-26","c":101.25},{"d":"2026-10-27","c":101.22},{"d":"2026-10-28","c":101.51},{"d":"2026-10-29","c":101.67},{"d":"2026-10-30","c":101.72},{"d":"2026-11-02","c":101.94},{"d":"2026-11-03","c":101.76},{"d":"2026-11-04","c":102.02},{"d":"2026-11-05","c":101.99},{"d":"2026-11-06","c":101.6},{"d":"2026-11-09","c":102.12},{"d":"2026-11-10","c":101.71},{"d":"2026-11-11","c":101.9}]},{"symbole":"BNDX","nom":"Obligations monde hors US (BNDX)","devise":"USD","groupe":"Taux et obligations","sous_groupe":"Agrégats","cours":51.1,"variation_pct":0.26,"cloture_precedente":50.97,"historique":[{"d":"2026-10-09","c":50.79},{"d":"2026-10-12","c":50.83},{"d":"2026-10-13","c":50.9},{"d":"2026-10-14","c":50.99},{"d":"2026-10-15","c":50.84},{"d":"2026-10-16","c":50.82},{"d":"2026-10-19","c":50.96},{"d":"2026-10-20","c":50.97},{"d":"2026-10-21","c":50.82},{"d":"2026-10-22","c":50.83},{"d":"2026-10-23","c":50.77},{"d":"2026-10-26","c":50.8},{"d":"2026-10-27","c":50.76},{"d":"2026-10-28","c":50.59},{"d":"2026-10-29","c":50.64},{"d":"2026-10-30","c":50.85},{"d":"2026-11-02","c":50.93},{"d":"2026-11-03","c":50.97},{"d":"2026-11-04","c":50.83},{"d":"2026-11-05","c":51.0},{"d":"2026-11-06","c":50.92},{"d":"2026-11-09","c":50.95},{"d":"2026-11-10","c":50.97},{"d":"2026-11-11","c":51.1}]},{"symbole":"GC=F","nom":"Or","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux précieux","cours":3556.68,"variation_pct":0.1,"cloture_precedente":3553.11,"historique":[{"d":"2026-10-09","c":3887.16},{"d":"2026-10-12","c":3817.16},{"d":"2026-10-13","c":3782.52},{"d":"2026-10-14","c":3841.57},{"d":"2026-10-15","c":3855.85},{"d":"2026-10-16","c":3846.63},{"d":"2026-10-19","c":3840.6},{"d":"2026-10-20","c":3795.19},{"d":"2026-10-21","c":3751.34},{"d":"2026-10-22","c":3791.53},{"d":"2026-10-23","c":3825.21},{"d":"2026-10-26","c":3741.3},{"d":"2026-10-27","c":3770.3},{"d":"2026-10-28","c":3679.32},{"d":"2026-10-29","c":3711.86},{"d":"2026-10-30","c":3675.87},{"d":"2026-11-02","c":3644.96},{"d":"2026-11-03","c":3563.16},{"d":"2026-11-04","c":3551.55},{"d":"2026-11-05","c":3544.67},{"d":"2026-11-06","c":3498.0},{"d":"2026-11-09","c":3533.35},{"d":"2026-11-10","c":3553.11},{"d":"2026-11-11","c":3556.68}]},{"symbole":"SI=F","nom":"Argent","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux précieux","cours":46.6,"variation_pct":-4.08,"cloture_precedente":48.58,"historique":[{"d":"2026-10-09","c":45.94},{"d":"2026-10-12","c":46.49},{"d":"2026-10-13","c":46.15},{"d":"2026-10-14","c":45.42},{"d":"2026-10-15","c":44.94},{"d":"2026-10-16","c":44.47},{"d":"2026-10-19","c":44.64},{"d":"2026-10-20","c":45.83},{"d":"2026-10-21","c":44.6},{"d":"2026-10-22","c":45.14},{"d":"2026-10-23","c":44.52},{"d":"2026-10-26","c":44.31},{"d":"2026-10-27","c":44.42},{"d":"2026-10-28","c":44.78},{"d":"2026-10-29","c":46.04},{"d":"2026-10-30","c":46.73},{"d":"2026-11-02","c":46.71},{"d":"2026-11-03","c":46.79},{"d":"2026-11-04","c":48.61},{"d":"2026-11-05","c":48.99},{"d":"2026-11-06","c":48.53},{"d":"2026-11-09","c":48.07},{"d":"2026-11-10","c":48.58},{"d":"2026-11-11","c":46.6}]},{"symbole":"PL=F","nom":"Platine","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux précieux","cours":1352.73,"variation_pct":-1.72,"cloture_precedente":1376.41,"historique":[{"d":"2026-10-09","c":1398.98},{"d":"2026-10-12","c":1407.11},{"d":"2026-10-13","c":1405.68},{"d":"2026-10-14","c":1399.5},{"d":"2026-10-15","c":1351.79},{"d":"2026-10-16","c":1334.35},{"d":"2026-10-19","c":1372.61},{"d":"2026-10-20","c":1363.82},{"d":"2026-10-21","c":1373.58},{"d":"2026-10-22","c":1355.96},{"d":"2026-10-23","c":1345.02},{"d":"2026-10-26","c":1359.19},{"d":"2026-10-27","c":1368.49},{"d":"2026-10-28","c":1372.72},{"d":"2026-10-29","c":1388.52},{"d":"2026-10-30","c":1394.62},{"d":"2026-11-02","c":1383.72},{"d":"2026-11-03","c":1404.1},{"d":"2026-11-04","c":1359.49},{"d":"2026-11-05","c":1364.9},{"d":"2026-11-06","c":1347.95},{"d":"2026-11-09","c":1367.6},{"d":"2026-11-10","c":1376.41},{"d":"2026-11-11","c":1352.73}]},{"symbole":"PA=F","nom":"Palladium","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux précieux","cours":1141.77,"variation_pct":0.59,"cloture_precedente":1135.12,"historique":[{"d":"2026-10-09","c":1380.78},{"d":"2026-10-12","c":1391.03},{"d":"2026-10-13","c":1367.43},{"d":"2026-10-14","c":1364.34},{"d":"2026-10-15","c":1303.47},{"d":"2026-10-16","c":1330.09},{"d":"2026-10-19","c":1354.55},{"d":"2026-10-20","c":1311.09},{"d":"2026-10-21","c":1277.36},{"d":"2026-10-22","c":1290.73},{"d":"2026-10-23","c":1297.15},{"d":"2026-10-26","c":1279.08},{"d":"2026-10-27","c":1269.98},{"d":"2026-10-28","c":1282.25},{"d":"2026-10-29","c":1259.31},{"d":"2026-10-30","c":1266.28},{"d":"2026-11-02","c":1254.29},{"d":"2026-11-03","c":1231.49},{"d":"2026-11-04","c":1211.32},{"d":"2026-11-05","c":1183.2},{"d":"2026-11-06","c":1160.23},{"d":"2026-11-09","c":1146.15},{"d":"2026-11-10","c":1135.12},{"d":"2026-11-11","c":1141.77}]},{"symbole":"HG=F","nom":"Cuivre","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux industriels","cours":5.5274,"variation_pct":-0.03,"cloture_precedente":5.5288,"historique":[{"d":"2026-10-09","c":5.1134},{"d":"2026-10-12","c":5.0352},{"d":"2026-10-13","c":4.9127},{"d":"2026-10-14","c":4.8389},{"d":"2026-10-15","c":4.9196},{"d":"2026-10-16","c":5.0877},{"d":"2026-10-19","c":5.0691},{"d":"2026-10-20","c":5.0426},{"d":"2026-10-21","c":5.0913},{"d":"2026-10-22","c":5.1045},{"d":"2026-10-23","c":5.1577},{"d":"2026-10-26","c":5.2074},{"d":"2026-10-27","c":5.2525},{"d":"2026-10-28","c":5.297},{"d":"2026-10-29","c":5.3684},{"d":"2026-10-30","c":5.2769},{"d":"2026-11-02","c":5.2709},{"d":"2026-11-03","c":5.3089},{"d":"2026-11-04","c":5.3645},{"d":"2026-11-05","c":5.4013},{"d":"2026-11-06","c":5.4409},{"d":"2026-11-09","c":5.4592},{"d":"2026-11-10","c":5.5288},{"d":"2026-11-11","c":5.5274}]},{"symbole":"ALI=F","nom":"Aluminium","devise":"USD","groupe":"Matières premières","sous_groupe":"Métaux industriels","cours":2949.9,"variation_pct":0.47,"cloture_precedente":2935.96,"historique":[{"d":"2026-10-09","c":3080.08},{"d":"2026-10-12","c":3003.96},{"d":"2026-10-13","c":2955.06},{"d":"2026-10-14","c":2946.19},{"d":"2026-10-15","c":2966.25},{"d":"2026-10-16","c":2986.06},{"d":"2026-10-19","c":2970.2},{"d":"2026-10-20","c":2983.91},{"d":"2026-10-21","c":3008.04},{"d":"2026-10-22","c":3030.27},{"d":"2026-10-23","c":3006.31},{"d":"2026-10-26","c":2976.69},{"d":"2026-10-27","c":2938.42},{"d":"2026-10-28","c":2934.64},{"d":"2026-10-29","c":2935.55},{"d":"2026-10-30","c":2883.65},{"d":"2026-11-02","c":2877.24},{"d":"2026-11-03","c":2891.14},{"d":"2026-11-04","c":2911.42},{"d":"2026-11-05","c":2935.15},{"d":"2026-11-06","c":2892.27},{"d":"2026-11-09","c":2917.0},{"d":"2026-11-10","c":2935.96},{"d":"2026-11-11","c":2949.9}]},{"symbole":"BZ=F","nom":"Pétrole Brent","devise":"USD","groupe":"Matières premières","sous_groupe":"Énergie","cours":68.63,"variation_pct":0.29,"cloture_precedente":68.43,"historique":[{"d":"2026-10-09","c":77.22},{"d":"2026-10-12","c":77.5},{"d":"2026-10-13","c":78.46},{"d":"2026-10-14","c":76.9},{"d":"2026-10-15","c":74.94},{"d":"2026-10-16","c":74.68},{"d":"2026-10-19","c":74.96},{"d":"2026-10-20","c":73.7},{"d":"2026-10-21","c":75.08},{"d":"2026-10-22","c":76.28},{"d":"2026-10-23","c":74.43},{"d":"2026-10-26","c":72.07},{"d":"2026-10-27","c":73.68},{"d":"2026-10-28","c":73.96},{"d":"2026-10-29","c":74.3},{"d":"2026-10-30","c":74.12},{"d":"2026-11-02","c":73.36},{"d":"2026-11-03","c":71.76},{"d":"2026-11-04","c":72.48},{"d":"2026-11-05","c":71.13},{"d":"2026-11-06","c":70.26},{"d":"2026-11-09","c":68.37},{"d":"2026-11-10","c":68.43},{"d":"2026-11-11","c":68.63}]},{"symbole":"CL=F","nom":"Pétrole WTI","devise":"USD","groupe":"Matières premières","sous_groupe":"Énergie","cours":58.96,"variation_pct":0.96,"cloture_precedente":58.4,"historique":[{"d":"2026-10-09","c":55.63},{"d":"2026-10-12","c":54.58},{"d":"2026-10-13","c":54.97},{"d":"2026-10-14","c":54.14},{"d":"2026-10-15","c":54.6},{"d":"2026-10-16","c":56.01},{"d":"2026-10-19","c":56.17},{"d":"2026-10-20","c":56.53},{"d":"2026-10-21","c":58.51},{"d":"2026-10-22","c":58.38},{"d":"2026-10-23","c":59.3},{"d":"2026-10-26","c":59.93},{"d":"2026-10-27","c":60.29},{"d":"2026-10-28","c":60.49},{"d":"2026-10-29","c":58.92},{"d":"2026-10-30","c":57.86},{"d":"2026-11-02","c":60.06},{"d":"2026-11-03","c":59.49},{"d":"2026-11-04","c":59.3},{"d":"2026-11-05","c":59.49},{"d":"2026-11-06","c":58.86},{"d":"2026-11-09","c":57.83},{"d":"2026-11-10","c":58.4},{"d":"2026-11-11","c":58.96}]},{"symbole":"NG=F","nom":"Gaz naturel US","devise":"USD","groupe":"Matières premières","sous_groupe":"Énergie","cours":5.0208,"variation_pct":7.28,"cloture_precedente":4.6801,"historique":[{"d":"2026-10-09","c":3.7641},{"d":"2026-10-12","c":3.6541},{"d":"2026-10-13","c":3.7493},{"d":"2026-10-14","c":3.7663},{"d":"2026-10-15","c":3.8466},{"d":"2026-10-16","c":3.9003},{"d":"2026-10-19","c":3.971},{"d":"2026-10-20","c":3.7592},{"d":"2026-10-21","c":3.8561},{"d":"2026-10-22","c":3.7722},{"d":"2026-10-23","c":3.6416},{"d":"2026-10-26","c":3.5783},{"d":"2026-10-27","c":3.5473},{"d":"2026-10-28","c":3.8108},{"d":"2026-10-29","c":3.938},{"d":"2026-10-30","c":4.1838},{"d":"2026-11-02","c":4.2389},{"d":"2026-11-03","c":4.4547},{"d":"2026-11-04","c":4.414},{"d":"2026-11-05","c":4.4198},{"d":"2026-11-06","c":4.4622},{"d":"2026-11-09","c":4.2952},{"d":"2026-11-10","c":4.6801},{"d":"2026-11-11","c":5.0208}]},{"symbole":"TTF=F","nom":"Gaz naturel Europe (TTF)","devise":"EUR","groupe":"Matières premières","sous_groupe":"Énergie","cours":28.33,"variation_pct":-2.21,"cloture_precedente":28.97,"historique":[{"d":"2026-10-09","c":33.69},{"d":"2026-10-12","c":32.91},{"d":"2026-10-13","c":32.87},{"d":"2026-10-14","c":33.78},{"d":"2026-10-15","c":34.31},{"d":"2026-10-16","c":34.79},{"d":"2026-10-19","c":35.51},{"d":"2026-10-20","c":36.27},{"d":"2026-10-21","c":35.78},{"d":"2026-10-22","c":34.82},{"d":"2026-10-23","c":34.9},{"d":"2026-10-26","c":33.19},{"d":"2026-10-27","c":33.37},{"d":"2026-10-28","c":32.52},{"d":"2026-10-29","c":31.82},{"d":"2026-10-30","c":31.0},{"d":"2026-11-02","c":30.56},{"d":"2026-11-03","c":29.33},{"d":"2026-11-04","c":29.77},{"d":"2026-11-05","c":29.07},{"d":"2026-11-06","c":29.29},{"d":"2026-11-09","c":28.52},{"d":"2026-11-10","c":28.97},{"d":"2026-11-11","c":28.33}]},{"symbole":"RB=F","nom":"Essence","devise":"USD","groupe":"Matières premières","sous_groupe":"Énergie","cours":2.4277,"variation_pct":2.5,"cloture_precedente":2.3685,"historique":[{"d":"2026-10-09","c":2.365},{"d":"2026-10-12","c":2.4043},{"d":"2026-10-13","c":2.4652},{"d":"2026-10-14","c":2.417},{"d":"2026-10-15","c":2.3865},{"d":"2026-10-16","c":2.4471},{"d":"2026-10-19","c":2.4418},{"d":"2026-10-20","c":2.4652},{"d":"2026-10-21","c":2.5025},{"d":"2026-10-22","c":2.4802},{"d":"2026-10-23","c":2.5691},{"d":"2026-10-26","c":2.548},{"d":"2026-10-27","c":2.4499},{"d":"2026-10-28","c":2.4259},{"d":"2026-10-29","c":2.3819},{"d":"2026-10-30","c":2.4079},{"d":"2026-11-02","c":2.4118},{"d":"2026-11-03","c":2.4173},{"d":"2026-11-04","c":2.3968},{"d":"2026-11-05","c":2.408},{"d":"2026-11-06","c":2.3738},{"d":"2026-11-09","c":2.4099},{"d":"2026-11-10","c":2.3685},{"d":"2026-11-11","c":2.4277}]},{"symbole":"HO=F","nom":"Fioul","devise":"USD","groupe":"Matières premières","sous_groupe":"Énergie","cours":2.3026,"variation_pct":-0.17,"cloture_precedente":2.3065,"historique":[{"d":"2026-10-09","c":2.2252},{"d":"2026-10-12","c":2.2118},{"d":"2026-10-13","c":2.1955},{"d":"2026-10-14","c":2.1381},{"d":"2026-10-15","c":2.1361},{"d":"2026-10-16","c":2.1674},{"d":"2026-10-19","c":2.1669},{"d":"2026-10-20","c":2.1641},{"d":"2026-10-21","c":2.2148},{"d":"2026-10-22","c":2.182},{"d":"2026-10-23","c":2.1361},{"d":"2026-10-26","c":2.1319},{"d":"2026-10-27","c":2.1032},{"d":"2026-10-28","c":2.1624},{"d":"2026-10-29","c":2.167},{"d":"2026-10-30","c":2.2236},{"d":"2026-11-02","c":2.2346},{"d":"2026-11-03","c":2.2356},{"d":"2026-11-04","c":2.2396},{"d":"2026-11-05","c":2.2385},{"d":"2026-11-06","c":2.2947},{"d":"2026-11-09","c":2.327},{"d":"2026-11-10","c":2.3065},{"d":"2026-11-11","c":2.3026}]},{"symbole":"ZC=F","nom":"Maïs","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":411.56,"variation_pct":-0.63,"cloture_precedente":414.17,"historique":[{"d":"2026-10-09","c":449.05},{"d":"2026-10-12","c":452.07},{"d":"2026-10-13","c":459.7},{"d":"2026-10-14","c":459.98},{"d":"2026-10-15","c":454.24},{"d":"2026-10-16","c":442.76},{"d":"2026-10-19","c":434.18},{"d":"2026-10-20","c":421.84},{"d":"2026-10-21","c":429.04},{"d":"2026-10-22","c":427.71},{"d":"2026-10-23","c":425.75},{"d":"2026-10-26","c":425.89},{"d":"2026-10-27","c":424.98},{"d":"2026-10-28","c":426.73},{"d":"2026-10-29","c":422.17},{"d":"2026-10-30","c":420.52},{"d":"2026-11-02","c":429.75},{"d":"2026-11-03","c":424.65},{"d":"2026-11-04","c":422.07},{"d":"2026-11-05","c":421.54},{"d":"2026-11-06","c":412.85},{"d":"2026-11-09","c":411.47},{"d":"2026-11-10","c":414.17},{"d":"2026-11-11","c":411.56}]},{"symbole":"ZW=F","nom":"Blé","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":509.34,"variation_pct":-0.03,"cloture_precedente":509.47,"historique":[{"d":"2026-10-09","c":527.22},{"d":"2026-10-12","c":541.71},{"d":"2026-10-13","c":521.08},{"d":"2026-10-14","c":523.23},{"d":"2026-10-15","c":524.95},{"d":"2026-10-16","c":521.25},{"d":"2026-10-19","c":517.0},{"d":"2026-10-20","c":518.91},{"d":"2026-10-21","c":521.83},{"d":"2026-10-22","c":527.16},{"d":"2026-10-23","c":507.74},{"d":"2026-10-26","c":499.51},{"d":"2026-10-27","c":502.47},{"d":"2026-10-28","c":496.62},{"d":"2026-10-29","c":490.98},{"d":"2026-10-30","c":495.38},{"d":"2026-11-02","c":493.83},{"d":"2026-11-03","c":504.53},{"d":"2026-11-04","c":498.85},{"d":"2026-11-05","c":503.09},{"d":"2026-11-06","c":502.65},{"d":"2026-11-09","c":507.81},{"d":"2026-11-10","c":509.47},{"d":"2026-11-11","c":509.34}]},{"symbole":"ZS=F","nom":"Soja","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":1091.2,"variation_pct":2.74,"cloture_precedente":1062.1,"historique":[{"d":"2026-10-09","c":1066.12},{"d":"2026-10-12","c":1052.32},{"d":"2026-10-13","c":1030.32},{"d":"2026-10-14","c":1038.63},{"d":"2026-10-15","c":1022.54},{"d":"2026-10-16","c":1022.89},{"d":"2026-10-19","c":1038.79},{"d":"2026-10-20","c":1043.01},{"d":"2026-10-21","c":1048.68},{"d":"2026-10-22","c":1053.9},{"d":"2026-10-23","c":1062.2},{"d":"2026-10-26","c":1059.22},{"d":"2026-10-27","c":1079.65},{"d":"2026-10-28","c":1065.16},{"d":"2026-10-29","c":1075.62},{"d":"2026-10-30","c":1089.08},{"d":"2026-11-02","c":1094.35},{"d":"2026-11-03","c":1095.78},{"d":"2026-11-04","c":1095.51},{"d":"2026-11-05","c":1094.58},{"d":"2026-11-06","c":1082.42},{"d":"2026-11-09","c":1059.93},{"d":"2026-11-10","c":1062.1},{"d":"2026-11-11","c":1091.2}]},{"symbole":"KC=F","nom":"Café","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":270.67,"variation_pct":0.58,"cloture_precedente":269.1,"historique":[{"d":"2026-10-09","c":334.56},{"d":"2026-10-12","c":329.1},{"d":"2026-10-13","c":333.62},{"d":"2026-10-14","c":330.88},{"d":"2026-10-15","c":323.1},{"d":"2026-10-16","c":326.9},{"d":"2026-10-19","c":319.44},{"d":"2026-10-20","c":325.14},{"d":"2026-10-21","c":316.0},{"d":"2026-10-22","c":307.2},{"d":"2026-10-23","c":299.88},{"d":"2026-10-26","c":308.97},{"d":"2026-10-27","c":303.77},{"d":"2026-10-28","c":308.75},{"d":"2026-10-29","c":315.77},{"d":"2026-10-30","c":317.37},{"d":"2026-11-02","c":315.85},{"d":"2026-11-03","c":303.27},{"d":"2026-11-04","c":288.63},{"d":"2026-11-05","c":287.55},{"d":"2026-11-06","c":281.65},{"d":"2026-11-09","c":277.68},{"d":"2026-11-10","c":269.1},{"d":"2026-11-11","c":270.67}]},{"symbole":"SB=F","nom":"Sucre","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":15.5612,"variation_pct":-1.76,"cloture_precedente":15.8401,"historique":[{"d":"2026-10-09","c":15.5226},{"d":"2026-10-12","c":15.8995},{"d":"2026-10-13","c":15.5282},{"d":"2026-10-14","c":15.579},{"d":"2026-10-15","c":15.0198},{"d":"2026-10-16","c":15.0742},{"d":"2026-10-19","c":14.9388},{"d":"2026-10-20","c":15.0536},{"d":"2026-10-21","c":15.1687},{"d":"2026-10-22","c":14.8105},{"d":"2026-10-23","c":14.7491},{"d":"2026-10-26","c":14.7431},{"d":"2026-10-27","c":14.7669},{"d":"2026-10-28","c":14.935},{"d":"2026-10-29","c":15.4952},{"d":"2026-10-30","c":15.3703},{"d":"2026-11-02","c":15.4402},{"d":"2026-11-03","c":15.68},{"d":"2026-11-04","c":15.666},{"d":"2026-11-05","c":15.8021},{"d":"2026-11-06","c":15.9355},{"d":"2026-11-09","c":15.8151},{"d":"2026-11-10","c":15.8401},{"d":"2026-11-11","c":15.5612}]},{"symbole":"CC=F","nom":"Cacao","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":8647.14,"variation_pct":0.37,"cloture_precedente":8615.17,"historique":[{"d":"2026-10-09","c":7528.85},{"d":"2026-10-12","c":7606.21},{"d":"2026-10-13","c":7592.5},{"d":"2026-10-14","c":7884.85},{"d":"2026-10-15","c":7734.29},{"d":"2026-10-16","c":7788.74},{"d":"2026-10-19","c":8017.25},{"d":"2026-10-20","c":8039.07},{"d":"2026-10-21","c":7888.66},{"d":"2026-10-22","c":7801.15},{"d":"2026-10-23","c":7737.14},{"d":"2026-10-26","c":7430.56},{"d":"2026-10-27","c":7575.69},{"d":"2026-10-28","c":7741.75},{"d":"2026-10-29","c":7586.27},{"d":"2026-10-30","c":7824.19},{"d":"2026-11-02","c":8020.31},{"d":"2026-11-03","c":7989.33},{"d":"2026-11-04","c":8264.98},{"d":"2026-11-05","c":8339.73},{"d":"2026-11-06","c":8425.25},{"d":"2026-11-09","c":8375.11},{"d":"2026-11-10","c":8615.17},{"d":"2026-11-11","c":8647.14}]},{"symbole":"CT=F","nom":"Coton","devise":"USD","groupe":"Matières premières","sous_groupe":"Agriculture","cours":84.17,"variation_pct":0.11,"cloture_precedente":84.08,"historique":[{"d":"2026-10-09","c":77.15},{"d":"2026-10-12","c":78.12},{"d":"2026-10-13","c":78.26},{"d":"2026-10-14","c":77.98},{"d":"2026-10-15","c":76.43},{"d":"2026-10-16","c":75.92},{"d":"2026-10-19","c":77.37},{"d":"2026-10-20","c":78.42},{"d":"2026-10-21","c":77.94},{"d":"2026-10-22","c":77.22},{"d":"2026-10-23","c":78.4},{"d":"2026-10-26","c":77.8},{"d":"2026-10-27","c":79.27},{"d":"2026-10-28","c":78.25},{"d":"2026-10-29","c":78.17},{"d":"2026-10-30","c":78.73},{"d":"2026-11-02","c":79.22},{"d":"2026-11-03","c":79.37},{"d":"2026-11-04","c":80.79},{"d":"2026-11-05","c":81.68},{"d":"2026-11-06","c":82.09},{"d":"2026-11-09","c":83.49},{"d":"2026-11-10","c":84.08},{"d":"2026-11-11","c":84.17}]},{"symbole":"EURUSD=X","nom":"EUR/USD","devise":"USD","groupe":"Devises","sous_groupe":"Euro","cours":1.1613,"variation_pct":-0.08,"cloture_precedente":1.1622,"historique":[{"d":"2026-10-09","c":1.1416},{"d":"2026-10-12","c":1.1384},{"d":"2026-10-13","c":1.1424},{"d":"2026-10-14","c":1.1504},{"d":"2026-10-15","c":1.1488},{"d":"2026-10-16","c":1.1529},{"d":"2026-10-19","c":1.1461},{"d":"2026-10-20","c":1.1417},{"d":"2026-10-21","c":1.1456},{"d":"2026-10-22","c":1.1405},{"d":"2026-10-23","c":1.1421},{"d":"2026-10-26","c":1.141},{"d":"2026-10-27","c":1.1386},{"d":"2026-10-28","c":1.1465},{"d":"2026-10-29","c":1.1443},{"d":"2026-10-30","c":1.1476},{"d":"2026-11-02","c":1.1523},{"d":"2026-11-03","c":1.1523},{"d":"2026-11-04","c":1.1523},{"d":"2026-11-05","c":1.154},{"d":"2026-11-06","c":1.1515},{"d":"2026-11-09","c":1.1523},{"d":"2026-11-10","c":1.1622},{"d":"2026-11-11","c":1.1613}]},{"symbole":"EURGBP=X","nom":"EUR/GBP","devise":"GBP","groupe":"Devises","sous_groupe":"Euro","cours":0.8594,"variation_pct":0.3,"cloture_precedente":0.8568,"historique":[{"d":"2026-10-09","c":0.8582},{"d":"2026-10-12","c":0.8581},{"d":"2026-10-13","c":0.8582},{"d":"2026-10-14","c":0.8558},{"d":"2026-10-15","c":0.8577},{"d":"2026-10-16","c":0.8566},{"d":"2026-10-19","c":0.8542},{"d":"2026-10-20","c":0.8515},{"d":"2026-10-21","c":0.8482},{"d":"2026-10-22","c":0.8505},{"d":"2026-10-23","c":0.8543},{"d":"2026-10-26","c":0.8526},{"d":"2026-10-27","c":0.8517},{"d":"2026-10-28","c":0.8525},{"d":"2026-10-29","c":0.8519},{"d":"2026-10-30","c":0.8488},{"d":"2026-11-02","c":0.8483},{"d":"2026-11-03","c":0.8484},{"d":"2026-11-04","c":0.8499},{"d":"2026-11-05","c":0.8504},{"d":"2026-11-06","c":0.858},{"d":"2026-11-09","c":0.8614},{"d":"2026-11-10","c":0.8568},{"d":"2026-11-11","c":0.8594}]},{"symbole":"EURCHF=X","nom":"EUR/CHF","devise":"CHF","groupe":"Devises","sous_groupe":"Euro","cours":0.9524,"variation_pct":-0.47,"cloture_precedente":0.9569,"historique":[{"d":"2026-10-09","c":0.9342},{"d":"2026-10-12","c":0.9375},{"d":"2026-10-13","c":0.9399},{"d":"2026-10-14","c":0.9428},{"d":"2026-10-15","c":0.943},{"d":"2026-10-16","c":0.9446},{"d":"2026-10-19","c":0.9452},{"d":"2026-10-20","c":0.9462},{"d":"2026-10-21","c":0.946},{"d":"2026-10-22","c":0.9492},{"d":"2026-10-23","c":0.9487},{"d":"2026-10-26","c":0.9483},{"d":"2026-10-27","c":0.9515},{"d":"2026-10-28","c":0.9476},{"d":"2026-10-29","c":0.9474},{"d":"2026-10-30","c":0.9446},{"d":"2026-11-02","c":0.9463},{"d":"2026-11-03","c":0.9477},{"d":"2026-11-04","c":0.9462},{"d":"2026-11-05","c":0.9501},{"d":"2026-11-06","c":0.9524},{"d":"2026-11-09","c":0.9526},{"d":"2026-11-10","c":0.9569},{"d":"2026-11-11","c":0.9524}]},{"symbole":"EURJPY=X","nom":"EUR/JPY","devise":"JPY","groupe":"Devises","sous_groupe":"Euro","cours":178.64,"variation_pct":-0.64,"cloture_precedente":179.79,"historique":[{"d":"2026-10-09","c":181.24},{"d":"2026-10-12","c":181.89},{"d":"2026-10-13","c":180.99},{"d":"2026-10-14","c":178.55},{"d":"2026-10-15","c":179.69},{"d":"2026-10-16","c":179.53},{"d":"2026-10-19","c":180.6},{"d":"2026-10-20","c":180.01},{"d":"2026-10-21","c":180.12},{"d":"2026-10-22","c":181.41},{"d":"2026-10-23","c":179.79},{"d":"2026-10-26","c":180.98},{"d":"2026-10-27","c":180.95},{"d":"2026-10-28","c":181.17},{"d":"2026-10-29","c":182.25},{"d":"2026-10-30","c":183.11},{"d":"2026-11-02","c":182.26},{"d":"2026-11-03","c":181.82},{"d":"2026-11-04","c":182.58},{"d":"2026-11-05","c":181.32},{"d":"2026-11-06","c":181.22},{"d":"2026-11-09","c":180.54},{"d":"2026-11-10","c":179.79},{"d":"2026-11-11","c":178.64}]},{"symbole":"GBPUSD=X","nom":"GBP/USD","devise":"USD","groupe":"Devises","sous_groupe":"Dollar","cours":1.3331,"variation_pct":0.05,"cloture_precedente":1.3324,"historique":[{"d":"2026-10-09","c":1.306},{"d":"2026-10-12","c":1.3113},{"d":"2026-10-13","c":1.3154},{"d":"2026-10-14","c":1.3178},{"d":"2026-10-15","c":1.3188},{"d":"2026-10-16","c":1.3127},{"d":"2026-10-19","c":1.3144},{"d":"2026-10-20","c":1.3116},{"d":"2026-10-21","c":1.3256},{"d":"2026-10-22","c":1.3236},{"d":"2026-10-23","c":1.3269},{"d":"2026-10-26","c":1.331},{"d":"2026-10-27","c":1.3342},{"d":"2026-10-28","c":1.3321},{"d":"2026-10-29","c":1.3247},{"d":"2026-10-30","c":1.322},{"d":"2026-11-02","c":1.328},{"d":"2026-11-03","c":1.331},{"d":"2026-11-04","c":1.3368},{"d":"2026-11-05","c":1.3324},{"d":"2026-11-06","c":1.3406},{"d":"2026-11-09","c":1.3345},{"d":"2026-11-10","c":1.3324},{"d":"2026-11-11","c":1.3331}]},{"symbole":"USDJPY=X","nom":"USD/JPY","devise":"JPY","groupe":"Devises","sous_groupe":"Dollar","cours":161.81,"variation_pct":0.0,"cloture_precedente":161.81,"historique":[{"d":"2026-10-09","c":158.88},{"d":"2026-10-12","c":158.23},{"d":"2026-10-13","c":160.22},{"d":"2026-10-14","c":159.88},{"d":"2026-10-15","c":161.1},{"d":"2026-10-16","c":161.38},{"d":"2026-10-19","c":161.44},{"d":"2026-10-20","c":160.92},{"d":"2026-10-21","c":161.11},{"d":"2026-10-22","c":161.71},{"d":"2026-10-23","c":161.84},{"d":"2026-10-26","c":161.53},{"d":"2026-10-27","c":160.63},{"d":"2026-10-28","c":160.05},{"d":"2026-10-29","c":161.3},{"d":"2026-10-30","c":161.49},{"d":"2026-11-02","c":161.29},{"d":"2026-11-03","c":160.52},{"d":"2026-11-04","c":159.5},{"d":"2026-11-05","c":160.19},{"d":"2026-11-06","c":159.63},{"d":"2026-11-09","c":160.32},{"d":"2026-11-10","c":161.81},{"d":"2026-11-11","c":161.81}]},{"symbole":"USDCHF=X","nom":"USD/CHF","devise":"CHF","groupe":"Devises","sous_groupe":"Dollar","cours":0.7889,"variation_pct":-0.22,"cloture_precedente":0.7906,"historique":[{"d":"2026-10-09","c":0.8052},{"d":"2026-10-12","c":0.8037},{"d":"2026-10-13","c":0.8034},{"d":"2026-10-14","c":0.8027},{"d":"2026-10-15","c":0.801},{"d":"2026-10-16","c":0.8029},{"d":"2026-10-19","c":0.7997},{"d":"2026-10-20","c":0.7942},{"d":"2026-10-21","c":0.7932},{"d":"2026-10-22","c":0.797},{"d":"2026-10-23","c":0.7972},{"d":"2026-10-26","c":0.7981},{"d":"2026-10-27","c":0.7973},{"d":"2026-10-28","c":0.7969},{"d":"2026-10-29","c":0.8},{"d":"2026-10-30","c":0.7996},{"d":"2026-11-02","c":0.7987},{"d":"2026-11-03","c":0.7947},{"d":"2026-11-04","c":0.7943},{"d":"2026-11-05","c":0.7913},{"d":"2026-11-06","c":0.794},{"d":"2026-11-09","c":0.7946},{"d":"2026-11-10","c":0.7906},{"d":"2026-11-11","c":0.7889}]},{"symbole":"AUDUSD=X","nom":"AUD/USD","devise":"USD","groupe":"Devises","sous_groupe":"Dollar","cours":0.666,"variation_pct":0.03,"cloture_precedente":0.6658,"historique":[{"d":"2026-10-09","c":0.6492},{"d":"2026-10-12","c":0.6529},{"d":"2026-10-13","c":0.6571},{"d":"2026-10-14","c":0.66},{"d":"2026-10-15","c":0.6591},{"d":"2026-10-16","c":0.6571},{"d":"2026-10-19","c":0.6646},{"d":"2026-10-20","c":0.6668},{"d":"2026-10-21","c":0.6641},{"d":"2026-10-22","c":0.6648},{"d":"2026-10-23","c":0.6653},{"d":"2026-10-26","c":0.6633},{"d":"2026-10-27","c":0.6687},{"d":"2026-10-28","c":0.6677},{"d":"2026-10-29","c":0.6682},{"d":"2026-10-30","c":0.6684},{"d":"2026-11-02","c":0.6672},{"d":"2026-11-03","c":0.6683},{"d":"2026-11-04","c":0.6625},{"d":"2026-11-05","c":0.6645},{"d":"2026-11-06","c":0.6607},{"d":"2026-11-09","c":0.6623},{"d":"2026-11-10","c":0.6658},{"d":"2026-11-11","c":0.666}]},{"symbole":"USDCAD=X","nom":"USD/CAD","devise":"CAD","groupe":"Devises","sous_groupe":"Dollar","cours":1.477,"variation_pct":0.12,"cloture_precedente":1.4752,"historique":[{"d":"2026-10-09","c":1.4469},{"d":"2026-10-12","c":1.4446},{"d":"2026-10-13","c":1.4473},{"d":"2026-10-14","c":1.4542},{"d":"2026-10-15","c":1.4533},{"d":"2026-10-16","c":1.4553},{"d":"2026-10-19","c":1.4627},{"d":"2026-10-20","c":1.4701},{"d":"2026-10-21","c":1.4722},{"d":"2026-10-22","c":1.4752},{"d":"2026-10-23","c":1.4745},{"d":"2026-10-26","c":1.4687},{"d":"2026-10-27","c":1.4749},{"d":"2026-10-28","c":1.4779},{"d":"2026-10-29","c":1.4736},{"d":"2026-10-30","c":1.4743},{"d":"2026-11-02","c":1.4728},{"d":"2026-11-03","c":1.4709},{"d":"2026-11-04","c":1.4718},{"d":"2026-11-05","c":1.4779},{"d":"2026-11-06","c":1.472},{"d":"2026-11-09","c":1.4722},{"d":"2026-11-10","c":1.4752},{"d":"2026-11-11","c":1.477}]},{"symbole":"DX-Y.NYB","nom":"Indice dollar (DXY)","devise":"pts","groupe":"Devises","sous_groupe":"Dollar","cours":102.85,"variation_pct":0.33,"cloture_precedente":102.51,"historique":[{"d":"2026-10-09","c":101.47},{"d":"2026-10-12","c":101.39},{"d":"2026-10-13","c":101.6},{"d":"2026-10-14","c":102.04},{"d":"2026-10-15","c":101.96},{"d":"2026-10-16","c":102.21},{"d":"2026-10-19","c":102.17},{"d":"2026-10-20","c":102.45},{"d":"2026-10-21","c":103.04},{"d":"2026-10-22","c":102.99},{"d":"2026-10-23","c":103.34},{"d":"2026-10-26","c":103.37},{"d":"2026-10-27","c":103.71},{"d":"2026-10-28","c":103.87},{"d":"2026-10-29","c":103.58},{"d":"2026-10-30","c":103.87},{"d":"2026-11-02","c":103.44},{"d":"2026-11-03","c":103.06},{"d":"2026-11-04","c":102.99},{"d":"2026-11-05","c":103.04},{"d":"2026-11-06","c":102.59},{"d":"2026-11-09","c":102.26},{"d":"2026-11-10","c":102.51},{"d":"2026-11-11","c":102.85}]},{"symbole":"USDCNY=X","nom":"USD/CNY","devise":"CNY","groupe":"Devises","sous_groupe":"Émergents","cours":7.353,"variation_pct":0.1,"cloture_precedente":7.3453,"historique":[{"d":"2026-10-09","c":7.2581},{"d":"2026-10-12","c":7.2643},{"d":"2026-10-13","c":7.2617},{"d":"2026-10-14","c":7.2702},{"d":"2026-10-15","c":7.2629},{"d":"2026-10-16","c":7.2611},{"d":"2026-10-19","c":7.2684},{"d":"2026-10-20","c":7.264},{"d":"2026-10-21","c":7.2609},{"d":"2026-10-22","c":7.2663},{"d":"2026-10-23","c":7.2825},{"d":"2026-10-26","c":7.2876},{"d":"2026-10-27","c":7.2987},{"d":"2026-10-28","c":7.3042},{"d":"2026-10-29","c":7.3177},{"d":"2026-10-30","c":7.3225},{"d":"2026-11-02","c":7.3227},{"d":"2026-11-03","c":7.33},{"d":"2026-11-04","c":7.3303},{"d":"2026-11-05","c":7.3395},{"d":"2026-11-06","c":7.3509},{"d":"2026-11-09","c":7.3416},{"d":"2026-11-10","c":7.3453},{"d":"2026-11-11","c":7.353}]},{"symbole":"USDBRL=X","nom":"USD/BRL","devise":"BRL","groupe":"Devises","sous_groupe":"Émergents","cours":5.2475,"variation_pct":0.51,"cloture_precedente":5.2208,"historique":[{"d":"2026-10-09","c":5.1481},{"d":"2026-10-12","c":5.1408},{"d":"2026-10-13","c":5.1414},{"d":"2026-10-14","c":5.1556},{"d":"2026-10-15","c":5.1837},{"d":"2026-10-16","c":5.2215},{"d":"2026-10-19","c":5.2404},{"d":"2026-10-20","c":5.2654},{"d":"2026-10-21","c":5.2543},{"d":"2026-10-22","c":5.268},{"d":"2026-10-23","c":5.2344},{"d":"2026-10-26","c":5.1538},{"d":"2026-10-27","c":5.129},{"d":"2026-10-28","c":5.1482},{"d":"2026-10-29","c":5.1755},{"d":"2026-10-30","c":5.1984},{"d":"2026-11-02","c":5.2566},{"d":"2026-11-03","c":5.2122},{"d":"2026-11-04","c":5.2414},{"d":"2026-11-05","c":5.1903},{"d":"2026-11-06","c":5.2296},{"d":"2026-11-09","c":5.2349},{"d":"2026-11-10","c":5.2208},{"d":"2026-11-11","c":5.2475}]},{"symbole":"USDMXN=X","nom":"USD/MXN","devise":"MXN","groupe":"Devises","sous_groupe":"Émergents","cours":18.5773,"variation_pct":0.66,"cloture_precedente":18.4563,"historique":[{"d":"2026-10-09","c":18.5814},{"d":"2026-10-12","c":18.6752},{"d":"2026-10-13","c":18.55},{"d":"2026-10-14","c":18.5257},{"d":"2026-10-15","c":18.4155},{"d":"2026-10-16","c":18.3515},{"d":"2026-10-19","c":18.3718},{"d":"2026-10-20","c":18.3504},{"d":"2026-10-21","c":18.387},{"d":"2026-10-22","c":18.3754},{"d":"2026-10-23","c":18.4388},{"d":"2026-10-26","c":18.2949},{"d":"2026-10-27","c":18.3281},{"d":"2026-10-28","c":18.1946},{"d":"2026-10-29","c":18.236},{"d":"2026-10-30","c":18.3519},{"d":"2026-11-02","c":18.4038},{"d":"2026-11-03","c":18.308},{"d":"2026-11-04","c":18.3871},{"d":"2026-11-05","c":18.4663},{"d":"2026-11-06","c":18.4362},{"d":"2026-11-09","c":18.4274},{"d":"2026-11-10","c":18.4563},{"d":"2026-11-11","c":18.5773}]},{"symbole":"USDINR=X","nom":"USD/INR","devise":"INR","groupe":"Devises","sous_groupe":"Émergents","cours":86.94,"variation_pct":0.03,"cloture_precedente":86.91,"historique":[{"d":"2026-10-09","c":87.15},{"d":"2026-10-12","c":87.28},{"d":"2026-10-13","c":87.53},{"d":"2026-10-14","c":87.48},{"d":"2026-10-15","c":87.77},{"d":"2026-10-16","c":87.6},{"d":"2026-10-19","c":87.46},{"d":"2026-10-20","c":87.66},{"d":"2026-10-21","c":87.93},{"d":"2026-10-22","c":87.83},{"d":"2026-10-23","c":87.92},{"d":"2026-10-26","c":88.01},{"d":"2026-10-27","c":87.92},{"d":"2026-10-28","c":87.84},{"d":"2026-10-29","c":87.8},{"d":"2026-10-30","c":87.78},{"d":"2026-11-02","c":87.87},{"d":"2026-11-03","c":87.95},{"d":"2026-11-04","c":87.62},{"d":"2026-11-05","c":87.43},{"d":"2026-11-06","c":87.43},{"d":"2026-11-09","c":87.13},{"d":"2026-11-10","c":86.91},{"d":"2026-11-11","c":86.94}]},{"symbole":"^VIX","nom":"VIX (volatilité actions US)","devise":"pts","groupe":"Volatilité et crypto","sous_groupe":"Volatilité","cours":8.8694,"variation_pct":9.33,"cloture_precedente":8.1127,"historique":[{"d":"2026-10-09","c":10.1595},{"d":"2026-10-12","c":10.4644},{"d":"2026-10-13","c":10.6623},{"d":"2026-10-14","c":10.9574},{"d":"2026-10-15","c":10.1291},{"d":"2026-10-16","c":9.8466},{"d":"2026-10-19","c":10.0578},{"d":"2026-10-20","c":9.7974},{"d":"2026-10-21","c":9.6759},{"d":"2026-10-22","c":9.2406},{"d":"2026-10-23","c":9.4884},{"d":"2026-10-26","c":8.902},{"d":"2026-10-27","c":8.6809},{"d":"2026-10-28","c":8.7887},{"d":"2026-10-29","c":9.3853},{"d":"2026-10-30","c":9.3654},{"d":"2026-11-02","c":8.8829},{"d":"2026-11-03","c":8.8596},{"d":"2026-11-04","c":8.5201},{"d":"2026-11-05","c":8.5714},{"d":"2026-11-06","c":8.1525},{"d":"2026-11-09","c":8.2611},{"d":"2026-11-10","c":8.1127},{"d":"2026-11-11","c":8.8694}]},{"symbole":"^MOVE","nom":"MOVE (volatilité taux US)","devise":"pts","groupe":"Volatilité et crypto","sous_groupe":"Volatilité","cours":56.31,"variation_pct":0.77,"cloture_precedente":55.88,"historique":[{"d":"2026-10-09","c":53.6},{"d":"2026-10-12","c":55.06},{"d":"2026-10-13","c":54.64},{"d":"2026-10-14","c":56.78},{"d":"2026-10-15","c":54.63},{"d":"2026-10-16","c":57.4},{"d":"2026-10-19","c":54.27},{"d":"2026-10-20","c":51.64},{"d":"2026-10-21","c":52.22},{"d":"2026-10-22","c":49.12},{"d":"2026-10-23","c":47.12},{"d":"2026-10-26","c":46.69},{"d":"2026-10-27","c":47.1},{"d":"2026-10-28","c":47.89},{"d":"2026-10-29","c":49.01},{"d":"2026-10-30","c":48.77},{"d":"2026-11-02","c":46.18},{"d":"2026-11-03","c":49.63},{"d":"2026-11-04","c":51.59},{"d":"2026-11-05","c":51.66},{"d":"2026-11-06","c":55.63},{"d":"2026-11-09","c":54.67},{"d":"2026-11-10","c":55.88},{"d":"2026-11-11","c":56.31}]},{"symbole":"BTC-USD","nom":"Bitcoin","devise":"USD","groupe":"Volatilité et crypto","sous_groupe":"Crypto","cours":109955.7,"variation_pct":-0.79,"cloture_precedente":110834.64,"historique":[{"d":"2026-10-09","c":102100.65},{"d":"2026-10-12","c":103378.07},{"d":"2026-10-13","c":100271.74},{"d":"2026-10-14","c":101395.26},{"d":"2026-10-15","c":100045.01},{"d":"2026-10-16","c":100622.52},{"d":"2026-10-19","c":101560.28},{"d":"2026-10-20","c":101824.76},{"d":"2026-10-21","c":97658.74},{"d":"2026-10-22","c":95059.62},{"d":"2026-10-23","c":97560.85},{"d":"2026-10-26","c":97780.64},{"d":"2026-10-27","c":94790.47},{"d":"2026-10-28","c":94858.38},{"d":"2026-10-29","c":96059.26},{"d":"2026-10-30","c":99209.77},{"d":"2026-11-02","c":99467.44},{"d":"2026-11-03","c":100872.02},{"d":"2026-11-04","c":102741.05},{"d":"2026-11-05","c":103514.66},{"d":"2026-11-06","c":103730.41},{"d":"2026-11-09","c":106699.15},{"d":"2026-11-10","c":110834.64},{"d":"2026-11-11","c":109955.7}]},{"symbole":"ETH-USD","nom":"Ethereum","devise":"USD","groupe":"Volatilité et crypto","sous_groupe":"Crypto","cours":3301.04,"variation_pct":-0.59,"cloture_precedente":3320.63,"historique":[{"d":"2026-10-09","c":3205.16},{"d":"2026-10-12","c":3235.42},{"d":"2026-10-13","c":3350.54},{"d":"2026-10-14","c":3326.52},{"d":"2026-10-15","c":3485.6},{"d":"2026-10-16","c":3435.37},{"d":"2026-10-19","c":3497.77},{"d":"2026-10-20","c":3276.97},{"d":"2026-10-21","c":3160.61},{"d":"2026-10-22","c":3181.64},{"d":"2026-10-23","c":3208.46},{"d":"2026-10-26","c":3263.3},{"d":"2026-10-27","c":3195.29},{"d":"2026-10-28","c":3140.01},{"d":"2026-10-29","c":3101.14},{"d":"2026-10-30","c":3187.5},{"d":"2026-11-02","c":3330.25},{"d":"2026-11-03","c":3134.52},{"d":"2026-11-04","c":3054.91},{"d":"2026-11-05","c":3153.18},{"d":"2026-11-06","c":3173.21},{"d":"2026-11-09","c":3344.29},{"d":"2026-11-10","c":3320.63},{"d":"2026-11-11","c":3301.04}]},{"symbole":"CW8.PA","nom":"Amundi MSCI World (CW8)","devise":"EUR","groupe":"ETF","sous_groupe":"Actions","cours":615.28,"variation_pct":1.05,"cloture_precedente":608.87,"historique":[{"d":"2026-10-09","c":602.34},{"d":"2026-10-12","c":603.51},{"d":"2026-10-13","c":608.21},{"d":"2026-10-14","c":605.17},{"d":"2026-10-15","c":602.04},{"d":"2026-10-16","c":595.16},{"d":"2026-10-19","c":598.32},{"d":"2026-10-20","c":606.12},{"d":"2026-10-21","c":606.57},{"d":"2026-10-22","c":599.71},{"d":"2026-10-23","c":590.52},{"d":"2026-10-26","c":588.68},{"d":"2026-10-27","c":597.2},{"d":"2026-10-28","c":595.96},{"d":"2026-10-29","c":599.19},{"d":"2026-10-30","c":596.03},{"d":"2026-11-02","c":603.79},{"d":"2026-11-03","c":608.46},{"d":"2026-11-04","c":607.17},{"d":"2026-11-05","c":598.27},{"d":"2026-11-06","c":601.71},{"d":"2026-11-09","c":610.78},{"d":"2026-11-10","c":608.87},{"d":"2026-11-11","c":615.28}]},{"symbole":"SPY","nom":"S&P 500 (SPY)","devise":"USD","groupe":"ETF","sous_groupe":"Actions","cours":627.16,"variation_pct":-0.61,"cloture_precedente":631.01,"historique":[{"d":"2026-10-09","c":663.82},{"d":"2026-10-12","c":658.26},{"d":"2026-10-13","c":659.46},{"d":"2026-10-14","c":655.43},{"d":"2026-10-15","c":665.41},{"d":"2026-10-16","c":662.24},{"d":"2026-10-19","c":656.35},{"d":"2026-10-20","c":650.1},{"d":"2026-10-21","c":654.46},{"d":"2026-10-22","c":648.87},{"d":"2026-10-23","c":643.38},{"d":"2026-10-26","c":646.53},{"d":"2026-10-27","c":649.61},{"d":"2026-10-28","c":651.77},{"d":"2026-10-29","c":644.88},{"d":"2026-10-30","c":642.18},{"d":"2026-11-02","c":648.1},{"d":"2026-11-03","c":647.27},{"d":"2026-11-04","c":652.16},{"d":"2026-11-05","c":645.7},{"d":"2026-11-06","c":638.7},{"d":"2026-11-09","c":629.71},{"d":"2026-11-10","c":631.01},{"d":"2026-11-11","c":627.16}]},{"symbole":"QQQ","nom":"Nasdaq 100 (QQQ)","devise":"USD","groupe":"ETF","sous_groupe":"Actions","cours":700.55,"variation_pct":0.45,"cloture_precedente":697.39,"historique":[{"d":"2026-10-09","c":670.6},{"d":"2026-10-12","c":661.75},{"d":"2026-10-13","c":649.78},{"d":"2026-10-14","c":651.88},{"d":"2026-10-15","c":650.9},{"d":"2026-10-16","c":658.54},{"d":"2026-10-19","c":662.26},{"d":"2026-10-20","c":659.52},{"d":"2026-10-21","c":652.24},{"d":"2026-10-22","c":653.87},{"d":"2026-10-23","c":658.55},{"d":"2026-10-26","c":673.57},{"d":"2026-10-27","c":677.34},{"d":"2026-10-28","c":690.0},{"d":"2026-10-29","c":686.19},{"d":"2026-10-30","c":691.23},{"d":"2026-11-02","c":687.99},{"d":"2026-11-03","c":690.58},{"d":"2026-11-04","c":685.35},{"d":"2026-11-05","c":689.2},{"d":"2026-11-06","c":684.71},{"d":"2026-11-09","c":701.44},{"d":"2026-11-10","c":697.39},{"d":"2026-11-11","c":700.55}]},{"symbole":"EFA","nom":"Actions développées hors US (EFA)","devise":"USD","groupe":"ETF","sous_groupe":"Actions","cours":86.89,"variation_pct":0.02,"cloture_precedente":86.87,"historique":[{"d":"2026-10-09","c":86.01},{"d":"2026-10-12","c":85.56},{"d":"2026-10-13","c":85.92},{"d":"2026-10-14","c":86.62},{"d":"2026-10-15","c":86.67},{"d":"2026-10-16","c":86.81},{"d":"2026-10-19","c":86.76},{"d":"2026-10-20","c":86.64},{"d":"2026-10-21","c":86.03},{"d":"2026-10-22","c":86.23},{"d":"2026-10-23","c":86.63},{"d":"2026-10-26","c":87.21},{"d":"2026-10-27","c":87.41},{"d":"2026-10-28","c":87.49},{"d":"2026-10-29","c":87.68},{"d":"2026-10-30","c":88.34},{"d":"2026-11-02","c":88.59},{"d":"2026-11-03","c":87.96},{"d":"2026-11-04","c":86.75},{"d":"2026-11-05","c":87.84},{"d":"2026-11-06","c":87.92},{"d":"2026-11-09","c":87.4},{"d":"2026-11-10","c":86.87},{"d":"2026-11-11","c":86.89}]},{"symbole":"EEM","nom":"Actions émergentes (EEM)","devise":"USD","groupe":"ETF","sous_groupe":"Actions","cours":58.9,"variation_pct":1.66,"cloture_precedente":57.94,"historique":[{"d":"2026-10-09","c":53.69},{"d":"2026-10-12","c":53.16},{"d":"2026-10-13","c":53.24},{"d":"2026-10-14","c":53.85},{"d":"2026-10-15","c":54.39},{"d":"2026-10-16","c":54.41},{"d":"2026-10-19","c":54.9},{"d":"2026-10-20","c":54.49},{"d":"2026-10-21","c":54.5},{"d":"2026-10-22","c":55.08},{"d":"2026-10-23","c":54.88},{"d":"2026-10-26","c":55.49},{"d":"2026-10-27","c":55.31},{"d":"2026-10-28","c":54.78},{"d":"2026-10-29","c":54.86},{"d":"2026-10-30","c":54.85},{"d":"2026-11-02","c":55.46},{"d":"2026-11-03","c":55.56},{"d":"2026-11-04","c":55.2},{"d":"2026-11-05","c":56.27},{"d":"2026-11-06","c":56.76},{"d":"2026-11-09","c":58.1},{"d":"2026-11-10","c":57.94},{"d":"2026-11-11","c":58.9}]},{"symbole":"VNQ","nom":"Immobilier coté US (VNQ)","devise":"USD","groupe":"ETF","sous_groupe":"Actifs réels","cours":79.12,"variation_pct":-1.26,"cloture_precedente":80.13,"historique":[{"d":"2026-10-09","c":86.52},{"d":"2026-10-12","c":86.34},{"d":"2026-10-13","c":85.24},{"d":"2026-10-14","c":86.34},{"d":"2026-10-15","c":87.83},{"d":"2026-10-16","c":87.46},{"d":"2026-10-19","c":86.63},{"d":"2026-10-20","c":87.19},{"d":"2026-10-21","c":85.87},{"d":"2026-10-22","c":85.48},{"d":"2026-10-23","c":84.77},{"d":"2026-10-26","c":83.8},{"d":"2026-10-27","c":82.28},{"d":"2026-10-28","c":81.77},{"d":"2026-10-29","c":80.38},{"d":"2026-10-30","c":79.84},{"d":"2026-11-02","c":77.9},{"d":"2026-11-03","c":78.67},{"d":"2026-11-04","c":79.4},{"d":"2026-11-05","c":79.11},{"d":"2026-11-06","c":78.88},{"d":"2026-11-09","c":79.5},{"d":"2026-11-10","c":80.13},{"d":"2026-11-11","c":79.12}]},{"symbole":"GLD","nom":"Or physique (GLD)","devise":"USD","groupe":"ETF","sous_groupe":"Actifs réels","cours":443.31,"variation_pct":-1.9,"cloture_precedente":451.89,"historique":[{"d":"2026-10-09","c":422.06},{"d":"2026-10-12","c":433.48},{"d":"2026-10-13","c":434.05},{"d":"2026-10-14","c":440.28},{"d":"2026-10-15","c":446.52},{"d":"2026-10-16","c":445.58},{"d":"2026-10-19","c":445.12},{"d":"2026-10-20","c":445.41},{"d":"2026-10-21","c":448.72},{"d":"2026-10-22","c":452.09},{"d":"2026-10-23","c":453.32},{"d":"2026-10-26","c":452.19},{"d":"2026-10-27","c":451.77},{"d":"2026-10-28","c":449.98},{"d":"2026-10-29","c":453.81},{"d":"2026-10-30","c":454.07},{"d":"2026-11-02","c":458.24},{"d":"2026-11-03","c":460.08},{"d":"2026-11-04","c":459.35},{"d":"2026-11-05","c":458.71},{"d":"2026-11-06","c":469.11},{"d":"2026-11-09","c":455.85},{"d":"2026-11-10","c":451.89},{"d":"2026-11-11","c":443.31}]}]},"morning-brief":{"version":1,"briefs":[{"id":"2026-11-12","date":"2026-11-12","titre":"Banques centrales : le marché guette l'inflation américaine","tags":["macro","taux","inflation"],"tickers":["^TNX","EURUSD=X","^GSPC"],"themes":["Politique monétaire"],"resume":"BRIEF D'EXEMPLE (contenu fictif).\nLes marchés attendent le chiffre d'inflation américain.\nLes taux longs restent le point d'attention de la semaine.\nL'euro évolue dans une fourchette étroite face au dollar.","fichier_pdf":"2026-11-12_brief-exemple.pdf","texte_indexe":""},{"id":"2026-11-10","date":"2026-11-10","titre":"Énergie et or : les matières premières reprennent la main","tags":["matières premières","or","pétrole"],"tickers":["GC=F","BZ=F","^FCHI"],"themes":["Matières premières"],"resume":"BRIEF D'EXEMPLE (contenu fictif).\nL'or reste soutenu par la demande de valeurs refuges.\nLe Brent réagit aux annonces de production.\nLes valeurs pétrolières pèsent sur l'indice parisien.","fichier_pdf":"2026-11-10_brief-exemple.pdf","texte_indexe":""}]},"heatmap":{"exemple":true,"derniere_maj":"2026-11-11T17:45:00+01:00","source":"exemple : poids approximatifs, variations fictives","indices":[{"id":"sp500","nom":"S&P 500","note":"Principales valeurs","valeurs":[{"symbole":"NVDA","nom":"Nvidia","secteur":"Technologie","poids":7.5,"variation_pct":-1.54},{"symbole":"AAPL","nom":"Apple","secteur":"Technologie","poids":6.8,"variation_pct":0.54},{"symbole":"MSFT","nom":"Microsoft","secteur":"Technologie","poids":6.3,"variation_pct":1.34},{"symbole":"AVGO","nom":"Broadcom","secteur":"Technologie","poids":2.6,"variation_pct":-0.62},{"symbole":"ORCL","nom":"Oracle","secteur":"Technologie","poids":0.8,"variation_pct":-1.68},{"symbole":"PLTR","nom":"Palantir","secteur":"Technologie","poids":0.6,"variation_pct":-0.04},{"symbole":"AMD","nom":"AMD","secteur":"Technologie","poids":0.6,"variation_pct":0.67},{"symbole":"CSCO","nom":"Cisco","secteur":"Technologie","poids":0.5,"variation_pct":1.48},{"symbole":"IBM","nom":"IBM","secteur":"Technologie","poids":0.5,"variation_pct":-1.53},{"symbole":"CRM","nom":"Salesforce","secteur":"Technologie","poids":0.5,"variation_pct":-1.63},{"symbole":"MU","nom":"Micron","secteur":"Technologie","poids":0.4,"variation_pct":0.97},{"symbole":"ADBE","nom":"Adobe","secteur":"Technologie","poids":0.4,"variation_pct":0.67},{"symbole":"QCOM","nom":"Qualcomm","secteur":"Technologie","poids":0.4,"variation_pct":2.04},{"symbole":"TXN","nom":"Texas Instruments","secteur":"Technologie","poids":0.4,"variation_pct":1.33},{"symbole":"NOW","nom":"ServiceNow","secteur":"Technologie","poids":0.4,"variation_pct":-0.08},{"symbole":"INTC","nom":"Intel","secteur":"Technologie","poids":0.3,"variation_pct":-0.31},{"symbole":"AMAT","nom":"Applied Materials","secteur":"Technologie","poids":0.3,"variation_pct":3.39},{"symbole":"GOOGL","nom":"Alphabet","secteur":"Communication","poids":4.2,"variation_pct":-0.33},{"symbole":"META","nom":"Meta","secteur":"Communication","poids":2.8,"variation_pct":-0.97},{"symbole":"NFLX","nom":"Netflix","secteur":"Communication","poids":0.9,"variation_pct":-1.43},{"symbole":"DIS","nom":"Disney","secteur":"Communication","poids":0.4,"variation_pct":0.17},{"symbole":"TMUS","nom":"T-Mobile","secteur":"Communication","poids":0.3,"variation_pct":0.24},{"symbole":"VZ","nom":"Verizon","secteur":"Communication","poids":0.3,"variation_pct":-0.4},{"symbole":"T","nom":"AT&T","secteur":"Communication","poids":0.3,"variation_pct":-0.03},{"symbole":"CMCSA","nom":"Comcast","secteur":"Communication","poids":0.2,"variation_pct":0.41},{"symbole":"AMZN","nom":"Amazon","secteur":"Consommation cyclique","poids":3.9,"variation_pct":0.95},{"symbole":"TSLA","nom":"Tesla","secteur":"Consommation cyclique","poids":2.1,"variation_pct":1.48},{"symbole":"HD","nom":"Home Depot","secteur":"Consommation cyclique","poids":0.7,"variation_pct":0.32},{"symbole":"MCD","nom":"McDonald's","secteur":"Consommation cyclique","poids":0.4,"variation_pct":-2.28},{"symbole":"BKNG","nom":"Booking","secteur":"Consommation cyclique","poids":0.3,"variation_pct":0.96},{"symbole":"LOW","nom":"Lowe's","secteur":"Consommation cyclique","poids":0.3,"variation_pct":-1.8},{"symbole":"NKE","nom":"Nike","secteur":"Consommation cyclique","poids":0.2,"variation_pct":-0.17},{"symbole":"SBUX","nom":"Starbucks","secteur":"Consommation cyclique","poids":0.2,"variation_pct":-1.87},{"symbole":"BRK-B","nom":"Berkshire Hathaway","secteur":"Finance","poids":1.7,"variation_pct":0.05},{"symbole":"JPM","nom":"JPMorgan","secteur":"Finance","poids":1.5,"variation_pct":-0.96},{"symbole":"V","nom":"Visa","secteur":"Finance","poids":1.1,"variation_pct":0.33},{"symbole":"MA","nom":"Mastercard","secteur":"Finance","poids":0.9,"variation_pct":4.34},{"symbole":"BAC","nom":"Bank of America","secteur":"Finance","poids":0.6,"variation_pct":-0.01},{"symbole":"WFC","nom":"Wells Fargo","secteur":"Finance","poids":0.5,"variation_pct":1.15},{"symbole":"GS","nom":"Goldman Sachs","secteur":"Finance","poids":0.4,"variation_pct":-1.67},{"symbole":"MS","nom":"Morgan Stanley","secteur":"Finance","poids":0.4,"variation_pct":-0.32},{"symbole":"AXP","nom":"American Express","secteur":"Finance","poids":0.4,"variation_pct":0.91},{"symbole":"C","nom":"Citigroup","secteur":"Finance","poids":0.3,"variation_pct":-0.07},{"symbole":"BLK","nom":"BlackRock","secteur":"Finance","poids":0.3,"variation_pct":0.53},{"symbole":"LLY","nom":"Eli Lilly","secteur":"Santé","poids":1.3,"variation_pct":0.18},{"symbole":"JNJ","nom":"Johnson & Johnson","secteur":"Santé","poids":0.8,"variation_pct":-1.26},{"symbole":"ABBV","nom":"AbbVie","secteur":"Santé","poids":0.7,"variation_pct":0.78},{"symbole":"UNH","nom":"UnitedHealth","secteur":"Santé","poids":0.6,"variation_pct":-1.01},{"symbole":"MRK","nom":"Merck","secteur":"Santé","poids":0.5,"variation_pct":2.48},{"symbole":"TMO","nom":"Thermo Fisher","secteur":"Santé","poids":0.4,"variation_pct":-0.61},{"symbole":"ABT","nom":"Abbott","secteur":"Santé","poids":0.4,"variation_pct":0.94},{"symbole":"PFE","nom":"Pfizer","secteur":"Santé","poids":0.3,"variation_pct":0.05},{"symbole":"AMGN","nom":"Amgen","secteur":"Santé","poids":0.3,"variation_pct":1.29},{"symbole":"ISRG","nom":"Intuitive Surgical","secteur":"Santé","poids":0.3,"variation_pct":-0.73},{"symbole":"GE","nom":"GE Aerospace","secteur":"Industrie","poids":0.5,"variation_pct":1.35},{"symbole":"CAT","nom":"Caterpillar","secteur":"Industrie","poids":0.4,"variation_pct":-0.11},{"symbole":"RTX","nom":"RTX","secteur":"Industrie","poids":0.4,"variation_pct":1.69},{"symbole":"BA","nom":"Boeing","secteur":"Industrie","poids":0.3,"variation_pct":0.86},{"symbole":"HON","nom":"Honeywell","secteur":"Industrie","poids":0.3,"variation_pct":0.23},{"symbole":"UNP","nom":"Union Pacific","secteur":"Industrie","poids":0.3,"variation_pct":-0.96},{"symbole":"DE","nom":"Deere","secteur":"Industrie","poids":0.2,"variation_pct":1.05},{"symbole":"LMT","nom":"Lockheed Martin","secteur":"Industrie","poids":0.2,"variation_pct":0.66},{"symbole":"WMT","nom":"Walmart","secteur":"Consommation de base","poids":0.9,"variation_pct":2.18},{"symbole":"COST","nom":"Costco","secteur":"Consommation de base","poids":0.8,"variation_pct":-0.44},{"symbole":"PG","nom":"Procter & Gamble","secteur":"Consommation de base","poids":0.7,"variation_pct":0.77},{"symbole":"KO","nom":"Coca-Cola","secteur":"Consommation de base","poids":0.5,"variation_pct":0.71},{"symbole":"PEP","nom":"PepsiCo","secteur":"Consommation de base","poids":0.4,"variation_pct":0.42},{"symbole":"PM","nom":"Philip Morris","secteur":"Consommation de base","poids":0.4,"variation_pct":0.32},{"symbole":"XOM","nom":"ExxonMobil","secteur":"Énergie","poids":0.9,"variation_pct":0.29},{"symbole":"CVX","nom":"Chevron","secteur":"Énergie","poids":0.5,"variation_pct":-0.73},{"symbole":"COP","nom":"ConocoPhillips","secteur":"Énergie","poids":0.2,"variation_pct":-1.27},{"symbole":"NEE","nom":"NextEra","secteur":"Services collectifs","poids":0.3,"variation_pct":-0.47},{"symbole":"SO","nom":"Southern","secteur":"Services collectifs","poids":0.2,"variation_pct":0.82},{"symbole":"DUK","nom":"Duke Energy","secteur":"Services collectifs","poids":0.2,"variation_pct":2.01},{"symbole":"PLD","nom":"Prologis","secteur":"Immobilier","poids":0.2,"variation_pct":1.32},{"symbole":"AMT","nom":"American Tower","secteur":"Immobilier","poids":0.2,"variation_pct":1.42},{"symbole":"EQIX","nom":"Equinix","secteur":"Immobilier","poids":0.2,"variation_pct":1.06},{"symbole":"LIN","nom":"Linde","secteur":"Matériaux","poids":0.4,"variation_pct":0.96},{"symbole":"SHW","nom":"Sherwin-Williams","secteur":"Matériaux","poids":0.2,"variation_pct":0.29}]},{"id":"ndx","nom":"Nasdaq 100","note":"Principales valeurs","valeurs":[{"symbole":"NVDA","nom":"Nvidia","secteur":"Technologie","poids":9.0,"variation_pct":1.05},{"symbole":"AAPL","nom":"Apple","secteur":"Technologie","poids":8.5,"variation_pct":2.36},{"symbole":"MSFT","nom":"Microsoft","secteur":"Technologie","poids":8.0,"variation_pct":-0.38},{"symbole":"AVGO","nom":"Broadcom","secteur":"Technologie","poids":5.0,"variation_pct":-0.85},{"symbole":"PLTR","nom":"Palantir","secteur":"Technologie","poids":1.8,"variation_pct":2.6},{"symbole":"AMD","nom":"AMD","secteur":"Technologie","poids":1.6,"variation_pct":0.37},{"symbole":"CSCO","nom":"Cisco","secteur":"Technologie","poids":1.5,"variation_pct":1.31},{"symbole":"INTU","nom":"Intuit","secteur":"Technologie","poids":1.1,"variation_pct":1.19},{"symbole":"QCOM","nom":"Qualcomm","secteur":"Technologie","poids":1.0,"variation_pct":-1.43},{"symbole":"TXN","nom":"Texas Instruments","secteur":"Technologie","poids":1.0,"variation_pct":3.21},{"symbole":"ADBE","nom":"Adobe","secteur":"Technologie","poids":0.9,"variation_pct":2.36},{"symbole":"AMAT","nom":"Applied Materials","secteur":"Technologie","poids":0.9,"variation_pct":0.28},{"symbole":"MU","nom":"Micron","secteur":"Technologie","poids":0.9,"variation_pct":1.03},{"symbole":"LRCX","nom":"Lam Research","secteur":"Technologie","poids":0.8,"variation_pct":0.21},{"symbole":"PANW","nom":"Palo Alto Networks","secteur":"Technologie","poids":0.8,"variation_pct":-1.1},{"symbole":"KLAC","nom":"KLA","secteur":"Technologie","poids":0.7,"variation_pct":-0.1},{"symbole":"INTC","nom":"Intel","secteur":"Technologie","poids":0.7,"variation_pct":0.54},{"symbole":"ADP","nom":"ADP","secteur":"Technologie","poids":0.7,"variation_pct":1.5},{"symbole":"ASML","nom":"ASML","secteur":"Technologie","poids":0.6,"variation_pct":0.97},{"symbole":"CRWD","nom":"CrowdStrike","secteur":"Technologie","poids":0.6,"variation_pct":0.13},{"symbole":"GOOGL","nom":"Alphabet","secteur":"Communication","poids":5.5,"variation_pct":1.81},{"symbole":"META","nom":"Meta","secteur":"Communication","poids":3.7,"variation_pct":-0.94},{"symbole":"NFLX","nom":"Netflix","secteur":"Communication","poids":2.5,"variation_pct":1.08},{"symbole":"TMUS","nom":"T-Mobile","secteur":"Communication","poids":1.5,"variation_pct":1.5},{"symbole":"CMCSA","nom":"Comcast","secteur":"Communication","poids":0.7,"variation_pct":-0.33},{"symbole":"AMZN","nom":"Amazon","secteur":"Consommation","poids":5.5,"variation_pct":-2.28},{"symbole":"TSLA","nom":"Tesla","secteur":"Consommation","poids":3.0,"variation_pct":-1.13},{"symbole":"COST","nom":"Costco","secteur":"Consommation","poids":2.4,"variation_pct":0.36},{"symbole":"PEP","nom":"PepsiCo","secteur":"Consommation","poids":1.1,"variation_pct":0.74},{"symbole":"BKNG","nom":"Booking","secteur":"Consommation","poids":1.0,"variation_pct":2.06},{"symbole":"MELI","nom":"MercadoLibre","secteur":"Consommation","poids":0.7,"variation_pct":-1.26},{"symbole":"SBUX","nom":"Starbucks","secteur":"Consommation","poids":0.6,"variation_pct":0.05},{"symbole":"ISRG","nom":"Intuitive Surgical","secteur":"Santé","poids":1.0,"variation_pct":0.89},{"symbole":"AMGN","nom":"Amgen","secteur":"Santé","poids":0.9,"variation_pct":-0.16},{"symbole":"GILD","nom":"Gilead","secteur":"Santé","poids":0.8,"variation_pct":-3.03},{"symbole":"VRTX","nom":"Vertex","secteur":"Santé","poids":0.7,"variation_pct":1.1},{"symbole":"LIN","nom":"Linde","secteur":"Industrie et matériaux","poids":1.2,"variation_pct":3.06},{"symbole":"HON","nom":"Honeywell","secteur":"Industrie et matériaux","poids":0.8,"variation_pct":1.36}]},{"id":"cac40","nom":"CAC 40","note":"","valeurs":[{"symbole":"MC.PA","nom":"LVMH","secteur":"Luxe et consommation","poids":8.0,"variation_pct":-1.14},{"symbole":"OR.PA","nom":"L'Oréal","secteur":"Luxe et consommation","poids":5.0,"variation_pct":-0.49},{"symbole":"RMS.PA","nom":"Hermès","secteur":"Luxe et consommation","poids":4.5,"variation_pct":0.34},{"symbole":"EL.PA","nom":"EssilorLuxottica","secteur":"Luxe et consommation","poids":5.0,"variation_pct":3.29},{"symbole":"KER.PA","nom":"Kering","secteur":"Luxe et consommation","poids":1.5,"variation_pct":0.85},{"symbole":"BN.PA","nom":"Danone","secteur":"Luxe et consommation","poids":2.5,"variation_pct":0.2},{"symbole":"RI.PA","nom":"Pernod Ricard","secteur":"Luxe et consommation","poids":1.0,"variation_pct":2.07},{"symbole":"CA.PA","nom":"Carrefour","secteur":"Luxe et consommation","poids":0.5,"variation_pct":-0.06},{"symbole":"AC.PA","nom":"Accor","secteur":"Luxe et consommation","poids":0.6,"variation_pct":2.47},{"symbole":"SU.PA","nom":"Schneider Electric","secteur":"Industrie","poids":7.0,"variation_pct":-0.84},{"symbole":"AIR.PA","nom":"Airbus","secteur":"Industrie","poids":6.5,"variation_pct":-0.57},{"symbole":"SAF.PA","nom":"Safran","secteur":"Industrie","poids":5.5,"variation_pct":0.99},{"symbole":"DG.PA","nom":"Vinci","secteur":"Industrie","poids":3.5,"variation_pct":1.9},{"symbole":"SGO.PA","nom":"Saint-Gobain","secteur":"Industrie","poids":2.5,"variation_pct":0.9},{"symbole":"LR.PA","nom":"Legrand","secteur":"Industrie","poids":1.5,"variation_pct":0.44},{"symbole":"HO.PA","nom":"Thales","secteur":"Industrie","poids":1.5,"variation_pct":-2.32},{"symbole":"EN.PA","nom":"Bouygues","secteur":"Industrie","poids":0.6,"variation_pct":-0.88},{"symbole":"BVI.PA","nom":"Bureau Veritas","secteur":"Industrie","poids":0.7,"variation_pct":-0.74},{"symbole":"TTE.PA","nom":"TotalEnergies","secteur":"Énergie et services collectifs","poids":6.0,"variation_pct":-0.64},{"symbole":"ENGI.PA","nom":"Engie","secteur":"Énergie et services collectifs","poids":2.0,"variation_pct":0.81},{"symbole":"VIE.PA","nom":"Veolia","secteur":"Énergie et services collectifs","poids":1.2,"variation_pct":-0.39},{"symbole":"SAN.PA","nom":"Sanofi","secteur":"Santé","poids":5.5,"variation_pct":1.07},{"symbole":"ERF.PA","nom":"Eurofins","secteur":"Santé","poids":0.5,"variation_pct":0.16},{"symbole":"BNP.PA","nom":"BNP Paribas","secteur":"Finance","poids":4.0,"variation_pct":-0.38},{"symbole":"CS.PA","nom":"AXA","secteur":"Finance","poids":4.0,"variation_pct":0.2},{"symbole":"GLE.PA","nom":"Société Générale","secteur":"Finance","poids":2.0,"variation_pct":0.61},{"symbole":"ACA.PA","nom":"Crédit Agricole","secteur":"Finance","poids":1.2,"variation_pct":1.17},{"symbole":"ENX.PA","nom":"Euronext","secteur":"Finance","poids":0.7,"variation_pct":-0.57},{"symbole":"EDEN.PA","nom":"Edenred","secteur":"Finance","poids":0.3,"variation_pct":-0.25},{"symbole":"AI.PA","nom":"Air Liquide","secteur":"Matériaux","poids":5.5,"variation_pct":-1.72},{"symbole":"MT.AS","nom":"ArcelorMittal","secteur":"Matériaux","poids":1.0,"variation_pct":2.13},{"symbole":"DSY.PA","nom":"Dassault Systèmes","secteur":"Technologie et médias","poids":1.5,"variation_pct":1.94},{"symbole":"CAP.PA","nom":"Capgemini","secteur":"Technologie et médias","poids":1.2,"variation_pct":-0.18},{"symbole":"STMPA.PA","nom":"STMicroelectronics","secteur":"Technologie et médias","poids":1.0,"variation_pct":-0.57},{"symbole":"PUB.PA","nom":"Publicis","secteur":"Technologie et médias","poids":1.3,"variation_pct":-1.56},{"symbole":"ORA.PA","nom":"Orange","secteur":"Technologie et médias","poids":1.2,"variation_pct":0.27},{"symbole":"ML.PA","nom":"Michelin","secteur":"Automobile","poids":1.2,"variation_pct":0.32},{"symbole":"STLAP.PA","nom":"Stellantis","secteur":"Automobile","poids":1.0,"variation_pct":2.89},{"symbole":"RNO.PA","nom":"Renault","secteur":"Automobile","poids":0.5,"variation_pct":0.37},{"symbole":"URW.PA","nom":"Unibail-Rodamco-Westfield","secteur":"Immobilier","poids":0.7,"variation_pct":-0.96}]}]}}/*FIN*/;

/* ============================================================
   1. Outils
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const tab = v => Array.isArray(v) ? v : [];
const uid = p => p + Math.random().toString(36).slice(2, 8);
const AUJ = () => new Date().toISOString().slice(0, 10);
const fDate = d => { if (!d) return "non renseignée"; const x = new Date(d.length === 10 ? d + "T12:00:00" : d); return isNaN(x) ? d : x.toLocaleDateString(LOC(), { day: "numeric", month: "short", year: "numeric" }); };
const fHeure = d => { const x = new Date(d); return isNaN(x) ? "inconnue" : x.toLocaleString(LOC(), { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }); };
const joursDepuis = d => { // une date seule se compte en jours du calendrier, quelle que soit l'heure
  if (!d) return Infinity; if (d.length !== 10) return Math.floor((Date.now() - new Date(d)) / 864e5);
  const n = new Date(); n.setHours(12, 0, 0, 0); return Math.round((n - new Date(d + "T12:00:00")) / 864e5);
};
const fNb = v => v == null || isNaN(v) ? "n.d." : Number(v).toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: Math.abs(v) < 10 ? 4 : 2 });
const fPb = v => v == null || isNaN(v) ? '<span class="doux">n.d.</span>' : `<span class="${v >= 0 ? "hausse" : "baisse"}">${v >= 0 ? "▲ +" : "▼ −"}${Math.abs(v).toFixed(1).replace(".", DEC())} pb</span>`;
const fPct = v => v == null || isNaN(v) ? '<span class="doux">n.d.</span>' : `<span class="${v >= 0 ? "hausse" : "baisse"}">${v >= 0 ? "▲ +" : "▼ −"}${Math.abs(v).toFixed(2).replace(".", DEC())} %</span>`;
const hache = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h); };
const lire = (o, chemin) => chemin.split(".").reduce((a, k) => a?.[k], o);
const ecrire = (o, chemin, v) => { const ks = chemin.split("."); const d = ks.pop(); let a = o; for (const k of ks) a = a[k] ??= {}; a[d] = v; };
const LS = {
  lire(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  ecrire(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  oter(k) { try { localStorage.removeItem(k); } catch {} }
};
let tToast;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("vu"); clearTimeout(tToast); tToast = setTimeout(() => t.classList.remove("vu"), 2600); }
async function copier(txt, msg = "Copié dans le presse-papiers") {
  try { await navigator.clipboard.writeText(txt); toast(msg); }
  catch { const a = document.createElement("textarea"); a.value = txt; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); toast(msg); }
}
function telecharger(nom, texte) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texte], { type: "application/json" }));
  a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ============================================================
   2. Réglages (sauvegardés dans le navigateur)
   ============================================================ */
const VUES = [
  { id: "accueil", nom: "Accueil" }, { id: "univers", nom: "Univers" }, { id: "agent", nom: "Agent" }, { id: "marche", nom: "Marché" },
  { id: "bibliotheque", nom: "Bibliothèque" }, { id: "cours", nom: "Cours" }, { id: "sites", nom: "Mes sites" }, { id: "documents", nom: "Documents" }, { id: "calendrier", nom: "Calendrier" }, { id: "reseau", nom: "Réseau" },
  { id: "bot", nom: "Offres" }, { id: "patrimoine", nom: "Patrimoine" }, { id: "reglages", nom: "Réglages" }
];
const REGLAGES_DEFAUT = {
  theme: "clair", verrouMin: 15, mode3d: "auto", scene3d: "reseau", langue: "fr", liensApp: true, ordre: VUES.map(v => v.id), masquees: [], onglets: ["accueil", "marche", "patrimoine"], patMasque: false,
  couleurs: { "projet Claude": "#27457A", outil: "#A87B1E", site: "#28734F", bot: "#B2452F" },
  marche: { version: 2, colonnes: ["cours", "jour", "periode", "graph", "devise"], per: "1J", masques: [], onglet: "apercu", page: "", auto: true, carte: { indice: "", taille: "poids", secteurs: true, echelle: 3 } }
};
let R = Object.assign({}, REGLAGES_DEFAUT, LS.lire("hub.reglages", {}));
R.couleurs = Object.assign({}, REGLAGES_DEFAUT.couleurs, R.couleurs);
R.marche = Object.assign({}, REGLAGES_DEFAUT.marche, R.marche);
R.marche.carte = Object.assign({}, REGLAGES_DEFAUT.marche.carte, R.marche.carte);
if (LS.lire("hub.reglages", {}).marche?.version !== 2) Object.assign(R.marche, { version: 2, onglet: "apercu", per: "1J", colonnes: [...new Set([...R.marche.colonnes, "haut", "bas"])] }); // nouvelle vue Marché : on ouvre sur la vue d'ensemble
if (R.barre !== 2) { if (String(R.onglets) === "accueil,marche,calendrier,cours") R.onglets = [...REGLAGES_DEFAUT.onglets]; R.barre = 2; } // barre du téléphone à trois onglets autour du bouton « + » : l'ancien choix par défaut est remplacé, un choix personnel est gardé
if (!R.ordre.includes("accueil")) R.ordre.unshift("accueil"); // l'accueil arrive en tête du menu
VUES.forEach(v => { if (R.ordre.includes(v.id)) return; const i = R.ordre.indexOf("reseau"); if (i < 0) R.ordre.push(v.id); else R.ordre.splice(i, 0, v.id); }); // une vue ajoutée par une mise à jour prend place avant le carnet réseau
const sauverReglages = () => LS.ecrire("hub.reglages", R);
function appliquerTheme() {
  const t = R.theme === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "nuit" : "clair") : R.theme;
  document.documentElement.dataset.theme = t; couleurBarre();
}
/* Barre d'état du téléphone : bleue au-dessus de l'aplat bleu, sinon de la couleur du fond */
function couleurBarre() {
  const s = getComputedStyle(document.documentElement), verrou = $("#verrou").classList.contains("vu"), bleu = verrou || (NEUF.ui ? NEUF.bleu : $(".vue.active>.hero"));
  document.documentElement.classList.toggle("haut-bleu", !!bleu); // iOS récent ignore theme-color et prend le fond de la page
  $("meta[name=theme-color]").content = s.getPropertyValue(bleu ? "--champ" : "--fond").trim();
}
const TRAD_EN = {"Accueil":"Home","Univers":"Universe","Marché":"Markets","Bibliothèque":"Library","Cours":"Courses","Calendrier":"Calendar","Réseau":"Network","Offres":"Jobs","Patrimoine":"Wealth","Réglages":"Settings","Plus":"More","Navigation principale":"Main navigation","Toutes les vues":"All views","Ta journée en un coup d'œil":"Your day at a glance","Tes projets en réseau":"Your projects as a network","Questions sur tes projets":"Questions about your projects","Cours, cartes et pages":"Prices, maps and pages","Morning briefs et recherche":"Morning briefs and search","Tous tes fichiers":"All your files","Agenda et rappels":"Agenda and reminders","Contacts et networking":"Contacts and networking","Offres d'emploi du bot de veille":"Job offers from the watch bot","Comptes et portefeuille":"Accounts and portfolio","Jetons, apparence, vues":"Tokens, appearance, views","Dépôt privé à jour":"Private repository up to date","Mode démonstration":"Demo mode","Non synchronisé":"Not synced","réessayer":"retry","Enregistrement…":"Saving…","Marché : aucune donnée":"Markets: no data","Ajouter":"Add","Annuler":"Cancel","Fermer":"Close","Ouvrir":"Open","Ouvrir ›":"Open ›","Modifier":"Edit","✎ Modifier":"✎ Edit","Supprimer":"Delete","Enregistrer":"Save","Copier":"Copy","Copie":"Copy","Envoyer":"Send","Exporter":"Export","Importer":"Import","Télécharger":"Download","Déplacer":"Move","Renommer":"Rename","Actualiser":"Refresh","Recharger":"Reload","Compris":"Got it","Connecter":"Connect","Réinitialiser":"Reset","Personnaliser":"Customise","Verrouiller":"Lock","Déverrouiller":"Unlock","Ensuite":"Next","Chargement…":"Loading…","Ouverture…":"Opening…","Vérification…":"Checking…","Déplacement…":"Moving…","Lecture des fichiers…":"Reading files…","Tout effacer":"Clear all","Effacer le dernier chiffre":"Delete last digit","Nouveau":"New","Nouvelle":"New","Retour":"Back","‹ Tous les cours":"‹ All courses","Nom":"Name","Titre":"Title","Statut":"Status","Couleur":"Colour","Ordre":"Order","Thème":"Theme","Ville":"City","Poste":"Role","Canal":"Channel","Société":"Company","Entreprise":"Company","Résumé":"Summary","Objectif":"Goal","Origine":"Origin","Rappel":"Reminder","Répétition":"Repeat","Catégorie":"Category","Catégories":"Categories","Dossier":"Folder","Données":"Data","Application":"App","Apparence":"Appearance","Affichage":"View","Tous":"All","Toutes":"All","Autre":"Other","Autres":"Others","aucun":"none","aucune":"none","(aucune)":"(none)","Jour":"Day","Semaine":"Week","Mois":"Month","Au":"To","Du":"From","Demain":"Tomorrow","demain":"tomorrow","Aujourd'hui":"Today","aujourd'hui":"today","Hier":"Yesterday","Cette semaine":"This week","Plus tôt":"Earlier","À venir":"Upcoming","à venir":"upcoming","En cours":"Ongoing","Terminés":"Completed","récent":"recent","Mis à jour récemment":"Recently updated","Dernière mise à jour":"Last update","Dernière mise à jour :":"Last update:","non renseigné":"not set","non renseignée":"not set","date non renseignée":"date not set","statut non renseigné":"status not set","n.d.":"n/a","lun":"Mon","mar":"Tue","mer":"Wed","jeu":"Thu","ven":"Fri","sam":"Sat","dim":"Sun","Janv.":"YTD","Depuis janv.":"Year to date","Tout est à jour.":"Everything is up to date.","Mode démonstration : données d'exemple.":"Demo mode: sample data.","Données non synchronisées":"Data not synced","Mode démonstration.":"Demo mode.","Données d'exemple : rien n'est enregistré tant que ton dépôt privé n'est pas connecté.":"Sample data: nothing is saved until your private repository is connected.","Connecter mon dépôt":"Connect my repository","Ouvrir les réglages":"Open settings","Réseau ›":"Network ›","Calendrier ›":"Calendar ›","Bibliothèque ›":"Library ›","Plus rien de prévu aujourd'hui.":"Nothing else planned today.","Ajouter un événement":"Add an event","Relances":"Follow-ups","Networking du jour":"Today's networking","Échéances":"Deadlines","Dernier brief":"Latest brief","Lire le brief":"Read the brief","Tous les briefs":"All briefs","Accès rapides":"Quick access","Tes projets":"Your projects","Voir le réseau en 3D":"See the 3D network","Ajouter une fiche":"Add a card","Aucune échéance dans les trois semaines.":"No deadlines in the next three weeks.","Pas encore de brief.":"No brief yet.","Ajouter le PDF du jour":"Add today's PDF","Pas de données de marché.":"No market data.","Pas encore de cours":"No prices yet","actualiser":"refresh","Tout est fait":"All done","actions faites":"actions done","Tes projets, reliés entre eux":"Your projects, linked together","Agent global":"Global agent","Comptes, budget et portefeuille, chiffrés avec ton code.":"Accounts, budget and portfolio, encrypted with your code.","Dépensé ce mois":"Spent this month","Revenus":"Income","exemple":"sample","Toutes les offres":"All jobs","Offres ›":"Jobs ›","nouvelle depuis ta dernière visite":"new since your last visit","nouvelles depuis ta dernière visite":"new since your last visit","Tout ton hub,":"Your whole hub,","un seul réseau.":"one single network.","une seule place.":"one single place.","Nuit":"Night","Recentrer":"Recentre","Vue liste":"List view","Vue 3D":"3D view","Projet à nommer":"Project to name","Fermer la fiche":"Close card","Fiche détaillée":"Detailed card","Glisse pour tourner · molette ou pincement pour zoomer · clique un neurone. Plus il est gros, plus la fiche est récente.":"Drag to rotate · scroll or pinch to zoom · click a neuron. The bigger it is, the more recent the card.","Prochain rendez-vous":"Next appointment","Relances à faire":"Follow-ups to do","Prochain examen":"Next exam","en bibliothèque":"in the library","Modifier la fiche":"Edit card","Nouvelle fiche":"New card","Documents du projet":"Project documents","Points ouverts":"Open points","Décisions prises":"Decisions made","Prochaines actions":"Next actions","Fichiers clés":"Key files","Relié à":"Linked to","Ouvrir le projet Claude":"Open the Claude project","Tenir la fiche à jour":"Keep the card up to date","Coller une mise à jour":"Paste an update","Copier le bloc de mise à jour":"Copy the update block","Colle le bloc à la fin d'une session Claude : il renvoie la fiche mise à jour, que tu recolles ici.":"Paste the block at the end of a Claude session: it returns the updated card, which you paste back here.","Réponse de Claude (le JSON, avec ou sans bloc de code)":"Claude's answer (the JSON, with or without a code block)","Fiche mise à jour":"Card updated","JSON illisible : vérifie que tu as bien collé toute la réponse.":"Unreadable JSON: check that you pasted the whole answer.","Résumé du contexte":"Context summary","Résumé (3 à 5 lignes)":"Summary (3 to 5 lines)","Une ligne par élément":"One line per item","Séparés par des virgules":"Comma-separated","URL du projet Claude":"Claude project URL","URL du site":"Website URL","URL du dépôt GitHub":"GitHub repository URL","URL du salon Discord (bot)":"Discord channel URL (bot)","Logo (chemin de l'image, ex. assets/logos/mon-logo.png)":"Logo (image path, e.g. assets/logos/my-logo.png)","Pictogramme":"Pictogram","Pictogramme de l'enseigne (si pas de logo)":"Sign pictogram (if no logo)","Liens avec d'autres projets (identifiants)":"Links to other projects (IDs)","Tags (mots-clés utilisés par l'agent)":"Tags (keywords used by the agent)","Contexte":"Context","actif":"active","projet Claude":"Claude project","outil":"tool","site":"website","Supprimer définitivement cet élément ?":"Permanently delete this item?","Nom manquant ou déjà utilisé":"Name missing or already used","Agent global · version 1, par mots-clés":"Global agent · version 1, keyword-based","Question pour l'agent":"Question for the agent","Ta question ou un mot-clé":"Your question or a keyword","Où en est mon networking ?":"Where is my networking at?","Quelles sont mes prochaines actions ?":"What are my next actions?","Qui dois-je relancer ?":"Who should I follow up?","Où en est-on ?":"Where are we at?","Recherche et score sur les fiches de contexte, sans IA. La version avec l'API Claude arrive en phase 2.":"Search and scoring over the context cards, no AI. The version with the Claude API comes in phase 2.","Les marchés":"Markets","Marché · cours différés":"Markets · delayed prices","Vue d'ensemble":"Overview","Mes pages":"My pages","Cartes":"Maps","Tableau":"Table","Mes favoris":"My favourites","Plus fortes variations":"Biggest moves","Plus fortes hausses et baisses":"Biggest gainers and losers","Courbes des taux":"Yield curves","Période des variations":"Period of changes","Période du graphique":"Chart period","Période par défaut":"Default period","Colonnes":"Columns","Filtrer le tableau":"Filter the table","Indice":"Index","Par poids":"By weight","Cases égales":"Equal tiles","Par secteur":"By sector","Sans secteur":"No sectors","Tendance":"Trend","En hausse":"Rising","En baisse":"Falling","Compose tes propres pages":"Build your own pages","Partir de la vue d'ensemble":"Start from the overview","Page vide":"Blank page","une nouvelle page":"a new page","Créer une page modifiable à partir de cette vue":"Create an editable page from this view","Graphique":"Chart","Valeur":"Value","Valeurs":"Assets","Var. période":"Change (period)","Var. 1 jour":"1-day change","Plus haut 1 an":"1-year high","Plus bas 1 an":"1-year low","Devise":"Currency","Devises":"Currencies","Taux":"Rates","Ligne":"Line","Poids":"Weight","Carte":"Map","Carte de marché":"Market map","Cartes de marché":"Market maps","Bandeau de cours":"Price ticker","Liste de valeurs":"Asset list","Classement en barres":"Bar ranking","Tableau des performances":"Performance table","Ma vue d'ensemble":"My overview","+ Nouvelle page":"+ New page","Nouveau panneau":"New panel","Ajouter un panneau":"Add a panel","+ Ajouter un panneau":"+ Add a panel","Modifier le panneau":"Edit panel","Retirer ce panneau":"Remove this panel","Supprimer la page":"Delete page","Nom de la page :":"Page name:","Nouveau nom :":"New name:","Largeur":"Width","Toute la largeur":"Full width","Un tiers":"One third","Deux tiers":"Two thirds","Pleine":"Full","Je choisis":"I choose","Ma liste":"My list","Toute une catégorie":"A whole category","les deux":"both","Pas de données.":"No data.","Pas assez de données":"Not enough data","Courbe indisponible":"Curve unavailable","Aucune carte de marché":"No market map","Aucune carte disponible.":"No map available.","Aucune donnée de marché":"No market data","Aucune valeur ne correspond":"No asset matches","Données d'exemple.":"Sample data.","Données d'exemple fictives.":"Fictional sample data.","Ajouter aux favoris":"Add to favourites","Retirer des favoris":"Remove from favourites","Voir sa catégorie dans le tableau":"See its category in the table","Chercher une valeur":"Search an asset","Chercher une valeur et ouvrir sa fiche":"Search an asset and open its card","Masquer des valeurs":"Hide assets","Tous les marchés, par classe d'actifs":"All markets, by asset class","Grands indices sur un an, base 100":"Major indices over one year, base 100","États-Unis et zone euro":"United States and euro area","États-Unis et zone euro, aujourd'hui et il y a un mois":"United States and euro area, today and one month ago","Pente US 2-10 ans":"US 2-10y slope","Pente zone euro 2-10 ans":"Euro area 2-10y slope","Écart 10 ans US − zone euro":"10y spread US − euro area","Taux zone euro":"Euro area rates","Taux souverains US":"US sovereign rates","Obligations d'État":"Government bonds","Indices actions":"Equity indices","Secteurs":"Sectors","Styles et facteurs":"Styles and factors","Taux et obligations":"Rates and bonds","Matières premières":"Commodities","Volatilité et crypto":"Volatility and crypto","ETF":"ETFs","Actions":"Equities","Agrégats":"Aggregates","Actifs réels":"Real assets","Amériques (hors US)":"Americas (ex-US)","Asie-Pacifique":"Asia-Pacific","Crédit":"Credit","Métaux industriels":"Industrial metals","Métaux précieux":"Precious metals","Transition énergétique":"Energy transition","Volatilité":"Volatility","Émergents":"Emerging markets","Énergie":"Energy","États-Unis":"United States","Zone euro":"Euro area","Secteurs européens":"European sectors","Secteurs américains":"US sectors","Actions dans le monde":"Global equities","Obligations et crédit (ETF)":"Bonds and credit (ETFs)","Styles et facteurs (États-Unis)":"Styles and factors (United States)","Indices actions · Europe":"Equity indices · Europe","1 jour":"1 day","1 semaine":"1 week","1 mois":"1 month","3 mois":"3 months","6 mois":"6 months","1 an":"1 year","Depuis janvier":"Since January","Actualiser maintenant":"Refresh now","Mise à jour…":"Updating…","Cours mis à jour":"Prices updated","(plus de 3 heures)":"(over 3 hours)","Aucune mise à jour enregistrée.":"No update recorded.","Les chiffres clés en tuiles, avec leur courbe":"Key figures as tiles, with their chart","Les valeurs d'un indice en cases colorées":"An index's constituents as coloured tiles","De la plus forte hausse à la plus forte baisse":"From biggest rise to biggest fall","Cours, variation et tendance, valeur par valeur":"Price, change and trend, asset by asset","Variations sur 1 jour, 1 semaine, 1 mois, 3 mois, depuis janvier et 1 an":"Changes over 1 day, 1 week, 1 month, 3 months, year to date and 1 year","Le panneau suivra tes favoris (étoile ☆ sur chaque valeur).":"The panel will follow your favourites (star ☆ on each asset).","Ajoute un premier panneau.":"Add a first panel.","Aucune valeur : modifie ce panneau pour en choisir.":"No assets: edit this panel to choose some.","Change de catégorie, de filtre, ou réaffiche des valeurs masquées.":"Change category or filter, or show hidden assets again.","L'historique de cette valeur est trop court.":"This asset's history is too short.","Elle apparaîtra au prochain passage du robot.":"It will appear at the robot's next run.","Touche une ligne pour ouvrir la fiche de la valeur, l'étoile pour la suivre dans tes favoris.":"Tap a row to open the asset's card, the star to follow it in your favourites.","Touche l'étoile ☆ d'une valeur (dans une liste, le tableau ou sa fiche) pour la retrouver ici.":"Tap an asset's star ☆ (in a list, the table or its card) to find it here.","Comme un écran de terminal : tu choisis les panneaux (listes, graphiques, cartes, classements, courbes des taux) et les valeurs. Tes pages sont enregistrées dans ton dépôt privé et te suivent sur tous tes appareils.":"Like a terminal screen: you choose the panels (lists, charts, maps, rankings, yield curves) and the assets. Your pages are saved in your private repository and follow you on all your devices.","Sources : Trésor américain et BCE (courbe des emprunts d'État notés AAA), publiés une fois par jour ouvré.":"Sources: US Treasury and ECB (AAA-rated government bond curve), published once per business day.","Poids indicatifs et variations fictives : la carte sera alimentée au premier passage du robot de mise à jour.":"Indicative weights and fictional changes: the map will be filled at the update robot's first run.","Ce ne sont pas des cours réels : ils seront remplacés au premier passage du robot.":"These are not real prices: they will be replaced at the robot's first run.","Le fichier data/market.json est vide ou absent. Il sera rempli au prochain passage du robot.":"The file data/market.json is empty or missing. It will be filled at the robot's next run.","Aucune donnée de marché n'est disponible pour l'instant. Elle sera remplie par le robot de mise à jour.":"No market data is available yet. The update robot will fill it.","variation sur 1 jour. Touche une case pour le détail.":"1-day change. Tap a tile for details.","Mise à jour en cours : environ deux minutes.":"Update in progress: about two minutes.","Le robot n'a pas encore fini : les cours apparaîtront à la prochaine ouverture.":"The robot hasn't finished yet: prices will appear next time you open the app.","Relance du robot impossible":"Could not restart the robot","Actualiser les cours depuis l'application":"Refresh prices from the app","Robot du marché":"Market robot","Comment créer ce jeton":"How to create this token","Créer le jeton :":"Create the token:","Nom : « Hub robot ». Expiration : la plus longue proposée.":"Name: \"Hub robot\". Expiration: the longest offered.","Repository access : « Only select repositories », puis choisis":"Repository access: \"Only select repositories\", then choose","et rien d'autre.":"and nothing else.","Permissions, Repository permissions :":"Permissions, Repository permissions:","sur « Read and write ». Rien d'autre.":"to \"Read and write\". Nothing else.","« Generate token », copie-le, puis colle-le dans Réglages, carte « Robot du marché ».":"\"Generate token\", copy it, then paste it in Settings, \"Market robot\" card.","Ce jeton ne peut que relancer le robot : il ne lit ni ne modifie tes données ni le code de l'application.":"This token can only restart the robot: it neither reads nor changes your data or the app's code.","GitHub lance mal les passages programmés du robot (souvent en retard, parfois jamais). L'application peut le relancer elle-même, à l'ouverture et avec le bouton « Actualiser », si tu lui donnes un jeton qui a ce droit. Une seule fois par appareil, comme le jeton du dépôt privé.":"GitHub runs the robot's scheduled jobs poorly (often late, sometimes never). The app can restart it itself, on opening and with the \"Refresh\" button, if you give it a token with that right. Once per device, like the private repository token.","GitHub lance mal les passages programmés du robot. Avec un jeton dédié, l'application le relance elle-même : bouton « Actualiser » du Marché, et tout seul à l'ouverture quand les cours ont plus d'une heure (en semaine, de 8 h à 23 h).":"GitHub runs the robot's scheduled jobs poorly. With a dedicated token, the app restarts it itself: \"Refresh\" button in Markets, and automatically on opening when prices are over an hour old (weekdays, 8 am to 11 pm).","Actualiser automatiquement à l'ouverture":"Refresh automatically on opening","Jeton du robot enregistré":"Robot token saved","Jeton enregistré sur cet appareil.":"Token saved on this device.","Retirer le jeton":"Remove the token","Retirer le jeton du robot de cet appareil ?":"Remove the robot token from this device?","Ton code de protection (le même que pour le dépôt privé)":"Your protection code (the same as for the private repository)","Il faut le jeton du robot (Réglages)":"The robot token is needed (Settings)","Ouvre":"Open","Fiche":"Card","Bibliothèque · morning brief":"Library · morning brief","Les briefs":"The briefs","Rechercher dans les briefs":"Search the briefs","nvidia, BCE, pétrole, inflation…":"nvidia, ECB, oil, inflation…","Cherche un mot, une société ou un thème : la recherche lit le texte complet de chaque brief et te montre les passages qui en parlent.":"Search a word, a company or a theme: the search reads the full text of every brief and shows you the passages that mention it.","Ajouter un brief à la main":"Add a brief manually","Déposer plusieurs PDF":"Drop several PDFs","Plus récents d'abord":"Newest first","Plus de mentions d'abord":"Most mentions first","Aucun brief ne correspond":"No brief matches","Aucun brief ne contient ces mots. Essaie un autre mot ou retire un filtre.":"No brief contains these words. Try another word or remove a filter.","La bibliothèque est vide":"The library is empty","Pas encore de brief pour aujourd'hui.":"No brief for today yet.","celle d'aujourd'hui n'est pas encore arrivée.":"today's has not arrived yet.","Clique sur « Ajouter le PDF du jour » et choisis ton fichier : il est rangé dans ton dépôt privé et apparaît ici.":"Click \"Add today's PDF\" and choose your file: it is stored in your private repository and appears here.","Ouvrir le PDF":"Open the PDF","Pas de PDF associé":"No PDF attached","Nouveau brief":"New brief","Modifier le brief":"Edit brief","Brief enregistré":"Brief saved","Brief du jour ajouté":"Today's brief added","PDF du jour remplacé":"Today's PDF replaced","Envoi du PDF…":"Uploading the PDF…","Choisis un fichier PDF.":"Choose a PDF file.","Connecte ton dépôt privé pour envoyer le PDF":"Connect your private repository to upload the PDF","Lire leur texte":"Read their text","Lecture du texte des briefs…":"Reading the briefs' text…","Lecture du texte des briefs pour la recherche…":"Reading the briefs' text for search…","Lecture du texte pour la recherche…":"Reading text for search…","Lecteur de PDF introuvable":"PDF reader not found","Thèmes":"Themes","Mots reconnus":"Recognised words","Texte complet (facultatif, pour la recherche)":"Full text (optional, for search)","Les PDF glissés ici deviennent des briefs, datés d'après leur nom.":"PDFs dropped here become briefs, dated from their name.","Élargis la recherche ou retire un filtre.":"Broaden the search or remove a filter.","Fichier PDF":"PDF file","Les cours":"Courses","Chaque cours a ses documents rangés en dossiers, ses infos d'examen et ses notes.":"Each course has its documents in folders, its exam details and its notes.","Chercher un cours ou une note":"Search a course or a note","Recherche dans les cours":"Search in courses","+ Ajouter un cours":"+ Add a course","Fichiers à trier":"Files to sort","Infos et notes":"Info and notes","Partie du cours":"Course section","Tous les documents":"All documents","Chercher un fichier":"Search a file","Chercher un fichier dans ce cours":"Search a file in this course","Déposer ici":"Upload here","Nouveau dossier":"New folder","Dossier parent":"Parent folder","Dossier vide":"Empty folder","Pas encore de document":"No documents yet","Dépose un fichier pour créer ce dossier.":"Upload a file to create this folder.","Dépose un fichier pour créer ce dossier":"Upload a file to create this folder","Dépose des fichiers, ou glisse un dossier entier dans la fenêtre.":"Upload files, or drag a whole folder into the window.","Aucun fichier ne correspond.":"No file matches.","Chargement des documents…":"Loading documents…","Connecte ton dépôt privé pour voir les documents.":"Connect your private repository to see the documents.","Professeur":"Lecturer","Évaluation":"Assessment","Examen":"Exam","(passé)":"(past)","Notes et fiches":"Notes and sheets","Ajouter une note":"Add a note","Aucune note pour ce cours.":"No notes for this course.","Liens et références":"Links and references","Ajouter un lien":"Add a link","Copier le texte":"Copy text","Les fichiers déposés sont dans l'onglet Documents. Ici, les liens externes (Drive, sites).":"Uploaded files are in the Documents tab. Here, external links (Drive, websites).","Aucun cours enregistré":"No course saved","Ajoute ton premier cours pour commencer la base.":"Add your first course to start the base.","Aucun cours ne correspond":"No course matches","Modifie la recherche.":"Change the search.","Modifier le cours":"Edit course","Nouveau cours":"New course","Nom du cours":"Course name","Nombre de sessions":"Number of sessions","Date de l'examen":"Exam date","Format de l'examen":"Exam format","Nouvelle note":"New note","Modifier la note":"Edit note","Contenu (texte, recherchable)":"Content (text, searchable)","Nouveau document":"New document","Modifier le document":"Edit document","Chemin ou lien du fichier (laisser vide si non déposé)":"File path or link (leave empty if not uploaded)","en cours":"ongoing","terminé":"completed","créé par Claude":"created by Claude","mes notes":"my notes","origine inconnue":"unknown origin","lecture":"reading","notes de cours":"lecture notes","exercices":"exercises","examen blanc":"mock exam","projet":"project","autre":"other","Ouvrir dans Cours":"Open in Courses","Ouvrir les cours":"Open courses","Voir les cours":"See courses","Aucun examen à venir":"No upcoming exam","Documents · dépôt privé":"Documents · private repository","Les documents":"Documents","Filtrer par nom":"Filter by name","Ajouter des fichiers":"Add files","Ajouter un dossier entier":"Add a whole folder","Ce dossier est vide":"This folder is empty","Ajoute des fichiers : le dossier est créé au premier envoi.":"Add files: the folder is created on the first upload.","Dépôt privé non connecté":"Private repository not connected","Connecte-le dans les réglages pour déposer et ouvrir tes documents.":"Connect it in settings to upload and open your documents.","Lecture impossible":"Could not read","dossier":"folder","Vers le dossier":"To folder","Dans un nouveau sous-dossier (facultatif)":"In a new subfolder (optional)","par exemple : Lectures":"e.g. Lectures","Vers un autre dossier ou un autre cours":"To another folder or course","Déplacer le dossier":"Move the folder","Avec tout son contenu, vers un autre cours ou dossier":"With all its contents, to another course or folder","Fichier déplacé":"File moved","Fichier renommé":"File renamed","Fichier supprimé":"File deleted","Nouveau nom du dossier :":"New folder name:","Nom du nouveau dossier :":"New folder name:","Fichiers déposés":"Files uploaded","Dossier courant":"Current folder","Documents du tracker":"Tracker documents","à trier":"to sort","Le dépôt a changé pendant l'opération : réessaie":"The repository changed during the operation: try again","Aucun fichier à envoyer":"No file to upload","Aucun fichier à envoyer (50 Mo au plus par fichier)":"No file to upload (50 MB max per file)","Aucun fichier envoyé":"No file uploaded","Connecte ton dépôt privé pour ouvrir ce fichier":"Connect your private repository to open this file","Connecte ton dépôt privé pour déposer des fichiers":"Connect your private repository to upload files","Dépose tes fichiers ou tes dossiers ici":"Drop your files or folders here","Ils sont rangés automatiquement, et tu vérifies avant l'envoi.":"They are sorted automatically, and you check before uploading.","Une place est proposée pour chaque fichier, d'après son nom et son dossier. Corrige ce qui ne va pas, puis envoie : rien ne part avant.":"A place is suggested for each file, based on its name and folder. Fix what's wrong, then upload: nothing is sent before.","Tout mettre dans":"Put everything in","(choisir)":"(choose)","Brief (Bibliothèque)":"Brief (Library)","Envoi interrompu":"Upload interrupted","Rien n'a été rangé. Tu peux relancer.":"Nothing was stored. You can try again.","Astuce : glisse des fichiers ou des dossiers entiers n'importe où dans la fenêtre.":"Tip: drag files or whole folders anywhere in the window.","Astuce : glisse des fichiers ou des dossiers entiers n'importe où dans la fenêtre. Les PDF glissés ici deviennent des briefs, datés d'après leur nom.":"Tip: drag files or whole folders anywhere in the window. PDFs dropped here become briefs, dated from their name.","Astuce : glisse des fichiers ou des dossiers entiers n'importe où dans la fenêtre. À la racine, chaque fichier est rangé d'après son nom : briefs, cours, projets, sinon « à trier ».":"Tip: drag files or whole folders anywhere in the window. At the root, each file is sorted by its name: briefs, courses, projects, otherwise \"to sort\".","dans les dossiers de projets (bouton « Documents du projet » de chaque fiche)":"in project folders (\"Project documents\" button on each card)","non envoyé":"not uploaded","Plus de 50 Mo : trop lourd pour le dépôt":"Over 50 MB: too large for the repository","Voir la Bibliothèque":"See the Library","Voir les documents":"See the documents","Dézoomer":"Zoom out","Zoomer":"Zoom in","Ajuster à la largeur":"Fit to width","Aperçu impossible":"Preview not available","Télécharger le fichier":"Download the file","Impossible d'ouvrir :":"Could not open: ","Calendrier · organisation":"Calendar · planning","Le calendrier":"Calendar","Tout envoyer vers mon agenda":"Send everything to my calendar","Importer un emploi du temps SKEMA":"Import a SKEMA timetable","Ajoute et modifie tes événements ici : ils sont enregistrés dans ton dépôt privé. Les examens de tes cours et les relances de ton carnet réseau apparaissent automatiquement.":"Add and edit your events here: they are saved in your private repository. Your course exams and your network follow-ups appear automatically.","Mois précédent":"Previous month","Mois suivant":"Next month","Jour choisi":"Selected day","Rien de prévu ce jour-là.":"Nothing planned that day.","Ajouter ce jour-là":"Add on that day","Ajouter à mon agenda":"Add to my calendar","Toute la journée":"All day","Nouvel événement":"New event","Modifier l'événement":"Edit event","Événement ajouté":"Event added","Événement modifié":"Event updated","Heure de début (vide : toute la journée)":"Start time (empty: all day)","Heure de fin":"End time","Lieu ou lien":"Place or link","Catégorie (donne la couleur)":"Category (sets the colour)","Pictogramme (auto : celui de la catégorie)":"Pictogram (auto: the category's)","Répéter jusqu'au (facultatif)":"Repeat until (optional)","Rappel pour ces événements":"Reminder for these events","Aucun":"None","Aucune":"None","À l'heure":"At the time","10 minutes avant":"10 minutes before","30 minutes avant":"30 minutes before","1 heure avant":"1 hour before","2 heures avant":"2 hours before","La veille":"The day before","la veille":"the day before","2 jours avant":"2 days before","1 semaine avant":"1 week before","Chaque semaine":"Every week","Chaque mois":"Every month","Chaque année":"Every year","Afficher ou masquer cette catégorie":"Show or hide this category","Ajouter, renommer ou recolorer les catégories":"Add, rename or recolour categories","Ajouter une catégorie":"Add a category","Nouvelle catégorie":"New category","Modifier la catégorie":"Edit category","Toutes les catégories":"All categories","Chaque catégorie donne sa couleur et son pictogramme aux événements. Touche « Modifier » pour la renommer, changer sa couleur ou la supprimer.":"Each category gives its colour and pictogram to events. Tap \"Edit\" to rename it, change its colour or delete it.","Rappels : l'application ne peut pas sonner quand elle est fermée. « Ajouter à mon agenda » envoie l'événement et son rappel dans l'agenda de ton téléphone ou de ton ordinateur, qui se charge de la notification. Après une modification, renvoie l'événement : l'agenda met à jour celui qu'il connaît déjà.":"Reminders: the app can't ring when it's closed. \"Add to my calendar\" sends the event and its reminder to your phone's or computer's calendar, which handles the notification. After a change, send the event again: the calendar updates the one it already knows.","Sur la page « My Calendar » de SKEMA (onglet My next classes), sélectionne tout, copie, et colle ici":"On SKEMA's \"My Calendar\" page (My next classes tab), select all, copy, and paste here","Cours et événements ponctuels":"Classes and one-off events","À importer":"To import","Rien à importer":"Nothing to import","Aucune ligne de cours reconnue dans ce texte":"No class line recognised in this text","Aucun événement à envoyer":"No event to send","Fichier d'agenda créé : ouvre-le pour l'ajouter":"Calendar file created: open it to add it","Aucun événement dans les deux prochains mois.":"No events in the next two months.","Prochains événements":"Upcoming events","Ouvrir dans Réseau":"Open in Network","Entretien":"Interview","Échéance":"Deadline","Événement":"Event","Perso":"Personal","Pause":"Break","Salle":"Gym","Examen :":"Exam: ","Relance :":"Follow-up: ","Réseau :":"Network: ","Journée":"Day","marche":"markets","bibliotheque":"library","cours":"courses","reseau":"network","bulle":"bubble","banque":"bank","mallette":"briefcase","cible":"target","loupe":"magnifier","calendrier":"calendar","camembert":"pie chart","livre":"book","horloge":"clock","coeur":"heart","telephone":"phone","avion":"plane","etoile":"star","stylo":"pen","cadeau":"gift","bougies":"candles","Networking · carnet réseau":"Networking · contact book","Les contacts":"Contacts","Pas encore de checklist":"No checklist yet","La routine Claude du matin l'écrira ici, en semaine.":"Claude's morning routine will write it here on weekdays.","Chaque matin, la routine Claude écrit ici la checklist du jour et l'état du tracker. Ce que tu changes ici est enregistré dans ton dépôt privé et repris par Claude.":"Every morning, Claude's routine writes today's checklist and the tracker status here. What you change here is saved in your private repository and picked up by Claude.","Échéances de la semaine":"This week's deadlines","Rien à relancer":"Nothing to follow up","Aucune échéance dans les sept prochains jours.":"No deadlines in the next seven days.","Aucune relance prévue dans les sept prochains jours.":"No follow-up planned in the next seven days.","Tous les contacts":"All contacts","Nom, société, ville…":"Name, company, city…","Chercher un contact":"Search a contact","Tous les statuts":"All statuses","Filtrer par statut":"Filter by status","Ajouter un contact":"Add a contact","Modèles de messages":"Message templates","Nouveau contact":"New contact","Modifier le contact":"Edit contact","Premier message":"First message","Prochaine échéance":"Next deadline","Premier message ou dernière interaction":"First message or last interaction","Clique sur une ligne pour modifier le contact.":"Click a row to edit the contact.","Cliquer pour modifier":"Click to edit","Nouveau modèle":"New template","Modifier le modèle":"Edit template","Ajouter un modèle":"Add a template","Aucun modèle":"No template","Crée un modèle de message à réutiliser.":"Create a reusable message template.","Texte. Variables : {prenom}, {nom}, {entreprise}, {poste}":"Text. Variables: {prenom}, {nom}, {entreprise}, {poste}","Personnaliser pour un contact":"Customise for a contact","Sans personnalisation":"No customisation","Message copié":"Message copied","Copié dans le presse-papiers":"Copied to clipboard","Relance notée : sans réponse, on clôt dans 10 jours":"Follow-up noted: without a reply, we close in 10 days","À contacter":"To contact","Envoyé":"Sent","Relance faite":"Followed up","Répondu":"Replied","Call fait":"Call done","Remercié":"Thanked","En attente":"Waiting","À confirmer":"To confirm","Clos":"Closed","Contacté":"Contacted","En discussion":"In discussion","Relance prévue":"Follow-up planned","Fait":"Done","À faire":"To do","Relance":"Follow-up","Offre":"Offer","relances":"follow-ups","remerciés":"thanked","calls faits":"calls done","encore à contacter":"still to contact","réponses à traiter":"replies to handle","relancés, en attente":"followed up, waiting","en attente de réponse":"waiting for a reply","offres ouvertes":"open offers","relance à faire":"follow-up to do","relances à faire":"follow-ups to do","autres échéances":"other deadlines","Ouvrir le carnet réseau":"Open the contact book","Ouvrir le projet networking dans Claude":"Open the networking project in Claude","Ouvrir la discussion networking du jour dans Claude":"Open today's networking conversation in Claude","Coché : Claude le reportera dans le tracker":"Ticked: Claude will copy it to the tracker","Décoché":"Unticked","Déjà coché dans la page Checklist réseau":"Already ticked on the Network checklist page","coché ici, à reporter par Claude":"ticked here, to be copied by Claude","Synchronisé par Claude le":"Synced by Claude on","Dernière checklist":"Last checklist","Checklist du":"Checklist of","Rien à faire aujourd'hui.":"Nothing to do today.","actions networking du jour":"today's networking actions","Page Checklist":"Checklist page","Messages et détails":"Messages and details","Jours précédents":"Previous days","modifié dans l'app":"changed in the app","supprimé dans l'app":"deleted in the app","Supprimé dans l'app":"Deleted in the app","Ouvrir le site":"Open the website",". Ce que tu coches ici est repris par Claude au passage suivant.":". What you tick here is picked up by Claude on the next run.","ton e-mail":"your e-mail","Message copié : colle-le dans":"Message copied: paste it into ","Téléphone":"Phone","anglais":"English","Ouvrir la vue":"Open the view","Voir les":"See the","Offres · bot de veille":"Jobs · watch bot","Les offres":"Job offers","Dernier passage du bot":"Bot's last run","Lancer la veille":"Run the watch","Salon Discord":"Discord channel","Liste sur GitHub":"List on GitHub","Liens du bot":"Bot links","À regarder":"To review","Mon suivi":"My tracking","Écartées":"Dismissed","Offres affichées":"Displayed offers","Chercher une offre":"Search an offer","Chercher un poste ou une société":"Search a role or a company","Toutes villes":"All cities","Tous contrats":"All contracts","Toutes fonctions":"All functions","Stage":"Internship","CDI":"Permanent","CDD":"Fixed-term","Alternance":"Work-study","Gestion / PM":"Portfolio management","Analyste":"Analyst","Genève":"Geneva","Intéressé":"Interested","Candidaté":"Applied","Écarté":"Dismissed","plus en ligne":"no longer online","Société non précisée":"Company not specified","Aucune offre ici":"No offers here","Marque une offre « Intéressé » ou « Candidaté » pour la retrouver ici.":"Mark an offer \"Interested\" or \"Applied\" to find it here.","Modifie les filtres.":"Change the filters.","Modifie le filtre.":"Change the filter.","Lecture des offres du bot…":"Reading the bot's offers…","Note sur cette offre (vide pour effacer) :":"Note on this offer (empty to clear):","Noté comme candidaté. Pense à une relance dans 10 jours (Calendrier).":"Marked as applied. Remember to follow up in 10 days (Calendar).","Ce que le bot trouve chaque jour à Paris et Genève (il les envoie aussi sur Discord), et ton suivi : intéressé, candidaté, écarté.":"What the bot finds every day in Paris and Geneva (it also sends them to Discord), and your tracking: interested, applied, dismissed.","Connecte ton dépôt privé":"Connect your private repository","Les offres se lisent avec ton jeton GitHub (Réglages).":"Offers are read with your GitHub token (Settings).","Donne au hub l'accès en lecture au dépôt du bot":"Give the hub read access to the bot's repository","et clique sur ton jeton":"and click on your token","(crée-le s'il n'existe pas : Réglages › Robot du marché › « Comment créer ce jeton »).":"(create it if it doesn't exist: Settings › Market robot › \"How to create this token\").","à côté de Hub_Global.":"next to Hub_Global.","(pour lire les offres) et garde":"(to read offers) and keep","(pour lancer la veille depuis l'app).":"(to run the watch from the app).","). Le jeton reste le même : rien à recoller dans l'app.":"). The token stays the same: nothing to paste again in the app.","Enregistre (":"Save (","J'ai donné l'accès : réessayer":"I've given access: try again","Ajouter le jeton du robot":"Add the robot token","En attendant, les offres arrivent toujours sur Discord.":"Meanwhile, offers still arrive on Discord.","Veille en cours : le bot lit environ 180 sites, compte 10 à 30 minutes. Les nouvelles offres arrivent aussi sur Discord.":"Watch running: the bot reads about 180 sites, allow 10 to 30 minutes. New offers also arrive on Discord.","La veille n'a pas encore fini : recharge plus tard.":"The watch hasn't finished yet: reload later.","Lancement refusé : le jeton « Hub robot » doit avoir « Actions : Read and write » sur le dépôt du bot.":"Launch refused: the \"Hub robot\" token needs \"Actions: Read and write\" on the bot's repository.","inconnu":"unknown","Patrimoine · comptes et portefeuille":"Wealth · accounts and portfolio","Le patrimoine":"Wealth","Tes comptes, ton budget du mois et ton portefeuille, chiffrés avec un code à toi.":"Your accounts, your monthly budget and your portfolio, encrypted with your own code.","Synthèse":"Overview","Comptes":"Accounts","Portefeuille":"Portfolio","Partie du patrimoine":"Wealth section","Masquer les montants":"Hide amounts","Afficher les montants":"Show amounts","Chiffré et à jour":"Encrypted and up to date","Enregistrement chiffré…":"Saving encrypted…","Exemple : rien n'est enregistré":"Sample: nothing is saved","Exemple.":"Sample.","Connecte ton dépôt privé dans les réglages pour créer ton patrimoine chiffré.":"Connect your private repository in settings to create your encrypted wealth file.","Patrimoine net":"Net worth","L'évolution apparaîtra au fil des mises à jour.":"The trend will appear as updates come in.","Répartition":"Breakdown","Gérer ›":"Manage ›","Détail ›":"Details ›","Dépenses":"Spending","Reste":"Left","Plus-value latente":"Unrealised gain","Compte courant":"Current account","Épargne":"Savings","Courtage":"Brokerage","solde ?":"balance?","à mettre à jour":"needs updating","Tes comptes":"Your accounts","Aucun compte.":"No account.","Touche un compte pour corriger son nom, son type ou son solde.":"Tap an account to fix its name, type or balance.","Tes règles de catégories":"Your category rules","Supprimer la règle":"Delete rule","Quand tu changes la catégorie d'une opération dans Budget, tu peux l'appliquer à toutes les opérations semblables : la règle apparaît ici.":"When you change a transaction's category in Budget, you can apply it to all similar transactions: the rule appears here.","Sécurité":"Security","Fichier chiffré :":"Encrypted file:","dans ton dépôt privé. Le code n'est enregistré nulle part.":"in your private repository. The code is stored nowhere.","Changer le code":"Change the code","Télécharger une copie (non chiffrée)":"Download a copy (unencrypted)","Importer un relevé":"Import a statement","Ajouter un compte":"Add an account","Où trouver mes relevés ?":"Where do I find my statements?","Aucun compte pour l'instant":"No account yet","Importer un fichier":"Import a file","Glisse un relevé de ta banque (CSV ou OFX) ou ton relevé Interactive Brokers dans la page, ou ajoute un compte à la main.":"Drag a statement from your bank (CSV or OFX) or your Interactive Brokers statement onto the page, or add an account manually.","Opérations":"Transactions","Chercher un libellé":"Search a description","Aucune opération.":"No transactions.","Aucune dépense ce mois-ci.":"No spending this month.","Seuls les comptes courants entrent dans le budget. Les virements vers l'épargne et les placements ne comptent ni en dépense ni en revenu.":"Only current accounts count in the budget. Transfers to savings and investments count neither as spending nor as income.","Par classe":"By class","Par devise":"By currency","Quantité":"Quantity","Latente":"Unrealised","Liquidités":"Cash","Pas encore de portefeuille":"No portfolio yet","Importe ton relevé d'activité Interactive Brokers (CSV) pour voir tes positions.":"Import your Interactive Brokers activity statement (CSV) to see your positions.","Comment l'exporter ?":"How to export it?","Choisis ton code patrimoine":"Choose your wealth code","Déverrouiller le patrimoine":"Unlock wealth","Patrimoine · chiffré":"Wealth · encrypted","Tes comptes seront chiffrés (AES-256) sur cet appareil avant d'aller dans ton dépôt privé. Sans ce code, personne ne peut les lire, même avec ton jeton GitHub.":"Your accounts will be encrypted (AES-256) on this device before going to your private repository. Without this code, nobody can read them, even with your GitHub token.","Si tu l'oublies, les données sont perdues":"If you forget it, the data is lost","(il suffira de réimporter tes relevés).":"(you'll just need to re-import your statements).","Le fichier de ton dépôt privé est chiffré. Le code reste sur cet appareil le temps de la session.":"The file in your private repository is encrypted. The code stays on this device for the session.","Code (8 caractères au moins)":"Code (at least 8 characters)","Le même code, encore une fois":"The same code, once more","Créer le patrimoine":"Create wealth file","Code incorrect.":"Wrong code.","Les deux codes sont différents.":"The two codes are different.","8 caractères au moins.":"At least 8 characters.","Nouveau code (8 caractères au moins) :":"New code (at least 8 characters):","Le même code, encore une fois :":"The same code, once more:","Code changé : le fichier est rechiffré":"Code changed: the file is re-encrypted","Enregistrement en cours, réessaie dans un instant":"Saving in progress, try again in a moment","La copie téléchargée n'est pas chiffrée : garde-la en lieu sûr. Continuer ?":"The downloaded copy is not encrypted: keep it somewhere safe. Continue?","Déverrouille le patrimoine avant d'importer":"Unlock wealth before importing","Vérifie le rôle des colonnes : l'aperçu se met à jour.":"Check each column's role: the preview updates.","Libellé":"Description","Montant":"Amount","Débit":"Debit","Solde":"Balance","Compte":"Account","+ Nouveau compte":"+ New account","Nom du nouveau compte":"New account name","ex. Compte courant":"e.g. Current account","Solde actuel du compte (facultatif)":"Current account balance (optional)","ex. 1 842,37":"e.g. 1,842.37","Aucune opération lisible : choisis les colonnes Date et Montant (ou Débit et Crédit).":"No readable transaction: choose the Date and Amount columns (or Debit and Credit).","Les doublons sont écartés : tu peux réimporter un relevé qui chevauche le précédent. Les numéros de compte et IBAN éventuels du fichier ne sont pas gardés.":"Duplicates are skipped: you can re-import a statement that overlaps the previous one. Account numbers and IBANs in the file are not kept.","Portefeuille mis à jour":"Portfolio updated","Valeur nette":"Net value","Les positions de ce compte sont remplacées par celles du relevé ; la valeur nette devient son solde.":"This account's positions are replaced by the statement's; the net value becomes its balance.","Ce fichier ne contient ni positions ouvertes ni valeur nette. Exporte le relevé d'activité (Activity Statement) au format CSV, en anglais.":"This file contains neither open positions nor net value. Export the Activity Statement as CSV, in English.","Modifier le compte":"Edit account","Supprimer le compte":"Delete account","À la date du":"As of","ex. Livret A":"e.g. Livret A","Où trouver tes relevés":"Where to find your statements","Ta banque":"Your bank","Dans l'espace client (site web, rarement l'appli), cherche « Télécharger », « Exporter » ou « Relevé d'opérations ». Choisis":"In your online banking (website, rarely the app), look for \"Download\", \"Export\" or \"Statement\". Choose","(ou « Money », « Quicken ») si c'est proposé : c'est le plus fiable. Sinon":"(or \"Money\", \"Quicken\") if offered: it's the most reliable. Otherwise","(ou « Excel / tableur »). Une période de trois mois suffit pour commencer ; réimporte ensuite chaque mois, les doublons sont écartés.":"(or \"Excel / spreadsheet\"). Three months is enough to start; then re-import every month, duplicates are skipped.","Portail client :":"Client portal:",", période « Daily » ou « Month to date », format":", period \"Daily\" or \"Month to date\", format",", langue":", language",". Le relevé donne les positions ouvertes, les liquidités et la valeur nette.":". The statement gives open positions, cash and net value.","Glisse le fichier dans cette page (ou bouton « Importer »). Il est lu sur ton appareil ; seules les opérations et soldes sont gardés, chiffrés, dans ton dépôt privé. Le fichier lui-même n'est envoyé nulle part.":"Drag the file onto this page (or the \"Import\" button). It is read on your device; only transactions and balances are kept, encrypted, in your private repository. The file itself is sent nowhere.","Logement":"Housing","Alimentation":"Groceries","Abonnements":"Subscriptions","Santé":"Health","Loisirs":"Leisure","Épargne et placements":"Savings and investments","Frais bancaires":"Bank fees","Retraits":"Withdrawals","Virements":"Transfers","Obligations":"Bonds","Fonds":"Funds","Contrats à terme":"Futures","Mon code contient des lettres : clavier (ABC)":"My code has letters: keyboard (ABC)","Revenir au pavé numérique":"Back to the keypad","Réglages · enregistrés dans ce navigateur":"Settings · saved in this browser","Dépôt privé":"Private repository","Déverrouiller le hub":"Unlock the hub","Ton jeton GitHub est protégé par un code sur cet appareil. L'app ne garde jamais ce code : ton navigateur peut le retenir dans son gestionnaire de mots de passe.":"Your GitHub token is protected by a code on this device. The app never keeps this code: your browser can remember it in its password manager.","Relire les données sans recharger la page":"Read the data again without reloading the page","Données à jour":"Data up to date","Actualisation incomplète : une partie des données vient de la copie gardée sur cet appareil":"Incomplete refresh: some data comes from the copy kept on this device","Actualisation impossible : réessaie dans un instant":"Refresh failed: try again in a moment","Oublier le jeton sur cet appareil":"Forget the token on this device","Code de protection incorrect.":"Wrong protection code.","Tes fiches, contacts, cours et documents vivent dans un dépôt GitHub privé. Colle ici un jeton limité à ce dépôt : il reste dans ce navigateur.":"Your cards, contacts, courses and documents live in a private GitHub repository. Paste a token limited to that repository here: it stays in this browser.","Compte GitHub":"GitHub account","Dépôt GitHub":"GitHub repository","Branche":"Branch","Jeton d'accès (fine-grained)":"Access token (fine-grained)","Code de protection sur cet appareil (conseillé)":"Protection code on this device (recommended)","Laisser vide pour ne pas en mettre":"Leave empty for none","Connecté à":"Connected to","Déconnecter cet appareil":"Disconnect this device","protégé par un code":"protected by a code","enregistré sans code":"saved without a code",". Accès limité au dépôt privé, droit « Contents : lecture et écriture ».":". Access limited to the private repository, \"Contents: read and write\" permission.",", branche main. Jeton enregistré sans code sur cet appareil.":", branch main. Token saved without a code on this device.","En cas de perte d'un appareil : supprime le jeton sur GitHub (Settings, Developer settings), l'accès est coupé partout.":"If you lose a device: delete the token on GitHub (Settings, Developer settings), access is cut everywhere.","Ce dépôt est public. Choisis un dépôt privé pour tes données.":"This repository is public. Choose a private repository for your data.","Jeton refusé ou expiré":"Token rejected or expired","Jeton refusé : vérifie qu'il est copié en entier.":"Token rejected: check it's copied in full.","Dépôt introuvable avec ce jeton : vérifie le nom du dépôt et que le jeton y a accès.":"Repository not found with this token: check the repository name and that the token has access to it.","Accès refusé par GitHub (droits du jeton ou quota)":"Access refused by GitHub (token permissions or quota)","Introuvable":"Not found","Fichier modifié ailleurs":"File changed elsewhere","Pas de connexion":"No connection","Erreur GitHub":"GitHub error ","Selon l'appareil":"Follow the device","Décor de l'univers 3D":"3D universe scene","Réseau de neurones":"Neural network","Quartier de La Défense":"La Défense district","Qualité de la 3D":"3D quality","Automatique (s'adapte à la fluidité)":"Automatic (adapts to smoothness)","Maximale (halo, flou d'arrière-plan, ombres)":"Maximum (glow, background blur, shadows)","Allégée (appareils modestes)":"Light (modest devices)","Toujours en liste (sans 3D)":"Always as a list (no 3D)","Couleurs par type (tours sans couleur propre)":"Colours by type (towers without their own colour)","Vues et ordre":"Views and order","Décoche une vue pour la masquer, utilise les flèches pour changer l'ordre du menu.":"Untick a view to hide it, use the arrows to change the menu order.","Barre du téléphone":"Phone tab bar","Installe le hub comme une application : icône, plein écran, ouverture même hors ligne.":"Install the hub as an app: icon, full screen, opens even offline.","Installer l'application":"Install the app","Sur PC (Chrome ou Edge) : icône d'installation dans la barre d'adresse. Sur Android : menu du navigateur, « Installer l'application ». Sur iPhone (Safari) : Partager, puis « Sur l'écran d'accueil ».":"On PC (Chrome or Edge): install icon in the address bar. On Android: browser menu, \"Install app\". On iPhone (Safari): Share, then \"Add to Home Screen\".","Ouvrir Discord et Claude dans leur application plutôt que dans le navigateur":"Open Discord and Claude in their app rather than in the browser","Langue":"Language","Langue de l'application":"App language","Fichier de réglages illisible.":"Unreadable settings file.","Revenir aux réglages d'origine ? Tes données ne sont pas touchées.":"Restore the original settings? Your data is not affected.","Retirer le jeton de cet appareil ? Tes données restent intactes dans le dépôt privé.":"Remove the token from this device? Your data stays intact in the private repository.","Fiches projets":"Project cards","Carnet réseau":"Contact book","Base de cours":"Course base","Marché : favoris et pages":"Markets: favourites and pages","Offres : ton suivi":"Jobs: your tracking","dépôt privé":"private repository","nouveau fichier":"new file","copie gardée sur cet appareil":"copy kept on this device","absent":"missing","démo":"demo","site de l'app":"app website","dépôt de l'app (lecture directe)":"app repository (direct read)","envoi en attente":"upload pending","Tes modifications sont gardées sur cet appareil.":"Your changes are kept on this device.","Affichage de la dernière copie connue.":"Showing the last known copy.","Réessayer":"Try again","Erreur":"Error","Terminé":"Completed","Autres pistes :":"Other leads:","Projet concerné":"Related project","Interroger tous tes projets":"Ask about all your projects","Prochaines actions, tous projets":"Next actions, all projects","Le neurone central, relié à toutes tes fiches":"The central neuron, linked to all your cards","Clique pour ouvrir la fiche":"Click to open the card","Aucune fiche pour l'instant":"No cards yet","Aucune fiche pour l'instant.":"No cards yet.","Ajoute ta première fiche de projet.":"Add your first project card.","Coller la fiche mise à jour par Claude":"Paste the card updated by Claude","Bloc copié : colle-le à la fin de ta session Claude":"Block copied: paste it at the end of your Claude session","Tout, y compris les salons sur plusieurs semaines":"Everything, including events spanning several weeks","Ouvrir la bibliothèque":"Open the library","Aucun fichier ne correspond":"No file matches","Carte du bot":"Bot card","Bonjour":"Hello","Bonsoir":"Good evening","Bonne nuit":"Good night","Cours différés, non garantis.":"Delayed prices, not guaranteed.","« Jour » : variation du marché aujourd'hui, quand la valeur est suivie dans l'onglet Marché.":"\"Day\": today's market change, when the asset is tracked in the Markets tab.","Principales valeurs":"Main constituents","Recherche et score sur les fiches de contexte, sans IA. La version avec l'API Claude arrive en phase 3.":"Search and scoring over the context cards, no AI. The version with the Claude API comes in phase 3.","Tous tes fichiers, rangés par dossier dans ton dépôt privé. 50 Mo au maximum par fichier ; au-delà, garde le fichier sur ton Drive et colle son lien dans une fiche.":"All your files, by folder in your private repository. 50 MB max per file; beyond that, keep the file on your Drive and paste its link in a card.","La 3D n'est pas disponible sur cet appareil : vue liste affichée.":"3D is not available on this device: list view shown.","Patrimoine non enregistré :":"Wealth not saved: ","Non enregistré":"Not saved","Lancement impossible :":"Could not launch: ","Envoi impossible :":"Upload failed: ","Déplacement impossible :":"Move failed: ","Suppression impossible :":"Delete failed: ","Lecture impossible :":"Could not read: ","Impossible :":"Not possible: ","Plus récents":"Newest","Rien de prévu":"Nothing planned","Ajouter le jeton":"Add the token","Copié":"Copied","Rappel :":"Reminder:","Supprimer définitivement":"Delete permanently","Semi-conducteurs US (SOX)":"US semiconductors (SOX)","Technologie US (XLK)":"US technology (XLK)","Finance US (XLF)":"US financials (XLF)","Énergie US (XLE)":"US energy (XLE)","Santé US (XLV)":"US healthcare (XLV)","Consommation cyclique US (XLY)":"US consumer discretionary (XLY)","Consommation de base US (XLP)":"US consumer staples (XLP)","Industrie US (XLI)":"US industrials (XLI)","Matériaux US (XLB)":"US materials (XLB)","Services collectifs US (XLU)":"US utilities (XLU)","Immobilier US (XLRE)":"US real estate (XLRE)","Communication US (XLC)":"US communication (XLC)","Banques Europe":"European banks","Assurance Europe":"European insurance","Services financiers Europe":"European financial services","Technologie Europe":"European technology","Santé Europe":"European healthcare","Pétrole et gaz Europe":"European oil and gas","Services collectifs Europe":"European utilities","Industrie Europe":"European industrials","Construction et matériaux Europe":"European construction and materials","Ressources de base Europe":"European basic resources","Chimie Europe":"European chemicals","Automobile Europe":"European autos","Alimentation et boissons Europe":"European food and beverage","Biens de consommation Europe":"European consumer goods","Distribution Europe":"European retail","Voyages et loisirs Europe":"European travel and leisure","Médias Europe":"European media","Télécoms Europe":"European telecoms","Immobilier Europe":"European real estate","S&P 500 équipondéré":"S&P 500 equal weight","Value US (Russell 1000 Value)":"US value (Russell 1000 Value)","Croissance US (Russell 1000 Growth)":"US growth (Russell 1000 Growth)","Momentum US (MTUM)":"US momentum (MTUM)","Qualité US (QUAL)":"US quality (QUAL)","Faible volatilité US (USMV)":"US low volatility (USMV)","Petites capitalisations relatives US (SIZE)":"US size factor (SIZE)","Taux US 3 mois":"US 3-month rate","Taux US 2 ans":"US 2-year rate","Taux US 5 ans":"US 5-year rate","Taux US 10 ans":"US 10-year rate","Taux US 30 ans":"US 30-year rate","€STR (taux au jour le jour)":"€STR (overnight rate)","Zone euro AAA 2 ans":"Euro area AAA 2-year","Zone euro AAA 10 ans (proche du Bund)":"Euro area AAA 10-year (close to the Bund)","Zone euro AAA 30 ans":"Euro area AAA 30-year","Trésor US 1-3 ans (SHY)":"US Treasuries 1-3y (SHY)","Trésor US 7-10 ans (IEF)":"US Treasuries 7-10y (IEF)","Trésor US 20 ans et plus (TLT)":"US Treasuries 20y+ (TLT)","Trésor US indexé inflation (TIP)":"US inflation-linked Treasuries (TIP)","État zone euro (IEGA)":"Euro area government (IEGA)","Crédit investment grade USD (LQD)":"USD investment grade credit (LQD)","Haut rendement USD (HYG)":"USD high yield (HYG)","Crédit investment grade EUR (IEAC)":"EUR investment grade credit (IEAC)","Haut rendement EUR (IHYG)":"EUR high yield (IHYG)","Dette émergente USD (EMB)":"EM USD debt (EMB)","Agrégat obligataire US (AGG)":"US aggregate bonds (AGG)","Obligations monde hors US (BNDX)":"Global bonds ex-US (BNDX)","Indice dollar (DXY)":"Dollar index (DXY)","Or":"Gold","Argent":"Silver","Platine":"Platinum","Cuivre":"Copper","Minerai de fer":"Iron ore","Pétrole Brent":"Brent crude","Pétrole WTI":"WTI crude","Gaz naturel US":"US natural gas","Gaz naturel Europe (TTF)":"European natural gas (TTF)","Essence":"Gasoline","Fioul":"Heating oil","Uranium (ETF URA)":"Uranium (URA ETF)","Quotas carbone (ETF KRBN)":"Carbon allowances (KRBN ETF)","Maïs":"Corn","Blé":"Wheat","Soja":"Soybeans","Café":"Coffee","Sucre":"Sugar","Cacao":"Cocoa","Coton":"Cotton","VIX (volatilité actions US)":"VIX (US equity volatility)","MOVE (volatilité taux US)":"MOVE (US rates volatility)","Actions développées hors US (EFA)":"Developed equities ex-US (EFA)","Actions émergentes (EEM)":"Emerging equities (EEM)","Immobilier coté US (VNQ)":"US listed real estate (VNQ)","Or physique (GLD)":"Physical gold (GLD)","Zone euro · grandes valeurs":"Euro area · large caps","Matériaux":"Materials","Consommation":"Consumer","Finance":"Financials","Consommation de base":"Consumer staples","Industrie":"Industrials","Technologie et médias":"Technology and media","Technologie":"Technology","Services collectifs":"Utilities","Luxe et consommation":"Luxury and consumer","Énergie et services collectifs":"Energy and utilities","Industrie et matériaux":"Industrials and materials","Automobile":"Autos","Consommation cyclique":"Consumer discretionary","Immobilier":"Real estate","Qualité":"Quality","Médias":"Media","Télécoms":"Telecoms","Équipondéré":"Equal weight","Pétrole et gaz":"Oil and gas","Ressources de base":"Basic resources","Voyages et loisirs":"Travel and leisure","Biens de consommation":"Consumer goods","Construction et matériaux":"Construction and materials","Alimentation et boissons":"Food and beverage","Faible volatilité":"Low volatility","emprunts du Trésor":"Treasury bonds","emprunts d'État notés AAA":"AAA-rated government bonds","Ajouter à":"Add to","réseau":"network","Prise de contact":"First contact","1J":"1D","1S":"1W","1A":"1Y","Assurance":"Insurance","Banques":"Banks","Chimie":"Chemicals","Croissance":"Growth","Distribution":"Retail","Semi-conducteurs US":"US semiconductors","Services financiers":"Financial services","Taille":"Size","US 3 mois":"US 3m","★ Pour toi":"★ For you","★ Pour toi seulement":"★ For you only","Par pertinence":"By relevance","Par date":"By date","Couleurs du bot Discord :":"Discord bot colours:","stage en gestion ou en analyse":"internship in portfolio management or analysis","place financière":"financial hub","Pose une question ou cite un projet : je cherche dans tes fiches de contexte, je te dis quel projet est concerné et je t'ouvre le projet Claude correspondant.":"Ask a question or name a project: I search your context cards, tell you which project it concerns and open the matching Claude project.","Cours et documents":"Courses and documents","fourni par l'école":"provided by the school","Révisions":"Revision","Créer ton propre Hub":"Create your own Hub","Profil":"Profile","Prénom :":"First name:","École :":"School:","Ce qui personnalise l'app (prénom, école, bot de veille). Enregistré dans ton dépôt privé, jamais dans l'app publique.":"What personalises the app (first name, school, job-watch bot). Saved in your private repository, never in the public app.","Prénom non renseigné":"First name not set","Modifier mon profil":"Edit my profile","Connecte ton dépôt privé pour personnaliser l'app.":"Connect your private repository to personalise the app.","Un prompt à envoyer à Claude : il guide pas à pas la création de ton dépôt privé et de ton jeton, puis personnalise l'app. Aucune donnée d'un autre Hub n'est partagée.":"A prompt to send to Claude: it walks you step by step through creating your private repository and token, then personalises the app. No data from another Hub is shared.","Copier le prompt d'installation":"Copy the setup prompt","Lire le guide":"Read the guide","Bienvenue dans ton Hub":"Welcome to your Hub","Mon profil":"My profile","Ton prénom (affiché dans l'app)":"Your first name (shown in the app)","Ton école ou ton université (facultatif)":"Your school or university (optional)","Importer ton emploi du temps depuis":"Import your timetable from","Non":"No","SKEMA (page My Calendar)":"SKEMA (My Calendar page)","Dépôt GitHub de ton bot de veille d'offres (facultatif, ex. compte/MonBot)":"GitHub repository of your job-watch bot (optional, e.g. account/MyBot)","Connecte d'abord ton dépôt privé (Réglages)":"Connect your private repository first (Settings)","Profil enregistré. Bienvenue !":"Profile saved. Welcome!","Profil enregistré":"Profile saved","Prompt copié : colle-le dans une nouvelle conversation Claude":"Prompt copied: paste it into a new Claude conversation","Guide introuvable : ouvre « Lire le guide »":"Guide not found: open \"Read the guide\"","Aucun bot de veille relié":"No job-watch bot linked","Cet onglet affiche les offres d'un bot de veille : un dépôt GitHub qui écrit ses offres dans":"This tab shows the offers of a job-watch bot: a GitHub repository that writes its offers to",". Si tu en as un, indique son dépôt dans ton profil (Réglages › Profil) ou dans une fiche de type « bot ». Sinon, tu peux masquer cet onglet dans Réglages › Vues.":". If you have one, enter its repository in your profile (Settings › Profile) or in a card of type \"bot\". Otherwise you can hide this tab in Settings › Views.","ton identifiant GitHub":"your GitHub username","Mes sites":"My sites","Tes sites et leurs liens":"Your sites and their links","liens et logos":"links and logos","Tes sites en ligne, avec leur adresse et leur code source. Un site, c'est une fiche de type « site » : ses liens et son logo se modifient dans la fiche.":"Your live sites, with their address and source code. A site is a card of type \"site\": its links and logo are edited in the card.","Adresse non renseignée":"Address not set","Code source":"Source code","Voir la fiche":"See the card","Ajouter un site":"Add a site","Aucun site pour l'instant":"No sites yet","Ajoute une fiche de type « site » avec son adresse et, si tu veux, son logo.":"Add a card of type \"site\" with its address and, if you like, its logo.","Fixed income":"Fixed income","Emprunts d'État":"Government bonds","autres pays":"other countries","Autres pays":"Other countries","Pays":"Country","Courbes des taux par pays":"Yield curves by country","Écarts et pentes":"Spreads and slopes","Taux à 10 ans du G7":"G7 10-year yields","Taux directeurs":"Policy rates","Spreads de crédit":"Credit spreads","Inflation et taux réels (États-Unis)":"Inflation and real yields (US)","Inflation et taux réels":"Inflation and real yields","Zone euro : €STR et courbe AAA (BCE)":"Euro area: €STR and AAA curve (ECB)","Taux à 2, 5, 10 et 30 ans par pays, avec leur variation":"2, 5, 10 and 30-year yields by country, with their change","Une courbe par pays, superposables ; un seul pays : aujourd'hui et il y a un mois":"One curve per country, can be overlaid; a single country: today and one month ago","Écarts à 10 ans contre l'Allemagne, pentes 2-10 ans et 10-30 ans":"10-year spreads over Germany, 2-10y and 10-30y slopes","Écart à 10 ans contre l'Allemagne":"10-year spread over Germany","Pente 2-10 ans":"2-10y slope","Pente 10-30 ans":"10-30y slope","Hors zone euro":"Outside the euro area","Pays affichés":"Countries shown","Variation sur la période choisie, en points de base (pb). Touche un taux pour voir son historique.":"Change over the selected period, in basis points (bp). Tap a yield to see its history.","Source : CNBC, cotations différées et non garanties. Si CNBC ne répond pas, la source officielle du pays prend le relais.":"Source: CNBC, delayed and unguaranteed quotes. If CNBC does not respond, the country's official source takes over.","Niveau en points de base, puis variation sur la période choisie.":"Level in basis points, then change over the selected period.","Trait plein : dernier taux connu ; tirets : il y a un mois. Jusqu'à 4 pays à la fois.":"Solid line: latest known yield; dashed: one month ago. Up to 4 countries at a time.","Dernier taux connu de chaque pays. Choisis un seul pays pour le comparer à il y a un mois. Jusqu'à 4 pays à la fois.":"Latest known yield for each country. Pick a single country to compare it with one month ago. Up to 4 countries at a time.","Les taux souverains par pays arriveront au prochain passage du robot.":"Sovereign yields by country will arrive with the robot's next run.","Les courbes par pays arriveront au prochain passage du robot.":"Curves by country will arrive with the robot's next run.","Les écarts arriveront au prochain passage du robot.":"Spreads will arrive with the robot's next run.","Allemagne":"Germany","France":"France","Italie":"Italy","Royaume-Uni":"United Kingdom","Japon":"Japan","Canada":"Canada","Espagne":"Spain","Portugal":"Portugal","Suisse":"Switzerland","Australie":"Australia","Chine":"China","Fed : borne haute des fed funds":"Fed: fed funds upper bound","Fed (borne haute)":"Fed (upper bound)","BCE : taux de la facilité de dépôt":"ECB: deposit facility rate","BCE (dépôt)":"ECB (deposit)","Banque d'Angleterre : Bank Rate":"Bank of England: Bank Rate","Banque du Japon : taux au jour le jour (call rate)":"Bank of Japan: overnight call rate","Banque du Canada : taux cible du financement à un jour":"Bank of Canada: target for the overnight rate","Crédit investment grade US : spread (ICE BofA, OAS)":"US investment grade credit: spread (ICE BofA, OAS)","Haut rendement US : spread (ICE BofA, OAS)":"US high yield: spread (ICE BofA, OAS)","Haut rendement euro : spread (ICE BofA, OAS)":"Euro high yield: spread (ICE BofA, OAS)","Entreprises émergentes : spread (ICE BofA, OAS)":"Emerging market corporates: spread (ICE BofA, OAS)","HY euro":"Euro HY","Point mort d'inflation US à 5 ans":"US 5-year breakeven inflation","Point mort d'inflation US à 10 ans":"US 10-year breakeven inflation","Inflation anticipée US à 5 ans dans 5 ans":"US 5-year, 5-year forward inflation expectation","Taux réel US à 5 ans (TIPS)":"US 5-year real yield (TIPS)","Taux réel US à 10 ans (TIPS)":"US 10-year real yield (TIPS)","Point mort 5 ans":"5y breakeven","Point mort 10 ans":"10y breakeven","5 ans dans 5 ans":"5y5y","Réel 5 ans":"Real 5y","Réel 10 ans":"Real 10y","Cours différés d'environ 15 minutes (Yahoo Finance), taux souverains de CNBC (différés), taux officiels du Trésor américain, de la BCE, de la Fed et des banques centrales d'Angleterre, du Japon et du Canada. Données non garanties, à vérifier avant toute décision.":"Prices delayed by about 15 minutes (Yahoo Finance), sovereign yields from CNBC (delayed), official rates from the US Treasury, the ECB, the Fed and the central banks of England, Japan and Canada. Data not guaranteed, check before any decision.","Écart au Bund":"Spread to Bund","Equity":"Equity","Résumé d'un univers d'actions":"Equity universe summary","Indice, valeurs en hausse, moyenne et médiane, meilleure et moins bonne valeur":"Index, stocks up, mean and median, best and worst stock","Secteurs d'un univers d'actions":"Sectors of an equity universe","Variation moyenne de chaque secteur, avec sa meilleure et sa moins bonne valeur":"Average change of each sector, with its best and worst stock","Carte du jour":"Today's map","Toutes les valeurs":"All stocks","Univers d'actions":"Equity universes","Aucune valeur individuelle":"No individual stocks","Elles arriveront au prochain passage du robot.":"They will arrive with the robot's next run.","Pas encore de valeurs individuelles.":"No individual stocks yet.","Pas encore de données pour cet univers.":"No data for this universe yet.","Valeurs en hausse":"Stocks up","en baisse":"down","Moyenne équipondérée":"Equal-weighted mean","médiane":"median","Meilleure valeur":"Best stock","Moins bonne valeur":"Worst stock","L'indice et la moyenne de ses valeurs évoluent de concert sur la période.":"The index and the average of its stocks moved in step over the period.","L'indice fait mieux que la moyenne de ses valeurs : les plus grosses capitalisations tirent le marché.":"The index beats the average of its stocks: the largest caps are driving the market.","L'indice fait moins bien que la moyenne de ses valeurs : les plus petites capitalisations de l'indice font mieux que les plus grosses.":"The index lags the average of its stocks: the index's smaller caps are doing better than the largest.","Moyenne équipondérée des valeurs de chaque secteur sur la période choisie, avec la meilleure et la moins bonne.":"Equal-weighted average of each sector's stocks over the selected period, with the best and the worst.","Grandes valeurs US":"US large caps","Communication":"Communication","Composition du 21/09/2026, poids indicatifs":"Composition as of 21/09/2026, indicative weights","Annuaire : tes ajouts":"Directory: your additions","Affichage du réseau":"Network display","Suivi":"Follow-up","Annuaire":"Directory","Networking · annuaire":"Networking · directory","L'annuaire":"The directory","Tous tes contacts, ceux du tracker et tes relations LinkedIn, avec une fiche par personne : parcours, suivi, historique et calls. La checklist du matin et le robot LinkedIn le mettent à jour chaque jour.":"All your contacts, from the tracker and your LinkedIn connections, with one profile per person: background, follow-up, history and calls. The morning checklist and the LinkedIn robot update it every day.","Nom, entreprise, poste, école, certification…":"Name, company, role, school, certification…","Trier les contacts":"Sort contacts","Par nom":"By name","Par entreprise":"By company","Dernier échange":"Latest exchange","Contacts affichés":"Contacts shown","Suivis":"Followed","Vivier":"Pool","LinkedIn seulement":"LinkedIn only","Contacts":"Contacts","Aucun contact":"No contacts","Rien ne correspond à cette recherche.":"Nothing matches this search.","Afficher la suite":"Show more","Contact introuvable":"Contact not found","Relation LinkedIn":"LinkedIn connection","Contact suivi":"Followed contact","Poste non renseigné":"Role not provided","Profil LinkedIn":"LinkedIn profile","Modifier le suivi":"Edit follow-up","Parcours":"Background","Poste actuel":"Current role","Non renseigné":"Not provided","Postes précédents":"Previous roles","École":"School","Certifications":"Certifications","Non renseigné.":"Not provided.","Ajouté par Claude":"Added by Claude","Tes notes":"Your notes","Compléter":"Complete","La checklist ajoute ce qu'elle apprend (notes, messages, calls) ; tu peux compléter ici.":"The checklist adds what it learns (notes, messages, calls); you can complete it here.","Notes du tracker":"Tracker notes","Relation LinkedIn hors tracker : aucun suivi pour l'instant.":"LinkedIn connection outside the tracker: no follow-up yet.","Historique":"History","Aucun échange enregistré.":"No exchange recorded.","· fait":"· done","· à faire":"· to do","Dernier message LinkedIn":"Latest LinkedIn message","Premier contact":"First contact","Dernière interaction":"Last interaction","Prochaine action":"Next action","Priorité":"Priority","Calls et transcripts":"Calls and transcripts","Notes de call":"Call notes","Transcripts":"Transcripts","Connecte ton dépôt privé pour voir et ajouter les transcripts.":"Connect your private repository to see and add transcripts.","Ajouter un transcript":"Add a transcript","Formats acceptés : texte, Markdown, VTT (Teams, Zoom) ou PDF. Les transcripts sont rangés dans ton dépôt privé.":"Accepted formats: text, Markdown, VTT (Teams, Zoom) or PDF. Transcripts are stored in your private repository.","Aucun transcript pour l'instant.":"No transcripts yet.","Liste des transcripts indisponible pour l'instant.":"Transcript list unavailable for now.","Format non accepté : texte, Markdown, VTT ou PDF":"Format not accepted: text, Markdown, VTT or PDF","Envoi du transcript…":"Uploading transcript…","Transcript ajouté":"Transcript added","Tes ajouts s'affichent avec ceux de Claude. Pour corriger une information ajoutée par Claude, dis-le-lui dans la checklist.":"Your additions appear alongside Claude's. To correct something Claude added, tell it in the checklist.","Postes précédents, un par ligne (ex. Analyste · BNP Paribas AM · 2018-2021)":"Previous roles, one per line (e.g. Analyst · BNP Paribas AM · 2018-2021)","École, une par ligne":"School, one per line","Certifications, une par ligne":"Certifications, one per line","Mode démonstration : rien n'est enregistré":"Demo mode: nothing is saved","Ta journée":"Your day","Agenda":"Calendar","Auj.":"Today","Brief du jour":"Today's brief","Données d'exemple":"Sample data","Nouvelles offres":"New offers","Depuis ta dernière visite":"Since your last visit","Retard":"Late","Cours, rendez-vous, échéance":"Class, appointment, deadline","Contact":"Contact","Une rencontre à relancer":"Someone to follow up with","Note":"Note","Rangée dans un de tes cours":"Filed in one of your courses","Dans quel cours ?":"In which course?","Touche un projet pour sa fiche, le centre pour l'agent. Un point de couleur : mis à jour ces trois derniers jours.":"Tap a project for its card, the centre for the agent. A coloured dot: updated in the last three days.","Les trois onglets toujours visibles en bas de l'écran sur téléphone, autour du bouton « + ». Les autres vues sont dans « Plus ».":"The three tabs always visible at the bottom of the screen on phone, around the \"+\" button. The other views are in \"More\".","Il te reste ce mois-ci":"Left to spend this month","Budget du mois dépassé":"Over budget this month","par jour":"per day","dépensés":"spent","reçus":"received","attendus":"expected","Charges encore à venir":"Bills still to come","Dépenses prévues en fin de mois":"Expected spending by month end","Loyer et abonnements comptés une seule fois.":"Rent and subscriptions counted only once.","Importe un relevé de ton compte courant : ton budget du mois se calcule à partir de lui.":"Import a statement from your current account: your monthly budget is worked out from it.","Où est ton argent":"Where your money is","de plus-value":"unrealised gain","Partie du budget":"Budget section","Mois par mois":"Month by month","Analyse":"Analysis","‹ Retour":"‹ Back","Évolution du patrimoine net":"Net worth over time","Budget":"Budget"};
const TRAD_EN_NUM = {"# nouvelles à ce passage":"# new in this run","# nouvelle à ce passage":"# new in this run","# offres en ligne":"# offers online","# offre en ligne":"# offer online","# depuis ta dernière visite":"# since your last visit","# nouvelles depuis ta dernière visite":"# new since your last visit","# nouvelle depuis ta dernière visite":"# new since your last visit","# offres":"# offers","# offre":"# offer","# opérations":"# transactions","# opération":"# transaction","# mentions dans le texte":"# mentions in the text","# mention dans le texte":"# mention in the text","# message à copier-coller":"# message to copy-paste","# messages à copier-coller":"# messages to copy-paste","et # autres : affine les filtres.":"and # more: refine the filters.","et # autres":"and # more","et # autre":"and # more","# fichiers dans ce cours. Le bouton ⋯ d'un fichier permet de le déplacer (dans un autre dossier ou un autre cours) ou de le supprimer.":"# files in this course. The ⋯ button on a file lets you move it (to another folder or course) or delete it.","# fichier dans ce cours. Le bouton ⋯ d'un fichier permet de le déplacer (dans un autre dossier ou un autre cours) ou de le supprimer.":"# file in this course. The ⋯ button on a file lets you move it (to another folder or course) or delete it.","# fichiers":"# files","# fichier":"# file","#/# fait":"#/# done","#/# faits":"#/# done","Code (# caractères au moins)":"Code (at least # characters)","Dans # jours":"In # days","Dans # jour":"In # day","En retard de # jours":"# days late","En retard de # jour":"# day late","relance dans les # jours":"follow-up in the next # days","relances dans les # jours":"follow-ups in the next # days","▲ +# pb":"▲ +# bp","▼ −# pb":"▼ −# bp","(+# pb)":"(+# bp)","(−# pb)":"(−# bp)","(+# pb il y a un mois)":"(+# bp a month ago)","(−# pb il y a un mois)":"(−# bp a month ago)","+# pb":"+# bp","−# pb":"−# bp","# pb":"# bp","Sur # jour.":"Over # day.","Sur # jour, parmi # valeurs.":"Over # day, among # assets.","# valeurs":"# assets","# valeur":"# asset","# neurones reliés au hub, # mises à jour ces trois derniers jours.":"# neurons linked to the hub, # updated in the last three days.","# tours reliées au hub, # mises à jour ces trois derniers jours.":"# towers linked to the hub, # updated in the last three days.","# événements":"# events","# événement":"# event","Onglet #":"Tab #","# documents":"# documents","# document":"# document","# notes":"# notes","# note":"# note","# contacts":"# contacts","# contact":"# contact","# relances dans les # jours":"# follow-ups in the next # days","# relance dans les # jours":"# follow-up in the next # days","Networking : #/#.":"Networking: #/#.","# rendez-vous aujourd'hui.":"# appointments today.","examen J-#":"exam D-#","J-#":"D-#","Var. # jour":"# day change","# fichiers déposés":"# files uploaded","# fichier déposé":"# file uploaded","# fichiers déplacés":"# files moved","# fichier déplacé":"# file moved","Envoi # sur #…":"Uploading # of #…","Lecture # sur #…":"Reading # of #…","Envoi : # sur #. Garde l'application ouverte.":"Uploading: # of #. Keep the app open.","# fichiers rangés":"# files stored","# fichier rangé":"# file stored","# briefs dans la Bibliothèque":"# briefs in the Library","# brief dans la Bibliothèque":"# brief in the Library","# documents dans les cours":"# documents in courses","# document dans les cours":"# document in courses","# dans les projets":"# in projects","# dans Documents":"# in Documents","Ranger # fichiers":"Sort # files","Ranger # fichier":"Sort # file","Envoyer # fichiers":"Upload # files","Envoyer # fichier":"Upload # file","# opérations ajoutées":"# transactions added","# opération ajoutée":"# transaction added","# déjà présentes":"# already present","# déjà présente":"# already present","# choisies":"# chosen","# choisie":"# chosen","Masquer des valeurs (#)":"Hide assets (#)","Relances à faire (#)":"Follow-ups to do (#)","# heures":"# hours","# heure":"# hour","# minutes":"# minutes","Il y a # jours":"# days ago","(il y a # jours)":"(# days ago)","# ajoutés, # déjà présents mis à jour":"# added, # already present updated","# ajouté, # déjà présent mis à jour":"# added, # already present updated","Veille terminée : # nouvelles offres.":"Watch finished: # new offers.","Veille terminée : # nouvelle offre.":"Watch finished: # new offer.","# briefs ajoutés à la recherche":"# briefs added to search","# brief ajouté à la recherche":"# brief added to search","# actions sera reportée dans le tracker au prochain passage.":"# action will be copied to the tracker on the next run.","# actions seront reportées dans le tracker au prochain passage.":"# actions will be copied to the tracker on the next run.","US # ans":"US #y","Zone euro # ans":"Euro area #y","Taux US # ans":"US #-year rate","Zone euro AAA # ans":"Euro area AAA #-year","# pour toi":"# for you","nouvelles depuis ta dernière visite · # pour toi":"new since your last visit · # for you","nouvelle depuis ta dernière visite · # pour toi":"new since your last visit · # for you","taux à # ans":"#-year yield","taux à # an":"#-year yield","# ans":"#y","# an":"#y","# mois":"#m"};
const TRAD_EN_CTX = {"v-marche":{"Cours":"Price","Valeur":"Asset","Actions":"Equities","Graphique":"Chart"},"v-calendrier":{"Cours":"Classes","Pause":"Break"},"v-patrimoine":{"Valeur":"Value","Actions":"Equities","Jour":"Day"},"v-accueil":{"Valeur":"Value"}};
/* ============================================================
   17. Langue de l'interface (Réglages > Apparence). L'app est
       écrite en français ; dans une autre langue, chaque texte
       affiché est remplacé au moment où il apparaît, d'après un
       dictionnaire (textes fixes), des modèles avec nombres et
       quelques motifs. Les dates et les nombres suivent la langue.
       Tes données (titres, notes, contacts…) ne sont pas traduites.
       L'anglais est ici ; l'italien et le chinois simplifié sont
       dans i18n/it.js et i18n/zh.js, chargés dans <head> seulement
       quand ils sont choisis. S'ils manquent (hors ligne la toute
       première fois), l'app reste en français.
   ============================================================ */
const MOTIFS_EN = [
  [/^Brief du (.+)$/, (m, a) => `Brief of ${a}`], [/^jusqu'au (.+)$/, (m, a) => `until ${a}`],
  [/^Bonjour(?: (.+?))?\. (Pose une question ou cite un projet.+)$/, (m, n, r) => { const t = trCle(r); return t == null ? null : `Hi${n ? " " + n : ""}. ${t}`; }],
  [/^Cours (.+) et documents$/, (m, a) => `${a} courses and documents`], [/^Base de cours · (.+)$/, (m, a) => `Course base · ${a}`], [/^fourni par (.+)$/, (m, a) => `provided by ${a}`],
  [/^Ajouter aux favoris : (.+)$/, (m, a) => `Add to favourites: ${a}`], [/^Retirer des favoris : (.+)$/, (m, a) => `Remove from favourites: ${a}`],
  [/^Voir les briefs qui citent (.+)$/, (m, a) => `See briefs mentioning ${a}`], [/^Trouvée le (.+)$/, (m, a) => `Found on ${a}`], [/^Pour (.+)$/, (m, a) => `For ${a}`],
  [/^Ouvrir (?!le |la |les |dans |l')(.+\.[A-Za-z0-9]{2,5})$/, (m, a) => `Open ${a}`], [/^Actions sur le dossier (.+)$/, (m, a) => `Actions for folder ${a}`], [/^Actions sur (.+)$/, (m, a) => `Actions for ${a}`],
  [/^Déplacer le dossier « (.+) »$/, (m, a) => `Move folder "${a}"`], [/^Déplacer « (.+) »$/, (m, a) => `Move "${a}"`], [/^Dossier « (.+) »$/, (m, a) => `Folder "${a}"`], [/^Importer « (.+) »$/, (m, a) => `Import "${a}"`],
  [/^Monter (.+)$/, (m, a) => `Move ${tr1(a)} up`], [/^Descendre (.+)$/, (m, a) => `Move ${tr1(a)} down`],
  [/^(.+), (\d+) événements?$/, (m, d, n) => `${d}, ${n} event${+n === 1 ? "" : "s"}`], [/^(.+) \((\d+)\)$/, (m, a, n) => { const t = trCle(a); return t == null ? null : `${t} (${n})`; }],
  [/^(\d+) contacts? chez (.+)$/, (m, n, s) => `${n} contact${+n === 1 ? "" : "s"} at ${s}`], [/^examen le (.+?)(?: à (.+))?$/, (m, d, h) => `exam on ${d}${h ? " at " + h : ""}`],
  [/^Mis à jour (.+)$/, (m, a) => `Updated ${a}`], [/^mis à jour le (.+)$/, (m, a) => `updated on ${a}`], [/^Marché : (.+)$/, (m, a) => `Markets: ${tr1(a)}`], [/^au (.+)$/, (m, a) => `as of ${a}`],
  [/^Positions au (.+), d'après ton dernier relevé\.$/, (m, a) => `Positions as of ${a}, from your latest statement.`], [/^Dernière mise à jour : (.+)$/, (m, a) => `Last update: ${a}`],
  [/^Cours du (.+?)(?: à (\d{1,2}:\d{2}))? \(heure locale de la place\)$/, (m, a, h) => `Price on ${a}${h ? " at " + h : ""} (local market time)`], [/^(.*\d.*) à (\d{1,2}:\d{2})$/, (m, a, h) => `${a} at ${h}`], [/^· (.+)$/, (m, a) => `· ${tr1(a)}`], [/^Sur (.+?)(?:, parmi (\d+) valeurs)?\.$/, (m, p, n) => `Over ${tr1(p)}${n ? `, among ${n} assets` : ""}.`],
  [/^depuis le (.+)$/, (m, a) => `since ${a}`], [/^du (.+) au (.+)$/, (m, a, b) => `from ${a} to ${b}`], [/^Rappel : (.+)$/, (m, a) => `Reminder: ${tr1(a)}`], [/^Examen : (.+)$/, (m, a) => `Exam: ${a}`],
  [/^Relance : (.+)$/, (m, a) => `Follow-up: ${a}`], [/^Réseau : (.+)$/, (m, a) => `Network: ${a}`], [/^Fait : (.+)$/, (m, a) => `Done: ${tr1(a)}`], [/^À faire : (.+)$/, (m, a) => `To do: ${tr1(a)}`],
  [/^Checklist du (.+)$/, (m, a) => `Checklist of ${a}`], [/^checklist du (.+)$/, (m, a) => `checklist of ${a}`], [/^prochaine échéance : (.+)$/, (m, a) => `next deadline: ${a}`],
  [/^Jeton « Hub robot » \(droit Actions sur (.+)\)$/, (m, a) => `"Hub robot" token (Actions permission on ${a})`],
  [/^Le dépôt du bot \((.+)\) est privé : le hub a besoin d'un jeton qui peut le lire\. Le plus simple : ajouter ce dépôt à ton jeton « Hub robot »\.$/, (m, a) => `The bot's repository (${a}) is private: the hub needs a token that can read it. The simplest: add this repository to your "Hub robot" token.`],
  [/^Ajouté à « (.+) »$/, (m, a) => `Added to "${a}"`], [/^Supprimer la page « (.+) » \? Les valeurs et tes favoris ne sont pas touchés\.$/, (m, a) => `Delete the page "${a}"? Assets and your favourites are not affected.`],
  [/^Supprimer définitivement « (.+) » du dépôt \?$/, (m, a) => `Permanently delete "${a}" from the repository?`], [/^Supprimer « (.+) », ses opérations et ses positions \?$/, (m, a) => `Delete "${a}", its transactions and its positions?`],
  [/^Ranger aussi dans « (.+) » toutes les opérations dont le libellé contient « (.+) » \?$/, (m, a, b) => `Also file under "${tr1(a)}" every transaction whose description contains "${b}"?`],
  [/^« (.+) » : format non reconnu \(CSV, OFX ou relevé Interactive Brokers\)$/, (m, a) => `"${a}": format not recognised (CSV, OFX or Interactive Brokers statement)`],
  [/^Lecture impossible de « (.+) » : (.+)$/, (m, a, b) => `Could not read "${a}": ${b}`], [/^« (.+) » dépasse 50 Mo : dépose-le plutôt sur ton Drive et colle son lien\.$/, (m, a) => `"${a}" is over 50 MB: put it on your Drive instead and paste its link.`],
  [/^« (.+) » a été modifié sur un autre appareil\. OK : garder la version de cet appareil\. Annuler : prendre l'autre version \(tes dernières modifications ici seront perdues\)\.$/, (m, a) => `"${tr1(a)}" was changed on another device. OK: keep this device's version. Cancel: take the other version (your latest changes here will be lost).`],
  [/^Cette fiche porte l'identifiant « (.+) » et non « (.+) »\. L'appliquer quand même \?$/, (m, a, b) => `This card has the ID "${a}", not "${b}". Apply it anyway?`],
  [/^(.+)\.json téléchargé \(copie de sauvegarde\)$/, (m, a) => `${a}.json downloaded (backup copy)`], [/^Ouvrir le projet Claude « (.+) »$/, (m, a) => `Open the Claude project "${a}"`], [/^Ouvrir le projet Claude (.+)$/, (m, a) => `Open the Claude project ${a}`],
  [/^(\d+) — Univers$/, (m, n) => `${n} — Universe`], [/^Message copié : colle-le dans (.+)$/, (m, a) => `Message copied: paste it into ${tr1(a)}`], [/^Envoi (\d+)\/(\d+) : (.+)$/, (m, a, b, c) => `Uploading ${a}/${b}: ${c}`],
  [/^(\d+) opérations? ajoutées? · (\d+) déjà présentes?$/, (m, a, b) => `${a} transaction${+a === 1 ? "" : "s"} added · ${b} already present`],
  [/^Cours · (.+)$/, (m, a) => `Course · ${a}`], [/^Projet · (.+)$/, (m, a) => `Project · ${a}`], [/^Documents › (.+)$/, (m, a) => `Documents › ${a}`],
  [/^(.+), (projet Claude|outil|site|bot)$/, (m, a, t) => `${a}, ${tr1(t)}`], [/^Il y a (.+)$/, (m, a) => `${a} ago`], [/^il y a (.+)$/, (m, a) => `${a} ago`]
];
const LANGUES = Object.assign({ en: { dico: TRAD_EN, num: TRAD_EN_NUM, ctx: TRAD_EN_CTX, motifs: MOTIFS_EN, loc: "en-GB", dec: ".", html: "en", mo: " MB", ko: " kB", sep: " " } }, window.TRAD_LANGUES || {});
for (const [l, N] of Object.entries(window.TRAD_NEUF || {})) { // les textes de la nouvelle interface (i18n/neuf-*.js) ; dans un motif, chaque $1, $2 est traduit à son tour
  const L = LANGUES[l]; if (L) Object.assign(L, { dico: { ...N.dico, ...L.dico }, num: { ...N.num, ...L.num }, ctx: Object.fromEntries([...new Set([...Object.keys(N.ctx || {}), ...Object.keys(L.ctx || {})])].map(v => [v, { ...N.ctx?.[v], ...L.ctx?.[v] }])), motifs: [...N.motifs.map(([re, s]) => [new RegExp(re), (m, ...g) => s.replace(/\$(\d)/g, (_, i) => tr1(g[i - 1] ?? ""))]), ...(L.motifs || [])] });
}
const LANGUE = () => LANGUES[R.langue] ? R.langue : "fr";
const LG = () => LANGUES[LANGUE()] || {};
const LOC = () => LG().loc || "fr-FR";
const DEC = () => LG().dec || ",";
const tr1 = t => trCle(t) ?? t;
function trCle(k, vue) {
  if (!/[A-Za-zÀ-ÿ]/.test(k)) return null;
  const bord = k.match(/^(· )?(.*?)( ·)?$/); if ((bord[1] || bord[3]) && bord[2]) { const r = trCle(bord[2], vue); return r == null ? null : (bord[1] || "") + r + (bord[3] || ""); }
  const L = LG(); if (!L.dico) return null;
  if (vue && L.ctx?.[vue]?.[k] != null) return L.ctx[vue][k];
  if (L.dico[k] != null) return L.dico[k];
  const nums = k.match(/\d+(?:[.,]\d+)?/g);
  if (nums) { const e = L.num?.[k.replace(/\d+(?:[.,]\d+)?/g, "#")]; if (e != null) { let i = 0; return e.replace(/#/g, () => nums[i++] ?? ""); } }
  for (const [re, f] of L.motifs || []) { const m = k.match(re); if (m) { const r = f(...m); if (r != null) return r; } }
  if (k.includes(" · ")) { const P = k.split(" · "), Q = P.map(p => p ? trCle(p, vue) ?? p : p); if (Q.some((q, i) => q !== P[i])) return Q.join(" · "); }
  if (/[.!?] \S/.test(k)) { const P = k.split(/(?<=[.!?]) (?=\S)/), Q = P.map(p => trCle(p, vue) ?? p); if (Q.some((q, i) => q !== P[i])) return Q.join(L.sep ?? " "); }
  return null;
}
function trTexte(t, vue) {
  if (LANGUE() === "fr" || !t) return t;
  const k = String(t).replace(/\s+/g, " ").trim(); if (!k) return t;
  const r = trCle(k, vue); if (r == null || r === k) return t;
  return String(t).match(/^\s*/)[0] + r + String(t).match(/\s*$/)[0];
}
const ATTRS_TR = ["placeholder", "title", "aria-label", "alt"];
const horsTr = el => el.closest("[translate=no],textarea,script,style,.visu-texte,.lsite,.site>.ap"); // le nom et l'adresse d'un site restent tels quels
const vueOuverte = () => { try { return "v-" + S.vue; } catch { return ""; } }; // S n'existe pas encore au tout premier passage
const VUES_TR = { "v-cal": "v-calendrier", Patrimoine: "v-patrimoine" }; // les écrans de la nouvelle interface qui portent un autre nom
const vueTr = el => { const v = el.closest(".vue,.page"), k = v?.id || v?.getAttribute("aria-label"); return VUES_TR[k] || k || (el.closest("#dlg,#fiche") ? vueOuverte() : ""); }; // les fenêtres prennent le sens de la vue ouverte
const horsTrAttr = el => el.closest("[translate=no],script,style");
function trNoeudTexte(n) {
  const p = n.parentElement; if (!p || horsTr(p)) return;
  const t = trTexte(n.data, vueTr(p)); if (t === n.data) return;
  if (p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent); // la valeur du choix reste la même (en français)
  n.data = t;
}
function trAttributs(el) { if (horsTrAttr(el) || el.matches(".page")) return; const vue = vueTr(el); for (const a of ATTRS_TR) { const v = el.getAttribute(a); if (v) { const t = trTexte(v, vue); if (t !== v) el.setAttribute(a, t); } } }
function traduireNoeud(racine) {
  if (racine.nodeType === 3) return trNoeudTexte(racine);
  if (racine.nodeType !== 1) return;
  trAttributs(racine); if (horsTr(racine)) return;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeType === 1 && n.matches("[translate=no],textarea,script,style,.visu-texte") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? trNoeudTexte(n) : trAttributs(n);
  racine.querySelectorAll("textarea[placeholder]").forEach(trAttributs);
}
const SUIVI_TR = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS_TR };
const obsTr = new MutationObserver(M => { for (const m of M) { if (m.type === "characterData") trNoeudTexte(m.target); else if (m.type === "attributes") trAttributs(m.target); else m.addedNodes.forEach(traduireNoeud); } });
function appliquerLangue() {
  document.documentElement.lang = LG().html || "fr"; obsTr.disconnect();
  if (LANGUE() === "fr") return;
  traduireNoeud(document.body); obsTr.observe(document.body, SUIVI_TR);
}
const suivreLangue = racine => { if (LANGUE() === "fr") return; [...racine.children].forEach(traduireNoeud); obsTr.observe(racine, SUIVI_TR); }; // la nouvelle interface vit dans un arbre isolé, que l'observation de la page ne voit pas
for (const f of ["alert", "confirm", "prompt"]) { const o = window[f].bind(window); window[f] = (m, ...r) => o(LANGUE() === "fr" ? m : trTexte(String(m ?? "")), ...r); }
appliquerLangue();

/* ============================================================
   3. Coffre : chiffrement AES-GCM 256, clé dérivée de la
      passphrase par PBKDF2-SHA256 (600 000 itérations).
      Tout se passe dans le navigateur (Web Crypto).
   ============================================================ */
const ITER = 600000;
const b64 = buf => { let s = ""; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const d64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const cles = new Map(); // cache des clés dérivées (une dérivation coûte environ 0,3 s)
async function cle(pass, selB64, iter) {
  const k = b64(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pass + "|" + selB64 + "|" + iter))); // empreinte : le code n'est pas gardé en clair
  if (!cles.has(k)) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
    cles.set(k, await crypto.subtle.deriveKey({ name: "PBKDF2", salt: d64(selB64), iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]));
  }
  return cles.get(k);
}
let selSession = null;
async function chiffrer(obj, pass) {
  selSession ??= b64(crypto.getRandomValues(new Uint8Array(16)));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await cle(pass, selSession, ITER), new TextEncoder().encode(JSON.stringify(obj)));
  return { hub_chiffre: 1, algo: "AES-GCM-256", kdf: "PBKDF2-SHA256", iterations: ITER, sel: selSession, iv: b64(iv), donnees: b64(ct) };
}
async function dechiffrer(env, pass) {
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: d64(env.iv) }, await cle(pass, env.sel, env.iterations || ITER), d64(env.donnees));
  return JSON.parse(new TextDecoder().decode(pt));
}
const estChiffre = o => !!(o && o.hub_chiffre && o.donnees);

/* Cache de l'appareil chiffré : copie des données (hors ligne) et modifications pas encore envoyées,
   chiffrées en AES-GCM avec une clé dérivée du code et d'un sel propre à l'appareil. Appareil
   verrouillé : aucune clé, rien n'est lu ni écrit. Les écritures d'une même clé passent dans une
   file, pour qu'un brouillon effacé ne soit jamais réécrit par un chiffrement encore en cours. */
const CACHE = { cle: null, files: {} };
const cleDeCache = k => /^hub\.(cache\.(?!patrimoine$)|brouillon\.)/.test(k || ""); // le patrimoine a déjà son propre chiffrement
const clesLocales = filtre => { const L = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (filtre(k)) L.push(k); } } catch {} return L; };
async function cleCache(code) {
  let sel = LS.lire("hub.sel_local", null);
  if (!sel) { sel = b64(crypto.getRandomValues(new Uint8Array(16))); LS.ecrire("hub.sel_local", sel); }
  return cle(code, sel, ITER);
}
const fileCache = (k, op) => (CACHE.files[k] = (CACHE.files[k] || Promise.resolve()).then(op).catch(() => {}));
const marque = k => { try { return /"iv":"([^"]+)"/.exec((localStorage.getItem(k) || "").slice(0, 80))?.[1] || ""; } catch { return ""; } }; // change à chaque écriture : dit si c'est encore la même
function cacheEcrire(k, v, petit) { // petit : ce qu'on garde si « v » ne tient pas sur l'appareil
  const cleActuelle = CACHE.cle, textes = [v, petit].filter(x => x !== undefined).map(x => JSON.stringify(x)); // copie figée tout de suite : D[n] continue de changer
  return fileCache(k, async () => {
    if (!cleActuelle) return LS.oter(k);
    for (const texte of textes) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cleActuelle, new TextEncoder().encode(texte));
      LS.ecrire(k, { hub_cache: 1, iv: b64(iv), donnees: b64(ct) }); if (marque(k) === b64(iv)) return;
    }
  });
}
const cacheOter = k => fileCache(k, () => LS.oter(k));
async function cacheLire(k, defaut) {
  await CACHE.files[k];
  const o = LS.lire(k, null);
  if (!o?.hub_cache || !CACHE.cle) return defaut;
  try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: d64(o.iv) }, CACHE.cle, d64(o.donnees)))); } catch { return defaut; }
}
const attendreCache = () => Promise.all(Object.values(CACHE.files));
// Première ouverture de cette version : les anciennes copies en clair sont effacées (les brouillons
// en clair, eux, sont rechiffrés juste après le déverrouillage pour ne perdre aucune modification)
clesLocales(k => cleDeCache(k) && k.startsWith("hub.cache.")).forEach(k => { if (!LS.lire(k, null)?.hub_cache) LS.oter(k); });
LS.oter("hub.pave");
async function migrerBrouillonsClairs() {
  for (const k of clesLocales(k => cleDeCache(k) && k.startsWith("hub.brouillon."))) { const v = LS.lire(k, null); if (v && !v.hub_cache) await cacheEcrire(k, v); }
}
// Nouveau code : les brouillons sont relus avec l'ancienne clé et réécrits avec la nouvelle ; les copies sont abandonnées
async function changerCleCache(nouvelle) {
  const garder = {};
  for (const k of clesLocales(k => cleDeCache(k) && k.startsWith("hub.brouillon."))) { const brut = LS.lire(k, null); garder[k] = brut && !brut.hub_cache ? brut : await cacheLire(k, null); } // en clair (ancienne version) ou chiffré avec l'ancienne clé
  await attendreCache();
  clesLocales(cleDeCache).forEach(k => LS.oter(k));
  CACHE.cle = nouvelle;
  for (const [k, v] of Object.entries(garder)) if (v) await cacheEcrire(k, v);
}
/* Code de protection : obligatoire, 12 caractères au minimum, pas seulement des chiffres */
const codeFort = c => String(c || "").length >= 12 && !/^\d+$/.test(c);
const MSG_CODE = "Le code doit faire au moins 12 caractères et ne pas contenir que des chiffres (une courte phrase convient).";

/* ============================================================
   4. Données.
      Privées (fiches, contacts, cours, briefs, documents) : dans
      ton dépôt GitHub privé, lues et écrites avec ton jeton
      personnel. Le jeton reste dans ce navigateur, jamais dans le
      code. Publiques (marché, cartes) : fichiers du dépôt de l'app.
   ============================================================ */
const JEUX = {
  projects: { prive: true, vide: () => ({ version: 1, projets: [] }), nom: "Fiches projets" },
  networking: { prive: true, vide: () => ({ version: 1, contacts: [], modeles: [] }), nom: "Carnet réseau" },
  courses: { prive: true, vide: () => ({ version: 1, cours: [] }), nom: "Base de cours" },
  calendrier: { prive: true, vide: () => ({ version: 1, evenements: [], categories: [] }), nom: "Calendrier" },
  "morning-brief": { prive: true, vide: () => ({ version: 1, briefs: [] }), nom: "Morning brief" },
  "briefs-articles": { prive: true, vide: () => ({ version: 1, briefs: {} }), nom: "Briefs : articles et couvertures" },
  offres: { prive: true, vide: () => ({ version: 1, suivi: {} }), nom: "Offres : ton suivi" },
  "marche-perso": { prive: true, vide: () => ({ version: 1, favoris: [], pages: [] }), nom: "Marché : favoris et pages" },
  market: { prive: false, vide: () => ({ tickers: [] }), nom: "Marché" },
  heatmap: { prive: false, vide: () => ({ indices: [] }), nom: "Cartes de marché" },
  profil: { prive: true, vide: () => ({ version: 1 }), nom: "Profil" },
  annuaire: { prive: true, vide: () => ({ version: 1, fiches: {} }), nom: "Annuaire : tes ajouts" },
  // tenu par le robot linkedin.yml de Hub_data : l'app le lit, ne l'écrit jamais
  linkedin: { prive: true, vide: () => ({ version: 1, contacts: {}, nouveautes: [], offres_linkedin: [] }), nom: "LinkedIn (lecture seule)" }
};
const D = {};      // données en mémoire
const M = {};      // état de chaque jeu : source, attente d'envoi, erreur
const S = { demo: false, vue: "accueil", projet: null };
/* Profil : prénom, école, dépôts liés. Il vit dans le dépôt privé (data/profil.json) : sans dépôt,
   l'app reste neutre et ne montre rien de personnel. La dernière copie est gardée sur l'appareil
   pour afficher le prénom dès l'ouverture. */
const PROFIL = () => D.profil || {}; // plus de copie en clair : le prénom s'affiche après le déverrouillage
const prenom = () => String(PROFIL().prenom || "").trim();
const ecole = () => String(PROFIL().ecole || "").trim();
const importSkema = () => PROFIL().import_edt === "skema";
function appliquerProfil() {
  const p = prenom(), z = $("#marque-sous");
  if (z) z.innerHTML = p ? `<span translate="no">${esc(p)}</span> · place financière` : "place financière";
  document.title = p ? `Hub · ${p}` : "Hub";
}
appliquerProfil();

/* Accès au dépôt privé par l'API de GitHub */
const GH = {
  jeton: null, cfg: LS.lire("hub.depot", null), shas: {},
  get pret() { return !!(GH.jeton && GH.cfg); },
  u: p => "contents/" + p.split("/").map(encodeURIComponent).join("/"),
  ref: () => "?ref=" + encodeURIComponent(GH.cfg.branche || "main"),
  async api(chemin, o = {}) {
    let r;
    try { r = await fetch(`https://api.github.com/repos/${o.depot || GH.cfg.proprietaire + "/" + GH.cfg.depot}${chemin ? "/" + chemin : ""}`, { method: o.methode || "GET", cache: "no-store", headers: { Authorization: "Bearer " + (o.jeton || GH.jeton), Accept: o.brut ? "application/vnd.github.raw+json" : "application/vnd.github+json" }, body: o.corps ? JSON.stringify(o.corps) : undefined, signal: o.delai ? AbortSignal.timeout?.(o.delai) : undefined }); }
    catch { const e = new Error("Pas de connexion"); e.status = 0; throw e; }
    if (!r.ok) { const e = new Error({ 401: "Jeton refusé ou expiré", 403: "Accès refusé par GitHub (droits du jeton ou quota)", 404: "Introuvable", 409: "Fichier modifié ailleurs", 422: "Fichier modifié ailleurs" }[r.status] || "Erreur GitHub " + r.status); e.status = r.status; throw e; }
    return r;
  },
  async lire(p, delai) { // renvoie { sha, texte } ou null si le fichier n'existe pas encore ; delai : au milieu d'un envoi, on n'attend pas sans fin
    let m; try { m = await (await GH.api(GH.u(p) + GH.ref(), { delai })).json(); } catch (e) { if (e.status === 404) return null; throw e; }
    const texte = m.content ? new TextDecoder().decode(d64(m.content.replace(/\s/g, ""))) : await (await GH.api(GH.u(p) + GH.ref(), { brut: true, delai })).text();
    return { sha: m.sha, texte };
  },
  // Sans réponse au bout de 45 s (plus pour un gros fichier), l'envoi est abandonné et repartira : tant qu'il dure, l'app ne se verrouille pas
  async ecrire(p, contenuB64, sha, message) { return (await (await GH.api(GH.u(p), { methode: "PUT", delai: 45e3 + contenuB64.length / 20, corps: { message, content: contenuB64, sha: sha || undefined, branch: GH.cfg.branche || "main" } })).json()).content.sha; },
  async lister(dossier) { try { const r = await (await GH.api(GH.u(dossier) + GH.ref())).json(); return Array.isArray(r) ? r : []; } catch (e) { if (e.status === 404) return []; throw e; } },
  async supprimer(p, sha) { await GH.api(GH.u(p), { methode: "DELETE", corps: { message: `Hub : suppression de ${p}`, sha, branch: GH.cfg.branche || "main" } }); }
};

/* Fusion à trois versions : « depart » (la dernière version commune aux deux appareils), « ici » (cet appareil) et
   « labas » (le dépôt). Ce qui n'a changé que d'un côté est repris tel quel ; un ajout n'est jamais perdu, d'un côté comme
   de l'autre ; une fiche supprimée d'un côté et modifiée de l'autre est gardée. Si la même case a changé des deux côtés,
   la version de cet appareil l'emporte ; une note, elle, est réunie ligne par ligne : ce que chacun a écrit reste.
   Les listes sont comparées fiche par fiche (id), pas en bloc. k : le nom de la case comparée. */
const pareil = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const estObjet = x => !!x && typeof x === "object" && !Array.isArray(x);
const CLES_LISTE = ["id", "chemin", "symbole", "date"];
function cleListe(...listes) { // le champ qui identifie chaque élément sans doublon ; à défaut, son contenu entier
  const k = CLES_LISTE.find(c => listes.every(L => L.every(x => estObjet(x) && x[c] != null && x[c] !== "") && new Set(L.map(x => String(x[c]))).size === L.length));
  return k ? x => String(x[k]) : x => JSON.stringify(x);
}
const NOTES = /^(notes?|notes_dates|bilan|texte|contenu)$/;
const lignesNote = t => { const n = new Map(); return t ? String(t).split("\n").map(x => { n.set(x, (n.get(x) || 0) + 1); return x + "\0" + n.get(x); }) : []; }; // deux lignes pareilles restent deux lignes
function fusion(depart, ici, labas, k) {
  if (pareil(ici, labas) || pareil(labas, depart)) return estObjet(ici) ? { ...ici } : ici; // une copie : celui qui appelle vide « ici » avant d'y ranger le résultat
  if (pareil(ici, depart)) return labas;
  if (ici === undefined || labas === undefined) return ici ?? labas; // supprimé d'un côté, modifié de l'autre : on garde
  if (Array.isArray(ici) && Array.isArray(labas)) {
    const dep = Array.isArray(depart) ? depart : [], cle = cleListe(dep, ici, labas), carte = L => new Map(L.map(x => [cle(x), x]));
    const A = carte(dep), I = carte(ici), B = carte(labas), reste = new Map();
    for (const k of new Set([...B.keys(), ...I.keys()])) { const v = fusion(A.get(k), I.get(k), B.get(k)); if (v !== undefined) reste.set(k, v); }
    // Ordre : celui de l'appareil qui a déplacé des éléments (sinon celui du dépôt) ; les ajouts de l'autre suivent leur voisin
    const commun = L => [...L.keys()].filter(k => A.has(k) && I.has(k) && B.has(k)).join("\n"), [un, deux] = commun(I) !== commun(A) ? [I, B] : [B, I];
    const ordre = [...un.keys()]; [...deux.keys()].forEach((k, i, T) => { if (!un.has(k)) ordre.splice(i ? ordre.indexOf(T[i - 1]) + 1 : 0, 0, k); });
    return ordre.filter(k => reste.has(k)).map(k => reste.get(k));
  }
  if (estObjet(ici) && estObjet(labas)) {
    if (Array.isArray(ici.art) && Array.isArray(labas.art)) return ici.e !== labas.e ? (ici.e ? labas : ici) : pareil(ici.s, depart?.s) ? labas : ici; // l'index d'un brief : pris en entier, sinon chaque article s'y trouverait deux fois
    const dep = estObjet(depart) ? depart : {}, o = {};
    for (const c of new Set([...Object.keys(labas), ...Object.keys(ici)])) { const v = fusion(dep[c], ici[c], labas[c], /^\d{4}-\d\d-\d\d$/.test(c) ? k : c); if (v !== undefined) o[c] = v; } // « bilan » et « notes_dates » : une note par jour
    return o;
  }
  if (NOTES.test(k) && typeof ici === "string" && typeof labas === "string") return fusion(lignesNote(depart), lignesNote(ici), lignesNote(labas)).map(x => x.replace(/\0\d+$/, "")).join("\n");
  const horodate = x => typeof x === "string" && /^\d{4}-\d\d-\d\dT\d\d:/.test(x); // « mis à jour le » : la date la plus récente
  return horodate(ici) && horodate(labas) && labas > ici ? labas : ici;
}
/* Range « neuf » dans les objets déjà en place, sans les remplacer : un formulaire ouvert sur une fiche écrit toujours dans la bonne */
function verser(vieux, neuf) {
  if (vieux === neuf || !vieux || !neuf || typeof vieux !== "object" || typeof neuf !== "object" || Array.isArray(vieux) !== Array.isArray(neuf)) return neuf;
  if (Array.isArray(neuf)) {
    const cle = cleListe(vieux, neuf), V = new Map(vieux.map(x => [cle(x), x])), L = neuf.map(x => { const k = cle(x), v = V.get(k); V.delete(k); return verser(v, x); });
    vieux.length = 0; L.forEach(x => vieux.push(x)); return vieux;
  }
  const V = { ...vieux }, N = Object.entries(neuf); Object.keys(vieux).forEach(k => { delete vieux[k]; }); for (const [k, v] of N) vieux[k] = verser(V[k], v); return vieux;
}
// Un fichier que la routine du matin écrit aussi a sa propre façon de réunir (interface/pont) ; au moindre souci, la règle générale
const reunir = (n, ...V) => { try { return (PONT.fusions[n] || fusion)(...V); } catch { return fusion(...V); } };
const minuteries = {}, MODIFS = {}, ENVOIS = {}; // par jeu : l'envoi programmé, le nombre de saisies, d'envois aboutis
const DEPART = {}; // par jeu : le texte de la dernière version commune avec le dépôt
const COPIE = {}; // par jeu : la marque de la copie gardée ici, quand elle est cette version de départ
const garderCopieJeu = (n, d) => { COPIE[n] = ""; return cacheEcrire("hub.cache." + n, d).then(() => { COPIE[n] = marque("hub.cache." + n); }); };
/* Le brouillon : ce qui n'est pas encore envoyé. Il part de la copie gardée ici ; si elle a changé (l'app est aussi ouverte
   dans un autre onglet, qui a enregistré), sa version de départ est gardée avec lui. */
function garderBrouillon(n, d) {
  const b = { t: Date.now(), d, v: COPIE[n] || "" }, seul = !DEPART[n] || (b.v && b.v === marque("hub.cache." + n));
  return seul ? cacheEcrire("hub.brouillon." + n, b) : cacheEcrire("hub.brouillon." + n, { ...b, de: DEPART[n] }, b);
}
const departDe = (n, br, copie) => br?.de ? JSON.parse(br.de) : br?.v && br.v !== marque("hub.cache." + n) ? null : copie; // null : on ne sait plus, la réunion garde alors tout
/* Réunit les modifications de cet appareil et la version du dépôt. Le résultat est d'abord gardé comme « à envoyer », puis
   la copie de départ est remplacée : une coupure entre les deux ne perd rien. */
async function garderReunion(n, d, labas) {
  const copie = JSON.parse(DEPART[n] = JSON.stringify(labas)); COPIE[n] = ""; // à part : « labas » est maintenant à l'écran, et peut changer pendant ces écritures
  await garderBrouillon(n, d); await garderCopieJeu(n, copie);
}

/* Les données d'un fichier du dépôt ; null s'il est vide. Illisible (coupé, mal écrit) : une erreur, pour ne jamais l'écraser. */
function lisible(texte) {
  if (!texte.trim()) return null; let d; try { d = JSON.parse(texte); } catch {}
  if (!estObjet(d)) throw new Error("Fichier illisible dans le dépôt"); return d;
}

async function recuperer(chemin) {
  try { const r = await fetch(chemin, { cache: "no-store" }); if (!r.ok) return null; return await r.json(); } catch { return null; }
}
async function charger() {
  const c = GH.cfg;
  if (c?.jetonChiffre && !GH.jeton) { afficherVerrou("f-verrou"); return; } // jeton protégé par un code
  if (c?.jeton && !GH.jeton) { // ancien réglage sans code : le code est désormais obligatoire
    GH.jeton = c.jeton; const rb = LS.lire("hub.robot", null); GH.jetonRobot = rb?.jeton || null;
    afficherVerrou("f-code", null); return;
  }
  S.demo = !GH.pret;
  if (await ouvrirCopie()) { demarrer(); await mettreAJour(); return; }
  await Promise.all(Object.keys(JEUX).map(chargerJeu));
  demarrer();
}
/* Relit tout le dépôt derrière l'écran déjà affiché, et ne refait l'interface que si quelque chose a changé */
async function mettreAJour() {
  const trace = () => Object.keys(JEUX).map(n => JEUX[n].prive ? JSON.stringify(D[n]) : D[n]?.derniere_maj), avant = trace();
  ACTU.en = true; rendreNav();
  try { await Promise.all(Object.keys(JEUX).map(chargerJeu)); } finally { ACTU.en = false; }
  rendreNav(); const apres = trace(); if (apres.some((x, i) => x !== avant[i])) { appliquerProfil(); NEUF.relire(); }
}
/* Ouverture immédiate : si cet appareil a déjà la copie (chiffrée) de tout, l'app s'ouvre dessus, puis se met à jour.
   Une modification pas encore envoyée est dans son brouillon : c'est lui qui s'affiche. */
async function ouvrirCopie() {
  if (!GH.pret || !NEUF.actif()) return false;
  const P = Object.keys(JEUX).filter(n => JEUX[n].prive), L = await Promise.all(P.map(async n => { const br = await cacheLire("hub.brouillon." + n, null), c = await cacheLire("hub.cache." + n, null); return [n, br, c]; }));
  if (!L.some(x => x[2]) || !L.find(x => x[0] === "calendrier")?.[2]) return false; // première fois sur cet appareil
  for (const [n, br, c] of L) {
    const d = br ? br.d : c; M[n] = { source: d ? "copie gardée sur cet appareil" : "absent", attente: !!br, erreur: "" }; const de = departDe(n, br, c); if (de) DEPART[n] = JSON.stringify(de); if (c && de === c) COPIE[n] = marque("hub.cache." + n);
    D[n] = Object.assign(JEUX[n].vide(), d && typeof d === "object" && !Array.isArray(d) ? d : {});
  }
  for (const n of Object.keys(JEUX).filter(n => !JEUX[n].prive)) {
    let d = null; try { d = await (await caches.match(`data/${n}.json`, { ignoreSearch: true }))?.json(); } catch {}
    if (!d) { await chargerJeu(n); continue; } // pas encore copié sur cet appareil
    M[n] = { source: "copie gardée sur cet appareil", attente: false, erreur: "" }; D[n] = Object.assign(JEUX[n].vide(), d); if (n === "market") normaliserMarche(D[n]);
  }
  return true;
}
async function chargerJeu(n) {
  const J = JEUX[n], saisies = MODIFS[n], envois = ENVOIS[n]; let d = null; M[n] = { source: "absent", attente: false, erreur: "" };
  if (!J.prive) { d = await lireMarcheFrais(n); if (d) M[n].source = "dépôt de l'app (lecture directe)"; else { d = await recuperer(`data/${n}.json`); M[n].source = d ? "site de l'app" : "absent"; } if (!d && S.demo && DEMO?.[n]) { d = DEMO[n]; M[n].source = "démo"; } if (!d && D[n]) return void (M[n].source = "dernière lecture"); } // hors ligne : « Actualiser » ne doit pas vider le marché
  else if (GH.pret) {
    const br = await cacheLire("hub.brouillon." + n, null), copie = await cacheLire("hub.cache." + n, null); // modifications pas encore envoyées, et la version dont elles partent
    let r = null, labas = null, echec = null;
    try {
      r = await GH.lire(`data/${n}.json`); if (r) labas = lisible(r.texte); else await GH.api(""); // « introuvable » : un fichier jamais créé, ou un jeton qui n'a plus accès à rien ?
      if (!labas && (r || copie || DEPART[n])) { if (!r) delete GH.shas[n]; throw new Error(`Fichier ${r ? "vide" : "absent"} dans le dépôt`); } // il existait : on garde la copie d'ici, la prochaine modification l'y remet en entier
    } catch (e) { echec = e; }
    // À partir d'ici, plus aucune attente : une saisie ne peut pas se glisser entre la réunion et ce qui s'affiche
    if (ENVOIS[n] !== envois) { M[n].source = "dépôt privé"; return; } // un envoi a abouti pendant la lecture : l'écran est plus à jour que ce qu'on vient de lire
    const modif = !!br || MODIFS[n] !== saisies, ici = D[n] || br?.d, base = D[n] ? DEPART[n] && JSON.parse(DEPART[n]) : departDe(n, br, copie);
    if (labas) {
      GH.shas[n] = r.sha; M[n].source = "dépôt privé";
      if (modif && ici) { d = reunir(n, base ?? undefined, ici, labas); garderReunion(n, d, labas); } else { d = labas; DEPART[n] = JSON.stringify(labas); garderCopieJeu(n, labas); }
    } else if (!echec) { M[n].source = "nouveau fichier"; if (modif) d = ici; }
    else { M[n].erreur = echec.message; d = ici || copie; M[n].source = d ? "copie gardée sur cet appareil" : "absent"; if (base && !DEPART[n]) { DEPART[n] = JSON.stringify(base); if (base === copie) COPIE[n] = marque("hub.cache." + n); } } // hors ligne : dernière copie connue
    if (modif) { M[n].attente = true; clearTimeout(minuteries[n]); minuteries[n] = setTimeout(() => envoyer(n), 1500); }
  } else { d = DEMO?.[n] || null; M[n].source = d ? "démo" : "absent"; if (d && n === "networking" && d.jour) { d = JSON.parse(JSON.stringify(d)); const a = isoJour(new Date()), b = new Date(); b.setDate(b.getDate() + 1); d.jour.date = a; d.jour.actions.forEach((x, k) => { x.echeance_iso = k < 2 ? a : isoJour(b); }); } }
  const neuf = Object.assign(J.vide(), estObjet(d) ? d : {}); D[n] = J.prive && D[n] ? verser(D[n], neuf) : neuf;
  if (n === "market") normaliserMarche(D[n]);
  if (n === "marche-perso" && !GH.pret) Object.assign(D[n], LS.lire("hub.marche-perso", {})); // démonstration : favoris et pages gardés sur cet appareil
}
/* Code retenu par le navigateur : l'app ne garde jamais le code. Après un déverrouillage réussi, elle propose au
   navigateur de l'enregistrer dans son gestionnaire de mots de passe (Credential Management sur Chrome et Edge ;
   ailleurs, les attributs du formulaire suffisent aux gestionnaires). À l'écran de verrouillage, le code retenu est
   prérempli sans rien déverrouiller : un clic sur « Déverrouiller » reste nécessaire. Le jeton reste chiffré sur
   l'appareil et le verrouillage automatique ne change pas. */
const credNav = () => typeof PasswordCredential === "function" && !!navigator.credentials;
function retenirCode(code) {
  if (!credNav()) return;
  try { navigator.credentials.store(new PasswordCredential({ id: "Hub", password: code, name: "Hub" })).catch(() => {}); } catch {}
}
async function preremplirCode() {
  if (!credNav()) return;
  try {
    const c = await navigator.credentials.get({ password: true, mediation: "silent" }), champ = $("#v-pass");
    if (c?.password && champ && !champ.value && !$("#f-verrou").hidden) champ.value = c.password;
  } catch {}
}
/* Écran de verrouillage : « f-verrou » (taper son code) ou « f-code » (choisir un nouveau code fort) */
let ANCIEN_CODE = null;
function afficherVerrou(id, ancien) {
  if (id === "f-code") ANCIEN_CODE = ancien ?? null;
  $("#f-verrou").hidden = id !== "f-verrou"; $("#f-code").hidden = id !== "f-code";
  $("#verrou").classList.add("vu"); couleurBarre(); setTimeout(() => $(id === "f-code" ? "#c-pass" : "#v-pass")?.focus(), 50);
  if (id === "f-verrou") preremplirCode();
}
async function ouvrirSession(code) {
  $("#verrou").classList.add("ouvre"); CACHE.cle = await cleCache(code); await migrerBrouillonsClairs(); activite();
  try { await charger(); } finally { finVerrou(); }
}
function finVerrou() { $("#verrou").classList.remove("vu", "ouvre"); couleurBarre(); } // l'écran d'ouverture reste jusqu'à ce que l'app soit prête
$("#f-verrou").addEventListener("submit", async e => {
  e.preventDefault(); const code = $("#v-pass").value, err = $("#v-err"); err.textContent = "Ouverture…";
  let jeton;
  try { jeton = (await dechiffrer(GH.cfg.jetonChiffre, code)).jeton; } catch { err.textContent = "Code incorrect."; return; }
  const rb = LS.lire("hub.robot", null);
  GH.jeton = jeton; GH.jetonRobot = rb?.jetonChiffre ? (await dechiffrer(rb.jetonChiffre, code).catch(() => ({}))).jeton || null : rb?.jeton || null;
  $("#v-pass").value = ""; if (!codeFort(code)) return afficherVerrou("f-code", code); // ancien code trop court : on en demande un nouveau
  if (GH.cfg.code_v !== 2 || rb?.jeton) { // code déjà fort : mise à niveau silencieuse (jeton du robot chiffré lui aussi)
    if (rb?.jeton) LS.ecrire("hub.robot", { jetonChiffre: await chiffrer({ jeton: rb.jeton }, code) });
    GH.cfg = { ...GH.cfg, code_v: 2 }; LS.ecrire("hub.depot", GH.cfg);
  }
  retenirCode(code); ouvrirSession(code);
});
$("#f-code").addEventListener("submit", async e => {
  e.preventDefault(); const c1 = $("#c-pass").value, c2 = $("#c-pass2").value, err = $("#c-err");
  if (!codeFort(c1)) { err.textContent = MSG_CODE; return; }
  if (c1 !== c2) { err.textContent = "Les deux codes ne sont pas identiques."; return; }
  if (!GH.jeton) { err.textContent = "Jeton absent : reconnecte le dépôt dans les réglages."; return; }
  err.textContent = "Chiffrement…";
  try {
    if (ANCIEN_CODE) CACHE.cle = await cleCache(ANCIEN_CODE); // pour relire les brouillons chiffrés avec l'ancien code
    const { jeton, jetonChiffre, ...base } = GH.cfg;
    GH.cfg = { ...base, jetonChiffre: await chiffrer({ jeton: GH.jeton }, c1), code_v: 2 }; LS.ecrire("hub.depot", GH.cfg);
    if (GH.jetonRobot) LS.ecrire("hub.robot", { jetonChiffre: await chiffrer({ jeton: GH.jetonRobot }, c1) }); else LS.oter("hub.robot");
    await changerCleCache(await cleCache(c1));
  } catch (x) { err.textContent = "Échec du chiffrement : " + x.message; return; }
  $("#c-pass").value = $("#c-pass2").value = ""; err.textContent = ""; ANCIEN_CODE = null;
  retenirCode(c1); toast("Nouveau code enregistré"); ouvrirSession(c1);
});
/* Verrouillage : à la demande, ou après R.verrouMin minutes sans activité (15 par défaut). L'app
   oublie le jeton, la clé du cache et toutes les données en mémoire (rechargement de la page). */
const VERROU = { derniere: Date.now() };
function activite() { VERROU.derniere = Date.now(); }
["pointerdown", "keydown", "wheel", "touchstart"].forEach(t => addEventListener(t, activite, { passive: true, capture: true }));
const delaiVerrou = () => Math.max(1, +R.verrouMin || 15) * 6e4;
async function verrouiller(sansAttendre) {
  if (!GH.cfg?.jetonChiffre || !GH.jeton) return;
  if (sansAttendre !== true && Object.values(M).some(m => m?.envoi)) return; // un envoi est en cours : on verrouille au passage suivant
  await attendreCache();
  GH.jeton = null; GH.jetonRobot = null; CACHE.cle = null; cles.clear(); selSession = null;
  location.reload();
}
const verifierVerrou = () => { const trop = Date.now() - VERROU.derniere - delaiVerrou(); if (GH.jeton && trop > 0) verrouiller(trop > 3e5); }; // un envoi bloqué ne retient pas le verrou plus de cinq minutes : la modification est gardée ici, chiffrée
setInterval(verifierVerrou, 15000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) verifierVerrou(); });
/* Clavier du téléphone : iOS le pose par-dessus la page sans la réduire. La hauteur cachée est donnée au style
   (--clavier) pour que les boutons du bas d'une fenêtre ou du verrou restent accessibles. */
if (window.visualViewport && matchMedia("(pointer: coarse)").matches) {
  const mesurer = () => { const v = visualViewport, h = v.scale > 1.05 ? 0 : Math.round(innerHeight - v.height); document.documentElement.style.setProperty("--clavier", (h > 120 ? h : 0) + "px"); if (h <= 120 && v.scale <= 1.05) recaler(); };
  // Clavier fermé : iOS laisse parfois toute la page décalée vers le haut, titre sous l'encoche. L'app ne défile que dans ses vues.
  const recaler = () => { if (scrollY || document.body.scrollTop) { scrollTo(0, 0); document.body.scrollTop = 0; } };
  visualViewport.addEventListener("resize", mesurer);
  document.addEventListener("focusout", () => setTimeout(() => { if (!document.activeElement?.matches("input,select,textarea")) recaler(); }, 350));
}
/* Enregistrement : chaque modification part dans le dépôt privé (un commit), avec une copie locale tant que l'envoi n'a pas réussi */
async function sauver(n) {
  if (!GH.pret) return; // mode démonstration : rien n'est enregistré
  MODIFS[n] = (MODIFS[n] || 0) + 1;
  M[n].attente = true; garderBrouillon(n, D[n]); rendreNav();
  clearTimeout(minuteries[n]); minuteries[n] = setTimeout(() => envoyer(n), 900);
}
async function envoyer(n, essai = 0) {
  if (M[n].envoi) { M[n].encore = true; return; }
  M[n].envoi = true;
  const texte = JSON.stringify(D[n]); // ce qui part maintenant : D[n] peut encore changer pendant l'envoi
  try {
    GH.shas[n] = await GH.ecrire(`data/${n}.json`, b64(new TextEncoder().encode(JSON.stringify(D[n], null, 1))), GH.shas[n], `Hub : ${JEUX[n].nom}`);
    ENVOIS[n] = (ENVOIS[n] || 0) + 1; M[n].erreur = ""; DEPART[n] = texte; await garderCopieJeu(n, JSON.parse(texte));
    if (JSON.stringify(D[n]) === texte) { M[n].attente = false; cacheOter("hub.brouillon." + n); } else { M[n].encore = true; garderBrouillon(n, D[n]); } // modifié pendant l'envoi : la suite part juste après
  } catch (e) {
    M[n].erreur = e.message; if (e.status === 404) delete GH.shas[n]; // plus de fichier à cet endroit : le prochain essai le crée, ou le relit s'il est revenu
    if ((e.status === 409 || e.status === 422) && essai < 4) { // le fichier a changé sur un autre appareil (ou par un robot) : on réunit les deux versions
      let distant = null, labas = null, lu = false;
      try { distant = await GH.lire(`data/${n}.json`, 45e3); labas = distant && lisible(distant.texte); lu = true; if (distant && !labas && !DEPART[n]) throw new Error("Fichier vide dans le dépôt"); } catch (x) { M[n].erreur = x.message; lu = false; } // pas lu, ou illisible : on n'écrit rien par-dessus
      if (lu && !labas) { GH.shas[n] = distant?.sha; M[n].envoi = false; return envoyer(n, essai + 1); } // vide ou supprimé : la version d'ici, entière, le remplace
      if (lu) {
        const d = { ...reunir(n, DEPART[n] ? JSON.parse(DEPART[n]) : undefined, D[n], labas) }; // une copie : la réunion peut rendre D[n] lui-même, vidé juste après
        verser(D[n], Object.assign(JEUX[n].vide(), d)); // tout de suite : une saisie faite pendant la suite s'ajoute à la version réunie
        GH.shas[n] = distant.sha; await garderReunion(n, D[n], labas); M[n].envoi = false; if (essai) await attendre(600 * essai);
        await envoyer(n, essai + 1); if (!essai) { RENDU[S.vue]?.(); NEUF.relire(); } return;
      }
    }
  }
  M[n].envoi = false; rendreNav();
  if (M[n].encore) { M[n].encore = false; envoyer(n); }
}
// L'app passe à l'arrière-plan : ce qui vient d'être saisi part tout de suite, elle peut être fermée d'un instant à l'autre
addEventListener("visibilitychange", () => { if (document.hidden) setTimeout(() => { for (const n of Object.keys(JEUX)) if (GH.pret && JEUX[n].prive && M[n]?.attente && !M[n].envoi && !M[n].erreur) { clearTimeout(minuteries[n]); envoyer(n); } }, 0); });
function exporter(n) { telecharger(`${n}.json`, JSON.stringify(D[n], null, 2)); toast(`${n}.json téléchargé (copie de sauvegarde)`); }
function bandeau(n) {
  let h = "";
  if (S.demo) h += `<div class="bandeau"><span><b>Mode démonstration.</b> Données d'exemple : rien n'est enregistré tant que ton dépôt privé n'est pas connecté.</span><button class="btn mini plein" data-act="aller" data-v="reglages">Connecter mon dépôt</button></div>`;
  if (M[n]?.erreur) h += `<div class="bandeau"><span><b>Non synchronisé.</b> ${esc(M[n].erreur)}. ${M[n].attente ? "Tes modifications sont gardées sur cet appareil." : "Affichage de la dernière copie connue."}</span><button class="btn mini" data-act="resync">Réessayer</button></div>`;
  return h;
}

/* Fichiers du dépôt privé : envoi, ouverture dans l'application, suppression */
const MIMES = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", txt: "text/plain", md: "text/plain", vtt: "text/plain", csv: "text/plain", json: "text/plain" };
const ext = n => (String(n).split(".").pop() || "").toLowerCase();
const fTaille = o => o >= 1e6 ? (o / 1e6).toFixed(1).replace(".", DEC()) + (LG().mo || " Mo") : Math.max(1, Math.round(o / 1e3)) + (LG().ko || " ko");
const nomSur = n => String(n).replace(/[\\/:*?"<>|#%]/g, "-").trim();
const TAILLE_MAX = 50e6;
async function televerser(fichier, dossier) {
  if (fichier.size > TAILLE_MAX) throw new Error(`« ${fichier.name} » dépasse 50 Mo : dépose-le plutôt sur ton Drive et colle son lien.`);
  const chemin = `${dossier}/${nomSur(fichier.name)}`; let sha;
  try { sha = (await (await GH.api(GH.u(chemin) + GH.ref())).json()).sha; } catch {} // remplace un fichier du même nom
  await GH.ecrire(chemin, b64(await fichier.arrayBuffer()), sha, `Hub : ajout de ${chemin}`); return chemin;
}
/* Visionneuse des documents : PDF affichés page par page avec pdf.js (toutes les pages, aussi sur iPhone),
   images et textes, avec zoom (boutons, Ctrl + molette, touches + et −, pincement à deux doigts sur téléphone). */
const ZOOMS = [.5, .67, .8, .9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4];
async function ouvrirDoc(chemin) {
  if (/^https?:\/\//.test(chemin)) return window.open(chemin, "_blank", "noopener");
  if (!GH.pret) return toast("Connecte ton dépôt privé pour ouvrir ce fichier");
  toast("Ouverture…"); let buf;
  try { buf = await (await GH.api(GH.u(chemin) + GH.ref(), { brut: true })).arrayBuffer(); } catch (e) { return toast("Impossible d'ouvrir : " + e.message); }
  const nom = chemin.split("/").pop(), e = ext(nom), type = MIMES[e], url = URL.createObjectURL(new Blob([buf], { type: type || "application/octet-stream" })), dlg = $("#dlg");
  if (!type) { const a = document.createElement("a"); a.href = url; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); return; }
  dlg.classList.add("grand", "visu-dlg");
  dlg.innerHTML = `<div class="visu-barre"><b class="visu-nom" title="${esc(nom)}">${esc(nom)}</b>
      <span class="visu-zoom" role="group" aria-label="Zoom"><button class="btn mini" data-z="-1" aria-label="Dézoomer">−</button><button class="btn mini visu-pc" data-z="0" title="Ajuster à la largeur">100 %</button><button class="btn mini" data-z="1" aria-label="Zoomer">+</button></span>
      <span class="rang visu-actions"><a class="btn mini" href="${url}" download="${esc(nom)}">Télécharger</a><button class="btn mini plein" id="d_fermer">Fermer</button></span></div>
    <div class="visu" tabindex="0"><div class="visu-pages"><p class="doux" style="padding:24px">Chargement…</p></div></div>`;
  const zone = $(".visu", dlg), pages = $(".visu-pages", dlg), pc = $(".visu-pc", dlg);
  const Z = { z: 1, base: 1, items: [], doc: null, taches: new Set(), fin: false, souris: matchMedia("(pointer: fine)").matches };
  if (Z.souris) zone.classList.add("visu-souris");
  let obs = null, attente = null;
  const fermer = () => dlg.close();
  $("#d_fermer").onclick = fermer;
  dlg.onclose = () => { Z.fin = true; cancelAnimationFrame(Z.raf); obs?.disconnect(); Z.taches.forEach(t => t.cancel?.()); Z.doc?.destroy(); URL.revokeObjectURL(url); dlg.classList.remove("grand", "visu-dlg"); removeEventListener("keydown", clavier); removeEventListener("mouseup", finSelection); document.removeEventListener("selectionchange", surligner); dlg.onclose = null; };
  // Mise en page : chaque page a la taille « ajustée à la largeur » × zoom, arrondie pour tomber sur des pixels entiers
  // de l'écran (PAS : 1 sur un écran Retina, 4 pour un affichage à 125 %), sinon l'image de la page est adoucie
  const PAS = (d => { for (let q = 1; q <= 8; q++) if (Math.abs(d * q - Math.round(d * q)) < .01) return q; return 1; })(devicePixelRatio || 1);
  const disposer = () => {
    pc.textContent = Math.round(Z.z * 100) + " %";
    if (Z.texte) { Z.texte.style.fontSize = (14 * Z.z).toFixed(1) + "px"; return; }
    Z.items.forEach(it => { const W = Math.max(PAS, Math.round(it.w * Z.base * Z.z / PAS) * PAS), H = Math.max(PAS, Math.round(it.h * W / it.w / PAS) * PAS);
      it.W = W; it.H = H; it.el.style.width = W + "px"; it.el.style.height = H + "px"; it.el.style.setProperty("--scale-factor", (W + .001) / it.w); });
    surligner();
  };
  const zoomer = (nz, ancre) => {
    nz = Math.min(4, Math.max(.5, nz)); if (Math.abs(nz - Z.z) < .001) return;
    ancre ??= { x: zone.clientWidth / 2, y: zone.clientHeight / 2 };
    const r = nz / Z.z, sx = zone.scrollLeft + ancre.x, sy = zone.scrollTop + ancre.y;
    Z.z = nz; disposer(); zone.scrollLeft = sx * r - ancre.x; zone.scrollTop = sy * r - ancre.y;
    clearTimeout(attente); attente = setTimeout(rendreVisibles, 220); // net après un court instant (l'image est d'abord agrandie)
  };
  const pas = k => { if (k === 0) return zoomer(1); const i = ZOOMS.findIndex(x => x >= Z.z - .001); zoomer(k > 0 ? ZOOMS[Math.min(ZOOMS.length - 1, ZOOMS[i] > Z.z + .001 ? i : i + 1)] : ZOOMS[Math.max(0, i - 1)]); };
  $(".visu-zoom", dlg).onclick = ev => { const b = ev.target.closest("[data-z]"); if (b) pas(+b.dataset.z); };
  const clavier = ev => { if (!dlg.open || ev.target.matches?.("input,textarea")) return; if (ev.key === "+" || ev.key === "=") { ev.preventDefault(); pas(1); } else if (ev.key === "-") { ev.preventDefault(); pas(-1); } else if (ev.key === "0") { ev.preventDefault(); pas(0); } };
  addEventListener("keydown", clavier);
  // Pendant une sélection à la souris, le calque entier reste sous le pointeur (comme la visionneuse de pdf.js)
  const finSelection = () => pages.querySelectorAll(".textLayer.selecting").forEach(x => x.classList.remove("selecting"));
  pages.addEventListener("mousedown", ev => ev.target.closest?.(".textLayer")?.classList.add("selecting"));
  addEventListener("mouseup", finSelection);
  zone.addEventListener("wheel", ev => { if (!ev.ctrlKey && !ev.metaKey) return; ev.preventDefault(); const r = zone.getBoundingClientRect(); zoomer(Z.z * Math.exp(-ev.deltaY / 300), { x: ev.clientX - r.left, y: ev.clientY - r.top }); }, { passive: false });
  // Pincement à deux doigts (téléphone, tablette)
  let pince = null;
  const ecart = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  zone.addEventListener("touchstart", ev => { if (ev.touches.length === 2) { const r = zone.getBoundingClientRect(); pince = { d: ecart(ev.touches), z: Z.z, x: (ev.touches[0].clientX + ev.touches[1].clientX) / 2 - r.left, y: (ev.touches[0].clientY + ev.touches[1].clientY) / 2 - r.top }; } }, { passive: true });
  zone.addEventListener("touchmove", ev => { if (pince && ev.touches.length === 2) { ev.preventDefault(); zoomer(pince.z * ecart(ev.touches) / pince.d, pince); } }, { passive: false });
  zone.addEventListener("touchend", ev => { if (ev.touches.length < 2) pince = null; });
  dlg.showModal(); zone.focus({ preventScroll: true });
  // Rendu des pages visibles, à la définition de l'écran (limitée pour ménager la mémoire du téléphone)
  const rendre = async it => {
    if (Z.fin || !it.page) return;
    const W = it.W, H = it.H; if (it.rendu === W) return;
    // Un pixel de l'image pour un pixel de l'écran (net), dans la limite de 14 millions de pixels par page (mémoire du téléphone)
    let dpr = devicePixelRatio || 1; if (W * H * dpr * dpr > 1.4e7) dpr = Math.max(.6, Math.sqrt(1.4e7 / (W * H)));
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr), vp = it.page.getViewport({ scale: cw / it.w }), c = document.createElement("canvas"); c.width = cw; c.height = ch;
    const t = it.page.render({ canvasContext: c.getContext("2d"), viewport: vp }); Z.taches.add(t); it.rendu = W;
    try { await t.promise; if (!Z.fin && it.rendu === W) { const avant = it.el.querySelector("canvas"); avant ? avant.replaceWith(c) : it.el.prepend(c); ecrire(it); } } catch {} finally { Z.taches.delete(t); }
  };
  // Texte du PDF posé en calque invisible sur la page : on peut le sélectionner et le copier. Construit une fois à
  // l'échelle 1, il suit le zoom par --scale-factor ; jamais traduit (translate="no").
  const ecrire = async it => {
    if (it.calque || Z.fin || !it.page) return;
    const d = document.createElement("div"); d.className = "textLayer"; d.setAttribute("translate", "no"); it.calque = d; it.el.append(d);
    try { const tl = new Z.lib.TextLayer({ textContentSource: it.page.streamTextContent(), container: d, viewport: it.page.getViewport({ scale: 1 }) }); Z.taches.add(tl); try { await tl.render(); } finally { Z.taches.delete(tl); }
      const fin = document.createElement("div"); fin.className = "endOfContent"; d.append(fin); } // évite que la sélection saute en fin de page (Chrome)
    catch { if (it.calque === d) { d.remove(); it.calque = null; } }
  };
  // Sélection à la souris : le calque découpe le texte en milliers de morceaux qui se chevauchent ou laissent des trous ;
  // leur surlignage natif est masqué (CSS .visu-souris) et remplacé par une bande régulière par ligne sélectionnée.
  const surligner = () => {
    if (!Z.souris || Z.fin) return; cancelAnimationFrame(Z.raf);
    Z.raf = requestAnimationFrame(() => {
      Z.items.forEach(it => it.surl?.replaceChildren());
      const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return;
      const rg = sel.getRangeAt(0);
      Z.items.forEach(it => {
        if (!it.calque?.isConnected || !rg.intersectsNode(it.calque)) return;
        const P = it.el.getBoundingClientRect(), L = [];
        it.calque.querySelectorAll("span").forEach(sp => {
          const n = sp.firstChild; if (!n || n.nodeType !== 3 || !rg.intersectsNode(n)) return;
          const r = document.createRange(); r.selectNodeContents(n);
          if (n === rg.startContainer) r.setStart(n, rg.startOffset);
          if (n === rg.endContainer) r.setEnd(n, rg.endOffset);
          const b = r.getBoundingClientRect(); if (b.width < .5 || b.height < .5) return;
          const m = (b.top + b.bottom) / 2, l = L.find(x => m > x.t && m < x.b && b.left - x.r < 2 * (x.b - x.t) && x.l - b.right < 2 * (x.b - x.t));
          if (l) { l.t = Math.min(l.t, b.top); l.b = Math.max(l.b, b.bottom); l.l = Math.min(l.l, b.left); l.r = Math.max(l.r, b.right); }
          else L.push({ t: b.top, b: b.bottom, l: b.left, r: b.right });
        });
        if (!L.length) return;
        if (!it.surl) { it.surl = document.createElement("div"); it.surl.className = "visu-surl"; it.calque.before(it.surl); }
        it.surl.replaceChildren(...L.map(x => { const i = document.createElement("i"); i.style.cssText = `left:${x.l - P.left}px;top:${x.t - P.top}px;width:${x.r - x.l}px;height:${x.b - x.t}px`; return i; }));
      });
    });
  };
  document.addEventListener("selectionchange", surligner);
  const rendreVisibles = () => Z.items.filter(it => it.vu).forEach(rendre);
  try {
    if (type === "application/pdf") {
      const lib = Z.lib = await chargerPdfJs(); Z.doc = await lib.getDocument({ data: new Uint8Array(buf.slice(0)), isEvalSupported: false }).promise; if (Z.fin) return;
      const p1 = (await Z.doc.getPage(1)).getViewport({ scale: 1 });
      Z.base = Math.min((zone.clientWidth - 24) / p1.width, petitEcran() ? 4 : 1.6);
      pages.innerHTML = "";
      for (let i = 1; i <= Z.doc.numPages; i++) { const el = document.createElement("div"); el.className = "visu-page"; el.setAttribute("aria-label", `Page ${i} sur ${Z.doc.numPages}`); pages.append(el); Z.items.push({ i, el, w: p1.width, h: p1.height }); }
      disposer();
      obs = new IntersectionObserver(E => E.forEach(en => { const it = Z.items.find(x => x.el === en.target); it.vu = en.isIntersecting;
        if (it.vu) (it.page ? Promise.resolve(it.page) : Z.doc.getPage(it.i).then(p => { it.page = p; const v = p.getViewport({ scale: 1 }); if (Math.abs(v.width - it.w) > 1 || Math.abs(v.height - it.h) > 1) { it.w = v.width; it.h = v.height; disposer(); } return p; })).then(() => rendre(it)).catch(() => {});
        else if (it.rendu) { it.rendu = 0; it.calque = it.surl = null; it.el.replaceChildren(); } // page loin de l'écran : on libère sa mémoire
      }), { root: zone, rootMargin: "900px 0px" });
      Z.items.forEach(it => obs.observe(it.el));
    } else if (type.startsWith("image")) {
      const img = new Image(); img.src = url; img.alt = nom; await img.decode().catch(() => {}); if (Z.fin) return;
      const w = img.naturalWidth || 800, h = img.naturalHeight || 600; Z.base = Math.min(1, (zone.clientWidth - 24) / w, (zone.clientHeight - 24) / h);
      const el = document.createElement("div"); el.className = "visu-page visu-img"; el.append(img); pages.replaceChildren(el); Z.items.push({ el, w, h }); disposer();
    } else {
      const pre = document.createElement("pre"); pre.className = "visu-texte"; pre.textContent = new TextDecoder().decode(buf); pages.replaceChildren(pre); Z.texte = pre; disposer();
    }
  } catch (x) { if (!Z.fin) pages.innerHTML = `<div class="vide" style="margin:20px"><b>Aperçu impossible</b>${esc(x.message || "")}<br><br><a class="btn" href="${url}" download="${esc(nom)}">Télécharger le fichier</a></div>`; }
}
function choisirFichiers(surChoix, accept = "", dossier = false) { const i = document.createElement("input"); i.type = "file"; i.multiple = true; i.accept = accept; i.hidden = true; if (dossier) i.webkitdirectory = true; i.onchange = () => { const F = [...i.files]; i.remove(); if (F.length) surChoix(F); }; document.body.append(i); i.click(); }

/* Liens vers une application installée. Discord : sur ordinateur et sur téléphone. Claude : sur ordinateur seulement
   (les liens de projet ne sont pas documentés pour l'application mobile, qui reçoit donc le lien web).
   Si l'application ne s'ouvre pas, le lien web prend le relais. Réglable dans Réglages > Application. */
const MOBILE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || ""));
function lienApp(u) {
  u = String(u || "");
  let m = u.match(/^https?:\/\/(?:www\.|ptb\.|canary\.)?discord(?:app)?\.com\/channels\/([\w@]+)\/(\d+)(?:\/(\d+))?/i);
  if (m) return `discord://-/channels/${m[1]}/${m[2]}${m[3] ? "/" + m[3] : ""}`;
  m = u.match(/^https?:\/\/claude\.ai\/(?:cowork\/)?(project|chat)\/([0-9a-f-]{36})/i);
  if (m) return `claude://claude.ai/${m[1].toLowerCase()}/${m[2]}`; // ordinateur et téléphone : l'app Claude répond au schéma claude://
  m = /iPhone|iPad|iPod/.test(navigator.userAgent) && u.match(/^https:\/\/(?:[a-z]+\.)?linkedin\.com\/in\/([\w%.-]+)/i); // iPhone : le profil dans l'app LinkedIn (Android le fait de lui-même)
  return m ? `linkedin://in/${m[1]}` : "";
}
function ouvrirLien(u) {
  const app = R.liensApp === false ? "" : lienApp(u), web = () => { const w = window.open(u, "_blank"); if (w) w.opener = null; else location.href = u; };
  if (!app) return web();
  let parti = false; const noter = () => { parti = true; };
  addEventListener("blur", noter); addEventListener("pagehide", noter); document.addEventListener("visibilitychange", noter);
  location.href = app;
  setTimeout(() => { removeEventListener("blur", noter); removeEventListener("pagehide", noter); document.removeEventListener("visibilitychange", noter); if (!parti && !document.hidden) web(); }, 1600);
}
const attrApp = u => lienApp(u) ? ' data-act="lien"' : "";
/* Liens venus des données : seuls http, https et mailto (ou un chemin relatif) sont acceptés.
   Les caractères de contrôle sont retirés avant le test, comme le fait le navigateur (« java\tscript: »). */
function urlSure(u) {
  const t = String(u ?? "").trim(), sans = t.replace(/[\u0000-\u0020\u007f]/g, "");
  if (!sans) return "";
  return /^[a-z][a-z0-9+.-]*:/i.test(sans) && !/^(https?|mailto):/i.test(sans) ? "" : t;
}
// Filet de sécurité : un clic sur un lien d'un autre schéma (javascript:, data:…) est bloqué partout dans l'app
document.addEventListener("click", e => { const a = (e.composedPath()[0] || e.target).closest?.("a[href]"); if (a && !/^(https?|mailto|blob|tel|maps):/i.test(a.href)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
// Images en erreur (remplace les anciens attributs onerror, interdits par la CSP)
document.addEventListener("error", e => { const t = e.target; if (t?.dataset?.erreur === "oter") t.remove(); else if (t?.dataset?.erreur === "vider") t.replaceWith(document.createTextNode("")); }, true);
/* Bouton « Claude » d'une vue : ouvre le ou les projets Claude reliés à cette vue par les fiches (champ « liens avec d'autres projets ») */
const PICTO_CLAUDE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M12 7v6M9.4 8.5l5.2 3M14.6 8.5l-5.2 3"/></svg>';
function boutonsClaude(vue) {
  const outil = projets().find(p => p.vue === vue); if (!outil) return "";
  const L = projets().filter(p => p.liens?.projet_claude && (tab(p.liens_projets).includes(outil.id) || tab(outil.liens_projets).includes(p.id)));
  return L.length ? `<div class="rang zone-claude">${L.map(p => `<a class="btn claude" href="${esc(p.liens.projet_claude)}" target="_blank" rel="noopener"${attrApp(p.liens.projet_claude)} title="Ouvrir le projet Claude « ${esc(p.nom)} »" aria-label="Ouvrir le projet Claude ${esc(p.nom)}">${PICTO_CLAUDE}Claude${L.length > 1 ? " · " + esc(p.nom) : ""}</a>`).join("")}</div>` : "";
}

/* ============================================================
   5. Navigation
   ============================================================ */
const RENDU = {};
function vuesVisibles() { return R.ordre.filter(id => VUES.some(v => v.id === id) && (id === "reglages" || !R.masquees.includes(id))); }
function rendreNav() {
  NEUF.ui?.etat(); $("#liens").innerHTML = vuesVisibles().map((id, i) => `<a href="#/${id}" ${S.vue === id ? 'aria-current="page"' : ""}><span class="n">${String(i + 1).padStart(2, "0")}</span>${esc(VUES.find(v => v.id === id).nom)}</a>`).join("");
  rendreOnglets();
  const maj = D.market?.derniere_maj;
  const prives = Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]), err = prives.some(n => M[n].erreur), att = prives.some(n => M[n].attente);
  $("#pied").innerHTML = `${S.demo ? "Mode démonstration" : err ? '<b class="baisse">Non synchronisé</b> · <a href="#" data-act="resync">réessayer</a>' : att ? "Enregistrement…" : "Dépôt privé à jour"}<br>Marché : ${maj ? esc(fDate(maj)) : "aucune donnée"}<br><button class="btn mini actu" data-act="actualiserTout" title="Relire les données sans recharger la page"${ACTU.en ? " disabled" : ""}>${ACTU.en ? '<span class="tourne" aria-hidden="true"></span>Mise à jour…' : "Actualiser"}</button>`;
}
function aller(id) {
  if (!VUES.some(v => v.id === id)) id = "accueil";
  if (NEUF.prend(id)) return; // la nouvelle interface montre son propre écran
  if (id === "reseau" && S.vue !== "reseau") RESEAU.onglet = "suivi"; // en arrivant dans Réseau : la checklist du jour d'abord
  S.vue = id; fermerFiche();
  $$(".vue").forEach(v => v.classList.toggle("active", v.id === "v-" + id));
  rendreNav(); RENDU[id]?.(); couleurBarre(); univActif(id === "univers");
}
addEventListener("hashchange", () => aller(location.hash.replace("#/", "")));
function demarrer() { finVerrou(); appliquerTheme(); appliquerProfil(); appliquerVuesProfil();
  if (GH.pret && M.profil?.source === "nouveau fichier" && M.projects?.source === "nouveau fichier") setTimeout(() => modifierProfil(true), 900); // dépôt tout neuf : bienvenue
  const h = location.hash.replace("#/", ""); if (NEUF.actif()) NEUF.demarrer(); if (!NEUF.actif() || (h && h !== "accueil")) aller(h || vuesVisibles()[0]);
  setTimeout(actualiserSiBesoin, 2500); setTimeout(() => { if (GH.pret && (NEUF.ui || vuesVisibles().includes("bot"))) lireBot().then(d => { if (d && S.vue === "accueil") RENDU.accueil(); if (d) NEUF.relire(); }); }, NEUF.ui ? 0 : 1500); addEventListener("visibilitychange", () => { if (!document.hidden) actualiserSiBesoin(); }); }

// Toucher l'onglet déjà ouvert remonte en haut de la vue, comme dans une app iPhone
$("#onglets").addEventListener("click", e => { if (e.target.closest('a[aria-current="page"]')) $("#v-" + S.vue).scrollTo({ top: 0, behavior: mouvementReduit ? "auto" : "smooth" }); });

/* Actions déclenchées par les boutons (attribut data-act) */
const ACT = {
  exporter: d => exporter(d.n), docOuvrir: d => ouvrirDoc(d.p),
  lien: (d, b, e) => { e.preventDefault(); ouvrirLien(b.href); },
  defiler: d => $(d.c)?.scrollIntoView({ behavior: "smooth", block: "start" }),
  resync: (d, b, e) => { e.preventDefault(); const att = Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]?.attente); if (att.length) att.forEach(envoyer); else location.reload(); },
  aller: d => { location.hash = "#/" + d.v; }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b && ACT[b.dataset.act]) { ACT[b.dataset.act](b.dataset, b, e); } });

/* Actualiser : relit les données (dépôt privé, marché, veille des offres) sans recharger la page, donc sans
   redemander le code. Un jeu qui a des modifications pas encore envoyées n'est pas relu : son envoi suit son cours.
   La vue est figée (inert) pendant la lecture, pour qu'aucune modification ne soit écrasée par la copie du dépôt. */
const ACTU = { en: false };
async function actualiserTout() {
  if (ACTU.en || $("#verrou").classList.contains("vu")) return;
  const zone = $("main"), ouverte = S.projet; let echec = null;
  ACTU.en = true; zone.inert = true; zone.setAttribute("aria-busy", "true"); rendreNav();
  try {
    const garder = Object.keys(JEUX).filter(n => M[n]?.attente || M[n]?.envoi);
    await Promise.all(Object.keys(JEUX).filter(n => !garder.includes(n)).map(chargerJeu));
    ARBRE.items = null; // liste des fichiers du dépôt : relue à la prochaine ouverture des cours ou des documents
  } catch (e) { echec = e; }
  finally { ACTU.en = false; zone.inert = false; zone.removeAttribute("aria-busy"); }
  appliquerProfil(); if (NEUF.ui) NEUF.relire(); if (S.vue) NEUF.ui ? NEUF.ancien(S.vue) : aller(S.vue); if (ouverte && projet(ouverte)) ouvrirFiche(ouverte);
  toast(echec ? "Actualisation impossible : réessaie dans un instant"
    : Object.keys(JEUX).some(n => M[n]?.erreur) ? "Actualisation incomplète : une partie des données vient de la copie gardée sur cet appareil" : "Données à jour");
  if (!echec && GH.pret && vuesVisibles().includes("bot")) lireBot(true).then(() => { NEUF.relire(); if (["bot", "accueil"].includes(S.vue)) RENDU[S.vue]?.(); }).catch(() => {});
}
ACT.actualiserTout = () => actualiserTout();

/* ============================================================
   6. Formulaire générique (éditeur de fiche, contact, note…)
   ============================================================ */
function formulaire(titre, champs, valeurs, surValider, surSupprimer) {
  const dlg = $("#dlg");
  dlg.innerHTML = `<form method="dialog"><h2>${esc(titre)}</h2>${champs.map(c => {
    if (c.t === "html") return c.html || ""; // bloc d'information, non enregistré
    const v = lire(valeurs, c.k); const id = "f_" + c.k.replace(/\W/g, "_");
    let ctl;
    if (c.t === "fichier") ctl = `<input id="${id}" type="file" accept="${esc(c.accept || "")}">`;
    else if (c.t === "zone") ctl = `<textarea id="${id}" ${c.h ? `style="min-height:${c.h}px"` : ""}>${esc(v)}</textarea>`;
    else if (c.t === "liste") ctl = `<textarea id="${id}" placeholder="Une ligne par élément">${esc(tab(v).join("\n"))}</textarea>`;
    else if (c.t === "tags") ctl = `<input id="${id}" value="${esc(tab(v).join(", "))}" placeholder="Séparés par des virgules">`;
    else if (c.t === "choix") ctl = `<select id="${id}">${c.o.map(o => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
    else ctl = `<input id="${id}" type="${c.t || "text"}" value="${esc(v)}" ${c.t === "color" ? 'style="padding:3px;height:42px"' : ""}>`;
    return `<label class="champ">${esc(c.l)}${ctl}</label>`;
  }).join("")}<div class="rang" style="justify-content:space-between;margin-top:6px"><span>${surSupprimer ? '<button class="btn" type="button" id="f_suppr">Supprimer</button>' : ""}</span><span class="rang"><button class="btn" type="button" id="f_annuler">Annuler</button><button class="btn plein" type="submit">Enregistrer</button></span></div></form>`;
  $("#f_annuler", dlg).onclick = () => dlg.close();
  const avant = new Map(champs.filter(c => c.t !== "html").map(c => [c.k, [$("#f_" + c.k.replace(/\W/g, "_"), dlg).value, JSON.stringify(lire(valeurs, c.k))]]));
  if (surSupprimer) $("#f_suppr", dlg).onclick = () => { if (confirm("Supprimer définitivement cet élément ?")) { dlg.close(); surSupprimer(); } };
  $("form", dlg).onsubmit = () => {
    const res = JSON.parse(JSON.stringify(valeurs));
    champs.filter(c => c.t !== "html").forEach(c => {
      const el = $("#f_" + c.k.replace(/\W/g, "_"), dlg), brut = el.value, [a, j] = avant.get(c.k); if (brut === a && JSON.stringify(lire(res, c.k)) !== j) return; // pas touchée ici, changée entre-temps par un autre appareil
      ecrire(res, c.k, c.t === "fichier" ? [...el.files] : c.t === "liste" ? brut.split("\n").map(s => s.trim()).filter(Boolean) : c.t === "tags" ? brut.split(",").map(s => s.trim()).filter(Boolean) : c.t === "number" ? Number(brut) || 0 : brut.trim());
    });
    surValider(res);
  };
  dlg.showModal();
}

/* ============================================================
   7. Projets et fiches de contexte
   ============================================================ */
const projets = () => tab(D.projects?.projets);
const projet = id => projets().find(p => p.id === id);
const TYPES = ["projet Claude", "outil", "site", "bot"];
const recent = p => joursDepuis(p.derniere_maj) <= 3;
const CHAMPS_FICHE = [
  { k: "nom", l: "Nom" }, { k: "type", l: "Type", t: "choix", o: TYPES }, { k: "statut", l: "Statut" },
  { k: "objectif", l: "Objectif", t: "zone", h: 60 }, { k: "resume", l: "Résumé du contexte", t: "zone", h: 120 },
  { k: "decisions", l: "Décisions prises", t: "liste" }, { k: "points_ouverts", l: "Points ouverts", t: "liste" },
  { k: "prochaines_actions", l: "Prochaines actions", t: "liste" }, { k: "fichiers_cles", l: "Fichiers clés", t: "liste" },
  { k: "liens.projet_claude", l: "URL du projet Claude", t: "url" }, { k: "liens.depot", l: "URL du dépôt GitHub", t: "url" },
  { k: "liens.site", l: "URL du site", t: "url" }, { k: "logo", l: "Logo (chemin de l'image, ex. assets/logos/mon-logo.png)" }, { k: "icone", l: "Pictogramme de l'enseigne (si pas de logo)", t: "choix", get o() { return ICONES; } }, { k: "couleur", l: "Couleur", t: "color" }, { k: "liens.discord", l: "URL du salon Discord (bot)", t: "url" },
  { k: "tags", l: "Tags (mots-clés utilisés par l'agent)", t: "tags" }, { k: "liens_projets", l: "Liens avec d'autres projets (identifiants)", t: "tags" },
  { k: "derniere_maj", l: "Dernière mise à jour", t: "date" }
];
const bloc = (t, l) => tab(l).length ? `<h4>${t}</h4><ul class="liste">${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
function ouvrirFiche(id) {
  const p = projet(id); if (!p) return; S.projet = id; U.pause = true; if (U.pret && U.noeuds.length) { appliquerEtat(true); if (U.actif) univViser(U.noeuds.find(n => n.p && n.p.id === id)); }
  const L = p.liens || {}, f = $("#fiche");
  const lien = (u, t, plein) => (u = urlSure(u)) ? `<a class="btn ${plein ? "plein" : ""}" href="${esc(u)}" target="_blank" rel="noopener"${attrApp(u)}>${t}</a>` : "";
  f.innerHTML = `<button class="btn mini fermer" data-act="fermerFiche" aria-label="Fermer la fiche">Fermer</button>
    <div class="rang" style="gap:14px">${tuile(p)}<span class="puce" style="color:${esc(couleurDe(p))}"><i></i>${esc(p.type)}</span></div>
    <h2 style="margin-top:14px;font-size:26px">${esc(p.nom)}</h2>
    <p class="doux petit">${esc(p.statut || "statut non renseigné")} · mis à jour le ${esc(fDate(p.derniere_maj))}${recent(p) ? ' · <b style="color:var(--or)">récent</b>' : ""}</p>
    <div class="rang" style="margin:14px 0">
      ${lien(L.projet_claude, "Ouvrir le projet Claude", true)}
      ${p.vue ? `<button class="btn plein" data-act="aller" data-v="${esc(p.vue)}">Ouvrir la vue</button>` : ""}
      ${lien(L.site, "Ouvrir le site", !L.projet_claude)}${lien(L.depot, "Dépôt GitHub")}${lien(L.discord, "Salon Discord")}
      ${p.type === "bot" ? `<button class="btn" data-act="aller" data-v="bot">Carte du bot</button>` : ""}
      ${p.type !== "outil" && GH.pret ? `<button class="btn" data-act="docsProjet" data-id="${esc(p.id)}">Documents du projet</button>` : ""}
    </div>
    ${p.objectif ? `<h4>Objectif</h4><p>${esc(p.objectif)}</p>` : ""}${p.resume ? `<h4>Contexte</h4><p>${esc(p.resume)}</p>` : ""}
    ${bloc("Prochaines actions", p.prochaines_actions)}${bloc("Points ouverts", p.points_ouverts)}${bloc("Décisions prises", p.decisions)}${bloc("Fichiers clés", p.fichiers_cles)}
    ${tab(p.liens_projets).length ? `<h4>Relié à</h4><div class="rang">${p.liens_projets.map(i => projet(i) ? `<button class="puce" data-act="fiche" data-id="${esc(i)}">${esc(projet(i).nom)}</button>` : "").join("")}</div>` : ""}
    ${tab(p.tags).length ? `<h4>Tags</h4><div class="rang">${p.tags.map(t => `<span class="puce">${esc(t)}</span>`).join("")}</div>` : ""}
    <h4>Tenir la fiche à jour</h4>
    <div class="rang"><button class="btn mini" data-act="editerFiche" data-id="${esc(id)}">Modifier la fiche</button>
    <button class="btn mini" data-act="copierBloc" data-id="${esc(id)}">Copier le bloc de mise à jour</button>
    <button class="btn mini" data-act="collerMaj" data-id="${esc(id)}">Coller une mise à jour</button></div>
    <p class="doux petit" style="margin-top:10px">Colle le bloc à la fin d'une session Claude : il renvoie la fiche mise à jour, que tu recolles ici.</p>`;
  f.classList.add("ouverte");
}
function fermerFiche() { $("#fiche").classList.remove("ouverte"); S.projet = null; U.pause = false; if (U.pret && U.noeuds.length) { appliquerEtat(true); univViser(null); } }
async function majProjets(id) { await sauver("projects"); univConstruire(); RENDU[S.vue]?.(); rendreNav(); if (id && projet(id)) ouvrirFiche(id); }
Object.assign(ACT, {
  fiche: d => ouvrirFiche(d.id), fermerFiche,
  editerFiche: d => {
    const neuf = !d.id, p = neuf ? { id: uid("p-"), nom: "", type: TYPES.includes(d.type) ? d.type : "projet Claude", statut: "actif", liens: {}, derniere_maj: AUJ() } : projet(d.id);
    formulaire(neuf ? "Nouvelle fiche" : "Modifier la fiche", CHAMPS_FICHE, Object.assign({}, p, { couleur: couleurDe(p), icone: p.icone || "auto" }), r => {
      if (!r.nom) return; if (neuf) D.projects.projets.push(r); else Object.assign(p, r); majProjets(r.id);
    }, neuf ? null : () => { D.projects.projets = projets().filter(x => x.id !== p.id); fermerFiche(); majProjets(); });
  },
  copierBloc: d => {
    const p = projet(d.id);
    copier(`=== MISE À JOUR DE FICHE HUB ===
À la fin de cette session, mets à jour la fiche de contexte ci-dessous d'après ce que nous venons de faire.
Règles : garde exactement les mêmes clés et le même "id" ; réponds uniquement avec le JSON, dans un bloc de code ; listes courtes et factuelles (une idée par élément) ; retire les actions terminées ; mets "derniere_maj" à la date du jour (AAAA-MM-JJ).

${JSON.stringify(p, null, 2)}`, "Bloc copié : colle-le à la fin de ta session Claude");
  },
  collerMaj: d => {
    formulaire("Coller la fiche mise à jour par Claude", [{ k: "json", l: "Réponse de Claude (le JSON, avec ou sans bloc de code)", t: "zone", h: 240 }], { json: "" }, r => {
      try {
        const o = JSON.parse(r.json.slice(r.json.indexOf("{"), r.json.lastIndexOf("}") + 1));
        if (o.id !== d.id && !confirm(`Cette fiche porte l'identifiant « ${o.id} » et non « ${d.id} ». L'appliquer quand même ?`)) return;
        Object.assign(projet(d.id), o, { id: d.id }); majProjets(d.id); toast("Fiche mise à jour");
      } catch { alert("JSON illisible : vérifie que tu as bien collé toute la réponse."); }
    });
  }
});

/* ============================================================
   8. Univers 3D : le quartier financier.
      Chaque fiche est une tour de verre, avec son enseigne (logo)
      sur le toit. La hauteur traduit la fraîcheur de la dernière
      mise à jour. La ville s'inspire de La Défense : Grande Arche,
      esplanade, boulevard circulaire, Seine, pont de Neuilly, et
      au loin l'Arc de Triomphe et la tour Eiffel. Rendu : ombres
      douces, reflets du ciel, eau animée, mode nuit avec halo.
      La caméra vole vers la tour sélectionnée.
      Repli automatique en vue liste si la 3D est absente.
   ============================================================ */
const U = { pret: false, echec: false, actif: false, pause: false, noeuds: [], flux: [], autos: [], liens: [], cibles: [], balises: [], bateaux: [], orb: { th: .85, ph: 1.37, d: 0 }, cons: { th: .85, ph: 1.37, d: 0 }, decal: { x: 0, y: 0 }, survol: null, filtre: null, repos: 0 };
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const modeLeger = () => { // rendu allégé : demandé dans les réglages, ou appareil modeste détecté
  if (R.mode3d !== "auto") return R.mode3d === "leger";
  const coeurs = navigator.hardwareConcurrency || 8, mem = navigator.deviceMemory || 8;
  return coeurs <= 2 || mem <= 2 || (innerWidth < 820 && (coeurs <= 4 || mem <= 3));
};
const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
const estNuit = () => document.documentElement.dataset.theme === "nuit";
const distDefaut = () => (U.w && U.w < U.h ? 150 : 104);
const fraicheur = p => Math.max(0, Math.min(1, 1 - joursDepuis(p.derniere_maj) / 45));
const couleurDe = p => p.couleur || R.couleurs[p.type] || "#27457A";
const alea = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const melange = (a, b, k) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

/* Logos : image fournie (champ « logo »), pictogramme choisi (champ « icone »), sinon monogramme */
const PICTOS = {
  marche: '<path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/>',
  bibliotheque: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 13h8M8 17h6"/>',
  cours: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c2 2 10 2 12 0v-4.5M22 9v6"/>',
  reseau: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M2.5 19c.6-3.4 3-5 5.5-5s4.9 1.6 5.5 5M14.5 19c.3-2.4 1.3-3.6 2.8-3.6 1.8 0 3 1.4 3.4 3.6"/>',
  bot: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20.5a2 2 0 004 0"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  bulle: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12.5h5"/>',
  banque: '<path d="M3 9l9-5 9 5v1.5H3zM5.5 10.5V18M10 10.5V18M14 10.5V18M18.5 10.5V18M3 20h18"/>',
  mallette: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  cible: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
  calendrier: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  camembert: '<path d="M11 4a8.5 8.5 0 108.5 8.5H11z"/><path d="M14.5 3.5a7 7 0 016 6h-6z"/>',
  livre: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
  horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  coeur: '<path d="M12 20s-7-4.4-7-9.6A4 4 0 0112 8a4 4 0 017 2.4C19 15.6 12 20 12 20z"/>',
  telephone: '<path d="M6 3h4l1.5 4.5-2 1.5a12 12 0 005.5 5.5l1.5-2L21 14v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z"/>',
  avion: '<path d="M3 12l18-8-6 17-3.5-7z"/><path d="M11.5 14L21 4"/>',
  sport: '<path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10"/>',
  etoile: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>',
  stylo: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 013 3L8 18.5z"/><path d="M14.5 6l3.5 3.5"/>',
  cadeau: '<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M3 7h18v3H3zM12 7v13M12 7c-1.5-4-6-3.5-5-1 .6 1.4 3 1 5 1zm0 0c1.5-4 6-3.5 5-1-.6 1.4-3 1-5 1z"/>',
  bougies: '<path d="M7 3v4M7 15v6M17 2v5M17 13v8"/><rect x="5" y="7" width="4" height="8"/><rect x="15" y="7" width="4" height="6"/>'
};
const ICONES = ["auto", ...Object.keys(PICTOS)];
const monogramme = nom => { const m = String(nom || "?").replace(/[^\p{L}\p{N} ]/gu, "").trim().split(/\s+/); return (m.length > 1 ? m[0][0] + m[1][0] : m[0].slice(0, 2)).toUpperCase(); };
const pictoDe = p => PICTOS[p.icone] ? p.icone : PICTOS[p.vue] ? p.vue : p.type === "bot" ? "bot" : p.type === "site" ? "site" : null;
function tuile(p, classe = "") {
  const k = pictoDe(p);
  return `<span class="tuile ${classe}" style="--c:${esc(couleurDe(p))}">${k ? `<svg viewBox="0 0 24 24" aria-hidden="true">${PICTOS[k]}</svg>` : esc(monogramme(p.nom))}${p.logo ? `<img src="${esc(p.logo)}" alt="" data-erreur="oter">` : ""}${recent(p) ? '<i class="neuf" title="Mis à jour récemment"></i>' : ""}</span>`;
}

/* Modèles 3D réalisés dans Blender (fichiers GLB compressés du dossier assets/modeles) : façades en vraie géométrie,
   ombrage des creux déjà calculé. Chargés à la demande puis gardés en mémoire. Tant qu'un modèle manque (mode léger,
   premier lancement hors ligne, fichier absent), la tour dessinée par le code prend le relais. */
const MOD = { cache: new Map(), attente: new Set(), chargeur: null, vus: false };
function modele(nom) {
  if (MOD.cache.has(nom)) return MOD.cache.get(nom);
  if (MOD.attente.has(nom)) return null;
  try { if (!MOD.chargeur) { MOD.chargeur = new THREE.GLTFLoader(); const d = new THREE.DRACOLoader(); d.setDecoderPath("assets/lib/draco/"); MOD.chargeur.setDRACOLoader(d); } }
  catch { MOD.cache.set(nom, null); return null; }
  MOD.attente.add(nom);
  const fini = M => {
    MOD.cache.set(nom, M); MOD.attente.delete(nom); if (MOD.attente.size) return;
    clearTimeout(MOD.minuteur); MOD.minuteur = setTimeout(() => { if (!U.pret || S.vue !== "univers") return; if (!MOD.vus) { MOD.vus = true; U.tIntro = mouvementReduit ? -1e9 : performance.now(); } univConstruire(); }, 30);
  };
  MOD.chargeur.load(`assets/modeles/${nom}.glb`, g => {
    const pieces = [], bo = new THREE.Box3(); g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => { if (!o.isMesh) return; o.geometry.applyMatrix4(o.matrixWorld); o.geometry.userData.garde = true; o.geometry.computeBoundingBox(); bo.union(o.geometry.boundingBox); pieces.push({ geo: o.geometry, mat: o.material.name }); o.material.dispose(); });
    fini(pieces.length ? { pieces, bo, haut: bo.max.y, lx: bo.max.x - bo.min.x, lz: bo.max.z - bo.min.z } : null);
  }, undefined, () => fini(null));
  return null;
}

/* Moteur 3D (environ 750 Ko) : chargé à la première vue 3D seulement, pour une ouverture rapide au téléphone,
   où le réseau 2D s'affiche par défaut. Les fichiers viennent de l'app et sont chargés dans l'ordre. */
const SCRIPTS_3D = ["three.min", "CopyShader", "LuminosityHighPassShader", "GammaCorrectionShader", "EffectComposer", "RenderPass", "ShaderPass", "UnrealBloomPass", "GLTFLoader", "DRACOLoader"];
let charge3d = null;
const charger3D = () => charge3d ??= SCRIPTS_3D.reduce((p, n) => p.then(() => new Promise((ok, non) => { const s = document.createElement("script"); s.src = `assets/lib/${n}.js`; s.onload = ok; s.onerror = non; document.head.append(s); })), Promise.resolve())
  .catch(() => { if (!window.THREE) charge3d = null; }); // hors ligne : nouvel essai à la prochaine ouverture de la vue

function univInit() {
  if (U.pret || U.echec) return;
  if (!window.THREE) { U.echec = true; return; }
  const leger = modeLeger();
  try { U.r = new THREE.WebGLRenderer({ canvas: $("#u-canvas"), antialias: !leger, powerPreference: "high-performance" }); } catch { U.echec = true; return; }
  U.pr = U.prMax = leger ? 1 : Math.min(devicePixelRatio || 1, innerWidth < 820 ? 1.5 : 2); U.r.setPixelRatio(U.pr); U.o3 = new THREE.Object3D(); // sur téléphone, une définition de 1,5 suffit et ménage la batterie
  U.r.outputEncoding = THREE.sRGBEncoding; U.r.toneMapping = THREE.ACESFilmicToneMapping;
  U.r.shadowMap.enabled = !leger; U.r.shadowMap.type = THREE.PCFSoftShadowMap;
  U.r.shadowMap.autoUpdate = false; // les ombres ne sont recalculées que lorsque la ville change, pas à chaque image
  U.aniso = Math.min(8, U.r.capabilities.getMaxAnisotropy());
  U.scene = new THREE.Scene(); U.cam = new THREE.PerspectiveCamera(32, 1, 1.5, 1800);
  U.vise = new THREE.Vector3(...Q.CENTRE); U.viseCible = new THREE.Vector3(...Q.CENTRE);
  U.ciel = new THREE.HemisphereLight(0xffffff, 0xb9ad90, .7); U.scene.add(U.ciel);
  U.soleil = new THREE.DirectionalLight(0xfff1dc, 1.15); U.soleil.position.set(40, 54, 26); U.soleil.castShadow = !leger;
  Object.assign(U.soleil.shadow.camera, { left: -72, right: 72, top: 60, bottom: -60, near: 1, far: 240 }); U.soleil.shadow.camera.updateProjectionMatrix(); // sans ce recalcul, seule une petite zone centrale recevait des ombres
  { const def = innerWidth < 900 ? 2048 : 4096; U.soleil.shadow.mapSize.set(def, def); } // ombres statiques : calculées une fois, donc en haute définition
  U.soleil.shadow.bias = -.0012; U.soleil.shadow.normalBias = .09; U.scene.add(U.soleil);
  U.grp = new THREE.Group(); U.scene.add(U.grp); U.rayon = new THREE.Raycaster();
  // Post-traitement, comme au cinéma : halo des sources lumineuses, étalonnage des couleurs, vignette et grain léger.
  // Absent en mode léger ou si les scripts ne sont pas chargés : la scène s'affiche alors directement.
  if (!leger && THREE.EffectComposer && THREE.UnrealBloomPass && THREE.ShaderPass) {
    try {
      const cible = U.r.capabilities.isWebGL2 && THREE.WebGLMultisampleRenderTarget ? new THREE.WebGLMultisampleRenderTarget(4, 4, { format: THREE.RGBAFormat }) : new THREE.WebGLRenderTarget(4, 4, { format: THREE.RGBAFormat }); // garde l'anticrénelage
      cible.texture.encoding = THREE.sRGBEncoding; // l'image intermédiaire est stockée en sRGB : pas de paliers visibles dans les tons sombres
      cible.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); // profondeur sur 24 bits : sans elle, les surfaces proches (sol, routes) se strient
      U.compo = new THREE.EffectComposer(U.r, cible); U.compo.addPass(new THREE.RenderPass(U.scene, U.cam));
      U.halo = new THREE.UnrealBloomPass(new THREE.Vector2(512, 512), .3, .5, .9); U.compo.addPass(U.halo);
      U.etalon = new THREE.ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uVig: { value: .5 }, uSat: { value: 1.08 }, uCon: { value: 1.06 }, uGrain: { value: .028 }, uOmbres: { value: new THREE.Vector3(.96, 1, 1.06) }, uClairs: { value: new THREE.Vector3(1.05, 1, .95) } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uVig, uSat, uCon, uGrain; uniform vec3 uOmbres, uClairs; varying vec2 vUv;
          float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
          void main(){
            vec3 c = texture2D(tDiffuse, vUv).rgb;
            float l = dot(c, vec3(.2126, .7152, .0722));
            c = mix(vec3(l), c, uSat); c = (c - .5) * uCon + .5;                              // saturation, contraste
            c *= mix(uOmbres, uClairs, smoothstep(.15, .85, l));                               // ombres froides, lumières chaudes
            float d = distance(vUv, vec2(.5, .52)); c *= 1. - uVig * smoothstep(.38, 1., d);  // vignette
            c += (h21(vUv * 913. + fract(uT) * 7.) - .5) * uGrain;                            // grain
            gl_FragColor = vec4(clamp(c, 0., 1.), 1.);
          }` });
      U.compo.addPass(U.etalon);
    } catch { U.compo = null; }
  }
  if (reseau3d()) rxInit();
  const zone = $("#u-scene");
  new ResizeObserver(() => { const w = zone.clientWidth, h = zone.clientHeight; if (!w || !h) return; U.r.setSize(w, h, false); U.compo?.setPixelRatio(U.pr); U.compo?.setSize(w, h); U.cam.aspect = w / h; U.cam.fov = w < h ? 42 : 32; U.cam.updateProjectionMatrix(); U.w = w; U.h = h; if (!U.orb.d) U.orb.d = U.cons.d = reseau3d() ? rxDist() : distDefaut(); if (reseau3d() && U.noeuds.length && RX.portrait !== (w < h)) univConstruire(); }).observe(zone);
  // Commandes : glisser pour tourner, molette ou pincement pour zoomer, clic sur une tour pour ouvrir sa fiche
  const pts = new Map(); let ecart = 0, bouge = 0;
  const viser = e => { const r = zone.getBoundingClientRect(); U.souris = { x: e.clientX - r.left, y: e.clientY - r.top }; U.sourisBouge = true; };
  const zoomer = k => { U.dAvant = null; U.cons.d = Math.min(260, Math.max(U.dMin ?? 30, U.cons.d * k)); };
  zone.addEventListener("pointerdown", e => { U.repos = 0; if (e.target.closest(".u-noeud")) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); bouge = 0; zone.setPointerCapture(e.pointerId); });
  zone.addEventListener("pointermove", e => {
    viser(e); const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; bouge += Math.abs(dx) + Math.abs(dy); U.repos = 0;
    if (pts.size === 1) { U.cons.th -= dx * .006; U.cons.ph = Math.min(U.phMax ?? 1.5, Math.max(U.phMin ?? .3, U.cons.ph - dy * .005)); }
    else if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (ecart) zoomer(ecart / d); ecart = d; }
  });
  const fin = e => {
    if (pts.has(e.pointerId) && pts.size === 1 && bouge < 7) { viser(e); const n = viserNoeud(); if (n) activer(n); else fermerFiche(); }
    pts.delete(e.pointerId); ecart = 0; if (e.pointerType !== "mouse") U.souris = null;
  };
  zone.addEventListener("pointerup", fin); zone.addEventListener("pointercancel", fin);
  zone.addEventListener("pointerleave", () => { U.souris = null; });
  zone.addEventListener("wheel", e => { e.preventDefault(); U.repos = 0; zoomer(1 + Math.sign(e.deltaY) * .08); }, { passive: false });
  document.fonts?.ready.then(() => { if (U.pret && S.vue === "univers") univConstruire(); }); // redessine les textes quand les polices sont prêtes
  U.pret = true;
}
const activer = n => n.centre ? (location.hash = "#/agent") : ouvrirFiche(n.p.id);
function viserNoeud() {
  if (!U.souris || !U.w) return null;
  U.rayon.setFromCamera({ x: U.souris.x / U.w * 2 - 1, y: -(U.souris.y / U.h) * 2 + 1 }, U.cam);
  return U.rayon.intersectObjects(U.cibles, false)[0]?.object.userData.noeud || null;
}
/* La caméra vole vers la tour dont la fiche est ouverte, puis revient à la vue d'ensemble */
function univViser(n) {
  if (!U.pret || !U.vise) return;
  if (reseau3d()) return rxViser(n);
  const tour = a => ((a - U.cons.th + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; // plus court chemin angulaire
  if (n && !n.centre) { U.dAvant ??= U.cons.d; U.phAvant ??= U.cons.ph; U.viseCible.set(n.sol.x, Math.min(9, n.sommet.y * .55), n.sol.z); U.cons.d = U.w < U.h ? 92 : 58; U.cons.ph = Math.min(U.cons.ph, 1.08); U.cons.th += tour(n.th); } // la caméra s'élève pour dégager la tour de ses voisines
  else { U.viseCible.set(...Q.CENTRE); if (U.dAvant) U.cons.d = U.dAvant; if (U.phAvant) U.cons.ph = U.phAvant; U.dAvant = U.phAvant = null; }
}

/* ---------- Textures dessinées dans des canevas (aucune image à télécharger) ---------- */
function texture(canevas, rx = 1, ry = 1) { const t = new THREE.CanvasTexture(canevas); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = U.aniso || 1; return t; }
function facade(coul, graine, nuit, style = "rideau") {
  /* Textures de façade dessinées dans un canevas. Styles :
     rideau (mur-rideau de verre), bandes (fenêtres en bandeau et allèges de pierre), sombre (verre noir à ailettes),
     pierre (immeuble haussmannien), marbre (panneaux clairs de la Grande Arche). */
  const h = alea(graine), c = document.createElement("canvas"), e = document.createElement("canvas"); c.width = 256; c.height = 512; e.width = 128; e.height = 256;
  const x = c.getContext("2d"), y = e.getContext("2d"), verreC = melange(melange(coul, "#A9C3DA", .62), "#0E141F", nuit ? .55 : .1);
  y.fillStyle = "#000"; y.fillRect(0, 0, 128, 256);
  const allumer = (i, j, lx, ly, lw, lh, proba) => { const on = h() < proba; y.fillStyle = on ? "#FFCB74" : nuit ? "#0B111D" : "#04060A"; y.fillRect(lx, ly, lw, lh); return on; };
  let mat = { metalness: .66, roughness: .2 };
  if (style === "marbre") {
    x.fillStyle = nuit ? "#8D8F96" : "#DFDBD1"; x.fillRect(0, 0, 256, 512); x.strokeStyle = nuit ? "#6E7078" : "#BDB8AC"; x.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, 512); x.stroke(); } for (let j = 0; j <= 16; j++) { x.beginPath(); x.moveTo(0, j * 32); x.lineTo(256, j * 32); x.stroke(); }
    mat = { metalness: .12, roughness: .5 };
  } else if (style === "pierre") {
    x.fillStyle = nuit ? "#3A3A40" : melange("#DCD2BC", coul, .12); x.fillRect(0, 0, 256, 512);
    for (let j = 0; j < 4; j++) { x.fillStyle = nuit ? "rgba(255,255,255,.05)" : "rgba(120,100,70,.22)"; x.fillRect(0, j * 128 + 118, 256, 6); // corniche
      for (let i = 0; i < 5; i++) { const vx = i * 51 + 14, vy = j * 128 + 26, on = allumer(i, j, vx / 2, vy / 2, 12, 39, nuit ? .32 : 0);
        x.fillStyle = on && nuit ? "#FFD88A" : nuit ? "#141A26" : "#3F4A58"; x.fillRect(vx, vy, 24, 78); x.fillStyle = nuit ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.5)"; x.fillRect(vx - 3, vy + 78, 30, 4); x.fillStyle = "rgba(20,24,34,.5)"; x.fillRect(vx, vy + 50, 24, 2); } }
    mat = { metalness: 0, roughness: .92 };
  } else if (style === "bandes") {
    for (let j = 0; j < 8; j++) { x.fillStyle = nuit ? "#2B2F3A" : melange("#D6CDBA", coul, .1); x.fillRect(0, j * 64, 256, 26); x.fillStyle = verreC; x.fillRect(0, j * 64 + 26, 256, 38);
      for (let i = 0; i < 8; i++) { const on = allumer(i, j, i * 16, j * 32 + 13, 15, 19, nuit ? .26 : .08); if (on && nuit) { x.fillStyle = "#FFD88A"; x.fillRect(i * 32 + 1, j * 64 + 27, 30, 36); } x.fillStyle = "rgba(8,12,20,.5)"; x.fillRect(i * 32, j * 64 + 26, 2, 38); }
      const g = x.createLinearGradient(0, j * 64 + 26, 0, j * 64 + 64); g.addColorStop(0, "rgba(255,255,255,.22)"); g.addColorStop(1, "rgba(0,0,0,.12)"); x.fillStyle = g; x.fillRect(0, j * 64 + 26, 256, 38); }
    mat = { metalness: .3, roughness: .42 };
  } else if (style === "sombre") {
    x.fillStyle = melange(melange(coul, "#1B2433", .8), "#05070B", nuit ? .5 : .15); x.fillRect(0, 0, 256, 512);
    for (let j = 0; j < 16; j++) { x.fillStyle = "rgba(255,255,255,.05)"; x.fillRect(0, j * 32, 256, 2); for (let i = 0; i < 8; i++) if (allumer(i, j, i * 16 + 1, j * 16 + 2, 14, 12, nuit ? .17 : .04) && nuit) { x.fillStyle = "#FFD88A"; x.fillRect(i * 32 + 3, j * 32 + 5, 26, 24); } }
    for (let i = 0; i < 8; i++) { x.fillStyle = "rgba(200,215,235,.2)"; x.fillRect(i * 32, 0, 3, 512); }
    mat = { metalness: .85, roughness: .14 };
  } else {
    x.fillStyle = melange(coul, "#0E141F", nuit ? .72 : .55); x.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const on = allumer(i, j, i * 32 + 2, j * 32 + 6, 28, 21, nuit ? .27 : .1), ton = h(), vx = i * 64 + 4, vy = j * 64 + 12;
      x.fillStyle = on && nuit ? "#FFD88A" : melange(verreC, "#0E141F", ton * .22); x.fillRect(vx, vy, 56, 42);
      const g = x.createLinearGradient(vx, vy, vx + 56, vy + 42); g.addColorStop(0, "rgba(255,255,255,.26)"); g.addColorStop(.45, "rgba(255,255,255,.04)"); g.addColorStop(1, "rgba(0,0,0,.14)"); x.fillStyle = g; x.fillRect(vx, vy, 56, 42);
      x.fillStyle = "rgba(8,12,20,.42)"; x.fillRect(vx + 27, vy, 2, 42); if (!on && h() < .16) { x.fillStyle = "rgba(235,230,215,.5)"; x.fillRect(vx, vy, 56, 8 + h() * 16); } }
    x.fillStyle = "rgba(255,255,255,.07)"; for (let j = 0; j < 8; j++) x.fillRect(0, j * 64 + 2, 256, 3);
  }
  return { c, e, mat, id: style + coul + graine + nuit };
}
function halo(coul) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, coul); g.addColorStop(.35, coul + "99"); g.addColorStop(1, coul + "00"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
/* Enseigne (logo) : carré arrondi à la couleur de la fiche, pictogramme blanc, monogramme ou image fournie */
function enseigne(p, coul) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = U.aniso || 1;
  const fond = (clair) => {
    x.clearRect(0, 0, 256, 256); const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, clair ? "#FFFFFF" : melange(coul, "#FFFFFF", .28)); g.addColorStop(1, clair ? "#F1ECE0" : melange(coul, "#000000", .12));
    x.beginPath(); x.roundRect ? x.roundRect(10, 10, 236, 236, 54) : x.rect(10, 10, 236, 236); x.fillStyle = g; x.fill(); x.lineWidth = 7; x.strokeStyle = clair ? coul : "rgba(255,255,255,.55)"; x.stroke();
  };
  const pastille = () => { if (p.neuf) { x.beginPath(); x.arc(212, 44, 24, 0, 6.3); x.fillStyle = "#fff"; x.fill(); x.beginPath(); x.arc(212, 44, 17, 0, 6.3); x.fillStyle = "#E0A526"; x.fill(); } t.needsUpdate = true; };
  fond(false); x.fillStyle = p.texte || "#fff"; x.font = `600 108px ${cssVar("--titre") || "serif"}`; x.textAlign = "center"; x.textBaseline = "middle";
  if (!p.picto) x.fillText(p.mono, 128, 136); pastille();
  const image = (src, apres) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { try { apres(im); } catch {} }; im.src = src; };
  if (p.picto) image("data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="160" height="160" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${PICTOS[p.picto]}</svg>`), im => { x.drawImage(im, 48, 48, 160, 160); pastille(); });
  if (p.logo) image(p.logo, im => { fond(true); const k = Math.min(184 / im.width, 184 / im.height); x.drawImage(im, 128 - im.width * k / 2, 128 - im.height * k / 2, im.width * k, im.height * k); pastille(); });
  return t;
}
/* L'information utile de chaque fiche, affichée dans la bulle au survol de sa tour */
function infoEcran(p) {
  const court = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  if (p.vue === "marche") { const t = tab(D.market?.tickers)[0]; if (t) return { valeur: fNb(t.cours), detail: `${t.nom || t.symbole}  ${t.variation_pct >= 0 ? "▲ +" : "▼ −"}${Math.abs(+t.variation_pct || 0).toFixed(2).replace(".", DEC())} %`, ton: t.variation_pct >= 0 ? "#6FE0A6" : "#FF8C73", serie: tab(t.historique).slice(-40).map(x => x.c) }; }
  if (p.vue === "bibliotheque") { const B = tab(D["morning-brief"]?.briefs), d = B.map(b => b.date).sort().pop(); return { valeur: `${B.length} brief${B.length > 1 ? "s" : ""}`, detail: d ? "Dernier : " + fDate(d) : "Aucun brief pour l'instant" }; }
  if (p.vue === "cours") { const ex = tab(D.courses?.cours).filter(c => c.examen?.date && joursDepuis(c.examen.date) <= 0).sort((a, b) => a.examen.date.localeCompare(b.examen.date))[0]; return ex ? { valeur: `J-${-joursDepuis(ex.examen.date)}`, detail: "Examen : " + court(ex.nom, 26), ton: "#FFD27A" } : { valeur: `${tab(D.courses?.cours).length} cours`, detail: "Aucun examen à venir" }; }
  if (p.vue === "calendrier") {
    const auj = isoJour(new Date()), h = new Date().toTimeString().slice(0, 5), fin = new Date(); fin.setDate(fin.getDate() + 45);
    const o = occurrences(auj, isoJour(fin)).find(x => x.date > auj || !x.e.debut || (x.e.fin || x.e.debut) >= h);
    return o ? { valeur: o.date === auj ? (o.e.debut || "Aujourd'hui") : fDate(o.date).replace(/ \d{4}$/, ""), detail: court(o.e.titre, 34), ton: o.date === auj ? "#FFD27A" : undefined } : { valeur: "Libre", detail: "Aucun événement à venir" };
  }
  if (p.vue === "reseau") { const j = jourNet(); if (j) { const A = tab(j.actions), f = A.filter(a => a.fait).length; return { valeur: `${f}/${A.length}`, detail: "actions networking du jour", ton: f < A.length ? "#FFD27A" : "#6FE0A6" }; } const n = relances().length; return { valeur: String(n), detail: n > 1 ? "relances à faire" : "relance à faire", ton: n ? "#FFD27A" : "#6FE0A6" }; }
  return { valeur: court(p.statut || p.type, 14), detail: court(tab(p.prochaines_actions)[0] || p.objectif, 34) };
}
/* Le quartier s'inspire de La Défense : la Grande Arche à l'ouest, l'esplanade piétonne dans l'axe, les tours de part
   et d'autre, le boulevard circulaire autour, puis la Seine, le pont de Neuilly et l'avenue qui file vers l'Étoile. */
const Q = { LX: 60, LZ: 40, RX: 44, RZ: 27, ARCHE: -36, SEINE: 56, ETOILE: 126, XS: [-22, -13, -4, 5, 14, 23], RANGS: [10.5, 18.5], CENTRE: [4, 6.5, 0] };
function textureQuartier(nuit, large, tours, voisins, lampes) {
  const s = large / (2 * Q.LX), haut = Math.round(2 * Q.LZ * s), c = document.createElement("canvas"); c.width = large; c.height = haut;
  const x = c.getContext("2d"), h = alea(7), X = v => (v + Q.LX) * s, Z = v => (v + Q.LZ) * s, base = nuit ? "#161C29" : "#B4AEA0";
  x.fillStyle = base; x.fillRect(0, 0, large, haut);
  for (let i = 0; i < 3200; i++) { x.fillStyle = `rgba(${nuit ? "255,255,255" : "50,42,28"},${h() * .05})`; x.fillRect(h() * large, h() * haut, 2 + h() * 4, 2 + h() * 4); }
  const bitume = nuit ? "#0C111A" : "#454A55", marque = nuit ? "rgba(255,225,150,.45)" : "rgba(255,255,255,.7)", bord = nuit ? "#283042" : "#DDD7CA";
  const voie = (trace, larg, tirets = true) => { x.setLineDash([]); x.lineWidth = (larg + .55) * s; x.strokeStyle = bord; trace(); x.stroke(); x.lineWidth = larg * s; x.strokeStyle = bitume; trace(); x.stroke(); if (tirets) { x.lineWidth = .1 * s; x.strokeStyle = marque; x.setLineDash([.8 * s, .8 * s]); trace(); x.stroke(); x.setLineDash([]); } };
  const ellipse = (rx, rz) => { x.beginPath(); x.ellipse(X(0), Z(0), rx * s, rz * s, 0, 0, 6.2832); };
  // intérieur du boulevard circulaire : dallage urbain, rues de desserte
  x.save(); ellipse(Q.RX, Q.RZ); x.clip(); x.fillStyle = nuit ? "#1B2231" : "#C7C1B2"; x.fillRect(0, 0, large, haut);
  [-17.5, -8.5, .5, 9.5, 18.5, 27.5].forEach(vx => voie(() => { x.beginPath(); x.moveTo(X(vx), 0); x.lineTo(X(vx), haut); }, 1.3, false));
  [-14.5, 14.5].forEach(vz => voie(() => { x.beginPath(); x.moveTo(0, Z(vz)); x.lineTo(large, Z(vz)); }, 1.3, false));
  // passages piétons aux carrefours
  x.fillStyle = marque; [-17.5, -8.5, .5, 9.5, 18.5, 27.5].forEach(vx => [-14.5, 14.5].forEach(vz => [-1, 1].forEach(c => { for (let k = -2; k <= 2; k++) { x.fillRect(X(vx + k * .24 - .07), Z(vz + c * 1.05 - .22), .14 * s, .44 * s); x.fillRect(X(vx + c * 1.05 - .22), Z(vz + k * .24 - .07), .44 * s, .14 * s); } })));
  x.restore();
  // joints de dallage sur tout le quartier, à peine visibles : ils donnent l'échelle
  x.save(); ellipse(Q.RX - 1.6, Q.RZ - 1.6); x.clip(); x.globalCompositeOperation = "multiply"; x.strokeStyle = nuit ? "rgba(200,205,220,.9)" : "rgba(196,186,166,.55)"; x.lineWidth = Math.max(1, s * .035); x.beginPath();
  for (let vx = -Q.RX; vx <= Q.RX; vx += .8) { x.moveTo(X(vx), 0); x.lineTo(X(vx), haut); } for (let vz = -Q.RZ; vz <= Q.RZ; vz += .8) { x.moveTo(0, Z(vz)); x.lineTo(large, Z(vz)); } x.stroke(); x.restore();
  voie(() => ellipse(Q.RX, Q.RZ), 2.6); // boulevard circulaire
  voie(() => { x.beginPath(); x.moveTo(X(35), Z(0)); x.lineTo(X(Q.LX), Z(0)); }, 2.8); // sortie vers le pont de Neuilly
  // pelouses à la pointe est
  [[36, -9, 5.5, 3.2], [36, 9, 5.5, 3.2], [-30, -16, 4, 2.6], [-30, 16, 4, 2.6]].forEach(([px, pz, rx, rz]) => { x.beginPath(); x.ellipse(X(px), Z(pz), rx * s, rz * s, 0, 0, 6.3); x.fillStyle = nuit ? "#1D3226" : "#86AD6B"; x.fill(); x.lineWidth = .3 * s; x.strokeStyle = nuit ? "#294634" : "#74995B"; x.stroke(); });
  // esplanade : dalle claire, calepinage, bassin
  const dalle = (x0, z0, x1, z1, r, coul) => { x.beginPath(); x.roundRect ? x.roundRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s, r * s) : x.rect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s); x.fillStyle = coul; x.fill(); };
  dalle(-31, -4.7, 34.5, 4.7, .9, nuit ? "#2A3245" : "#E3DDCE");
  x.strokeStyle = nuit ? "rgba(255,255,255,.05)" : "rgba(110,95,60,.16)"; x.lineWidth = 1; x.beginPath(); for (let vx = -30; vx <= 34; vx += 1.6) { x.moveTo(X(vx), Z(-4.6)); x.lineTo(X(vx), Z(4.6)); } for (let vz = -4; vz <= 4; vz += 1.6) { x.moveTo(X(-31), Z(vz)); x.lineTo(X(34.5), Z(vz)); } x.stroke();
  dalle(-31, -.5, 34.5, .5, 0, nuit ? "rgba(255,255,255,.04)" : "rgba(150,125,80,.13)"); // bande centrale dans l'axe
  dalle(2, -1.7, 12, 1.7, .5, nuit ? "#16324A" : "#6FA3C4"); dalle(2.3, -1.4, 11.7, 1.4, .4, nuit ? "#1B4264" : "#8FBEDA"); // bassin
  dalle(-42.5, -6.2, -30.5, 6.2, .6, nuit ? "#2F384C" : "#ECE7DA"); for (let k = 0; k < 6; k++) dalle(-31 + k * .32, -5.2, -30.9 + k * .32, 5.2, 0, nuit ? "rgba(255,255,255,.05)" : "rgba(120,105,75,.2)"); // parvis et marches de l'Arche
  // parcelles des tours : parvis clair, liseré à la couleur de la fiche, ombre de contact
  tours.forEach(t => { dalle(t.x - 2.9, t.z - 2.9, t.x + 2.9, t.z + 2.9, .6, melange(t.coul, nuit ? "#1B2231" : "#EDE8DC", nuit ? .7 : .82)); x.lineWidth = .22 * s; x.strokeStyle = t.coul; x.stroke(); });
  if (!nuit) [...tours.map(t => [t.x, t.z, 4.6, .4]), ...voisins.map(v => [v[0], v[1], 4, .3]), [Q.ARCHE - 3.6, -3.6, 3, .3], [Q.ARCHE - 3.6, 3.6, 3, .3], [Q.ARCHE + 3.6, -3.6, 3, .3], [Q.ARCHE + 3.6, 3.6, 3, .3]].forEach(([cx, cz, r, a]) => { const g = x.createRadialGradient(X(cx), Z(cz), .7 * s, X(cx), Z(cz), r * s); g.addColorStop(0, `rgba(30,25,16,${a})`); g.addColorStop(1, "rgba(30,25,16,0)"); x.fillStyle = g; x.fillRect(X(cx - r), Z(cz - r), 2 * r * s, 2 * r * s); });
  if (nuit) lampes.forEach(([lx, lz]) => { const g = x.createRadialGradient(X(lx), Z(lz), 0, X(lx), Z(lz), 3.2 * s); g.addColorStop(0, "rgba(255,205,130,.75)"); g.addColorStop(.4, "rgba(255,205,130,.3)"); g.addColorStop(1, "rgba(255,205,130,0)"); x.fillStyle = g; x.fillRect(X(lx - 3.2), Z(lz - 3.2), 6.4 * s, 6.4 * s); });
  // bords fondus dans le sol lointain
  const rgb = nuit ? "22,28,41" : "180,174,160"; [[0, 0, 5 * s, 0], [large, 0, large - 5 * s, 0], [0, 0, 0, 5 * s], [0, haut, 0, haut - 5 * s]].forEach(([x0, y0, x1, y1]) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(0, 0, large, haut); });
  const t = texture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return { t, base };
}

function univConstruire() {
  rendreListeUnivers();
  if (!U.pret) return;
  if (reseau3d()) return rxConstruire();
  // Nettoyage de la scène précédente
  U.grp.traverse(o => { if (!o.geometry?.userData.garde) o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.emissiveMap?.dispose(); m.normalMap?.dispose(); m.dispose(); }); });
  while (U.grp.children.length) U.grp.remove(U.grp.children[0]);
  U.envTex?.dispose();
  const zoneLogos = $("#u-labels"); zoneLogos.innerHTML = `<div id="u-bulle"></div>`;
  Object.assign(U, { noeuds: [], autos: [], liens: [], cibles: [], balises: [], survol: null, etat: "" });
  const nuit = estNuit(), leger = modeLeger(), ombres = !leger, h = alea(20261112), V = (x, y, z) => new THREE.Vector3(x, y, z), fond = new THREE.Color(cssVar("--fond")), fondHex = "#" + fond.getHexString();
  if (U.tIntro === undefined) U.tIntro = mouvementReduit ? -1e9 : performance.now(); // les tours sortent de terre au premier affichage

  // ---------- Lumière, ciel, reflets ----------
  const lin = c => new THREE.Color(c).convertSRGBToLinear();
  const brume = leger ? fond : lin(nuit ? "#0B1122" : "#D8C3AC"); // la brume prend la couleur de l'horizon : fin d'après-midi dorée, ou nuit bleue
  U.scene.background = brume; U.scene.fog = new THREE.Fog(brume, 120, 330);
  U.r.toneMappingExposure = nuit ? 1.18 : (leger ? .95 : 1.0);
  U.ciel.intensity = nuit ? (leger ? .66 : .62) : (leger ? .42 : .34); U.ciel.color.set(nuit ? 0x7f95d0 : (leger ? 0xdfeaff : 0xa9c2ee)); U.ciel.groundColor.set(nuit ? 0x0c111c : (leger ? 0xc7b99a : 0x8a7560));
  U.soleil.intensity = nuit ? .6 : (leger ? 1.2 : 1.85); U.soleil.color.set(nuit ? 0x9db4ff : (leger ? 0xfff0d6 : 0xffd3a1));
  if (leger) U.soleil.position.set(46, 58, 34); else if (nuit) U.soleil.position.set(-38, 62, -44); else U.soleil.position.set(54, 31, -60); // soleil bas : ombres longues, lumière chaude
  if (U.halo) { U.halo.strength = nuit ? .85 : .24; U.halo.radius = nuit ? .62 : .45; U.halo.threshold = nuit ? .6 : .9; const u = U.etalon.uniforms; u.uVig.value = nuit ? .62 : .46; u.uSat.value = nuit ? 1.12 : 1.1; u.uOmbres.value.set(...(nuit ? [.92, .98, 1.1] : [.95, 1, 1.07])); u.uClairs.value.set(...(nuit ? [1.04, 1, .97] : [1.06, 1, .93])); }
  const degradeCiel = (arrets, nuages) => { const cs = document.createElement("canvas"); cs.width = 512; cs.height = 256; const xs = cs.getContext("2d"), g = xs.createLinearGradient(0, 0, 0, 256), hn = alea(31); arrets.forEach(([a, b]) => g.addColorStop(a, b)); xs.fillStyle = g; xs.fillRect(0, 0, 512, 256);
    for (let i = 0; i < (nuages ? 26 : 0); i++) { const cx = hn() * 512, cy = 34 + hn() * 78, rx = 26 + hn() * 46; for (let k = 0; k < 5; k++) { const px = cx + (hn() - .5) * rx * 1.6, py = cy + (hn() - .5) * 9, r = rx * (.35 + hn() * .4), gg = xs.createRadialGradient(px, py, 0, px, py, r); gg.addColorStop(0, "rgba(255,255,255,.5)"); gg.addColorStop(1, "rgba(255,255,255,0)"); xs.save(); xs.translate(px, py); xs.scale(1, .42); xs.translate(-px, -py); xs.fillStyle = gg; xs.fillRect(px - r, py - r, 2 * r, 2 * r); xs.restore(); } }
    const t = new THREE.CanvasTexture(cs); t.encoding = THREE.sRGBEncoding; return t; };
  if (!leger) {
    // Ciel calculé au pixel près : dégradé du zénith à l'horizon, lueur chaude autour du soleil, voile de nuages. Le même ciel sert
    // de carte de reflets (avec une ligne d'immeubles à l'horizon) : c'est lui qu'on voit dans le verre des tours et dans la Seine.
    const dirS = U.soleil.position.clone().normalize();
    const matCiel = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uS: { value: dirS }, uN: { value: nuit ? 1 : 0 }, uH: { value: new THREE.Vector3(brume.r, brume.g, brume.b) } },
      vertexShader: "varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec3 vD; uniform vec3 uS, uH; uniform float uN;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
        float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * bruit(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
        void main(){
          vec3 d = normalize(vD); float h = d.y, s = max(dot(d, uS), 0.), t = pow(clamp(h, 0., 1.), .45);
          vec3 zen = mix(vec3(.075, .2, .52), vec3(.003, .006, .024), uN), cs = mix(vec3(1., .66, .36), vec3(.5, .6, 1.), uN);
          vec3 c = mix(uH, zen, t);
          c += cs * (pow(s, 5.) * .3 + pow(s, 40.) * .6) * mix(1., .18, uN) * (1. - t * .6);   // le ciel se réchauffe près du soleil
          c += cs * pow(s, 1500.) * mix(26., 7., uN);                                            // disque de l'astre
          if (h > 0.) { vec2 p = d.xz / (h + .14) * 1.25; float k = smoothstep(.5, .8, fbm(p + vec2(3.1, 1.7))) * smoothstep(0., .2, h) * .8;
            vec3 cn = mix(mix(vec3(.9, .7, .56), vec3(1., .9, .82), t) + cs * pow(s, 3.) * .45, vec3(.035, .05, .1), uN); c = mix(c, cn, k); }
          c = mix(c, uH * .82, smoothstep(0., -.05, h));
          gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <encodings_fragment>
        }` });
    const sc = new THREE.Scene(); sc.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), matCiel()));
    const hz = alea(77), teintesH = (nuit ? ["#0f1626", "#18223a", "#0b101c", "#202c48"] : ["#8d96a2", "#a9adb3", "#767d89", "#bcb9b2"]).map(c => new THREE.MeshBasicMaterial({ color: lin(c) }));
    for (let i = 0; i < 54; i++) { const a = i / 54 * 6.2832 + hz() * .1, r = 30 + hz() * 9, hh = 1.5 + hz() * hz() * 15, m = new THREE.Mesh(new THREE.BoxGeometry(2.4 + hz() * 3, hh, 2.4 + hz() * 3), teintesH[i % 4]); m.position.set(Math.cos(a) * r, hh / 2 - 1.2, Math.sin(a) * r); m.rotation.y = -a; sc.add(m); }
    { const solR = new THREE.Mesh(new THREE.CircleGeometry(49, 24), new THREE.MeshBasicMaterial({ color: lin(nuit ? "#0d1220" : "#aaa092") })); solR.rotation.x = -Math.PI / 2; solR.position.y = -1.2; sc.add(solR); }
    const pm = new THREE.PMREMGenerator(U.r); U.envTex = pm.fromScene(sc, .012).texture; U.scene.environment = U.envTex; pm.dispose(); sc.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
    U.grp.add(new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 20), matCiel()));
  } else {
    U.scene.environment = null;
    U.grp.add(new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.MeshBasicMaterial({ map: degradeCiel(nuit ? [[0, "#03050B"], [.3, "#0A1226"], [.5, fondHex], [1, fondHex]] : [[0, "#6FA6E0"], [.28, "#A9CBEC"], [.47, fondHex], [1, fondHex]], !nuit), side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false })));
    const astre = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(nuit ? "#DCE6FF" : "#FFF4D6"), transparent: true, fog: false, depthWrite: false, toneMapped: false })); astre.position.copy(U.soleil.position).normalize().multiplyScalar(820); astre.scale.setScalar(nuit ? 70 : 230); U.grp.add(astre);
  }
  if (nuit) { const pe = []; for (let i = 0; i < 600; i++) { const a = h() * 6.283, b = Math.acos(h() * .96); pe.push(860 * Math.sin(b) * Math.cos(a), 860 * Math.cos(b), 860 * Math.sin(b) * Math.sin(a)); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pe, 3)); U.grp.add(new THREE.Points(ge, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: .75, fog: false, depthWrite: false }))); }

  // ---------- Outils de construction ----------
  const maille = (geo, mat, x, y, z, parent) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = ombres; (parent || U.grp).add(m); return m; };
  const std = o => { const m = new THREE.MeshStandardMaterial(o); if (o.color !== undefined) m.color.convertSRGBToLinear(); if (o.emissive !== undefined) m.emissive.convertSRGBToLinear(); return m; }; // couleurs saisies en sRGB
  const cacheVerre = new Map(), verre = (F, rx, ry) => { const cle = `${F.id}|${rx}|${ry}`; if (!cacheVerre.has(cle)) { const m = std({ map: texture(F.c, rx, ry), emissiveMap: texture(F.e, rx, ry), emissive: 0xffffff, emissiveIntensity: nuit ? 1.25 : .1, metalness: leger ? Math.min(.2, F.mat.metalness) : F.mat.metalness, roughness: F.mat.roughness, envMapIntensity: nuit ? .6 : 1.25 }); m.userData.base = m.emissiveIntensity; cacheVerre.set(cle, m); } return cacheVerre.get(cle); };
  const toit = std({ color: nuit ? 0x232a3a : 0x7d7a74, roughness: .9 }), pierre = std({ color: nuit ? 0x39425a : 0xd4cdbd, roughness: .85 }), sombre = std({ color: nuit ? 0xd8d2c2 : 0x2a3142, roughness: .6 });
  const trame = (w, hh) => [Math.max(1, Math.round(w / 1.3)), Math.max(1, Math.round(hh / 2.6))];
  const caisse = (w, hh, d) => { const g = new THREE.BoxGeometry(w, hh, d), ix = Array.from(g.index.array); g.setIndex([...ix.slice(0, 12), ...ix.slice(24, 36), ...ix.slice(12, 24)]); g.clearGroups(); g.addGroup(0, 24, 0); g.addGroup(24, 12, 1); return g; }; // boîte en deux groupes (murs, dessus) : deux appels de dessin au lieu de six
  const boite = (F, w, hh, d, x, y, z, parent) => maille(caisse(w, hh, d), [verre(F, ...trame(Math.max(w, d), hh)), toit], x, y + hh / 2, z, parent);
  const biseau = (geo, hh, pente) => { // toit en pente : on abaisse le haut d'un côté et on garde les étages horizontaux
    const p = geo.attributes.position, uv = geo.attributes.uv; let xmin = Infinity, xmax = -Infinity; for (let i = 0; i < p.count; i++) { xmin = Math.min(xmin, p.getX(i)); xmax = Math.max(xmax, p.getX(i)); }
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { const k = (p.getX(i) - xmin) / (xmax - xmin), ny = hh / 2 - k * pente * hh; p.setY(i, ny); if (Math.abs(geo.attributes.normal.getY(i)) < .5) uv.setY(i, (ny + hh / 2) / hh); }
    geo.computeVertexNormals(); return geo; };
  const lueur = (coul, taille, x, y, z, parent) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(coul), transparent: true, depthWrite: false, toneMapped: false })); s.scale.setScalar(taille); s.position.set(x, y, z); (parent || U.grp).add(s); return s; };
  const geoB = caisse(1, 1, 1), o3 = U.o3;
  // Modèles Blender : les matériaux sont recréés ici d'après leur nom, pour suivre le thème (jour, nuit) et la couleur de chaque fiche
  const EM = .08, modeles = !leger && !!(THREE.GLTFLoader && THREE.DRACOLoader); // un mètre de modèle = 0,08 unité de scène
  const stdM = o => std({ vertexColors: true, ...o }); // l'ombrage des creux est stocké dans les couleurs de sommets
  const FIXES = {
    alu: () => stdM({ color: nuit ? 0x7d8494 : 0xb9bec6, metalness: .9, roughness: .36 }), noir: () => stdM({ color: 0x15181e, metalness: .6, roughness: .42 }),
    bronze: () => stdM({ color: nuit ? 0x6b4d2c : 0x8d6436, metalness: .88, roughness: .38 }), pierre: () => stdM({ color: nuit ? 0x565d74 : 0xd9d1bf, roughness: .85 }),
    beton: () => stdM({ color: nuit ? 0x6a7186 : 0xecebe6, roughness: .7 }), toit: () => stdM({ color: nuit ? 0x232a3a : 0x55565b, roughness: .92 }),
    tech: () => stdM({ color: nuit ? 0x4a5162 : 0x8d9299, metalness: .45, roughness: .55 }), vegetal: () => stdM({ color: nuit ? 0x1f3a2b : 0x4c8a3c, roughness: .95, envMapIntensity: .3 }),
    ecorce: () => stdM({ color: nuit ? 0x2a2420 : 0x5f4832, roughness: 1 }), marbre: () => stdM({ color: nuit ? 0x8d909c : 0xe9e6de, metalness: .05, roughness: .42 }),
    zinc: () => stdM({ color: nuit ? 0x2b3140 : 0x8a9099, metalness: .35, roughness: .55 }), chaussee: () => stdM({ color: nuit ? 0x0c111a : 0x3d424c, roughness: .9 }),
    coque: () => stdM({ color: nuit ? 0x9aa0b0 : 0xf2f0ea, roughness: .5, metalness: .1 }), carrosserie: () => stdM({ color: 0xffffff, metalness: .6, roughness: .28 }), pneu: () => stdM({ color: 0x0c0c0e, roughness: .9 }), rouge: () => stdM({ color: nuit ? 0x8a1f18 : 0xc8281c, metalness: .2, roughness: .45 }),
    fer: () => stdM({ color: nuit ? 0x8a7450 : 0x6b5947, roughness: .7, emissive: 0xffb44a, emissiveIntensity: nuit ? .5 : 0 }), toile: () => stdM({ color: nuit ? 0x9aa0b0 : 0xf4f3ee, roughness: .8 }),
    hall: () => stdM({ color: nuit ? 0x2a2218 : 0x1a222c, metalness: nuit ? .2 : .9, roughness: .12, emissive: 0xffcf8a, emissiveIntensity: nuit ? 1.15 : .06 }), // halls d'entrée éclairés la nuit
    lumiere: () => stdM({ color: 0xfff3d6, emissive: 0xffe6b0, emissiveIntensity: nuit ? 2.2 : .35, roughness: .5 })
  };
  const fixes = {}, palettes = new Map();
  const palette = (cle, coul) => { // cinq nuances de vitrage par tour (reflets et stores variés d'un panneau à l'autre), plus la couleur de la fiche
    if (!palettes.has(cle)) {
      const base = melange(coul, "#9CBEDD", .5), P = {};
      [["verre_a", .2, .04], ["verre_b", .16, .07], ["verre_c", .12, .11], ["verre_d", .18, .055]].forEach(([nom, sombre, rug]) => { P[nom] = stdM({ color: melange(base, "#0A111C", sombre + (nuit ? .42 : 0)), metalness: nuit ? .85 : .62, roughness: rug, envMapIntensity: nuit ? .8 : 1.5 }); });
      P.verre_e = stdM({ color: melange(base, nuit ? "#141B28" : "#D8D2C6", nuit ? .6 : .16), metalness: nuit ? .85 : .5, roughness: nuit ? .1 : .2, envMapIntensity: nuit ? .8 : 1.4 }); // stores baissés le jour
      [["verre_d", "#FFCB74", 1.25, .012], ["verre_e", "#FFE6B8", .85, .012]].forEach(([nom, c, n, j]) => { const m = P[nom]; m.emissive.set(c).convertSRGBToLinear(); m.emissiveIntensity = m.userData.base = nuit ? n : j; m.userData.vif = nuit ? n * 1.7 : .45; }); // bureaux encore allumés ; ils s'éclairent tous quand la tour est visée
      P.accent = stdM({ color: coul, emissive: coul, emissiveIntensity: nuit ? 1.6 : .25, metalness: .3, roughness: .45 }); P.accent.userData.base = P.accent.emissiveIntensity; P.accent.userData.vif = nuit ? 2.6 : 1.1;
      palettes.set(cle, P);
    }
    return palettes.get(cle);
  };
  const matModele = (nom, cle, coul) => nom.startsWith("verre_") || nom === "accent" ? palette(cle, coul)[nom] : (fixes[nom] ||= (FIXES[nom] || FIXES.tech)());
  const poserModele = (M, cle, coul, parent) => { const corps = new THREE.Group(); corps.scale.setScalar(EM); M.pieces.forEach(pc => { const m = new THREE.Mesh(pc.geo, matModele(pc.mat, cle, coul)); m.castShadow = m.receiveShadow = ombres; corps.add(m); }); parent.add(corps); return corps; };
  const pret = nom => { if (!modeles) return null; const M = modele(nom); return M || (MOD.attente.has(nom) ? undefined : null); }; // objet : modèle prêt ; undefined : en cours de chargement ; null : indisponible, on dessine la version de repli
  const semer = (M, matrices, cle, coul, parent, teinte) => M.pieces.map(pc => { const im = new THREE.InstancedMesh(pc.geo, matModele(pc.mat, cle, coul), matrices.length); matrices.forEach((mx, i) => im.setMatrixAt(i, mx)); if (teinte) matrices.forEach((_, i) => im.setColorAt(i, teinte(i, pc.mat))); im.castShadow = im.receiveShadow = ombres; im.frustumCulled = false; (parent || U.grp).add(im); return im; }); // un même modèle répété : un seul appel de dessin par matière
  const blanc = new THREE.Color(1, 1, 1);
  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  const zoneClic = (M, parent) => { const b = new THREE.Mesh(new THREE.BoxGeometry(M.lx * EM, M.haut * EM, M.lz * EM), invisible); b.position.set((M.bo.max.x + M.bo.min.x) / 2 * EM, M.haut * EM / 2, (M.bo.max.z + M.bo.min.z) / 2 * EM); parent.add(b); return b; }; // boîte invisible : la visée reste instantanée malgré le détail des façades
  const instancier = (matrices, materiau, ombre = ombres, geo = geoB) => { if (!matrices.length) return null; const im = new THREE.InstancedMesh(geo, materiau, matrices.length); matrices.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = im.receiveShadow = ombre; im.frustumCulled = false; U.grp.add(im); return im; };
  const pose = (x, y, z, sx, sy, sz, ry = 0) => { o3.position.set(x, y, z); o3.rotation.set(0, ry, 0); o3.scale.set(sx, sy, sz); o3.updateMatrix(); return o3.matrix.clone(); };

  // ---------- 1. Répartition : les tours bordent l'esplanade, d'ouest en est, les outils au plus près de l'Arche ----------
  const emplacements = []; Q.RANGS.forEach(rz => Q.XS.forEach(vx => [-1, 1].forEach(cote => emplacements.push({ x: vx, z: cote * rz, th: cote < 0 ? .4 : Math.PI - .4 }))));
  const ordre = { outil: 0, "projet Claude": 1, site: 2, bot: 3 }, fiches = [...projets()].sort((a, b) => (ordre[a.type] ?? 9) - (ordre[b.type] ?? 9));
  const places = fiches.slice(0, emplacements.length).map((p, i) => ({ p, ...emplacements[i], coul: couleurDe(p) })), voisins = emplacements.slice(places.length).map(e => [e.x, e.z]);
  const lampes = []; for (let vx = -29; vx <= 33; vx += 4.4) lampes.push([vx, -5.2], [vx, 5.2]); for (let k = 0; k < 28; k++) { const a = k / 28 * 6.2832; lampes.push([Math.cos(a) * (Q.RX + 1.7), Math.sin(a) * (Q.RZ + 1.7)]); }

  // ---------- 2. Sol, Seine, pont, avenue ----------
  const tq = textureQuartier(nuit, leger ? 1024 : (innerWidth >= 900 && U.r.capabilities.maxTextureSize >= 4096 ? 4096 : 2048), places, voisins, lampes);
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(2 * Q.LX, 2 * Q.LZ), std({ map: tq.t, roughness: leger ? .9 : .78, metalness: 0, envMapIntensity: .55 })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = ombres; U.grp.add(sol);
  const loin = new THREE.Mesh(new THREE.CircleGeometry(760, 48), std({ color: tq.base, roughness: 1 })); loin.rotation.x = -Math.PI / 2; loin.position.y = -.12; loin.receiveShadow = ombres; U.grp.add(loin);
  U.rides = null;
  if (!leger) { // relief des vaguelettes : somme de sinusoïdes, raccord parfait d'un bord à l'autre
    const N = 128, cr = document.createElement("canvas"); cr.width = cr.height = N; const xr = cr.getContext("2d"), im = xr.createImageData(N, N), ondes = [[2, 1, 0, 1], [1, 3, 1.3, .8], [4, 2, 2.1, .5], [3, 6, .7, .35], [7, 3, 4.2, .25], [5, 9, 5.5, .2]];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let dx = 0, dy = 0; ondes.forEach(([kx, ky, ph, am]) => { const co = Math.cos(2 * Math.PI * (kx * i + ky * j) / N + ph) * am; dx += co * kx; dy += co * ky; }); const l = Math.hypot(dx * .25, dy * .25, 1), q = (j * N + i) * 4; im.data[q] = 127.5 * (1 - dx * .25 / l); im.data[q + 1] = 127.5 * (1 - dy * .25 / l); im.data[q + 2] = 127.5 * (1 + 1 / l); im.data[q + 3] = 255; }
    xr.putImageData(im, 0, 0); U.rides = new THREE.CanvasTexture(cr); U.rides.wrapS = U.rides.wrapT = THREE.RepeatWrapping; U.rides.repeat.set(1.5, 90);
  }
  const eau = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 540), std({ color: nuit ? 0x0c1a30 : 0x3b6a90, metalness: leger ? .2 : .92, roughness: .1, envMapIntensity: nuit ? 1.6 : 1.3, ...(U.rides ? { normalMap: U.rides, normalScale: new THREE.Vector2(.5, .5) } : {}) })); eau.rotation.x = -Math.PI / 2; eau.position.set(Q.SEINE, .05, 0); eau.receiveShadow = ombres; U.grp.add(eau);
  const chaussee = std({ color: nuit ? 0x0c111a : 0x454a55, roughness: .92 }), MP = pret("pont");
  instancier([pose(Q.SEINE - 4.5, .3, 0, .6, .7, 540), pose(Q.SEINE + 4.5, .3, 0, .6, .7, 540)], pierre); // quais
  instancier([pose((Q.SEINE + 4.8 + Q.ETOILE - 7) / 2, .02, 0, Q.ETOILE - 7 - Q.SEINE - 4.8, .04, 3)], chaussee); // l'avenue vers l'Étoile
  if (MP) { const g = new THREE.Group(); g.position.set(Q.SEINE, 0, 0); poserModele(MP, "decor", "#8FA3B8", g); U.grp.add(g); } // pont de Neuilly : arches d'acier, garde-corps, candélabres
  else if (MP === null) { instancier([pose(Q.SEINE, .95, -1.65, 13, .5, .16), pose(Q.SEINE, .95, 1.65, 13, .5, .16), pose(Q.SEINE - 2.2, .3, 0, .9, .7, 3.4), pose(Q.SEINE + 2.2, .3, 0, .9, .7, 3.4)], pierre); instancier([pose(Q.SEINE, .62, 0, 13, .3, 3.2)], chaussee); }
  U.bateaux = []; { const MB = pret("bateau"); if (MB) [[-1.9, 1, 30], [1.9, -1, -80]].forEach(([dx, sens, z0]) => { const g = new THREE.Group(); g.position.set(Q.SEINE + dx, .07, z0); g.rotation.y = -sens * Math.PI / 2; g.scale.setScalar(1.5); poserModele(MB, "decor", "#C8A24A", g); U.grp.add(g); U.bateaux.push({ g, sens }); }); } // bateaux-mouches sur la Seine

  // ---------- 3. La Grande Arche : repère du quartier et porte de l'agent global ----------
  const gC = new THREE.Group(); gC.position.set(Q.ARCHE, 0, 0); U.grp.add(gC);
  const HA = 9, EP = 1.5, MA = pret("arche"), clicsA = [];
  if (MA) { // modèle détaillé : caissons de marbre et de verre, embrasures biseautées, escaliers, nuage de toile, ascenseurs
    poserModele(MA, "arche", "#B9C4D2", gC);
    [[0, 4.9, -3.75, 9, 9.2, 1.5], [0, 4.9, 3.75, 9, 9.2, 1.5], [0, 8.5, 0, 9, 1.5, 6]].forEach(([x, y, z, w, hh, d]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), invisible); b.position.set(x, y, z); gC.add(b); clicsA.push(b); });
  } else if (MA === null) {
    const FM = facade("#ECE9E2", 2, nuit, "marbre"), marbre = verre(FM, 4, 4), marbreL = verre(FM, 1, 4), marbreT = verre(FM, 4, 1), parois = [marbre, marbreL];
    maille(caisse(9, HA, EP), parois, 0, .5 + HA / 2, -3.75, gC); maille(caisse(9, HA, EP), parois, 0, .5 + HA / 2, 3.75, gC);
    maille(new THREE.BoxGeometry(9, EP, 6), marbreT, 0, .5 + HA - EP / 2, 0, gC); maille(new THREE.BoxGeometry(9.6, .5, 9.6), pierre, 0, .25, 0, gC);
    { const vit = verre(facade("#3A4658", 4, nuit, "sombre"), 4, 4); [-1, 1].forEach(c => maille(new THREE.BoxGeometry(8.7, HA - EP - .1, .1), vit, 0, .5 + (HA - EP) / 2, c * 2.94, gC)); maille(new THREE.BoxGeometry(8.7, .1, 5.8), vit, 0, .5 + HA - EP - .06, 0, gC); } // intérieur vitré
  }
  const nCentre = { centre: true, groupe: gC, ordre: 0, th: 1.25, haut: V(Q.ARCHE, HA + 4.6, 0), puce: V(Q.ARCHE, HA + 6.9, 0), sol: V(Q.ARCHE, 0, 0), sommet: V(Q.ARCHE, HA + 1, 0), phase: 0, ech: 1, mats: [] };
  (MA ? clicsA : (() => { const l = []; gC.traverse(o => { if (o.isMesh) l.push(o); }); return l; })()).forEach(o => { o.userData.noeud = nCentre; U.cibles.push(o); });
  if (MA) { const P = palette("arche", "#B9C4D2"); nCentre.mats = [P.verre_d, P.verre_e]; }

  // ---------- 4. Les tours des fiches ----------
  const geoSigne = new THREE.PlaneGeometry(1, 1);
  const poser = (n, coul, def, taille) => {
    n.signe = new THREE.Mesh(geoSigne, new THREE.MeshBasicMaterial({ map: enseigne(def, coul), transparent: true, toneMapped: false })); n.signe.position.copy(n.haut); n.taille = taille; n.signe.userData.noeud = n; U.grp.add(n.signe); U.cibles.push(n.signe);
    const lab = document.createElement("button"); lab.className = "u-noeud"; lab.style.setProperty("--c", coul); { const i = n.centre ? null : infoEcran(n.p), info = n.centre ? "Interroger tous tes projets" : [i.valeur, i.detail].filter(Boolean).join(" · ");
      lab.innerHTML = `<b><span><i class="n">${String(n.ordre).padStart(2, "0")}</i>${esc(n.centre ? "Agent global" : n.p.nom)}${!n.centre && recent(n.p) ? '<i class="pt"></i>' : ""}</span>${info ? `<small>${esc(info)}</small>` : ""}</b>`; }
    lab.onclick = () => activer(n); lab.onmouseenter = lab.onfocus = () => { U.puce = n; }; lab.onmouseleave = lab.onblur = () => { U.puce = null; };
    zoneLogos.append(lab); n.lab = lab; U.noeuds.push(n);
  };
  poser(nCentre, "#141B28", { mono: "N", texte: "#E2B552" }, 3.0);
  const STYLES = ["rideau", "rideau", "sombre", "bandes", "rideau", "sombre", "rideau", "bandes"];
  places.forEach((pl, i) => {
    const { p, x, z, th, coul } = pl, hh = 6 + 8 * fraicheur(p), v8 = i % 8, F = facade(coul, i * 13 + 5, nuit, STYLES[v8]), g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = z < 0 ? 0 : Math.PI; U.grp.add(g);
    const accent = std({ color: coul, emissive: coul, emissiveIntensity: nuit ? 1.6 : .25, metalness: .3, roughness: .45 }), ry = Math.max(1, Math.round(hh / 2.6));
    let sommet = hh;
    const fr = fraicheur(p), nomM = `t${v8}_h${fr > .6 ? 2 : fr > .25 ? 1 : 0}`, M = modeles ? modele(nomM) : null, clics = [];
    if (M) { poserModele(M, p.id, coul, g); clics.push(zoneClic(M, g)); sommet = M.haut * EM - .5; } // modèle détaillé : trois hauteurs selon la fraîcheur de la fiche
    else if (modeles && MOD.attente.has(nomM)) sommet = [7, 10.5, 14][fr > .6 ? 2 : fr > .25 ? 1 : 0]; // le modèle arrive : la tour sortira de terre dès qu'il sera chargé
    if (!M) maille(new THREE.BoxGeometry(4.4, .5, 4.4), pierre, 0, .25, 0, g); // socle des tours dessinées par le code (les modèles ont leur propre emmarchement)
    if (M || (modeles && MOD.attente.has(nomM))) {} else switch (v8) { // repli : huit silhouettes dessinées par le code
      case 0: boite(F, 2.9, hh * .8, 2.9, 0, .5, 0, g); maille(new THREE.CylinderGeometry(.95, 2.05, hh * .2, 4), [verre(F, 8, 1), toit, toit], 0, .5 + hh * .9, 0, g).rotation.y = Math.PI / 4; maille(new THREE.BoxGeometry(1.36, .16, 1.36), accent, 0, .5 + hh + .08, 0, g); break; // fuseau à sommet effilé
      case 1: { const t = maille(new THREE.CylinderGeometry(1.85, 1.85, hh, 44), [verre(F, 9, ry), toit, toit], 0, .5 + hh / 2, 0, g); t.scale.z = .62; const c = maille(new THREE.TorusGeometry(1.86, .07, 6, 44), accent, 0, .5 + hh, 0, g); c.rotation.x = Math.PI / 2; c.scale.y = .62; break; } // tour elliptique
      case 2: maille(new THREE.CylinderGeometry(1.3, 2.05, hh, 6), [verre(F, 9, ry), toit, toit], 0, .5 + hh / 2, 0, g); maille(new THREE.CylinderGeometry(1.34, 1.34, .16, 6), accent, 0, .5 + hh + .08, 0, g); break; // cristal à facettes
      case 3: boite(F, 1.35, hh, 3.5, -.95, .5, 0, g); boite(F, 1.35, hh * .86, 3.5, .95, .5, 0, g); maille(new THREE.BoxGeometry(.55, hh * .7, 2.3), accent, 0, .5 + hh * .35, 0, g); break; // tours jumelles reliées
      case 4: maille(biseau(caisse(3.3, hh, 2.5), hh, .34), [verre(F, 3, ry), toit], 0, .5 + hh / 2, 0, g); maille(new THREE.BoxGeometry(.14, hh, 2.56), accent, -1.66, .5 + hh / 2, 0, g); break; // voile au toit incliné
      case 5: boite(F, 2.1, hh, 2.1, -.55, .5, -.55, g); boite(F, 1.9, hh * .8, 1.9, .75, .5, -.3, g); boite(F, 1.9, hh * .62, 1.9, -.3, .5, .85, g); maille(new THREE.BoxGeometry(2.14, .14, 2.14), accent, -.55, .5 + hh + .07, -.55, g); break; // faisceau de trois corps sombres
      case 6: boite(F, 3.1, hh * .55, 3.1, 0, .5, 0, g); boite(F, 2.5, hh * .3, 2.5, 0, .5 + hh * .55, 0, g); boite(F, 1.8, hh * .15, 1.8, 0, .5 + hh * .85, 0, g); maille(new THREE.BoxGeometry(1.84, .14, 1.84), accent, 0, .5 + hh + .07, 0, g); break; // tour à redents
      default: boite(F, 3.4, hh, 1.7, 0, .5, 0, g); maille(new THREE.BoxGeometry(3.44, .16, 1.74), accent, 0, .5 + hh + .08, 0, g); // lame mince
    }
    sommet += .5;
    maille(new THREE.CylinderGeometry(.04, .04, 3, 5), sombre, 0, sommet + 1.5, 0, g).castShadow = false; // mât de l'enseigne
    if (nuit) U.balises.push({ s: lueur("#FF4A3A", 1.1, 0, sommet + .35, 0, g), phase: i * .9 });
    const mats = new Set(); g.traverse(o => [].concat(o.material || []).forEach(m => { if (m.emissiveMap) mats.add(m); }));
    if (M) { const P = palette(p.id, coul); [P.verre_d, P.verre_e, P.accent].forEach(m => mats.add(m)); }
    const n = { p, th, ordre: i + 1, groupe: g, mats: [...mats], haut: V(x, sommet + 4.2, z), puce: V(x, sommet + 6.4, z), sol: V(x, .06, z), phase: i * 1.7, ech: 1, sommet: V(x, sommet + .6, z) };
    (M ? clics : (() => { const l = []; g.traverse(o => { if (o.isMesh) l.push(o); }); return l; })()).forEach(o => { o.userData.noeud = n; U.cibles.push(o); });
    poser(n, coul, { mono: monogramme(p.nom), picto: p.logo ? null : pictoDe(p), logo: p.logo, neuf: recent(p) }, 2.5);
  });
  U.selection = new THREE.Mesh(new THREE.RingGeometry(3.3, 3.62, 64), new THREE.MeshBasicMaterial({ color: nuit ? 0x7fd6ff : 0x18202f, transparent: true, opacity: .9, side: THREE.DoubleSide, toneMapped: false })); U.selection.rotation.x = -Math.PI / 2; U.selection.visible = false; U.grp.add(U.selection);

  // ---------- 5. Le reste de la ville, en quelques maillages instanciés ----------
  U.ville = new THREE.Group(); U.grp.add(U.ville);
  { // tours voisines (emplacements libres) et immeubles de bureaux au-delà du boulevard : verre neutre, hauteurs variées
    const FV = [facade("#8FA3B8", 51, nuit, "rideau"), facade("#7C8794", 52, nuit, "bandes")], lots = [[], []], toits = [];
    const repli = (x, z, hh, w, d, k) => { lots[k].push(pose(x, hh / 2, z, w, hh, d)); toits.push(pose(x, hh + .1, z, w + .05, .2, d + .05)); };
    voisins.forEach(([x, z], i) => { const nom = `t${(i * 3 + 2) % 8}_h${i % 2}`, M = pret(nom), hh = 3.2 + h() * 4.6, w = 2.6 + h() * 1.2, d = 2.4 + h() * 1.2, k = h() < .6 ? 0 : 1;
      if (M) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = z < 0 ? 0 : Math.PI; poserModele(M, "voisin" + (i % 3), ["#8FA3B8", "#9A9488", "#7E94A8"][i % 3], g); U.ville.add(g); } else if (M === null) repli(x, z, hh, w, d, k); });
    const bureaux = [[], [], [], []], MBu = [0, 1, 2, 3].map(k => pret("bureau" + k));
    [36.5, -36.5].forEach(z0 => { for (let vx = -30; vx <= 30; vx += 7.5) { const hh = 2.4 + h() * 3.6, x = vx + h() * 2, z = z0 * (.92 + h() * .16), w = 3 + h() * 1.5, d = 2.6 + h(), k = Math.floor(h() * 4) % 4;
      if (MBu[k]) bureaux[k].push(pose(x, 0, z, EM * 1.12, EM * (1 + h() * .25), EM * 1.12, (z < 0 ? 0 : Math.PI) + (h() - .5) * .12)); else if (MBu[k] === null) repli(x, z, hh, w, d, 1); } });
    bureaux.forEach((L, k) => { if (L.length) semer(MBu[k], L, "bureau" + k, ["#8FA3B8", "#7C8794", "#A39A88", "#6F8FA8"][k], U.ville); });
    lots.forEach((L, k) => { if (!L.length) return; const m = verre(FV[k], 2, 2), im = new THREE.InstancedMesh(geoB, [m, toit], L.length); L.forEach((mx, i) => im.setMatrixAt(i, mx)); im.castShadow = im.receiveShadow = ombres; im.frustumCulled = false; U.ville.add(im); });
    if (toits.length) { const it = new THREE.InstancedMesh(geoB, toit, toits.length); toits.forEach((mx, i) => it.setMatrixAt(i, mx)); it.frustumCulled = false; U.ville.add(it); }
  }
  { // tissu parisien autour : îlots de pierre claire, toits de zinc
    const murs = [], zinc = [], pas = leger ? 9.5 : 7.6, portee = leger ? 95 : 150, ca = Math.cos(.2), sa = Math.sin(.2); let ix = 0;
    for (let gx = -portee; gx <= portee; gx += pas) { ix++; let iz = 0; for (let gz = -portee; gz <= portee; gz += pas) { iz++;
      if (ix % 6 === 0 || iz % 6 === 0) continue; // boulevards
      const x = gx * ca - gz * sa, z = gx * sa + gz * ca;
      if ((x / (Q.RX + 5.5)) ** 2 + (z / (Q.RZ + 5.5)) ** 2 < 1 || (Math.abs(x) < 37 && Math.abs(Math.abs(z) - 36.5) < 3.6) || Math.abs(x - Q.SEINE) < 8 || (x > Q.SEINE && Math.abs(z) < 4.4) || Math.hypot(x - Q.ETOILE, z) < 9.5 || Math.hypot(x, z) > portee) continue;
      const long = pas * .8, large = pas * (.26 + h() * .06), ecart = pas * .27, travers = h() < .35; // deux barres d'immeubles de part et d'autre d'une cour
      [-1, 1].forEach(c => { const hh = 1.45 + h() * .95, ox = travers ? c * ecart : 0, oz = travers ? 0 : c * ecart, wx = x + ox * ca - oz * sa, wz = z + ox * sa + oz * ca, sx = travers ? large : long, sz = travers ? long : large;
        murs.push(pose(wx, hh / 2, wz, sx, hh, sz, -.2)); zinc.push(pose(wx, hh + .24, wz, sx, .48, sz, -.2)); });
    } }
    const mp = verre(facade("#D9CFB8", 61, nuit, "pierre"), 3, 1), im = instancier(murs, [mp, toit]), teintesP = [0xffffff, 0xf3ead8, 0xe6e2da, 0xfaf1dc].map(c => new THREE.Color(c).convertSRGBToLinear()); if (im) murs.forEach((_, i) => im.setColorAt(i, teintesP[(i >> 1) % 4])); { const comble = new THREE.CylinderGeometry(.5, .7071, 1, 4, 1).toNonIndexed(); comble.rotateY(Math.PI / 4); comble.computeVertexNormals(); instancier(zinc, std({ color: nuit ? 0x2b3140 : 0x76808c, roughness: .5, metalness: .4 }), ombres, comble); } // combles mansardés en zinc
  }
  { // repères lointains dans l'axe : l'Arc de Triomphe sur sa place, et la tour Eiffel
    const pl = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), std({ color: nuit ? 0x283042 : 0xd9d2c3, roughness: .9 })); pl.rotation.x = -Math.PI / 2; pl.position.set(Q.ETOILE, .03, 0); U.grp.add(pl);
    const MAr = pret("arc"), ME = pret("eiffel"), ex = 100, ez = 46;
    if (MAr) { const g = new THREE.Group(); g.position.set(Q.ETOILE, 0, 0); g.scale.setScalar(1.4); poserModele(MAr, "decor", "#8FA3B8", g); U.grp.add(g); }
    else if (MAr === null) instancier([pose(Q.ETOILE, 2.1, -1.55, 3, 4.2, 1.3), pose(Q.ETOILE, 2.1, 1.55, 3, 4.2, 1.3), pose(Q.ETOILE, 4.95, 0, 3, 1.5, 4.4)], pierre);
    if (ME) { const g = new THREE.Group(); g.position.set(ex, 0, ez); g.rotation.y = .5; g.scale.setScalar(.82); poserModele(ME, "decor", "#8FA3B8", g); U.grp.add(g); }
    else if (ME === null) { const fer = std({ color: nuit ? 0x8a7450 : 0x6b5947, roughness: .7, emissive: 0xffb44a, emissiveIntensity: nuit ? .5 : 0 }); [[1.05, 2.7, 5, 2.5], [.45, 1.05, 6, 8], [.04, .45, 8, 15]].forEach(([rt, rb, hh2, yc]) => { maille(new THREE.CylinderGeometry(rt, rb, hh2, 4), fer, ex, yc, ez).rotation.y = Math.PI / 4; }); }
    const MS = pret("sculpture"); if (MS) { const g = new THREE.Group(); g.position.set(19.5, .02, 0); g.rotation.y = .6; g.scale.setScalar(.9); poserModele(MS, "decor", "#8FA3B8", g); U.grp.add(g); } // stabile rouge sur l'esplanade
  }
  { // arbres : alignements de l'esplanade, de l'avenue et des quais, bosquets des pelouses
    const pts = []; for (let vx = -28; vx <= 32; vx += 2.6) pts.push([vx, -3.6, .78], [vx, 3.6, .78]);
    if (!leger) { for (let vx = Q.SEINE + 8; vx <= Q.ETOILE - 9; vx += 3.4) pts.push([vx, -2.3, .7], [vx, 2.3, .7]); for (let vz = -70; vz <= 70; vz += 4.6) if (Math.abs(vz) > 4) pts.push([Q.SEINE - 5.6, vz, .8], [Q.SEINE + 5.6, vz, .8]);
      [[36, -9], [36, 9], [-30, -16], [-30, 16]].forEach(([px, pz]) => { for (let j = 0; j < 7; j++) pts.push([px + (h() - .5) * 8, pz + (h() - .5) * 4.4, .7 + h() * .5]); });
      [-17.5, -8.5, .5, 9.5, 18.5, 27.5].forEach(vx => { for (let vz = 6.6; vz <= 25; vz += 2.9) [-1, 1].forEach(c => [-1, 1].forEach(cote => { const tx = vx + cote * 1.05, tz = c * vz; if (Math.abs(vz - 14.5) > 1.6 && (tx / (Q.RX - 3)) ** 2 + (tz / (Q.RZ - 3)) ** 2 < 1) pts.push([tx, tz, .62 + h() * .2]); })); }); // rues du quartier
      for (let k = 0; k < 44; k++) { const a = k / 44 * 6.2832; if (Math.abs(Math.sin(a)) > .12 || Math.cos(a) < 0) pts.push([Math.cos(a) * (Q.RX + 3.1), Math.sin(a) * (Q.RZ + 3.1), .7 + h() * .25]); } } // pourtour du boulevard
    const verts = [0x3f7d35, 0x4c8a3c, 0x5a9646].map(c => new THREE.Color(nuit ? 0x1f3a2b : c).convertSRGBToLinear());
    const MAb = [0, 1, 2].map(k => pret("arbre" + k));
    if (MAb.every(M => M)) { // arbres modelés : trois essences, tailles, orientations et verts variés
      const lots = [[], [], []], tons = [new THREE.Color(1, 1, 1), new THREE.Color(.86, .98, .8), new THREE.Color(1.08, 1.02, .78)];
      pts.forEach(([x, z, e], i) => { const k = i % 5 === 0 ? 1 : i % 3 === 0 ? 2 : 0, ec = EM * e * (k === 2 ? 1.7 : 1.3) * (.85 + h() * .3); lots[k].push(pose(x, 0, z, ec, ec * (.9 + h() * .25), ec, h() * 6.28)); });
      lots.forEach((L, k) => { if (L.length) semer(MAb[k], L, "decor", "#8FA3B8", U.grp, (i, mat) => mat === "vegetal" ? tons[(i * 7 + k) % 3] : blanc); });
    } else if (MAb.some(M => M === null)) {
    const feuilles = new THREE.InstancedMesh(new THREE.SphereGeometry(.62, 9, 7), std({ color: 0xffffff, roughness: .95, envMapIntensity: .2 }), pts.length), troncs = new THREE.InstancedMesh(new THREE.CylinderGeometry(.07, .1, .9, 5), std({ color: 0x5f4832, roughness: 1 }), pts.length);
    pts.forEach(([x, z, e], i) => { feuilles.setMatrixAt(i, pose(x, .85 + e * .5, z, e, e * 1.18, e)); feuilles.setColorAt(i, verts[i % 3]); troncs.setMatrixAt(i, pose(x, .45, z, 1, 1, 1)); });
    feuilles.castShadow = troncs.castShadow = ombres; feuilles.receiveShadow = ombres; feuilles.frustumCulled = troncs.frustumCulled = false; U.grp.add(feuilles, troncs);
    }
    const ML = pret("lampadaire"); if (ML) semer(ML, lampes.map(([x, z], i) => pose(x, 0, z, EM * 1.5, EM * 1.5, EM * 1.5, i < 30 ? Math.PI / 2 : Math.atan2(x, z))), "decor", "#8FA3B8"); // candélabres de l'esplanade et du boulevard
  }
  { // circulation sur le boulevard circulaire : deux maillages instanciés, phares en nuage de points la nuit
    const teintes = [0xf4f1ea, 0xc8ccd2, 0x20242c, 0x2b4a7a, 0xb8322a, 0x8d949c], nbA = leger ? 8 : 18;
    const MV = pret("voiture"), couleurs = i => new THREE.Color(teintes[i % 6]).convertSRGBToLinear();
    for (let i = 0; i < nbA; i++) U.autos.push({ sens: i % 2 ? 1 : -1, a: h() * 6.283, v: (.05 + h() * .03) });
    if (MV) U.vehicules = semer(MV, U.autos.map(() => pose(0, -9, 0, 1, 1, 1)), "decor", "#8FA3B8", U.grp, (i, mat) => mat === "carrosserie" ? couleurs(i) : blanc).map(im => ({ im, y: .04, s: EM * 2.3 })); // berlines modelées
    else { const caisses = new THREE.InstancedMesh(new THREE.BoxGeometry(.95, .3, .46), std({ color: 0xffffff, metalness: .55, roughness: .3 }), nbA), habitacles = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .22, .4), std({ color: 0x1b2230, metalness: .7, roughness: .2 }), nbA);
      for (let i = 0; i < nbA; i++) caisses.setColorAt(i, couleurs(i)); caisses.frustumCulled = habitacles.frustumCulled = false; U.grp.add(caisses, habitacles); U.vehicules = [{ im: caisses, y: .26, s: 1 }, { im: habitacles, y: .5, s: 1 }]; }
    U.phares = U.feux = null;
    if (nuit) [["phares", "#FFE9B0", 1.1], ["feux", "#FF3B2F", .7]].forEach(([nom, c, t]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(nbA * 3), 3)); U[nom] = new THREE.Points(g, new THREE.PointsMaterial({ map: halo(c), size: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })); U[nom].frustumCulled = false; U.grp.add(U[nom]); });
  }

  // ---------- 6. Liens entre fiches : un arc discret, affiché seulement pour la tour survolée ou ouverte ----------
  const vus = new Set();
  U.noeuds.forEach(n => tab(n.p?.liens_projets).forEach(id => {
    const m = U.noeuds.find(x => x.p?.id === id), cle = [n.p.id, id].sort().join("|"); if (!m || vus.has(cle)) return; vus.add(cle);
    const milieu = n.sommet.clone().add(m.sommet).multiplyScalar(.5); milieu.y += 5 + n.sommet.distanceTo(m.sommet) * .2;
    const arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(n.sommet, milieu, m.sommet), leger ? 16 : 36, .07, 6), new THREE.MeshBasicMaterial({ color: 0xE0A526, transparent: true, opacity: .9, toneMapped: false })); arc.visible = false; U.grp.add(arc); U.liens.push({ a: n, b: m, arc });
  }));
  U.r.shadowMap.needsUpdate = true;
  appliquerEtat(true);
  if (S.projet) univViser(U.noeuds.find(n => n.p && n.p.id === S.projet));
}
/* Mise en valeur : survol d'une tour, fiche ouverte, filtre par type */
function appliquerEtat(force) {
  const choisi = U.noeuds.find(n => n.p && n.p.id === S.projet) || null, sv = U.survol, cle = [sv?.p?.id ?? (sv ? "centre" : ""), choisi?.p.id ?? "", U.filtre ?? ""].join("|");
  if (!force && cle === U.etat) return; U.etat = cle;
  if (reseau3d()) rxEtat(sv, choisi); else {
  const lie = (a, b) => a === b || tab(a.p?.liens_projets).includes(b.p?.id) || tab(b.p?.liens_projets).includes(a.p?.id), nuit = estNuit();
  U.noeuds.forEach(n => {
    const vif = (!U.filtre || n.centre || n.p.type === U.filtre) && (!sv || sv.centre || n.centre || lie(n, sv)), actif = n === sv || n === choisi;
    n.signe.material.opacity = vif ? 1 : .2; n.lab.classList.toggle("attenue", !vif); n.lab.classList.toggle("vif", actif); n.cible = actif ? 1.28 : 1;
    n.mats.forEach(m => { m.emissiveIntensity = actif ? (m.userData.vif ?? m.userData.base * (nuit ? 1.7 : 4.5)) : m.userData.base; }); // la tour visée s'illumine
  });
  const foyer = sv && !sv.centre ? sv : choisi; U.liens.forEach(l => { l.arc.visible = !!foyer && (l.a === foyer || l.b === foyer); }); // les liens n'apparaissent que pour la tour visée
  const marque = sv && !sv.centre ? sv : choisi; U.selection.visible = !!marque; if (marque) U.selection.position.set(marque.sol.x, .11, marque.sol.z); }
  $("#u-scene").style.cursor = sv ? "pointer" : "";
  const b = $("#u-bulle"); if (!b) return;
  if (sv && !sv.centre && sv !== choisi) { const p = sv.p, i = infoEcran(p); b.innerHTML = `<div class="rang" style="flex-wrap:nowrap;gap:10px">${tuile(p, "petite")}<div><b>${esc(p.nom)}</b><span class="sur" style="display:block;margin-top:3px">${esc(p.type)} · ${esc(fDate(p.derniere_maj))}</span></div></div>${p.objectif ? `<p>${esc(p.objectif)}</p>` : ""}<p><span class="sur">${p.vue ? "En ce moment" : "Prochaine action"}</span><br>${esc(p.vue ? `${i.valeur} · ${i.detail}` : (tab(p.prochaines_actions)[0] || "Aucune action notée"))}</p><p class="doux">Clique pour ouvrir la fiche</p>`; b.classList.add("vu"); }
  else if (sv && sv.centre) { b.innerHTML = `<b>Agent global</b><p>${reseau3d() ? "Le neurone central, relié à toutes tes fiches" : "La Grande Arche"}. Clique pour interroger l'agent sur tous tes projets.</p>`; b.classList.add("vu"); }
  else b.classList.remove("vu");
}
const rebond = x => { x = Math.min(1, Math.max(0, x)); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // arrivée avec léger dépassement
let tPrec = 0, image = 0;
/* Qualité automatique : la définition baisse si l'affichage peine, et remonte quand il respire */
function qualiteAuto(brut, intro) {
  if (R.mode3d !== "auto" || intro || brut >= 250) return;
    U.ms = (U.ms || 16) * .92 + brut * .08;
    if (image % 50 === 0) { const regler = pr => { U.pr = pr; U.r.setPixelRatio(pr); U.r.setSize(U.w, U.h, false); U.compo?.setPixelRatio?.(pr); U.compo?.setSize(U.w, U.h); };
      if (U.ms > 27 && U.pr > .75) { regler(U.pr - .25); U.bons = 0; } else if (U.ms < 14 && U.pr < U.prMax) { if ((U.bons = (U.bons || 0) + 1) > 3) { U.bons = 0; regler(U.pr + .25); } } else U.bons = 0; }
}
function univBoucle(t) {
  if (!U.actif) return; requestAnimationFrame(univBoucle);
  if (document.hidden || !U.w) return;
  if (reseau3d()) return rxBoucle(t);
  image++; if (modeLeger() && (image & 1)) return; // mode léger : une image sur deux
  const brut = t - tPrec, dt = Math.min(.05, brut / 1000 || 0); tPrec = t;
  const o = U.orb, v = new THREE.Vector3(), anime = !mouvementReduit, k = 1 - Math.exp(-dt * 3.4), nuit = estNuit();
  // Caméra : lente rotation au repos, inertie, vol vers la tour sélectionnée, cadrage décalé quand la fiche est ouverte
  U.repos += dt; if (anime && !U.pause && !U.survol && U.repos > 6) U.cons.th += dt * .025;
  U.vise.lerp(U.viseCible, k);
  const kc = 1 - Math.exp(-dt * 7); o.th += (U.cons.th - o.th) * kc; o.ph += (U.cons.ph - o.ph) * kc; o.d += (U.cons.d - o.d) * kc;
  const ouverte = !!S.projet, cx = ouverte && U.w >= 700 ? Math.min(230, U.w * .2) : (U.w >= 900 ? -U.w * .13 : 0), cy = ouverte && U.w < 700 ? U.h * .3 : -U.h * .04;
  U.decal.x += (cx - U.decal.x) * k; U.decal.y += (cy - U.decal.y) * k;
  U.cam.position.set(U.vise.x + o.d * Math.sin(o.ph) * Math.sin(o.th), U.vise.y + o.d * Math.cos(o.ph), U.vise.z + o.d * Math.sin(o.ph) * Math.cos(o.th)); U.cam.lookAt(U.vise);
  U.cam.setViewOffset(U.w, U.h, U.decal.x, U.decal.y, U.w, U.h);
  U.scene.fog.near = o.d * 1.05; U.scene.fog.far = Math.max(420, o.d * 4.2);
  if (U.puce) U.survol = U.puce; else if (!U.souris) U.survol = null; else if (U.sourisBouge || (image & 7) === 0) { U.survol = viserNoeud(); U.sourisBouge = false; } // visée seulement quand la souris bouge
  appliquerEtat();
  // Les tours sortent de terre au premier affichage
  const ti = (t - U.tIntro) / 1000, intro = ti < 5, poser = intro || !U.introFini; U.introFini = !intro;
  if (poser) { U.ville.scale.y = Math.max(.001, rebond(ti / 1.1)); U.r.shadowMap.needsUpdate = true; }
  // Qualité automatique : la définition baisse si l'affichage peine, et remonte quand il respire
  qualiteAuto(brut, intro);
  if (anime) {
    U.balises.forEach(b => { b.s.material.opacity = Math.sin(t / 520 + b.phase) > .55 ? 1 : .12; });
    if (U.selection.visible) U.selection.rotation.z += dt * .5;
    if (U.rides) { U.rides.offset.x += dt * .012; U.rides.offset.y += dt * .02; }
  }
  { const o3 = U.o3, da = anime ? dt : 0, pf = U.phares?.geometry.attributes.position, pr = U.feux?.geometry.attributes.position; // voitures sur le boulevard circulaire
    U.autos.forEach((a, i) => { a.a += a.sens * a.v * da; const rx = Q.RX + a.sens * .62, rz = Q.RZ + a.sens * .62, x = Math.cos(a.a) * rx, z = Math.sin(a.a) * rz, tx = -Math.sin(a.a) * rx * a.sens, tz = Math.cos(a.a) * rz * a.sens, ry = Math.atan2(-tz, tx);
      o3.rotation.set(0, ry, 0); U.vehicules.forEach(vh => { o3.position.set(x, vh.y, z); o3.scale.setScalar(vh.s); o3.updateMatrix(); vh.im.setMatrixAt(i, o3.matrix); });
      if (pf) { pf.setXYZ(i, x + Math.cos(ry) * .55, .3, z - Math.sin(ry) * .55); pr.setXYZ(i, x - Math.cos(ry) * .55, .3, z + Math.sin(ry) * .55); } });
    U.vehicules.forEach(vh => { vh.im.instanceMatrix.needsUpdate = true; }); if (pf) pf.needsUpdate = pr.needsUpdate = true;
    U.bateaux.forEach(b => { b.g.position.z += b.sens * da * 1.1; if (Math.abs(b.g.position.z) > 190) b.g.position.z = -b.sens * 190; }); }
  const base = distDefaut();
  U.noeuds.forEach(n => {
    const leve = intro ? rebond((ti - .25 - n.ordre * .1) / 1.15) : 1; if (poser) n.groupe.scale.y = Math.max(.001, leve);
    n.ech += ((n.cible || 1) - n.ech) * Math.min(1, dt * 10);
    const flot = anime ? Math.sin(t / 1100 + n.phase) * .14 : 0, hy = n.haut.y * Math.min(1, leve);
    n.signe.position.set(n.haut.x, hy + flot, n.haut.z); n.signe.quaternion.copy(U.cam.quaternion); n.signe.scale.setScalar(Math.max(.001, n.taille * n.ech * Math.min(1, leve)));
    v.set(n.haut.x, hy + flot, n.haut.z); const dist = v.distanceTo(U.cam.position); v.project(U.cam); // l'étiquette s'accroche à droite de l'enseigne
    const demi = n.taille * n.ech * .5 * (U.h / 2) / Math.tan(U.cam.fov * Math.PI / 360) / dist;
    n.sx = (v.x + 1) / 2 * U.w; n.sy = (1 - v.y) / 2 * U.h;
    const ech = Math.min(1.12, Math.max(.72, base / dist * (U.w < 600 ? .8 : 1)));
    n.lab.style.transform = `translate(${(n.sx + demi + 7).toFixed(1)}px,${n.sy.toFixed(1)}px) translate(0,-50%) scale(${ech.toFixed(3)})`;
    n.lab.style.display = v.z > 1 || leve < .6 ? "none" : ""; n.lab.style.zIndex = Math.round((1 - v.z) * 100000);
  });
  const b = $("#u-bulle"); if (U.survol && b) { const x = Math.min(U.w - 276, Math.max(8, U.survol.sx + 26)), y = Math.min(U.h - 200, Math.max(8, U.survol.sy + 18)); b.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`; }
  if (U.compo && !(U.pr <= .75 && U.ms > 34)) { U.etalon.uniforms.uT.value = t / 1000; U.compo.render(); } else U.r.render(U.scene, U.cam); // le post-traitement est coupé en dernier recours
}
const enPlan = () => !!(R.mode3d === "2d" || U.echec || (S.plan ?? petitEcran())); // sur téléphone, le réseau 2D par défaut
function univActif(oui) {
  const plan = enPlan();
  $("#v-univers").classList.toggle("plan", !!plan);
  const etait = U.actif; U.actif = oui && !plan && U.pret;
  if (U.actif && !etait) requestAnimationFrame(univBoucle);
}
function rendreListeUnivers() {
  const L = projets();
  $("#u-liste").innerHTML = (L.length ? `<div class="carte u-r2">${reseau2D()}</div>` : "") + (L.length ? TYPES.map(t => { const l = L.filter(p => p.type === t); return l.length ? `<div class="sur" style="margin:22px 0 10px">${esc(t)}</div><div class="grille">${l.map(p => `<button class="carte noeud" data-act="fiche" data-id="${esc(p.id)}"><span class="rang" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">${tuile(p, "petite")}<span><h3>${esc(p.nom)}</h3><span class="doux petit">${esc(p.objectif || "")}</span><br><span class="doux petit mono">${esc(fDate(p.derniere_maj))}${recent(p) ? ' · <b style="color:var(--or)">récent</b>' : ""}</span></span></span></button>`).join("")}</div>` : ""; }).join("") : `<div class="vide"><b>Aucune fiche pour l'instant</b>Ajoute ta première fiche de projet.</div>`);
  $("#u-liste").insertAdjacentHTML("beforeend", `<p style="margin-top:22px"><button class="btn" data-act="editerFiche">Ajouter une fiche</button></p>`);
}
/* Tableau de bord en surimpression : les chiffres qui comptent, cliquables */
function rendreHud() {
  const t0 = tab(D.market?.tickers)[0], nRel = relances().length, B = tab(D["morning-brief"]?.briefs);
  const ex = tab(D.courses?.cours).filter(c => c.examen?.date && joursDepuis(c.examen.date) <= 0).sort((a, b) => a.examen.date.localeCompare(b.examen.date))[0];
  const carte = (vue, titre, valeur, classe = "") => `<button data-act="aller" data-v="${vue}"><span class="sur">${esc(titre)}</span><b class="${classe}">${valeur}</b></button>`;
  $("#u-hud").innerHTML = (t0 ? carte("marche", t0.nom || t0.symbole, `${t0.variation_pct >= 0 ? "▲ +" : "▼ −"}${Math.abs(+t0.variation_pct || 0).toFixed(2).replace(".", DEC())} %`, t0.variation_pct >= 0 ? "hausse" : "baisse") : "")
    + (() => { const f = new Date(); f.setDate(f.getDate() + 30); const o = occurrences(isoJour(new Date()), isoJour(f)).find(x => !x.e.lie); return o ? carte("calendrier", "Prochain rendez-vous", `${esc(deIso(o.date).toLocaleDateString(LOC(), { weekday: "short", day: "numeric" }))}${o.e.debut ? " · " + esc(o.e.debut) : ""} <small>${esc(o.e.titre)}</small>`) : ""; })()
    + (() => { const j = jourNet(); if (!j) return carte("reseau", "Relances à faire", String(nRel), nRel ? "alerte" : ""); const A = tab(j.actions), f = A.filter(a => a.fait).length, prochaine = A.find(a => !a.fait); return carte("reseau", "Networking du jour", `${f}/${A.length} <small>${esc(prochaine ? prochaine.titre || prochaine.categorie : "tout est fait")}</small>`, prochaine ? "alerte" : "hausse"); })()
    + (ex ? carte("cours", "Prochain examen", `J-${-joursDepuis(ex.examen.date)} <small>${esc(ex.nom)}</small>`, "alerte") : "")
    + carte("bibliotheque", "Morning brief", `${B.length} <small>en bibliothèque</small>`);
}
/* ============================================================
   4 bis. L'univers en réseau de neurones
      Chaque fiche est un neurone : un corps cellulaire qui porte
      son logo, des dendrites qui partent vers les fiches reliées,
      et l'agent global au centre, relié à tout le monde.
      Les formes sont calculées dans le navigateur : un champ de
      distances (corps + racines des branches, fondus ensemble)
      est transformé en maillage lisse, puis prolongé par des
      tubes effilés. Aucun fichier 3D à télécharger.
      Rendu : matière translucide éclairée par la tranche, halo,
      arrière-plan flou (profondeur de champ), signaux lumineux
      qui circulent le long des liaisons.
   ============================================================ */
const reseau3d = () => R.scene3d !== "quartier";
const RX = { geos: new Map(), uT: { value: 0 } };
const rxDist = () => (U.w && U.w < U.h ? 128 : 90) * (RX.ech || 1);
const rxDir = h => { const z = 2 * h() - 1, a = 6.28319 * h(), r = Math.sqrt(1 - z * z); return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z); };
const rxVif = c => { const k = new THREE.Color(c), o = {}; k.getHSL(o); return new THREE.Color().setHSL(o.h, Math.min(1, o.s * 1.25 + .22), .62); }; // la couleur de la fiche, éclaircie pour ressortir sur le noir
const rxAccu = () => ({ p: [], n: [], s: [], u: [], c: [], i: [] });
function rxGeo(G) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(G.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(G.n, 3));
  g.setAttribute("aS", new THREE.Float32BufferAttribute(G.s, 1)); g.setAttribute("aU", new THREE.Float32BufferAttribute(G.u, 1)); g.setAttribute("aC", new THREE.Float32BufferAttribute(G.c, 1));
  g.setIndex(G.i); return g;
}
/* Tube effilé le long d'une suite de points régulièrement espacés ; ray(k) donne le rayon au point k.
   s : distance parcourue (pour les signaux), u : avancement de 0 à 1 (pour la pousse), c : mélange des deux couleurs. */
function rxTube(G, pts, ray, cotes, s0, sPas, uDe, uA, cDe, cA) {
  const m = pts.length, base = G.p.length / 3, T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), Tp = new THREE.Vector3(), q = new THREE.Quaternion(), v = new THREE.Vector3();
  for (let k = 0; k < m; k++) {
    T.subVectors(pts[Math.min(m - 1, k + 1)], pts[Math.max(0, k - 1)]).normalize();
    if (k === 0) { v.set(Math.abs(T.y) < .9 ? 0 : 1, Math.abs(T.y) < .9 ? 1 : 0, 0); N.crossVectors(T, v).normalize(); }
    else { q.setFromUnitVectors(Tp, T); N.applyQuaternion(q).normalize(); } // le repère suit la courbe sans vriller
    Tp.copy(T); B.crossVectors(T, N);
    const r = ray(k), f = m > 1 ? k / (m - 1) : 0;
    for (let j = 0; j < cotes; j++) {
      const a = j / cotes * 6.28319, ca = Math.cos(a), sa = Math.sin(a); v.set(N.x * ca + B.x * sa, N.y * ca + B.y * sa, N.z * ca + B.z * sa);
      G.p.push(pts[k].x + v.x * r, pts[k].y + v.y * r, pts[k].z + v.z * r); G.n.push(v.x, v.y, v.z); G.s.push(s0 + k * sPas); G.u.push(uDe + (uA - uDe) * f); G.c.push(cDe + (cA - cDe) * f);
    }
    if (k) for (let j = 0; j < cotes; j++) { const a = base + (k - 1) * cotes + j, b = base + (k - 1) * cotes + (j + 1) % cotes, c = a + cotes, d = b + cotes; G.i.push(a, b, c, b, d, c); }
  }
}
/* Peau du neurone : champ de distances (sphère bosselée + branches, réunies par un minimum adouci qui arrondit
   les raccords), puis extraction de la surface (« surface nets » : un sommet par cellule traversée). */
const RX_EA = [0, 2, 4, 6, 0, 1, 4, 5, 0, 1, 2, 3], RX_EB = [1, 3, 5, 7, 2, 3, 6, 7, 4, 5, 6, 7];
function rxPeau(G, Rs, demi, n, branches, graine) {
  const pas = 2 * demi / (n - 1), n2 = n * n, F = new Float32Array(n * n2), Tm = new Float32Array(n * n2), h = alea(graine), ph = [h() * 6.28, h() * 6.28, h() * 6.28];
  let q = 0;
  for (let z = 0; z < n; z++) { const pz = -demi + z * pas; for (let y = 0; y < n; y++) { const py = -demi + y * pas; for (let x = 0; x < n; x++, q++) {
    const px = -demi + x * pas, d = Math.sqrt(px * px + py * py + pz * pz) || 1e-6, ux = px / d, uy = py / d, uz = pz / d;
    F[q] = d - Rs * (1 + .07 * Math.sin(2.3 * ux + ph[0]) * Math.sin(2.9 * uy + ph[1]) + .05 * Math.sin(3.4 * uz + ph[2] + 1.7 * ux));
  } } }
  const kL = Rs * .4, ind = v => Math.min(n - 1, Math.max(0, v));
  branches.forEach(br => {
    const m = br.pts.length; let x0 = n, y0 = n, z0 = n, x1 = -1, y1 = -1, z1 = -1; const boites = [];
    for (let k = 0; k < m - 1; k++) { const A = br.pts[k], B = br.pts[k + 1], r = Math.max(br.ray[k], br.ray[k + 1]) + kL + pas;
      const b = [ind(Math.floor((Math.min(A.x, B.x) - r + demi) / pas)), ind(Math.ceil((Math.max(A.x, B.x) + r + demi) / pas)), ind(Math.floor((Math.min(A.y, B.y) - r + demi) / pas)), ind(Math.ceil((Math.max(A.y, B.y) + r + demi) / pas)), ind(Math.floor((Math.min(A.z, B.z) - r + demi) / pas)), ind(Math.ceil((Math.max(A.z, B.z) + r + demi) / pas))];
      boites.push(b); x0 = Math.min(x0, b[0]); x1 = Math.max(x1, b[1]); y0 = Math.min(y0, b[2]); y1 = Math.max(y1, b[3]); z0 = Math.min(z0, b[4]); z1 = Math.max(z1, b[5]); }
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) Tm.fill(1e9, x0 + n * y + n2 * z, x1 + 1 + n * y + n2 * z);
    for (let k = 0; k < m - 1; k++) { // distance à chaque tronçon (cône arrondi), on garde la plus petite
      const A = br.pts[k], B = br.pts[k + 1], rA = br.ray[k], rB = br.ray[k + 1], bx = B.x - A.x, by = B.y - A.y, bz = B.z - A.z, l2 = bx * bx + by * by + bz * bz || 1e-9, b = boites[k];
      for (let z = b[4]; z <= b[5]; z++) { const pz = -demi + z * pas - A.z; for (let y = b[2]; y <= b[3]; y++) { const py = -demi + y * pas - A.y; let o = b[0] + n * y + n2 * z; for (let x = b[0]; x <= b[1]; x++, o++) {
        const px = -demi + x * pas - A.x, t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / l2)), dx = px - bx * t, dy = py - by * t, dz = pz - bz * t, d = Math.sqrt(dx * dx + dy * dy + dz * dz) - (rA + (rB - rA) * t);
        if (d < Tm[o]) Tm[o] = d; } } }
    }
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) { let o = x0 + n * y + n2 * z; for (let x = x0; x <= x1; x++, o++) { const a = F[o], b = Tm[o], e = Math.max(kL - Math.abs(a - b), 0) / kL; F[o] = Math.min(a, b) - e * e * kL * .25; } }
  });
  // Extraction : un sommet par cellule où la surface passe, placé à la moyenne des points de passage sur ses arêtes
  const idx = new Int32Array(n * n2).fill(-1), P = [], Gr = [], g8 = new Float32Array(8);
  for (let z = 0; z < n - 1; z++) for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) {
    const o = x + n * y + n2 * z; let m = 0;
    for (let c = 0; c < 8; c++) { const v = F[o + (c & 1) + n * ((c >> 1) & 1) + n2 * (c >> 2)]; g8[c] = v; if (v < 0) m |= 1 << c; }
    if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, k = 0;
    for (let e = 0; e < 12; e++) { const a = RX_EA[e], b = RX_EB[e]; if ((g8[a] < 0) === (g8[b] < 0)) continue; const t = g8[a] / (g8[a] - g8[b]);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; k++; }
    idx[o] = P.length / 3; P.push(-demi + (x + sx / k) * pas, -demi + (y + sy / k) * pas, -demi + (z + sz / k) * pas);
    Gr.push(g8[1] + g8[3] + g8[5] + g8[7] - g8[0] - g8[2] - g8[4] - g8[6], g8[2] + g8[3] + g8[6] + g8[7] - g8[0] - g8[1] - g8[4] - g8[5], g8[4] + g8[5] + g8[6] + g8[7] - g8[0] - g8[1] - g8[2] - g8[3]);
  }
  const I = [], nv = P.length / 3, Nn = new Float32Array(nv * 3);
  const quad = (a, b, c, d) => { // quatre cellules autour d'une arête traversée ; le sens est fixé pour que la face regarde vers l'extérieur
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    const ax = P[a * 3], ay = P[a * 3 + 1], az = P[a * 3 + 2], ux = P[b * 3] - ax, uy = P[b * 3 + 1] - ay, uz = P[b * 3 + 2] - az, vx = P[d * 3] - ax, vy = P[d * 3 + 1] - ay, vz = P[d * 3 + 2] - az;
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * Gr[a * 3] + ny * Gr[a * 3 + 1] + nz * Gr[a * 3 + 2] >= 0) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c);
  };
  for (let z = 1; z < n - 1; z++) for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
    const o = x + n * y + n2 * z, a = F[o] < 0;
    if ((F[o + 1] < 0) !== a) quad(idx[o - n - n2], idx[o - n2], idx[o], idx[o - n]);
    if ((F[o + n] < 0) !== a) quad(idx[o - 1 - n2], idx[o - n2], idx[o], idx[o - 1]);
    if ((F[o + n2] < 0) !== a) quad(idx[o - 1 - n], idx[o - n], idx[o], idx[o - 1]);
  }
  for (let t = 0; t < I.length; t += 3) { // normales lissées : somme des normales des faces voisines
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const k of [a, b, c]) { Nn[k] += nx; Nn[k + 1] += ny; Nn[k + 2] += nz; }
  }
  const base = G.p.length / 3;
  for (let k = 0; k < nv; k++) { const x = P[k * 3], y = P[k * 3 + 1], z = P[k * 3 + 2], l = Math.hypot(Nn[k * 3], Nn[k * 3 + 1], Nn[k * 3 + 2]) || 1;
    G.p.push(x, y, z); G.n.push(Nn[k * 3] / l, Nn[k * 3 + 1] / l, Nn[k * 3 + 2] / l); G.s.push(Math.hypot(x, y, z)); G.u.push(0); G.c.push(0); }
  for (let t = 0; t < I.length; t++) G.i.push(base + I[t]);
}
/* Un neurone complet : corps, racines des liaisons (stubs, dans le repère du neurone), dendrites libres et leurs fourches */
function rxNeurone(Rs, stubs, graine, grille, nLibres, portee, allonge) {
  const G = rxAccu(), h = alea(graine), demi = (portee + .4) * Rs, cell = 2 * demi / (grille - 1), rT = Math.max(.1 * Rs, 1.15 * cell), nb = stubs.length + nLibres, rRac = Rs * Math.min(.5, Math.max(.3, .62 - .03 * nb)), Ls = portee * Rs;
  const evase = s => (rRac - rT) * Math.exp(-s / (.55 * Rs)); // la branche s'élargit en rejoignant le corps
  const fond = s => { const t = Math.min(1, Math.max(0, (s - 1.25 * Rs) / (Ls - 1.25 * Rs))); return 1 - t * t * (3 - 2 * t); }; // la racine s'efface dans le tube qui la prolonge : pas de marche au raccord
  const branches = stubs.map(st => ({ pts: st.pts, ray: st.pts.map((_, i) => (rT + evase(i * st.pas)) * fond(i * st.pas)) }));
  const dirs = stubs.map(st => st.pts[Math.min(st.pts.length - 1, 3)].clone().normalize()), tubes = [];
  for (let k = 0; k < nLibres; k++) {
    let dir = null, bs = -9; for (let e = 0; e < 16; e++) { const d = rxDir(h); let s = 2; dirs.forEach(o => { s = Math.min(s, 1 - d.dot(o)); }); if (s > bs) { bs = s; dir = d; } } dirs.push(dir); // direction la plus dégagée
    const Lf = Rs * (5 + 4 * h()) * allonge, lat = () => rxDir(h).cross(dir).normalize().multiplyScalar(Lf * (.1 + .16 * h()));
    const c = new THREE.CubicBezierCurve3(new THREE.Vector3(), dir.clone().multiplyScalar(Lf * .33), dir.clone().multiplyScalar(Lf * .68).add(lat()), dir.clone().multiplyScalar(Lf).add(lat()));
    const lg = c.getLength(), M = Math.ceil(lg / (Rs * .2)), pts = c.getSpacedPoints(M), pr = lg / M, kS = Math.max(2, Math.min(M - 2, Math.round(Ls / pr))), kT = Math.max(1, Math.round(Rs / pr));
    const ray = i => { const s = i * pr; return Math.max(.012 * Rs, rT * Math.pow(Math.max(0, 1 - Math.max(0, s - Ls) / (lg - Ls)), .65)) + evase(s); };
    branches.push({ pts: pts.slice(0, kS + 1), ray: pts.slice(0, kS + 1).map((_, i) => ray(i) * fond(i * pr)) });
    tubes.push(() => rxTube(G, pts.slice(kT), i => ray(i + kT) - evase((i + kT) * pr), 6, kT * pr, pr, 0, 0, 0, 0));
    for (let f = 0, nf = 1 + (h() < .55 ? 1 : 0); f < nf; f++) { // fourches
      const i0 = Math.min(M - 2, Math.max(kS + 1, Math.round(M * (.38 + .3 * h())))), t = pts[i0 + 1].clone().sub(pts[i0 - 1]).normalize(), d2 = t.clone().multiplyScalar(.75).addScaledVector(rxDir(h).cross(t).normalize(), .66).normalize(), L2 = Lf * (.3 + .3 * h());
      const c2 = new THREE.QuadraticBezierCurve3(pts[i0], pts[i0].clone().addScaledVector(d2, L2 * .5), pts[i0].clone().addScaledVector(d2, L2).add(rxDir(h).multiplyScalar(L2 * .22))), l2 = c2.getLength(), M2 = Math.max(6, Math.ceil(l2 / (Rs * .2))), p2 = c2.getSpacedPoints(M2), r0 = ray(i0) * .92;
      tubes.push(() => rxTube(G, p2, i => Math.max(.01 * Rs, r0 * Math.pow(1 - i / M2, .7)), 5, i0 * pr, l2 / M2, 0, 0, 0, 0));
    }
  }
  rxPeau(G, Rs, demi, grille, branches, graine + 5);
  tubes.forEach(f => f());
  const g = rxGeo(G); g.userData.garde = true; g.userData.rT = rT; return g;
}
/* Matière : translucide, sombre au centre, bleu glacé puis presque blanc sur la tranche, marbrée à la couleur de la fiche */
const RX_VS = `attribute float aS, aU, aC; uniform float uT, uSouffle, uPhase; varying vec3 vN, vV, vP; varying float vS, vU, vC, vProf;
void main(){
  vec3 p = position + normal * uSouffle * sin(uT * 1.1 + uPhase + position.y * .55 + position.x * .35);
  #ifdef USE_INSTANCING
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.); vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  #else
    vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal);
  #endif
  vV = -mv.xyz; vP = position; vS = aS; vU = aU; vC = aC; vProf = -mv.z; gl_Position = projectionMatrix * mv;
}`;
const RX_FS = `uniform vec3 uA, uB, uFond, uGlace; uniform vec2 uBr; uniform float uT, uVif, uAtt, uPousse, uPhase, uSignal, uPres, uLoin, uMarbre;
varying vec3 vN, vV, vP; varying float vS, vU, vC, vProf;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bruit(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main(){
  if (min(vU, 1. - vU) * 2. > uPousse) discard;
  float pres = smoothstep(uPres * .4, uPres, vProf); if (pres < .999 && pres < h21(gl_FragCoord.xy)) discard;                   // ce qui frôle l'objectif se dissout                                       // les liaisons poussent depuis leurs deux bouts
  vec3 N = normalize(vN); float f = 1. - abs(dot(N, normalize(vV)));
  float corps = pow(f, 1.05), lisere = pow(f, 3.6);
  vec3 acc = mix(uA, uB, smoothstep(.15, .85, vC));
  float marbre = smoothstep(.4, .74, bruit(vP * .5 + uPhase * 3.) * .7 + bruit(vP * 1.3 - uPhase) * .3) * (.25 + .75 * corps);
  vec3 c = mix(uFond, uGlace, corps);                                                  // cœur sombre, bord bleu glacé
  c = mix(c, acc * (.4 + .55 * corps), marbre * uMarbre);                             // marbrures à la couleur de la fiche
  c += vec3(.74, .93, 1.) * lisere * 1.15 + uGlace * .16;                                               // liseré presque blanc
  c *= .8 + .3 * N.y;                                                                  // un peu plus clair par le dessus
  float w = fract(vS * .05 - uT * .16 + uPhase);
  c += mix(vec3(.45, .82, 1.), acc, .45) * exp(-pow((w - .5) * 8., 2.)) * uSignal * (.35 + f); // signal qui parcourt la branche
  c *= uAtt * (1. + uVif * .8);
  c *= mix(1., uLoin, smoothstep(uBr.x, uBr.y, vProf)); // s'éteint au loin
  gl_FragColor = vec4(c, 1.);
}`;
function rxMat(a, b, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: RX_VS, fragmentShader: RX_FS, uniforms: {
    uA: { value: a }, uB: { value: b }, uFond: { value: RX.cFond }, uGlace: { value: RX.cGlace }, uBr: o.loin ? RX.uBrLoin : RX.uBr, uT: RX.uT,
    uVif: { value: 0 }, uAtt: { value: o.att ?? 1 }, uPousse: { value: 1 }, uPhase: { value: o.phase || 0 }, uSignal: { value: o.signal ?? .5 }, uPres: { value: o.pres ?? 11 }, uLoin: { value: o.loin ? .18 : .42 }, uMarbre: { value: o.marbre ?? .75 }, uSouffle: { value: o.souffle || 0 } } });
}
/* Noyau du neurone : le logo de la fiche (image fournie, pictogramme ou monogramme) dans un disque sombre cerclé de sa couleur */
function rxNoyau(def, coul) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = U.aniso || 1;
  const fond = clair => {
    x.clearRect(0, 0, 256, 256); x.save(); x.shadowColor = coul; x.shadowBlur = 20;
    x.beginPath(); x.arc(128, 128, 96, 0, 6.2832); const g = x.createRadialGradient(128, 108, 10, 128, 128, 98); g.addColorStop(0, clair ? "#FFFFFF" : "rgba(10,20,44,.9)"); g.addColorStop(1, clair ? "#EDF1F7" : "rgba(2,6,16,.78)"); x.fillStyle = g; x.fill();
    x.lineWidth = 5; x.strokeStyle = coul; x.stroke(); x.restore();
    x.beginPath(); x.arc(128, 128, 88, 0, 6.2832); x.lineWidth = 1.5; x.strokeStyle = clair ? "rgba(10,20,44,.18)" : "rgba(255,255,255,.2)"; x.stroke();
  };
  const pastille = () => { if (def.neuf) { x.save(); x.shadowColor = "#F0B93A"; x.shadowBlur = 14; x.beginPath(); x.arc(197, 58, 13, 0, 6.2832); x.fillStyle = "#F0B93A"; x.fill(); x.restore(); } t.needsUpdate = true; };
  fond(false); x.fillStyle = def.texte || "#fff"; x.font = `600 ${def.mono && def.mono.length > 1 ? 84 : 104}px ${cssVar("--titre") || "serif"}`; x.textAlign = "center"; x.textBaseline = "middle";
  if (!def.picto) x.fillText(def.mono, 128, 134); pastille();
  const image = (src, apres) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { try { apres(im); } catch {} }; im.src = src; };
  if (def.picto) image("data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="128" height="128" fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${def.picto === "agent" ? '<circle cx="12" cy="12" r="2.6"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M18.4 5.6l-2.9 2.9M8.5 15.5l-2.9 2.9"/>' : PICTOS[def.picto]}</svg>`), im => { x.drawImage(im, 64, 64, 128, 128); pastille(); });
  if (def.logo) image(def.logo, im => { fond(true); x.save(); x.beginPath(); x.arc(128, 128, 86, 0, 6.2832); x.clip(); const k = Math.min(128 / im.width, 128 / im.height); x.drawImage(im, 128 - im.width * k / 2, 128 - im.height * k / 2, im.width * k, im.height * k); x.restore(); pastille(); });
  return t;
}
/* Mise en place propre au réseau : cadrage, arrière-plan flou (rendu à part, en demi-définition, puis flouté) */
function rxInit() {
  Object.assign(U.orb, { th: .55, ph: 1.46 }); Object.assign(U.cons, { th: .55, ph: 1.46 }); U.phMin = .22; U.phMax = 2.92; U.dMin = 24; U.vise.set(0, 0, 0); U.viseCible.set(0, 0, 0);
  RX.uBr = { value: new THREE.Vector2(80, 170) }; RX.uBrLoin = { value: new THREE.Vector2(70, 210) }; RX.noir = new THREE.Color(0x02040b);
  RX.v = new THREE.Vector3(); RX.cFond = new THREE.Color(0x061a44); RX.cGlace = new THREE.Color(0x4aa8ff);
  RX.sphere = new THREE.SphereGeometry(1, 16, 12); RX.plan = new THREE.PlaneGeometry(1, 1); RX.anneau = new THREE.RingGeometry(.93, 1, 72); [RX.sphere, RX.plan, RX.anneau].forEach(g => { g.userData.garde = true; });
  if (!U.compo) return;
  try {
    RX.rtA = new THREE.WebGLRenderTarget(4, 4); RX.rtB = new THREE.WebGLRenderTarget(4, 4);
    RX.flou = new THREE.Pass.FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv) * .2270270;
          c += (texture2D(tDiffuse, vUv + uDir * 1.3846154) + texture2D(tDiffuse, vUv - uDir * 1.3846154)) * .3162162;
          c += (texture2D(tDiffuse, vUv + uDir * 3.2307692) + texture2D(tDiffuse, vUv - uDir * 3.2307692)) * .0702703; gl_FragColor = c; }` }));
    RX.fond = new THREE.ShaderPass({ uniforms: { tDiffuse: { value: null }, tLoin: { value: RX.rtA.texture }, uC: { value: new THREE.Vector2(.5, .5) }, uAsp: { value: 1 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `uniform sampler2D tDiffuse, tLoin; uniform vec2 uC; uniform float uAsp; varying vec2 vUv;
        void main(){ vec4 m = texture2D(tDiffuse, vUv); vec3 l = texture2D(tLoin, vUv).rgb;
          vec2 d = (vUv - uC) * vec2(uAsp, 1.); vec3 fond = mix(vec3(.006, .011, .028), vec3(.02, .055, .135), exp(-dot(d, d) * 2.4)); // lueur bleue derrière le réseau
          gl_FragColor = vec4(mix(fond + l * 1.2, m.rgb, clamp(m.a, 0., 1.)), 1.); }` });
    U.compo.insertPass(RX.fond, 1);
    const p = U.compo.passes[0]; p.clearColor = new THREE.Color(0); p.clearAlpha = 0; // le premier plan est rendu sur fond transparent, puis posé sur l'arrière-plan flou
  } catch { RX.fond = RX.flou = null; }
}
function rxConstruire() {
  const leger = modeLeger(), portrait = (U.w || innerWidth) < (U.h || innerHeight), L = projets(), V = (x, y, z) => new THREE.Vector3(x, y, z), h = alea(4242);
  U.grp.traverse(o => { if (!o.geometry?.userData.garde) o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); });
  while (U.grp.children.length) U.grp.remove(U.grp.children[0]);
  const zoneLogos = $("#u-labels"); zoneLogos.innerHTML = `<div id="u-bulle"></div>`;
  Object.assign(U, { noeuds: [], liens: [], cibles: [], survol: null, etat: "" }); RX.portrait = portrait;
  if (U.tIntro === undefined) U.tIntro = mouvementReduit ? -1e9 : performance.now();
  U.scene.fog = null; U.scene.environment = null; U.ciel.visible = U.soleil.visible = false; U.r.shadowMap.enabled = false; U.r.toneMapping = THREE.NoToneMapping;
  if (U.halo) { U.halo.strength = .78; U.halo.radius = .72; U.halo.threshold = .52; const u = U.etalon.uniforms; u.uVig.value = .72; u.uSat.value = 1.14; u.uCon.value = 1.05; u.uGrain.value = .03; u.uOmbres.value.set(.93, .98, 1.1); u.uClairs.value.set(1.02, 1, 1); }

  // ---------- 1. Disposition : l'agent au centre, les fiches autour, celles qui sont reliées se rapprochent ----------
  const N = L.length, ech = RX.ech = Math.max(1, Math.cbrt(N / 11)), E = (portrait ? [14, 27, 13] : [35, 15.5, 18]).map(x => x * ech), grand = portrait ? 1 : 0;
  const pos = L.map((p, i) => { const y = 1 - 2 * (i + .5) / Math.max(1, N), r = Math.sqrt(1 - y * y), a = i * 2.39996 + .9, k = .74 + .26 * h(), q = [Math.cos(a) * r, Math.sin(a) * r]; // points répartis le long du grand axe
    return grand ? V(q[0] * E[0] * k, y * E[1] * k, q[1] * E[2] * k) : V(y * E[0] * k, q[0] * E[1] * k, q[1] * E[2] * k); });
  const rang = new Map(L.map((p, i) => [p.id, i])), paires = [];
  L.forEach((p, i) => tab(p.liens_projets).forEach(q => { const j = rang.get(q); if (j !== undefined && j !== i && !paires.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) paires.push([i, j]); }));
  for (let it = 0; it < 90; it++) {
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = pos[j].clone().sub(pos[i]), l = d.length() || .01, m = 17.5 * ech; if (l < m) { d.multiplyScalar((m - l) / l * .5); pos[j].add(d); pos[i].sub(d); } }
    paires.forEach(([i, j]) => { const d = pos[j].clone().sub(pos[i]), l = d.length(); if (l > 24 * ech) { d.multiplyScalar((l - 24 * ech) / l * .06); pos[i].add(d); pos[j].sub(d); } });
    pos.forEach(p => { const e = Math.hypot(p.x / E[0], p.y / E[1], p.z / E[2]); if (e > 1) p.multiplyScalar(1 / e); const l = p.length() || .01; if (l < 14) p.multiplyScalar(14 / l); });
  }
  const nC = { centre: true, pos: V(0, 0, 0), R: 3.3, ordre: 0, phase: 0, ech: 1, liens: [], th: .55 };
  const noeuds = [nC, ...L.map((p, i) => ({ p, pos: pos[i], R: 1.85 + .95 * fraicheur(p), ordre: i + 1, phase: h() * 6.28, ech: 1, liens: [], th: Math.atan2(pos[i].x, pos[i].z) }))];

  // ---------- 2. Liaisons : l'agent vers chaque fiche, puis les fiches reliées entre elles ----------
  U.liens = [...L.map((p, i) => [0, i + 1]), ...paires.map(([i, j]) => [i + 1, j + 1])].map(([ia, ib], k) => {
    const a = noeuds[ia], b = noeuds[ib], hl = alea(977 + (ia * 131 + ib) * 31), d = b.pos.clone().sub(a.pos), lg0 = d.length(), u = d.clone().normalize(), lat = () => rxDir(hl).cross(u).normalize().multiplyScalar(lg0 * (.09 + .14 * hl()));
    const c = new THREE.CubicBezierCurve3(a.pos, a.pos.clone().addScaledVector(u, lg0 * .3).add(lat()), b.pos.clone().addScaledVector(u, -lg0 * .3).add(lat()), b.pos), lg = c.getLength(), M = Math.max(14, Math.ceil(lg / .5));
    const l = { a, b, pts: c.getSpacedPoints(M), M, pas: lg / M, lg, cle: [ia, ib, ...a.pos.toArray(), ...b.pos.toArray()].map(v => Math.round(v * 10)).join(",") }; a.liens.push(l); b.liens.push(l); return l; });

  // ---------- 3. Les neurones ----------
  const grille = leger ? 44 : (innerWidth < 820 ? 56 : 76), utiles = new Set();
  noeuds.forEach((n, i) => {
    const stubs = n.liens.map(l => { const dep = l.a === n, k = Math.max(3, Math.round(Math.min(2.1 * n.R, .42 * l.lg) / l.pas)), pts = []; if (dep) l.ka = k; else l.kb = k; for (let j = 0; j <= k; j++) pts.push(l.pts[dep ? j : l.M - j].clone().sub(n.pos)); return { pts, pas: l.pas }; });
    const cle = [n.centre ? "centre" : n.p.id, n.R.toFixed(2), grille, ...n.liens.map(l => l.cle)].join("|"); utiles.add(cle);
    let geo = RX.geos.get(cle); if (!geo) { geo = rxNeurone(n.R, stubs, 100 + i * 17, grille, n.centre ? 3 : 4, 2.1, 1); RX.geos.set(cle, geo); }
    n.rT = geo.userData.rT; n.acc = n.centre ? new THREE.Color(0xff5c93) : rxVif(couleurDe(n.p)); n.vAtt = 1; n.vVif = 0;
    n.mat = rxMat(n.acc, n.acc, { souffle: n.R * .016, phase: n.phase, signal: .45 });
    n.groupe = new THREE.Mesh(geo, n.mat); n.groupe.position.copy(n.pos); U.grp.add(n.groupe);
    const zone = new THREE.Mesh(RX.sphere, new THREE.MeshBasicMaterial({ visible: false })); zone.position.copy(n.pos); zone.scale.setScalar(n.R * 1.25); zone.userData.noeud = n; U.grp.add(zone); U.cibles.push(zone);
    const coul = "#" + n.acc.getHexString(), def = n.centre ? { picto: "agent" } : { mono: monogramme(n.p.nom), picto: n.p.logo ? null : pictoDe(n.p), logo: n.p.logo, neuf: recent(n.p) };
    n.signe = new THREE.Mesh(RX.plan, new THREE.MeshBasicMaterial({ map: rxNoyau(def, coul), transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); n.signe.renderOrder = 5; n.taille = n.R * 1.28; n.signe.position.copy(n.pos); U.grp.add(n.signe);
    const lab = document.createElement("button"); lab.className = "u-noeud"; lab.style.setProperty("--c", coul); { const inf = n.centre ? null : infoEcran(n.p), info = n.centre ? "Interroger tous tes projets" : [inf.valeur, inf.detail].filter(Boolean).join(" · ");
      lab.innerHTML = `<b><span><i class="n">${String(n.ordre).padStart(2, "0")}</i>${esc(n.centre ? "Agent global" : n.p.nom)}${!n.centre && recent(n.p) ? '<i class="pt"></i>' : ""}</span>${info ? `<small>${esc(info)}</small>` : ""}</b>`; }
    lab.onclick = () => activer(n); lab.onmouseenter = lab.onfocus = () => { U.puce = n; }; lab.onmouseleave = lab.onblur = () => { U.puce = null; };
    zoneLogos.append(lab); n.lab = lab;
  });
  [...RX.geos.keys()].forEach(k => { if (!utiles.has(k)) { RX.geos.get(k).dispose(); RX.geos.delete(k); } }); // les formes qui ne servent plus sont libérées
  U.liens.forEach((l, k) => {
    const G = rxAccu(), k0 = Math.max(1, Math.round(l.a.R / l.pas)), k1 = l.M - Math.max(1, Math.round(l.b.R / l.pas)), seg = l.pts.slice(k0, k1 + 1), m = seg.length - 1;
    rxTube(G, seg, i => { const f = i / m; return (l.a.rT + (l.b.rT - l.a.rT) * f) * (1 - .5 * Math.sin(Math.PI * f)); }, leger ? 5 : 7, k0 * l.pas, l.pas, k0 / l.M, k1 / l.M, k0 / l.M, k1 / l.M);
    l.vAtt = 1; l.vVif = 0; l.mat = rxMat(l.a.acc, l.b.acc, { phase: h() * 6.28, signal: 1, marbre: .55 }); l.mesh = new THREE.Mesh(rxGeo(G), l.mat); U.grp.add(l.mesh);
  });
  U.noeuds = noeuds;

  // ---------- 4. Arrière-plan : d'autres neurones, au loin, rendus flous ----------
  RX.decor ??= [0, 1, 2].map(k => rxNeurone(1, [], 900 + k * 7, 34, 6, 1.5, 1.55));
  { const hd = alea(99), o3 = U.o3, nd = leger ? 6 : 15, teintes = [0xff5c93, 0x7c8cff, 0x39c6ff];
    RX.decor.forEach((geo, k) => { const t = new THREE.Color(teintes[k]), im = new THREE.InstancedMesh(geo, rxMat(t, t, { loin: true, phase: k * 2.1, signal: .7, pres: 30, att: leger ? .5 : 1.25, marbre: .7 }), nd);
      for (let i = 0; i < nd; i++) { const d = rxDir(hd); d.y *= .75; o3.position.copy(d.normalize().multiplyScalar((46 + 72 * hd()) * ech)); o3.rotation.set(hd() * 6.28, hd() * 6.28, hd() * 6.28); o3.scale.setScalar(1.7 + 2.8 * hd()); o3.updateMatrix(); im.setMatrixAt(i, o3.matrix); }
      im.layers.set(1); im.frustumCulled = false; U.grp.add(im); }); }

  // ---------- 5. Signaux qui circulent sur les liaisons, poussières en suspension ----------
  const matPoints = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uEch: RX.uEch ??= { value: 800 } },
    vertexShader: "attribute float aT; attribute vec3 aCoul; uniform float uEch; varying vec3 vC; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_PointSize = aT * uEch / -mv.z; gl_Position = projectionMatrix * mv; vC = aCoul; }",
    fragmentShader: "varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; float a = exp(-d * d * 4.5); gl_FragColor = vec4(vC * a, a); }" });
  const nuage = (nb, remplir) => { const g = new THREE.BufferGeometry(), P = new Float32Array(nb * 3), C = new Float32Array(nb * 3), T = new Float32Array(nb); for (let i = 0; i < nb; i++) remplir(i, P, C, T);
    g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("aCoul", new THREE.BufferAttribute(C, 3)); g.setAttribute("aT", new THREE.BufferAttribute(T, 1)); const pts = new THREE.Points(g, matPoints()); pts.frustumCulled = false; U.grp.add(pts); return pts; };
  const nImp = U.liens.length ? (leger ? 26 : 64) : 0;
  RX.imp = Array.from({ length: nImp }, (_, i) => ({ l: U.liens[i % U.liens.length], u: h(), v: 5 + 6 * h(), sens: h() < .5 ? 1 : -1 }));
  RX.impPts = nImp ? nuage(nImp, (i, P, C, T) => { T[i] = .55 + .5 * h(); }) : null;
  const poussiere = (nb, ray, t0, t1, lum) => nuage(nb, (i, P, C, T) => { const d = rxDir(h).multiplyScalar(ray * Math.cbrt(h())); P.set([d.x * 1.5, d.y * .8, d.z], i * 3); const l = lum * (.4 + .6 * h()); C.set([.45 * l, .75 * l, l], i * 3); T[i] = t0 + (t1 - t0) * h() * h(); });
  poussiere(leger ? 90 : 240, 46 * ech, .1, .34, .55);
  if (!leger) poussiere(260, 120 * ech, .5, 2.6, .8).layers.set(1); // celles du fond passent dans le flou : de grosses taches douces

  U.selection = new THREE.Mesh(RX.anneau, new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: .9, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); U.selection.renderOrder = 6; U.selection.visible = false; U.grp.add(U.selection);
  appliquerEtat(true); if (S.projet) rxViser(U.noeuds.find(n => n.p && n.p.id === S.projet));
}
function rxEtat(sv, choisi) {
  const lie = (a, b) => a === b || tab(a.p?.liens_projets).includes(b.p?.id) || tab(b.p?.liens_projets).includes(a.p?.id), foyer = sv || choisi;
  U.noeuds.forEach(n => {
    const vif = (!U.filtre || n.centre || n.p.type === U.filtre) && (!sv || sv.centre || n.centre || lie(n, sv)), actif = n === sv || n === choisi;
    n.vAtt = vif ? 1 : .3; n.vVif = actif ? 1 : 0; n.op = vif ? 1 : .28; n.lab.classList.toggle("attenue", !vif); n.lab.classList.toggle("vif", actif); n.cible = actif ? 1.16 : 1;
  });
  U.liens.forEach(l => { const touche = !!foyer && (l.a === foyer || l.b === foyer), net = l.a.vAtt === 1 && l.b.vAtt === 1; l.vVif = touche ? 1 : 0; l.vAtt = touche ? 1 : (foyer && !foyer.centre ? .3 : (net ? 1 : .3)); }); // les liaisons du neurone visé s'allument
  RX.choisi = choisi; U.selection.visible = !!choisi;
}
function rxViser(n) {
  if (!U.pret || !U.vise) return;
  const tour = a => ((a - U.cons.th + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  if (n && !n.centre) { U.dAvant ??= U.cons.d; U.viseCible.copy(n.pos); U.cons.d = U.w < U.h ? 80 : 58; U.cons.th += tour(n.th); } // la caméra vient se placer devant le neurone choisi
  else { U.viseCible.set(0, 0, 0); if (U.dAvant) U.cons.d = U.dAvant; U.dAvant = null; }
}
function rxBoucle(t) {
  const leger = modeLeger(); image++; if (leger && (image & 1)) return;
  const brut = t - tPrec, dt = Math.min(.05, brut / 1000 || 0); tPrec = t;
  const o = U.orb, v = RX.v, anime = !mouvementReduit, k = 1 - Math.exp(-dt * 3.2), kk = 1 - Math.exp(-dt * 8);
  // Caméra : lente rotation au repos, inertie, vol vers le neurone choisi, cadrage décalé pour laisser la place au titre ou à la fiche
  U.repos += dt; if (anime && !U.pause && !U.survol && U.repos > 5) U.cons.th += dt * .032;
  U.vise.lerp(U.viseCible, k);
  const kc = 1 - Math.exp(-dt * 7); o.th += (U.cons.th - o.th) * kc; o.ph += (U.cons.ph - o.ph) * kc; o.d += (U.cons.d - o.d) * kc;
  const ouverte = !!S.projet, cx = ouverte && U.w >= 700 ? Math.min(230, U.w * .2) : (U.w >= 900 ? -U.w * .15 : 0), cy = ouverte && U.w < 700 ? U.h * .3 : (U.w < 700 ? -U.h * .15 : -U.h * .03);
  U.decal.x += (cx - U.decal.x) * k; U.decal.y += (cy - U.decal.y) * k;
  const ph = o.ph + (anime ? Math.sin(t / 9000) * .035 : 0);
  U.cam.position.set(U.vise.x + o.d * Math.sin(ph) * Math.sin(o.th), U.vise.y + o.d * Math.cos(ph), U.vise.z + o.d * Math.sin(ph) * Math.cos(o.th)); U.cam.lookAt(U.vise);
  U.cam.setViewOffset(U.w, U.h, U.decal.x, U.decal.y, U.w, U.h); U.cam.updateMatrixWorld();
  if (U.puce) U.survol = U.puce; else if (!U.souris) U.survol = null; else if (U.sourisBouge || (image & 7) === 0) { U.survol = viserNoeud(); U.sourisBouge = false; }
  appliquerEtat();
  const ti = (t - U.tIntro) / 1000, intro = ti < 6;
  qualiteAuto(brut, intro);
  RX.uT.value = anime ? t / 1000 : 0; RX.uBr.value.set(o.d * .85, o.d * 1.75);
  const focale = (U.h / 2) / Math.tan(U.cam.fov * Math.PI / 360), base = rxDist(); if (RX.uEch) RX.uEch.value = focale * U.pr;
  // Les neurones : ils éclosent l'un après l'autre, celui qui est visé s'illumine ; les logos font face à la caméra
  U.noeuds.forEach(n => { n.dist = n.pos.distanceTo(U.cam.position); v.copy(n.pos).project(U.cam); n.z = v.z; n.sx = (v.x + 1) / 2 * U.w; n.sy = (1 - v.y) / 2 * U.h; });
  U.noeuds.forEach(n => {
    const leve = intro ? Math.max(.001, rebond((ti - .15 - n.ordre * .1) / 1.1)) : 1, u = n.mat.uniforms;
    n.ech += ((n.cible || 1) - n.ech) * Math.min(1, dt * 9); u.uVif.value += (n.vVif - u.uVif.value) * kk; u.uAtt.value += (n.vAtt - u.uAtt.value) * kk;
    n.groupe.scale.setScalar(leve * (1 + (n.ech - 1) * .45));
    const rpx = n.taille * n.ech * .5 * focale / n.dist; let op = n.op ?? 1;
    U.noeuds.forEach(m => { if (m === n || m.dist >= n.dist) return; const e = (Math.hypot(m.sx - n.sx, m.sy - n.sy) - m.R * focale / m.dist - rpx * .1) / (rpx * .9); op = Math.min(op, Math.min(1, Math.max(0, e))); }); // un logo passé derrière un autre neurone s'efface
    const mo = n.signe.material; mo.opacity += (op * Math.min(1, leve) - mo.opacity) * Math.min(1, dt * 12);
    n.signe.quaternion.copy(U.cam.quaternion); n.signe.scale.setScalar(Math.max(.001, n.taille * n.ech * Math.min(1, leve)));
    const echL = Math.min(1.12, Math.max(.74, base / n.dist * (U.w < 600 ? .82 : 1)));
    n.lab.style.transform = `translate(${(n.sx + rpx + 8).toFixed(1)}px,${n.sy.toFixed(1)}px) translate(0,-50%) scale(${echL.toFixed(3)})`;
    n.lab.style.display = n.z > 1 || leve < .6 || mo.opacity < .4 ? "none" : ""; n.lab.style.zIndex = Math.round((1 - n.z) * 100000);
  });
  U.liens.forEach(l => { const u = l.mat.uniforms; u.uVif.value += (l.vVif - u.uVif.value) * kk; u.uAtt.value += (l.vAtt - u.uAtt.value) * kk; u.uPousse.value = intro ? Math.min(1, Math.max(0, (ti - .8 - Math.max(l.a.ordre, l.b.ordre) * .1) / 1.5)) : 1; });
  if (RX.choisi && U.selection.visible) { const n = RX.choisi; U.selection.position.copy(n.pos); U.selection.quaternion.copy(U.cam.quaternion); U.selection.rotateZ(t / 2600); U.selection.scale.setScalar(n.taille * n.ech * .45); }
  if (RX.impPts) { // signaux : des points lumineux qui vont d'un neurone à l'autre
    const P = RX.impPts.geometry.attributes.position, C = RX.impPts.geometry.attributes.aCoul;
    RX.imp.forEach((s, i) => {
      s.u += s.sens * s.v * (anime ? dt : 0) * (1 + s.l.vVif * .8) / s.l.lg;
      if (s.u < 0 || s.u > 1) { const actifs = U.liens.filter(l => l.vVif); s.l = (actifs.length && i % 3 ? actifs : U.liens)[Math.floor(Math.random() * (actifs.length && i % 3 ? actifs.length : U.liens.length))]; s.sens = Math.random() < .5 ? 1 : -1; s.u = s.sens > 0 ? 0 : 1; }
      const f = s.u * s.l.M, a = Math.min(s.l.M - 1, Math.floor(f)), pa = s.l.pts[a], pb = s.l.pts[a + 1], g = f - a, lum = (.5 + s.l.vVif * .9) * s.l.mat.uniforms.uAtt.value * (s.l.mat.uniforms.uPousse.value >= 1 ? 1 : 0), c = s.sens > 0 ? s.l.a.acc : s.l.b.acc;
      P.setXYZ(i, pa.x + (pb.x - pa.x) * g, pa.y + (pb.y - pa.y) * g, pa.z + (pb.z - pa.z) * g); C.setXYZ(i, (.55 + .45 * c.r) * lum, (.75 + .25 * c.g) * lum, (.9 + .1 * c.b) * lum);
    });
    P.needsUpdate = C.needsUpdate = true;
  }
  const b = $("#u-bulle"); if (U.survol && b) { const x = Math.min(U.w - 276, Math.max(8, U.survol.sx + 26)), y = Math.min(U.h - 200, Math.max(8, U.survol.sy + 18)); b.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`; }
  // Rendu : l'arrière-plan d'abord, en petite définition et flouté, puis le premier plan net par-dessus, puis halo et étalonnage
  if (U.compo && RX.fond && !(U.pr <= .75 && U.ms > 34)) {
    const w = Math.max(2, Math.round(U.w * U.pr / 2)), hh = Math.max(2, Math.round(U.h * U.pr / 2)); if (RX.rtA.width !== w || RX.rtA.height !== hh) { RX.rtA.setSize(w, hh); RX.rtB.setSize(w, hh); }
    U.scene.background = null; U.cam.layers.set(1); U.r.setRenderTarget(RX.rtA); U.r.setClearColor(0x000000, 0); U.r.clear(); U.r.render(U.scene, U.cam); U.cam.layers.set(0);
    const fm = RX.flou.material.uniforms; for (const e of [1, 2.2, 3.6]) { fm.tDiffuse.value = RX.rtA.texture; fm.uDir.value.set(e / w, 0); U.r.setRenderTarget(RX.rtB); RX.flou.render(U.r); fm.tDiffuse.value = RX.rtB.texture; fm.uDir.value.set(0, e / hh); U.r.setRenderTarget(RX.rtA); RX.flou.render(U.r); }
    U.r.setRenderTarget(null);
    const fu = RX.fond.uniforms; fu.uAsp.value = U.w / U.h; fu.uC.value.set(.5 - U.decal.x / U.w, .5 + U.decal.y / U.h);
    U.etalon.uniforms.uT.value = t / 1000; U.compo.render();
  } else { U.scene.background = RX.noir; U.cam.layers.enable(1); U.r.setRenderTarget(null); U.r.render(U.scene, U.cam); U.cam.layers.set(0); }
}

RENDU.univers = () => {
  if (R.mode3d !== "2d" && !enPlan()) {
    if (charge3d?.fini) univInit();
    else charger3D().then(() => {
      if (window.THREE) charge3d.fini = true; else if (!enPlan()) { S.plan = true; toast("Pas de connexion"); }
      if (S.vue === "univers") { RENDU.univers(); univActif(true); }
    });
  }
  univConstruire(); rendreHud(); rendreJour();
  const L = projets();
  $("#u-titre").textContent = reseau3d() ? "un seul réseau." : "une seule place.";
  $("#u-date").textContent = "01 — Univers · " + new Date().toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#u-sous").innerHTML = L.length ? `${L.length} ${reseau3d() ? "neurones reliés" : "tours reliées"} au hub, ${L.filter(recent).length} mises à jour ces trois derniers jours.${U.echec && R.mode3d !== "2d" ? " La 3D n'est pas disponible sur cet appareil : vue liste affichée." : ""}${S.demo ? " <b>Mode démonstration.</b>" : ""}` : "Aucune fiche chargée.";
  $("#u-recents").innerHTML = [...L].sort((a, b) => String(b.derniere_maj).localeCompare(String(a.derniere_maj))).slice(0, 4).map(p => `<button data-act="fiche" data-id="${esc(p.id)}"><span class="mono">${esc(fDate(p.derniere_maj))}</span> · ${esc(p.nom)}</button>`).join("");
  $("#u-legende").innerHTML = TYPES.filter(t => L.some(p => p.type === t)).map(t => `<button class="puce" aria-pressed="${U.filtre === t}" data-act="uFiltre" data-t="${esc(t)}"><i style="background:${esc(R.couleurs[t])}"></i>${esc(t)}</button>`).join("") + `<span class="u-aide">${reseau3d() ? "Glisse pour tourner · molette ou pincement pour zoomer · clique un neurone. Plus il est gros, plus la fiche est récente." : "Glisse pour tourner · molette ou pincement pour zoomer · clique une tour ou la Grande Arche. Plus la tour est haute, plus la fiche est récente."}</span>`;
  const plan = enPlan();
  $("#u-bascule").textContent = plan ? "Vue 3D" : "Vue liste";
  $("#u-bascule").disabled = U.echec || R.mode3d === "2d";
  $("#u-theme").textContent = estNuit() ? "Jour" : "Nuit";
};
Object.assign(ACT, {
  uRecentrer: () => { fermerFiche(); if (reseau3d()) { const d = ((.55 - U.cons.th + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; Object.assign(U.cons, { th: U.cons.th + d, ph: 1.46, d: rxDist() }); U.dAvant = null; U.viseCible?.set(0, 0, 0); U.repos = 0; return; } const d = ((.85 - U.cons.th + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; Object.assign(U.cons, { th: U.cons.th + d, ph: 1.37, d: distDefaut() }); U.dAvant = U.phAvant = null; U.viseCible?.set(...Q.CENTRE); U.repos = 0; },
  uBascule: () => { S.plan = !enPlan(); RENDU.univers(); univActif(true); },
  uFiltre: d => { U.filtre = U.filtre === d.t ? null : d.t; $$("#u-legende .puce").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === U.filtre)); appliquerEtat(true); },
  uTheme: () => { R.theme = estNuit() ? "clair" : "nuit"; sauverReglages(); appliquerTheme(); RENDU.univers(); }
});

const ICONES_VUES = {
  accueil: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/>',
  univers: '<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="5.5" r="1.9"/><circle cx="19" cy="5.5" r="1.9"/><circle cx="5" cy="18.5" r="1.9"/><circle cx="19" cy="18.5" r="1.9"/><path d="m6.4 6.9 3.7 3.4M17.6 6.9l-3.7 3.4M6.4 17.1l3.7-3.4M17.6 17.1l-3.7-3.4"/>',
  agent: '<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  marche: '<path d="M3.5 20h17"/><path d="m4.5 15.5 4.5-4.5 3.5 3 7-7.5"/><path d="M15 6.5h4.5V11"/>',
  bibliotheque: '<path d="M4.5 4.5h4v15h-4zM10.5 4.5h4v15h-4z"/><path d="m16.2 5.6 3.4-.9 3.1 14.1-3.4.9z"/>',
  cours: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c3.2 2.4 7.8 2.4 11 0v-5"/><path d="M21.5 9v5.5"/>',
  sites: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18"/><path d="M6 6.8h.01M8.5 6.8h.01"/><path d="m9.5 13.5-2 1.5 2 1.5M14.5 13.5l2 1.5-2 1.5"/>',
  documents: '<path d="M3.5 6.5h6.5l2 2h8.5v10.5h-17z"/>',
  calendrier: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  reseau: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.4 2.7-5.8 6-5.8s6 2.4 6 5.8"/><circle cx="17.2" cy="9.5" r="2.4"/><path d="M16.5 14.4c2.8.1 4.5 2.1 4.5 4.8"/>',
  bot: '<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.2"/><path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7M3.5 12.5h17M11 12.5v1.6h2v-1.6"/>',
  patrimoine: '<path d="M4.5 7.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2H17"/><path d="M15.5 13.75h.01"/><path d="M20.5 11h-4a2.75 2.75 0 0 0 0 5.5h4"/>',
  reglages: '<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  plus: '<circle cx="5.5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.5" cy="12" r="1.5"/>'
};
/* ============================================================
   8 ter. Accueil : le dernier brief en tête, puis la journée
       (agenda, networking, échéances dans une seule liste) et le
       marché. Sur ordinateur s'ajoutent les offres, le patrimoine,
       les accès rapides et les projets en réseau 2D ; sur
       téléphone, ces vues sont à un geste, dans la barre du bas.
   ============================================================ */
const petitEcran = () => matchMedia("(max-width:820px)").matches;
const salutation = () => { const h = new Date().getHours(); return h < 5 ? "Bonne nuit" : h < 18 ? "Bonjour" : "Bonsoir"; };
const ACCUEIL_MARCHE = ["^FCHI", "^GSPC", "EURUSD=X", "^TNX", "BZ=F", "BTC-USD"];
const svgVue = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES_VUES[id] || ICONES_VUES.plus}</svg>`;
function carteA(id, titre, corps, { vue, lien = "Ouvrir", classe = "" } = {}) {
  return `<section class="acc-carte ${classe}" aria-labelledby="acc-${id}"><div class="acc-tete"><h2 id="acc-${id}">${esc(titre)}</h2>${vue ? `<button class="acc-ouvrir" data-act="aller" data-v="${vue}">${esc(lien)} <span aria-hidden="true">›</span></button>` : ""}</div>${corps}</section>`;
}
/* Projets en réseau 2D : l'agent au centre, les projets Claude en premier cercle, les autres fiches autour */
function reseau2D() {
  const L = projets(); if (!L.length) return `<p class="doux petit">Aucune fiche pour l'instant.</p>`;
  const W = 500, C = W / 2, interne = L.filter(p => p.type === "projet Claude"), externe = L.filter(p => p.type !== "projet Claude");
  const anneaux = interne.length >= 3 && externe.length >= 3 ? [[interne, 122, Math.PI / interne.length], [externe, 212, 0]] : [[L, 180, 0]];
  const pos = new Map();
  anneaux.forEach(([l, r, d]) => l.forEach((p, i) => { const a = -Math.PI / 2 + d + i * 2 * Math.PI / l.length; pos.set(p.id, { x: C + r * Math.cos(a), y: C + r * Math.sin(a) }); }));
  let liens = "", vus = new Set();
  L.forEach(p => { const a = pos.get(p.id); liens += `<line x1="${C}" y1="${C}" x2="${a.x.toFixed(1)}" y2="${a.y.toFixed(1)}" class="r2-axe"/>`;
    tab(p.liens_projets).forEach(id => { const b = pos.get(id), k = [p.id, id].sort().join("|"); if (!b || vus.has(k)) return; vus.add(k); const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, cx = mx + (C - mx) * .35, cy = my + (C - my) * .35; liens += `<path d="M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}" class="r2-lien" style="stroke:${esc(couleurDe(p))}"/>`; }); });
  const noeud = p => { const { x, y } = pos.get(p.id), c = couleurDe(p), k = pictoDe(p), r = p.type === "projet Claude" ? 25 : 22, nom = p.nom.length > 16 ? p.nom.slice(0, 15) + "…" : p.nom, id = "r2c-" + p.id.replace(/\W/g, "");
    return `<g class="r2-n" data-act="fiche" data-id="${esc(p.id)}" role="button" tabindex="0" aria-label="${esc(p.nom)}, ${esc(p.type)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 9}" class="r2-cible"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="var(--papier)" stroke="${esc(c)}" stroke-width="2.6"/>
      ${p.logo ? `<clipPath id="${id}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r - 4}"/></clipPath><image href="${esc(p.logo)}" x="${(x - r + 4).toFixed(1)}" y="${(y - r + 4).toFixed(1)}" width="${2 * r - 8}" height="${2 * r - 8}" clip-path="url(#${id})" preserveAspectRatio="xMidYMid meet"/>`
        : k ? `<g transform="translate(${(x - 12).toFixed(1)},${(y - 12).toFixed(1)})" class="r2-picto" style="stroke:${esc(c)}">${PICTOS[k]}</g>` : `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" class="r2-mono" style="fill:${esc(c)}">${esc(monogramme(p.nom))}</text>`}
      ${recent(p) ? `<circle cx="${(x + r * .72).toFixed(1)}" cy="${(y - r * .72).toFixed(1)}" r="5" fill="var(--or)" stroke="var(--papier)" stroke-width="2"/>` : ""}
      <text x="${x.toFixed(1)}" y="${(y + r + 15).toFixed(1)}" text-anchor="middle" class="r2-nom">${esc(nom)}</text></g>`; };
  return `<svg viewBox="-10 -6 ${W + 20} ${W + 24}" class="r2" role="group" aria-label="Tes projets, reliés entre eux">${liens}
    <g class="r2-n" data-act="aller" data-v="agent" role="button" tabindex="0" aria-label="Agent global"><circle cx="${C}" cy="${C}" r="40" class="r2-cible"/><circle cx="${C}" cy="${C}" r="30" fill="var(--encre)"/><g transform="translate(${C - 12},${C - 12})" class="r2-picto" style="stroke:var(--fond)">${ICONES_VUES.agent}</g><text x="${C}" y="${C + 47}" text-anchor="middle" class="r2-nom">Agent</text></g>
    ${L.map(noeud).join("")}</svg>`;
}
/* Titre du brief : son vrai titre, sinon la première phrase du résumé, sinon les deux premiers indices du marché
   (un PDF déposé seul s'appelle « Morning brief du … » et n'a pas de résumé) */
const insec = s => esc(s).replace(/ ([:;?!»%€])/g, "\u00a0$1"); // pas de « : » seul en début de ligne
function titreBrief(b) {
  const L = String(b?.resume || "").split(/\n+/).map(x => x.trim()).filter(x => x && !/^brief d'exemple/i.test(x));
  if (b?.titre && !/^(morning )?brief\b/i.test(b.titre)) return { titre: insec(b.titre), texte: insec(L.join(" ")) };
  if (L.length) return { titre: insec(L[0].length > 90 ? L[0].slice(0, 89) + "…" : L[0]), texte: insec(L.slice(1).join(" ")) };
  const T = ACCUEIL_MARCHE.slice(0, 2).map(valeurM).filter(x => x && varP(x, "1J") != null);
  return { titre: T.length ? `<span translate="no">${T.map(x => `${esc(x.court || x.nom)} ${txtVar(x, varP(x, "1J")).replace(" ", "\u00a0")}`).join("<br>")}</span>` : "Morning brief", texte: "" };
}
/* Quand : le jour de la semaine dans les six jours, sinon « J-12 » */
const libQuand = iso => { const n = -joursDepuis(iso); return n === 0 ? "Auj." : n === 1 ? "Demain" : n < 7 ? deIso(iso).toLocaleDateString(LOC(), { weekday: "long" }) : `J-${n}`; };
RENDU.accueil = () => {
  const v = $("#v-accueil"), aujD = new Date(), auj = isoJour(aujD), h = aujD.toTimeString().slice(0, 5), dans = n => { const x = new Date(); x.setDate(x.getDate() + n); return isoJour(x); }, dem = dans(1);
  const ligne = (quand, titre, detail, act) => `<button class="j-ligne" ${act}><b class="j-quand">${esc(quand)}</b><span><b>${esc(titre)}</b><span class="doux">${esc(detail)}</span></span></button>`;
  const lieuEv = o => [categorie(o.e.categorie).nom, o.e.lieu].filter(Boolean).join(" · "), actEv = o => `data-act="accJour" data-d="${o.date}"`;
  // Agenda : ce qui reste aujourd'hui (le prochain rendez-vous est mis en avant), puis demain
  const O = occurrences(auj, dem), aujE = O.filter(o => o.date === auj && (!o.e.debut || (o.e.fin || o.e.debut) >= h)), demE = O.filter(o => o.date === dem);
  const prochain = aujE.find(o => o.e.debut), reste = aujE.filter(o => o !== prochain);
  const agenda = (prochain ? `<button class="j-prochain" ${actEv(prochain)}><b class="j-heure">${esc(prochain.e.debut)}</b><span><b>${esc(prochain.e.titre)}</b><span>${esc(lieuEv(prochain))}</span></span></button>` : "")
    + reste.slice(0, 3).map(o => ligne(o.e.debut || "Journée", o.e.titre, lieuEv(o), actEv(o))).join("");
  // Networking : la checklist du jour écrite par la routine Claude, sinon les relances à faire
  const j = jourNet(), A = tab(j?.actions), faites = A.filter(a => a.fait).length, rel = relances();
  const reseau = j ? A.filter(a => !a.fait).slice(0, 3).map(a => `<label class="j-ligne"><span class="j-quand">${caseAction(a)}</span><span><b>${esc(a.titre || a.categorie)}</b><span class="doux">${j.date !== auj ? "Checklist du " + esc(libJour(j.date)) : "Networking"}</span></span></label>`).join("")
    : rel.slice(0, 3).map(c => ligne(libRelance(c.prochaine_relance), c.nom, ["Relance", c.entreprise].filter(Boolean).join(" · "), 'data-act="aller" data-v="reseau"')).join("");
  // Demain, puis les échéances : examens des cours, échéances et entretiens du calendrier
  const vus = new Set(demE.slice(0, 2).map(o => o.e.id));
  const demain = demE.slice(0, 2).map(o => ligne("Demain", o.e.titre, [o.e.debut, lieuEv(o)].filter(Boolean).join(" · "), actEv(o))).join("");
  const ex = tab(D.courses?.cours).filter(c => c.examen?.date && c.examen.date >= auj).map(c => ({ d: c.examen.date, h: ligne(libQuand(c.examen.date), c.nom, ["Examen", fDate(c.examen.date), c.examen.heure].filter(Boolean).join(" · "), `data-act="cChoisirVue" data-id="${esc(c.id)}"`) }));
  const ech = occurrences(dem, dans(21)).filter(o => ["Échéance", "Examen", "Entretien"].includes(categorie(o.e.categorie).nom) && !o.e.id.startsWith("x-") && !(o.date === dem && vus.has(o.e.id))).map(o => ({ d: o.date, h: ligne(libQuand(o.date), o.e.titre, [fDate(o.date), o.e.debut].filter(Boolean).join(" · "), actEv(o)) }));
  const echeances = [...ex, ...ech].sort((a, b) => a.d.localeCompare(b.d)).slice(0, 3).map(x => x.h).join("");
  const neuves = typeof nbOffresNeuves === "function" ? nbOffresNeuves() : 0;
  const offres = neuves ? `<button class="j-ligne sans-ordi" data-act="aller" data-v="bot"><b class="j-quand">${neuves}</b><span><b>Nouvelles offres</b><span class="doux">Depuis ta dernière visite</span></span></button>` : "";
  const liste = reseau + demain + echeances + offres;
  // Marché : trois repères sur téléphone, six sur ordinateur
  const T = ACCUEIL_MARCHE.map(valeurM).filter(Boolean), m = D.market || {};
  const marche = T.length ? `<div>${T.map((x, i) => { const y = varP(x, "1J"); return `<button class="m-ligne${i > 2 ? " sans-tel" : ""}" data-act="mFiche" data-s="${esc(x.symbole)}"><span>${esc(x.court || x.nom)}</span><b>${fCours(x)}</b><span class="m-var ${y == null ? "" : y >= 0 ? "haut" : "bas"}">${txtVar(x, y)}</span></button>`; }).join("")}</div><p class="doux petit" style="margin:10px 0 0">${m.derniere_maj ? "Mis à jour " + esc(fHeure(m.derniere_maj)) : "Pas encore de cours"}${ageMarche() > 180 && GH.jetonRobot ? ` · <button class="lien-btn" data-act="mActualiser">actualiser</button>` : ""}</p>` : `<p class="doux">Pas de données de marché.</p>`;
  // Dernier brief, en grand
  const B = [...tab(D["morning-brief"]?.briefs)].sort((a, b) => String(b.date).localeCompare(String(a.date))), b0 = B[0], tb = b0 && titreBrief(b0);
  const prives = Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]), err = prives.some(n => M[n].erreur);
  const etat = S.demo ? "Données d'exemple" : err && !bandeau("projects") ? 'Non synchronisé · <button class="lien-btn" data-act="resync">réessayer</button>' : "";
  const jourTxt = aujD.toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" });
  const hero = `<header class="hero"><div class="hero-haut"><span class="maj1">${esc(jourTxt)}</span><span>${etat}</span></div>
    ${b0 ? `<div class="hero-sur">${b0.date === auj ? "Brief du jour" : `Brief du ${esc(fDate(b0.date))}`}</div><h1${tb.titre.length > 40 && !tb.titre.startsWith("<") ? ' class="long"' : ""}>${tb.titre}</h1>${tb.texte ? `<p class="hero-texte">${tb.texte}</p>` : ""}
      <div class="hero-actions">${b0.fichier_pdf && GH.pret ? `<button class="btn" data-act="docOuvrir" data-p="${esc(cheminPdf(b0))}">Lire le brief</button><button class="lien-btn" data-act="aller" data-v="bibliotheque">Tous les briefs</button>` : `<button class="btn" data-act="aller" data-v="bibliotheque">Tous les briefs</button>`}</div>`
      : `<h1>${salutation()}${prenom() ? ` <span translate="no">${esc(prenom())}</span>` : ""}</h1><p class="hero-texte">Pas encore de brief.</p><div class="hero-actions"><button class="btn" data-act="bPdfJour">Ajouter le PDF du jour</button></div>`}</header>`;
  // Le reste, sur ordinateur : toutes les vues et les projets
  const acces = `<div class="acc-acces">${vuesVisibles().filter(id => id !== "accueil").map(id => `<button data-act="aller" data-v="${id}">${svgVue(id)}<span>${esc(VUES.find(x => x.id === id).nom)}</span></button>`).join("")}</div>`;
  v.innerHTML = `${hero}${S.demo ? "" : bandeau("projects")}
    <div class="acc-deux">
      <section aria-labelledby="acc-jour"><div class="acc-tete"><h2 id="acc-jour">Ta journée</h2><button class="acc-ouvrir" data-act="aller" data-v="calendrier">Agenda <span aria-hidden="true">›</span></button></div>
        ${agenda || `<p class="doux j-vide">Plus rien de prévu aujourd'hui.</p>`}${liste ? `<div class="j-liste">${liste}</div>` : ""}
        <div class="acc-actions">${j ? `<span class="doux petit">Networking : ${faites}/${A.length}</span>${boutonClaudeJour(true)}<button class="btn mini" data-act="aller" data-v="reseau">Messages</button>` : ""}<button class="btn mini sans-tel" data-act="ajouter">Ajouter</button></div></section>
      <section aria-labelledby="acc-marche"><div class="acc-tete"><h2 id="acc-marche">Marché</h2><button class="acc-ouvrir" data-act="aller" data-v="marche">Ouvrir <span aria-hidden="true">›</span></button></div>${marche}</section>
    </div>
    <div class="acc-grille sans-tel">
      ${typeof carteOffres === "function" ? carteOffres() : ""}
      ${typeof cartePatrimoine === "function" ? cartePatrimoine() : ""}
      ${carteA("acces", "Accès rapides", acces, { classe: "acc-large" })}
      ${carteA("projets", "Tes projets", `${reseau2D()}<p class="doux petit" style="text-align:center">Touche un projet pour sa fiche, le centre pour l'agent. Un point de couleur : mis à jour ces trois derniers jours.</p><div class="acc-actions" style="justify-content:center"><button class="btn" data-act="aller" data-v="univers">Voir le réseau en 3D</button><button class="btn" data-act="editerFiche">Ajouter une fiche</button></div>`, { classe: "acc-large" })}
    </div>`;
  couleurBarre();
};
const libRelance = iso => joursDepuis(iso) > 0 ? "Retard" : libQuand(iso);
/* Bouton « + » : ajouter sans quitter la vue. Une note se range dans un cours : on choisit lequel s'il y en a plusieurs. */
function feuilleChoix(titre, L) {
  const dlg = $("#dlg");
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>${titre}</h2><div class="plus-liste">${L.map(x => `<button data-act="${x.act}" ${x.attrs || ""}>${svgVue(x.icone)}<span><b>${esc(x.nom)}</b><span class="doux">${esc(x.aide || "")}</span></span></button>`).join("")}</div><button class="btn" style="width:100%;margin-top:12px" id="pv-fermer">Annuler</button>`;
  $("#pv-fermer").onclick = () => dlg.close(); $$(".plus-liste button", dlg).forEach(b => b.addEventListener("click", () => dlg.close()));
  dlg.showModal();
}
ACT.ajouter = () => feuilleChoix("Ajouter", [
  { act: "calEditer", attrs: `data-d="${isoJour(new Date())}"`, icone: "calendrier", nom: "Événement", aide: "Cours, rendez-vous, échéance" },
  { act: "nEditer", icone: "reseau", nom: "Contact", aide: "Une rencontre à relancer" },
  ...(coursTous().length ? [{ act: "ajouterNote", icone: "documents", nom: "Note", aide: "Rangée dans un de tes cours" }] : [])
]);
ACT.ajouterNote = () => { const L = coursTous(); if (L.length === 1) return ACT.cNote({ c: L[0].id }); setTimeout(() => feuilleChoix("Dans quel cours ?", L.map(c => ({ act: "cNote", attrs: `data-c="${esc(c.id)}"`, icone: "cours", nom: c.nom })))); };
Object.assign(ACT, {
  accJour: d => { CAL.jour = d.d; CAL.mois = d.d.slice(0, 7); if (petitEcran()) { CAL.vue = "jour"; } location.hash = "#/calendrier"; if (S.vue === "calendrier") RENDU.calendrier(); },
  cChoisirVue: d => { filtreC.id = d.id; filtreC.ouvert = true; location.hash = "#/cours"; if (S.vue === "cours") RENDU.cours(); }
});
/* Clavier : Entrée ou espace sur un nœud du réseau 2D */
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".r2-n")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });

/* ---------- Navigation du téléphone : une barre d'onglets en bas, et « Plus » pour le reste ---------- */
const DESC_VUES = { accueil: "Ta journée en un coup d'œil", univers: "Tes projets en réseau", agent: "Questions sur tes projets", marche: "Cours, cartes et pages", bibliotheque: "Morning briefs et recherche", sites: "Tes sites et leurs liens", get cours() { return ecole() ? `Cours ${ecole()} et documents` : "Cours et documents"; }, documents: "Tous tes fichiers", calendrier: "Agenda et rappels", reseau: "Contacts et networking", bot: "Offres d'emploi du bot de veille", patrimoine: "Comptes et portefeuille", reglages: "Jetons, apparence, vues" };
function ongletsTel() { const vis = vuesVisibles(); return tab(R.onglets).filter(id => vis.includes(id)).slice(0, 3); }
function rendreOnglets() {
  const z = $("#onglets"); if (!z) return;
  const O = ongletsTel(), dansPlus = !O.includes(S.vue);
  const onglet = id => `<a href="#/${id}" ${S.vue === id ? 'aria-current="page"' : ""}>${svgVue(id)}<span>${esc(VUES.find(v => v.id === id).nom)}</span></a>`;
  z.innerHTML = O.slice(0, 2).map(onglet).join("") + `<button class="onglet-ajouter" data-act="ajouter" aria-label="Ajouter" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>` + O.slice(2).map(onglet).join("")
    + `<button data-act="plusVues" ${dansPlus ? 'aria-current="page"' : ""} aria-haspopup="dialog">${svgVue("plus")}<span>${dansPlus ? esc(VUES.find(v => v.id === S.vue)?.nom || "Plus") : "Plus"}</span></button>`;
}
ACT.plusVues = () => {
  const dlg = $("#dlg"), O = ongletsTel(), L = vuesVisibles().filter(id => !O.includes(id));
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>Toutes les vues</h2><div class="plus-liste">${L.map(id => `<button data-act="aller" data-v="${id}" data-ferme="1" ${S.vue === id ? 'aria-current="page"' : ""}>${svgVue(id)}<span><b>${esc(VUES.find(v => v.id === id).nom)}</b><span class="doux">${esc(DESC_VUES[id] || "")}</span></span></button>`).join("")}</div><button class="btn" style="width:100%;margin-top:12px" data-act="actualiserTout" data-ferme="1">Actualiser</button><button class="btn" style="width:100%;margin-top:8px" id="pv-fermer">Fermer</button>`;
  $("#pv-fermer").onclick = () => dlg.close(); $$("[data-ferme]", dlg).forEach(b => b.addEventListener("click", () => dlg.close()));
  dlg.showModal();
};
/* Feuilles du bas sur téléphone : on ferme en touchant le fond */
$("#dlg").addEventListener("click", e => { if (e.target === e.currentTarget && petitEcran()) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientY < r.top) e.currentTarget.close(); } });

/* ============================================================
   9. Agent global, version 1 : mots-clés et score, sans IA
   ============================================================ */
const MOTS_VIDES = new Set("le la les un une des de du d l au aux et ou a à en est sont suis mon ma mes ton ta tes ce cet cette ces que qui quoi quel quelle quels quelles sur pour par dans avec sans je tu il on nous vous ils me te se ne pas plus où ou en y ai as avons dois doit faire fait c j m n s t qu comment pourquoi quand est-ce".split(" "));
const jetons = s => norm(s).split(/[^a-z0-9^=.]+/).filter(m => m.length > 1 && !MOTS_VIDES.has(m));
const POIDS = [["nom", 6], ["tags", 5], ["objectif", 3], ["resume", 2], ["prochaines_actions", 2], ["points_ouverts", 2], ["decisions", 2], ["fichiers_cles", 1], ["type", 1]];
function scorer(q) {
  const mots = jetons(q);
  return projets().map(p => {
    let s = 0; const trouves = new Set();
    POIDS.forEach(([k, w]) => { const txt = norm(Array.isArray(p[k]) ? p[k].join(" ") : p[k]); mots.forEach(m => { if (txt.includes(m)) { s += w; trouves.add(m); } }); });
    return { p, s, trouves: [...trouves] };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
}
function repondre(q) {
  const n = norm(q), mots = jetons(q), btnP = p => `<button class="btn mini" data-act="fiche" data-id="${esc(p.id)}">Fiche ${esc(p.nom)}</button>${p.liens?.projet_claude ? `<a class="btn mini plein" href="${esc(p.liens.projet_claude)}" target="_blank" rel="noopener"${attrApp(p.liens.projet_claude)}>Ouvrir le projet Claude</a>` : ""}${p.vue ? `<button class="btn mini plein" data-act="aller" data-v="${esc(p.vue)}">Ouvrir la vue</button>` : ""}`;
  // Intention : relances
  if (/relanc|recontacter|qui contacter/.test(n)) {
    const l = relances();
    return l.length ? `<b>Relances à faire (${l.length})</b><ul class="liste">${l.map(c => `<li>${esc(c.nom)}, ${esc(c.entreprise)} : ${esc(fDate(c.prochaine_relance))}${joursDepuis(c.prochaine_relance) > 0 ? " (en retard)" : ""}</li>`).join("")}</ul><div class="rang"><button class="btn mini plein" data-act="aller" data-v="reseau">Ouvrir le carnet réseau</button></div>` : "Aucune relance prévue dans les sept prochains jours.";
  }
  // Intention : vue d'ensemble des prochaines actions
  if (/(prochaines? actions?|a faire|quoi faire|priorit|todo)/.test(n) && scorer(q).length < 2) {
    const l = projets().filter(p => tab(p.prochaines_actions).length);
    return l.length ? `<b>Prochaines actions, tous projets</b>${l.map(p => `<p style="margin:10px 0 2px"><b>${esc(p.nom)}</b></p><ul class="liste">${p.prochaines_actions.map(a => `<li>${esc(a)}</li>`).join("")}</ul>`).join("")}` : "Aucune action n'est notée dans les fiches.";
  }
  const res = scorer(q);
  // Recherche annexe : briefs, cours, contacts
  const dans = (txt) => mots.length && mots.every(m => norm(txt).includes(m));
  const briefs = [...tab(D["morning-brief"]?.briefs)].sort((a, b) => String(b.date).localeCompare(String(a.date))).filter(b => dans([texteBrief(b), b.titre, b.resume, tab(b.tags).join(" "), tab(b.tickers).join(" "), tab(b.themes).join(" "), b.texte_indexe].join(" ")));
  const cours = tab(D.courses?.cours).filter(c => dans([c.nom, c.resume, tab(c.notes).map(x => x.titre + " " + x.contenu).join(" ")].join(" ")));
  const annexes = `${briefs.length ? `<p style="margin-top:10px">Dans la bibliothèque : ${briefs.slice(0, 3).map(b => `« ${esc(b.titre)} » (${esc(fDate(b.date))})`).join(", ")}.</p><div class="rang"><button class="btn mini" data-act="aller" data-v="bibliotheque">Ouvrir la bibliothèque</button></div>` : ""}${cours.length ? `<p style="margin-top:10px">Dans la base de cours : ${cours.map(c => esc(c.nom)).join(", ")}.</p><div class="rang"><button class="btn mini" data-act="aller" data-v="cours">Ouvrir les cours</button></div>` : ""}`;
  if (!res.length) return annexes ? `Aucune fiche de projet ne correspond, mais j'ai trouvé ceci.${annexes}` : `Je n'ai rien trouvé dans les fiches pour « ${esc(q)} ». Essaie avec le nom d'un projet ou un mot-clé de ses tags. Cette version cherche par mots-clés, sans IA.`;
  const [m, ...autres] = res, p = m.p;
  return `<span class="sur">Projet concerné</span><h3 style="margin:4px 0 6px">${esc(p.nom)}</h3>
    <p class="doux petit">Mots reconnus : ${m.trouves.map(esc).join(", ")} · mis à jour le ${esc(fDate(p.derniere_maj))}</p>
    ${p.resume ? `<p>${esc(p.resume)}</p>` : ""}${bloc("Prochaines actions", p.prochaines_actions)}${bloc("Points ouverts", p.points_ouverts)}
    <div class="rang">${btnP(p)}</div>
    ${autres.length ? `<p class="doux petit" style="margin-top:12px">Autres pistes :</p><div class="rang">${autres.slice(0, 3).map(x => `<button class="puce" data-act="fiche" data-id="${esc(x.p.id)}">${esc(x.p.nom)}</button>`).join("")}</div>` : ""}${annexes}`;
}
const fil = [];
RENDU.agent = () => {
  const v = $("#v-agent");
  if (!fil.length) fil.push({ a: 1, h: `Bonjour${prenom() ? " " + prenom() : ""}. Pose une question ou cite un projet : je cherche dans tes fiches de contexte, je te dis quel projet est concerné et je t'ouvre le projet Claude correspondant.` });
  v.innerHTML = `<header><div class="sur">Agent global · version 1, par mots-clés</div><h1>Où en est-on ?</h1><p>Recherche et score sur les fiches de contexte, sans IA. La version avec l'API Claude arrive en phase 3.</p></header>${bandeau("projects")}
    <div class="chat" id="fil">${fil.map(m => `<div class="msg ${m.a ? "agent" : "moi"}">${m.a ? m.h : esc(m.h)}</div>`).join("")}</div>
    <div class="rang" style="max-width:780px;margin-top:14px">${["Quelles sont mes prochaines actions ?", "Qui dois-je relancer ?", "Où en est mon networking ?", "examen econometrics"].map(s => `<button class="puce" data-act="demander" data-q="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    <form class="saisie-chat" id="f-agent"><input class="saisie" id="q-agent" placeholder="Ta question ou un mot-clé" aria-label="Question pour l'agent" autocomplete="off"><button class="btn plein" type="submit">Envoyer</button></form>`;
  $("#f-agent").onsubmit = e => { e.preventDefault(); demander($("#q-agent").value); };
  $("#fil").lastElementChild?.scrollIntoView({ block: "nearest" });
};
async function demander(q) { q = q.trim(); if (!q) return; if (GH.pret && !TXT.donnees) await chargerTextes(); fil.push({ h: q }, { a: 1, h: repondre(q) }); RENDU.agent(); $("#q-agent").focus(); }
ACT.demander = d => demander(d.q);

/* ============================================================
   10. Marché. Les cours viennent de data/market.json et de
       data/heatmap.json, écrits par le robot (GitHub Actions).
       Jamais de temps réel : des cours différés, rafraîchis à
       chaque passage du robot. « Actualiser » (et l'ouverture
       de l'application quand les cours ont plus d'une heure)
       relance le robot, si un jeton le permet (Réglages).
       Quatre onglets : vue d'ensemble (une page de panneaux
       fixe), mes pages (pages de panneaux composées à la main,
       enregistrées dans le dépôt privé), cartes, tableau.
   ============================================================ */
const PERIODES_M = { "1J": "1 jour", "1S": "1 semaine", "1M": "1 mois", "3M": "3 mois", "YTD": "Depuis janv.", "1A": "1 an" };
const PER_GRAPHE = { "1M": "1 mois", "3M": "3 mois", "6M": "6 mois", "YTD": "Depuis janv.", "1A": "1 an" };
const per = () => PERIODES_M[R.marche.per] ? R.marche.per : "1J";
/* Accepte l'ancien format (historique de 70 séances) et le nouveau (historique compact d'un an) */
function normaliserMarche(m) {
  tab(m?.tickers).forEach(t => {
    if (t.h?.d0 && Array.isArray(t.h.j)) { const d0 = deIso(t.h.d0); t.serie = t.h.j.map((j, i) => { const d = new Date(d0); d.setDate(d0.getDate() + j); return { d: isoJour(d), c: t.h.c[i] }; }); }
    else t.serie = tab(t.historique);
    t.historique = t.serie.slice(-70);
  });
  return m;
}
const valeursM = () => tab(D.market?.tickers);
function valeurM(s) {
  const m = D.market; if (!m) return null;
  if (!m._par) Object.defineProperty(m, "_par", { value: new Map(tab(m.tickers).map(t => [t.symbole, t])), enumerable: false });
  return m._par.get(s) || null;
}
const estTaux = t => t?.devise === "%";
function pointAu(S, iso) { for (let i = S.length - 1; i >= 0; i--) if (S[i].d <= iso) return i; return -1; }
/* Date de référence d'une période (ISO) : la variation se mesure depuis la dernière clôture à cette date */
function dateRef(S, p) {
  if (S.length < 2) return null;
  const d = deIso(S[S.length - 1].d);
  if (p === "1J") return S[S.length - 2].d;
  if (p === "YTD") return `${d.getFullYear() - 1}-12-31`;
  if (p === "1S") d.setDate(d.getDate() - 7); else if (p === "1A") d.setFullYear(d.getFullYear() - 1); else d.setMonth(d.getMonth() - ({ "1M": 1, "3M": 3, "6M": 6 }[p] || 1));
  return isoJour(d);
}
function indexRef(S, p) {
  const iso = dateRef(S, p); if (!iso) return -1;
  const i = pointAu(S, iso); if (i >= 0) return i;
  return (deIso(S[0].d) - deIso(iso)) / 864e5 <= 7 ? 0 : -1; // historique un peu court : on tolère une semaine
}
/* Variation sur la période : en % pour un cours, en points de base pour un taux */
function varP(t, p = per()) {
  if (!t || t.cours == null) return null;
  const S = tab(t.serie); let r;
  if (p === "1J") r = t.cloture_precedente ?? S[S.length - 2]?.c;
  else { const i = indexRef(S, p); r = i >= 0 ? S[i].c : null; }
  if (r == null || (!estTaux(t) && !r)) return null;
  return estTaux(t) ? (t.cours - r) * 100 : (t.cours / r - 1) * 100;
}
/* Points de la période (pour les courbes) ; « 1J » montre la dernière semaine */
function fenetre(t, p) {
  const S = tab(t?.serie); if (p === "1J") return S.slice(-6);
  const i = indexRef(S, p); return i >= 0 ? S.slice(i) : S;
}
const fCours = t => t?.cours == null ? "n.d." : estTaux(t) ? Number(t.cours).toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %" : fNb(t.cours);
const fVarT = (t, v) => estTaux(t) ? fPb(v) : fPct(v);
const txtVar = (t, v) => v == null || isNaN(v) ? "n.d." : `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(estTaux(t) ? 1 : 2).replace(".", DEC())} ${estTaux(t) ? "pb" : "%"}`;
function mini(h, hausse, W = 96, H = 28) {
  if (h.length < 2) return '<span class="doux petit">n.d.</span>';
  const v = h.map(x => x.c), mn = Math.min(...v), mx = Math.max(...v), e = mx - mn || 1, c = `var(--${hausse ? "hausse" : "baisse"})`;
  const pts = v.map((y, i) => `${(i / (v.length - 1) * (W - 5) + 2).toFixed(1)},${(H - 3 - (y - mn) / e * (H - 6)).toFixed(1)}`);
  const [dx, dy] = pts[pts.length - 1].split(",");
  return `<svg class="mini" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${dx}" cy="${dy}" r="2.2" fill="${c}"/></svg>`;
}
const courbe = (h, hausse) => mini(h, hausse, 120, 30); // ancienne petite courbe (tableau)

/* ---------- Graphique détaillé, avec curseur au survol ou au doigt ---------- */
const GRAPHES = new Map(), COULEURS_G = ["var(--encre)", "var(--or)", "#2B5FA8", "#C2452F", "#2E8B57", "#8A4F9E", "#2E7D9A"];
function graphe(series, { hauteur = 230, base100 = series.length > 1, unite = "" } = {}) {
  let S = series.filter(s => tab(s.pts).length > 1).map((s, i) => ({ ...s, coul: s.coul || COULEURS_G[i % COULEURS_G.length] }));
  if (!S.length) return `<div class="vide" style="padding:18px"><b>Pas assez de données</b>L'historique de cette valeur est trop court.</div>`;
  if (base100) S = S.map(s => ({ ...s, pts: s.pts.map(p => ({ d: p.d, c: p.c / s.pts[0].c * 100 })) }));
  const dates = [...new Set(S.flatMap(s => s.pts.map(p => p.d)))].sort(), n = dates.length, ix = new Map(dates.map((d, i) => [d, i]));
  const W = 640, H = hauteur, g = 8, dr = 56, ht = 10, b = 24, vals = S.flatMap(s => s.pts.map(p => p.c));
  let mn = Math.min(...vals), mx = Math.max(...vals); const marge = (mx - mn || Math.abs(mx) * .02 || 1) * .08; mn -= marge; mx += marge;
  const X = i => g + (n > 1 ? i / (n - 1) : .5) * (W - g - dr), Y = v => ht + (1 - (v - mn) / (mx - mn)) * (H - ht - b);
  const pas = (mx - mn) / 4, fmt = v => base100 ? v.toFixed(0) : unite === "%" ? v.toFixed(2).replace(".", DEC()) : fNb(v);
  let svg = "";
  for (let k = 0; k <= 4; k++) { const v = mn + pas * k, y = Y(v); svg += `<line x1="${g}" x2="${W - dr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" class="g-grille"/><text x="${W - dr + 6}" y="${(y + 4).toFixed(1)}" class="g-txt">${esc(fmt(v))}</text>`; }
  if (base100 && mn < 100 && mx > 100) svg += `<line x1="${g}" x2="${W - dr}" y1="${Y(100).toFixed(1)}" y2="${Y(100).toFixed(1)}" class="g-base"/>`;
  const long = (deIso(dates[n - 1]) - deIso(dates[0])) / 864e5 > 200;
  [0, .33, .66, 1].forEach(f => { const i = Math.round(f * (n - 1)), d = deIso(dates[i]); svg += `<text x="${X(i).toFixed(1)}" y="${H - 6}" class="g-txt" text-anchor="${f === 0 ? "start" : f === 1 ? "end" : "middle"}">${esc(d.toLocaleDateString(LOC(), long ? { month: "short", year: "2-digit" } : { day: "numeric", month: "short" }))}</text>`; });
  S.forEach(s => { s.par = new Map(s.pts.map(p => [p.d, p.c])); svg += `<polyline points="${s.pts.map(p => `${X(ix.get(p.d)).toFixed(1)},${Y(p.c).toFixed(1)}`).join(" ")}" fill="none" stroke="${s.coul}" stroke-width="${S.length > 1 ? 1.7 : 2}" stroke-linejoin="round"/>`; const z = s.pts[s.pts.length - 1]; svg += `<circle cx="${X(ix.get(z.d)).toFixed(1)}" cy="${Y(z.c).toFixed(1)}" r="3" fill="${s.coul}"/>`; });
  if (S.length === 1 && !base100) { const s = S[0], a = s.pts[0].c; svg = `<polygon points="${X(0)},${H - b} ${s.pts.map(p => `${X(ix.get(p.d)).toFixed(1)},${Y(p.c).toFixed(1)}`).join(" ")} ${X(n - 1)},${H - b}" fill="${s.pts[s.pts.length - 1].c >= a ? "var(--hausse)" : "var(--baisse)"}" opacity=".08"/>` + svg; }
  const id = "g" + Math.random().toString(36).slice(2, 9);
  GRAPHES.set(id, { dates, S, X, Y, W, n, fmt: v => base100 ? `${(v - 100 >= 0 ? "+" : "−")}${Math.abs(v - 100).toFixed(2).replace(".", DEC())} %` : unite === "%" ? v.toFixed(2).replace(".", DEC()) + " %" : fNb(v) });
  if (GRAPHES.size > 80) GRAPHES.delete(GRAPHES.keys().next().value);
  return `<div class="graphe" data-g="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graphique">${svg}<line class="g-curseur" y1="${ht}" y2="${H - b}" style="display:none"/></svg><div class="g-info" hidden></div>${S.length > 1 ? `<div class="g-leg">${S.map(s => `<span><i style="background:${s.coul}"></i>${esc(s.nom)}</span>`).join("")}</div>` : ""}</div>`;
}
function activerGraphes(racine) {
  $$(".graphe[data-g]", racine).forEach(el => {
    const G = GRAPHES.get(el.dataset.g); if (!G || el.dataset.ok) return; el.dataset.ok = "1";
    const svg = $("svg", el), info = $(".g-info", el), ligne = $(".g-curseur", svg);
    const bouge = e => {
      const r = svg.getBoundingClientRect(), xv = (e.clientX - r.left) / r.width * G.W; let i = 0, mieux = Infinity;
      for (let k = 0; k < G.n; k++) { const dx = Math.abs(G.X(k) - xv); if (dx < mieux) { mieux = dx; i = k; } }
      const d = G.dates[i], x = G.X(i); ligne.setAttribute("x1", x); ligne.setAttribute("x2", x); ligne.style.display = "";
      info.hidden = false; info.innerHTML = `<b>${esc(fDate(d))}</b>${G.S.map(s => s.par.has(d) ? `<span><i style="background:${s.coul}"></i>${G.S.length > 1 ? esc(s.nom) + " " : ""}<b class="mono">${esc(G.fmt(s.par.get(d)))}</b></span>` : "").join("")}`;
      const gauche = x / G.W > .55; info.style.left = gauche ? "" : `calc(${(x / G.W * 100).toFixed(1)}% + 12px)`; info.style.right = gauche ? `calc(${(100 - x / G.W * 100).toFixed(1)}% + 12px)` : "";
    };
    svg.addEventListener("pointermove", bouge); svg.addEventListener("pointerdown", bouge);
    svg.addEventListener("pointerleave", () => { ligne.style.display = "none"; info.hidden = true; });
  });
}
/* Courbe des taux : maturités en abscisse (échelle racine carrée, pour lire le court terme), aujourd'hui et il y a un mois */
function grapheCourbe(c) {
  if (!c?.points?.length) return `<div class="vide" style="padding:16px"><b>Courbe indisponible</b>Elle apparaîtra au prochain passage du robot.</div>`;
  const W = 400, H = 210, g = 10, dr = 44, ht = 12, b = 24, A = c.points.map(p => p.a), V = [...c.points, ...tab(c.points_mois)].map(p => p.v);
  const amax = Math.max(...A), amin = Math.min(...A), mn = Math.min(...V) - .1, mx = Math.max(...V) + .1;
  const X = a => g + (Math.sqrt(a) - Math.sqrt(amin)) / (Math.sqrt(amax) - Math.sqrt(amin)) * (W - g - dr), Y = v => ht + (1 - (v - mn) / (mx - mn)) * (H - ht - b);
  let s = "";
  for (let k = 0; k <= 4; k++) { const v = mn + (mx - mn) * k / 4; s += `<line x1="${g}" x2="${W - dr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="g-grille"/><text x="${W - dr + 5}" y="${(Y(v) + 4).toFixed(1)}" class="g-txt">${v.toFixed(2).replace(".", DEC())} %</text>`; }
  c.points.filter(p => ["3M", "1A", "2A", "5A", "10A", "30A"].includes(p.m)).forEach(p => { s += `<text x="${X(p.a).toFixed(1)}" y="${H - 6}" class="g-txt" text-anchor="middle">${esc(p.m.replace("A", " a").replace("M", " m"))}</text>`; });
  const ligne = (P, cl) => P.length ? `<polyline points="${P.map(p => `${X(p.a).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ")}" class="${cl}" fill="none"/>` + P.map(p => `<circle cx="${X(p.a).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="${cl === "g-auj" ? 3 : 2.2}" class="${cl}"><title>${esc(p.m)} : ${p.v.toFixed(2).replace(".", DEC())} %</title></circle>`).join("") : "";
  s += ligne(tab(c.points_mois), "g-mois") + ligne(c.points, "g-auj");
  return `<svg viewBox="0 0 ${W} ${H}" class="g-courbe" role="img" aria-label="${esc(c.nom)}">${s}</svg><div class="g-leg"><span><i style="background:var(--encre)"></i>${esc(fDate(c.date))}</span>${c.date_mois ? `<span><i class="tiret"></i>${esc(fDate(c.date_mois))}</span>` : ""}</div>`;
}
function pente(c, a = "2A", b = "10A") { const v = (P, m) => tab(P).find(p => p.m === m)?.v; const x = v(c?.points, b) - v(c?.points, a), y = v(c?.points_mois, b) - v(c?.points_mois, a); return { auj: isNaN(x) ? null : x * 100, mois: isNaN(y) ? null : y * 100 }; }

/* ---------- Favoris et pages, enregistrés dans le dépôt privé (sur cet appareil en démonstration) ---------- */
const MP = () => D["marche-perso"] ??= { version: 1, favoris: [], pages: [] };
const favoris = () => tab(MP().favoris);
const estFavori = s => favoris().includes(s);
function sauverMP() { if (GH.pret) sauver("marche-perso"); else LS.ecrire("hub.marche-perso", MP()); }
const etoile = t => `<button class="etoile" data-act="mFavori" data-s="${esc(t.symbole)}" aria-pressed="${estFavori(t.symbole)}" title="${estFavori(t.symbole) ? "Retirer des favoris" : "Ajouter aux favoris"}" aria-label="${estFavori(t.symbole) ? "Retirer des favoris" : "Ajouter aux favoris"} : ${esc(t.nom || t.symbole)}">${estFavori(t.symbole) ? "★" : "☆"}</button>`;

/* ---------- Panneaux ---------- */
const TYPES_P = {
  bandeau: { nom: "Bandeau de cours", aide: "Les chiffres clés en tuiles, avec leur courbe", choix: true },
  liste: { nom: "Liste de valeurs", aide: "Cours, variation et tendance, valeur par valeur", choix: true },
  perf: { nom: "Tableau des performances", aide: "Variations sur 1 jour, 1 semaine, 1 mois, 3 mois, depuis janvier et 1 an", choix: true },
  graphique: { nom: "Graphique", aide: "Une valeur, ou plusieurs comparées en base 100 (6 au plus)", choix: true },
  barres: { nom: "Classement en barres", aide: "De la plus forte hausse à la plus forte baisse", choix: true },
  palmares: { nom: "Plus fortes hausses et baisses", aide: "Parmi toutes les valeurs suivies (hors taux)" },
  courbe: { nom: "Courbes des taux", aide: "États-Unis et zone euro, aujourd'hui et il y a un mois" },
  carte: { nom: "Carte de marché", aide: "Les valeurs d'un indice en cases colorées" },
  souverains: { nom: "Emprunts d'État", aide: "Taux à 2, 5, 10 et 30 ans par pays, avec leur variation" },
  courbes: { nom: "Courbes des taux par pays", aide: "Une courbe par pays, superposables ; un seul pays : aujourd'hui et il y a un mois" },
  ecarts: { nom: "Écarts et pentes", aide: "Écarts à 10 ans contre l'Allemagne, pentes 2-10 ans et 10-30 ans" },
  eq_resume: { nom: "Résumé d'un univers d'actions", aide: "Indice, valeurs en hausse, moyenne et médiane, meilleure et moins bonne valeur" },
  eq_secteurs: { nom: "Secteurs d'un univers d'actions", aide: "Variation moyenne de chaque secteur, avec sa meilleure et sa moins bonne valeur" }
};
const APERCU = [
  { type: "bandeau", titre: "", taille: 3, symboles: ["^FCHI", "^STOXX50E", "^GSPC", "^NDX", "^N225", "EURUSD=X", "^TNX", "EUR-AAA-10A", "BZ=F", "GC=F", "BTC-USD", "^VIX"] },
  { type: "liste", titre: "Mes favoris", taille: 3, favoris: true },
  { type: "perf", titre: "Actions dans le monde", taille: 2, groupe: "Indices actions" },
  { type: "palmares", titre: "Plus fortes variations", taille: 1 },
  { type: "barres", titre: "Secteurs américains", taille: 1, groupe: "Secteurs", sg: "États-Unis" },
  { type: "barres", titre: "Secteurs européens", taille: 1, groupe: "Secteurs", sg: "Europe" },
  { type: "barres", titre: "Styles et facteurs (États-Unis)", taille: 1, groupe: "Styles et facteurs" },
  { type: "courbe", titre: "Courbes des taux", taille: 2 },
  { type: "perf", titre: "Taux", taille: 1, groupe: "Taux et obligations", sg: ["Taux souverains US", "Taux zone euro"] },
  { type: "graphique", titre: "Grands indices sur un an, base 100", taille: 2, symboles: ["^GSPC", "^STOXX50E", "^FCHI", "^N225"], periode: "1A" },
  { type: "perf", titre: "Devises", taille: 1, groupe: "Devises" },
  { type: "perf", titre: "Matières premières", taille: 2, groupe: "Matières premières" },
  { type: "perf", titre: "Volatilité et crypto", taille: 1, groupe: "Volatilité et crypto" },
  { type: "perf", titre: "Obligations et crédit (ETF)", taille: 3, groupe: "Taux et obligations", sg: ["Obligations d'État", "Crédit", "Agrégats"] }
];

/* ---------- Fixed income : taux souverains par pays (CNBC), courbes, écarts et pentes ---------- */
const G7_10A = ["US10Y", "DE10Y-DE", "FR10Y-FR", "IT10Y-IT", "GB10Y-GB", "JP10Y-JP", "CA10Y-CA"];
const FIXED = [
  { type: "souverains", titre: "Emprunts d'État", taille: 3 },
  { type: "courbes", titre: "Courbes des taux par pays", taille: 2 },
  { type: "perf", titre: "Taux directeurs", taille: 1, groupe: "Taux et obligations", sg: ["Taux directeurs"] },
  { type: "ecarts", titre: "Écarts et pentes", taille: 3 },
  { type: "graphique", titre: "Taux à 10 ans du G7", taille: 2, symboles: G7_10A, periode: "1A", max: 7 },
  { type: "perf", titre: "Spreads de crédit", taille: 1, groupe: "Taux et obligations", sg: ["Spreads de crédit"] },
  { type: "perf", titre: "Inflation et taux réels (États-Unis)", taille: 1, groupe: "Taux et obligations", sg: ["Inflation et taux réels"] },
  { type: "perf", titre: "Zone euro : €STR et courbe AAA (BCE)", taille: 2, groupe: "Taux et obligations", sg: ["Taux zone euro"] },
  { type: "perf", titre: "Obligations et crédit (ETF)", taille: 3, groupe: "Taux et obligations", sg: ["Obligations d'État", "Crédit", "Agrégats"] }
];
const PAGE_FI = { id: "taux", fixe: true, panneaux: FIXED }; // onglet fixe : pas d'outils d'édition (« Personnaliser » en fait une page)
const FI = () => D.market?.fixed_income || null;
const paysFI = () => tab(FI()?.pays);
const nomPays = c => paysFI().find(p => p.code === c)?.nom || c;
/* Taux du tableau rangés par pays puis par maturité : Map(code → Map(maturité → valeur)) */
function tauxParPays() {
  const M = new Map();
  valeursM().forEach(t => { if (t.pays && t.maturite) { if (!M.has(t.pays)) M.set(t.pays, new Map()); M.get(t.pays).set(t.maturite, t); } });
  return M;
}
const pbE = v => { if (v == null || isNaN(v)) return "n.d."; const r = Math.round(v); return `${r >= 0 ? "+" : "−"}${Math.abs(r)} pb`; }; // −0 s'affiche +0
const txtPb = v => { if (v == null || isNaN(v)) return "n.d."; const r = Math.round(v * 10) / 10; return `${r >= 0 ? "+" : "−"}${Math.abs(r).toFixed(1).replace(".", DEC())} pb`; };
const libMat = m => m.endsWith("M") ? `${parseInt(m)} mois` : parseInt(m) === 1 ? "1 an" : `${parseInt(m)} ans`;
/* Écart entre deux taux, en points de base : niveau, variation sur la période et points pour la petite courbe */
function ecartTaux(a, b, p = per()) {
  if (a?.cours == null || b?.cours == null) return null;
  const va = varP(a, p), vb = varP(b, p), B = new Map(tab(b.serie).map(x => [x.d, x.c]));
  return { niveau: (a.cours - b.cours) * 100, v: va == null || vb == null ? null : va - vb, pts: fenetre(a, p).filter(x => B.has(x.d)).map(x => ({ d: x.d, c: (x.c - B.get(x.d)) * 100 })) };
}
function panneauSouverains() {
  const F = FI(), P = per(), par = tauxParPays(), M = tab(F?.maturites).length ? F.maturites : ["2A", "5A", "10A", "30A"], L = paysFI().filter(p => par.has(p.code));
  if (!L.length) return `<p class="doux petit">Les taux souverains par pays arriveront au prochain passage du robot.</p>`;
  const de = par.get("DE")?.get("10A");
  const cellule = t => { if (!t || t.cours == null) return `<td class="mono cel fi-rien">—</td>`; const v = varP(t, P); return `<td class="mono cel fi-v" data-act="mFiche" data-s="${esc(t.symbole)}" style="${fond(t, v, P)}" title="${esc(t.nom)}${t.source ? " · " + esc(t.source) : ""}"><b>${fCours(t)}${t.erreur ? `<i title="${esc(t.erreur)}">•</i>` : ""}</b><span>${txtPb(v)}</span></td>`; };
  const ext = x => `<td class="mono cel p-ext">${x ? `<b>${pbE(x.niveau)}</b><span>${txtPb(x.v)}</span>` : "—"}</td>`;
  const groupe = (titre, X) => X.length ? `<tr class="fi-groupe"><th colspan="${M.length + 3}" scope="colgroup">${esc(titre)}</th></tr>` + X.map(p => {
    const T = par.get(p.code), t10 = T.get("10A");
    return `<tr><td class="nom"><b>${esc(p.nom)}</b></td>${M.map(m => cellule(T.get(m))).join("")}${ext(p.code !== "DE" ? ecartTaux(t10, de, P) : null)}${ext(ecartTaux(t10, T.get("2A"), P))}</tr>`;
  }).join("") : "";
  return `<div class="table-zone sans-cadre"><table class="tm perf fi-tab"><thead><tr><th style="text-align:left">Pays</th>${M.map(m => `<th>${esc(libMat(m))}</th>`).join("")}<th class="p-ext" title="Écart à 10 ans contre l'Allemagne">Écart au Bund</th><th class="p-ext">Pente 2-10 ans</th></tr></thead>
    <tbody>${groupe("G7", L.filter(p => p.zone === "G7"))}${groupe("Autres pays", L.filter(p => p.zone !== "G7"))}</tbody></table></div>
    <p class="doux petit" style="margin-top:6px">Variation sur la période choisie, en points de base (pb). Touche un taux pour voir son historique.</p>
    <p class="doux petit">Source : CNBC, cotations différées et non garanties. Si CNBC ne répond pas, la source officielle du pays prend le relais.</p>`;
}
/* Plusieurs courbes superposées : une couleur par pays (le dernier taux connu de chacun) */
function grapheCourbes(L) {
  L = L.filter(c => tab(c?.points).length > 1);
  if (L.length < 2) return grapheCourbe(L[0] || null);
  const W = 400, H = 210, g = 10, dr = 44, ht = 12, b = 24, A = L.flatMap(c => c.points.map(p => p.a)), V = L.flatMap(c => c.points.map(p => p.v));
  const amax = Math.max(...A), amin = Math.min(...A), mn = Math.min(...V) - .1, mx = Math.max(...V) + .1;
  const X = a => g + (Math.sqrt(a) - Math.sqrt(amin)) / ((Math.sqrt(amax) - Math.sqrt(amin)) || 1) * (W - g - dr), Y = v => ht + (1 - (v - mn) / (mx - mn)) * (H - ht - b);
  let s = "";
  for (let k = 0; k <= 4; k++) { const v = mn + (mx - mn) * k / 4; s += `<line x1="${g}" x2="${W - dr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="g-grille"/><text x="${W - dr + 5}" y="${(Y(v) + 4).toFixed(1)}" class="g-txt">${v.toFixed(2).replace(".", DEC())} %</text>`; }
  const marques = new Map(L.flatMap(c => c.points).filter(p => ["3M", "1A", "2A", "5A", "10A", "30A"].includes(p.m)).map(p => [p.m, p.a]));
  marques.forEach((a, m) => { s += `<text x="${X(a).toFixed(1)}" y="${H - 6}" class="g-txt" text-anchor="middle">${esc(m.replace("A", " a").replace("M", " m"))}</text>`; });
  L.forEach((c, i) => {
    const coul = COULEURS_G[i % COULEURS_G.length];
    s += `<polyline points="${c.points.map(p => `${X(p.a).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ")}" fill="none" stroke="${coul}" stroke-width="2" stroke-linejoin="round"/>`
      + c.points.map(p => `<circle cx="${X(p.a).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="2.6" fill="${coul}"><title>${esc(c.nom)} · ${esc(p.m)} : ${p.v.toFixed(2).replace(".", DEC())} %</title></circle>`).join("");
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="g-courbe" role="img" aria-label="Courbes des taux par pays">${s}</svg><div class="g-leg">${L.map((c, i) => `<span><i style="background:${COULEURS_G[i % COULEURS_G.length]}"></i>${esc(c.nom)} · ${esc(fDate(c.date))}</span>`).join("")}</div>`;
}
const COURBES_DEFAUT = ["US", "DE", "FR", "IT"];
function paysCourbes() {
  const C = FI()?.courbes || {}, dispo = paysFI().map(p => p.code).filter(c => C[c]), choix = tab(R.marche.fiPays).filter(c => dispo.includes(c)), defaut = dispo.filter(c => COURBES_DEFAUT.includes(c));
  return { C, dispo, sel: choix.length ? choix : defaut.length ? defaut : dispo.slice(0, 1) };
}
function panneauCourbes(cle) {
  const { C, dispo, sel } = paysCourbes();
  if (!dispo.length) return `<p class="doux petit">Les courbes par pays arriveront au prochain passage du robot.</p>`;
  return `<div class="rang fi-puces" role="group" aria-label="Pays affichés">${dispo.map(c => `<button class="puce" aria-pressed="${sel.includes(c)}" data-act="fiPays" data-c="${esc(c)}" data-k="${esc(cle)}">${esc(nomPays(c))}</button>`).join("")}</div>
    ${sel.length === 1 ? grapheCourbe(C[sel[0]]) : grapheCourbes(sel.map(c => C[c]))}
    <p class="doux petit" style="margin-top:4px">${sel.length === 1 ? "Trait plein : dernier taux connu ; tirets : il y a un mois. Jusqu'à 4 pays à la fois." : "Dernier taux connu de chaque pays. Choisis un seul pays pour le comparer à il y a un mois. Jusqu'à 4 pays à la fois."}</p>`;
}
ACT.fiPays = (d, b) => {
  const { dispo, sel } = paysCourbes(); let L = [...sel];
  if (L.includes(d.c)) { if (L.length > 1) L = L.filter(x => x !== d.c); } else { L.push(d.c); if (L.length > 4) L.shift(); }
  R.marche.fiPays = L.filter(x => dispo.includes(x)); sauverReglages();
  const pan = b.closest(".pan-corps"), p = panneauDeCle(d.k); if (pan && p) { pan.innerHTML = contenuPanneau(p, d.k); activerGraphes(pan); }
};
function panneauEcarts() {
  const par = tauxParPays(), P = per(), de = par.get("DE")?.get("10A"), L = paysFI().filter(p => par.has(p.code));
  if (!L.length || !de) return `<p class="doux petit">Les écarts arriveront au prochain passage du robot.</p>`;
  const ligne = (nom, x, t) => x && t ? `<button class="fi-l" data-act="mFiche" data-s="${esc(t.symbole)}" title="${esc(t.nom)}"><span>${esc(nom)}</span>${mini(x.pts, (x.v ?? 0) >= 0, 64, 22)}<b class="mono">${pbE(x.niveau)}</b><span class="mono petit ${x.v == null ? "doux" : x.v >= 0 ? "hausse" : "baisse"}">${txtPb(x.v)}</span></button>` : "";
  const contreBund = X => X.filter(p => p.code !== "DE").map(p => { const t = par.get(p.code).get("10A"); return ligne(p.nom, ecartTaux(t, de, P), t); }).join("");
  const pente = (a, b) => L.map(p => { const T = par.get(p.code); return ligne(p.nom, ecartTaux(T.get(b), T.get(a), P), T.get(b)); }).join("");
  return `<div class="fi-cols"><div><div class="sur" style="margin:2px 0 6px">Écart à 10 ans contre l'Allemagne</div>${contreBund(L.filter(p => p.euro))}<div class="fi-sep">Hors zone euro</div>${contreBund(L.filter(p => !p.euro))}</div>
    <div><div class="sur" style="margin:2px 0 6px">Pente 2-10 ans</div>${pente("2A", "10A")}</div>
    <div><div class="sur" style="margin:2px 0 6px">Pente 10-30 ans</div>${pente("10A", "30A")}</div></div>
    <p class="doux petit" style="margin-top:8px">Niveau en points de base, puis variation sur la période choisie.</p>`;
}

/* ---------- Equity : valeurs individuelles (CAC 40, Euro Stoxx 50, grandes valeurs US) ---------- */
const UNIV_EQ = () => tab(D.market?.actions?.univers);
const univEq = id => UNIV_EQ().find(u => u.id === id) || UNIV_EQ().find(u => u.id === R.marche.eqU) || UNIV_EQ()[0] || null;
const actionsDe = u => valeursM().filter(t => tab(t.univers).includes(u.id));
function panneauxEquity(u) {
  return !u ? [] : [
    { type: "eq_resume", titre: "", taille: 3, univers: u.id },
    { type: "palmares", titre: "Plus fortes hausses et baisses", taille: 1, univers: u.id },
    { type: "eq_secteurs", titre: "Secteurs", taille: 2, univers: u.id },
    ...(u.carte ? [{ type: "carte", titre: "Carte du jour", taille: 3, indice: u.carte }] : []),
    { type: "perf", titre: "Toutes les valeurs", taille: 3, groupe: "Actions", univers: u.id, tri: true }
  ];
}
const PAGE_EQ = () => ({ id: "actions", fixe: true, panneaux: panneauxEquity(univEq()) }); // onglet fixe : « Personnaliser » en fait une page
function rendreEquity(z) {
  const u = univEq();
  if (!u) { z.innerHTML = `<div class="vide"><b>Aucune valeur individuelle</b>Elles arriveront au prochain passage du robot.</div>`; return; }
  const pg = PAGE_EQ();
  z.innerHTML = `<div class="rang eq-univ" role="group" aria-label="Univers d'actions">${UNIV_EQ().map(x => `<button class="puce" aria-pressed="${x.id === u.id}" data-act="eqUnivers" data-u="${esc(x.id)}">${esc(x.nom)}</button>`).join("")}</div><div id="eq-pans"></div>`;
  rendrePanneaux($("#eq-pans"), pg.panneaux, pg);
}
ACT.eqUnivers = d => { R.marche.eqU = d.u; sauverReglages(); RENDU.marche(); };
function panneauResumeEq(p) {
  const u = univEq(p.univers); if (!u) return `<p class="doux petit">Pas encore de valeurs individuelles.</p>`;
  const P = per(), V = actionsDe(u).filter(t => !t.erreur).map(t => ({ t, v: varP(t, P) })).filter(x => x.v != null).sort((a, b) => b.v - a.v), n = V.length;
  if (!n) return `<p class="doux petit">Pas encore de données pour cet univers.</p>`;
  const ix = valeurM(u.indice), vi = ix ? varP(ix, P) : null, hausse = V.filter(x => x.v > 0).length, baisse = V.filter(x => x.v < 0).length;
  const moy = V.reduce((a, x) => a + x.v, 0) / n, med = n % 2 ? V[(n - 1) / 2].v : (V[n / 2 - 1].v + V[n / 2].v) / 2;
  const cl = v => v == null || isNaN(v) ? "" : v >= 0 ? "hausse" : "baisse", var_ = v => `<span class="mono ${cl(v)}">${fVar(v)}</span>`;
  const tuile = (sur, val, sous, s) => s ? `<button class="eq-t" data-act="mFiche" data-s="${esc(s)}"><span class="sur">${sur}</span><b>${val}</b><span class="petit">${sous}</span></button>`
    : `<div class="eq-t"><span class="sur">${sur}</span><b>${val}</b><span class="petit">${sous}</span></div>`;
  const note = !u.complet || vi == null ? "" : Math.abs(vi - moy) < .3 ? "L'indice et la moyenne de ses valeurs évoluent de concert sur la période."
    : vi > moy ? "L'indice fait mieux que la moyenne de ses valeurs : les plus grosses capitalisations tirent le marché."
    : "L'indice fait moins bien que la moyenne de ses valeurs : les plus petites capitalisations de l'indice font mieux que les plus grosses.";
  return `<div class="eq-res">${ix ? tuile(esc(ix.court || ix.nom), `<span class="mono">${fCours(ix)}</span>`, var_(vi), ix.symbole) : ""}
    ${tuile("Valeurs en hausse", `<span class="mono">${hausse} / ${n}</span>`, `<span class="mono baisse">${baisse}</span> <span class="doux">en baisse</span>`)}
    ${tuile("Moyenne équipondérée", var_(moy), `<span class="doux">médiane</span> ${var_(med)}`)}
    ${tuile("Meilleure valeur", esc(V[0].t.nom), var_(V[0].v), V[0].t.symbole)}
    ${tuile("Moins bonne valeur", esc(V[n - 1].t.nom), var_(V[n - 1].v), V[n - 1].t.symbole)}</div>
    ${note ? `<p class="doux petit" style="margin-top:8px">${note}</p>` : ""}`;
}
function panneauSecteursEq(p) {
  const u = univEq(p.univers); if (!u) return `<p class="doux petit">Pas encore de valeurs individuelles.</p>`;
  const P = per(), sect = new Map(tab(u.valeurs).map(v => [v.symbole, v.secteur])), G = new Map();
  actionsDe(u).forEach(t => { const v = t.erreur ? null : varP(t, P); if (v == null) return; const s = sect.get(t.symbole) || t.secteur || "Autres"; if (!G.has(s)) G.set(s, []); G.get(s).push({ t, v }); });
  const L = [...G].map(([s, X]) => ({ s, X: X.sort((a, b) => b.v - a.v), m: X.reduce((a, x) => a + x.v, 0) / X.length })).sort((a, b) => b.m - a.m);
  if (!L.length) return `<p class="doux petit">Pas encore de données pour cet univers.</p>`;
  const mx = Math.max(.01, ...L.map(x => Math.abs(x.m))), cl = v => v >= 0 ? "hausse" : "baisse";
  const val = x => `<button class="eq-v" data-act="mFiche" data-s="${esc(x.t.symbole)}">${esc(x.t.nom)} <span class="mono ${cl(x.v)}">${fVar(x.v)}</span></button>`;
  return `<div class="eq-sec">${L.map(({ s, X, m }) => `<div class="eq-s"><span class="eq-s-nom">${esc(s)} <span class="doux">(${X.length})</span></span><span class="br-zone"><i class="${m >= 0 ? "pos" : "neg"}" style="width:${(Math.abs(m) / mx * 50).toFixed(1)}%"></i></span><b class="mono ${cl(m)}">${fVar(m)}</b><span class="eq-s-ext">${val(X[0])}${X.length > 1 ? val(X[X.length - 1]) : ""}</span></div>`).join("")}</div>
    <p class="doux petit" style="margin-top:6px">Moyenne équipondérée des valeurs de chaque secteur sur la période choisie, avec la meilleure et la moins bonne.</p>`;
}
function valeursPanneau(p) {
  if (p.favoris) return favoris().map(valeurM).filter(Boolean);
  if (tab(p.symboles).length) return p.symboles.map(valeurM).filter(Boolean);
  const sg = p.sg ? [].concat(p.sg) : null;
  return valeursM().filter(t => (!p.groupe || t.groupe === p.groupe) && (!sg || sg.includes(t.sous_groupe)) && (!p.univers || tab(t.univers).includes(p.univers)));
}
const ECHELLES = { "1J": [2, 8], "1S": [4, 15], "1M": [6, 25], "3M": [10, 40], "6M": [15, 50], "YTD": [20, 60], "1A": [25, 80] };
const fond = (t, v, p) => { if (v == null || isNaN(v)) return ""; const e = ECHELLES[p][estTaux(t) ? 1 : 0], f = Math.min(1, Math.abs(v) / e); return `background:color-mix(in srgb,var(--${v >= 0 ? "hausse" : "baisse"}) ${Math.round(6 + f * 34)}%,transparent)`; };
const GPER = {}; // période choisie dans chaque graphique (le temps de la visite)
function contenuPanneau(p, cle) {
  const P = per(), L = TYPES_P[p.type]?.choix || p.type === "palmares" ? valeursPanneau(p) : [];
  const nom = t => `<b>${esc(t.court && (p.type === "barres" || estTaux(t) || t.groupe === "Volatilité et crypto") ? t.court : t.nom || t.symbole)}</b>`;
  if (TYPES_P[p.type]?.choix && !L.length) return p.favoris ? `<p class="doux petit">Touche l'étoile ☆ d'une valeur (dans une liste, le tableau ou sa fiche) pour la retrouver ici.</p>` : `<p class="doux petit">Aucune valeur : modifie ce panneau pour en choisir.</p>`;
  switch (p.type) {
    case "bandeau": return `<div class="bdx">${L.map(t => { const v = varP(t); return `<button class="bd" data-act="mFiche" data-s="${esc(t.symbole)}"><span class="sur">${esc(t.court || t.nom)}</span><b class="mono">${fCours(t)}</b><span class="mono petit">${fVarT(t, v)}</span>${mini(fenetre(t, P), (v ?? 0) >= 0, 120, 26)}</button>`; }).join("")}</div>`;
    case "liste": return `<div class="table-zone sans-cadre"><table class="tm"><thead><tr><th style="text-align:left">Valeur</th><th>Cours</th><th>${esc(PERIODES_M[P])}</th><th>Tendance</th><th></th></tr></thead><tbody>${L.map(t => { const v = varP(t); return `<tr class="clic" data-act="mFiche" data-s="${esc(t.symbole)}"><td class="nom">${nom(t)}<span>${esc(t.symbole)}${t.erreur ? ` · <em class="baisse">${esc(t.erreur)}</em>` : ""}</span></td><td class="mono">${fCours(t)}</td><td class="mono">${fVarT(t, v)}</td><td>${mini(fenetre(t, P), (v ?? 0) >= 0)}</td><td>${etoile(t)}</td></tr>`; }).join("")}</tbody></table></div>`;
    case "perf": { const garde = [P, P === "YTD" ? "1A" : "YTD"], cl = k => garde.includes(k) ? "" : " p-ext"; return `<div class="table-zone sans-cadre"><table class="tm perf"><thead><tr><th style="text-align:left">Valeur</th><th>Cours</th>${Object.keys(PERIODES_M).map(k => `<th class="${k === P ? "choisie" : ""}${cl(k)}">${esc(k === "YTD" ? "Janv." : k)}</th>`).join("")}</tr></thead><tbody>${(p.tri ? [...L].sort((a, b) => (varP(b, P) ?? -Infinity) - (varP(a, P) ?? -Infinity)) : L).map(t => `<tr class="clic" data-act="mFiche" data-s="${esc(t.symbole)}"><td class="nom">${nom(t)}</td><td class="mono">${fCours(t)}</td>${Object.keys(PERIODES_M).map(k => { const v = varP(t, k); return `<td class="mono cel${cl(k)}" style="${fond(t, v, k)}">${txtVar(t, v)}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`; }
    case "graphique": {
      const gp = GPER[cle] || p.periode || "1A", S = L.slice(0, p.max || 6), taux = S.length > 1 && S.every(estTaux);
      return `<div class="seg mini-seg" role="group" aria-label="Période du graphique">${Object.entries(PER_GRAPHE).map(([k, l]) => `<button aria-pressed="${k === gp}" data-act="mGPer" data-k="${esc(cle)}" data-p="${k}">${esc(k === "YTD" ? "Janv." : k)}</button>`).join("")}</div>${graphe(S.map(t => ({ nom: t.court || t.nom, pts: fenetre(t, gp) })), { base100: S.length > 1 && !taux, unite: (S.length === 1 && estTaux(S[0])) || taux ? "%" : "" })}`;
    }
    case "barres": {
      const B = L.map(t => ({ t, v: varP(t) })).filter(x => x.v != null).sort((a, b) => b.v - a.v), mx = Math.max(.01, ...B.map(x => Math.abs(x.v)));
      return `<div class="barres">${B.map(({ t, v }) => `<button class="br" data-act="mFiche" data-s="${esc(t.symbole)}" title="${esc(t.nom)}"><span class="br-nom">${esc(t.court || t.nom)}</span><span class="br-zone"><i class="${v >= 0 ? "pos" : "neg"}" style="width:${(Math.abs(v) / mx * 50).toFixed(1)}%"></i></span><span class="mono ${v >= 0 ? "hausse" : "baisse"}">${txtVar(t, v)}</span></button>`).join("")}</div><p class="doux petit" style="margin-top:6px">Sur ${esc(PERIODES_M[P].toLowerCase())}.</p>`;
    }
    case "palmares": {
      const B = (p.univers ? valeursPanneau(p) : valeursM().filter(t => t.groupe !== "Actions")).filter(t => !estTaux(t) && !t.erreur).map(t => ({ t, v: varP(t) })).filter(x => x.v != null).sort((a, b) => b.v - a.v);
      const l = X => X.map(({ t, v }) => `<button class="pl" data-act="mFiche" data-s="${esc(t.symbole)}"><span>${esc(t.nom)}</span><b class="mono ${v >= 0 ? "hausse" : "baisse"}">${txtVar(t, v)}</b></button>`).join("");
      return B.length ? `<div class="sur" style="margin:2px 0 6px">En hausse</div>${l(B.slice(0, 5))}<div class="sur" style="margin:12px 0 6px">En baisse</div>${l(B.slice(-5).reverse())}<p class="doux petit" style="margin-top:6px">Sur ${esc(PERIODES_M[P].toLowerCase())}, parmi ${B.length} valeurs.</p>` : `<p class="doux petit">Pas de données.</p>`;
    }
    case "courbe": {
      const C = D.market?.courbes || {}, zones = p.zone && p.zone !== "les deux" ? [p.zone] : ["us", "eur"], pu = pente(C.us), pe = pente(C.eur), e10 = (C.us && C.eur) ? (tab(C.us.points).find(x => x.m === "10A")?.v - tab(C.eur.points).find(x => x.m === "10A")?.v) * 100 : null;
      const pb = v => v == null || isNaN(v) ? "n.d." : `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(0)} pb`;
      return `<div class="courbes">${zones.map(z => C[z] ? `<div><div class="sur" style="margin-bottom:4px">${esc(C[z].nom)}</div>${grapheCourbe(C[z])}</div>` : "").join("") || grapheCourbe(null)}</div>
        <div class="rang petit" style="margin-top:8px;gap:14px">${C.us ? `<span>Pente US 2-10 ans <b class="mono">${pb(pu.auj)}</b> <span class="doux">(${pb(pu.mois)} il y a un mois)</span></span>` : ""}${C.eur ? `<span>Pente zone euro 2-10 ans <b class="mono">${pb(pe.auj)}</b> <span class="doux">(${pb(pe.mois)})</span></span>` : ""}${e10 != null && !isNaN(e10) ? `<span>Écart 10 ans US − zone euro <b class="mono">${pb(e10)}</b></span>` : ""}</div>
        <p class="doux petit" style="margin-top:4px">Sources : Trésor américain et BCE (courbe des emprunts d'État notés AAA), publiés une fois par jour ouvré.</p>`;
    }
    case "souverains": return panneauSouverains();
    case "eq_resume": return panneauResumeEq(p);
    case "eq_secteurs": return panneauSecteursEq(p);
    case "courbes": return panneauCourbes(cle);
    case "ecarts": return panneauEcarts();
    case "carte": { const ind = cartes().find(i => i.id === p.indice) || cartes()[0]; return ind ? `<div class="hm-zone" data-carte="${esc(ind.id)}"><div class="hm-panneau"></div><p class="petit hm-info" style="margin-top:8px;color:var(--encre2)">${esc(ind.nom)} · variation sur 1 jour. Touche une case pour le détail.</p></div>` : `<p class="doux petit">Aucune carte disponible.</p>`; }
  }
  return "";
}
function panneau(p, i, page) {
  const ed = page && !page.fixe && MPV.edition, T = TYPES_P[p.type] || { nom: p.type };
  const outils = ed ? `<span class="pan-outils"><button class="btn mini" data-act="mPanBouge" data-i="${i}" data-s="-1" aria-label="Monter" ${i === 0 ? "disabled" : ""}>↑</button><button class="btn mini" data-act="mPanBouge" data-i="${i}" data-s="1" aria-label="Descendre" ${i === page.panneaux.length - 1 ? "disabled" : ""}>↓</button><button class="btn mini" data-act="mPanTaille" data-i="${i}" title="Changer la largeur">${["", "⅓", "⅔", "Pleine"][p.taille || 1]}</button><button class="btn mini" data-act="mPanEditer" data-i="${i}">Modifier</button><button class="btn mini" data-act="mPanRetirer" data-i="${i}" aria-label="Retirer ce panneau">✕</button></span>` : "";
  const titre = p.titre ?? T.nom;
  return `<section class="pan t${p.taille || 1}" data-k="${esc((page ? page.id : "apercu") + ":" + i)}">${titre || outils ? `<div class="pan-tete"><h3>${esc(titre)}</h3>${outils}</div>` : ""}<div class="pan-corps">${contenuPanneau(p, (page ? page.id : "apercu") + ":" + i)}</div></section>`;
}
function rendrePanneaux(z, liste, page) {
  z.innerHTML = `<div class="pans">${liste.map((p, i) => panneau(p, i, page)).join("")}</div>`;
  activerGraphes(z);
  $$(".hm-zone", z).forEach(el => { const ind = cartes().find(i => i.id === el.dataset.carte); if (ind) dessinerCarte(ind, $(".hm-panneau", el), { ...R.marche.carte, hauteurMax: 420 }); });
}

/* ---------- Relance du robot depuis l'application ---------- */
const ROBOT = { etat: "", message: "" };
// Dépôt GitHub de l'app (robot du marché) : celui du profil ; à défaut, déduit d'une adresse GitHub Pages
const depotApp = () => { if (PROFIL().depot_app) return PROFIL().depot_app; const p = location.pathname.split("/").filter(Boolean)[0]; return location.hostname.endsWith(".github.io") && p ? `${location.hostname.split(".")[0]}/${p}` : ""; };
const jetonRobot = () => GH.jetonRobot || GH.jeton;
const apiApp = (chemin, o = {}) => GH.api(chemin, { ...o, depot: depotApp(), jeton: jetonRobot() });
async function lireMarcheFrais(n) { // lecture directe dans le dépôt de l'app : plus frais que le site, sans attendre sa publication
  if (!jetonRobot() || !depotApp()) return null;
  try { return JSON.parse(await (await GH.api(`contents/data/${n}.json?ref=main`, { depot: depotApp(), jeton: jetonRobot(), brut: true })).text()); } catch { return null; }
}
const ageMarche = () => D.market?.derniere_maj ? (Date.now() - new Date(D.market.derniere_maj)) / 6e4 : Infinity; // en minutes
async function actualiserMarche(auto = false) {
  if (NEUF.ui) return PONT_ROBOTS.lancer("marche", auto); // un seul suivi, montré par la nouvelle interface
  if (ROBOT.etat === "en cours") return;
  if (!jetonRobot() || !depotApp()) { if (!auto) aideRobot(); return; }
  ROBOT.etat = "en cours"; ROBOT.message = "Mise à jour en cours : environ deux minutes."; LS.ecrire("hub.robot.dernier", Date.now()); majEtatRobot();
  try {
    const r = await (await apiApp("actions/workflows/update.yml/runs?per_page=1")).json(), run = r.workflow_runs?.[0];
    if (!(run && run.status !== "completed" && Date.now() - new Date(run.created_at) < 15 * 6e4)) await apiApp("actions/workflows/update.yml/dispatches", { methode: "POST", corps: { ref: "main" } });
  } catch (e) {
    ROBOT.etat = ""; ROBOT.message = e.status === 403 || e.status === 404 ? "Le jeton ne permet pas de relancer le robot : il lui faut le droit « Actions » sur le dépôt de l'application (Réglages)." : "Relance impossible : " + e.message;
    majEtatRobot(); if (!auto) toast("Relance du robot impossible"); return;
  }
  const avant = D.market?.derniere_maj;
  for (let k = 0; k < 28; k++) {
    await attendre(k < 4 ? 20000 : 12000);
    const m = await lireMarcheFrais("market");
    if (m && m.derniere_maj !== avant) { D.market = normaliserMarche(m); D.heatmap = (await lireMarcheFrais("heatmap")) || D.heatmap; ROBOT.etat = ""; ROBOT.message = ""; majEtatRobot(true); toast("Cours mis à jour"); NEUF.relire(); return; }
  }
  ROBOT.etat = ""; ROBOT.message = "Le robot n'a pas encore fini : les cours apparaîtront à la prochaine ouverture."; majEtatRobot();
}
/* À l'ouverture : si les cours ont plus d'une heure, en semaine de 8 h à 23 h, on relance le robot (au plus une fois par demi-heure) */
function actualiserSiBesoin() {
  const n = new Date(), ouvre = n.getDay() >= 1 && n.getDay() <= 5 && n.getHours() >= 8 && n.getHours() < 23;
  if (R.marche.auto === false || !GH.jetonRobot || S.demo || !ouvre || ageMarche() < 60 || Date.now() - LS.lire("hub.robot.dernier", 0) < 30 * 6e4) return;
  actualiserMarche(true);
}
function majEtatRobot(donnees) { if (S.vue === "marche") { if (donnees) RENDU.marche(); else { const e = $("#m-etat"); if (e) e.innerHTML = etatMarcheHtml(); } } rendreNav(); }
function etatMarcheHtml() {
  const m = D.market || {}, age = ageMarche(), n = new Date(), ouvre = n.getDay() >= 1 && n.getDay() <= 5 && n.getHours() >= 9 && n.getHours() < 22;
  return `<span>${m.derniere_maj ? `Dernière mise à jour : <b>${esc(fHeure(m.derniere_maj))}</b>${age > 2880 ? ` <span class="baisse">(il y a ${Math.floor(age / 1440)} jours)</span>` : age > 180 && ouvre ? ' <span class="baisse">(plus de 3 heures)</span>' : ""}.` : "Aucune mise à jour enregistrée."}</span>
    <button class="btn mini ${ROBOT.etat ? "" : "plein"}" data-act="mActualiser" ${ROBOT.etat ? "disabled" : ""}>${ROBOT.etat ? '<span class="tourne" aria-hidden="true"></span>Mise à jour…' : "Actualiser"}</button>${ROBOT.message ? ` <span class="${ROBOT.etat ? "doux" : "baisse"} petit">${esc(ROBOT.message)}</span>` : ""}`;
}
function aideRobot() {
  const dlg = $("#dlg");
  dlg.innerHTML = `<h2>Actualiser les cours depuis l'application</h2>
    <p class="petit" style="color:var(--encre2);margin:10px 0">GitHub lance mal les passages programmés du robot (souvent en retard, parfois jamais). L'application peut le relancer elle-même, à l'ouverture et avec le bouton « Actualiser », si tu lui donnes un jeton qui a ce droit. Une seule fois par appareil, comme le jeton du dépôt privé.</p>
    <ol class="liste petit" style="padding-left:20px"><li>Ouvre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>.</li><li>Nom : « Hub robot ». Expiration : la plus longue proposée.</li><li>Repository access : « Only select repositories », puis choisis <b>${esc(depotApp().split("/")[1])}</b>.</li><li>Permissions, Repository permissions : <b>Actions</b> sur « Read and write ». Rien d'autre.</li><li>« Generate token », copie-le, puis colle-le dans Réglages, carte « Robot du marché ».</li></ol>
    <p class="doux petit" style="margin-top:10px">Ce jeton ne peut que relancer le robot : il ne lit ni ne modifie tes données ni le code de l'application.</p>
    <div class="rang" style="justify-content:flex-end;margin-top:14px"><button class="btn" id="ar-fermer">Fermer</button><button class="btn plein" id="ar-aller">Ouvrir les réglages</button></div>`;
  $("#ar-fermer").onclick = () => dlg.close(); $("#ar-aller").onclick = () => { dlg.close(); location.hash = "#/reglages"; setTimeout(() => $("#r-robot")?.scrollIntoView({ behavior: "smooth" }), 300); };
  dlg.showModal();
}

/* ---------- La vue ---------- */
const MPV = { edition: false };
RENDU.marche = () => {
  const m = D.market || {}, v = $("#v-marche"), cfg = R.marche, ong = ["apercu", "actions", "taux", "pages", "cartes", "tableau"].includes(cfg.onglet) ? cfg.onglet : "apercu", T = valeursM();
  GRAPHES.clear();
  v.innerHTML = `<header><div class="sur">Marché · cours différés</div><h1>Les marchés</h1><p id="m-etat" class="rang" style="gap:8px">${etatMarcheHtml()}</p></header>
    ${m.exemple ? `<div class="bandeau"><span><b>Données d'exemple fictives.</b> Ce ne sont pas des cours réels : ils seront remplacés au premier passage du robot.</span></div>` : ""}
    <div class="rang m-barre"><div class="seg" role="group" aria-label="Affichage">${[["apercu", "Vue d'ensemble"], ["actions", "Equity"], ["taux", "Fixed income"], ["pages", "Mes pages"], ["cartes", "Cartes"], ["tableau", "Tableau"]].map(([k, l]) => `<button aria-pressed="${ong === k}" data-act="mOnglet" data-o="${k}">${l}</button>`).join("")}</div>
      ${ong !== "cartes" ? `<div class="seg" role="group" aria-label="Période des variations">${Object.entries(PERIODES_M).map(([k, l]) => `<button aria-pressed="${k === per()}" data-act="mPer" data-p="${k}" title="${esc(l)}">${esc(k === "YTD" ? "Janv." : k)}</button>`).join("")}</div>` : ""}
      ${["apercu", "actions", "taux"].includes(ong) ? `<button class="btn mini" data-act="mPageNouvelle" data-de="${ong}" title="Créer une page modifiable à partir de cette vue">Personnaliser</button>` : ""}<input class="saisie m-cherche" type="search" id="m-cherche" list="m-valeurs" placeholder="Chercher une valeur" aria-label="Chercher une valeur et ouvrir sa fiche"><datalist id="m-valeurs">${T.map(t => `<option value="${esc(t.nom)} · ${esc(t.symbole)}"></option>`).join("")}</datalist></div>
    <div id="m-zone"></div>
    <p class="doux petit" style="margin-top:18px">Cours différés d'environ 15 minutes (Yahoo Finance), taux souverains de CNBC (différés), taux officiels du Trésor américain, de la BCE, de la Fed et des banques centrales d'Angleterre, du Japon et du Canada. Données non garanties, à vérifier avant toute décision.</p>`;
  const cherche = $("#m-cherche"); cherche.onchange = () => { const s = cherche.value.split(" · ").pop().trim(), t = valeurM(s) || T.find(x => norm(x.nom) === norm(cherche.value) || norm(x.symbole) === norm(cherche.value)); if (t) { cherche.value = ""; ficheValeur(t.symbole); } };
  const z = $("#m-zone");
  if (!T.length) { z.innerHTML = `<div class="vide"><b>Aucune donnée de marché</b>Le fichier data/market.json est vide ou absent. Il sera rempli au prochain passage du robot.</div>`; return; }
  if (ong === "apercu") return rendrePanneaux(z, APERCU, null);
  if (ong === "taux") return rendrePanneaux(z, FIXED, PAGE_FI);
  if (ong === "actions") return rendreEquity(z);
  if (ong === "pages") return rendrePages(z);
  if (ong === "cartes") { z.innerHTML = `<div id="m-carte"></div>`; rendreCarte(); return; }
  rendreTableau(z);
};
function rendrePages(z) {
  const P = tab(MP().pages), pg = P.find(p => p.id === R.marche.page) || P[0];
  if (!pg) { z.innerHTML = `<div class="vide"><b>Compose tes propres pages</b>Comme un écran de terminal : tu choisis les panneaux (listes, graphiques, cartes, classements, courbes des taux) et les valeurs. Tes pages sont enregistrées dans ton dépôt privé et te suivent sur tous tes appareils.<br><br><span class="rang" style="justify-content:center"><button class="btn plein" data-act="mPageNouvelle" data-de="apercu">Partir de la vue d'ensemble</button><button class="btn" data-act="mPageNouvelle">Page vide</button></span></div>`; return; }
  z.innerHTML = `<div class="rang" style="justify-content:space-between;margin-bottom:12px"><div class="rang">${P.map(p => `<button class="puce" aria-pressed="${p.id === pg.id}" data-act="mPage" data-id="${esc(p.id)}">${esc(p.nom)}</button>`).join("")}<button class="btn mini" data-act="mPageNouvelle">+ Nouvelle page</button></div>
    <div class="rang"><button class="btn mini ${MPV.edition ? "plein" : ""}" data-act="mEdition">${MPV.edition ? "Terminer" : "Modifier la page"}</button>${MPV.edition ? `<button class="btn mini" data-act="mPanEditer">+ Ajouter un panneau</button><button class="btn mini" data-act="mPageRenommer">Renommer</button><button class="btn mini" data-act="mPageSupprimer">Supprimer la page</button>` : ""}</div></div><div id="m-page"></div>`;
  const zp = $("#m-page");
  if (!pg.panneaux.length) { zp.innerHTML = `<div class="vide"><b>Page vide</b>Ajoute un premier panneau.<br><br><button class="btn plein" data-act="mPanEditer">Ajouter un panneau</button></div>`; return; }
  rendrePanneaux(zp, pg.panneaux, pg);
}
/* Panneau d'après sa clé « page:rang », pour le redessiner seul */
const panneauDeCle = k => { const [pid, i] = k.split(":"); return (pid === "apercu" ? APERCU : pid === "taux" ? FIXED : pid === "actions" ? PAGE_EQ().panneaux : tab(MP().pages).find(x => x.id === pid)?.panneaux || [])[+i]; };
function majFavoris() { $$(".pan[data-k]").forEach(el => { const p = panneauDeCle(el.dataset.k); if (p?.favoris) { const c = $(".pan-corps", el); c.innerHTML = contenuPanneau(p, el.dataset.k); activerGraphes(c); } }); }
const pageCourante = () => tab(MP().pages).find(p => p.id === R.marche.page) || tab(MP().pages)[0];
/* Éditeur de panneau : type, titre, valeurs (cases à cocher par catégorie, ou une catégorie entière) */
function editerPanneau(i) {
  const pg = pageCourante(); if (!pg) return;
  const neuf = i == null, p = neuf ? { type: "liste", titre: "", taille: 1, symboles: [] } : JSON.parse(JSON.stringify(pg.panneaux[i])), dlg = $("#dlg");
  const groupes = [...new Set(valeursM().map(t => t.groupe))], choisis = new Set(tab(p.symboles));
  let mode = p.favoris ? "favoris" : p.groupe ? "categorie" : "choix";
  const peindre = () => {
    const T = TYPES_P[p.type], sgs = g => [...new Set(valeursM().filter(t => t.groupe === g).map(t => t.sous_groupe))];
    dlg.innerHTML = `<form method="dialog" class="ed-pan"><h2>${neuf ? "Nouveau panneau" : "Modifier le panneau"}</h2>
      <div class="ed-types">${Object.entries(TYPES_P).map(([k, x]) => `<label class="ed-type${p.type === k ? " choisi" : ""}"><input type="radio" name="type" value="${k}" ${p.type === k ? "checked" : ""}><b>${esc(x.nom)}</b><span class="doux petit">${esc(x.aide)}</span></label>`).join("")}</div>
      <label class="champ">Titre<input id="ep-titre" value="${esc(p.titre || "")}" placeholder="${esc(T.nom)}"></label>
      <label class="champ">Largeur<select id="ep-taille">${[[1, "Un tiers"], [2, "Deux tiers"], [3, "Toute la largeur"]].map(([k, l]) => `<option value="${k}" ${(p.taille || 1) == k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      ${p.type === "graphique" ? `<label class="champ">Période par défaut<select id="ep-per">${Object.entries(PER_GRAPHE).map(([k, l]) => `<option value="${k}" ${(p.periode || "1A") === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>` : ""}
      ${p.type === "carte" ? `<label class="champ">Carte<select id="ep-carte">${cartes().map(c => `<option value="${esc(c.id)}" ${p.indice === c.id ? "selected" : ""}>${esc(c.nom)}</option>`).join("")}</select></label>` : ""}
      ${p.type === "courbe" ? `<label class="champ">Courbes<select id="ep-zone">${[["les deux", "États-Unis et zone euro"], ["us", "États-Unis"], ["eur", "Zone euro"]].map(([k, l]) => `<option value="${esc(k)}" ${(p.zone || "les deux") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}
      ${T.choix ? `<fieldset class="ed-choix"><legend>Valeurs</legend><div class="seg" role="group">${[["choix", "Je choisis"], ["categorie", "Toute une catégorie"], ["favoris", "Mes favoris"]].map(([k, l]) => `<button type="button" aria-pressed="${mode === k}" data-mode="${k}">${l}</button>`).join("")}</div>
        ${mode === "categorie" ? `<label class="champ" style="margin-top:10px">Catégorie<select id="ep-cat">${groupes.flatMap(g => [`<option value="${esc(g)}|" ${p.groupe === g && !p.sg ? "selected" : ""}>${esc(g)} (tout)</option>`, ...sgs(g).map(s => `<option value="${esc(g)}|${esc(s)}" ${p.groupe === g && [].concat(p.sg || []).includes(s) && [].concat(p.sg).length === 1 ? "selected" : ""}>  ${esc(g)} · ${esc(s)}</option>`)]).join("")}</select></label>` : mode === "choix" ? `<input class="saisie" id="ep-q" type="search" placeholder="Filtrer (nom ou symbole)" style="margin:10px 0 6px"><p class="doux petit" id="ep-nb">${choisis.size} choisie${choisis.size > 1 ? "s" : ""}${p.type === "graphique" ? " (6 au plus sur un graphique)" : ""}</p><div class="ed-liste">${groupes.map(g => `<details ${valeursM().some(t => t.groupe === g && choisis.has(t.symbole)) ? "open" : ""}><summary>${esc(g)}</summary>${valeursM().filter(t => t.groupe === g).map(t => `<label class="coche" data-q="${esc(norm(t.nom + " " + t.symbole + " " + t.sous_groupe))}"><input type="checkbox" value="${esc(t.symbole)}" ${choisis.has(t.symbole) ? "checked" : ""}>${esc(t.nom)} <span class="doux mono petit">${esc(t.symbole)}</span></label>`).join("")}</details>`).join("")}</div>` : `<p class="doux petit" style="margin-top:10px">Le panneau suivra tes favoris (étoile ☆ sur chaque valeur).</p>`}</fieldset>` : ""}
      <div class="rang" style="justify-content:flex-end;margin-top:8px"><button class="btn" type="button" id="ep-annuler">Annuler</button><button class="btn plein" type="submit">${neuf ? "Ajouter" : "Enregistrer"}</button></div></form>`;
    $$("input[name=type]", dlg).forEach(r => r.onchange = () => { garder(); p.type = r.value; peindre(); });
    $$("[data-mode]", dlg).forEach(b => b.onclick = () => { garder(); mode = b.dataset.mode; peindre(); });
    $$(".ed-liste input", dlg).forEach(c => c.onchange = () => { if (c.checked) choisis.add(c.value); else choisis.delete(c.value); $("#ep-nb").textContent = `${choisis.size} choisie${choisis.size > 1 ? "s" : ""}`; });
    const q = $("#ep-q", dlg); if (q) q.oninput = () => { const w = jetons(q.value); $$(".ed-liste label", dlg).forEach(l => { l.hidden = !w.every(m => l.dataset.q.includes(m)); }); $$(".ed-liste details", dlg).forEach(d => { if (w.length) d.open = true; }); };
    $("#ep-annuler").onclick = () => dlg.close();
    $("form", dlg).onsubmit = () => {
      garder();
      const r = { type: p.type, titre: p.titre, taille: p.taille };
      if (p.type === "graphique") r.periode = p.periode || "1A";
      if (p.type === "carte") r.indice = p.indice || cartes()[0]?.id;
      if (p.type === "courbe") r.zone = p.zone || "les deux";
      if (p.univers && !TYPES_P[p.type].choix) r.univers = p.univers; // panneaux d'un univers d'actions
      if (TYPES_P[p.type].choix) { if (mode === "favoris") r.favoris = true; else if (mode === "categorie") { r.groupe = p.groupe; if (p.sg) r.sg = p.sg; } else r.symboles = valeursM().map(t => t.symbole).filter(s => choisis.has(s)); }
      if (neuf) pg.panneaux.push(r); else pg.panneaux[i] = r;
      sauverMP(); MPV.edition = true; RENDU.marche();
    };
    dlg.showModal();
  };
  const garder = () => {
    const ti = $("#ep-titre", dlg); if (ti) p.titre = ti.value.trim();
    const ta = $("#ep-taille", dlg); if (ta) p.taille = +ta.value;
    const pe = $("#ep-per", dlg); if (pe) p.periode = pe.value;
    const ca = $("#ep-carte", dlg); if (ca) p.indice = ca.value;
    const zo = $("#ep-zone", dlg); if (zo) p.zone = zo.value;
    const ct = $("#ep-cat", dlg); if (ct) { const [g, s] = ct.value.split("|"); p.groupe = g; p.sg = s || undefined; }
  };
  peindre();
}
/* Fiche d'une valeur : graphique, performances, plus haut et plus bas sur un an, favori, ajout à une page */
const FV = { s: "", p: "1A" };
function ficheValeur(s) {
  const t = valeurM(s); if (!t) return;
  if (FV.s !== s) FV.p = "1A"; FV.s = s;
  const dlg = $("#dlg"), S = tab(t.serie), an = S.filter(x => x.d >= dateRef(S, "1A")), hautA = an.length ? Math.max(...an.map(x => x.c)) : null, basA = an.length ? Math.min(...an.map(x => x.c)) : null;
  const pos = hautA != null && hautA > basA ? (t.cours - basA) / (hautA - basA) * 100 : null, v1 = varP(t, "1J"), P = tab(MP().pages);
  const fx = v => estTaux(t) ? Number(v).toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %" : fNb(v);
  dlg.classList.add("fv");
  dlg.innerHTML = `<div class="rang" style="justify-content:space-between;align-items:flex-start"><div><div class="sur">${esc(t.groupe || "")}${t.sous_groupe ? " · " + esc(t.sous_groupe) : ""}</div><h2 style="margin-top:4px">${esc(t.nom)}</h2><p class="doux petit mono">${esc(t.symbole)}${t.devise && !estTaux(t) ? " · " + esc(t.devise) : ""}${t.source ? " · source : " + esc(t.source) : ""}</p></div><span class="rang">${etoile(t)}<button class="btn mini" id="fv-fermer">Fermer</button></span></div>
    <div class="rang" style="gap:14px;margin:10px 0 2px;align-items:baseline"><b class="mono" style="font-size:30px">${fCours(t)}</b><span class="mono" style="font-size:16px">${fVarT(t, v1)}</span><span class="doux petit">${t.date_cours ? "Cours du " + esc(fDate(t.date_cours)) + (t.heure_cours ? " à " + esc(t.heure_cours.slice(11, 16)) + " (heure locale de la place)" : "") : ""}${t.erreur ? ` · <span class="baisse">${esc(t.erreur)}</span>` : ""}</span></div>
    <div class="seg mini-seg" role="group" aria-label="Période du graphique">${Object.entries(PER_GRAPHE).map(([k, l]) => `<button aria-pressed="${k === FV.p}" data-act="mFvPer" data-p="${k}">${esc(l)}</button>`).join("")}</div>
    ${graphe([{ nom: t.nom, pts: fenetre(t, FV.p) }], { base100: false, unite: estTaux(t) ? "%" : "", hauteur: 250 })}
    <div class="fv-perf">${Object.entries(PERIODES_M).map(([k, l]) => { const x = varP(t, k); return `<div style="${fond(t, x, k)}"><span class="sur">${esc(l)}</span><b class="mono ${x == null ? "" : x >= 0 ? "hausse" : "baisse"}">${txtVar(t, x)}</b></div>`; }).join("")}</div>
    ${pos != null ? `<div class="fv-plage"><span class="petit">Plus bas 1 an <b class="mono">${fx(basA)}</b></span><span class="fv-jauge"><i style="left:${pos.toFixed(1)}%"></i></span><span class="petit">Plus haut 1 an <b class="mono">${fx(hautA)}</b></span></div>` : ""}
    <div class="rang" style="justify-content:space-between;margin-top:16px"><span class="rang"><label class="rang petit">Ajouter à <select class="saisie" style="width:auto" id="fv-page">${P.map(p => `<option value="${esc(p.id)}">${esc(p.nom)}</option>`).join("")}<option value="">une nouvelle page</option></select></label><button class="btn mini" id="fv-ajout">Ajouter</button></span>${t.groupe ? `<button class="btn mini" id="fv-tableau">Voir sa catégorie dans le tableau</button>` : ""}</div>`;
  $("#fv-fermer").onclick = () => dlg.close();
  dlg.onclose = () => { dlg.classList.remove("fv"); dlg.onclose = null; };
  $("#fv-ajout").onclick = () => {
    let pg = P.find(p => p.id === $("#fv-page").value);
    if (!pg) { pg = { id: uid("pg-"), nom: `Ma page ${P.length + 1}`, panneaux: [] }; (MP().pages ??= []).push(pg); }
    let l = pg.panneaux.find(p => p.type === "liste" && tab(p.symboles).length);
    if (!l) { l = { type: "liste", titre: "Ma liste", taille: 2, symboles: [] }; pg.panneaux.unshift(l); }
    if (!l.symboles.includes(t.symbole)) l.symboles.push(t.symbole);
    sauverMP(); toast(`Ajouté à « ${pg.nom} »`); if (S.vue === "marche" && R.marche.onglet === "pages") RENDU.marche();
  };
  const bt = $("#fv-tableau"); if (bt) bt.onclick = () => { dlg.close(); R.marche.onglet = "tableau"; R.marche.groupe = t.groupe; sauverReglages(); if (S.vue === "marche") RENDU.marche(); else location.hash = "#/marche"; };
  if (!dlg.open) dlg.showModal();
  activerGraphes(dlg);
}
/* Tableau complet : toutes les valeurs, par catégorie, colonnes au choix */
const COLONNES = { cours: "Cours", jour: "Var. 1 jour", periode: "Var. période", graph: "Tendance", haut: "Plus haut 1 an", bas: "Plus bas 1 an", devise: "Devise", groupe: "Catégorie" };
function rendreTableau(z) {
  const T = valeursM(), cfg = R.marche, P = per(), groupes = [...new Set(T.map(t => t.groupe).filter(Boolean))], motsM = jetons(cfg.q || "");
  if (cfg.groupe && !groupes.includes(cfg.groupe)) cfg.groupe = "";
  const visibles = T.filter(t => !cfg.masques.includes(t.symbole) && (!cfg.groupe || t.groupe === cfg.groupe) && motsM.every(w => norm(`${t.nom} ${t.symbole} ${t.sous_groupe || ""}`).includes(w)));
  const cols = Object.keys(COLONNES).filter(k => cfg.colonnes.includes(k));
  z.innerHTML = `<div class="rang" style="margin-bottom:10px"><button class="puce" aria-pressed="${!cfg.groupe}" data-act="mGroupe" data-g="">Tous · ${T.length}</button>${groupes.map(g => `<button class="puce" aria-pressed="${cfg.groupe === g}" data-act="mGroupe" data-g="${esc(g)}">${esc(g)} · ${T.filter(t => t.groupe === g).length}</button>`).join("")}</div>
    <div class="rang" style="margin-bottom:14px"><input class="saisie" style="max-width:230px" type="search" id="m-q" placeholder="Filtrer le tableau" aria-label="Filtrer le tableau" value="${esc(cfg.q || "")}">
      <details class="menu"><summary class="btn">Colonnes</summary><div>${Object.entries(COLONNES).map(([k, l]) => `<label class="coche"><input type="checkbox" data-col="${k}" ${cfg.colonnes.includes(k) ? "checked" : ""}>${l}</label>`).join("")}</div></details>
      <details class="menu"><summary class="btn">Masquer des valeurs (${cfg.masques.length})</summary><div>${T.map(t => `<label class="coche"><input type="checkbox" data-tic="${esc(t.symbole)}" ${cfg.masques.includes(t.symbole) ? "" : "checked"}>${esc(t.nom || t.symbole)}</label>`).join("")}</div></details></div>
    ${visibles.length ? `<div class="table-zone"><table><thead><tr><th style="text-align:left">Valeur</th>${cols.map(k => `<th>${COLONNES[k]}${k === "periode" || k === "graph" ? " · " + esc(PERIODES_M[P]) : ""}</th>`).join("")}<th></th></tr></thead><tbody>${visibles.map(t => {
      const h = fenetre(t, P), vp = varP(t, P), an = tab(t.serie).filter(x => x.d >= (dateRef(tab(t.serie), "1A") || "")).map(x => x.c);
      const cel = { cours: `<span class="mono">${fCours(t)}</span>`, jour: `<span class="mono">${fVarT(t, varP(t, "1J"))}</span>`, periode: `<span class="mono">${fVarT(t, vp)}</span>`, graph: mini(h, (vp ?? 0) >= 0, 120, 30), haut: `<span class="mono">${an.length ? fNb(Math.max(...an)) : "n.d."}</span>`, bas: `<span class="mono">${an.length ? fNb(Math.min(...an)) : "n.d."}</span>`, devise: esc(t.devise || ""), groupe: esc(t.sous_groupe || t.groupe || "") };
      return `<tr class="clic" data-act="mFiche" data-s="${esc(t.symbole)}"><td style="text-align:left"><b>${esc(t.nom || t.symbole)}</b><span>${esc(t.symbole)}</span>${t.erreur ? `<span class="baisse"> · ${esc(t.erreur)}</span>` : ""}</td>${cols.map(k => `<td>${cel[k]}</td>`).join("")}<td>${etoile(t)}</td></tr>`;
    }).join("")}</tbody></table></div><p class="doux petit" style="margin-top:8px">Touche une ligne pour ouvrir la fiche de la valeur, l'étoile pour la suivre dans tes favoris.</p>` : `<div class="vide"><b>Aucune valeur ne correspond</b>Change de catégorie, de filtre, ou réaffiche des valeurs masquées.</div>`}`;
  $("#m-q").oninput = e => { cfg.q = e.target.value; const pos = e.target.selectionStart; rendreTableau(z); const i = $("#m-q"); i.focus(); i.setSelectionRange(pos, pos); };
  $$("[data-col]", z).forEach(i => i.onchange = () => { cfg.colonnes = i.checked ? [...cfg.colonnes, i.dataset.col] : cfg.colonnes.filter(c => c !== i.dataset.col); sauverReglages(); rendreTableau(z); $$("details.menu", z)[0].open = true; });
  $$("[data-tic]", z).forEach(i => i.onchange = () => { cfg.masques = i.checked ? cfg.masques.filter(c => c !== i.dataset.tic) : [...cfg.masques, i.dataset.tic]; sauverReglages(); rendreTableau(z); $$("details.menu", z)[1].open = true; });
}
Object.assign(ACT, {
  mOnglet: d => { R.marche.onglet = d.o; sauverReglages(); RENDU.marche(); },
  mPer: d => { R.marche.per = d.p; sauverReglages(); RENDU.marche(); },
  mGroupe: d => { R.marche.groupe = d.g; sauverReglages(); RENDU.marche(); },
  mFiche: d => ficheValeur(d.s),
  mFvPer: d => { FV.p = d.p; ficheValeur(FV.s); },
  mGPer: (d, b) => { GPER[d.k] = d.p; const pan = b.closest(".pan-corps"), p = panneauDeCle(d.k); if (!pan || !p) return; pan.innerHTML = contenuPanneau(p, d.k); activerGraphes(pan); },
  mFavori: d => { const f = MP().favoris ??= [], i = f.indexOf(d.s); if (i >= 0) f.splice(i, 1); else f.push(d.s); sauverMP(); $$(`.etoile[data-s="${CSS.escape(d.s)}"]`).forEach(b => { const on = estFavori(d.s); b.setAttribute("aria-pressed", on); b.textContent = on ? "★" : "☆"; b.title = on ? "Retirer des favoris" : "Ajouter aux favoris"; }); toast(estFavori(d.s) ? "Ajouté aux favoris" : "Retiré des favoris"); majFavoris(); },
  mActualiser: () => actualiserMarche(false),
  mPage: d => { R.marche.page = d.id; sauverReglages(); RENDU.marche(); },
  mEdition: () => { MPV.edition = !MPV.edition; RENDU.marche(); },
  mPageNouvelle: d => {
    const nom = prompt("Nom de la page :", d.de === "apercu" ? "Ma vue d'ensemble" : d.de === "taux" ? "Mon fixed income" : d.de === "actions" ? `Mon equity · ${univEq()?.nom || ""}` : `Ma page ${tab(MP().pages).length + 1}`); if (!nom?.trim()) return;
    const pg = { id: uid("pg-"), nom: nom.trim(), panneaux: d.de === "apercu" ? JSON.parse(JSON.stringify(APERCU)) : d.de === "taux" ? JSON.parse(JSON.stringify(FIXED)) : d.de === "actions" ? JSON.parse(JSON.stringify(PAGE_EQ().panneaux)) : [] };
    (MP().pages ??= []).push(pg); R.marche.page = pg.id; R.marche.onglet = "pages"; MPV.edition = true; sauverReglages(); sauverMP(); RENDU.marche();
  },
  mPageRenommer: () => { const pg = pageCourante(), nom = prompt("Nouveau nom :", pg.nom); if (nom?.trim()) { pg.nom = nom.trim(); sauverMP(); RENDU.marche(); } },
  mPageSupprimer: () => { const pg = pageCourante(); if (!confirm(`Supprimer la page « ${pg.nom} » ? Les valeurs et tes favoris ne sont pas touchés.`)) return; MP().pages = MP().pages.filter(p => p !== pg); R.marche.page = ""; MPV.edition = false; sauverMP(); sauverReglages(); RENDU.marche(); },
  mPanEditer: d => editerPanneau(d.i == null ? null : +d.i),
  mPanRetirer: d => { const pg = pageCourante(); pg.panneaux.splice(+d.i, 1); sauverMP(); RENDU.marche(); },
  mPanBouge: d => { const pg = pageCourante(), i = +d.i, j = i + +d.s; [pg.panneaux[i], pg.panneaux[j]] = [pg.panneaux[j], pg.panneaux[i]]; sauverMP(); RENDU.marche(); },
  mPanTaille: d => { const p = pageCourante().panneaux[+d.i]; p.taille = (p.taille || 1) % 3 + 1; sauverMP(); RENDU.marche(); }
});

/* Cartes de marché : chaque case est une valeur, sa surface suit son poids dans l'indice,
   sa couleur suit sa variation du jour. Lecture de data/heatmap.json. */
function carreler(items, x, y, w, h) { // algorithme « squarified treemap »
  const total = items.reduce((a, i) => a + i.v, 0), out = []; if (!total || w <= 0 || h <= 0) return out;
  let reste = items.map(i => ({ i, a: i.v * w * h / total }));
  const pire = (r, s, c) => Math.max(c * c * Math.max(...r.map(e => e.a)) / (s * s), s * s / (c * c * Math.min(...r.map(e => e.a))));
  while (reste.length) {
    const court = Math.min(w, h); let rang = [reste[0]], somme = reste[0].a, k = 1;
    while (k < reste.length && pire([...rang, reste[k]], somme + reste[k].a, court) <= pire(rang, somme, court)) { rang.push(reste[k]); somme += reste[k].a; k++; }
    const ep = somme / court; let pos = 0;
    rang.forEach(e => { const l = e.a / ep; out.push(w >= h ? { ...e.i, x, y: y + pos, w: ep, h: l } : { ...e.i, x: x + pos, y, w: l, h: ep }); pos += l; });
    if (w >= h) { x += ep; w -= ep; } else { y += ep; h -= ep; }
    reste = reste.slice(k);
  }
  return out;
}
const fVar = v => v == null || isNaN(v) ? "n.d." : `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(2).replace(".", DEC())} %`;
function cartes() { // cartes par constituants (heatmap.json), puis une carte par classe d'actifs (market.json)
  const T = valeursM().filter(t => !estTaux(t) && t.groupe !== "Actions"), val = (t, secteur) => ({ symbole: t.symbole, etiquette: t.court || t.nom || t.symbole, nom: t.nom || t.symbole, secteur, poids: 1, variation_pct: t.variation_pct });
  const groupes = [...new Set(T.map(t => t.groupe).filter(Boolean))];
  return [...tab(D.heatmap?.indices), ...(T.length ? [{ id: "classes", nom: "Tous les marchés, par classe d'actifs", valeurs: T.map(t => val(t, t.groupe || "Autres")) }] : []), ...groupes.map(g => ({ id: "g:" + g, nom: g, valeurs: T.filter(t => t.groupe === g).map(t => val(t, t.sous_groupe || g)) }))];
}
function rendreCarte() {
  const H = D.heatmap || {}, I = cartes(), c = R.marche.carte, z = $("#m-carte"), ind = I.find(i => i.id === c.indice) || I[0];
  if (!ind) { z.innerHTML = `<div class="vide"><b>Aucune carte de marché</b>Aucune donnée de marché n'est disponible pour l'instant. Elle sera remplie par le robot de mise à jour.</div>`; return; }
  const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([val, l]) => `<button aria-pressed="${String(c[k]) === String(val)}" data-act="hRegler" data-k="${k}" data-val="${val}">${l}</button>`).join("")}</div>`;
  z.innerHTML = `${H.exemple || D.market?.exemple ? `<div class="bandeau"><span><b>Données d'exemple.</b> Poids indicatifs et variations fictives : la carte sera alimentée au premier passage du robot de mise à jour.</span></div>` : ""}
    <div class="rang" style="margin-bottom:12px"><select class="saisie" style="width:auto" id="hm-indice" aria-label="Indice">${I.map(i => `<option value="${esc(i.id)}" ${i.id === ind.id ? "selected" : ""}>${esc(i.nom)}</option>`).join("")}</select>
      ${seg("taille", [["poids", "Par poids"], ["egale", "Cases égales"]])}${seg("secteurs", [[true, "Par secteur"], [false, "Sans secteur"]])}${seg("echelle", [[1, "±1 %"], [3, "±3 %"], [5, "±5 %"]])}
      <span class="hm-ech">−${c.echelle} %<i></i>+${c.echelle} %</span></div>
    <div class="hm-zone" data-carte="${esc(ind.id)}"><div id="hm"></div>
    <p class="petit hm-info" style="margin-top:10px;color:var(--encre2)">${esc(ind.nom)}${ind.note ? " · " + esc(ind.note) : ""} · ${tab(ind.valeurs).length} valeurs · variation sur 1 jour. Touche une case pour le détail.</p></div>
    <p class="doux petit">Dernière mise à jour : ${H.derniere_maj ? esc(fHeure(H.derniere_maj)) : "inconnue"}. Cours différés, non garantis.</p>`;
  $("#hm-indice").onchange = e => { c.indice = e.target.value; sauverReglages(); rendreCarte(); };
  dessinerCarte(ind);
}
function dessinerCarte(ind, z = $("#hm"), c = R.marche.carte) {
  const W = z.clientWidth, Ht = Math.round(Math.min(c.hauteurMax || 640, Math.max(c.hauteurMax ? 260 : 400, W * .6))); if (!W) return;
  z.classList.add("hm"); z.style.height = Ht + "px";
  const vals = tab(ind.valeurs).map(a => ({ ...a, v: c.taille === "egale" ? 1 : Math.max(+a.poids || 0, .0001) })).sort((a, b) => b.v - a.v);
  let html = "";
  const cases = (items, x, y, w, h) => carreler(items, x, y, w, h).forEach(k => {
    const vr = k.variation_pct == null ? NaN : +k.variation_pct, f = isNaN(vr) ? 0 : Math.min(1, Math.abs(vr) / c.echelle), court = k.etiquette || String(k.symbole).split(".")[0], taille = Math.max(8, Math.min(k.etiquette ? 17 : 26, k.w / (court.length * .6), k.h / 2.5));
    html += `<button class="hm-c" data-act="hCase" data-s="${esc(k.symbole)}" title="${esc(k.nom)} · ${fVar(vr)}" aria-label="${esc(k.nom)}, ${fVar(vr)}" style="left:${k.x.toFixed(1)}px;top:${k.y.toFixed(1)}px;width:${k.w.toFixed(1)}px;height:${k.h.toFixed(1)}px;font-size:${taille.toFixed(1)}px;color:${f > .42 ? "#fff" : "var(--encre)"};background:color-mix(in srgb,var(--${vr >= 0 ? "hausse" : "baisse"}) ${Math.round(8 + f * 84)}%,var(--neutre))">${k.w > 26 && k.h > 14 ? `<b>${esc(court)}</b>` : ""}${k.w > 44 && k.h > 32 ? `<span>${fVar(vr)}</span>` : ""}</button>`;
  });
  if (c.secteurs) {
    const G = {}; vals.forEach(a => (G[a.secteur || "Autres"] ??= []).push(a));
    carreler(Object.entries(G).map(([nom, l]) => ({ nom, l, v: l.reduce((s, a) => s + a.v, 0) })).sort((a, b) => b.v - a.v), 0, 0, W, Ht).forEach(s => {
      const tete = s.h > 40 && s.w > 46 ? 17 : 0;
      if (tete) html += `<div class="hm-sec" style="left:${s.x.toFixed(1)}px;top:${s.y.toFixed(1)}px;width:${s.w.toFixed(1)}px">${esc(s.nom)}</div>`;
      cases(s.l, s.x, s.y + tete, s.w, s.h - tete);
    });
  } else cases(vals, 0, 0, W, Ht);
  z.innerHTML = html;
}
Object.assign(ACT, {
  hRegler: d => { R.marche.carte[d.k] = d.k === "secteurs" ? d.val === "true" : d.k === "echelle" ? +d.val : d.val; sauverReglages(); rendreCarte(); },
  hCase: (d, b) => {
    const zone = b.closest(".hm-zone"), ind = cartes().find(i => i.id === zone?.dataset.carte), a = ind?.valeurs.find(x => x.symbole === d.s); if (!a) return;
    if (valeurM(d.s)) return ficheValeur(d.s); // carte par classe d'actifs : la fiche complète
    const tot = ind.valeurs.reduce((s, x) => s + (+x.poids || 0), 0);
    $(".hm-info", zone).innerHTML = `<b>${esc(a.nom)}</b> <span class="mono">${esc(a.symbole)}</span> · ${esc(a.secteur || "")} · <span class="mono ${a.variation_pct >= 0 ? "hausse" : "baisse"}">${a.variation_pct >= 0 ? "▲" : "▼"} ${fVar(+a.variation_pct)}</span> · ${(a.poids / tot * 100).toFixed(1).replace(".", DEC())} % de la carte`;
  }
});
let tRedim, largeurM = innerWidth; addEventListener("resize", () => { clearTimeout(tRedim); tRedim = setTimeout(() => { if (innerWidth === largeurM || $("#dlg").open) return; largeurM = innerWidth; if (S.vue === "marche" && ["cartes", "apercu", "pages"].includes(R.marche.onglet)) RENDU.marche(); }, 250); }); // seulement si la largeur change (sur téléphone, la barre d'adresse change la hauteur en défilant)

/* ============================================================
   11. Bibliothèque des morning brief
   ============================================================ */
const filtreB = { q: "", du: "", au: "", tag: "", ticker: "", theme: "", tri: "date" };
/* ---------- Texte des briefs : extrait des PDF, rangé à part dans data/briefs-texte.json
   (un seul fichier, chargé seulement quand on cherche), pour chercher dans le contenu ---------- */
const TXT = { donnees: null, promesse: null, cache: new Map() };
function chargerTextes() {
  if (TXT.donnees) return Promise.resolve(TXT.donnees);
  if (!GH.pret) return Promise.resolve(TXT.donnees = { version: 1, textes: {} });
  return TXT.promesse ??= GH.lire("data/briefs-texte.json").then(r => (TXT.donnees = r ? JSON.parse(r.texte) : { version: 1, textes: {} })).catch(() => { TXT.promesse = null; return { version: 1, textes: {} }; });
}
const texteBrief = b => b?.fichier_pdf ? TXT.donnees?.textes?.[cheminPdf(b)]?.texte || "" : "";
async function enregistrerTextes(ajouts) { // { chemin du PDF : { date, texte } }, fusionné avec la version du dépôt
  for (let essai = 0; essai < 3; essai++) {
    const r = await GH.lire("data/briefs-texte.json"), base = r ? JSON.parse(r.texte) : { version: 1, textes: {} };
    Object.assign(base.textes ??= {}, ajouts);
    try { await GH.ecrire("data/briefs-texte.json", b64(new TextEncoder().encode(JSON.stringify(base))), r?.sha, `Hub : texte de ${Object.keys(ajouts).length} brief${Object.keys(ajouts).length > 1 ? "s" : ""} pour la recherche`); TXT.donnees = base; TXT.promesse = Promise.resolve(base); TXT.cache.clear(); return; }
    catch (e) { if (![409, 422].includes(e.status)) throw e; await attendre(800); }
  }
  throw new Error("Le texte des briefs n'a pas pu être rangé"); // sans ce mot, l'appelant croirait le texte enregistré
}
/* Lecture du texte d'un PDF dans le navigateur (pdf.js, embarqué dans assets/lib, chargé à la demande) */
let PDFJS = null;
const PDFJS_DOSSIER = "assets/lib/pdfjs-4.10.38/"; // pdf.js 4.10.38 (corrige CVE-2024-4367), module ES chargé à la demande
function chargerPdfJs() {
  return PDFJS ??= import("./" + PDFJS_DOSSIER + "pdf.min.js").then(lib => { lib.GlobalWorkerOptions.workerSrc = PDFJS_DOSSIER + "pdf.worker.min.js"; return lib; })
    .catch(() => { PDFJS = null; throw new Error("Lecteur de PDF introuvable"); });
}
async function texteDuPdf(buf) {
  const lib = await chargerPdfJs(), doc = await lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise; let txt = "";
  for (let i = 1; i <= Math.min(doc.numPages, 80); i++) { const c = await (await doc.getPage(i)).getTextContent(); txt += c.items.map(it => (it.str || "") + (it.hasEOL ? "\n" : "")).join("") + "\n\n"; }
  doc.destroy();
  return txt.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
/* Sociétés connues (cartes de marché) : « nvidia » trouve aussi « NVDA », et l'inverse */
function societes() { const v = new Map(); tab(D.heatmap?.indices).forEach(i => tab(i.valeurs).forEach(x => { if (x.nom && x.symbole) v.set(x.symbole, x.nom); })); return [...v].map(([sym, nom]) => ({ sym, nom: norm(nom), court: norm(sym.split(".")[0]) })); }
let ALIAS = null;
function variantes(m) {
  if (!ALIAS) { ALIAS = new Map(); societes().forEach(s => { if (s.court.length >= 3 && s.court !== s.nom) { ALIAS.set(s.court, [s.nom]); ALIAS.set(s.nom, [s.court]); } }); }
  return [m, ...(ALIAS.get(m) || [])];
}
const compter = (foin, v) => { let n = 0, i = -1; while ((i = foin.indexOf(v, i + 1)) >= 0) n++; return n; };
/* Résumé et sociétés citées, déduits du texte (le brief n'est pas modifié s'il a déjà un résumé) */
function enrichirBrief(b, texte) {
  if (!b.resume) { // le paragraphe « The big picture », jusqu'au titre suivant (ligne qui commence en capitales)
    const res = []; let dedans = false;
    for (const l of texte.split("\n")) {
      if (!dedans) { const m = l.match(/T ?H ?E ?B ?I ?G ?P ?I ?C ?T ?U ?R ?E/i); if (m) { dedans = true; const reste = l.slice(m.index + m[0].length).trim(); if (reste) res.push(reste); } continue; }
      if (!l.trim()) { if (res.length) break; continue; }
      if (!/[a-zà-ÿ]/.test(l) || /(^|\s)[A-ZÀ-Þ’ʼ'·] [A-ZÀ-Þ](\s|$)/.test(l) || /^\s*(\d+\s+)?[A-ZÀ-Þ]{5,}\s/.test(l)) break; // titre suivant : capitales, ou lettres espacées
      res.push(l.trim());
    }
    const r = res.join(" ").split(/\b(?:KEY |TODAY[’ʼ']?S )?TAKEAWAY\b/)[0].trim(); if (r.length >= 40) b.resume = r.length > 900 ? r.slice(0, 900).replace(/\s+\S*$/, "") + " …" : r;
  }
  const n = norm(texte), cites = societes().filter(s => s.nom.length >= 4 && (n.match(new RegExp(`\\b${s.nom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "g")) || []).length >= 2).map(s => s.sym);
  if (cites.length) b.tickers = [...new Set([...tab(b.tickers), ...cites])];
}
/* Extraits autour des mots trouvés, avec les mots surlignés */
function normIndex(s) { let n = "", idx = []; for (let i = 0; i < s.length; i++) for (const ch of norm(s[i])) { n += ch; idx.push(i); } return { n, idx }; }
function extraits(texte, cles, max = 2) {
  if (!texte || !cles.length) return [];
  let N = TXT.cache.get(texte); if (!N) { N = normIndex(texte); TXT.cache.set(texte, N); if (TXT.cache.size > 400) TXT.cache.delete(TXT.cache.keys().next().value); }
  const pos = []; cles.forEach(c => { let i = -1; while ((i = N.n.indexOf(c, i + 1)) >= 0) pos.push([i, i + c.length]); });
  pos.sort((a, b) => a[0] - b[0]); const res = []; let fin = -1;
  for (const [a] of pos) {
    if (res.length >= max) break; if (a < fin) continue;
    const o = N.idx[a], ligne = texte.lastIndexOf("\n", o) + 1, deb = o - ligne <= 150 ? ligne : texte.indexOf(" ", o - 120) + 1, stop = Math.min(texte.length, o + 180); fin = a + 300;
    let morceau = esc(texte.slice(deb, stop).replace(/\s+/g, " ").trim());
    const motif = new RegExp(cles.map(c => c.split("").map(ch => ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\u0300-\\u036f]?").join("")).join("|"), "gi");
    morceau = morceau.normalize("NFD").replace(motif, x => `<mark>${x}</mark>`).normalize("NFC");
    res.push(`${deb > 0 ? "… " : ""}${morceau}${stop < texte.length ? " …" : ""}`);
  }
  return res;
}
RENDU.bibliotheque = () => {
  const B = tab(D["morning-brief"]?.briefs), v = $("#v-bibliotheque"), uniq = k => [...new Set(B.flatMap(b => tab(b[k])))].sort();
  const sel = (k, l, opts) => `<label class="champ">${l}<select data-fb="${k}"><option value="">Tous</option>${opts.map(o => `<option ${filtreB[k] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`;
  v.innerHTML = `<header><div class="sur">Bibliothèque · morning brief</div><h1>Les briefs</h1><p>Cherche un mot, une société ou un thème : la recherche lit le texte complet de chaque brief et te montre les passages qui en parlent.</p>${boutonsClaude("bibliotheque")}</header>${bandeau("morning-brief")}
    <div class="rang" style="margin-bottom:14px"><button class="btn plein" data-act="bPdfJour">Ajouter le PDF du jour</button><button class="btn" data-act="triChoisir" data-accept="application/pdf">Déposer plusieurs PDF</button><button class="btn" data-act="bEditer">Ajouter un brief à la main</button><span class="doux petit">${B.some(b => b.date === isoJour(new Date())) ? "Le brief d'aujourd'hui est en ligne (un nouvel envoi le remplace)." : "Pas encore de brief pour aujourd'hui."}</span></div>
    ${astuceDepot("Les PDF glissés ici deviennent des briefs, datés d'après leur nom.")}
    <div class="carte" style="margin-bottom:18px"><label class="champ">Rechercher dans les briefs<input type="search" data-fb="q" value="${esc(filtreB.q)}" placeholder="nvidia, BCE, pétrole, inflation…"></label>
    <div class="meta" style="margin-bottom:0"><label class="champ">Du<input type="date" data-fb="du" value="${esc(filtreB.du)}"></label><label class="champ">Au<input type="date" data-fb="au" value="${esc(filtreB.au)}"></label>${sel("tag", "Tag", uniq("tags"))}${sel("ticker", "Société", uniq("tickers"))}${sel("theme", "Thème", uniq("themes"))}<label class="champ">Ordre<select data-fb="tri"><option value="date" ${filtreB.tri !== "mentions" ? "selected" : ""}>Plus récents d'abord</option><option value="mentions" ${filtreB.tri === "mentions" ? "selected" : ""}>Plus de mentions d'abord</option></select></label></div></div>
    <div id="b-index"></div><div id="res-b"></div>`;
  const lister = () => {
    const mots = jetons(filtreB.q), V = mots.map(variantes), zone = $("#res-b"); if (!zone) return;
    if (mots.length && !TXT.donnees) { zone.innerHTML = `<p class="doux petit"><span class="tourne" aria-hidden="true"></span>Lecture du texte des briefs…</p>`; chargerTextes().then(() => { if ($("#res-b") === zone) lister(); }); return; }
    const res = B.map(b => {
      const meta = norm([b.titre, b.resume, tab(b.tags).join(" "), tab(b.tickers).join(" "), tab(b.themes).join(" "), b.texte_indexe].join(" ")), corps = norm(texteBrief(b));
      const ok = V.every(vs => vs.some(x => meta.includes(x) || corps.includes(x))), n = mots.length ? V.flat().reduce((s, x) => s + compter(corps, x), 0) : 0;
      return { b, ok, n };
    }).filter(({ b, ok }) => ok && (!filtreB.du || b.date >= filtreB.du) && (!filtreB.au || b.date <= filtreB.au) && (!filtreB.tag || tab(b.tags).includes(filtreB.tag)) && (!filtreB.ticker || tab(b.tickers).includes(filtreB.ticker)) && (!filtreB.theme || tab(b.themes).includes(filtreB.theme)))
      .sort((x, y) => (filtreB.tri === "mentions" && mots.length ? y.n - x.n : 0) || String(y.b.date).localeCompare(String(x.b.date)));
    zone.innerHTML = !B.length ? `<div class="vide"><b>La bibliothèque est vide</b>Clique sur « Ajouter le PDF du jour » et choisis ton fichier : il est rangé dans ton dépôt privé et apparaît ici.</div>` : !res.length ? `<div class="vide"><b>Aucun brief ne correspond</b>${mots.length ? "Aucun brief ne contient ces mots. Essaie un autre mot ou retire un filtre." : "Élargis la recherche ou retire un filtre."}</div>`
      : `<p class="doux petit">${res.length} brief${res.length > 1 ? "s" : ""}${mots.length ? ` · ${res.reduce((s, r) => s + r.n, 0)} mention${res.reduce((s, r) => s + r.n, 0) > 1 ? "s" : ""} dans le texte` : ""}</p><div class="grille" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${res.map(({ b, n }) => {
        const ex = mots.length ? extraits(texteBrief(b), V.flat(), 2) : [];
        return `<article class="carte"><div class="rang" style="justify-content:space-between"><span class="sur">${esc(fDate(b.date))}${tab(b.themes).length ? " · " + esc(b.themes.join(", ")) : ""}</span>${n ? `<span class="puce or">${n} mention${n > 1 ? "s" : ""}</span>` : ""}</div><h3 style="margin:6px 0 8px">${esc(b.titre)}</h3>${ex.length ? `<div class="extraits">${ex.map(e => `<p>${e}</p>`).join("")}</div>` : `<p class="petit" style="white-space:pre-line;color:var(--encre2);display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden">${esc(b.resume)}</p>`}<div class="rang" style="margin:10px 0">${tab(b.tags).map(t => `<span class="puce">${esc(t)}</span>`).join("")}${tab(b.tickers).slice(0, 8).map(t => `<button class="puce or" data-act="bTicker" data-t="${esc(t)}" title="Voir les briefs qui citent ${esc(t)}">${esc(t)}</button>`).join("")}</div><div class="rang">${b.fichier_pdf ? (GH.pret ? `<button class="btn mini plein" data-act="docOuvrir" data-p="${esc(cheminPdf(b))}">Ouvrir le PDF</button>` : `<a class="btn mini plein" href="pdf/${encodeURIComponent(b.fichier_pdf)}" target="_blank" rel="noopener">Ouvrir le PDF</a>`) : '<span class="doux petit">Pas de PDF associé</span>'}<button class="btn mini" data-act="bEditer" data-id="${esc(b.id)}">Modifier</button></div></article>`;
      }).join("")}</div>`;
  };
  // Briefs dont le texte n'est pas encore lu : proposition de les indexer
  const signaler = () => { const z = $("#b-index"); if (!z || !GH.pret) return; const sans = B.filter(b => b.fichier_pdf && !texteBrief(b)); z.innerHTML = sans.length ? `<div class="bandeau"><span>${sans.length} brief${sans.length > 1 ? "s ne sont" : " n'est"} pas encore lisible${sans.length > 1 ? "s" : ""} par la recherche.</span><button class="btn mini plein" data-act="bIndexer">Lire leur texte</button></div>` : ""; };
  $$("[data-fb]", v).forEach(i => i.oninput = () => { filtreB[i.dataset.fb] = i.value; lister(); });
  lister(); if (GH.pret) chargerTextes().then(signaler);
};
async function indexerBriefs(L, surProgres = () => {}) { // L : [{ b, buf? }] ; lit le texte, l'enregistre, complète résumé et sociétés
  const ajouts = {}; let k = 0, erreurs = 0;
  for (const { b, buf } of L) {
    try { const donnees = buf ? (buf.arrayBuffer ? await buf.arrayBuffer() : buf) : await (await GH.api(GH.u(cheminPdf(b)) + GH.ref(), { brut: true })).arrayBuffer(), texte = await texteDuPdf(donnees); if (texte) { ajouts[cheminPdf(b)] = { date: b.date, texte }; enrichirBrief(b, texte); } } catch { erreurs++; }
    surProgres(++k);
  }
  if (Object.keys(ajouts).length) { await enregistrerTextes(ajouts); await sauver("morning-brief"); }
  return { lus: Object.keys(ajouts).length, erreurs };
}
ACT.bIndexer = async (d, btn) => {
  const sans = tab(D["morning-brief"].briefs).filter(b => b.fichier_pdf && !texteBrief(b)); btn.disabled = true;
  try { const r = await indexerBriefs(sans.map(b => ({ b })), k => { btn.textContent = `Lecture ${k} sur ${sans.length}…`; }); toast(`${r.lus} brief${r.lus > 1 ? "s" : ""} ajouté${r.lus > 1 ? "s" : ""} à la recherche${r.erreurs ? ` (${r.erreurs} illisible${r.erreurs > 1 ? "s" : ""})` : ""}`); }
  catch (e) { alert("Lecture impossible : " + e.message); }
  RENDU.bibliotheque();
};
ACT.bTicker = d => { filtreB.ticker = d.t; filtreB.q = ""; RENDU.bibliotheque(); };
/* Les PDF envoyés par « Ajouter le PDF du jour » sont dans documents/briefs/ (chemin complet) ; les anciens dans pdf/ (nom seul) */
const cheminPdf = b => String(b.fichier_pdf).includes("/") ? b.fichier_pdf : "pdf/" + b.fichier_pdf;
ACT.bPdfJour = () => {
  if (!GH.pret) return toast("Connecte ton dépôt privé pour envoyer le PDF");
  choisirFichiers(async F => {
    const f = F[0], jour = isoJour(new Date()), L = D["morning-brief"].briefs ??= [];
    if (ext(f.name) !== "pdf") return alert("Choisis un fichier PDF.");
    try {
      toast("Envoi du PDF…");
      const chemin = await televerser(new File([f], `${jour}.pdf`, { type: "application/pdf" }), "documents/briefs"), b = L.find(x => x.date === jour);
      if (b) b.fichier_pdf = chemin; else L.push({ id: uid("b-"), titre: `Morning brief du ${fDate(jour)}`, date: jour, tags: [], tickers: [], themes: [], resume: "", fichier_pdf: chemin, texte_indexe: "" });
      try { toast("Lecture du texte pour la recherche…"); await indexerBriefs([{ b: b || L[L.length - 1], buf: await f.arrayBuffer() }]); } catch {} // la recherche dans le texte est un plus : un échec ne bloque pas l'envoi
      DOCS.items = null; await sauver("morning-brief"); RENDU.bibliotheque(); toast(b ? "PDF du jour remplacé" : "Brief du jour ajouté");
    } catch (e) { alert("Envoi impossible : " + e.message); }
  }, "application/pdf");
};
ACT.bEditer = d => {
  const L = D["morning-brief"].briefs ??= [], b = L.find(x => x.id === d.id), neuf = !b;
  formulaire(neuf ? "Nouveau brief" : "Modifier le brief", [{ k: "titre", l: "Titre" }, { k: "date", l: "Date", t: "date" }, { k: "themes", l: "Thèmes", t: "tags" }, { k: "tags", l: "Tags", t: "tags" }, { k: "tickers", l: "Tickers", t: "tags" }, { k: "resume", l: "Résumé (3 à 5 lignes)", t: "zone", h: 120 }, { k: "texte_indexe", l: "Texte complet (facultatif, pour la recherche)", t: "zone", h: 90 }, ...(GH.pret ? [{ k: "_pdf", l: neuf ? "Fichier PDF" : "Remplacer le PDF (facultatif)", t: "fichier", accept: "application/pdf" }] : [])],
    b || { id: uid("b-"), titre: "", date: AUJ(), tags: [], tickers: [], themes: [], resume: "", fichier_pdf: "", texte_indexe: "" }, async r => {
      if (!r.titre) return; const f = (r._pdf || [])[0]; delete r._pdf;
      if (f) { try { toast("Envoi du PDF…"); const renomme = new File([f], f.name.startsWith(r.date) ? nomSur(f.name) : `${r.date}_${nomSur(f.name)}`, { type: f.type }); r.fichier_pdf = (await televerser(renomme, "pdf")).split("/").pop(); } catch (e) { return alert(e.message); } }
      if (neuf) L.push(r); else Object.assign(b, r); await sauver("morning-brief"); RENDU.bibliotheque(); toast("Brief enregistré");
    }, neuf ? null : async () => { D["morning-brief"].briefs = L.filter(x => x.id !== b.id); await sauver("morning-brief"); RENDU.bibliotheque(); });
};

/* ============================================================
   12. Base de cours
   ============================================================ */
const filtreC = { q: "", origine: "", id: null, onglet: "documents", dossier: "", dossierCours: null, qDoc: "", ouvert: false };
const origines = () => [`fourni par ${ecole() || "l'école"}`, "créé par Claude", "mes notes"]; // le premier suit l'école du profil
const coursTous = () => tab(D.courses?.cours);
async function majCours() { await sauver("courses"); RENDU.cours(); }
RENDU.cours = () => {
  const C = coursTous(), v = $("#v-cours"), mots = jetons(filtreC.q);
  const foin = c => norm([c.nom, c.resume, c.professeur, tab(c.tags).join(" "), tab(c.notes).map(n => n.titre + " " + n.contenu + " " + tab(n.tags).join(" ")).join(" "), tab(c.documents).map(d => d.titre).join(" ")].join(" "));
  const liste = C.filter(c => mots.every(m => foin(c).includes(m)) && (!filtreC.origine || [...tab(c.notes), ...tab(c.documents)].some(x => x.origine === filtreC.origine)));
  const c = liste.find(x => x.id === filtreC.id) || liste[0], tel = petitEcran(), detailSeul = tel && filtreC.ouvert && c;
  const origine = o => `<span class="puce ${o === "créé par Claude" ? "or" : ""}">${esc(o || "origine inconnue")}</span>`;
  const jx = c?.examen?.date ? -joursDepuis(c.examen.date) : null, ong = filtreC.onglet === "infos" ? "infos" : "documents";
  const groupes = [["en cours", "En cours"], ["à venir", "À venir"], ["terminé", "Terminés"]];
  const carteCours = x => { const n = (ARBRE.items || []).filter(f => f.path.startsWith(`documents/cours/${x.id}/`)).length || tab(x.documents).length, ex = x.examen?.date && x.examen.date >= isoJour(new Date()) ? -joursDepuis(x.examen.date) : null;
    return `<button class="carte c-item" aria-current="${!tel && x.id === c?.id}" data-act="cChoisir" data-id="${esc(x.id)}"><h3>${esc(x.nom)}</h3><span class="doux petit">${n} document${n > 1 ? "s" : ""} · ${tab(x.notes).length} note${tab(x.notes).length > 1 ? "s" : ""}${ex != null ? ` · <b style="color:var(--or)">examen J-${ex}</b>` : ""}</span></button>`; };
  const colonne = `${groupes.map(([s, l]) => { const g = liste.filter(x => (x.statut || "en cours") === s); return g.length ? `<div class="sur" style="margin:4px 0 8px">${l}</div>${g.map(carteCours).join("")}` : ""; }).join("")}${liste.filter(x => !groupes.some(([s]) => s === (x.statut || "en cours"))).map(carteCours).join("")}
    <button class="btn" style="width:100%;margin-top:4px" data-act="cEditer">+ Ajouter un cours</button>
    ${GH.pret ? `<button class="btn" style="width:100%;margin-top:8px" data-act="cATrier">Fichiers à trier</button>` : ""}`;
  const detail = c ? `<article class="carte c-detail">${tel ? `<button class="btn mini" data-act="cRetour" style="margin-bottom:12px">‹ Tous les cours</button>` : ""}
      <div class="rang" style="justify-content:space-between"><span class="puce">${esc(c.statut || "statut non renseigné")}</span><span class="rang">${c.liens?.projet_claude ? `<a class="btn mini plein" href="${esc(c.liens.projet_claude)}" target="_blank" rel="noopener"${attrApp(c.liens.projet_claude)}>Ouvrir le projet Claude</a>` : ""}<button class="btn mini" data-act="cEditer" data-id="${esc(c.id)}">Modifier</button></span></div>
      <h2 style="font-size:26px;margin-top:12px">${esc(c.nom)}</h2>
      <p class="doux petit">${esc(c.programme || "")}${c.examen?.date ? ` · examen le ${esc(fDate(c.examen.date))}${c.examen.heure ? " à " + esc(c.examen.heure) : ""}${jx > 0 ? ` <b style="color:var(--or)">J-${jx}</b>` : jx === 0 ? " <b>aujourd'hui</b>" : ""}` : ""}</p>
      <div class="seg c-onglets" role="tablist" aria-label="Partie du cours"><button role="tab" aria-selected="${ong === "documents"}" aria-pressed="${ong === "documents"}" data-act="cOnglet" data-o="documents">Documents</button><button role="tab" aria-selected="${ong === "infos"}" aria-pressed="${ong === "infos"}" data-act="cOnglet" data-o="infos">Infos et notes</button></div>
      ${ong === "documents" ? `<div id="c-explorateur"><p class="doux">Chargement des documents…</p></div>` : `
      <div class="meta"><div><span class="sur">Sessions</span>${esc(c.sessions || "n.d.")}</div><div><span class="sur">Professeur</span>${esc(c.professeur || "non renseigné")}</div><div><span class="sur">Évaluation</span>${esc(c.evaluation || "non renseignée")}</div><div><span class="sur">Examen</span>${c.examen?.date ? `${esc(fDate(c.examen.date))}${jx > 0 ? ` <b style="color:var(--or)">J-${jx}</b>` : jx === 0 ? " <b>aujourd'hui</b>" : " (passé)"}` : "date non renseignée"}<br><span class="doux petit">${esc(c.examen?.format || "")}</span></div></div>
      ${c.resume ? `<p>${esc(c.resume)}</p>` : ""}
      <div class="rang" style="justify-content:space-between;margin-top:18px"><h3>Notes et fiches</h3><button class="btn mini" data-act="cNote" data-c="${esc(c.id)}">Ajouter une note</button></div>
      ${tab(c.notes).length ? c.notes.map(n => `<details class="note" ${mots.length && mots.every(m => norm(n.titre + n.contenu).includes(m)) ? "open" : ""}><summary>${esc(n.titre)} <span class="doux petit">· ${esc(fDate(n.date))}</span></summary><div class="rang" style="margin-top:8px">${origine(n.origine)}${tab(n.tags).map(t => `<span class="puce">${esc(t)}</span>`).join("")}</div><pre>${esc(n.contenu)}</pre><div class="rang"><button class="btn mini" data-act="cNote" data-c="${esc(c.id)}" data-id="${esc(n.id)}">Modifier</button><button class="btn mini" data-act="cCopier" data-c="${esc(c.id)}" data-id="${esc(n.id)}">Copier le texte</button></div></details>`).join("") : `<p class="doux petit">Aucune note pour ce cours.</p>`}
      <div class="rang" style="justify-content:space-between;margin-top:22px"><h3>Liens et références</h3><button class="btn mini" data-act="cDoc" data-c="${esc(c.id)}">Ajouter un lien</button></div>
      ${tab(c.documents).filter(d => !d.fichier || /^https?:/.test(d.fichier)).length ? `<ul class="liste">${c.documents.filter(d => !d.fichier || /^https?:/.test(d.fichier)).map(d => `<li>${d.fichier ? `<a href="${esc(d.fichier)}" target="_blank" rel="noopener">${esc(d.titre)}</a>` : esc(d.titre)} <button class="btn mini" data-act="cDoc" data-c="${esc(c.id)}" data-id="${esc(d.id)}">Modifier</button></li>`).join("")}</ul>` : `<p class="doux petit">Les fichiers déposés sont dans l'onglet Documents. Ici, les liens externes (Drive, sites).</p>`}`}
    </article>` : "";
  v.innerHTML = `<header><div class="sur">Base de cours${ecole() ? " · " + esc(ecole()) : ""}</div><h1>Les cours</h1><p>Chaque cours a ses documents rangés en dossiers, ses infos d'examen et ses notes.</p>${boutonsClaude("cours")}</header>${bandeau("courses")}
    ${detailSeul ? "" : `<div class="rang" style="margin-bottom:16px"><input class="saisie" style="max-width:340px" type="search" id="q-cours" value="${esc(filtreC.q)}" placeholder="Chercher un cours ou une note" aria-label="Recherche dans les cours"></div>`}
    ${!C.length ? `<div class="vide"><b>Aucun cours enregistré</b>Ajoute ton premier cours pour commencer la base.<br><br><button class="btn plein" data-act="cEditer">Ajouter un cours</button></div>` : !liste.length ? `<div class="vide"><b>Aucun cours ne correspond</b>Modifie la recherche.</div>` : tel ? (detailSeul ? detail : colonne) : `<div class="deux"><div>${colonne}</div>${detail}</div>`}`;
  const q = $("#q-cours"); if (q) q.oninput = e => { filtreC.q = e.target.value; const p = e.target.selectionStart; RENDU.cours(); const i = $("#q-cours"); i.focus(); i.setSelectionRange(p, p); };
  if (c && ong === "documents" && $("#c-explorateur")) explorateurCours(c);
  if (GH.pret && !ARBRE.items) arbre().then(() => { if (S.vue === "cours" && !filtreC.recharge) { filtreC.recharge = true; RENDU.cours(); filtreC.recharge = false; } }).catch(() => {});
};

/* ============================================================
   12 ter. Mes sites : les fiches de type « site » (logo, adresse,
   code source), en grand, pour les ouvrir d'un geste.
   ============================================================ */
const sitesTous = () => projets().filter(p => p.type === "site");
const adresseCourte = u => String(u || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
RENDU.sites = () => {
  const L = sitesTous(), v = $("#v-sites");
  const carte = p => { const L2 = p.liens || {}, c = couleurDe(p);
    return `<article class="carte site-carte" style="--c:${esc(c)}">
      <div class="site-logo">${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.nom)}" data-erreur="vider">` : tuile(p, "grande")}</div>
      <div class="site-corps"><div class="rang" style="justify-content:space-between;gap:8px"><h2 translate="no">${esc(p.nom)}</h2>${p.statut ? `<span class="puce">${esc(p.statut)}</span>` : ""}</div>
        ${L2.site ? `<a class="site-adresse mono" href="${esc(L2.site)}" target="_blank" rel="noopener" translate="no">${esc(adresseCourte(L2.site))}</a>` : `<span class="doux petit">Adresse non renseignée</span>`}
        ${p.objectif || p.resume ? `<p class="site-texte">${esc(p.objectif || p.resume)}</p>` : ""}
        <div class="rang" style="gap:8px;margin-top:auto">${L2.site ? `<a class="btn plein" href="${esc(L2.site)}" target="_blank" rel="noopener">Ouvrir le site</a>` : ""}${L2.depot ? `<a class="btn" href="${esc(L2.depot)}" target="_blank" rel="noopener">Code source</a>` : ""}<button class="btn" data-act="fiche" data-id="${esc(p.id)}">Voir la fiche</button></div>
        ${p.derniere_maj ? `<span class="doux petit">${esc(`Dernière mise à jour : ${fDate(p.derniere_maj)}`)}</span>` : ""}</div></article>`; };
  v.innerHTML = `<header><div class="sur">Mes sites · liens et logos</div><h1>Mes sites</h1><p>Tes sites en ligne, avec leur adresse et leur code source. Un site, c'est une fiche de type « site » : ses liens et son logo se modifient dans la fiche.</p></header>${bandeau("projects")}
    ${L.length ? `<div class="sites-grille">${L.map(carte).join("")}</div>` : `<div class="vide"><b>Aucun site pour l'instant</b>Ajoute une fiche de type « site » avec son adresse et, si tu veux, son logo.</div>`}
    <div class="rang" style="margin-top:16px"><button class="btn" data-act="editerFiche" data-type="site">Ajouter un site</button></div>`;
};
/* Vues que le profil masque (dans data/profil.json : "vues_masquees") : appliquées une fois sur chaque appareil,
   on peut les réafficher dans Réglages › Vues. Dans la barre du téléphone, une vue masquée laisse sa place à « Mes sites ». */
function appliquerVuesProfil() {
  const M = tab(PROFIL().vues_masquees), faites = tab(R.vuesProfil), neuves = M.filter(x => !faites.includes(x) && VUES.some(v => v.id === x));
  if (!neuves.length) return;
  R.masquees = [...new Set([...R.masquees, ...neuves])]; R.vuesProfil = [...faites, ...neuves];
  R.onglets = tab(R.onglets).map(o => neuves.includes(o) ? (tab(R.onglets).includes("sites") ? null : "sites") : o).filter(Boolean);
  sauverReglages();
}

/* ---------- Fichiers du dépôt : l'arborescence complète en une seule requête (API « git trees ») ---------- */
const ARBRE = { items: null, promesse: null };
const lireArbre = ref => GH.api(`git/trees/${encodeURIComponent(ref)}?recursive=1`).then(r => r.json()).then(j => tab(j.tree).filter(x => x.type === "blob").map(x => ({ path: x.path, sha: x.sha, size: x.size })));
function arbre(forcer) {
  if (forcer) ARBRE.items = null;
  if (ARBRE.items) return Promise.resolve(ARBRE.items);
  if (!GH.pret) return Promise.resolve([]);
  return ARBRE.promesse ??= lireArbre(GH.cfg.branche || "main").then(L => { ARBRE.promesse = null; return ARBRE.items = L; })
    .catch(e => { ARBRE.promesse = null; throw e; });
}
const invaliderArbre = () => { ARBRE.items = null; DOCS.items = null; };
/* Un enregistrement qui ajoute, déplace ou supprime plusieurs fichiers d'un coup (sha null : suppression). entrees peut être
   une fonction : elle reçoit l'arbre exact dont part cet essai, et décide dessus. Si un autre appareil écrit entre-temps,
   l'essai est refusé et tout est redécidé : on ne recouvre jamais ce qu'il vient de ranger. */
async function commitArbre(entrees, message) {
  const br = GH.cfg.branche || "main";
  for (let essai = 0; essai < 4; essai++) {
    const tete = (await (await GH.api("git/ref/heads/" + br)).json()).object.sha, base = (await (await GH.api("git/commits/" + tete)).json()).tree.sha;
    const L = typeof entrees === "function" ? await entrees(base) : entrees; if (!L.length) return;
    const arbreN = (await (await GH.api("git/trees", { methode: "POST", corps: { base_tree: base, tree: L.map(e => ({ path: e.path, mode: "100644", type: "blob", sha: e.sha })) } })).json()).sha;
    const commit = (await (await GH.api("git/commits", { methode: "POST", corps: { message: typeof message === "function" ? message() : message, tree: arbreN, parents: [tete] } })).json()).sha;
    try { await GH.api("git/refs/heads/" + br, { methode: "PATCH", corps: { sha: commit, force: false } }); return; }
    catch (e) { if (![409, 422].includes(e.status)) throw e; await attendre(1200); }
  }
  throw new Error("Le dépôt a changé pendant l'opération : réessaie");
}
const ICONE_EXT = { pdf: ["PDF", "#B2452F"], ppt: ["PPT", "#C0692B"], pptx: ["PPT", "#C0692B"], key: ["KEY", "#C0692B"], doc: ["DOC", "#2B5FA8"], docx: ["DOC", "#2B5FA8"], md: ["MD", "#55627A"], txt: ["TXT", "#55627A"], xls: ["XLS", "#28734F"], xlsx: ["XLS", "#28734F"], xlsm: ["XLS", "#28734F"], csv: ["CSV", "#28734F"], py: ["PY", "#6B4FA0"], jl: ["JL", "#6B4FA0"], ipynb: ["NB", "#6B4FA0"], html: ["WEB", "#2E7D9A"], png: ["IMG", "#8A4F9E"], jpg: ["IMG", "#8A4F9E"], jpeg: ["IMG", "#8A4F9E"], zip: ["ZIP", "#857F70"] };
const pastilleExt = n => { const [t, c] = ICONE_EXT[ext(n)] || [(ext(n) || "?").slice(0, 4).toUpperCase(), "#857F70"]; return `<span class="f-ext" style="--c:${c}">${esc(t)}</span>`; };
/* Contenu d'un dossier : sous-dossiers (avec leur nombre de fichiers) et fichiers */
function contenuDossier(items, base) {
  const pre = base ? base + "/" : "", dossiers = new Map(), fichiers = [];
  items.forEach(f => { if (!f.path.startsWith(pre)) return; const reste = f.path.slice(pre.length), i = reste.indexOf("/"); if (i < 0) fichiers.push(f); else { const d = reste.slice(0, i); dossiers.set(d, (dossiers.get(d) || 0) + 1); } });
  return { dossiers: [...dossiers].sort((a, b) => a[0].localeCompare(b[0], "fr", { numeric: true })), fichiers: fichiers.sort((a, b) => a.path.localeCompare(b.path, "fr", { numeric: true })) };
}
const ligneFichier = (f, montrerChemin, base = "") => { const nom = f.path.split("/").pop(); return `<div class="f-ligne"><button class="f-ouvrir" data-act="docOuvrir" data-p="${esc(f.path)}" title="Ouvrir ${esc(nom)}">${pastilleExt(nom)}<span class="f-nom"><b>${esc(nom)}</b><span class="doux">${montrerChemin ? esc(f.path.slice(base.length + 1, -nom.length - 1) || "racine") + " · " : ""}${fTaille(f.size || 0)}</span></span></button><button class="btn mini f-plus" data-act="fMenu" data-p="${esc(f.path)}" aria-label="Actions sur ${esc(nom)}">⋯</button></div>`; };
const ligneDossier = (nom, n, chemin, act = "cDossier") => `<div class="f-ligne"><button class="f-ouvrir" data-act="${act}" data-p="${esc(chemin)}"><span class="f-dossier" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 6h7l2 2h9v11H3z"/></svg></span><span class="f-nom"><b>${esc(nom)}</b><span class="doux">${n == null ? "Dossier" : `${n} fichier${n > 1 ? "s" : ""}`}</span></span><span class="doux" aria-hidden="true">›</span></button><button class="btn mini f-plus" data-act="fMenuDossier" data-p="${esc(chemin)}" aria-label="Actions sur le dossier ${esc(nom)}">⋯</button></div>`;
async function explorateurCours(c) {
  const z = $("#c-explorateur"); if (!z) return;
  if (!GH.pret) { z.innerHTML = `<p class="doux">Connecte ton dépôt privé pour voir les documents.</p>`; return; }
  let items; try { items = await arbre(); } catch (e) { z.innerHTML = `<div class="vide"><b>Lecture impossible</b>${esc(e.message)}.</div>`; return; }
  if (!$("#c-explorateur")) return;
  const base = `documents/cours/${c.id}`, tous = items.filter(f => f.path.startsWith(base + "/")), rel = filtreC.dossier && filtreC.dossierCours === c.id ? filtreC.dossier : "", ici = rel ? `${base}/${rel}` : base;
  const { dossiers, fichiers } = contenuDossier(tous, ici), mots = jetons(filtreC.qDoc || ""), parts = rel ? rel.split("/") : [];
  const trouves = mots.length ? tous.filter(f => mots.every(m => norm(f.path.slice(base.length)).includes(m))) : null;
  z.innerHTML = `<div class="rang f-barre"><nav class="rang f-fil" aria-label="Dossier courant"><button class="puce" data-act="cDossier" data-p="">Tous les documents</button>${parts.map((p, i) => `<span class="doux">/</span><button class="puce" data-act="cDossier" data-p="${esc(parts.slice(0, i + 1).join("/"))}">${esc(p)}</button>`).join("")}</nav></div>
    <div class="rang" style="margin:10px 0 12px"><input class="saisie" style="max-width:260px" type="search" id="c-qdoc" placeholder="Chercher un fichier" aria-label="Chercher un fichier dans ce cours" value="${esc(filtreC.qDoc || "")}"><button class="btn plein" data-act="cDeposer" data-c="${esc(c.id)}">Déposer ici</button><button class="btn" data-act="cNouveauDossier" data-c="${esc(c.id)}">Nouveau dossier</button></div>
    ${trouves ? (trouves.length ? `<p class="doux petit">${trouves.length} fichier${trouves.length > 1 ? "s" : ""}</p><div class="f-liste">${trouves.map(f => ligneFichier(f, true, base)).join("")}</div>` : `<p class="doux">Aucun fichier ne correspond.</p>`)
      : (dossiers.length || fichiers.length ? `<div class="f-liste">${rel ? `<div class="f-ligne"><button class="f-ouvrir" data-act="cDossier" data-p="${esc(parts.slice(0, -1).join("/"))}"><span class="f-dossier" aria-hidden="true">‹</span><span class="f-nom"><b>Dossier parent</b></span></button></div>` : ""}${dossiers.map(([d, n]) => ligneDossier(d, n, rel ? `${rel}/${d}` : d)).join("")}${fichiers.map(f => ligneFichier(f, false)).join("")}</div>`
        : `<div class="vide"><b>${rel ? "Dossier vide" : "Pas encore de document"}</b>${rel ? "Dépose un fichier pour créer ce dossier." : "Dépose des fichiers, ou glisse un dossier entier dans la fenêtre."}</div>`)}
    <p class="doux petit" style="margin-top:10px">${tous.length} fichier${tous.length > 1 ? "s" : ""} dans ce cours. Le bouton ⋯ d'un fichier permet de le déplacer (dans un autre dossier ou un autre cours) ou de le supprimer.</p>`;
  const q = $("#c-qdoc"); q.oninput = () => { filtreC.qDoc = q.value; const p = q.selectionStart; explorateurCours(c).then(() => { const i = $("#c-qdoc"); if (i) { i.focus(); i.setSelectionRange(p, p); } }); };
}
/* Dépôt dans le dossier ouvert, puis inscription des fichiers dans la base de cours */
async function deposerDans(F, dossier, surFin) {
  const L = F.filter(fichierUtile).map(f => ({ f, chemin: `${dossier}/${(f.webkitRelativePath || "").split("/").slice(0, -1).map(nomSur).filter(Boolean).join("/")}${f.webkitRelativePath && f.webkitRelativePath.includes("/") ? "/" : ""}${nomSur(f.name)}`.replace(/\/+/g, "/") })).filter(x => x.f.size <= TAILLE_MAX);
  if (!L.length) return toast("Aucun fichier à envoyer (50 Mo au plus par fichier)");
  try { await envoyerLot(L, n => toast(`Envoi ${n} sur ${L.length}…`)); }
  catch (e) { if ([0, 401].includes(e.status)) return alert("Envoi impossible : " + e.message); for (const [i, x] of L.entries()) { toast(`Envoi ${i + 1} sur ${L.length}…`); try { await televerser(new File([x.f], x.chemin.split("/").pop()), x.chemin.split("/").slice(0, -1).join("/")); x.sha = "ok"; } catch {} } }
  inscrireCours(L.filter(x => x.sha).map(x => ({ chemin: x.chemin, nom: x.f.name })));
  invaliderArbre(); toast(`${L.filter(x => x.sha).length} fichier${L.length > 1 ? "s" : ""} déposé${L.length > 1 ? "s" : ""}`); surFin?.();
}
/* Tout fichier rangé sous documents/cours/<cours>/ est inscrit dans ce cours (type deviné d'après le nom) */
function inscrireCours(L, sansSauver) {
  let n = 0; const auj = AUJ();
  L.forEach(({ chemin, nom }) => { const m = chemin.match(/^documents\/cours\/([^/]+)\//), c = m && coursTous().find(x => x.id === m[1]); if (!c) return; c.documents = tab(c.documents).filter(o => o.fichier !== chemin); c.documents.push({ id: uid("d-"), titre: sansExt(nom || chemin.split("/").pop()), type: typeDoc(nom || chemin), origine: origines()[0], date: auj, fichier: chemin }); c.derniere_maj = auj; n++; });
  if (n && !sansSauver) sauver("courses");
  return n;
}
/* Déplacer (ou renommer) des fichiers : un seul enregistrement, puis mise à jour des index (cours, briefs) */
async function deplacer(paires, message) { // paires : [{ de, vers, sha }]
  await commitArbre([...paires.map(p => ({ path: p.vers, sha: p.sha })), ...paires.map(p => ({ path: p.de, sha: null }))], message);
  const auj = AUJ();
  paires.forEach(({ de, vers }) => {
    let doc = null;
    coursTous().forEach(c => { const d = tab(c.documents).find(o => o.fichier === de); if (d) { doc = d; c.documents = c.documents.filter(o => o !== d); c.derniere_maj = auj; } });
    const m = vers.match(/^documents\/cours\/([^/]+)\//), c = m && coursTous().find(x => x.id === m[1]);
    if (c) { (c.documents ??= []).push({ ...(doc || { id: uid("d-"), titre: sansExt(vers.split("/").pop()), type: typeDoc(vers), origine: origines()[0], date: auj }), fichier: vers }); c.derniere_maj = auj; }
    tab(D["morning-brief"]?.briefs).forEach(b => { if (cheminPdf(b) === de) b.fichier_pdf = vers; });
  });
  sauver("courses"); if (paires.some(p => /documents\/briefs\//.test(p.de))) sauver("morning-brief");
  invaliderArbre();
}
/* Choix d'une destination : tous les dossiers existants, ceux des cours en tête, ou un nouveau dossier */
async function choisirDestination(titre, cheminActuel, surChoix) {
  const items = await arbre(), dlg = $("#dlg"), dossiers = new Set(["documents/à trier"]);
  coursTous().forEach(c => dossiers.add(`documents/cours/${c.id}`));
  items.forEach(f => { const p = f.path.split("/"); for (let i = 2; i < p.length; i++) { const d = p.slice(0, i).join("/"); if (d.startsWith("documents")) dossiers.add(d); } });
  const libelle = d => { const m = d.match(/^documents\/cours\/([^/]+)(.*)$/), c = m && coursTous().find(x => x.id === m[1]); return c ? `Cours · ${c.nom}${m[2] ? m[2].replace(/\//g, " › ") : ""}` : "Documents › " + d.replace(/^documents\/?/, "").replace(/\//g, " › "); };
  const L = [...dossiers].filter(d => d !== cheminActuel && !d.startsWith("documents/briefs")).sort((a, b) => (a.startsWith("documents/cours/") ? 0 : 1) - (b.startsWith("documents/cours/") ? 0 : 1) || libelle(a).localeCompare(libelle(b), "fr", { numeric: true }));
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><form method="dialog"><h2>${esc(titre)}</h2>
    <label class="champ">Vers le dossier<select id="dest-d">${L.map(d => `<option value="${esc(d)}">${esc(libelle(d))}</option>`).join("")}</select></label>
    <label class="champ">Dans un nouveau sous-dossier (facultatif)<input id="dest-n" placeholder="par exemple : Lectures"></label>
    <div class="rang" style="justify-content:flex-end"><button class="btn" type="button" id="dest-annuler">Annuler</button><button class="btn plein" type="submit">Déplacer</button></div></form>`;
  $("#dest-annuler").onclick = () => dlg.close();
  $("form", dlg).onsubmit = () => { const n = nomSur($("#dest-n").value || ""); surChoix($("#dest-d").value + (n ? "/" + n : "")); };
  dlg.showModal();
}
/* Menu d'un fichier (⋯) : ouvrir, déplacer, renommer, supprimer */
function menuFichier(chemin, surFin) {
  const f = (ARBRE.items || []).find(x => x.path === chemin), nom = chemin.split("/").pop(), dlg = $("#dlg"), dossier = chemin.split("/").slice(0, -1).join("/");
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2 style="word-break:break-word">${esc(nom)}</h2><p class="doux petit">${esc(dossier.replace(/^documents\/?/, "") || "Documents")} · ${fTaille(f?.size || 0)}</p>
    <div class="plus-liste"><button id="fm-ouvrir"><span><b>Ouvrir</b></span></button><button id="fm-dep"><span><b>Déplacer</b><span class="doux">Vers un autre dossier ou un autre cours</span></span></button><button id="fm-ren"><span><b>Renommer</b></span></button><button id="fm-sup"><span><b class="baisse">Supprimer</b></span></button></div>
    <button class="btn" style="width:100%;margin-top:12px" id="fm-fermer">Fermer</button>`;
  $("#fm-fermer").onclick = () => dlg.close();
  $("#fm-ouvrir").onclick = () => { dlg.close(); ouvrirDoc(chemin); };
  $("#fm-dep").onclick = () => { dlg.close(); setTimeout(() => choisirDestination(`Déplacer « ${nom} »`, dossier, async d => { toast("Déplacement…"); try { await deplacer([{ de: chemin, vers: `${d}/${nom}`, sha: f.sha }], `Hub : déplacement de ${nom}`); toast("Fichier déplacé"); } catch (e) { alert("Déplacement impossible : " + e.message); } surFin?.(); }), 0); };
  $("#fm-ren").onclick = async () => { const n = nomSur(prompt("Nouveau nom :", nom) || ""); if (!n || n === nom) return; dlg.close(); try { await deplacer([{ de: chemin, vers: `${dossier}/${n}`, sha: f.sha }], `Hub : ${nom} renommé`); toast("Fichier renommé"); } catch (e) { alert("Impossible : " + e.message); } surFin?.(); };
  $("#fm-sup").onclick = async () => { if (!confirm(`Supprimer définitivement « ${nom} » du dépôt ?`)) return; dlg.close(); try { await commitArbre([{ path: chemin, sha: null }], `Hub : suppression de ${nom}`); coursTous().forEach(c => { c.documents = tab(c.documents).filter(o => o.fichier !== chemin); }); sauver("courses"); invaliderArbre(); toast("Fichier supprimé"); } catch (e) { alert("Suppression impossible : " + e.message); } surFin?.(); };
  dlg.showModal();
}
function menuDossier(chemin, surFin) {
  const items = (ARBRE.items || []).filter(f => f.path.startsWith(chemin + "/")), nom = chemin.split("/").pop(), parent = chemin.split("/").slice(0, -1).join("/"), dlg = $("#dlg");
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>Dossier « ${esc(nom)} »</h2><p class="doux petit">${items.length} fichier${items.length > 1 ? "s" : ""}</p>
    <div class="plus-liste"><button id="md-dep"><span><b>Déplacer le dossier</b><span class="doux">Avec tout son contenu, vers un autre cours ou dossier</span></span></button><button id="md-ren"><span><b>Renommer</b></span></button></div>
    <button class="btn" style="width:100%;margin-top:12px" id="md-fermer">Fermer</button>`;
  $("#md-fermer").onclick = () => dlg.close();
  const bouger = async (nouveau, msg) => { toast("Déplacement…"); try { await deplacer(items.map(f => ({ de: f.path, vers: nouveau + f.path.slice(chemin.length), sha: f.sha })), msg); toast(`${items.length} fichier${items.length > 1 ? "s" : ""} déplacé${items.length > 1 ? "s" : ""}`); } catch (e) { alert("Déplacement impossible : " + e.message); } surFin?.(); };
  $("#md-dep").onclick = () => { dlg.close(); setTimeout(() => choisirDestination(`Déplacer le dossier « ${nom} »`, parent, d => bouger(`${d}/${nom}`, `Hub : dossier ${nom} déplacé`)), 0); };
  $("#md-ren").onclick = () => { const n = nomSur(prompt("Nouveau nom du dossier :", nom) || ""); if (!n || n === nom) return; dlg.close(); bouger(`${parent}/${n}`, `Hub : dossier ${nom} renommé en ${n}`); };
  dlg.showModal();
}
const coursCourant = () => coursTous().find(x => x.id === filtreC.id) || coursTous()[0];
const apresFichiers = () => { if (S.vue === "cours") arbre().then(() => RENDU.cours()); else if (S.vue === "documents") RENDU.documents(); };
Object.assign(ACT, {
  cOnglet: d => { filtreC.onglet = d.o; RENDU.cours(); },
  cRetour: () => { filtreC.ouvert = false; RENDU.cours(); },
  cDossier: d => { const c = coursCourant(); filtreC.dossier = d.p; filtreC.dossierCours = c.id; filtreC.qDoc = ""; explorateurCours(c); },
  cNouveauDossier: d => { const n = nomSur(prompt("Nom du nouveau dossier :") || ""); if (!n) return; const c = coursCourant(), rel = filtreC.dossierCours === c.id && filtreC.dossier ? filtreC.dossier + "/" + n : n; filtreC.dossier = rel; filtreC.dossierCours = c.id; explorateurCours(c); toast("Dépose un fichier pour créer ce dossier"); },
  cDeposer: d => { const c = coursTous().find(x => x.id === d.c), rel = filtreC.dossierCours === c.id ? filtreC.dossier || "" : ""; choisirFichiers(F => deposerDans(F, `documents/cours/${c.id}${rel ? "/" + rel : ""}`, apresFichiers)); },
  cATrier: () => { DOCS.chemin = "documents/à trier"; DOCS.items = null; DOCS.q = ""; location.hash = "#/documents"; },
  fMenu: d => menuFichier(d.p, apresFichiers),
  fMenuDossier: d => { const c = coursCourant(); menuDossier(`documents/cours/${c.id}/${d.p}`, apresFichiers); },
  dMenu: d => arbre().then(() => menuFichier(d.p, apresFichiers)),
  dMenuDossier: d => arbre().then(() => menuDossier(d.p, apresFichiers))
});

Object.assign(ACT, {
  cChoisir: d => { if (filtreC.id !== d.id) { filtreC.dossier = ""; filtreC.qDoc = ""; } filtreC.id = d.id; filtreC.ouvert = true; RENDU.cours(); if (petitEcran()) $("#v-cours").scrollTop = 0; },
  cEditer: d => {
    const neuf = !d.id, c = neuf ? { id: uid("c-"), nom: "", programme: "MSc Financial Markets & Investments", statut: "en cours", examen: {}, liens: {}, notes: [], documents: [], derniere_maj: AUJ() } : coursTous().find(x => x.id === d.id);
    formulaire(neuf ? "Nouveau cours" : "Modifier le cours", [{ k: "nom", l: "Nom du cours" }, { k: "professeur", l: "Professeur" }, { k: "sessions", l: "Nombre de sessions", t: "number" }, { k: "statut", l: "Statut", t: "choix", o: ["à venir", "en cours", "terminé"] }, { k: "evaluation", l: "Évaluation" }, { k: "examen.date", l: "Date de l'examen", t: "date" }, { k: "examen.format", l: "Format de l'examen" }, { k: "resume", l: "Résumé", t: "zone" }, { k: "tags", l: "Tags", t: "tags" }, { k: "liens.projet_claude", l: "URL du projet Claude", t: "url" }],
      c, r => { if (!r.nom) return; r.derniere_maj = AUJ(); if (neuf) D.courses.cours.push(r); else Object.assign(c, r); filtreC.id = r.id; majCours(); },
      neuf ? null : () => { D.courses.cours = coursTous().filter(x => x.id !== c.id); majCours(); });
  },
  cNote: d => {
    const c = coursTous().find(x => x.id === d.c), n = tab(c.notes).find(x => x.id === d.id), neuf = !n;
    formulaire(neuf ? "Nouvelle note" : "Modifier la note", [{ k: "titre", l: "Titre" }, { k: "origine", l: "Origine", t: "choix", o: origines() }, { k: "date", l: "Date", t: "date" }, { k: "tags", l: "Tags", t: "tags" }, { k: "contenu", l: "Contenu (texte, recherchable)", t: "zone", h: 240 }],
      n || { id: uid("n-"), titre: "", origine: "créé par Claude", date: AUJ(), tags: [], contenu: "" }, r => { if (!r.titre) return; c.notes ??= []; if (neuf) c.notes.push(r); else Object.assign(n, r); c.derniere_maj = AUJ(); majCours(); },
      neuf ? null : () => { c.notes = c.notes.filter(x => x.id !== n.id); majCours(); });
  },
  cDoc: d => {
    const c = coursTous().find(x => x.id === d.c), n = tab(c.documents).find(x => x.id === d.id), neuf = !n;
    formulaire(neuf ? "Nouveau document" : "Modifier le document", [{ k: "titre", l: "Titre" }, { k: "type", l: "Type", t: "choix", o: ["slides", "transcript", "lecture", "notes de cours", "exercices", "examen blanc", "projet", "autre"] }, { k: "origine", l: "Origine", t: "choix", o: origines() }, { k: "date", l: "Date", t: "date" }, { k: "fichier", l: "Chemin ou lien du fichier (laisser vide si non déposé)" }],
      n || { id: uid("d-"), titre: "", type: "slides", origine: origines()[0], date: AUJ(), fichier: "" }, r => { if (!r.titre) return; c.documents ??= []; if (neuf) c.documents.push(r); else Object.assign(n, r); c.derniere_maj = AUJ(); majCours(); },
      neuf ? null : () => { c.documents = c.documents.filter(x => x.id !== n.id); majCours(); });
  },
  cFichiers: d => choisirFichiers(F => {
    const c = coursTous().find(x => x.id === d.c);
    formulaire(`${F.length} fichier${F.length > 1 ? "s" : ""} à déposer dans « ${c.nom} »`, [{ k: "origine", l: "Origine", t: "choix", o: origines() }, { k: "type", l: "Type", t: "choix", o: ["slides", "transcript", "lecture", "notes de cours", "exercices", "examen blanc", "projet", "autre"] }], { origine: origines()[0], type: "slides" }, async r => {
      c.documents ??= [];
      for (const [i, f] of F.entries()) { toast(`Envoi ${i + 1}/${F.length} : ${f.name}`); try { const chemin = await televerser(f, `documents/cours/${c.id}`); c.documents = c.documents.filter(x => x.fichier !== chemin); c.documents.push({ id: uid("d-"), titre: f.name.replace(/\.[^.]+$/, ""), type: r.type, origine: r.origine, date: AUJ(), fichier: chemin }); } catch (e) { alert(e.message); } }
      c.derniere_maj = AUJ(); majCours(); toast("Fichiers déposés");
    });
  }),
  cCopier: d => copier(coursTous().find(x => x.id === d.c).notes.find(x => x.id === d.id).contenu)
});

/* ============================================================
   13. Networking
   ============================================================ */
/* Statuts du tracker de Claude, plus ceux déjà présents dans les données (anciennes versions du carnet) */
const STATUTS_BASE = ["À contacter", "Envoyé", "Relance faite", "Répondu", "Call fait", "Remercié", "En attente", "À confirmer", "Clos"];
const statuts = () => [...new Set([...(tab(D.networking?.statuts).length ? D.networking.statuts : STATUTS_BASE), ...contacts().map(c => c.statut).filter(Boolean)])];
const contacts = () => tab(D.networking?.contacts);
const A_AGIR = ["Envoyé", "Répondu", "Call fait", "À contacter", "À confirmer", "Contacté", "En discussion", "Relance prévue", "Entretien"]; // « Relance faite » : l'échéance est la date de clôture, rien à faire
const relances = () => contacts().filter(c => c.prochaine_relance && A_AGIR.includes(c.statut) && joursDepuis(c.prochaine_relance) >= -7).sort((a, b) => a.prochaine_relance.localeCompare(b.prochaine_relance));
const filtreN = { statut: "", contact: "", q: "", tout: false, echeances: false };
async function majReseau() { await sauver("networking"); RENDU.reseau(); rendreJour(); }

/* ---------- Networking du jour (écrit chaque matin par la routine Claude, cochable ici) ---------- */
const NJ = { ouvert: LS.lire("hub.nj.ouvert", false) };
const jourNet = () => D.networking?.jour && tab(D.networking.jour.actions) ? D.networking.jour : null;
const ecartJours = iso => Math.round((deIso(isoJour(new Date())) - deIso(iso)) / 864e5); // > 0 : en retard
function lienClaudeJour() { const j = jourNet(); return j?.lien_claude || D.networking?.liens?.projet_claude || ""; }
function boutonClaudeJour(mini = false) {
  const u = lienClaudeJour(); if (!u) return "";
  const titre = jourNet()?.lien_claude ? "Ouvrir la discussion networking du jour dans Claude" : "Ouvrir le projet networking dans Claude";
  return `<a class="btn claude${mini ? " mini" : ""}" href="${esc(u)}" target="_blank" rel="noopener"${attrApp(u)} title="${titre}" aria-label="${titre}">${PICTO_CLAUDE}Claude</a>`;
}
function echeanceCourte(a) {
  if (a.fait) return { t: "fait", c: "" };
  if (!a.echeance_iso) return { t: "", c: "" };
  const e = ecartJours(a.echeance_iso);
  return e > 0 ? { t: `retard ${e} j`, c: "retard" } : e === 0 ? { t: "aujourd'hui", c: "auj" } : e === -1 ? { t: "demain", c: "" } : { t: deIso(a.echeance_iso).toLocaleDateString(LOC(), { weekday: "short", day: "numeric" }), c: "" };
}
function blocsMessages(m) {
  return String(m || "").split(/\n\s*\n(?=[^\n]+ · [^\n]+ :)/).map(b => b.trim()).filter(Boolean).map(b => {
    const i = b.indexOf("\n"), h = i > 0 ? b.slice(0, i) : "";
    return / · .+:\s*$/.test(h) ? { tete: h.replace(/\s*:\s*$/, ""), corps: b.slice(i + 1).trim() } : { tete: "", corps: b };
  });
}
const libJour = iso => deIso(iso).toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" });
const caseAction = a => `<input type="checkbox" data-act="njCocher" data-r="${esc(a.rang)}" ${a.fait ? "checked" : ""} ${a.fait_page ? 'disabled title="Déjà coché dans la page Checklist réseau"' : ""} aria-label="${a.fait ? "Fait" : "À faire"} : ${esc(a.titre || a.categorie)}">`;
/* Carte compacte de l'accueil */
function rendreJour() {
  const z = $("#u-jour"); if (!z) return;
  const j = jourNet(); if (!j || (!S.demo && !GH.pret && !j.actions.length)) { z.hidden = true; return; }
  const A = tab(j.actions), faits = A.filter(a => a.fait).length, auj = j.date === isoJour(new Date());
  z.hidden = false; z.classList.toggle("ouvert", !!NJ.ouvert);
  z.innerHTML = `<div class="nj-tete"><button class="nj-bascule" data-act="njBascule" aria-expanded="${!!NJ.ouvert}"><span class="sur">Networking · ${esc(auj ? "aujourd'hui" : deIso(j.date).toLocaleDateString(LOC(), { weekday: "short", day: "numeric", month: "short" }))}</span><span class="nj-compte">${faits}/${A.length}</span><span class="nj-ech nj-bascule-txt">${NJ.ouvert ? "masquer" : "voir"}</span></button>${boutonClaudeJour(true)}</div>
    ${A.length ? `<ul class="nj-liste">${A.map(a => { const e = echeanceCourte(a); return `<li class="${a.fait ? "fait" : ""}">${caseAction(a)}<span class="t"><b title="${esc(a.texte || "")}">${esc(a.titre || a.categorie)}</b><span class="nj-ech ${e.c}">${esc(e.t)}${a.nb_messages ? ` · ${a.nb_messages} message${a.nb_messages > 1 ? "s" : ""}` : ""}</span></span></li>`; }).join("")}</ul>` : `<p class="nj-resume">${esc(j.resume || "Rien d'urgent aujourd'hui.")}</p>`}
    ${!auj ? `<p class="nj-resume">Checklist du ${esc(libJour(j.date))} : celle d'aujourd'hui n'est pas encore arrivée.</p>` : ""}
    <div class="nj-pied"><button class="btn mini" data-act="aller" data-v="reseau">Messages et détails</button>${D.networking?.liens?.page_checklist ? `<a class="btn mini nj-lien" href="${esc(D.networking.liens.page_checklist)}" target="_blank" rel="noopener">Page Checklist</a>` : ""}</div>`;
}
/* Bloc détaillé en tête du carnet réseau */
function blocJour() {
  const j = jourNet(), K = D.networking?.compteurs, H = tab(D.networking?.historique).slice(-6).reverse(), page = D.networking?.liens?.page_checklist;
  if (!j) return `<div class="vide" style="margin-bottom:26px"><b>Pas encore de checklist</b>La routine Claude du matin l'écrira ici, en semaine.</div>`;
  const A = tab(j.actions), faits = A.filter(a => a.fait).length, auj = j.date === isoJour(new Date());
  const chiffre = (v, l) => v == null ? "" : `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`;
  return `<section class="carte nj-bloc"><div class="rang"><div><div class="sur">${auj ? "Aujourd'hui" : "Dernière checklist"} · ${esc(libJour(j.date))} · ${faits}/${A.length} fait${faits > 1 ? "s" : ""}</div><h2 style="margin-top:8px">Networking du jour</h2>${j.resume ? `<p class="doux" style="margin-top:6px;max-width:720px">${esc(j.resume)}</p>` : ""}</div><div class="rang">${boutonClaudeJour()}${page ? `<a class="btn" href="${esc(page)}" target="_blank" rel="noopener">Page Checklist</a>` : ""}<button class="btn" data-act="njDocs">Documents du tracker</button></div></div>
    <div style="margin-top:8px">${A.length ? A.map(a => { const e = echeanceCourte(a), B = blocsMessages(a.message); return `<div class="nj-action ${a.fait ? "fait" : ""}">${caseAction(a)}<div style="flex:1;min-width:0"><div class="rang" style="gap:8px"><span class="puce">${esc(a.categorie || "Action")}</span><span class="nj-ech ${e.c}">${esc(a.echeance || e.t)}</span>${a.fait_app && !a.fait_page ? '<span class="nj-ech">coché ici, à reporter par Claude</span>' : ""}</div><h3 style="margin-top:7px">${esc(a.titre || a.qui || "")}</h3>${a.texte ? `<p>${esc(a.texte)}</p>` : ""}${[a.canal, a.langue].filter(Boolean).length ? `<p class="petit doux">${esc([a.canal, a.langue].filter(Boolean).join(" · "))}</p>` : ""}${B.length ? `<details ${auj && !a.fait ? "open" : ""}><summary>${B.length} message${B.length > 1 ? "s" : ""} à copier-coller</summary>${B.map((m, k) => `<div class="nj-msg">${m.tete ? `<div class="sur">${esc(m.tete)}</div>` : ""}<pre>${esc(m.corps)}</pre><button class="btn mini plein" data-act="njCopier" data-r="${esc(a.rang)}" data-i="${k}">Copier</button></div>`).join("")}</details>` : ""}</div></div>`; }).join("") : `<p class="doux">Rien à faire aujourd'hui.</p>`}</div>
    ${K ? `<div class="nj-chiffres">${chiffre(K.en_attente, "en attente de réponse")}${chiffre(K.relances_faites, "relancés, en attente")}${chiffre(K.reponses, "réponses à traiter")}${chiffre(K.calls_faits, "calls faits")}${chiffre(K.remercies, "remerciés")}${chiffre(K.vivier, "encore à contacter")}${chiffre(K.offres_ouvertes, "offres ouvertes")}${K.prochaine_echeance ? chiffre(deIso(K.prochaine_echeance.date).toLocaleDateString(LOC(), { day: "numeric", month: "short" }), "prochaine échéance : " + K.prochaine_echeance.quoi) : ""}</div>` : ""}
    ${H.length ? `<div class="rang" style="margin-top:16px;gap:6px"><span class="sur" style="margin-right:6px">Jours précédents</span>${H.map(h => `<button class="puce" data-act="docOuvrir" data-p="documents/networking/checklists/${esc(h.date)}.md" title="${esc(h.resume || "")}">${esc(deIso(h.date).toLocaleDateString(LOC(), { weekday: "short", day: "numeric" }))} · ${esc(h.faits ?? tab(h.actions).filter(a => a.fait).length)}/${esc(h.total ?? tab(h.actions).length)}</button>`).join("")}</div>` : ""}
    ${D.networking?.maj ? `<p class="doux petit" style="margin-top:12px">Synchronisé par Claude le ${esc(fHeure(D.networking.maj))}. Ce que tu coches ici est repris par Claude au passage suivant.</p>` : ""}</section>`;
}
/* ---------- Annuaire : tous les contacts (tracker et relations LinkedIn), une fiche par personne ----------
   Sources : data/networking.json (tracker, mis à jour chaque matin par la checklist : suivi, notes, chronologie,
   école, certifications et parcours trouvés par Claude), data/linkedin.json (relations, poste, messages,
   événements) et data/annuaire.json (tes ajouts, écrits seulement par l'app). Transcripts : fichiers du dépôt
   privé sous documents/networking/calls/<contact>/. */
const AN = { q: "", filtre: "tous", tri: "nom", n: 100 };
const RESEAU = { onglet: "suivi" }; // pas gardé : on revient sur Suivi (checklist et boutons Copier) à chaque entrée dans Réseau
const DOSSIER_CALLS = "documents/networking/calls";
const annuaire = () => D.annuaire ??= { version: 1, fiches: {} };
const ongletsReseau = () => `<div class="seg r-onglets" role="group" aria-label="Affichage du réseau">${[["suivi", "Suivi"], ["annuaire", "Annuaire"]].map(([k, l]) => `<button aria-pressed="${(RESEAU.onglet === "annuaire" ? "annuaire" : "suivi") === k}" data-act="rOnglet" data-o="${k}">${l}</button>`).join("")}</div>`;
ACT.rOnglet = d => { RESEAU.onglet = d.o === "annuaire" ? "annuaire" : "suivi"; RENDU.reseau(); };
const initiales = n => String(n || "?").replace(/,.*$/, "").split(/\s+/).filter(Boolean).slice(0, 2).map(m => m[0]).join("").toUpperCase();
function personnes() {
  const Li = D.linkedin?.contacts && typeof D.linkedin.contacts === "object" ? D.linkedin.contacts : {}, A = annuaire().fiches || {};
  const L = contacts().map(c => ({ cle: c.id, c, li: ficheLinkedin(c) })), liees = new Set(L.map(p => p.li).filter(Boolean));
  Object.entries(Li).forEach(([k, f]) => { if (f && typeof f === "object" && f.nom && !liees.has(f)) L.push({ cle: "li:" + k, c: null, li: f }); });
  L.forEach(p => {
    const c = p.c || {}, pr = p.li?.profil || {}, a = A[p.cle] || {};
    p.nom = c.nom || p.li?.nom || ""; p.entreprise = c.entreprise || pr.entreprise || ""; p.poste = c.poste || pr.poste || ""; p.ville = c.ville || pr.ville || "";
    p.statut = c.statut || ""; p.groupe = !p.c ? "linkedin" : c.statut === "À contacter" ? "vivier" : "suivi";
    p.dernier = [c.derniere_interaction, tab(c.chronologie)[0]?.date, String(p.li?.dernier_message?.date || "").slice(0, 10)].filter(x => /^\d{4}-\d\d-\d\d/.test(x || "")).sort().pop() || "";
    p.texte = norm([p.nom, p.entreprise, p.poste, p.ville, c.notes, ...["ecole", "certifications", "parcours"].flatMap(k => [...tab(c[k]), ...tab(a[k])]), a.notes].join(" "));
  });
  return L;
}
function rendreAnnuaire() {
  const v = $("#v-reseau"), P = personnes(), mots = jetons(AN.q), col = (x, y) => x.localeCompare(y, LOC());
  const F = [["tous", "Tous"], ["suivi", "Suivis"], ["vivier", "Vivier"], ["linkedin", "LinkedIn seulement"]];
  const L = P.filter(p => (AN.filtre === "tous" || p.groupe === AN.filtre) && mots.every(m => p.texte.includes(m)))
    .sort(AN.tri === "entreprise" ? (a, b) => col(a.entreprise || "~", b.entreprise || "~") || col(a.nom, b.nom) : AN.tri === "recent" ? (a, b) => (b.dernier || "").localeCompare(a.dernier || "") || col(a.nom, b.nom) : (a, b) => col(a.nom, b.nom));
  const ligne = p => `<button class="an-l" data-act="anFiche" data-c="${esc(p.cle)}"><span class="an-av" aria-hidden="true">${esc(initiales(p.nom))}</span><span class="an-t"><b>${esc(p.nom)}</b><span>${esc([p.poste, p.entreprise].filter(Boolean).join(" · "))}</span></span><span class="an-m">${p.statut ? `<span class="puce">${esc(p.statut)}</span>` : `<span class="puce an-li">LinkedIn</span>`}${p.dernier ? `<span class="doux petit">${esc(fDate(p.dernier))}</span>` : ""}</span></button>`;
  v.innerHTML = `<header><div class="sur">Networking · annuaire</div><h1>L'annuaire</h1><p>Tous tes contacts, ceux du tracker et tes relations LinkedIn, avec une fiche par personne : parcours, suivi, historique et calls. La checklist du matin et le robot LinkedIn le mettent à jour chaque jour.</p></header>
    ${ongletsReseau()}${bandeau("networking")}
    <div class="rang an-barre"><input class="saisie an-q" type="search" id="an-q" placeholder="Nom, entreprise, poste, école, certification…" aria-label="Chercher un contact" value="${esc(AN.q)}">
      <select class="saisie" id="an-tri" aria-label="Trier les contacts">${[["nom", "Par nom"], ["entreprise", "Par entreprise"], ["recent", "Dernier échange"]].map(([k, l]) => `<option value="${k}" ${AN.tri === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    <div class="seg an-filtres" role="group" aria-label="Contacts affichés">${F.map(([k, l]) => `<button aria-pressed="${AN.filtre === k}" data-act="anFiltre" data-f="${k}">${l} <span class="doux">${k === "tous" ? P.length : P.filter(p => p.groupe === k).length}</span></button>`).join("")}</div>
    <h2 class="an-titre">Contacts <span class="doux petit">· ${L.length}</span></h2>
    ${L.length ? `<div class="an-liste">${L.slice(0, AN.n).map(ligne).join("")}</div>${L.length > AN.n ? `<button class="btn an-plus" data-act="anPlus">Afficher la suite</button>` : ""}` : `<div class="vide"><b>Aucun contact</b>Rien ne correspond à cette recherche.</div>`}`;
  const q = $("#an-q");
  q.oninput = e => { AN.q = e.target.value; AN.n = 100; const pos = e.target.selectionStart; rendreAnnuaire(); const i = $("#an-q"); i.focus(); i.setSelectionRange(pos, pos); };
  $("#an-tri").onchange = e => { AN.tri = e.target.value; rendreAnnuaire(); };
}
const dossierCalls = p => `${DOSSIER_CALLS}/${String(p.c ? p.c.id : "li-" + (String(p.cle).split("/in/")[1] || p.nom)).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "contact"}`;
function ficheContact(cle) {
  const p = personnes().find(x => x.cle === cle); if (!p) return toast("Contact introuvable");
  const c = p.c || {}, li = p.li || {}, pr = li.profil || {}, a = annuaire().fiches?.[cle] || {}, dlg = $("#dlg");
  const lienLi = [li.linkedin, c.linkedin].find(u => /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(u || ""));
  const fusion = k => { const S = tab(a[k]); return [...S.map(t => ({ t })), ...tab(c[k]).filter(x => !S.some(y => norm(y) === norm(x))).map(t => ({ t, claude: true }))]; };
  const puces = X => X.length ? `<ul class="cf-liste">${X.map(x => `<li>${esc(x.t)}${x.claude ? ' <span class="cf-src" title="Ajouté par Claude">Claude</span>' : ""}</li>`).join("")}</ul>` : `<p class="doux petit">Non renseigné.</p>`;
  const dm = li.dernier_message, E = tab(li.evenements);
  const H = [
    ...tab(c.chronologie).map(e => ({ d: e.date, cat: e.categorie || "Action", t: e.titre, fait: e.fait, note: e.note })),
    ...E.map(e => ({ d: String(e.date || "").slice(0, 10), cat: LI_TYPES[e.type] || "LinkedIn", t: e.resume || e.extrait || "", lien: e.lien })),
    ...(dm && !E.some(e => e.lien && e.lien === dm.lien) ? [{ d: String(dm.date || "").slice(0, 10), cat: "Dernier message LinkedIn", t: dm.resume || dm.extrait || "", lien: dm.lien }] : []),
    ...(c.premier_msg ? [{ d: c.premier_msg, cat: "Premier contact", t: "Premier message" }] : [])
  ].filter(e => /^\d{4}-\d\d-\d\d/.test(e.d || "")).sort((x, y) => y.d.localeCompare(x.d));
  const lien = u => /^https:\/\//.test(u || "") ? ` <a href="${esc(u)}" target="_blank" rel="noopener" aria-label="Ouvrir">↗</a>` : "";
  const calls = H.filter(e => /call/i.test(e.cat) && e.note);
  const suivi = [["Statut", c.statut], ["Canal", c.canal], ["Langue", c.langue], ["Premier message", c.premier_msg && fDate(c.premier_msg)], ["Dernière interaction", c.derniere_interaction && fDate(c.derniere_interaction)], ["Prochaine action", c.prochaine_action], ["Échéance", c.prochaine_relance && fDate(c.prochaine_relance)], ["Priorité", c.priorite]].filter(x => x[1]);
  dlg.classList.add("grand", "cf-dlg");
  dlg.onclose = () => { dlg.classList.remove("grand", "cf-dlg"); dlg.onclose = null; };
  dlg.innerHTML = `<div class="cf-tete"><span class="an-av cf-av" aria-hidden="true">${esc(initiales(p.nom))}</span><div class="cf-id"><div class="sur">${p.groupe === "linkedin" ? "Relation LinkedIn" : p.groupe === "vivier" ? "Vivier" : "Contact suivi"}</div><h2>${esc(p.nom)}</h2><p>${esc([p.poste, p.entreprise].filter(Boolean).join(" · ") || "Poste non renseigné")}</p>${p.ville ? `<p class="doux petit">${esc(p.ville)}</p>` : ""}</div>
      <div class="cf-actions">${p.statut ? `<span class="puce">${esc(p.statut)}</span>` : ""}${lienLi ? `<a class="btn mini" href="${esc(lienLi)}" target="_blank" rel="noopener">Profil LinkedIn</a>` : ""}${p.c ? `<button class="btn mini" data-act="nEditer" data-id="${esc(c.id)}">Modifier le suivi</button>` : ""}<button class="btn mini plein" id="cf-fermer">Fermer</button></div></div>
    <div class="cf-grille">
      <section class="cf-bloc"><h3>Parcours</h3>
        <div class="cf-sous">Poste actuel</div><p>${esc([p.poste, p.entreprise].filter(Boolean).join(" · ") || "Non renseigné")}${pr.vu_le ? ` <span class="doux petit">(LinkedIn, vu le ${esc(fDate(String(pr.vu_le).slice(0, 10)))})</span>` : ""}</p>
        ${pr.precedent ? `<p class="doux petit">Avant : ${esc([pr.precedent.poste, pr.precedent.entreprise].filter(Boolean).join(" · "))}</p>` : ""}
        <div class="cf-sous">Postes précédents</div>${puces(fusion("parcours"))}
        <div class="cf-sous">École</div>${puces(fusion("ecole"))}
        <div class="cf-sous">Certifications</div>${puces(fusion("certifications"))}
        ${a.notes ? `<div class="cf-sous">Tes notes</div><p class="cf-notes">${esc(a.notes)}</p>` : ""}
        <div class="rang" style="margin-top:10px"><button class="btn mini" data-act="anEditer" data-c="${esc(cle)}">Compléter</button></div>
        <p class="doux petit" style="margin-top:6px">La checklist ajoute ce qu'elle apprend (notes, messages, calls) ; tu peux compléter ici.</p></section>
      <section class="cf-bloc"><h3>Suivi</h3>${p.c ? `${suivi.length ? `<dl class="cf-dl">${suivi.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}${c.notes ? `<div class="cf-sous">Notes du tracker</div><p class="cf-notes">${esc(c.notes)}</p>` : ""}` : `<p class="doux petit">Relation LinkedIn hors tracker : aucun suivi pour l'instant.</p>`}</section>
    </div>
    <section class="cf-bloc"><h3>Historique</h3>${H.length ? `<ol class="cf-histo">${H.map(e => `<li><span class="cf-date mono">${esc(fDate(e.d))}</span><span class="puce">${esc(e.cat)}</span><span class="cf-txt">${esc(e.t)}${e.fait === true ? ' <span class="hausse">· fait</span>' : e.fait === false ? ' <span class="doux">· à faire</span>' : ""}${lien(e.lien)}${e.note ? `<br><span class="doux">${esc(e.note)}</span>` : ""}</span></li>`).join("")}</ol>` : `<p class="doux petit">Aucun échange enregistré.</p>`}</section>
    <section class="cf-bloc"><h3>Calls et transcripts</h3>
      ${calls.length ? `<div class="cf-sous">Notes de call</div><ul class="cf-liste">${calls.map(e => `<li><span class="doux">${esc(fDate(e.d))}</span> · ${esc(e.note)}</li>`).join("")}</ul>` : ""}
      <div class="cf-sous">Transcripts</div><div id="cf-fichiers"><p class="doux petit">${GH.pret ? "Chargement…" : "Connecte ton dépôt privé pour voir et ajouter les transcripts."}</p></div>
      ${GH.pret ? `<label class="btn mini cf-ajout">Ajouter un transcript<input type="file" id="cf-fichier" accept=".txt,.md,.vtt,.pdf" hidden></label>` : ""}
      <p class="doux petit" style="margin-top:6px">Formats acceptés : texte, Markdown, VTT (Teams, Zoom) ou PDF. Les transcripts sont rangés dans ton dépôt privé.</p></section>`;
  $("#cf-fermer", dlg).onclick = () => dlg.close();
  const dossier = dossierCalls(p), zone = $("#cf-fichiers", dlg);
  if (GH.pret) arbre().then(I => {
    if (!zone.isConnected) return;
    const X = I.filter(x => x.path.startsWith(dossier + "/")).sort((x, y) => y.path.localeCompare(x.path));
    zone.innerHTML = X.length ? `<ul class="cf-liste">${X.map(x => `<li><button class="eq-v" data-act="docOuvrir" data-p="${esc(x.path)}">${esc(x.path.split("/").pop())}</button> <span class="doux petit">${fTaille(x.size || 0)}</span></li>`).join("")}</ul>` : `<p class="doux petit">Aucun transcript pour l'instant.</p>`;
  }).catch(() => { if (zone.isConnected) zone.innerHTML = `<p class="doux petit">Liste des transcripts indisponible pour l'instant.</p>`; });
  const fi = $("#cf-fichier", dlg);
  if (fi) fi.onchange = async () => {
    const f = fi.files[0]; if (!f) return;
    if (!["txt", "md", "vtt", "pdf"].includes(ext(f.name))) return toast("Format non accepté : texte, Markdown, VTT ou PDF");
    try { toast("Envoi du transcript…"); await televerser(f, dossier); arbre(true).catch(() => {}); toast("Transcript ajouté"); ficheContact(cle); } catch (e) { toast(e.message); }
  };
  if (!dlg.open) dlg.showModal();
}
Object.assign(ACT, {
  anFiche: d => ficheContact(d.c),
  anFiltre: d => { AN.filtre = d.f; AN.n = 100; rendreAnnuaire(); },
  anPlus: () => { AN.n += 200; rendreAnnuaire(); },
  anEditer: d => {
    const cle = d.c, p = personnes().find(x => x.cle === cle); if (!p) return;
    const Fi = annuaire().fiches ??= {}, a = Fi[cle] || {};
    $("#dlg").classList.remove("grand", "cf-dlg");
    formulaire(`Parcours · ${p.nom}`, [
      { t: "html", k: "", html: `<p class="doux petit">Tes ajouts s'affichent avec ceux de Claude. Pour corriger une information ajoutée par Claude, dis-le-lui dans la checklist.</p>` },
      { k: "parcours", l: "Postes précédents, un par ligne (ex. Analyste · BNP Paribas AM · 2018-2021)", t: "liste" },
      { k: "ecole", l: "École, une par ligne", t: "liste" }, { k: "certifications", l: "Certifications, une par ligne", t: "liste" },
      { k: "notes", l: "Tes notes", t: "zone", h: 110 }
    ], { parcours: tab(a.parcours), ecole: tab(a.ecole), certifications: tab(a.certifications), notes: a.notes || "" }, r => {
      const x = Object.fromEntries(Object.entries(r).filter(([k, v]) => Array.isArray(v) ? v.length : String(v || "").trim()));
      if (Object.keys(x).length) Fi[cle] = { ...x, nom: p.nom, maj: AUJ() }; else delete Fi[cle];
      if (GH.pret) sauver("annuaire"); else toast("Mode démonstration : rien n'est enregistré");
      setTimeout(() => ficheContact(cle), 0);
    });
  }
});
/* Journal : les changements faits ici sur un contact suivi par Claude, pour qu'il les reporte dans le tracker */
function journaliser(c, avant, apres, texte) {
  if (!c || c.origine === "app" || !c.origine) return;
  const diff = Object.keys(apres).filter(k => String(avant[k] ?? "") !== String(apres[k] ?? ""));
  if (!diff.length) return;
  (D.networking.journal ??= []).push({ t: new Date().toISOString(), id: c.id, nom: c.nom, avant: Object.fromEntries(diff.map(k => [k, avant[k] ?? ""])), apres: Object.fromEntries(diff.map(k => [k, apres[k] ?? ""])), texte: texte || "" });
}
const CHAMPS_SUIVIS = ["statut", "prochaine_relance", "derniere_interaction", "notes", "canal", "poste", "entreprise", "ville"];
const MAX_LIGNES = 150;
/* LinkedIn : fiche du contact dans data/linkedin.json (robot linkedin.yml), par id puis par nom */
const LI_TYPES = { message: "Message", invitation_acceptee: "Invitation acceptée", invitation_recue: "Invitation reçue", changement_poste: "Changement de poste", post: "Post", profil_maj: "Profil mis à jour" };
const LI = { src: null, idx: null };
const cleNomLi = n => norm(String(n || "").split(",")[0]).replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
function ficheLinkedin(c) {
  const F = D.linkedin?.contacts;
  if (!F || typeof F !== "object") return null;
  if (LI.src !== F) { // index refait seulement quand le fichier change
    const parId = {}, parNom = {};
    Object.values(F).forEach(f => { if (!f || typeof f !== "object") return; if (f.networking_id) parId[f.networking_id] = f; const k = cleNomLi(f.nom); if (k) (parNom[k] ??= []).push(f); });
    LI.src = F; LI.idx = { parId, parNom };
  }
  const n = LI.idx.parNom[cleNomLi(c.nom)];
  return LI.idx.parId[c.id] || (n?.length === 1 && !n[0].networking_id ? n[0] : null);
}
function blocLinkedin(c) {
  const f = ficheLinkedin(c); if (!f) return "";
  const p = f.profil || {}, m = f.dernier_message, E = tab(f.evenements).slice(0, 6);
  const lien = (u, t) => /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(u || "") ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : "";
  return `<div class="carte li-bloc"><div class="rang" style="justify-content:space-between"><b>LinkedIn</b>${lien(f.linkedin, "Profil")}</div>
    ${p.poste || p.entreprise ? `<p class="petit">${esc([p.poste, p.entreprise].filter(Boolean).join(" · "))}${p.vu_le ? ` <span class="doux">(vu le ${esc(fDate(p.vu_le))})</span>` : ""}${p.precedent ? `<br><span class="doux">Avant : ${esc([p.precedent.poste, p.precedent.entreprise].filter(Boolean).join(" · "))}</span>` : ""}</p>` : ""}
    ${m ? `<p class="petit"><b>Dernier message</b> · ${esc(fDate(String(m.date).slice(0, 10)))} ${lien(m.lien, "ouvrir")}<br>${esc(m.resume || m.extrait || "")}</p>` : ""}
    ${E.length ? `<ul class="petit li-ev">${E.map(e => `<li><span class="doux">${esc(fDate(String(e.date).slice(0, 10)))}</span> · ${esc(LI_TYPES[e.type] || e.type)}${e.resume ? " : " + esc(e.resume) : ""} ${lien(e.lien, "↗")}</li>`).join("")}</ul>` : ""}</div>`;
}
RENDU.reseau = () => {
  if (RESEAU.onglet === "annuaire") return rendreAnnuaire();
  const C = contacts(), Mo = tab(D.networking?.modeles), v = $("#v-reseau"), rel = relances(), ST = statuts();
  const motsN = jetons(filtreN.q), liste = C.filter(c => (!filtreN.statut || c.statut === filtreN.statut) && motsN.every(m => norm([c.nom, c.entreprise, c.poste, c.ville, c.notes].join(" ")).includes(m)));
  const vue = filtreN.tout ? liste : liste.slice(0, MAX_LIGNES), nbJ = tab(D.networking?.journal).length;
  const cible = C.find(c => c.id === filtreN.contact);
  const remplir = t => cible ? t.replaceAll("{prenom}", cible.nom.split(" ")[0]).replaceAll("{nom}", cible.nom).replaceAll("{entreprise}", cible.entreprise || "").replaceAll("{poste}", cible.poste || "") : t;
  const nbParStatut = s => C.filter(c => c.statut === s).length;
  v.innerHTML = `<header><div class="sur">Networking · carnet réseau</div><h1>Les contacts</h1><p>Chaque matin, la routine Claude écrit ici la checklist du jour et l'état du tracker. Ce que tu changes ici est enregistré dans ton dépôt privé et repris par Claude.</p>${boutonsClaude("reseau")}</header>${ongletsReseau()}${bandeau("networking")}
    ${blocJour()}
    ${nbJ ? `<div class="bandeau"><span><b>${nbJ} modification${nbJ > 1 ? "s" : ""} faite${nbJ > 1 ? "s" : ""} ici</b> sur des contacts suivis par Claude : elle${nbJ > 1 ? "s seront reportées" : " sera reportée"} dans le tracker au prochain passage.</span></div>` : ""}
    <h2 style="margin-bottom:10px">Échéances de la semaine</h2>
    ${rel.length ? `<div class="grille" style="margin-bottom:${rel.length > 6 && !filtreN.echeances ? 12 : 26}px">${(filtreN.echeances ? rel : rel.slice(0, 6)).map(c => { const j = joursDepuis(c.prochaine_relance); return `<div class="carte"><div class="sur ${j > 0 ? "baisse" : ""}">${j > 0 ? `En retard de ${j} jour${j > 1 ? "s" : ""}` : j === 0 ? "Aujourd'hui" : `Dans ${-j} jour${j < -1 ? "s" : ""}`} · ${esc(c.statut || "")}</div><h3 style="margin:6px 0 2px">${esc(c.nom)}</h3><p class="doux petit">${esc(c.poste || "")}${c.entreprise ? (c.poste ? ", " : "") + esc(c.entreprise) : ""}${c.canal ? " · " + esc(c.canal) : ""}</p>${c.prochaine_action ? `<p class="petit" style="margin:6px 0 0">${esc(c.prochaine_action)}</p>` : ""}<div class="rang" style="margin-top:10px">${c.statut === "Envoyé" || c.statut === "Contacté" ? `<button class="btn mini plein" data-act="nFait" data-id="${esc(c.id)}">Relance faite</button>` : ""}<button class="btn mini" data-act="nEditer" data-id="${esc(c.id)}">Modifier</button></div></div>`; }).join("")}</div>${rel.length > 6 && !filtreN.echeances ? `<p style="margin-bottom:26px"><button class="btn" data-act="nEcheances">Voir les ${rel.length - 6} autres échéances</button></p>` : ""}` : `<div class="vide" style="margin-bottom:26px"><b>Rien à relancer</b>Aucune échéance dans les sept prochains jours.</div>`}
    <div class="rang" style="justify-content:space-between;margin-bottom:10px"><h2>Tous les contacts <span class="doux petit">· ${liste.length}${liste.length !== C.length ? " sur " + C.length : ""}</span></h2><span class="rang"><input class="saisie" style="width:210px" type="search" id="n-q" placeholder="Nom, société, ville…" aria-label="Chercher un contact" value="${esc(filtreN.q)}"><select class="saisie" style="width:auto" id="n-statut" aria-label="Filtrer par statut"><option value="">Tous les statuts</option>${ST.map(s => `<option value="${esc(s)}" ${filtreN.statut === s ? "selected" : ""}>${esc(s)} (${nbParStatut(s)})</option>`).join("")}</select><button class="btn plein" data-act="nEditer">Ajouter un contact</button><button class="btn" data-act="defiler" data-c="#n-modeles">Modèles de messages</button></span></div>
    ${liste.length ? `<div class="table-zone"><table><thead><tr><th style="text-align:left">Contact</th><th>Statut</th><th>Premier message</th><th>Prochaine échéance</th><th>Canal</th></tr></thead><tbody>${vue.map(c => `<tr class="clic" data-act="nEditer" data-id="${esc(c.id)}" title="Cliquer pour modifier"><td style="text-align:left;white-space:normal"><b>${esc(c.nom)}</b><span>${[c.poste, c.entreprise, c.ville].filter(Boolean).map(esc).join(" · ")}</span>${c.prochaine_action || c.notes ? `<span class="notes-c">${esc(c.prochaine_action || c.notes)}</span>` : ""}</td><td><span class="puce">${esc(c.statut || "")}</span></td><td class="mono">${c.derniere_interaction ? esc(fDate(c.derniere_interaction)) : "aucun"}</td><td class="mono">${c.prochaine_relance ? esc(fDate(c.prochaine_relance)) : "aucune"}</td><td>${esc(c.canal || "")}</td></tr>`).join("")}</tbody></table></div>${vue.length < liste.length ? `<p style="margin-top:10px"><button class="btn" data-act="nTout">Afficher les ${liste.length - vue.length} autres contacts</button></p>` : ""}<p class="doux petit" style="margin-top:8px">Clique sur une ligne pour modifier le contact.</p>` : `<div class="vide"><b>${C.length ? "Aucun contact ne correspond" : "Ton carnet est vide"}</b>${C.length ? "Change de recherche ou de filtre pour voir les autres." : "Ajoute ton premier contact."}</div>`}
    <div class="rang" id="n-modeles" style="justify-content:space-between;margin:30px 0 10px"><h2>Modèles de messages</h2><span class="rang"><select class="saisie" style="width:auto" id="n-cible" aria-label="Personnaliser pour un contact"><option value="">Sans personnalisation</option>${C.filter(c => c.statut !== "Clos").slice(0, 400).map(c => `<option value="${esc(c.id)}" ${filtreN.contact === c.id ? "selected" : ""}>Pour ${esc(c.nom)}</option>`).join("")}</select><button class="btn" data-act="nModele">Ajouter un modèle</button></span></div>
    ${Mo.length ? `<div class="grille" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${Mo.map(m => `<div class="carte"><h3>${esc(m.titre)}</h3><p class="petit" style="white-space:pre-wrap;color:var(--encre2);margin:10px 0">${esc(remplir(m.texte))}</p><div class="rang"><button class="btn mini plein" data-act="nCopier" data-id="${esc(m.id)}">Copier</button><button class="btn mini" data-act="nModele" data-id="${esc(m.id)}">Modifier</button></div></div>`).join("")}</div>` : `<div class="vide"><b>Aucun modèle</b>Crée un modèle de message à réutiliser.</div>`}`;
  $("#n-statut").onchange = e => { filtreN.statut = e.target.value; filtreN.tout = false; RENDU.reseau(); };
  $("#n-q").oninput = e => { filtreN.q = e.target.value; filtreN.tout = false; const pos = e.target.selectionStart; RENDU.reseau(); const i = $("#n-q"); i.focus(); i.setSelectionRange(pos, pos); };
  $("#n-cible").onchange = e => { filtreN.contact = e.target.value; RENDU.reseau(); };
  ACT.nCopier = d => copier(remplir(Mo.find(m => m.id === d.id).texte), "Message copié");
};
Object.assign(ACT, {
  nTout: () => { filtreN.tout = true; RENDU.reseau(); },
  nEcheances: () => { filtreN.echeances = true; RENDU.reseau(); },
  njBascule: () => { NJ.ouvert = !NJ.ouvert; LS.ecrire("hub.nj.ouvert", NJ.ouvert); rendreJour(); },
  njCocher: (d, b) => {
    const j = jourNet(), a = j && j.actions.find(x => String(x.rang) === String(d.r));
    if (!a || a.fait_page) return;
    a.fait_app = !a.fait_app; a.fait = !!(a.fait_page || a.fait_app); j.faits = j.actions.filter(x => x.fait).length;
    sauver("networking"); rendreJour(); if (S.vue === "reseau") RENDU.reseau(); if (S.vue === "accueil") RENDU.accueil(); rendreHud();
    toast(a.fait ? (S.demo ? "Coché (démonstration : rien n'est enregistré)" : "Coché : Claude le reportera dans le tracker") : "Décoché");
  },
  njCopier: d => { const a = jourNet()?.actions.find(x => String(x.rang) === String(d.r)), m = a && blocsMessages(a.message)[+d.i]; if (m) copier(m.corps, "Message copié : colle-le dans " + (/e-?mail/i.test(m.tete) ? "ton e-mail" : "LinkedIn")); },
  njDocs: () => { DOCS.chemin = "documents/networking"; DOCS.items = null; DOCS.q = ""; if (S.vue === "documents") RENDU.documents(); else location.hash = "#/documents"; },
  nEditer: d => {
    const c = contacts().find(x => x.id === d.id), neuf = !c, li = neuf ? "" : blocLinkedin(c);
    formulaire(neuf ? "Nouveau contact" : "Modifier le contact", [...(li ? [{ t: "html", k: "", html: li }] : []), { k: "nom", l: "Nom" }, { k: "entreprise", l: "Entreprise" }, { k: "poste", l: "Poste" }, { k: "ville", l: "Ville" }, { k: "statut", l: "Statut", t: "choix", o: statuts() }, { k: "canal", l: "Canal", t: "choix", o: [...new Set(["LinkedIn", "E-mail", "Téléphone", "Événement", "Autre", ...(c?.canal ? [c.canal] : [])])] }, { k: "derniere_interaction", l: "Premier message ou dernière interaction", t: "date" }, { k: "prochaine_relance", l: "Prochaine échéance", t: "date" }, { k: "notes", l: "Notes", t: "zone" }],
      c || { id: uid("c-"), nom: "", statut: "À contacter", canal: "LinkedIn", origine: "app" }, r => {
        if (!r.nom) return;
        if (neuf) { r.origine = "app"; D.networking.contacts.push(r); }
        else { const avant = Object.fromEntries(CHAMPS_SUIVIS.map(k => [k, c[k]])); journaliser(c, avant, Object.fromEntries(CHAMPS_SUIVIS.map(k => [k, r[k]])), "modifié dans l'app"); Object.assign(c, r); }
        majReseau();
      },
      neuf ? null : () => { if (c.origine && c.origine !== "app") (D.networking.journal ??= []).push({ t: new Date().toISOString(), id: c.id, nom: c.nom, avant: { statut: c.statut }, apres: { statut: "Supprimé dans l'app" }, texte: "supprimé dans l'app" }); D.networking.contacts = contacts().filter(x => x.id !== c.id); majReseau(); });
  },
  nFait: d => {
    const c = contacts().find(x => x.id === d.id), dt = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
    const avant = { statut: c.statut, prochaine_relance: c.prochaine_relance }; c.statut = "Relance faite"; c.prochaine_relance = dt;
    journaliser(c, avant, { statut: c.statut, prochaine_relance: dt }, `relance faite le ${AUJ()}`); majReseau();
    toast("Relance notée : sans réponse, on clôt dans 10 jours");
  },
  nModele: d => {
    const L = D.networking.modeles ??= [], m = L.find(x => x.id === d.id), neuf = !m;
    formulaire(neuf ? "Nouveau modèle" : "Modifier le modèle", [{ k: "titre", l: "Titre" }, { k: "texte", l: "Texte. Variables : {prenom}, {nom}, {entreprise}, {poste}", t: "zone", h: 220 }], m || { id: uid("m-"), titre: "", texte: "" },
      r => { if (!r.titre) return; if (neuf) L.push(r); else Object.assign(m, r); majReseau(); }, neuf ? null : () => { D.networking.modeles = L.filter(x => x.id !== m.id); majReseau(); });
  }
});

/* ============================================================
   14. Documents : explorateur du dossier documents/ du dépôt privé
   ============================================================ */
const DOCS = { chemin: "documents", items: null, q: "" };
RENDU.documents = async () => {
  const v = $("#v-documents"), tete = `<header><div class="sur">Documents · dépôt privé</div><h1>Les documents</h1><p>Tous tes fichiers, rangés par dossier dans ton dépôt privé. 50 Mo au maximum par fichier ; au-delà, garde le fichier sur ton Drive et colle son lien dans une fiche.</p></header>`;
  if (!GH.pret) { v.innerHTML = tete + `<div class="vide"><b>Dépôt privé non connecté</b>Connecte-le dans les réglages pour déposer et ouvrir tes documents.<br><br><button class="btn plein" data-act="aller" data-v="reglages">Ouvrir les réglages</button></div>`; return; }
  const parts = DOCS.chemin.split("/");
  v.innerHTML = tete + `<nav class="rang" aria-label="Dossier courant" style="margin-bottom:14px">${parts.map((p, i) => `<button class="puce" data-act="dAller" data-p="${esc(parts.slice(0, i + 1).join("/"))}">${esc(i ? p : "Documents")}</button>`).join('<span class="doux">/</span>')}</nav>
    <div class="rang" style="margin-bottom:16px"><input class="saisie" style="max-width:300px" type="search" id="d-q" placeholder="Filtrer par nom" aria-label="Filtrer par nom" value="${esc(DOCS.q)}"><button class="btn plein" data-act="triChoisir">Ajouter des fichiers</button><button class="btn" data-act="triChoisir" data-dossier="1">Ajouter un dossier entier</button><button class="btn" data-act="dDossier">Nouveau dossier</button></div>${astuceDepot(DOCS.chemin === "documents" ? "À la racine, chaque fichier est rangé d'après son nom : briefs, cours, projets, sinon « à trier »." : "Ici, les fichiers vont dans ce dossier, avec leurs sous-dossiers.")}<div id="d-liste"><p class="doux">Chargement…</p></div>`;
  const lister = () => {
    const L = tab(DOCS.items).filter(x => norm(x.name).includes(norm(DOCS.q))).sort((a, b) => (a.type === "dir" ? 0 : 1) - (b.type === "dir" ? 0 : 1) || a.name.localeCompare(b.name));
    $("#d-liste").innerHTML = L.length ? `<div class="f-liste">${L.map(x => x.type === "dir" ? ligneDossier(x.name, null, x.path, "dAller").replace('data-act="fMenuDossier"', 'data-act="dMenuDossier"') : ligneFichier({ path: x.path, size: x.size }, false).replace('data-act="fMenu"', 'data-act="dMenu"')).join("")}</div>`
      : `<div class="vide"><b>${tab(DOCS.items).length ? "Aucun fichier ne correspond" : "Ce dossier est vide"}</b>${tab(DOCS.items).length ? "Modifie le filtre." : "Ajoute des fichiers : le dossier est créé au premier envoi."}</div>`;
  };
  $("#d-q").oninput = e => { DOCS.q = e.target.value; lister(); };
  if (!DOCS.items) { try { DOCS.items = await GH.lister(DOCS.chemin); } catch (e) { $("#d-liste").innerHTML = `<div class="vide"><b>Lecture impossible</b>${esc(e.message)}.</div>`; return; } }
  if ($("#d-liste")) lister();
};
Object.assign(ACT, {
  dAller: d => { DOCS.chemin = d.p; DOCS.items = null; DOCS.q = ""; RENDU.documents(); },
  dDossier: () => { const n = nomSur(prompt("Nom du nouveau dossier :") || ""); if (n) { DOCS.chemin += "/" + n; DOCS.items = []; DOCS.q = ""; RENDU.documents(); } },
  docsProjet: d => { DOCS.chemin = "documents/projets/" + d.id; DOCS.items = null; DOCS.q = ""; fermerFiche(); if (S.vue === "documents") RENDU.documents(); else location.hash = "#/documents"; },
  dSupprAncien: async d => { if (!confirm(`Supprimer définitivement « ${d.p.split("/").pop()} » du dépôt ?`)) return; try { await GH.supprimer(d.p, d.sha); toast("Fichier supprimé"); } catch (e) { alert("Suppression impossible : " + e.message); } DOCS.items = null; RENDU.documents(); }
});

/* ============================================================
   14 bis. Dépôt en masse. On glisse des fichiers ou des dossiers
      entiers n'importe où dans l'application (ou on les choisit
      avec un bouton) : une fenêtre propose une place pour chacun,
      d'après son nom et son dossier, on corrige si besoin, puis
      tout part en un seul enregistrement dans le dépôt privé.
      Le rangement suit des règles simples (pas d'IA) : brief,
      cours, projet, dossier courant, sinon « à trier ».
   ============================================================ */
const astuceDepot = t => GH.pret && !MOBILE ? `<p class="doux petit" style="margin:-4px 0 14px">Astuce : glisse des fichiers ou des dossiers entiers n'importe où dans la fenêtre. ${t}</p>` : "";
const sansExt = n => String(n).replace(/\.[^.]+$/, "");
const MOTS_BANALS = new Set("cours notes note projet project claude site outil les des and the pour avec sur".split(" "));
const motsDe = s => norm(s).split(/[^a-z0-9]+/).filter(m => m.length > 2 && !MOTS_BANALS.has(m));
function ressemblance(texte, nom) { const N = motsDe(nom); if (!N.length) return 0; const T = new Set(motsDe(texte)); return N.filter(m => T.has(m)).length / N.length; }
function dateDansNom(n) {
  let m = String(n).match(/(20\d{2})[-_. ]?(0[1-9]|1[0-2])[-_. ]?(0[1-9]|[12]\d|3[01])(?!\d)/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = String(n).match(/(?:^|\D)(\d{1,2})[-_. ](\d{1,2})[-_. ](20\d{2})(?!\d)/); return m && +m[1] >= 1 && +m[1] <= 31 && +m[2] >= 1 && +m[2] <= 12 ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
}
function typeDoc(n) {
  const x = norm(n), e = ext(n);
  return /transcri/.test(x) ? "transcript" : /exam|partiel|annale/.test(x) ? "examen blanc" : /exerc|\btd\b|problem|tutorial/.test(x) ? "exercices" : /lecture|reading|article|chapter|chapitre/.test(x) ? "lecture" : /note|fiche|resume|summary/.test(x) ? "notes de cours" : ["ppt", "pptx", "key"].includes(e) || /slide|session|seance/.test(x) ? "slides" : "autre";
}
/* Place proposée pour un fichier : "brief", "cours:<id>", "projet:<id>", "dossier:<chemin>" ou "ignorer" */
function classer(x) {
  if (x.f.size > TAILLE_MAX) return "ignorer";
  const texte = x.rel + " " + sansExt(x.f.name), pdf = ext(x.f.name) === "pdf";
  if (S.vue === "documents" && DOCS.chemin !== "documents") return "dossier:" + DOCS.chemin;
  if (S.vue === "cours" && filtreC.onglet !== "infos" && filtreC.id && filtreC.dossierCours === filtreC.id && filtreC.dossier) return `dossier:documents/cours/${filtreC.id}/${filtreC.dossier}`; // explorateur ouvert sur un sous-dossier : on dépose là
  const meilleur = (L, nomDe) => L.map(o => ({ o, s: Math.max(ressemblance(texte, nomDe(o)), norm(texte).includes(norm(o.id)) && o.id.length > 4 ? 1 : 0) })).sort((a, b) => b.s - a.s)[0];
  const c = meilleur(coursTous(), o => o.nom), f = meilleur(projets().filter(o => o.type !== "outil"), o => o.nom);
  if (S.vue === "bibliotheque" && pdf) return "brief";
  if (pdf && /brief|morning/.test(norm(texte))) return "brief";
  if (c && c.s >= .5 && (!f || c.s >= f.s)) return "cours:" + c.o.id;
  if (S.vue === "cours" && coursTous().length) return "cours:" + (coursTous().find(o => o.id === filtreC.id) || coursTous()[0]).id;
  if (f && f.s >= .5) return "projet:" + f.o.id;
  return "dossier:documents/à trier";
}
function cheminDepot(x) {
  const nom = nomSur(x.f.name), [genre, cle] = [x.dest.split(":")[0], x.dest.slice(x.dest.indexOf(":") + 1)];
  let S2 = x.rel ? x.rel.split("/").map(nomSur).filter(Boolean) : [];
  // Dans un cours ou un projet, les dossiers qui ne font que répéter son nom (et ceux au-dessus) sont retirés du chemin
  const cible = genre === "cours" ? coursTous().find(o => o.id === cle) : genre === "projet" ? projet(cle) : null;
  if (cible) { let dernier = -1; S2.forEach((s, i) => { if (ressemblance(s, cible.nom) >= .5) dernier = i; }); S2 = S2.slice(dernier + 1); }
  const sous = S2.length ? S2.join("/") + "/" : "";
  return genre === "brief" ? `documents/briefs/${ext(nom) === "pdf" ? x.date + ".pdf" : nom}` : genre === "cours" ? `documents/cours/${cle}/${sous}${nom}` : genre === "projet" ? `documents/projets/${cle}/${sous}${nom}` : `${cle}/${sous}${nom}`;
}
/* Lecture d'un dépôt : les dossiers sont parcourus en entier, les fichiers système sont écartés */
const fichierUtile = f => f && !/^(\.DS_Store|Thumbs\.db|desktop\.ini)$/i.test(f.name) && !f.name.startsWith("~$") && !f.name.startsWith("._");
async function lireEntree(entree, prefixe, sortie) {
  if (entree.isFile) { const f = await new Promise((ok, ko) => entree.file(ok, ko)).catch(() => null); if (fichierUtile(f)) sortie.push({ f, rel: prefixe }); return; }
  if (!entree.isDirectory) return;
  const lecteur = entree.createReader(), ici = prefixe ? prefixe + "/" + entree.name : entree.name;
  for (;;) { const lot = await new Promise((ok, ko) => lecteur.readEntries(ok, ko)).catch(() => []); if (!lot.length) break; for (const e of lot) await lireEntree(e, ici, sortie); }
}
async function fichiersDeposes(dt) {
  const sortie = [], entrees = [...(dt.items || [])].filter(i => i.kind === "file").map(i => i.webkitGetAsEntry ? i.webkitGetAsEntry() : null).filter(Boolean), plats = [...(dt.files || [])];
  if (entrees.length) for (const e of entrees) await lireEntree(e, "", sortie); else plats.filter(fichierUtile).forEach(f => sortie.push({ f, rel: "" }));
  return sortie;
}
/* Envoi de tout un lot en un seul enregistrement (API « git data » de GitHub) : les fichiers d'abord, deux à la fois, puis un commit unique */
const attendre = ms => new Promise(ok => setTimeout(ok, ms));
async function apiTenace(chemin, o) {
  for (let essai = 0; ; essai++) {
    try { return await GH.api(chemin, o); }
    catch (e) { if (essai >= 3 || ![0, 403, 429, 500, 502, 503].includes(e.status)) throw e; await attendre([4000, 15000, 40000][essai]); }
  }
}
async function envoyerLot(L, surProgres, placer) { // placer(fichiers, arbre) : choisit les chemins au dernier moment, sur l'arbre exact du dépôt
  let i = 0, fait = 0;
  const ouvrier = async () => { while (i < L.length) { const x = L[i++]; try { x.sha = (await (await apiTenace("git/blobs", { methode: "POST", corps: { content: b64(await x.f.arrayBuffer()), encoding: "base64" } })).json()).sha; } catch (e) { x.erreur = e.message; x.statut = e.status; } surProgres(++fait); } };
  await Promise.all([ouvrier(), ouvrier()]);
  const ok = L.filter(x => x.sha); if (!ok.length) { const e = new Error(L[0]?.erreur || "Aucun fichier envoyé"); e.status = L[0]?.statut; throw e; }
  await commitArbre(placer ? async base => placer(ok, await lireArbre(base)) : ok.map(x => ({ path: x.chemin, sha: x.sha })), `Hub : dépôt de ${ok.length} fichier${ok.length > 1 ? "s" : ""}`);
}
/* Fenêtre de rangement */
function ouvrirTri(L) {
  const dlg = $("#dlg"), auj = isoJour(new Date());
  if (!L.length) return toast("Aucun fichier à envoyer");
  L.forEach(x => { x.dest = classer(x); x.date = dateDansNom(x.f.name) || dateDansNom(x.rel) || isoJour(new Date(x.f.lastModified || Date.now())); x.trop = x.f.size > TAILLE_MAX; });
  const dossiers = [...new Set(["documents/à trier", DOCS.chemin, ...L.map(x => x.dest).filter(d => d.startsWith("dossier:")).map(d => d.slice(8))])];
  const choix = [["brief", "Brief (Bibliothèque)"], ...coursTous().map(c => ["cours:" + c.id, "Cours · " + c.nom]), ...projets().filter(p => p.type !== "outil").map(p => ["projet:" + p.id, "Projet · " + p.nom]), ...dossiers.map(d => ["dossier:" + d, "Documents · " + (d === "documents" ? "racine" : d.replace(/^documents\//, ""))]), ["ignorer", "Ne pas envoyer"]];
  const options = v => choix.map(([k, l]) => `<option value="${esc(k)}" ${k === v ? "selected" : ""}>${esc(l)}</option>`).join("");
  const bilan = () => { const n = g => L.filter(x => x.dest.split(":")[0] === g).length, P = [[n("brief"), "brief"], [n("cours"), "dans les cours"], [n("projet"), "dans les projets"], [n("dossier"), "dans Documents"], [n("ignorer"), "non envoyé"]].filter(a => a[0]); return P.map(([k, l]) => `${k} ${l}${k > 1 && /brief|envoyé/.test(l) ? "s" : ""}`).join(" · "); };
  const lignes = () => L.map((x, i) => `<div class="tri-ligne${x.dest === "ignorer" ? " ignore" : ""}"><div><b title="${esc(x.f.name)}">${esc(x.f.name)}</b>${x.rel || x.trop ? `<span class="doux petit">${x.trop ? "Plus de 50 Mo : trop lourd pour le dépôt" : esc(x.rel)}</span>` : ""}</div><span class="mono doux petit">${fTaille(x.f.size)}</span><select data-tri="${i}" aria-label="Destination de ${esc(x.f.name)}" ${x.trop ? "disabled" : ""}>${options(x.dest)}</select>${x.dest === "brief" && ext(x.f.name) === "pdf" ? `<input type="date" data-tri-date="${i}" value="${esc(x.date)}" aria-label="Date du brief">` : "<span></span>"}</div>`).join("");
  const total = L.reduce((a, x) => a + x.f.size, 0);
  dlg.classList.add("tri");
  dlg.innerHTML = `<h2>Ranger ${L.length} fichier${L.length > 1 ? "s" : ""} <span class="doux petit">· ${fTaille(total)}</span></h2>
    <p class="doux petit" style="margin-top:6px">Une place est proposée pour chaque fichier, d'après son nom et son dossier. Corrige ce qui ne va pas, puis envoie : rien ne part avant.</p>
    <div class="rang" style="margin-top:10px"><label class="rang petit">Tout mettre dans <select class="saisie" style="width:auto" id="tri-tout"><option value="">(choisir)</option>${options("")}</select></label><span class="doux petit" id="tri-bilan"></span></div>
    <div class="tri-liste" id="tri-liste"></div>
    <div id="tri-etat" class="petit" style="min-height:22px"></div>
    <div class="rang" style="justify-content:flex-end;margin-top:8px"><button class="btn" id="tri-annuler">Annuler</button><button class="btn plein" id="tri-envoyer"></button></div>`;
  const zone = $("#tri-liste"), peindre = () => { const y = zone.scrollTop, n = L.filter(x => x.dest !== "ignorer").length; zone.innerHTML = lignes(); zone.scrollTop = y; $("#tri-bilan").textContent = bilan(); const b = $("#tri-envoyer"); b.textContent = n ? `Envoyer ${n} fichier${n > 1 ? "s" : ""}` : "Rien à envoyer"; b.disabled = !n; };
  zone.onchange = e => { const s = e.target; if (s.dataset.tri) { L[+s.dataset.tri].dest = s.value; peindre(); } else if (s.dataset.triDate && s.value) L[+s.dataset.triDate].date = s.value; };
  $("#tri-tout").onchange = e => { if (!e.target.value) return; L.forEach(x => { if (!x.trop) x.dest = e.target.value; }); peindre(); };
  const fermer = () => { dlg.close(); };
  dlg.onclose = () => { dlg.classList.remove("tri"); dlg.onclose = null; dlg.oncancel = null; };
  $("#tri-annuler").onclick = fermer;
  $("#tri-envoyer").onclick = async () => {
    const E = L.filter(x => x.dest !== "ignorer"), pris = new Set();
    E.forEach(x => { let c = cheminDepot(x), k = 2; while (pris.has(c.toLowerCase())) c = cheminDepot(x).replace(/(\.[^./]+)?$/, `-${k++}$1`); pris.add(c.toLowerCase()); x.chemin = c; });
    $$("select, input, button", dlg).forEach(el => { el.disabled = true; }); dlg.oncancel = e => e.preventDefault();
    const etat = $("#tri-etat"), progres = n => { etat.innerHTML = `<progress max="${E.length}" value="${n}"></progress>Envoi : ${n} sur ${E.length}. Garde l'application ouverte.`; };
    progres(0);
    try {
      try { await envoyerLot(E, progres); }
      catch (e) { // l'envoi groupé n'a pas abouti (jeton sans cet accès, dépôt qui bouge…) : repli sur l'envoi fichier par fichier
        if ([0, 401].includes(e.status)) throw e;
        let n = 0; for (const x of E) { x.erreur = ""; try { const f = new File([x.f], x.chemin.split("/").pop(), { type: x.f.type }); await televerser(f, x.chemin.split("/").slice(0, -1).join("/")); x.sha = "ok"; } catch (er) { x.erreur = er.message; } progres(++n); }
      }
    } catch (e) { etat.innerHTML = `<b class="baisse">Envoi interrompu : ${esc(e.message)}.</b> Rien n'a été rangé. Tu peux relancer.`; $$("select, input, button", dlg).forEach(el => { el.disabled = false; }); dlg.oncancel = null; peindre(); return; }
    const OK = E.filter(x => x.sha), KO = E.filter(x => !x.sha);
    // Inscription des briefs et des documents de cours dans leurs index
    const B = D["morning-brief"].briefs ??= []; let nb = 0, nc = 0;
    OK.filter(x => x.dest === "brief" && ext(x.chemin) === "pdf").forEach(x => { const b = B.find(o => o.date === x.date && (!o.fichier_pdf || o.fichier_pdf === x.chemin)); if (b) b.fichier_pdf = x.chemin; else B.push({ id: uid("b-"), titre: /brief/i.test(x.f.name) && !dateDansNom(x.f.name) ? sansExt(x.f.name) : `Morning brief du ${fDate(x.date)}`, date: x.date, tags: [], tickers: [], themes: [], resume: "", fichier_pdf: x.chemin, texte_indexe: "" }); nb++; });
    OK.filter(x => x.dest.startsWith("cours:")).forEach(x => { const c = coursTous().find(o => o.id === x.dest.slice(6)); if (!c) return; c.documents = tab(c.documents).filter(o => o.fichier !== x.chemin); c.documents.push({ id: uid("d-"), titre: sansExt(x.f.name), type: typeDoc(x.f.name), origine: origines()[0], date: auj, fichier: x.chemin }); c.derniere_maj = auj; nc++; });
    if (nb) { try { etat.innerHTML = "Lecture du texte des briefs pour la recherche…"; await indexerBriefs(OK.filter(x => x.dest === "brief" && ext(x.chemin) === "pdf").map(x => ({ b: B.find(o => o.fichier_pdf === x.chemin), buf: x.f })).filter(y => y.b)); } catch {} }
    const dc = OK.filter(x => x.dest.startsWith("dossier:documents/cours/")); if (dc.length) { inscrireCours(dc.map(x => ({ chemin: x.chemin, nom: x.f.name })), true); nc += dc.length; }
    if (nb) await sauver("morning-brief"); if (nc) await sauver("courses");
    invaliderArbre();
    const np = OK.filter(x => x.dest.startsWith("projet:")).length, nd = OK.filter(x => x.dest.startsWith("dossier:")).length, tri = OK.filter(x => x.dest === "dossier:documents/à trier").length;
    dlg.innerHTML = `<h2>${OK.length} fichier${OK.length > 1 ? "s" : ""} rangé${OK.length > 1 ? "s" : ""}</h2>
      <ul class="liste" style="margin:12px 0">${nb ? `<li>${nb} brief${nb > 1 ? "s" : ""} dans la Bibliothèque</li>` : ""}${nc ? `<li>${nc} document${nc > 1 ? "s" : ""} dans les cours</li>` : ""}${np ? `<li>${np} dans les dossiers de projets (bouton « Documents du projet » de chaque fiche)</li>` : ""}${nd ? `<li>${nd} dans Documents${tri ? `, dont ${tri} dans « à trier »` : ""}</li>` : ""}</ul>
      ${KO.length ? `<p class="baisse petit"><b>${KO.length} fichier${KO.length > 1 ? "s" : ""} non envoyé${KO.length > 1 ? "s" : ""} :</b> ${KO.slice(0, 12).map(x => esc(x.f.name) + " (" + esc(x.erreur || "erreur") + ")").join(", ")}${KO.length > 12 ? "…" : ""}</p>` : ""}
      <div class="rang" style="justify-content:flex-end;margin-top:14px">${nb ? '<button class="btn" data-act="aller" data-v="bibliotheque" data-ferme="1">Voir la Bibliothèque</button>' : ""}${nc ? '<button class="btn" data-act="aller" data-v="cours" data-ferme="1">Voir les cours</button>' : ""}<button class="btn" data-act="aller" data-v="documents" data-ferme="1">Voir les documents</button><button class="btn plein" id="tri-fin">Terminé</button></div>`;
    dlg.oncancel = null; $("#tri-fin").onclick = fermer; $$("[data-ferme]", dlg).forEach(b => b.addEventListener("click", fermer));
    RENDU[S.vue]?.();
  };
  peindre(); dlg.showModal();
}
ACT.triChoisir = d => {
  if (!GH.pret) return toast("Connecte ton dépôt privé pour déposer des fichiers");
  choisirFichiers(F => ouvrirTri(F.filter(fichierUtile).map(f => ({ f, rel: (f.webkitRelativePath || "").split("/").slice(0, -1).join("/") }))), d.accept || "", !!d.dossier);
};
/* Glisser-déposer n'importe où dans la fenêtre */
document.body.insertAdjacentHTML("beforeend", '<div id="zone-depot" aria-hidden="true"><div>Dépose tes fichiers ou tes dossiers ici<small>Ils sont rangés automatiquement, et tu vérifies avant l\'envoi.</small></div></div>');
{
  let survols = 0; const zoneD = $("#zone-depot"), avecFichiers = e => [...(e.dataTransfer?.types || [])].includes("Files"), cacher = () => { survols = 0; zoneD.classList.remove("vu"); };
  addEventListener("dragenter", e => { if (!avecFichiers(e) || $("#dlg").open) return; e.preventDefault(); survols++; zoneD.classList.add("vu"); });
  addEventListener("dragover", e => { if (avecFichiers(e) && !$("#dlg").open) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
  addEventListener("dragleave", e => { if (avecFichiers(e) && --survols <= 0) cacher(); });
  addEventListener("drop", async e => {
    if (!avecFichiers(e) || $("#dlg").open) return;
    e.preventDefault(); cacher();
    if (S.vue === "patrimoine" || PATRI.page()) { const L = await fichiersDeposes(e.dataTransfer); return (PATRI.page() ? PATRI.deposer : patDepot)(L.map(x => x.f)); }
    if (!GH.pret) return toast("Connecte ton dépôt privé pour déposer des fichiers");
    toast("Lecture des fichiers…"); const L = await fichiersDeposes(e.dataTransfer); ouvrirTri(L);
  });
}

/* ============================================================
   15. Offres d'emploi. Le bot de veille (dépôt privé du bot,
       fichier data/jobs.json) trouve les offres et les envoie sur
       Discord ; ici on les lit en direct, on les filtre, et on
       garde ton suivi (intéressé, candidaté, écarté, notes) dans
       le dépôt privé du hub. Le hub ne modifie jamais le bot :
       il peut seulement lancer un passage si le jeton le permet.
   ============================================================ */
const BOT = { donnees: null, erreur: "", charge: 0, jeton: null, vuAvant: null, lance: "", f: { q: "", ville: "", contrat: "", fonction: "", vue: "regarder", top: "", tri: "pertinence" } };
const STATUTS_OFFRE = [["interesse", "Intéressé", "★"], ["candidate", "Candidaté", "✓"], ["ecarte", "Écarté", "✕"]];
const ficheBot = () => projets().find(p => p.type === "bot");
const depotBot = () => { const m = (ficheBot()?.liens?.depot || "").match(/github\.com\/([^/]+)\/([^/#?]+)/); return m ? `${m[1]}/${m[2].replace(/\.git$/, "")}` : (PROFIL().depot_bot || ""); };
const suiviOffres = () => (D.offres ??= JEUX.offres.vide()).suivi ??= {};
const societeOffre = o => /pertinente|^\?$/i.test(o.company || "") || !o.company ? "Société non précisée" : o.company;
/* Bot illisible ou absent : on montre quand même les offres LinkedIn, avec un bandeau */
function seulLinkedin() { const li = fusionLinkedin([]); if (!li.length) return null; BOT.donnees = { offres: li, etat: {}, seulLinkedin: true }; BOT.charge = Date.now(); return BOT.donnees; }
/* Lecture des offres du bot : d'abord avec le jeton du robot, sinon avec celui du dépôt privé */
async function lireBot(forcer) {
  if (BOT.donnees && !forcer && Date.now() - BOT.charge < 10 * 6e4) return BOT.donnees;
  if (!depotBot()) { BOT.erreur = "aucun"; return seulLinkedin(); } // aucun bot de veille relié
  const cles = [...new Set([GH.jetonRobot, GH.jeton].filter(Boolean))]; let derniere = null;
  for (const jeton of cles) {
    try {
      const lire = async f => JSON.parse(await (await GH.api(`contents/${f}?ref=main`, { depot: depotBot(), jeton, brut: true })).text());
      const [jobs, etat] = await Promise.all([lire("data/jobs.json"), lire("data/state.json").catch(() => ({}))]);
      BOT.donnees = { offres: fusionLinkedin(Object.values(jobs || {}).filter(o => o && o.id && o.title)), etat: etat || {} }; BOT.jeton = jeton; BOT.charge = Date.now(); BOT.erreur = "";
      return BOT.donnees;
    } catch (e) { derniere = e; }
  }
  BOT.erreur = !cles.length ? "jeton" : [401, 403, 404].includes(derniere?.status) ? "acces" : derniere?.message || "erreur";
  return BOT.donnees && !BOT.donnees.seulLinkedin ? BOT.donnees : seulLinkedin(); // relecture ratée (hors ligne) : la liste déjà lue reste
}
/* Offres LinkedIn (data/linkedin.json → offres_linkedin, alertes e-mail LinkedIn) : mises au
   format du bot ; une offre déjà trouvée par le bot n'est pas doublée, elle prend le badge LinkedIn */
const cleTitre = t => norm(t).replace(/[^a-z0-9]+/g, " ").replace(/\b(f h|h f|m f|f m|w m|m w)\b/g, " ").replace(/\s+/g, " ").trim();
const cleOffreFus = o => cleSociete(o.company || "") + "|" + cleTitre(o.title);
const idJobLinkedin = u => (String(u || "").match(/linkedin\.com\/(?:comm\/)?jobs\/view\/(?:[^/?#]*-)?(\d+)/) || [])[1] || "";
function offresLinkedin() {
  return tab(D.linkedin?.offres_linkedin).filter(o => o && o.id && o.titre).map(o => {
    const lieu = String(o.lieu || ""), t = String(o.titre);
    return { id: "li:" + o.id, title: t, company: o.entreprise || "", location: lieu,
      city: /paris|la d[ée]fense|neuilly|courbevoie|puteaux/i.test(lieu) ? "Paris" : /gen[eè]v/i.test(lieu) ? "Genève" : lieu.split(/[,(]/)[0].trim(),
      contract: /\b(stage|stagiaire|intern(ship)?|alternance|apprenti)/i.test(t) ? "Stage" : /\bcdi\b/i.test(t) ? "CDI" : "",
      function: /g[ée]rant|portfolio|gestion (de portefeuille|d'actifs|privée)|asset manag|\bpm\b/i.test(t) ? "Gestion / PM" : /risk|risque/i.test(t) ? "Risk" : /middle.?office/i.test(t) ? "Middle office" : /analys|research|recherche/i.test(t) ? "Analyste" : "",
      url: o.lien || "", found_at: (o.date || o.vu_le || "") + "T12:00:00", source: "LinkedIn", active: true, linkedin: true };
  });
}
function fusionLinkedin(bot) {
  const parCle = new Map(), parJob = new Map();
  bot.forEach(o => { parCle.set(cleOffreFus(o), o); const j = idJobLinkedin(o.url); if (j) parJob.set(j, o); });
  const ajout = [];
  offresLinkedin().forEach(o => {
    const j = idJobLinkedin(o.url), meme = (j && parJob.get(j)) || parCle.get(cleOffreFus(o));
    if (meme) meme.linkedin = true; else { ajout.push(o); parCle.set(cleOffreFus(o), o); if (j) parJob.set(j, o); }
  });
  return [...bot, ...ajout];
}
/* Contacts du carnet réseau dans la même société (premier mot significatif du nom) */
const cleSociete = n => norm(n).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).find(m => m.length > 2 && !["banque", "groupe", "group", "the", "les", "asset", "fonds"].includes(m)) || "";
function contactsChez(societe) { const k = cleSociete(societe); return k ? contacts().filter(c => cleSociete(c.entreprise || "") === k) : []; }
const vuOffres = () => LS.lire("hub.offres.vu", "") || new Date(Date.now() - 2 * 864e5).toISOString(); // première visite : les offres des deux derniers jours comptent comme nouvelles
const nouvelleOffre = o => BOT.vuAvant && o.found_at > BOT.vuAvant;
/* Pertinence, comme le bot sur Discord : une couleur par fonction, et en tête les stages
   en gestion ou en analyse (puis les offres avec 2027 dans le titre, puis Paris avant Genève) */
const FN_OFFRE = { "Gestion / PM": "pm", "Analyste": "an", "Risk": "risk", "Middle office": "mo" };
const RANG_FN = { "Gestion / PM": 0, "Analyste": 1, "Risk": 2, "Middle office": 3 };
const fnOffre = o => FN_OFFRE[o.function] || "autre";
function pertinence(o) { // 3 : stage en gestion ou analyse ; 2 : autre stage ; 1 : gestion ou analyse hors stage ; 0 : le reste
  const coeur = o.function === "Gestion / PM" || o.function === "Analyste";
  return o.contract === "Stage" ? (coeur ? 3 : 2) : (coeur ? 1 : 0);
}
const cleTri = o => [3 - pertinence(o), /\b2027\b/.test(o.title || "") ? 0 : 1, RANG_FN[o.function] ?? 9, o.city === "Paris" ? 0 : o.city === "Genève" ? 1 : 2];
function triPertinence(a, b) { const x = cleTri(a), y = cleTri(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return String(b.found_at).localeCompare(String(a.found_at)); }
function offresFiltrees() {
  const S2 = suiviOffres(), f = BOT.f, mots = jetons(f.q);
  let L = tab(BOT.donnees?.offres);
  // les offres suivies que le bot ne liste plus restent visibles dans « Mon suivi »
  if (f.vue === "suivi" || f.vue === "ecartees") Object.entries(S2).forEach(([id, s]) => { if (!L.some(o => o.id === id) && s.offre) L = [...L, { ...s.offre, id, active: false }]; });
  return L.filter(o => {
    const st = S2[o.id]?.statut || "";
    if (f.vue === "regarder" && (!o.active || st === "ecarte")) return false;
    if (f.vue === "suivi" && !["interesse", "candidate"].includes(st)) return false;
    if (f.vue === "ecartees" && st !== "ecarte") return false;
    if (f.ville && o.city !== f.ville) return false;
    if (f.contrat && (f.contrat === "Autres" ? ["Stage", "CDI"].includes(o.contract) : o.contract !== f.contrat)) return false;
    if (f.fonction && o.function !== f.fonction) return false;
    if (f.top && pertinence(o) < 3) return false;
    return mots.every(m => norm([o.title, o.company, o.location, o.source].join(" ")).includes(m));
  }).sort(f.tri === "date" ? (a, b) => String(b.found_at).localeCompare(String(a.found_at)) : triPertinence);
}
function ligneOffre(o) {
  const s = suiviOffres()[o.id] || {}, soc = societeOffre(o), C = soc === "Société non précisée" ? [] : contactsChez(soc);
  const p = pertinence(o);
  return `<article class="of${s.statut ? " of-" + s.statut : ""}${o.active === false ? " of-close" : ""}${p === 3 ? " of-top" : p <= 1 ? " of-bas" : ""}" data-fn="${fnOffre(o)}">
    <div class="of-tete">${p === 3 ? '<span class="of-match">★ Pour toi</span>' : ""}<b class="of-soc">${esc(soc)}</b>${o.function ? `<span class="of-fn">${esc(o.function)}</span>` : ""}<span class="doux">${esc([o.city, o.contract].filter(Boolean).join(" · "))}</span>${nouvelleOffre(o) ? '<span class="puce or">Nouvelle</span>' : ""}${o.linkedin ? '<span class="puce of-li" title="Vue dans les alertes LinkedIn">LinkedIn</span>' : ""}${/\b2027\b/.test(o.title) ? '<span class="puce">2027</span>' : ""}${o.active === false ? '<span class="puce">plus en ligne</span>' : ""}</div>
    <a class="of-titre" href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.title.replace(/\s+/g, " "))}</a>
    <div class="of-pied"><span class="doux petit">Trouvée le ${esc(fDate(String(o.found_at).slice(0, 10)))}${o.source ? " · " + esc(o.source) : ""}</span>
      ${C.length ? `<button class="lien-btn petit" data-act="ofContacts" data-s="${esc(soc)}">${C.length} contact${C.length > 1 ? "s" : ""} chez ${esc(soc.split(/\s+/)[0])}</button>` : ""}
      <span class="of-actions">${STATUTS_OFFRE.map(([k, l, p]) => `<button class="btn mini of-b-${k}" data-act="ofStatut" data-id="${esc(o.id)}" data-s="${k}" aria-pressed="${s.statut === k}" title="${l}" aria-label="${l}">${p}<span class="of-lib"> ${l}</span></button>`).join("")}<button class="btn mini" data-act="ofNote" data-id="${esc(o.id)}" title="Ajouter une note">Note</button></span></div>
    ${s.note ? `<p class="of-note">${esc(s.note)}</p>` : ""}</article>`;
}
RENDU.bot = async () => {
  const v = $("#v-bot"), b = ficheBot(), L = b?.liens || {}, f = BOT.f;
  const lien = (u, t, plein) => (u = urlSure(u)) ? `<a class="btn ${plein ? "plein" : ""}" href="${esc(u)}" target="_blank" rel="noopener"${attrApp(u)}>${t}</a>` : "";
  const tete = `<header><div class="sur">Offres · bot de veille</div><h1>Les offres</h1><p>Ce que le bot trouve chaque jour à Paris et Genève (il les envoie aussi sur Discord), et ton suivi : intéressé, candidaté, écarté.</p></header>`;
  if (!BOT.vuAvant) { BOT.vuAvant = vuOffres(); LS.ecrire("hub.offres.vu", new Date().toISOString()); }
  if (!BOT.donnees && GH.pret) { v.innerHTML = tete + `<p class="doux">Lecture des offres du bot…</p>`; await lireBot(); if (S.vue !== "bot") return; }
  const liens = `<span class="rang">${lien(L.discord, "Salon Discord")}${lien(L.depot ? L.depot + "/blob/HEAD/OFFRES.md" : "", "Liste sur GitHub")}${b ? `<button class="btn" data-act="editerFiche" data-id="${esc(b.id)}">Liens du bot</button>` : ""}</span>`;
  if (!BOT.donnees && BOT.erreur === "aucun" && GH.pret) {
    v.innerHTML = tete + `<div class="carte of-acces"><h2>Aucun bot de veille relié</h2><p style="color:var(--encre2)">Cet onglet affiche les offres d'un bot de veille : un dépôt GitHub qui écrit ses offres dans <code>data/jobs.json</code>. Si tu en as un, indique son dépôt dans ton profil (Réglages › Profil) ou dans une fiche de type « bot ». Sinon, tu peux masquer cet onglet dans Réglages › Vues.</p><div class="rang" style="margin-top:10px"><button class="btn plein" data-act="profilModifier">Modifier mon profil</button></div></div>`;
    return;
  }
  if (!BOT.donnees) {
    v.innerHTML = tete + `<div class="carte of-acces"><h2>${!GH.pret ? "Connecte ton dépôt privé" : "Donne au hub l'accès en lecture au dépôt du bot"}</h2>
      ${!GH.pret ? `<p>Les offres se lisent avec ton jeton GitHub (Réglages).</p>` : `<p style="color:var(--encre2)">Le dépôt du bot (${esc(depotBot())}) est privé : le hub a besoin d'un jeton qui peut le lire. Le plus simple : ajouter ce dépôt à ton jeton « Hub robot ».</p>
      <ol class="petit"><li>Ouvre <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener">github.com/settings/personal-access-tokens</a> et clique sur ton jeton <b>Hub robot</b> (crée-le s'il n'existe pas : Réglages › Robot du marché › « Comment créer ce jeton »).</li>
      <li><b>Repository access</b> : ajoute <b>${esc(depotBot().split("/")[1])}</b> à côté de Hub_Global.</li>
      <li><b>Permissions</b> : <b>Contents : Read-only</b> (pour lire les offres) et garde <b>Actions : Read and write</b> (pour lancer la veille depuis l'app).</li>
      <li>Enregistre (<b>Update</b>). Le jeton reste le même : rien à recoller dans l'app.</li></ol>
      ${BOT.erreur && BOT.erreur !== "acces" && BOT.erreur !== "jeton" ? `<p class="baisse petit">Erreur : ${esc(BOT.erreur)}</p>` : ""}
      <div class="rang" style="margin-top:10px"><button class="btn plein" data-act="ofRecharger">J'ai donné l'accès : réessayer</button>${!GH.jetonRobot ? '<button class="btn" data-act="aller" data-v="reglages">Ajouter le jeton du robot</button>' : ""}</div>`}
      <p class="doux petit" style="margin-top:12px">En attendant, les offres arrivent toujours sur Discord.</p><div style="margin-top:8px">${liens}</div></div>`;
    return;
  }
  const E = BOT.donnees.etat || {}, S2 = suiviOffres(), toutes = BOT.donnees.offres, actives = toutes.filter(o => o.active), neuves = actives.filter(nouvelleOffre).length;
  const nb = k => Object.values(S2).filter(s => s.statut === k).length;
  const liste = offresFiltrees(), pourToi = actives.filter(o => pertinence(o) === 3 && S2[o.id]?.statut !== "ecarte").length;
  const puce = (cle, val, lib) => `<button class="puce" aria-pressed="${f[cle] === val}" data-act="ofFiltre" data-k="${cle}" data-v="${esc(val)}">${esc(lib)}</button>`;
  const vues = [["regarder", "À regarder", actives.filter(o => S2[o.id]?.statut !== "ecarte").length], ["suivi", "Mon suivi", nb("interesse") + nb("candidate")], ["ecartees", "Écartées", nb("ecarte")], ["toutes", "Toutes", toutes.length]];
  const groupes = [["Aujourd'hui", 0, 0], ["Hier", 1, 1], ["Cette semaine", 2, 6], ["Plus tôt", 7, 1e9]];
  const corps = liste.length ? groupes.map(([t, a, z]) => { const g = liste.filter(o => { const j = joursDepuis(String(o.found_at).slice(0, 10)); return j >= a && j <= z; }); return g.length ? `<h3 class="of-groupe">${t} <span class="doux petit">· ${g.length}</span></h3>${g.slice(0, 150).map(ligneOffre).join("")}${g.length > 150 ? `<p class="doux petit">et ${g.length - 150} autres : affine les filtres.</p>` : ""}` : ""; }).join("")
    : `<div class="vide"><b>Aucune offre ici</b>${f.vue === "suivi" ? "Marque une offre « Intéressé » ou « Candidaté » pour la retrouver ici." : "Modifie les filtres."}</div>`;
  v.innerHTML = tete + (BOT.donnees.seulLinkedin ? `<div class="bandeau"><span><b>Offres du bot non lues</b> (${esc(BOT.erreur === "aucun" ? "aucun bot relié" : BOT.erreur === "jeton" ? "jeton manquant" : BOT.erreur === "acces" ? "accès refusé au dépôt du bot" : BOT.erreur)}) : seules les offres LinkedIn sont affichées.</span></div>` : "") + `<div class="of-etat carte"><div><div class="sur">Dernier passage du bot</div><b>${E.last_run ? esc(fHeure(E.last_run)) : "inconnu"}</b><span class="doux petit">${E.last_new != null ? ` · ${E.last_new} nouvelle${E.last_new > 1 ? "s" : ""} à ce passage` : ""} · ${actives.length} offres en ligne · <b style="color:var(--f-pm)">${pourToi} pour toi</b>${neuves ? ` · <b class="hausse">${neuves} depuis ta dernière visite</b>` : ""}</span>${BOT.lance ? `<p class="petit" style="margin-top:4px">${esc(BOT.lance)}</p>` : ""}</div>
      <span class="rang"><button class="btn plein" data-act="ofLancer" ${/en cours/.test(BOT.lance) ? "disabled" : ""}>Lancer la veille</button><button class="btn" data-act="ofRecharger">Recharger</button>${liens}</span></div>
    <div class="seg of-vues" role="tablist" aria-label="Offres affichées">${vues.map(([k, l, n]) => `<button role="tab" aria-selected="${f.vue === k}" aria-pressed="${f.vue === k}" data-act="ofFiltre" data-k="vue" data-v="${k}">${l} <span class="doux">${n}</span></button>`).join("")}</div>
    <div class="of-filtres"><input class="saisie" type="search" id="of-q" placeholder="Chercher un poste ou une société" aria-label="Chercher une offre" value="${esc(f.q)}">
      <div class="rang">${puce("top", "1", "★ Pour toi")}${puce("tri", "pertinence", "Par pertinence")}${puce("tri", "date", "Par date")}</div>
      <div class="rang">${puce("ville", "", "Toutes villes")}${puce("ville", "Paris", "Paris")}${puce("ville", "Genève", "Genève")}</div>
      <div class="rang">${puce("contrat", "", "Tous contrats")}${puce("contrat", "Stage", "Stage")}${puce("contrat", "CDI", "CDI")}${puce("contrat", "Autres", "Autres")}</div>
      <div class="rang">${puce("fonction", "", "Toutes fonctions")}${["Gestion / PM", "Analyste", "Risk", "Middle office"].map(x => puce("fonction", x, x)).join("")}</div></div>
    <div class="of-legende petit"><span>Couleurs du bot Discord :</span>${Object.entries(FN_OFFRE).map(([n, k]) => `<span data-fn="${k}"><i></i>${esc(n)}</span>`).join("")}<span data-fn="pm"><span class="of-match">★ Pour toi</span> stage en gestion ou en analyse</span></div>
    <p class="doux petit" style="margin:4px 0 10px">${liste.length} offre${liste.length > 1 ? "s" : ""}</p>${corps}`;
  const q = $("#of-q"); q.oninput = () => { f.q = q.value; const p = q.selectionStart; RENDU.bot().then(() => { const i = $("#of-q"); i?.focus(); i?.setSelectionRange(p, p); }); };
};
/* Lancer un passage du bot (droit Actions sur son dépôt), puis guetter son résultat */
async function lancerVeille() {
  const jeton = GH.jetonRobot || GH.jeton; if (!jeton) return toast("Il faut le jeton du robot (Réglages)");
  BOT.lance = "Veille en cours : le bot lit environ 180 sites, compte 10 à 30 minutes. Les nouvelles offres arrivent aussi sur Discord."; RENDU.bot();
  try { await GH.api("actions/workflows/veille.yml/dispatches", { methode: "POST", corps: { ref: "main" }, depot: depotBot(), jeton }); }
  catch (e) { BOT.lance = e.status === 403 || e.status === 404 ? "Lancement refusé : le jeton « Hub robot » doit avoir « Actions : Read and write » sur le dépôt du bot." : "Lancement impossible : " + e.message; if (S.vue === "bot") RENDU.bot(); return; }
  const avant = BOT.donnees?.etat?.last_run;
  for (let k = 0; k < 40; k++) {
    await attendre(45000);
    const d = await lireBot(true);
    if (d && d.etat?.last_run && d.etat.last_run !== avant) { BOT.lance = `Veille terminée : ${d.etat.last_new || 0} nouvelle${d.etat.last_new > 1 ? "s" : ""} offre${d.etat.last_new > 1 ? "s" : ""}.`; if (S.vue === "bot") RENDU.bot(); toast(BOT.lance); return; }
  }
  BOT.lance = "La veille n'a pas encore fini : recharge plus tard."; if (S.vue === "bot") RENDU.bot();
}
function changerStatut(id, statut) {
  const S2 = suiviOffres(), o = tab(BOT.donnees?.offres).find(x => x.id === id) || S2[id]?.offre, s = S2[id] ||= {};
  s.statut = s.statut === statut ? "" : statut; s.maj = AUJ();
  if (o) s.offre = { title: o.title, company: o.company, city: o.city, contract: o.contract, function: o.function, url: o.url, found_at: o.found_at, source: o.source };
  if (!s.statut && !s.note) delete S2[id];
  sauver("offres"); RENDU.bot(); if (s.statut === "candidate") toast("Noté comme candidaté. Pense à une relance dans 10 jours (Calendrier).");
}
Object.assign(ACT, {
  ofFiltre: d => { BOT.f[d.k] = BOT.f[d.k] === d.v && !["vue", "tri"].includes(d.k) ? "" : d.v; RENDU.bot(); },
  ofStatut: d => changerStatut(d.id, d.s),
  ofNote: d => { const S2 = suiviOffres(), s = S2[d.id] || {}, n = prompt("Note sur cette offre (vide pour effacer) :", s.note || ""); if (n === null) return; const o = tab(BOT.donnees?.offres).find(x => x.id === d.id) || s.offre; S2[d.id] = { ...s, note: n.trim(), maj: AUJ(), ...(o ? { offre: { title: o.title, company: o.company, city: o.city, contract: o.contract, function: o.function, url: o.url, found_at: o.found_at, source: o.source } } : {}) }; if (!S2[d.id].statut && !S2[d.id].note) delete S2[d.id]; sauver("offres"); RENDU.bot(); },
  ofContacts: d => { filtreN.q = d.s.split(/\s+/)[0]; location.hash = "#/reseau"; },
  ofRecharger: async () => { BOT.donnees = null; BOT.erreur = ""; await lireBot(true); RENDU.bot(); },
  ofLancer: () => lancerVeille()
});
/* Carte de l'accueil : offres arrivées depuis la dernière visite de l'onglet */
const nbOffresNeuves = () => { if (!vuesVisibles().includes("bot") || !BOT.donnees) return 0; const vu = vuOffres(), S2 = suiviOffres(); return BOT.donnees.offres.filter(o => o.active && S2[o.id]?.statut !== "ecarte" && o.found_at > vu).length; };
function carteOffres() {
  if (!vuesVisibles().includes("bot") || !BOT.donnees) return "";
  const vu = vuOffres(), S2 = suiviOffres(), A = BOT.donnees.offres.filter(o => o.active && S2[o.id]?.statut !== "ecarte");
  const neuves = A.filter(o => o.found_at > vu).sort(triPertinence), stages = (neuves.length ? neuves : A.filter(o => pertinence(o) === 3 || !A.some(x => pertinence(x) === 3)).sort((a, b) => String(b.found_at).localeCompare(String(a.found_at)))).slice(0, 3), top = A.filter(o => pertinence(o) === 3).length;
  return carteA("offres", "Offres", `<div class="acc-chiffre"><b class="mono">${neuves.length}</b><span>nouvelle${neuves.length > 1 ? "s" : ""} depuis ta dernière visite · ${top} pour toi</span></div>${stages.map(o => `<a class="acc-ligne" data-fn="${fnOffre(o)}" href="${esc(o.url)}" target="_blank" rel="noopener"><span><b>${pertinence(o) === 3 ? "★ " : ""}${esc(o.title.replace(/\s+/g, " ").slice(0, 70))}</b><span class="doux">${esc(societeOffre(o))} · ${esc([o.city, o.contract].filter(Boolean).join(" · "))}</span></span></a>`).join("")}<div class="acc-actions"><button class="btn" data-act="aller" data-v="bot">Toutes les offres</button></div>`, { vue: "bot" });
}

/* ============================================================
   15 bis. Calendrier : événements modifiables, catégories en
      couleur avec leur pictogramme, rappels. Les examens des
      cours et les relances du carnet réseau s'y ajoutent tout
      seuls (lecture seule). Tout est enregistré dans le dépôt
      privé. Les rappels sonnent sur le téléphone : le bouton
      « Ajouter à mon agenda » envoie l'événement, avec son
      alarme, dans l'agenda de l'appareil (fichier .ics).
   ============================================================ */
const RAPPELS = { "Aucun": null, "À l'heure": 0, "10 minutes avant": 10, "30 minutes avant": 30, "1 heure avant": 60, "2 heures avant": 120, "La veille": 1440, "2 jours avant": 2880, "1 semaine avant": 10080 };
const REPETITIONS = { "Aucune": null, "Chaque semaine": "WEEKLY", "Chaque mois": "MONTHLY", "Chaque année": "YEARLY" };
const CATEGORIES_DEFAUT = [
  { nom: "Cours", couleur: "#6B4FA0", icone: "cours" }, { nom: "Examen", couleur: "#C2452F", icone: "cible" }, { nom: "Entretien", couleur: "#2B5FA8", icone: "mallette" },
  { nom: "Networking", couleur: "#2E7D9A", icone: "reseau" }, { nom: "Révisions", couleur: "#B8862B", icone: "livre" }, { nom: "Échéance", couleur: "#C0692B", icone: "horloge" }, { nom: "Événement", couleur: "#1F7A6B", icone: "etoile" }, { nom: "Perso", couleur: "#28734F", icone: "coeur" }
];
const isoJour = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const deIso = s => { const [a, m, j] = String(s).split("-").map(Number); return new Date(a, (m || 1) - 1, j || 1, 12); };
const CAL = { mois: null, jour: isoJour(new Date()), masquees: new Set(), vue: ["mois", "semaine", "jour"].includes(LS.lire("hub.cal.vue", "")) ? LS.lire("hub.cal.vue", "") : (innerWidth < 700 ? "jour" : "semaine") };
const evenements = () => tab(D.calendrier?.evenements);
const categories = () => { const c = tab(D.calendrier?.categories); return c.length ? c : CATEGORIES_DEFAUT; };
const categorie = nom => categories().find(c => c.nom === nom) || { nom: nom || "Autre", couleur: "#6B7385", icone: "calendrier" };
const pictoEv = e => PICTOS[e.icone] ? e.icone : (PICTOS[categorie(e.categorie).icone] ? categorie(e.categorie).icone : "calendrier");
const svgPicto = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${PICTOS[k] || PICTOS.calendrier}</svg>`;
async function majCalendrier() { await sauver("calendrier"); RENDU.calendrier(); if (S.vue === "accueil") RENDU.accueil(); }
/* Événements déduits des autres vues : examens de la base de cours, relances du carnet réseau */
function evenementsLies() {
  return [
    ...tab(D.courses?.cours).filter(c => c.examen?.date).map(c => ({ id: "x-" + c.id, titre: "Examen : " + c.nom, date: c.examen.date, debut: c.examen.heure || "", categorie: "Examen", notes: c.examen.format || "", lie: "cours", rappel: "La veille" })),
    ...tab(D.networking?.contacts).filter(c => c.prochaine_relance && A_AGIR.includes(c.statut)).map(c => ({ id: "r-" + c.id, titre: (c.statut === "Envoyé" ? "Relance : " : "Réseau : ") + c.nom, date: c.prochaine_relance, debut: "", categorie: "Networking", notes: [c.prochaine_action, [c.poste, c.entreprise].filter(Boolean).join(", ")].filter(Boolean).join(" · "), lie: "reseau", rappel: "À l'heure" }))
  ];
}
/* Toutes les occurrences entre deux jours (répétitions comprises), triées par date puis par heure */
function occurrences(de, a) {
  const res = [], tous = [...evenements(), ...evenementsLies()].filter(e => e.date && !CAL.masquees.has(categorie(e.categorie).nom));
  for (let d = deIso(de), fin = deIso(a); d <= fin; d.setDate(d.getDate() + 1)) {
    const iso = isoJour(d);
    tous.forEach(e => {
      if (iso < e.date || (e.jusqua && iso > e.jusqua) || tab(e.sauf).includes(iso)) return; const o = deIso(e.date), rep = REPETITIONS[e.repetition];
      if (iso === e.date || (!rep && e.au && iso <= e.au) || (rep === "WEEKLY" && o.getDay() === d.getDay()) || (rep === "MONTHLY" && o.getDate() === d.getDate()) || (rep === "YEARLY" && o.getDate() === d.getDate() && o.getMonth() === d.getMonth())) res.push({ e, date: iso });
    });
  }
  return res.sort((x, y) => x.date.localeCompare(y.date) || (x.e.debut || "").localeCompare(y.e.debut || ""));
}
/* Fichier d'agenda (.ics) : heure locale, alarme, répétition. Reconnu par les agendas d'Apple, de Google et d'Outlook. */
function ics(evs) {
  const net = s => String(s || "").replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n"), jour = s => s.replaceAll("-", ""), plier = l => l.replace(/(.{70})(?=.)/g, "$1\r\n ");
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Hub//Calendrier//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"], tampon = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  evs.forEach(e => {
    L.push("BEGIN:VEVENT", `UID:${e.id}@hub`, `DTSTAMP:${tampon}`);
    if (e.debut) { const h = t => t.replace(":", "") + "00"; let fin = e.fin && e.fin !== e.debut ? e.fin : null; const lend = deIso(e.date); if (fin && fin < e.debut) lend.setDate(lend.getDate() + 1); if (!fin) { const [hh, mm] = e.debut.split(":").map(Number), m = Math.min(23 * 60 + 59, hh * 60 + mm + 60); fin = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; }
      L.push(`DTSTART:${jour(e.date)}T${h(e.debut)}`, `DTEND:${jour(isoJour(lend))}T${h(fin)}`); }
    else { const d = deIso(!REPETITIONS[e.repetition] && e.au > e.date ? e.au : e.date); d.setDate(d.getDate() + 1); L.push(`DTSTART;VALUE=DATE:${jour(e.date)}`, `DTEND;VALUE=DATE:${jour(isoJour(d))}`); }
    L.push(`SUMMARY:${net(e.titre)}`); if (e.lieu) L.push(`LOCATION:${net(e.lieu)}`); if (e.notes) L.push(`DESCRIPTION:${net(e.notes)}`); if (e.categorie) L.push(`CATEGORIES:${net(e.categorie)}`);
    const rep = REPETITIONS[e.repetition]; if (rep) { L.push(`RRULE:FREQ=${rep}${e.jusqua ? `;UNTIL=${jour(e.jusqua)}${e.debut ? "T235959" : ""}` : ""}`); tab(e.sauf).forEach(d => L.push(e.debut ? `EXDATE:${jour(d)}T${e.debut.replace(":", "")}00` : `EXDATE;VALUE=DATE:${jour(d)}`)); } // sauf : les séances retirées
    else if (e.debut && e.au > e.date) L.push(`RRULE:FREQ=DAILY;UNTIL=${jour(e.au)}T235959`);
    const min = RAPPELS[e.rappel]; if (min != null) L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${net(e.titre)}`, `TRIGGER:${min ? (min % 1440 === 0 ? `-P${min / 1440}D` : `-PT${min}M`) : "PT0M"}`, "END:VALARM");
    L.push("END:VEVENT");
  });
  L.push("END:VCALENDAR"); return L.map(plier).join("\r\n") + "\r\n";
}
async function versAgenda(evs, nom) {
  if (!evs.length) { toast("Aucun événement à envoyer"); return; }
  const texte = ics(evs), fichier = new File([texte], nom, { type: "text/calendar" });
  if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [fichier] })) { try { await navigator.share({ files: [fichier] }); return; } catch (err) { if (err.name === "AbortError") return; } } // téléphone : la feuille de partage propose l'agenda
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texte], { type: "text/calendar" })); a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast("Fichier d'agenda créé : ouvre-le pour l'ajouter");
}
/* Import de l'emploi du temps SKEMA : texte copié depuis la page « My Calendar » (une ligne par séance).
   Réimporter le même texte ne crée pas de doublon : chaque séance garde le même identifiant. */
function importerSkema(texte, tout, rappel) {
  const MOIS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 }, vus = new Set(), res = { total: 0, ajoutes: 0, maj: 0 }, L = D.calendrier.evenements ??= [];
  const joli = s => s.toLowerCase().replace(/(^|[\s(&/-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(With|And|Of|For|In)\b/g, m => m.toLowerCase());
  String(texte).split(/\r?\n/).forEach(l => {
    const m = l.trim().match(/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{2}:\d{2}) - (\d{2}:\d{2}) (.+)$/); if (!m) return;
    const date = `${m[3]}-${String(MOIS[m[2]]).padStart(2, "0")}-${m[1].padStart(2, "0")}`; let [nom, ...reste] = m[6].split(" / "); nom = nom.trim(); const lieu = reste.join(" / ").trim();
    const ev = /^(event |ev[èe]nement|activit)/i.test(nom); if (ev && !tout && m[4] === "08:00" && m[5] === "18:00") return; // salons et périodes affichés tous les jours pendant des semaines
    nom = nom.replace(/^Event /, ""); if (!ev) nom = joli(nom.replace(/\s*\([^)]*$/, "")); // un titre coupé au milieu d'une parenthèse perd ce morceau
    const id = "sk-" + date + "-" + m[4].replace(":", "") + "-" + hache(nom), cle = id; if (vus.has(cle)) return; vus.add(cle); res.total++;
    const neuf = { id, titre: nom, date, debut: m[4], fin: m[5], categorie: ev ? "Événement" : "Cours", icone: "auto", rappel, repetition: "Aucune", jusqua: "", lieu, notes: "" }, deja = L.find(x => x.id === id);
    if (deja) { Object.assign(deja, { debut: neuf.debut, fin: neuf.fin, lieu: neuf.lieu }); res.maj++; } else { L.push(neuf); res.ajoutes++; }
  });
  if (res.ajoutes && tab(D.calendrier.categories).length) ["Cours", "Événement"].forEach(n => { if (!D.calendrier.categories.some(c => c.nom === n)) D.calendrier.categories.push({ ...CATEGORIES_DEFAUT.find(c => c.nom === n) }); });
  return res;
}
const fHoraire = e => e.debut ? (e.fin && e.fin > e.debut ? `${e.debut} – ${e.fin}` : e.debut) : "Toute la journée";
RENDU.calendrier = () => {
  const v = $("#v-calendrier"), auj = isoJour(new Date()); CAL.mois ??= auj.slice(0, 7);
  const [an, mo] = CAL.mois.split("-").map(Number), premier = new Date(an, mo - 1, 1, 12), decal = (premier.getDay() + 6) % 7, debut = new Date(an, mo - 1, 1 - decal, 12), nbSem = Math.ceil((decal + new Date(an, mo, 0).getDate()) / 7);
  const lundi = deIso(CAL.jour); lundi.setDate(lundi.getDate() - (lundi.getDay() + 6) % 7);
  const jours = CAL.vue === "jour" ? [CAL.jour] : CAL.vue === "semaine" ? Array.from({ length: 7 }, (_, i) => { const d = new Date(lundi); d.setDate(lundi.getDate() + i); return isoJour(d); }) : Array.from({ length: nbSem * 7 }, (_, i) => { const d = new Date(debut); d.setDate(debut.getDate() + i); return isoJour(d); });
  const titre = CAL.vue === "jour" ? deIso(CAL.jour).toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : CAL.vue === "semaine" ? `${deIso(jours[0]).toLocaleDateString(LOC(), jours[0].slice(0, 7) === jours[6].slice(0, 7) ? { day: "numeric" } : { day: "numeric", month: "short" })} – ${deIso(jours[6]).toLocaleDateString(LOC(), { day: "numeric", month: "long", year: "numeric" })}` : premier.toLocaleDateString(LOC(), { month: "long", year: "numeric" });
  const parJour = new Map(); occurrences(jours[0], jours[jours.length - 1]).forEach(o => { (parJour.get(o.date) || parJour.set(o.date, []).get(o.date)).push(o.e); });
  const dans60 = new Date(); dans60.setDate(dans60.getDate() + 60); const aVenir = occurrences(auj, isoJour(dans60)).slice(0, 8);
  const pastille = (e, d) => `<span class="cal-ev" style="--c:${esc(categorie(e.categorie).couleur)}" data-act="calOuvrir" data-id="${esc(e.id)}" data-d="${d}" title="${esc(e.titre)}">${svgPicto(pictoEv(e))}${e.debut ? `<i>${esc(e.debut)}</i>` : ""}<b>${esc(e.titre)}</b></span>`;
  const ligne = (e, d, avecDate) => `<div class="cal-ligne" style="--c:${esc(categorie(e.categorie).couleur)}"><span class="cal-tuile">${svgPicto(pictoEv(e))}</span><div><b>${esc(e.titre)}</b>
      <span class="doux petit">${avecDate ? esc(deIso(d).toLocaleDateString(LOC(), { weekday: "short", day: "numeric", month: "short" })) + " · " : ""}${esc(fHoraire(e))}${e.lieu ? " · " + esc(e.lieu) : ""}</span>
      ${avecDate ? "" : `<span class="rang" style="margin-top:6px;gap:6px"><span class="puce"><i style="background:var(--c)"></i>${esc(categorie(e.categorie).nom)}</span>${RAPPELS[e.rappel] != null ? `<span class="puce">Rappel : ${esc(e.rappel.toLowerCase())}</span>` : ""}${REPETITIONS[e.repetition] ? `<span class="puce">${esc(e.repetition)}</span>` : ""}</span>`}
      ${e.notes && !avecDate ? `<p class="petit" style="color:var(--encre2);margin-top:6px;white-space:pre-wrap">${esc(e.notes)}</p>` : ""}
      ${avecDate ? "" : `<span class="rang" style="margin-top:8px">${e.lie ? `<button class="btn mini" data-act="aller" data-v="${e.lie}">Ouvrir dans ${e.lie === "cours" ? "Cours" : "Réseau"}</button>` : `<button class="btn mini" data-act="calEditer" data-id="${esc(e.id)}">Modifier</button>`}<button class="btn mini plein" data-act="calAgenda" data-id="${esc(e.id)}">Ajouter à mon agenda</button></span>`}</div></div>`;
  // Vues semaine et jour : une colonne par jour, les heures en ordonnée, les événements placés à leur horaire
  const min = t => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); }, finDe = e => e.fin && e.fin > e.debut ? min(e.fin) : Math.min(1439, min(e.debut) + 60);
  const horaires = jours.flatMap(d => (parJour.get(d) || []).filter(e => e.debut)), h0 = Math.min(8, ...horaires.map(e => Math.floor(min(e.debut) / 60))), h1 = Math.max(19, ...horaires.map(e => Math.ceil(finDe(e) / 60))), HH = CAL.vue === "jour" ? 76 : petitEcran() ? 56 : 66;
  const colonne = d => { // les événements qui se chevauchent se partagent la largeur
    const E = (parJour.get(d) || []).filter(e => e.debut).map(e => ({ e, a: min(e.debut), b: finDe(e) })).sort((x, y) => x.a - y.a || y.b - x.b); let groupe = [], finG = -1; const poses = [];
    const clore = () => { const n = Math.max(1, ...groupe.map(g => g.col + 1)); groupe.forEach(g => { g.n = n; poses.push(g); }); groupe = []; };
    E.forEach(x => { if (groupe.length && x.a >= finG) clore(); const prises = new Set(groupe.filter(g => g.b > x.a).map(g => g.col)); let c = 0; while (prises.has(c)) c++; x.col = c; groupe.push(x); finG = Math.max(finG, x.b); }); clore();
    const estPause = e => /pause|repas|d[ée]jeuner|d[îi]ner|petit-d[ée]j|go[ûu]ter/i.test(categorie(e.categorie).nom + " " + e.titre);
    return poses.map(p => { const px = (p.b - p.a) / 60 * HH, cls = px < 26 ? " mini" : p.b - p.a < 50 ? " court" : "", fin = p.e.fin && p.e.fin > p.e.debut ? p.e.fin : "";
      return `<div class="cal-bloc${cls}${estPause(p.e) ? " pause" : ""}" style="--c:${esc(categorie(p.e.categorie).couleur)};top:${((p.a - h0 * 60) / 60 * HH + 1).toFixed(1)}px;height:${Math.max(6, px - 3).toFixed(1)}px;left:calc(${(p.col / p.n * 100).toFixed(2)}% + 3px);width:calc(${(100 / p.n).toFixed(2)}% - 6px)" data-act="calOuvrir" data-id="${esc(p.e.id)}" data-d="${d}" title="${esc(p.e.titre)} · ${esc(fHoraire(p.e))}${p.e.lieu ? " · " + esc(p.e.lieu) : ""}"><span class="h">${svgPicto(pictoEv(p.e))}<span>${esc(p.e.debut)}</span>${fin ? `<span class="fin">– ${esc(fin)}</span>` : ""}</span><b>${esc(p.e.titre)}</b>${p.e.lieu ? `<span class="l">${esc(p.e.lieu)}</span>` : ""}</div>`; }).join("");
  };
  const maint = new Date(), yMaint = ((maint.getHours() * 60 + maint.getMinutes()) / 60 - h0) * HH;
  const semaine = () => `<div class="cal-sem" style="--n:${jours.length}">
      <div class="cal-sem-tete"><span></span>${jours.map(d => `<button class="${d === auj ? "auj " : ""}${d === CAL.jour ? "choisi" : ""}" data-act="calJour" data-d="${d}">${esc(deIso(d).toLocaleDateString(LOC(), { weekday: "short" }).replace(".", ""))} <b>${Number(d.slice(8))}</b></button>`).join("")}</div>
      <div class="cal-sem-jour"><span class="cal-h">Jour</span>${jours.map(d => `<div data-act="calEditer" data-d="${d}">${(parJour.get(d) || []).filter(e => !e.debut).map(e => pastille(e, d)).join("")}</div>`).join("")}</div>
      <div class="cal-sem-corps" style="height:${(h1 - h0) * HH}px;--hh:${HH}px"><div class="cal-heures">${Array.from({ length: h1 - h0 }, (_, i) => `<span class="cal-h" style="top:${i * HH}px">${String(h0 + i).padStart(2, "0")}:00</span>`).join("")}</div>
        ${jours.map(d => `<div class="cal-col${d === auj ? " auj" : ""}" data-act="calCreneau" data-d="${d}" data-h0="${h0}" data-hh="${HH}">${colonne(d)}${d === auj && yMaint > 0 && yMaint < (h1 - h0) * HH ? `<i class="cal-maint" style="top:${yMaint.toFixed(0)}px"></i>` : ""}</div>`).join("")}</div></div>`;
  const duJour = parJour.get(CAL.jour) || occurrences(CAL.jour, CAL.jour).map(o => o.e);
  v.innerHTML = `<header><div class="sur">Calendrier · organisation</div><h1>Le calendrier</h1><p>Ajoute et modifie tes événements ici : ils sont enregistrés dans ton dépôt privé. Les examens de tes cours et les relances de ton carnet réseau apparaissent automatiquement.</p></header>${bandeau("calendrier")}
    <div class="rang cal-barre"><span class="rang"><button class="btn" data-act="calMois" data-k="-1" aria-label="Mois précédent">‹</button><button class="btn" data-act="calMois" data-k="0">Aujourd'hui</button><button class="btn" data-act="calMois" data-k="1" aria-label="Mois suivant">›</button><h2 style="margin-left:8px;text-transform:capitalize">${esc(titre)}</h2></span>
      <span class="rang"><span class="cal-vues" role="group" aria-label="Affichage">${[["jour", "Jour"], ["semaine", "Semaine"], ["mois", "Mois"]].map(([k, n]) => `<button aria-pressed="${CAL.vue === k}" data-act="calVue" data-k="${k}">${n}</button>`).join("")}</span><button class="btn plein" data-act="calEditer" data-d="${CAL.jour}">Ajouter un événement</button></span></div>
    <div class="rang" style="margin:0 0 12px"><button class="btn" data-act="calExport">Tout envoyer vers mon agenda</button>${importSkema() ? '<button class="btn" data-act="calImporter">Importer un emploi du temps SKEMA</button>' : ""}<button class="btn" data-act="calCategories">Catégories</button></div>
    <div class="rang cal-filtres" style="margin:0 0 14px;gap:6px">${categories().map(c => `<button class="puce" aria-pressed="${!CAL.masquees.has(c.nom)}" data-act="calFiltre" data-c="${esc(c.nom)}" title="Afficher ou masquer cette catégorie"><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${esc(c.couleur)}"></i>${esc(c.nom)}</button>`).join("")}<button class="puce" data-act="calCategories" title="Ajouter, renommer ou recolorer les catégories">✎ Modifier</button></div>
    <div class="cal-corps">${CAL.vue !== "mois" ? semaine() : `<div class="cal-grille">${["lun", "mar", "mer", "jeu", "ven", "sam", "dim"].map(j => `<div class="cal-tete">${j}</div>`).join("")}
      ${jours.map(d => { const E = parJour.get(d) || [], num = Number(d.slice(8)); return `<div class="cal-jour${d.slice(0, 7) !== CAL.mois ? " hors" : ""}${d === auj ? " auj" : ""}${d === CAL.jour ? " choisi" : ""}" data-act="calJour" data-d="${d}" role="button" tabindex="0" aria-label="${esc(deIso(d).toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" }))}, ${E.length} événement${E.length > 1 ? "s" : ""}"><span class="num">${num}</span><span class="cal-evs">${E.slice(0, 3).map(e => pastille(e, d)).join("")}${E.length > 3 ? `<span class="cal-plus">+${E.length - 3}</span>` : ""}</span></div>`; }).join("")}</div>`}
      <aside class="cal-cote"><div class="carte"><div class="sur">${CAL.jour === auj ? "Aujourd'hui" : "Jour choisi"}</div><h3 style="margin:6px 0 10px;text-transform:capitalize">${esc(deIso(CAL.jour).toLocaleDateString(LOC(), { weekday: "long", day: "numeric", month: "long" }))}</h3>
        ${duJour.length ? duJour.map(e => ligne(e, CAL.jour, false)).join("") : `<p class="doux petit">Rien de prévu ce jour-là.</p>`}
        <p style="margin-top:12px"><button class="btn mini" data-act="calEditer" data-d="${CAL.jour}">Ajouter ce jour-là</button></p></div>
        <div class="carte"><div class="sur" style="margin-bottom:10px">À venir</div>${aVenir.length ? aVenir.map(o => `<div data-act="calJour" data-d="${o.date}" style="cursor:pointer">${ligne(o.e, o.date, true)}</div>`).join("") : `<p class="doux petit">Aucun événement dans les deux prochains mois.</p>`}</div>
        <p class="doux petit">Rappels : l'application ne peut pas sonner quand elle est fermée. « Ajouter à mon agenda » envoie l'événement et son rappel dans l'agenda de ton téléphone ou de ton ordinateur, qui se charge de la notification. Après une modification, renvoie l'événement : l'agenda met à jour celui qu'il connaît déjà.</p></aside></div>`;
};
Object.assign(ACT, {
  calVue: d => { CAL.vue = d.k; LS.ecrire("hub.cal.vue", d.k); CAL.mois = CAL.jour.slice(0, 7); RENDU.calendrier(); },
  calCreneau: (d, b, ev) => { const m = Math.round(((ev.clientY - b.getBoundingClientRect().top) / Number(d.hh) + Number(d.h0)) * 2) * 30, h = t => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; CAL.jour = d.d; ACT.calEditer({ d: d.d, h: h(Math.min(m, 23 * 60)), f: h(Math.min(m + 60, 23 * 60 + 59)) }); }, // clic dans une colonne : nouvel événement à cette heure
  calImporter: () => formulaire("Importer un emploi du temps SKEMA", [{ k: "texte", l: "Sur la page « My Calendar » de SKEMA (onglet My next classes), sélectionne tout, copie, et colle ici", t: "zone", h: 220 }, { k: "quoi", l: "À importer", t: "choix", o: ["Cours et événements ponctuels", "Tout, y compris les salons sur plusieurs semaines"] }, { k: "rappel", l: "Rappel pour ces événements", t: "choix", o: Object.keys(RAPPELS) }], { texte: "", quoi: "Cours et événements ponctuels", rappel: "30 minutes avant" },
    r => { const res = importerSkema(r.texte, r.quoi.startsWith("Tout"), r.rappel); if (!res.total) { toast("Aucune ligne de cours reconnue dans ce texte"); return; } majCalendrier(); toast(`${res.ajoutes} ajouté${res.ajoutes > 1 ? "s" : ""}, ${res.maj} déjà présent${res.maj > 1 ? "s" : ""} mis à jour`); }),
  calMois: d => { const k = Number(d.k); if (!k) { CAL.jour = isoJour(new Date()); CAL.mois = CAL.jour.slice(0, 7); } else if (CAL.vue !== "mois") { const n = deIso(CAL.jour); n.setDate(n.getDate() + k * (CAL.vue === "semaine" ? 7 : 1)); CAL.jour = isoJour(n); CAL.mois = CAL.jour.slice(0, 7); } else { const [a, m] = CAL.mois.split("-").map(Number), n = new Date(a, m - 1 + k, 1, 12); CAL.mois = isoJour(n).slice(0, 7); } RENDU.calendrier(); },
  calJour: d => { CAL.jour = d.d; CAL.mois = d.d.slice(0, 7); RENDU.calendrier(); },
  calFiltre: d => { CAL.masquees.has(d.c) ? CAL.masquees.delete(d.c) : CAL.masquees.add(d.c); RENDU.calendrier(); },
  calOuvrir: (d, b, ev) => { ev.stopPropagation(); CAL.jour = d.d; RENDU.calendrier(); if (!/^[xr]-/.test(d.id) && innerWidth >= 900) ACT.calEditer({ id: d.id }); },
  calEditer: d => {
    const e = evenements().find(x => x.id === d.id), neuf = !e, noms = categories().map(c => c.nom);
    formulaire(neuf ? "Nouvel événement" : "Modifier l'événement", [{ k: "titre", l: "Titre" }, { k: "date", l: "Date", t: "date" }, { k: "debut", l: "Heure de début (vide : toute la journée)", t: "time" }, { k: "fin", l: "Heure de fin", t: "time" },
      { k: "categorie", l: "Catégorie (donne la couleur)", t: "choix", o: noms }, { k: "icone", l: "Pictogramme (auto : celui de la catégorie)", t: "choix", o: ICONES }, { k: "rappel", l: "Rappel", t: "choix", o: Object.keys(RAPPELS) },
      { k: "repetition", l: "Répétition", t: "choix", o: Object.keys(REPETITIONS) }, { k: "jusqua", l: "Répéter jusqu'au (facultatif)", t: "date" }, { k: "lieu", l: "Lieu ou lien" }, { k: "notes", l: "Notes", t: "zone", h: 70 }],
      e ? Object.assign({ icone: "auto", rappel: "Aucun", repetition: "Aucune" }, e) : { id: uid("e-"), titre: "", date: d.d || CAL.jour, debut: d.h || "", fin: d.f || "", categorie: noms[0], icone: "auto", rappel: "30 minutes avant", repetition: "Aucune", jusqua: "", lieu: "", notes: "" },
      r => { if (!r.titre || !r.date) return; if (neuf) (D.calendrier.evenements ??= []).push(r); else Object.assign(e, r); CAL.jour = r.date; CAL.mois = r.date.slice(0, 7); majCalendrier(); toast(neuf ? "Événement ajouté" : "Événement modifié"); },
      neuf ? null : () => { D.calendrier.evenements = evenements().filter(x => x.id !== e.id); majCalendrier(); });
  },
  calCategories: () => { // toutes les catégories dans une fenêtre, accessible depuis le haut de la vue
    const dlg = $("#dlg"), n = nom => evenements().filter(e => e.categorie === nom).length;
    dlg.innerHTML = `<h2>Catégories</h2><p class="doux petit" style="margin:6px 0 12px">Chaque catégorie donne sa couleur et son pictogramme aux événements. Touche « Modifier » pour la renommer, changer sa couleur ou la supprimer.</p>
      <div class="cal-cats">${categories().map(c => `<div class="cal-ligne" style="--c:${esc(c.couleur)};align-items:center;margin:0;padding:8px 4px"><span class="cal-tuile">${svgPicto(PICTOS[c.icone] ? c.icone : "calendrier")}</span><div style="flex:1"><b>${esc(c.nom)}</b><span class="doux petit" style="display:block">${n(c.nom)} événement${n(c.nom) > 1 ? "s" : ""}</span></div><button class="btn mini" data-act="calCategorie" data-c="${esc(c.nom)}" data-retour="1">Modifier</button></div>`).join("")}</div>
      <div class="rang" style="justify-content:space-between;margin-top:14px"><button class="btn plein" data-act="calCategorie" data-retour="1">Ajouter une catégorie</button><button class="btn" id="cc-fermer">Fermer</button></div>`;
    $("#cc-fermer").onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();
  },
  calCategorie: d => {
    if (!tab(D.calendrier.categories).length) D.calendrier.categories = CATEGORIES_DEFAUT.map(c => ({ ...c })); // première modification : la liste par défaut devient la tienne
    const L = D.calendrier.categories, c = L.find(x => x.nom === d.c), neuf = !c, avant = c?.nom, retour = () => { if (d.retour) setTimeout(() => ACT.calCategories(), 0); };
    if ($("#dlg").open) $("#dlg").close();
    formulaire(neuf ? "Nouvelle catégorie" : "Modifier la catégorie", [{ k: "nom", l: "Nom" }, { k: "couleur", l: "Couleur", t: "color" }, { k: "icone", l: "Pictogramme", t: "choix", o: ICONES.filter(i => i !== "auto") }], c || { nom: "", couleur: "#27457A", icone: "calendrier" },
      r => { if (!r.nom || (L.some(x => x.nom === r.nom) && r.nom !== avant)) { toast("Nom manquant ou déjà utilisé"); return; } if (neuf) L.push(r); else { Object.assign(c, r); if (avant !== r.nom) evenements().forEach(e => { if (e.categorie === avant) e.categorie = r.nom; }); } majCalendrier(); retour(); },
      neuf ? null : () => { D.calendrier.categories = L.filter(x => x !== c); majCalendrier(); retour(); });
  },
  calAgenda: d => { const e = [...evenements(), ...evenementsLies()].find(x => x.id === d.id); if (e) versAgenda([e], nomSur(e.titre).slice(0, 40) + ".ics"); },
  calExport: () => { const auj = isoJour(new Date()); versAgenda([...evenements(), ...evenementsLies()].filter(e => e.date >= auj || REPETITIONS[e.repetition]), "calendrier-hub.ics"); }
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("cal-jour")) { e.preventDefault(); e.target.click(); } });
/* Exemples du mode démonstration, placés autour de la date du jour */
DEMO.calendrier = (() => { const j = n => { const d = new Date(); d.setDate(d.getDate() + n); return isoJour(d); };
  return { version: 1, categories: [], evenements: [
    { id: "e-demo1", titre: "Cours Fixed Income (exemple)", date: j(0), debut: "09:00", fin: "12:00", categorie: "Cours", icone: "auto", rappel: "30 minutes avant", repetition: "Chaque semaine", lieu: "Campus", notes: "" },
    { id: "e-demo2", titre: "Entretien téléphonique (exemple)", date: j(2), debut: "14:30", fin: "15:00", categorie: "Entretien", icone: "telephone", rappel: "1 heure avant", repetition: "Aucune", lieu: "", notes: "Relire la fiche de l'entreprise." },
    { id: "e-demo3", titre: "Révisions : examen blanc (exemple)", date: j(3), debut: "18:00", fin: "20:00", categorie: "Révisions", icone: "auto", rappel: "10 minutes avant", repetition: "Aucune", lieu: "", notes: "" },
    { id: "e-demo4", titre: "Rendu du projet ETF (exemple)", date: j(6), debut: "", fin: "", categorie: "Échéance", icone: "auto", rappel: "La veille", repetition: "Aucune", lieu: "", notes: "" },
    { id: "e-demo5", titre: "Dîner (exemple)", date: j(1), debut: "20:00", fin: "", categorie: "Perso", icone: "auto", rappel: "Aucun", repetition: "Aucune", lieu: "", notes: "" }] }; })();

/* ============================================================
   16. Réglages : apparence, vues, connexion au dépôt privé, application
   ============================================================ */
let invite = null; addEventListener("beforeinstallprompt", e => { e.preventDefault(); invite = e; if (S.vue === "reglages") RENDU.reglages(); });
/* Profil : assistant de bienvenue (dépôt neuf) et modification depuis les Réglages */
function modifierProfil(bienvenue) {
  if (!GH.pret) return toast("Connecte d'abord ton dépôt privé (Réglages)");
  const P = { ...(D.profil || {}) }, edt = ["Non", "SKEMA (page My Calendar)"];
  formulaire(bienvenue ? "Bienvenue dans ton Hub" : "Mon profil", [
    { k: "prenom", l: "Ton prénom (affiché dans l'app)" }, { k: "ecole", l: "Ton école ou ton université (facultatif)" },
    { k: "import_edt_lib", l: "Importer ton emploi du temps depuis", t: "choix", o: edt },
    { k: "depot_bot", l: "Dépôt GitHub de ton bot de veille d'offres (facultatif, ex. compte/MonBot)" }
  ], { ...P, import_edt_lib: P.import_edt === "skema" ? edt[1] : edt[0] }, r => {
    const imp = r.import_edt_lib === edt[1] || (!P.import_edt && /skema/i.test(r.ecole)) ? "skema" : "";
    D.profil = { ...P, version: 1, prenom: r.prenom, ecole: r.ecole, import_edt: imp, depot_bot: r.depot_bot.replace(/^https?:\/\/github\.com\//, "").replace(/\/+$/, "") };
    sauver("profil"); appliquerProfil(); $("#dlg").close(); // la copie gardée reste celle du dépôt : sans elle, un profil changé hors ligne se perdait à la réouverture
    toast(bienvenue ? "Profil enregistré. Bienvenue !" : "Profil enregistré"); BOT.erreur = ""; NEUF.ui && !S.vue ? NEUF.relire() : aller(S.vue);
  });
}
/* Guide d'installation pour une autre personne : le prompt est dans INSTALLATION.md, complété avec l'adresse de cette app */
const GUIDE = { texte: "" };
const adresseApp = () => location.origin + location.pathname.replace(/index\.html$/, "");
const lienGuide = () => depotApp() ? `https://github.com/${depotApp()}/blob/main/INSTALLATION.md` : "INSTALLATION.md";
async function chargerGuide() { if (!GUIDE.texte) try { const r = await fetch("INSTALLATION.md", { cache: "no-store" }); if (r.ok) GUIDE.texte = await r.text(); } catch {} return GUIDE.texte; }
function promptInstallation(t) {
  const m = t.match(/<!-- DEBUT DU PROMPT -->([\s\S]*?)<!-- FIN DU PROMPT -->/); if (!m) return "";
  return m[1].replace(/^\s*```[a-z]*\s*$/gm, "").trim().replaceAll("{ADRESSE_APP}", adresseApp()).replaceAll("{DEPOT_APP}", depotApp() || "le dépôt GitHub de l'app (lien « Lire le guide »)");
}
Object.assign(ACT, {
  profilModifier: () => modifierProfil(false),
  promptInstall: async () => { const t = promptInstallation(GUIDE.texte || await chargerGuide()); if (t) copier(t, "Prompt copié : colle-le dans une nouvelle conversation Claude"); else toast("Guide introuvable : ouvre « Lire le guide »"); }
});
RENDU.reglages = () => { chargerGuide();
  const v = $("#v-reglages"), opt = (val, l, cur) => `<option value="${val}" ${cur === val ? "selected" : ""}>${l}</option>`, c = GH.cfg, defaut = location.hostname.endsWith(".github.io") ? location.hostname.split(".")[0] : "";
  v.innerHTML = `<header><div class="sur">Réglages · enregistrés dans ce navigateur</div><h1>Réglages</h1></header>
  <div class="grille" style="grid-template-columns:repeat(auto-fill,minmax(330px,1fr));align-items:start">
    <div class="carte" id="r-profil"><h2>Profil</h2><p class="petit" style="color:var(--encre2);margin:8px 0 10px">Ce qui personnalise l'app (prénom, école, bot de veille). Enregistré dans ton dépôt privé, jamais dans l'app publique.</p>
      ${GH.pret ? `<p class="petit">${prenom() ? `Prénom : <b translate="no">${esc(prenom())}</b>` : "Prénom non renseigné"}${ecole() ? ` · École : <b translate="no">${esc(ecole())}</b>` : ""}</p><div class="rang" style="margin-top:10px"><button class="btn" data-act="profilModifier">Modifier mon profil</button></div>` : `<p class="doux petit">Connecte ton dépôt privé pour personnaliser l'app.</p>`}</div>
    <div class="carte" id="r-installer"><h2>Créer ton propre Hub</h2><p class="petit" style="color:var(--encre2);margin:8px 0 10px">Un prompt à envoyer à Claude : il guide pas à pas la création de ton dépôt privé et de ton jeton, puis personnalise l'app. Aucune donnée d'un autre Hub n'est partagée.</p><div class="rang"><button class="btn plein" data-act="promptInstall">Copier le prompt d'installation</button><a class="btn" href="${esc(lienGuide())}" target="_blank" rel="noopener">Lire le guide</a></div></div>
    <div class="carte"><h2>Dépôt privé</h2>${GH.pret ? `<p class="petit" style="color:var(--encre2);margin-top:8px">Connecté à <b>${esc(c.proprietaire)}/${esc(c.depot)}</b>, branche ${esc(c.branche || "main")}. Jeton ${c.jetonChiffre ? "protégé par un code" : "enregistré sans code"} sur cet appareil.</p>
      <label class="champ" style="margin-top:10px">Verrouillage automatique<select id="r-verrou">${[5, 15, 30, 60].map(m => opt(String(m), `Après ${m} min sans activité`, String(R.verrouMin || 15))).join("")}</select></label>
      <div class="rang" style="margin-top:10px"><button class="btn" data-act="verrouiller">Verrouiller maintenant</button><button class="btn" data-act="oublierJeton">Déconnecter cet appareil</button></div>
      <p class="doux petit" style="margin-top:10px">En cas de perte d'un appareil : supprime le jeton sur GitHub (Settings, Developer settings), l'accès est coupé partout.</p>`
      : `<p class="petit" style="color:var(--encre2);margin:8px 0 10px">Tes fiches, contacts, cours et documents vivent dans un dépôt GitHub privé. Colle ici un jeton limité à ce dépôt : il reste dans ce navigateur.</p>
      <form id="f-depot" style="display:grid;gap:10px"><label class="champ">Compte GitHub<input id="g-prop" value="${esc(c?.proprietaire || "")}" placeholder="${esc(defaut || "ton identifiant GitHub")}" required autocomplete="off"></label><label class="champ">Dépôt privé<input id="g-depot" value="${esc(c?.depot || "Hub_data")}" required autocomplete="off"></label><label class="champ">Branche<input id="g-branche" value="${esc(c?.branche || "main")}" required autocomplete="off"></label>
      <label class="champ">Jeton d'accès (fine-grained)<input id="g-jeton" type="password" required autocomplete="off" placeholder="github_pat_…"></label><label class="champ">Code de protection sur cet appareil (12 caractères minimum)<input id="g-code" type="password" autocomplete="new-password" minlength="12" required autocapitalize="off" spellcheck="false"></label><label class="champ">Confirme le code<input id="g-code2" type="password" autocomplete="new-password" minlength="12" required autocapitalize="off" spellcheck="false"></label>
      <p class="baisse petit" id="g-err" role="alert"></p><button class="btn plein" type="submit">Connecter</button></form>
      <p class="doux petit" style="margin-top:10px">Créer le jeton : <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>. Accès limité au dépôt privé, droit « Contents : lecture et écriture ».</p>`}</div>
    <div class="carte" id="r-robot"><h2>Robot du marché</h2><p class="petit" style="color:var(--encre2);margin:8px 0 10px">GitHub lance mal les passages programmés du robot. Avec un jeton dédié, l'application le relance elle-même : bouton « Actualiser » du Marché, et tout seul à l'ouverture quand les cours ont plus d'une heure (en semaine, de 8 h à 23 h).</p>
      ${GH.jetonRobot ? `<p class="petit"><b>Jeton enregistré sur cet appareil.</b></p><label class="coche" style="margin:8px 0"><input type="checkbox" id="r-auto" ${R.marche.auto === false ? "" : "checked"}>Actualiser automatiquement à l'ouverture</label><div class="rang"><button class="btn" data-act="mActualiser">Actualiser maintenant</button><button class="btn" data-act="rRobotOublier">Retirer le jeton</button></div>`
      : `<form id="f-robot" style="display:grid;gap:10px"><label class="champ">Jeton « Hub robot » (droit Actions sur ${esc(depotApp())})<input id="rb-jeton" type="password" required autocomplete="off" placeholder="github_pat_…"></label>${GH.cfg?.jetonChiffre ? '<label class="champ">Ton code de protection (le même que pour le dépôt privé)<input id="rb-code" type="password" required autocomplete="off"></label>' : ""}<p class="baisse petit" id="rb-err" role="alert"></p><div class="rang"><button class="btn plein" type="submit">Enregistrer</button><button class="btn" type="button" data-act="rRobotAide">Comment créer ce jeton</button></div></form>`}</div>
    <div class="carte"><h2>Apparence</h2><div style="display:grid;gap:12px;margin-top:12px">
      <label class="champ">Langue de l'application<select id="r-langue" translate="no"><option value="fr" ${LANGUE() === "fr" ? "selected" : ""}>Français</option><option value="en" ${LANGUE() === "en" ? "selected" : ""}>English</option><option value="it" ${LANGUE() === "it" ? "selected" : ""}>Italiano</option><option value="zh" ${LANGUE() === "zh" ? "selected" : ""}>简体中文</option></select></label>
      <label class="champ">Thème<select id="r-theme">${opt("clair", "Jour", R.theme)}${opt("nuit", "Nuit", R.theme)}${opt("auto", "Selon l'appareil", R.theme)}</select></label>
      <label class="champ">Décor de l'univers 3D<select id="r-scene">${opt("reseau", "Réseau de neurones", R.scene3d)}${opt("quartier", "Quartier de La Défense", R.scene3d)}</select></label>
      <label class="champ">Qualité de la 3D<select id="r-3d">${opt("auto", "Automatique (s'adapte à la fluidité)", R.mode3d)}${opt("complet", "Maximale (halo, flou d'arrière-plan, ombres)", R.mode3d)}${opt("leger", "Allégée (appareils modestes)", R.mode3d)}${opt("2d", "Toujours en liste (sans 3D)", R.mode3d)}</select></label>
      <div><span class="petit" style="color:var(--encre2)">Couleurs par type (tours sans couleur propre)</span><div class="rang" style="margin-top:6px">${TYPES.map(t => `<label class="coche"><input type="color" data-coul="${esc(t)}" value="${esc(R.couleurs[t])}" style="width:34px;height:30px;padding:0;border:1px solid var(--trait);border-radius:6px;background:none">${esc(t)}</label>`).join("")}</div></div>
    </div></div>
    <div class="carte"><h2>Vues et ordre</h2><p class="doux petit">Décoche une vue pour la masquer, utilise les flèches pour changer l'ordre du menu.</p>
      ${R.ordre.filter(id => VUES.some(x => x.id === id)).map((id, i, a) => `<div class="rang" style="justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--trait)"><label class="coche"><input type="checkbox" data-vis="${id}" ${R.masquees.includes(id) ? "" : "checked"} ${id === "reglages" ? "disabled" : ""}>${esc(VUES.find(x => x.id === id).nom)}</label><span class="rang"><button class="btn mini" data-act="rOrdre" data-id="${id}" data-s="-1" ${i === 0 ? "disabled" : ""} aria-label="Monter ${esc(id)}">↑</button><button class="btn mini" data-act="rOrdre" data-id="${id}" data-s="1" ${i === a.length - 1 ? "disabled" : ""} aria-label="Descendre ${esc(id)}">↓</button></span></div>`).join("")}
    </div>
    <div class="carte"><h2>Barre du téléphone</h2><p class="doux petit">Les trois onglets toujours visibles en bas de l'écran sur téléphone, autour du bouton « + ». Les autres vues sont dans « Plus ».</p>
      <div style="display:grid;gap:10px;margin-top:10px">${[0, 1, 2].map(i => `<label class="champ">Onglet ${i + 1}<select data-onglet="${i}">${vuesVisibles().filter(id => id !== "reglages").map(id => `<option value="${id}" ${tab(R.onglets)[i] === id ? "selected" : ""}>${esc(VUES.find(x => x.id === id).nom)}</option>`).join("")}</select></label>`).join("")}</div></div>
    <div class="carte"><h2>Application</h2><p class="petit" style="color:var(--encre2);margin:8px 0 10px">Installe le hub comme une application : icône, plein écran, ouverture même hors ligne.</p>
      ${invite ? '<button class="btn plein" data-act="rInstaller">Installer l\'application</button>' : '<p class="doux petit">Sur PC (Chrome ou Edge) : icône d\'installation dans la barre d\'adresse. Sur Android : menu du navigateur, « Installer l\'application ». Sur iPhone (Safari) : Partager, puis « Sur l\'écran d\'accueil ».</p>'}
      <label class="coche" style="margin-top:14px"><input type="checkbox" id="r-liens" ${R.liensApp === false ? "" : "checked"}>Ouvrir Discord et Claude dans leur application plutôt que dans le navigateur</label>
      <h3 style="margin:18px 0 6px">Réglages</h3><div class="rang"><button class="btn" data-act="rExport">Exporter</button><button class="btn" data-act="rImport">Importer</button><button class="btn" data-act="rReset">Réinitialiser</button></div>
      <h3 style="margin:18px 0 6px">Données</h3>${Object.keys(JEUX).map(n => `<div class="rang" style="justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--trait)"><span>${esc(JEUX[n].nom)} <span class="doux petit">· ${esc(M[n]?.source || "")}${M[n]?.attente ? " · envoi en attente" : ""}</span></span><button class="btn mini" data-act="exporter" data-n="${n}">Copie</button></div>`).join("")}
      <input type="file" id="r-fichier" accept="application/json" hidden></div>
  </div>`;
  $("#r-langue").onchange = e => { R.langue = e.target.value; sauverReglages(); location.reload(); };
  $("#r-theme").onchange = e => { R.theme = e.target.value; sauverReglages(); appliquerTheme(); };
  $("#r-liens").onchange = e => { R.liensApp = e.target.checked; sauverReglages(); };
  $("#r-scene").onchange = e => { R.scene3d = e.target.value; sauverReglages(); location.reload(); };
  $("#r-3d").onchange = e => { R.mode3d = e.target.value; sauverReglages(); location.reload(); };
  $$("[data-coul]", v).forEach(i => i.onchange = () => { R.couleurs[i.dataset.coul] = i.value; sauverReglages(); });
  $$("[data-onglet]", v).forEach(i => i.onchange = () => { const O = [...tab(R.onglets)]; const k = O.indexOf(i.value); if (k >= 0) O[k] = O[+i.dataset.onglet]; O[+i.dataset.onglet] = i.value; R.onglets = O; sauverReglages(); rendreNav(); RENDU.reglages(); });
  $$("[data-vis]", v).forEach(i => i.onchange = () => { R.masquees = i.checked ? R.masquees.filter(x => x !== i.dataset.vis) : [...R.masquees, i.dataset.vis]; sauverReglages(); rendreNav(); });
  $("#r-fichier").onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); R = Object.assign({}, REGLAGES_DEFAUT, o); sauverReglages(); location.reload(); } catch { alert("Fichier de réglages illisible."); } };
  const rv = $("#r-verrou"); if (rv) rv.onchange = () => { R.verrouMin = +rv.value; sauverReglages(); activite(); };
  const ra = $("#r-auto"); if (ra) ra.onchange = () => { R.marche.auto = ra.checked; sauverReglages(); };
  const fr = $("#f-robot"); if (fr) fr.onsubmit = async e => {
    e.preventDefault(); const err = $("#rb-err"), jeton = $("#rb-jeton").value.trim(), code = $("#rb-code")?.value; err.textContent = "Vérification…";
    try {
      await GH.api("actions/workflows", { depot: depotApp(), jeton });
      if (GH.cfg?.jetonChiffre) { try { await dechiffrer(GH.cfg.jetonChiffre, code); } catch { throw new Error("Code de protection incorrect."); } LS.ecrire("hub.robot", { jetonChiffre: await chiffrer({ jeton }, code) }); }
      else throw new Error("Connecte d'abord ton dépôt privé avec un code de protection.");
      GH.jetonRobot = jeton; toast("Jeton du robot enregistré"); RENDU.reglages();
    } catch (x) { err.textContent = x.status === 401 ? "Jeton refusé : vérifie qu'il est copié en entier." : x.status === 403 || x.status === 404 ? `Ce jeton n'a pas accès aux Actions de ${depotApp()} : choisis ce dépôt et le droit « Actions : Read and write ».` : x.message; }
  };
  const f = $("#f-depot"); if (f) f.onsubmit = async e => {
    e.preventDefault(); const err = $("#g-err"); err.textContent = "Vérification…";
    const cfg = { proprietaire: $("#g-prop").value.trim(), depot: $("#g-depot").value.trim(), branche: $("#g-branche").value.trim() || "main" }, jeton = $("#g-jeton").value.trim(), code = $("#g-code").value, avant = [GH.cfg, GH.jeton];
    if (!codeFort(code)) { err.textContent = MSG_CODE; return; }
    if (code !== $("#g-code2").value) { err.textContent = "Les deux codes ne sont pas identiques."; return; }
    try {
      GH.cfg = cfg; GH.jeton = jeton; const info = await (await GH.api("")).json();
      if (!info.private) throw new Error("Ce dépôt est public. Choisis un dépôt privé pour tes données.");
      LS.oter("hub.robot"); LS.ecrire("hub.depot", { ...cfg, jetonChiffre: await chiffrer({ jeton }, code), code_v: 2 }); location.reload();
    } catch (x) { [GH.cfg, GH.jeton] = avant; err.textContent = x.status === 404 ? "Dépôt introuvable avec ce jeton : vérifie le nom du dépôt et que le jeton y a accès." : x.message; }
  };
};
Object.assign(ACT, {
  rOrdre: d => { const i = R.ordre.indexOf(d.id), j = i + +d.s; [R.ordre[i], R.ordre[j]] = [R.ordre[j], R.ordre[i]]; sauverReglages(); RENDU.reglages(); rendreNav(); },
  rRobotAide: () => aideRobot(),
  verrouiller: () => verrouiller(),
  rRobotOublier: () => { if (confirm("Retirer le jeton du robot de cet appareil ?")) { LS.oter("hub.robot"); GH.jetonRobot = null; RENDU.reglages(); } },
  oublierJeton: () => { const pat = LS.lire(PAT_COPIE, null), n = clesLocales(k => k.startsWith("hub.brouillon.")).length || !!pat?.brouillon || tab(pat?.anciens).length; /* le patrimoine a son propre brouillon */ if (confirm("Retirer le jeton de cet appareil ? Tes données restent intactes dans le dépôt privé." + (n ? "\n\nAttention : des modifications faites sur cet appareil ne sont pas encore parties. Elles seront perdues." : ""))) { LS.oter("hub.depot"); LS.oter("hub.robot"); LS.oter("hub.cache.patrimoine"); LS.oter("hub.sel_local"); clesLocales(cleDeCache).forEach(k => LS.oter(k)); location.reload(); } },
  rInstaller: async () => { if (invite) { invite.prompt(); await invite.userChoice; invite = null; RENDU.reglages(); } },
  rExport: () => telecharger("hub-reglages.json", JSON.stringify(R, null, 2)),
  rImport: () => $("#r-fichier").click(),
  rReset: () => { if (confirm("Revenir aux réglages d'origine ? Tes données ne sont pas touchées.")) { LS.oter("hub.reglages"); location.reload(); } }
});

/* ============================================================
   16. Patrimoine : comptes, budget et portefeuille.
       Le fichier data/patrimoine.json est chiffré (AES-256) avec
       un code à toi avant de partir dans le dépôt privé : sans ce
       code, il est illisible, même avec le jeton GitHub. Le code
       ne quitte jamais l'appareil et n'est pas enregistré.
       Les relevés (CSV ou OFX de la banque, relevé d'activité
       Interactive Brokers) sont lus dans le navigateur ; seules
       les opérations et les soldes sont gardés, jamais un numéro
       de compte ni un IBAN.
   ============================================================ */
const PAT = { etat: "inconnu", code: null, d: null, sha: null, env: null, onglet: "synthese", mois: null, cat: "", q: "", file: [] };
const PAT_FICHIER = "data/patrimoine.json";
const PAT_VIDE = () => ({ version: 1, devise: "EUR", comptes: [], operations: [], positions: [], regles: [], historique: [] });
const TYPES_COMPTE = [["courant", "Compte courant"], ["epargne", "Épargne"], ["courtage", "Courtage"], ["autre", "Autre"]];
/* Catégories et mots-clés du libellé (le premier qui correspond l'emporte ; tes propres règles passent avant) */
const CATS_PAT = [
  ["Revenus", "#28734F", "salaire|paie|bourse|caf|remboursement|vir recu|virement recu|interets"],
  ["Logement", "#27457A", "loyer|edf|engie|eau de paris|veolia|assurance habitation|free mobile|freebox|orange|sfr|bouygues|sosh"],
  ["Alimentation", "#A87B1E", "carrefour|monoprix|franprix|lidl|auchan|leclerc|picard|intermarche|casino|g20|naturalia|biocoop|super u|supermarche|daily monop"],
  ["Restaurants", "#C0692B", "uber eats|deliveroo|mcdonald|mcdo|burger|restaurant|resto|starbucks|cafe|kfc|sushi|pizza|boulangerie|brasserie"],
  ["Transport", "#2E7D9A", "ratp|sncf|navigo|uber|bolt|lime|blablacar|essence|esso|parking|air france|easyjet|transavia|ouigo|vueling"],
  ["Abonnements", "#6B4FA0", "spotify|netflix|apple com|icloud|google|amazon prime|disney|deezer|youtube|canal|chatgpt|openai|anthropic|claude ai"],
  ["Shopping", "#8A4F9E", "amazon|fnac|zara|uniqlo|decathlon|ikea|darty|boulanger|sephora|vinted|zalando"],
  ["Santé", "#B2452F", "pharmacie|doctolib|medecin|mutuelle|dentiste|ameli"],
  ["Loisirs", "#55627A", "cinema|ugc|pathe|steam|playstation|concert|musee|basic fit|fitness|fnac spectacles"],
  ["Épargne et placements", "#3F6E5A", "interactive brokers|ibkr|livret|assurance vie|pea|trade republic|boursobank vie"],
  ["Frais bancaires", "#857F70", "frais|cotisation|commission|agios"],
  ["Retraits", "#99907E", "retrait|dab"],
  ["Virements", "#7A8394", "vir|virement|prlv sepa"],
  ["Autre", "#B9B1A0", ""]
];
const HORS_BUDGET = ["Épargne et placements"]; // ni dépense ni revenu : de l'argent qui change de poche
const couleurCat = c => (CATS_PAT.find(x => x[0] === c) || tab(PAT.d?.perso?.categories).map(x => [x.nom, x.couleur]).find(x => x[0] === c) || CATS_PAT.at(-1))[1];
/* Réglages personnels du budget, gardés dans le fichier chiffré ; tout est tiré des relevés importés (CSV, OFX) */
const PERSO_DEF = () => ({ budgets: {}, comptes_budget: null, hors_budget: [...HORS_BUDGET], debut_mois: 1, categories: [] });
const persoPat = () => Object.assign(PERSO_DEF(), PAT.d?.perso || {});
const catsPat = () => [...CATS_PAT.slice(0, -1).map(c => c[0]), ...tab(PAT.d?.perso?.categories).map(c => c.nom), "Autre"];
const COUL_PERSO = ["#8C5A2B", "#2F6F8F", "#7D3C98", "#4F7A28", "#A23B5B", "#3D5A80", "#9A6B00", "#5B6770"];
const motsLib = s => " " + norm(s).replace(/[^a-z0-9]+/g, " ").trim() + " ";
function categoriser(libelle, montant) {
  const t = motsLib(libelle);
  for (const r of tab(PAT.d?.regles)) if (t.includes(motsLib(r.mot))) return r.categorie;
  for (const [c, , mots] of CATS_PAT) { if (!mots || (c === "Revenus" && montant < 0)) continue; if (mots.split("|").some(m => t.includes(" " + m + " "))) return c; }
  return montant > 0 ? "Revenus" : "Autre";
}
/* Un libellé ne garde ni IBAN ni longue suite de chiffres (numéro de carte, de compte, de référence) */
const nettoyerLib = s => String(s || "").replace(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,4})?\b/g, "…").replace(/\d[\d ]{6,}\d/g, "…").replace(/\s+/g, " ").trim().slice(0, 140);

/* ---------- Montants et devises ---------- */
const masque = () => !!R.patMasque;
function fArgent(x, devise = "EUR", signe = false) {
  if (x == null || isNaN(x)) return "n.d.";
  if (masque()) return "•••• " + (devise === "EUR" ? "€" : devise);
  const s = Number(x).toLocaleString(LOC(), { style: "currency", currency: /^[A-Z]{3}$/.test(devise) ? devise : "EUR", maximumFractionDigits: Math.abs(x) >= 1e4 ? 0 : 2 });
  return signe && x > 0 ? "+" + s : s;
}
/* Unités de la devise pour 1 euro, d'après les cours du marché (EURUSD=X, EURGBP=X…, sinon en passant par le dollar) */
function taux(dev) {
  if (!dev || dev === "EUR") return 1;
  const c = s => { const t = valeurM(s); return t?.cours > 0 ? +t.cours : null; };
  const eu = c("EURUSD=X");
  return c(`EUR${dev}=X`) ?? (dev === "USD" ? eu : eu && c(`USD${dev}=X`) ? eu * c(`USD${dev}=X`) : eu && c(`${dev}USD=X`) ? eu / c(`${dev}USD=X`) : null);
}
const enEuros = (x, dev) => { const t = taux(dev); return x == null || t == null ? null : x / t; };
function nombre(s) {
  if (s == null) return null; let t = String(s).replace(/[\s  €$£]|EUR|USD/gi, ""); if (!t || t === "-" || t === "--") return null;
  const neg = /^\(.*\)$/.test(t) || /-$/.test(t); t = t.replace(/[()]/g, "").replace(/-$/, "");
  t = /,\d{1,2}$/.test(t) || (t.includes(",") && !t.includes(".")) ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
  const n = parseFloat(t); return isNaN(n) ? null : neg ? -Math.abs(n) : n;
}
function dateIso(s) {
  const t = String(s || "").trim(); let m;
  if ((m = t.match(/^(\d{4})-?(\d{2})-?(\d{2})/)) && +m[2] <= 12 && +m[3] <= 31) return `${m[1]}-${m[2]}-${m[3]}`;
  if ((m = t.match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{2,4})/)) && +m[2] <= 12 && +m[1] <= 31) return `${m[3].length === 2 ? "20" + m[3] : m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  const d = /[a-z]{3,}/i.test(t) ? new Date(t) : null; return d && !isNaN(d) ? isoJour(d) : "";
}
const patTotal = () => tab(PAT.d?.comptes).reduce((a, c) => a + (enEuros(c.solde, c.devise) ?? 0), 0);
const sansTaux = () => tab(PAT.d?.comptes).filter(c => c.solde != null && taux(c.devise) == null);
function noterHistorique() { const H = PAT.d.historique ??= [], j = AUJ(), t = Math.round(patTotal() * 100) / 100, i = H.findIndex(h => h.date === j); if (i >= 0) H[i].total = t; else H.push({ date: j, total: t }); H.sort((a, b) => a.date.localeCompare(b.date)); }

/* ---------- Lecture, déverrouillage, enregistrement ---------- */
/* La copie de l'appareil garde la dernière version commune avec le dépôt et, tant que l'envoi n'a pas réussi, un brouillon :
   ce que tu viens de saisir. Les deux sont chiffrés avec le code du patrimoine, exactement comme le fichier du dépôt.
   « base » : l'empreinte du fichier du dépôt dont cette version vient. « anciens » : des ajouts qu'un autre code protège. */
const PAT_COPIE = "hub.cache.patrimoine";
const patLire = (env, code) => estChiffre(env) ? dechiffrer(env, code).catch(() => null) : Promise.resolve(null);
/* Une opération tapée peut bouger le solde de son compte (au_solde). Deux appareils en ont ajouté une chacun : les deux comptent.
   La fusion compare donc les soldes sans ces opérations, puis les remet. De même pour les placements : si, des deux côtés, le
   solde n'a bougé que de la valeur des lignes ajoutées ou changées, il suit les lignes réunies. */
function patFusion(depart, ici, labas) {
  const sans = (d, sens) => { if (!d) return d; const T = {}; tab(d.operations).forEach(o => { if (o.au_solde) T[o.compte] = (T[o.compte] || 0) + o.montant; }); return { ...d, comptes: tab(d.comptes).map(c => c.solde == null || !T[c.id] ? c : { ...c, solde: Math.round((c.solde + sens * T[c.id]) * 100) / 100 }) }; };
  const A = sans(depart, -1), I = sans(ici, -1), B = sans(labas, -1), r = fusion(A, I, B);
  if (A && I && B && r) {
    const lignes = (d, c) => tab(d.positions).filter(p => p.compte === c.id).reduce((a, p) => a + PATRI.enDevise(p.valeur || 0, p.devise, c.devise), 0);
    r.comptes = tab(r.comptes).map(c => {
      const [a, i, b] = [A, I, B].map(d => tab(d.comptes).find(x => x.id === c.id)); if ([a, i, b].some(x => x?.solde == null) || i.solde === a.solde || b.solde === a.solde) return c;
      const suit = (d, x) => { const n = lignes(d, c) - lignes(A, c); return Math.abs(x.solde - a.solde - n) <= Math.max(.05, Math.abs(n) / 100); };
      return suit(I, i) && suit(B, b) ? { ...c, solde: Math.round((a.solde + lignes(r, c) - lignes(A, c)) * 100) / 100 } : c;
    });
  }
  return sans(r, 1);
}
async function patCharger(forcer) {
  if (!GH.pret) { if (PAT.etat !== "demo") { PAT.etat = "demo"; PAT.d = patDemo(); } return; }
  if (!forcer && !["inconnu", "erreur"].includes(PAT.etat)) return;
  Object.assign(PAT, { etat: "chargement", horsLigne: false, env: null, sha: null, erreur: "" }); delete PAT.clair;
  await CACHE.files[PAT_COPIE]; const c = LS.lire(PAT_COPIE, null);
  try {
    const r = await GH.lire(PAT_FICHIER);
    if (!r) { // « introuvable » : jamais créé, ou un jeton qui n'a plus accès au dépôt ?
      await GH.api(""); PAT.etat = c?.brouillon || estChiffre(c) ? "ferme" : "absent"; // créé ici et pas encore envoyé : il s'ouvre avec son brouillon
      if (PAT.etat === "ferme" && estChiffre(c)) { PAT.horsLigne = true; LS.ecrire(PAT_COPIE, { ...c, base: null }); } // il a disparu du dépôt : la copie d'ici s'ouvre, et la prochaine modification l'y remet
      return;
    }
    PAT.sha = r.sha; const env = JSON.parse(r.texte);
    if (estChiffre(env)) { PAT.env = env; PAT.etat = "ferme"; if (!c?.brouillon) LS.ecrire(PAT_COPIE, { ...env, base: r.sha, ...(c?.anciens ? { anciens: c.anciens } : {}) }); }
    else { PAT.clair = env; PAT.etat = "absent"; } // fichier non chiffré (déposé à la main) : il sera chiffré avec le code choisi
  } catch (e) { if (c) { PAT.etat = "ferme"; PAT.horsLigne = true; } else { PAT.etat = "erreur"; PAT.erreur = e.message; } }
}
/* Ouvre le coffre avec le code tapé : rend "" si c'est bon, sinon ce qui ne va pas. Un brouillon resté sur l'appareil est
   réuni avec la version du dépôt, comme deux appareils qui ont écrit chacun de leur côté. */
async function patOuvrir(code) {
  const c = LS.lire(PAT_COPIE, null), meme = PAT.horsLigne || !PAT.env || c?.base === PAT.sha;
  const loin = await patLire(PAT.env, code), br = await patLire(c?.brouillon, code);
  const depart = loin && (meme || !br) ? loin : await patLire(c, code), labas = loin || depart;
  if (!labas && !br) return "Code incorrect.";
  if (loin && !br && c?.brouillon && meme) return "C'est ton ancien code : tu l'as changé sur cet appareil.";
  if (!loin && !meme) return br ? "Le coffre de ton dépôt a un autre code. Tape celui-là : tu retrouveras ensuite ce que tu as ajouté ici." : "Code incorrect.";
  const { brouillon, anciens: vieux, ...reste } = c || {}, anciens = [...tab(vieux), ...(brouillon && !br ? [{ ...reste, brouillon }] : [])];
  if (!loin) PAT.sha = PAT.env || PAT.horsLigne ? reste.base ?? null : null;
  Object.assign(PAT, { code, etat: "ouvert", erreur: "", attente: false, copie: { ...(loin ? { ...PAT.env, base: PAT.sha } : reste), ...(anciens.length ? { anciens } : {}) },
    depart: labas ? JSON.stringify(labas) : null, d: Object.assign(PAT_VIDE(), br ? patFusion(depart ?? undefined, br, labas ?? undefined) : labas) });
  if (br) patSauver(); else { if (loin || anciens.length) LS.ecrire(PAT_COPIE, PAT.copie); chiffrer({}, code).catch(() => {}); } // la clé est prête : la première saisie sera gardée à l'instant
  return "";
}
function patCreer(code) { Object.assign(PAT, { d: Object.assign(PAT_VIDE(), PAT.clair || {}), code, etat: "ouvert", depart: null, copie: {}, erreur: "" }); delete PAT.clair; patSauver(); }
/* Des ajouts gardés avec un autre code (changé entre-temps) : ce code les ouvre, et ils rejoignent le reste */
async function patRetrouver(code) {
  for (const a of tab(PAT.copie?.anciens)) {
    const br = await patLire(a.brouillon, code); if (!br || PAT.etat !== "ouvert") continue;
    const depart = await patLire(a, code), d = patFusion(depart ?? undefined, br, PAT.d); patRemplacer(d);
    const L = PAT.copie.anciens.filter(x => x !== a); if (L.length) PAT.copie.anciens = L; else delete PAT.copie.anciens; patSauver(); return true;
  }
  return false;
}
const patRemplacer = d => { const n = Object.assign(PAT_VIDE(), JSON.parse(JSON.stringify(d))); Object.keys(PAT.d).forEach(k => { delete PAT.d[k]; }); Object.assign(PAT.d, n); };
async function patNouveauCode(code) {
  const base = PAT.copie?.base, anciens = PAT.copie?.anciens, env = PAT.depart ? await chiffrer(JSON.parse(PAT.depart), code) : {};
  PAT.codes = [...tab(PAT.codes), PAT.code]; // gardés en mémoire le temps de l'envoi : le dépôt a peut-être reçu d'ici là une version à l'ancien code
  PAT.code = code; PAT.copie = { ...env, base, ...(anciens ? { anciens } : {}) }; patSauver();
}
async function patFermer() { // un brouillon attend peut-être : il est déjà gardé, chiffré ; sinon (plus de place sur l'appareil), on reste ouvert
  while (PAT.envoi) await attendre(120); clearTimeout(patMinuterie); await CACHE.files[PAT_COPIE]; if (PAT.attente && !PAT.garde) return false;
  Object.assign(PAT, { d: null, code: null, codes: [], autreCode: false, etat: "inconnu", depart: null, copie: null, env: null, attente: false, erreur: "" }); PATRI.oublier(); return true;
}
let patMinuterie;
function patSauver() { noterHistorique(); if (PAT.etat !== "ouvert") return; PAT.attente = true; patGarder(); clearTimeout(patMinuterie); patMinuterie = setTimeout(patEnvoyer, 700); PATRI.change(); }
/* Tout de suite, avant même l'envoi : fermer l'app juste après une saisie ne perd rien */
function patGarder() {
  const d = JSON.parse(JSON.stringify(PAT.d)), code = PAT.code;
  return fileCache(PAT_COPIE, async () => { const brouillon = await chiffrer(d, code); LS.ecrire(PAT_COPIE, { ...PAT.copie, brouillon }); PAT.garde = LS.lire(PAT_COPIE, null)?.brouillon?.iv === brouillon.iv; });
}
async function patEnvoyer() {
  if (PAT.etat !== "ouvert") return;
  if (PAT.envoi) { PAT.encore = true; return; } // un envoi à la fois : la suite part juste après
  PAT.envoi = true; PAT.encore = false; const code = PAT.code; let reuni = false, texte = JSON.stringify(PAT.d);
  const pousser = async () => { const env = await chiffrer(JSON.parse(texte), code); PAT.sha = await GH.ecrire(PAT_FICHIER, b64(new TextEncoder().encode(JSON.stringify(env))), PAT.sha, "Hub : patrimoine (chiffré)"); return env; };
  const copie = (env, base) => { const anciens = PAT.copie?.anciens; PAT.copie = { ...env, base, ...(anciens ? { anciens } : {}) }; };
  try {
    let env;
    try { env = await pousser(); }
    catch (e) { // modifié sur un autre appareil : on réunit les deux versions, sans jamais écraser l'autre
      if (![409, 422].includes(e.status)) throw e;
      const r = await GH.lire(PAT_FICHIER, 45e3), env2 = r && JSON.parse(r.texte); let autre = null;
      if (env2 && !estChiffre(env2)) autre = env2; else if (env2) for (const c of [code, ...tab(PAT.codes)]) if ((autre = await patLire(env2, c))) break;
      if (env2 && !autre) { PAT.autreCode = true; throw new Error("code changé sur un autre appareil : verrouille puis rouvre le patrimoine"); }
      if (autre) { patRemplacer(patFusion(PAT.depart ? JSON.parse(PAT.depart) : undefined, PAT.d, autre)); PAT.depart = JSON.stringify(autre); reuni = true; if (estChiffre(env2)) copie(env2, r.sha); noterHistorique(); }
      PAT.sha = r?.sha; texte = JSON.stringify(PAT.d); env = await pousser();
    }
    PAT.depart = texte; copie(env, PAT.sha); PAT.erreur = ""; PAT.horsLigne = PAT.autreCode = false; if (PAT.code === code) PAT.codes = [];
    PAT.attente = PAT.encore = PAT.code !== code || JSON.stringify(PAT.d) !== texte; // modifié pendant l'envoi
    if (PAT.attente) patGarder(); else { const c = PAT.copie; fileCache(PAT_COPIE, () => LS.ecrire(PAT_COPIE, c)); }
  } catch (e) { PAT.erreur = e.message; PAT.encore = false; if (!NEUF.ui || S.vue === "patrimoine") toast(`Patrimoine pas encore envoyé : ${e.message}. ${PAT.garde ? "Tes ajouts sont gardés ici, chiffrés." : "Garde l'app ouverte."}`); }
  PAT.envoi = false; if (PAT.encore) patMinuterie = setTimeout(patEnvoyer, 300);
  if (S.vue === "patrimoine") $("#pat-etat") && ($("#pat-etat").innerHTML = patEtatTxt());
  PATRI.change(reuni);
}
const patReessayer = () => { if (PAT.attente && PAT.erreur && !PAT.envoi) patEnvoyer(); }; // la connexion est revenue
addEventListener("online", patReessayer); setInterval(patReessayer, 3e4);
// L'app passe à l'arrière-plan : une saisie part tout de suite, sans attendre que le coffre soit rouvert
document.addEventListener("visibilitychange", () => { if (document.hidden) setTimeout(() => { if (PAT.attente && !PAT.envoi && !PAT.erreur) { clearTimeout(patMinuterie); patEnvoyer(); } }, 0); });
/* Rien à envoyer d'ici : si un autre appareil a écrit entre-temps, on prend sa version. Rend true si quelque chose a changé. */
async function patRelire() {
  if (!GH.pret || PAT.etat !== "ouvert" || PAT.attente || PAT.envoi) return false;
  const avant = PAT.sha, r = await GH.lire(PAT_FICHIER).catch(() => null); if (!r) return false; PAT.horsLigne = false; if (r.sha === PAT.sha) return false;
  const env = JSON.parse(r.texte), d = await patLire(env, PAT.code); if (PAT.etat !== "ouvert" || PAT.attente || PAT.envoi || PAT.sha !== avant) return false; // envoyé pendant la lecture : ce qu'on vient de lire est déjà dépassé
  if (!d) { PAT.autreCode = estChiffre(env); return false; } // le code a changé sur l'autre appareil : l'écran le dit
  patRemplacer(d); PAT.depart = JSON.stringify(d); PAT.sha = r.sha; PAT.copie = { ...env, base: r.sha, ...(PAT.copie?.anciens ? { anciens: PAT.copie.anciens } : {}) }; LS.ecrire(PAT_COPIE, PAT.copie); return true;
}
const patEtatTxt = () => PAT.etat === "demo" ? "Exemple : rien n'est enregistré" : PAT.erreur ? `<b>Pas encore envoyé (${esc(PAT.erreur)})</b>${PAT.garde ? ", gardé sur cet appareil" : ""}` : PAT.attente ? "Enregistrement chiffré…" : "Chiffré et à jour";

/* ---------- Données d'exemple (mode démonstration) ---------- */
function patDemo() {
  const d = PAT_VIDE(), j = n => { const x = new Date(); x.setDate(x.getDate() - n); return isoJour(x); };
  d.comptes = [{ id: "c-cour", nom: "Compte courant", type: "courant", devise: "EUR", solde: 1842.37, solde_date: j(1), source: "exemple" }, { id: "c-liv", nom: "Livret A", type: "epargne", devise: "EUR", solde: 6200, solde_date: j(12), source: "exemple" }, { id: "c-ib", nom: "Interactive Brokers", type: "courtage", devise: "EUR", solde: 9480.5, solde_date: j(1), source: "exemple" }];
  const O = [[6, "CB FNAC", -39.99], [8, "PHARMACIE", -12.6], [16, "SNCF OUIGO", -29], [45, "CB DECATHLON", -64.99], [70, "SNCF OUIGO", -54], [100, "CB ZARA", -79.95], [130, "AIR FRANCE", -186.4], [150, "CB IKEA", -142.3]];
  for (let k = 0; k < 6; k++) [[3, "VIR RECU SALAIRE ALTERNANCE", 1450], [5, "LOYER", -720], [4, "SPOTIFY", -11.12], [12, "NETFLIX", -13.49], [2, "NAVIGO MOIS", -88.8], [21, "FRAIS COTISATION CARTE", -2.5], [7, "VIR SEPA INTERACTIVE BROKERS", -300], [1, "CB MONOPRIX PARIS", -23.4 - k * 3.1], [9, "CB CARREFOUR CITY", -31.75 + k * 2.4], [15, "CB MONOPRIX", -42.1 + (k % 3) * 6], [2, "UBER EATS", -18.9 - (k % 2) * 7], [17, "DELIVEROO", -21.3 + k], [18, "STARBUCKS", -6.4], [11, "UGC CINE", -11.9], [13, "RETRAIT DAB", -40], [24, "BASIC FIT", -29.99]].forEach(([n, l, m]) => O.push([n + Math.round(k * 30.4), l, Math.round(m * 100) / 100]));
  d.operations = O.map(([n, l, m], i) => ({ id: "o-" + i, compte: "c-cour", date: j(n), libelle: l, montant: m, devise: "EUR", categorie: "" }));
  d.positions = [["VWCE.DE", "Vanguard FTSE All-World", "ETF", "EUR", 38, 128.4], ["CSPX.L", "iShares Core S&P 500", "ETF", "USD", 4, 612.1], ["AAPL", "Apple", "Actions", "USD", 6, 228.5], ["MSFT", "Microsoft", "Actions", "USD", 3, 512.3]].map(([s, n, c, dv, q, p]) => ({ compte: "c-ib", symbole: s, nom: n, classe: c, devise: dv, quantite: q, prix: p, valeur: q * p, cout: q * p * .88, pnl: q * p * .12, date: j(1) }));
  d.historique = [60, 45, 30, 20, 10, 1].map((n, i) => ({ date: j(n), total: 16400 + i * 210 + (i % 2 ? -90 : 60) }));
  PAT.d = d; d.operations.forEach(o => { o.categorie = categoriser(o.libelle, o.montant); }); noterHistorique();
  return d;
}

/* ---------- Lecture des fichiers ---------- */
async function lireTexte(f) { const buf = await f.arrayBuffer(); try { return new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch { return new TextDecoder("windows-1252").decode(buf); } } // les banques françaises exportent souvent en Windows-1252
function lireCSV(txt) {
  txt = txt.replace(/^﻿/, "");
  const echantillon = txt.split(/\r?\n/).slice(0, 25).join("\n"), sep = [";", ",", "\t", "|"].map(s => [s, echantillon.split(s).length]).sort((a, b) => b[1] - a[1])[0][0];
  const L = []; let row = [], cell = "", q = false;
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === sep) { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && txt[i + 1] === "\n") i++; row.push(cell); L.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); L.push(row); }
  return L.map(r => r.map(c => c.trim())).filter(r => r.some(Boolean));
}
/* Relevé bancaire CSV : on repère la ligne d'en-tête et le rôle de chaque colonne d'après son nom */
function analyserReleve(L) {
  const role = h => { const x = norm(h).replace(/[^a-z]/g, ""); return /^(date|dateop|dateoperation|datedoperation|datecomptable|bookingdate|transactiondate|datedelop)/.test(x) ? "date" : /valeur|value/.test(x) && /date/.test(x) ? "datev" : /^(libelle|label|libell|description|intitule|detail|nature|operation|beneficiaire|motif|wording)/.test(x) || x === "libelleoperation" ? "libelle" : /^(debit)/.test(x) ? "debit" : /^(credit)/.test(x) ? "credit" : /^(montant|amount|somme|montanteur)/.test(x) ? "montant" : /(solde|balance)/.test(x) ? "solde" : /^(devise|currency)/.test(x) ? "devise" : ""; };
  let iE = L.slice(0, 20).findIndex(r => r.filter(Boolean).length >= 3 && r.some(c => role(c) === "date") && r.some(c => ["montant", "debit", "credit"].includes(role(c))));
  const cols = { date: -1, libelle: -1, montant: -1, debit: -1, credit: -1, solde: -1, devise: -1 };
  if (iE >= 0) L[iE].forEach((h, i) => { const r = role(h) === "datev" ? "" : role(h); if (r && cols[r] < 0) cols[r] = i; });
  else { // pas d'en-tête : on devine d'après le contenu
    iE = -1; const r0 = L.find(r => r.some(c => dateIso(c))) || []; r0.forEach((c, i) => { if (cols.date < 0 && dateIso(c)) cols.date = i; else if (cols.montant < 0 && nombre(c) != null && /[\d]/.test(c) && !dateIso(c)) cols.montant = i; else if (cols.libelle < 0 && /[a-z]{3}/i.test(c)) cols.libelle = i; });
  }
  if (cols.libelle < 0 && iE >= 0) cols.libelle = L[iE].findIndex((h, i) => !Object.values(cols).includes(i) && h);
  return { L, iE, cols };
}
function opsReleve(P) {
  const { L, iE, cols } = P, ops = [], T = []; // T : le solde écrit après chaque opération
  L.slice(iE + 1).forEach(r => {
    const date = dateIso(r[cols.date]); if (!date) return;
    const m = cols.montant >= 0 ? nombre(r[cols.montant]) : (nombre(r[cols.credit]) || 0) - Math.abs(nombre(r[cols.debit]) || 0);
    if (m == null || (cols.montant < 0 && !r[cols.credit] && !r[cols.debit])) return;
    ops.push({ date, libelle: r[cols.libelle] || "", montant: Math.round(m * 100) / 100 });
    const s = cols.solde >= 0 ? nombre(r[cols.solde]) : null; if (s != null) T.push({ date, m, s });
  });
  // Le solde du dernier jour : sa dernière ligne si le relevé va du plus ancien au plus récent, sinon sa première
  const soldeDate = T.reduce((a, x) => x.date > a ? x.date : a, ""), J = T.filter(x => x.date === soldeDate), monte = T.length > 1 && (T[0].date !== T.at(-1).date ? T[0].date < T.at(-1).date : Math.abs(T[0].s + T[1].m - T[1].s) < .005), solde = T.length ? (monte ? J.at(-1) : J[0]).s : null;
  return { ops, solde, soldeDate, devise: cols.devise >= 0 ? (L[iE + 1]?.[cols.devise] || "EUR").toUpperCase() : "EUR" };
}
function lireOFX(txt) {
  const val = (b, tag) => ((b.match(new RegExp(`<${tag}>([^<\\r\\n]*)`, "i")) || [])[1] || "").trim();
  const ops = [...txt.matchAll(/<STMTTRN>([\s\S]*?)(?=<\/STMTTRN>|<STMTTRN>|<\/BANKTRANLIST>)/gi)].map(([, b]) => { const n = val(b, "NAME"), m = val(b, "MEMO"); return { date: dateIso(val(b, "DTPOSTED").slice(0, 8)), montant: nombre(val(b, "TRNAMT")), libelle: m && m !== n ? `${n} ${m}`.trim() : n || m, fitid: val(b, "FITID") }; }).filter(o => o.date && o.montant != null);
  const bal = (txt.match(/<LEDGERBAL>([\s\S]*?)(?:<\/LEDGERBAL>|<AVAILBAL>|$)/i) || [])[1] || "";
  return { ops, devise: val(txt, "CURDEF") || "EUR", solde: bal ? nombre(val(bal, "BALAMT")) : null, soldeDate: bal ? dateIso(val(bal, "DTASOF").slice(0, 8)) : "" };
}
/* Relevé d'activité Interactive Brokers (CSV, en anglais) : positions ouvertes, liquidités, valeur nette */
function lireIBKR(txt) {
  const L = lireCSV(txt), H = {}, I = { positions: [], liquidites: [], nav: null, base: "", date: "", noms: {} }, nb = x => nombre(String(x ?? "").replace(/,/g, "")); // en anglais, « 1,000 » veut dire mille
  for (const r of L) {
    const [sec, typ, ...c] = r; if (typ === "Header") { H[sec] = c; continue; } if (typ !== "Data") continue;
    const o = Object.fromEntries((H[sec] || []).map((k, i) => [k, c[i]]));
    if (sec === "Account Information" && /base currency/i.test(o["Field Name"] || "")) I.base = o["Field Value"];
    else if (sec === "Statement" && /period/i.test(o["Field Name"] || "")) I.date = dateIso((o["Field Value"] || "").split(/ - /).pop());
    else if (sec === "Financial Instrument Information" && o.Symbol) I.noms[o.Symbol] = o.Description;
    else if (sec === "Open Positions" && o.Symbol && (!o.DataDiscriminator || o.DataDiscriminator === "Summary")) I.positions.push({ symbole: o.Symbol, classe: o["Asset Category"] || "", devise: o.Currency || "", quantite: nb(o.Quantity), prix: nb(o["Close Price"]), valeur: nb(o.Value), cout: nb(o["Cost Basis"]), pnl: nb(o["Unrealized P/L"]) });
    else if (sec === "Cash Report" && /ending cash/i.test(o["Currency Summary"] || "")) { if (/base currency/i.test(o.Currency || "")) I.cash = nb(o.Total); else if (o.Currency) I.liquidites.push({ devise: o.Currency, montant: nb(o.Total) }); }
    else if (sec === "Net Asset Value" && /^total$/i.test(o["Asset Class"] || "")) I.nav = nb(o["Current Total"]);
  }
  I.positions.forEach(p => { p.nom = I.noms[p.symbole] || ""; p.classe = { Stocks: "Actions", "Equity and Index Options": "Options", Bonds: "Obligations", Forex: "Devises", Funds: "Fonds", Futures: "Contrats à terme" }[p.classe] || p.classe; });
  return I;
}

/* ---------- Imports ---------- */
async function patDepot(F) {
  if (!["ouvert", "demo"].includes(PAT.etat)) return toast("Déverrouille le patrimoine avant d'importer");
  PAT.file.push(...F); if (PAT.file.length === F.length) patSuivant();
}
async function patSuivant() {
  const f = PAT.file[0]; if (!f) return;
  const fin = () => { PAT.file.shift(); RENDU.patrimoine(); setTimeout(patSuivant, 300); };
  try {
    const txt = await lireTexte(f), e = ext(f.name);
    if (["ofx", "qfx"].includes(e) || /<OFX>/i.test(txt.slice(0, 2000))) return dialogueReleve({ nom: f.name, ...lireOFX(txt), source: "ofx" }, fin);
    if (/^﻿?"?Statement"?,"?Header/m.test(txt.slice(0, 400)) || /^Open Positions,Header/m.test(txt)) return dialogueIBKR(f.name, lireIBKR(txt), fin);
    if (["csv", "txt"].includes(e)) return dialogueReleve({ nom: f.name, P: analyserReleve(lireCSV(txt)), source: "csv" }, fin);
    toast(`« ${f.name} » : format non reconnu (CSV, OFX ou relevé Interactive Brokers)`); fin();
  } catch (x) { alert(`Lecture impossible de « ${f.name} » : ${x.message}`); fin(); }
}
const cleOp = o => o.fitid ? "f:" + o.fitid : `${o.date}|${o.montant}|${motsLib(nettoyerLib(o.libelle)).trim().slice(0, 40)}`;
function ajouterOps(c, ops) { // sans doublon : deux cafés identiques le même jour restent deux opérations
  const compter = L => { const n = new Map(); return L.map(o => { const k = cleOp(o), i = (n.get(k) || 0) + 1; n.set(k, i); return k + "#" + i; }); };
  const deja = new Set(compter(PAT.d.operations.filter(o => o.compte === c.id))); let n = 0;
  compter(ops).forEach((k, i) => { if (deja.has(k)) return; const o = ops[i]; PAT.d.operations.push({ id: uid("o-"), compte: c.id, date: o.date, libelle: nettoyerLib(o.libelle), montant: o.montant, devise: c.devise, categorie: categoriser(o.libelle, o.montant), ...(o.fitid ? { fitid: o.fitid } : {}) }); n++; });
  return n;
}
function choixCompte(types, defaut) {
  const C = PAT.d.comptes.filter(c => types.includes(c.type));
  return `<label class="champ">Compte<select id="pi-compte">${C.map(c => `<option value="${esc(c.id)}" ${c.id === defaut ? "selected" : ""}>${esc(c.nom)}</option>`).join("")}<option value="" ${!defaut ? "selected" : ""}>+ Nouveau compte</option></select></label>
    <div id="pi-nouveau" class="pi-deux"><label class="champ">Nom du nouveau compte<input id="pi-nom" placeholder="ex. Compte courant"></label><label class="champ">Type<select id="pi-type">${TYPES_COMPTE.map(([k, l]) => `<option value="${k}" ${k === types[0] ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>`;
}
function lierChoixCompte(nomDefaut) { const s = $("#pi-compte"), z = $("#pi-nouveau"), maj = () => { z.hidden = !!s.value; }; s.onchange = maj; maj(); if (!$("#pi-nom").value) $("#pi-nom").value = nomDefaut; }
function compteChoisi(devise, source) {
  const id = $("#pi-compte").value; if (id) return PAT.d.comptes.find(c => c.id === id);
  const c = { id: uid("c-"), nom: $("#pi-nom").value.trim() || "Compte", type: $("#pi-type").value, devise: devise || "EUR", solde: null, solde_date: "", source };
  PAT.d.comptes.push(c); return c;
}
function dialogueReleve(info, fin) {
  const dlg = $("#dlg"), P = info.P, ent = P ? (P.iE >= 0 ? P.L[P.iE] : (P.L[0] || []).map((_, i) => "Colonne " + (i + 1))) : [];
  const sel = (r, l) => `<label class="champ">${l}<select data-col="${r}"><option value="-1">(aucune)</option>${ent.map((h, i) => `<option value="${i}" ${P.cols[r] === i ? "selected" : ""}>${esc(h || "Colonne " + (i + 1))}</option>`).join("")}</select></label>`;
  const defaut = PAT.d.comptes.find(c => c.type !== "courtage" && norm(info.nom).includes(norm(c.nom).split(" ")[0]))?.id || (PAT.d.comptes.filter(c => c.type !== "courtage").length === 1 ? PAT.d.comptes.find(c => c.type !== "courtage").id : "");
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>Importer « ${esc(info.nom)} »</h2>
    ${P ? `<p class="doux petit">Vérifie le rôle des colonnes : l'aperçu se met à jour.</p><div class="pi-cols">${sel("date", "Date")}${sel("libelle", "Libellé")}${sel("montant", "Montant")}${sel("debit", "Débit")}${sel("credit", "Crédit")}${sel("solde", "Solde")}</div>` : ""}
    <div id="pi-apercu" class="pi-apercu"></div>
    ${choixCompte(["courant", "epargne", "autre"], defaut)}
    <label class="champ">Solde actuel du compte (facultatif)<input id="pi-solde" inputmode="decimal" placeholder="ex. 1 842,37"></label>
    <p class="doux petit">Les doublons sont écartés : tu peux réimporter un relevé qui chevauche le précédent. Les numéros de compte et IBAN éventuels du fichier ne sont pas gardés.</p>
    <div class="rang" style="justify-content:flex-end;margin-top:8px"><button class="btn" id="pi-annuler">Annuler</button><button class="btn plein" id="pi-ok">Importer</button></div>`;
  let R0;
  const apercu = () => {
    R0 = P ? opsReleve(P) : info; const o = [...R0.ops].sort((a, b) => b.date.localeCompare(a.date));
    $("#pi-apercu").innerHTML = o.length ? `<p class="petit"><b>${o.length} opération${o.length > 1 ? "s" : ""}</b> du ${esc(fDate(o.at(-1).date))} au ${esc(fDate(o[0].date))}</p>${o.slice(0, 5).map(x => `<div class="pat-op"><span class="mono doux">${esc(x.date.slice(5).split("-").reverse().join("/"))}</span><span class="pat-lib">${esc(nettoyerLib(x.libelle))}</span><b class="mono ${x.montant >= 0 ? "hausse" : ""}">${fArgent(x.montant, R0.devise, true)}</b></div>`).join("")}`
      : `<p class="baisse petit">Aucune opération lisible : choisis les colonnes Date et Montant (ou Débit et Crédit).</p>`;
    if (R0.solde != null && !$("#pi-solde").dataset.touche) $("#pi-solde").value = String(R0.solde).replace(".", DEC());
  };
  dlg.onchange = e => { const c = e.target.dataset?.col; if (c) { P.cols[c] = +e.target.value; apercu(); } };
  $("#pi-solde").oninput = e => { e.target.dataset.touche = 1; };
  const fermer = () => { dlg.close(); };
  dlg.onclose = () => { dlg.onclose = null; dlg.onchange = null; fin(); };
  $("#pi-annuler").onclick = fermer;
  $("#pi-ok").onclick = () => {
    if (!R0.ops.length && !$("#pi-solde").value) return toast("Rien à importer");
    const c = compteChoisi(R0.devise, info.source), n = ajouterOps(c, R0.ops), s = nombre($("#pi-solde").value);
    if (s != null) { c.solde = s; c.solde_date = R0.soldeDate || R0.ops.reduce((a, o) => o.date > a ? o.date : a, "") || AUJ(); }
    c.source = info.source; c.import = AUJ(); patSauver(); toast(`${n} opération${n > 1 ? "s" : ""} ajoutée${n > 1 ? "s" : ""}${R0.ops.length - n ? ` · ${R0.ops.length - n} déjà présente${R0.ops.length - n > 1 ? "s" : ""}` : ""}`); fermer();
  };
  dlg.showModal(); lierChoixCompte(TYPES_COMPTE[0][1]); apercu();
}
function dialogueIBKR(nom, I, fin) {
  const dlg = $("#dlg"), base = I.base || "EUR", ok = I.positions.length || I.nav != null;
  const totalPos = I.positions.reduce((a, p) => a + (p.devise === base ? p.valeur : (enEuros(p.valeur, p.devise) ?? 0) * (taux(base) ?? 1)), 0), nav = I.nav ?? (I.cash != null ? totalPos + I.cash : null);
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>Interactive Brokers</h2><p class="doux petit">« ${esc(nom)} »${I.date ? ` · arrêté au ${esc(fDate(I.date))}` : ""}</p>
    ${ok ? `<div class="meta"><div><span class="sur">Valeur nette</span><b class="mono">${fArgent(nav, base)}</b></div><div><span class="sur">Positions</span><b>${I.positions.length}</b></div><div><span class="sur">Liquidités</span><b class="mono">${fArgent(I.cash, base)}</b></div></div>
      ${I.positions.slice(0, 6).map(p => `<div class="pat-op"><b class="mono">${esc(p.symbole)}</b><span class="pat-lib doux">${esc(p.nom || p.classe)}</span><span class="mono">${fArgent(p.valeur, p.devise)}</span></div>`).join("")}${I.positions.length > 6 ? `<p class="doux petit">et ${I.positions.length - 6} autres</p>` : ""}
      ${choixCompte(["courtage"], PAT.d.comptes.find(c => c.type === "courtage" && /interactive|ibkr/i.test(c.nom))?.id || "")}
      <p class="doux petit">Les positions de ce compte sont remplacées par celles du relevé ; la valeur nette devient son solde.</p>`
      : `<p class="baisse">Ce fichier ne contient ni positions ouvertes ni valeur nette. Exporte le relevé d'activité (Activity Statement) au format CSV, en anglais.</p>`}
    <div class="rang" style="justify-content:flex-end;margin-top:10px"><button class="btn" id="pi-annuler">${ok ? "Annuler" : "Fermer"}</button>${ok ? '<button class="btn plein" id="pi-ok">Importer</button>' : ""}</div>`;
  dlg.onclose = () => { dlg.onclose = null; fin(); };
  $("#pi-annuler").onclick = () => dlg.close();
  if (ok) $("#pi-ok").onclick = () => {
    const c = compteChoisi(base, "ibkr"); c.devise = base; c.type = "courtage";
    PAT.d.positions = PAT.d.positions.filter(p => p.compte !== c.id).concat(I.positions.map(p => ({ ...p, compte: c.id, date: I.date || AUJ() })), I.liquidites.filter(l => l.montant).map(l => ({ compte: c.id, symbole: l.devise, nom: "Liquidités " + l.devise, classe: "Liquidités", devise: l.devise, quantite: null, prix: null, valeur: l.montant, date: I.date || AUJ() })));
    if (nav != null) { c.solde = nav; c.solde_date = I.date || AUJ(); }
    c.source = "ibkr"; c.import = AUJ(); patSauver(); toast("Portefeuille mis à jour"); dlg.close();
  };
  dlg.showModal(); if (ok) lierChoixCompte("Interactive Brokers");
}
function dialogueCompte(c) {
  const dlg = $("#dlg"), neuf = !c; c ??= { id: uid("c-"), nom: "", type: "courant", devise: "EUR", solde: null, solde_date: AUJ(), source: "manuel" };
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><form method="dialog"><h2>${neuf ? "Ajouter un compte" : "Modifier le compte"}</h2>
    <label class="champ">Nom<input id="pc-nom" required value="${esc(c.nom)}" placeholder="ex. Livret A"></label>
    <div class="pi-deux"><label class="champ">Type<select id="pc-type">${TYPES_COMPTE.map(([k, l]) => `<option value="${k}" ${k === c.type ? "selected" : ""}>${l}</option>`).join("")}</select></label><label class="champ">Devise<input id="pc-dev" value="${esc(c.devise)}" maxlength="3" style="text-transform:uppercase"></label></div>
    <div class="pi-deux"><label class="champ">Solde<input id="pc-solde" inputmode="decimal" value="${c.solde == null ? "" : String(c.solde).replace(".", DEC())}"></label><label class="champ">À la date du<input id="pc-date" type="date" value="${esc(c.solde_date || AUJ())}"></label></div>
    <div class="rang" style="justify-content:space-between;margin-top:10px">${neuf ? "<span></span>" : '<button class="btn" type="button" id="pc-suppr"><span class="baisse">Supprimer le compte</span></button>'}<span class="rang"><button class="btn" type="button" id="pc-annuler">Annuler</button><button class="btn plein" type="submit">Enregistrer</button></span></div></form>`;
  $("#pc-annuler").onclick = () => dlg.close();
  $("form", dlg).onsubmit = () => { Object.assign(c, { nom: $("#pc-nom").value.trim(), type: $("#pc-type").value, devise: ($("#pc-dev").value.trim() || "EUR").toUpperCase(), solde: nombre($("#pc-solde").value), solde_date: $("#pc-date").value || AUJ() }); if (neuf) PAT.d.comptes.push(c); patSauver(); RENDU.patrimoine(); };
  const s = $("#pc-suppr"); if (s) s.onclick = () => { if (!confirm(`Supprimer « ${c.nom} », ses opérations et ses positions ?`)) return; PAT.d.comptes = PAT.d.comptes.filter(x => x !== c); PAT.d.operations = PAT.d.operations.filter(o => o.compte !== c.id); PAT.d.positions = PAT.d.positions.filter(p => p.compte !== c.id); patSauver(); dlg.close(); RENDU.patrimoine(); };
  dlg.showModal();
}
function aideImport() {
  const dlg = $("#dlg");
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><h2>Où trouver tes relevés</h2>
    <h3 style="margin-top:14px">Ta banque</h3><p class="petit">Dans l'espace client (site web, rarement l'appli), cherche « Télécharger », « Exporter » ou « Relevé d'opérations ». Choisis <b>OFX</b> (ou « Money », « Quicken ») si c'est proposé : c'est le plus fiable. Sinon <b>CSV</b> (ou « Excel / tableur »). Une période de trois mois suffit pour commencer ; réimporte ensuite chaque mois, les doublons sont écartés.</p>
    <h3 style="margin-top:14px">Interactive Brokers</h3><p class="petit">Portail client : <b>Performance &amp; Reports › Statements › Activity</b>, période « Daily » ou « Month to date », format <b>CSV</b>, langue <b>anglais</b>. Le relevé donne les positions ouvertes, les liquidités et la valeur nette.</p>
    <h3 style="margin-top:14px">Ensuite</h3><p class="petit">Glisse le fichier dans cette page (ou bouton « Importer »). Il est lu sur ton appareil ; seules les opérations et soldes sont gardés, chiffrés, dans ton dépôt privé. Le fichier lui-même n'est envoyé nulle part.</p>
    <button class="btn" style="width:100%;margin-top:12px" id="ai-ok">Compris</button>`;
  $("#ai-ok").onclick = () => dlg.close(); dlg.showModal();
}

/* ---------- Vue ---------- */
const moisDe = iso => iso.slice(0, 7), libMois = m => new Date(m + "-15T12:00:00").toLocaleDateString(LOC(), { month: "long", year: "numeric" });
/* Mois budgétaire : avec un début le 27, le budget de novembre va du 27 octobre au 26 novembre (paie de fin de mois) */
const decalMois = (m, n) => { const x = new Date(m + "-15T12:00:00"); x.setMonth(x.getMonth() + n); return isoJour(x).slice(0, 7); };
const jourDebut = () => Math.min(28, Math.max(1, Math.round(+persoPat().debut_mois) || 1));
const moisBudget = iso => { const j = jourDebut(), m = iso.slice(0, 7); return j > 1 && +iso.slice(8, 10) >= j ? decalMois(m, 1) : m; };
function bornesMois(m) {
  const j = jourDebut(), jj = String(j).padStart(2, "0");
  if (j === 1) { const f = new Date(decalMois(m, 1) + "-01T12:00:00"); f.setDate(0); return [m + "-01", isoJour(f)]; }
  const f = new Date(m + "-" + jj + "T12:00:00"); f.setDate(f.getDate() - 1); return [decalMois(m, -1) + "-" + jj, isoJour(f)];
}
/* Comptes du budget : les comptes courants par défaut (l'épargne et le courtage n'y entrent pas), ou ceux choisis dans Personnaliser */
const comptesBudget = () => { const p = persoPat().comptes_budget; return new Set(Array.isArray(p) ? p : PAT.d.comptes.filter(c => ["courant", "autre"].includes(c.type)).map(c => c.id)); };
function budgetMois(m) {
  const courants = comptesBudget(), hors = persoPat().hors_budget;
  const O = PAT.d.operations.filter(o => courants.has(o.compte) && moisBudget(o.date) === m), B = O.filter(o => !hors.includes(o.categorie));
  const dep = B.filter(o => o.montant < 0).reduce((a, o) => a + (enEuros(-o.montant, o.devise) ?? 0), 0), rev = B.filter(o => o.montant > 0).reduce((a, o) => a + (enEuros(o.montant, o.devise) ?? 0), 0);
  const parCat = new Map(); B.filter(o => o.montant < 0).forEach(o => parCat.set(o.categorie, (parCat.get(o.categorie) || 0) + (enEuros(-o.montant, o.devise) ?? 0)));
  return { O, dep, rev, cats: [...parCat].sort((a, b) => b[1] - a[1]) };
}
/* ---------- Analyse du budget : uniquement d'après les opérations importées des relevés ---------- */
const MOTS_VIDES_LIB = /^(cb|vir|virement|prlv|prelevement|sepa|carte|paiement|achat|recu|emis|inst|instantane|de|du|le|la|les|des|et|en|au|aux|pour|par|fact|facture|ref|web|www|com|fr|sas|sa|sarl)$/;
const cleMarchand = lib => motsLib(lib).trim().split(" ").filter(m => m.length > 2 && !MOTS_VIDES_LIB.test(m) && !/\d/.test(m)).slice(0, 2).join(" ");
const nomMarchand = k => k.replace(/(^|\s)\S/g, c => c.toUpperCase());
const abrMois = m => new Date(m + "-15T12:00:00").toLocaleDateString(LOC(), { month: "short" }).replace(".", "");
function analyseBudget(n) {
  const C = comptesBudget(), hors = persoPat().hors_budget, fin = moisBudget(AUJ());
  const mois = Array.from({ length: n }, (_, i) => decalMois(fin, i - n + 1)), M = new Map(mois.map(m => [m, { m, dep: 0, rev: 0, cats: new Map() }]));
  const ops = []; let premier = "";
  for (const o of tab(PAT.d.operations)) {
    if (!C.has(o.compte) || hors.includes(o.categorie)) continue;
    const m = moisBudget(o.date); if (!premier || m < premier) premier = m;
    const x = M.get(m), v = x ? enEuros(o.montant, o.devise) : null; if (v == null) continue;
    if (v < 0) { x.dep -= v; x.cats.set(o.categorie, (x.cats.get(o.categorie) || 0) - v); ops.push({ o, m, v: -v }); } else x.rev += v;
  }
  const passes = mois.filter(m => m < fin && premier && m >= premier); // mois complets, depuis le premier relevé
  const moy = f => passes.length ? passes.reduce((a, m) => a + f(M.get(m)), 0) / passes.length : null;
  const moyCat = new Map(); passes.forEach(m => M.get(m).cats.forEach((v, c) => moyCat.set(c, (moyCat.get(c) || 0) + v / passes.length)));
  return { mois, M, ops, fin, passes, premier, moyDep: moy(x => x.dep), moyRev: moy(x => x.rev), moyCat };
}
function recurrents(A) { // même marchand, au moins 3 mois, montant presque constant, environ une fois par mois
  const G = new Map(); A.ops.forEach(x => { const k = cleMarchand(x.o.libelle); if (k && !["Retraits", "Virements"].includes(x.o.categorie)) (G.get(k) || G.set(k, []).get(k)).push(x); }); // ni retraits d'espèces ni virements
  const R = [];
  for (const [k, L] of G) {
    const pm = new Map(); L.forEach(x => pm.set(x.m, (pm.get(x.m) || 0) + x.v));
    if (pm.size < 3 || L.length > pm.size * 1.5) continue;
    const v = [...pm.values()], moy = v.reduce((a, b) => a + b, 0) / v.length;
    if (Math.max(...v) > Math.min(...v) * 1.25) continue;
    const dernier = L.reduce((a, x) => x.o.date > a ? x.o.date : a, "");
    R.push({ k, moy, nb: pm.size, cat: L.at(-1).o.categorie, actif: joursDepuis(dernier) <= 45 });
  }
  return R.sort((a, b) => b.actif - a.actif || b.moy - a.moy);
}
function marchands(A) {
  const G = new Map();
  A.ops.forEach(x => { const k = cleMarchand(x.o.libelle) || "autres"; const g = G.get(k) || G.set(k, { k, tot: 0, nb: 0 }).get(k); g.tot += x.v; g.nb++; });
  return [...G.values()].sort((a, b) => b.tot - a.tot);
}
function jourPaieSuggere() { // jour habituel du plus gros revenu de chaque mois, d'après les relevés
  const C = comptesBudget(), P = new Map();
  tab(PAT.d.operations).forEach(o => { if (!C.has(o.compte) || o.categorie !== "Revenus" || !(o.montant > 0)) return; const m = moisDe(o.date); if (!P.has(m) || P.get(m).montant < o.montant) P.set(m, o); });
  const J = [...P.values()].map(o => +o.date.slice(8, 10)).sort((a, b) => a - b); if (J.length < 2) return null;
  const med = J[Math.floor(J.length / 2)]; // le plus tôt des jours proches du jour habituel : une paie avancée (week-end, férié) reste dans le bon mois
  return Math.min(28, ...J.filter(j => Math.abs(j - med) <= 6));
}
function vueAnalyse() {
  const p = persoPat(), n = [3, 6, 12].includes(PAT.periode) ? PAT.periode : 6, A = analyseBudget(n);
  const seg = `<div class="rang" style="margin-bottom:14px;justify-content:space-between"><div class="seg" role="group" aria-label="Période analysée">${[3, 6, 12].map(k => `<button data-act="patPeriode" data-n="${k}" aria-pressed="${n === k}">${k} mois</button>`).join("")}</div><button class="btn" data-act="patPerso">Personnaliser</button></div>`;
  if (!A.ops.length && !A.passes.length) return seg + `<div class="vide"><b>Pas encore assez d'opérations</b>Importe les relevés CSV de tes comptes courants (trois mois ou plus) : l'analyse se calcule uniquement à partir d'eux.<br><br><button class="btn plein" data-act="patImporter">Importer un relevé</button></div>`;
  const cur = A.M.get(A.fin), [d0, d1] = bornesMois(A.fin);
  const proj = previsionMois().proj, reste = A.moyRev != null ? A.moyRev - A.moyDep : null, taux = A.moyRev > 0 ? reste / A.moyRev : null;
  const max = Math.max(1, ...A.mois.map(m => Math.max(A.M.get(m).dep, A.M.get(m).rev)));
  const histo = masque() ? '<p class="doux petit">Graphique masqué avec les montants.</p>' : `<div class="pat-histo">${A.mois.map(m => { const x = A.M.get(m); return `<button class="pat-histo-m" data-act="patVoirMois" data-m="${m}" aria-label="${esc(libMois(m))} : revenus ${esc(fArgent(x.rev))}, dépenses ${esc(fArgent(x.dep))}"><span class="pat-histo-b"><i class="r" style="height:${(x.rev / max * 100).toFixed(1)}%"></i><i class="d" style="height:${(x.dep / max * 100).toFixed(1)}%"></i></span><span class="pat-histo-l${m === A.fin ? " en-cours" : ""}">${esc(abrMois(m))}</span></button>`; }).join("")}</div><p class="doux petit pat-legende"><i class="r"></i>Revenus <i class="d"></i>Dépenses · touche un mois pour voir ses opérations</p>`;
  const cats = [...new Set([...A.moyCat.keys(), ...cur.cats.keys()])].map(c => [c, cur.cats.get(c) || 0, A.moyCat.get(c) || 0]).sort((a, b) => Math.max(b[1], b[2]) - Math.max(a[1], a[2])).slice(0, 8);
  const objectifs = Object.entries(p.budgets || {}).filter(([, v]) => v > 0);
  const R = recurrents(A), Ra = R.filter(r => r.actif), totRec = Ra.reduce((a, r) => a + r.moy, 0);
  const Mq = marchands(A).slice(0, 8), totDep = A.ops.reduce((a, x) => a + x.v, 0), gros = [...A.ops].sort((a, b) => b.v - a.v).slice(0, 5);
  const topCats = [...new Set(A.ops.map(x => x.o.categorie))].map(c => [c, A.mois.reduce((a, m) => a + (A.M.get(m).cats.get(c) || 0), 0)]).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return seg + `<div class="pat-grille">
    <section class="carte pat-net"><div class="sur">${n} derniers mois · moyenne par mois complet${A.passes.length ? ` (${A.passes.length})` : ""}</div>
      <div class="pat-deuxchiffres" style="margin-top:8px"><div><span class="sur">Dépenses</span><b class="mono">${fArgent(A.moyDep)}</b></div><div><span class="sur">Revenus</span><b class="mono hausse">${fArgent(A.moyRev)}</b></div><div><span class="sur">Reste</span><b class="mono ${reste == null ? "" : reste >= 0 ? "hausse" : "baisse"}">${fArgent(reste, "EUR", true)}</b></div><div><span class="sur">Taux d'épargne</span><b class="mono">${taux == null ? "n.d." : masque() ? "•• %" : (taux * 100).toFixed(0) + " %"}</b></div></div>${histo}</section>
    <section class="carte"><div class="acc-tete"><h2>Ce mois-ci</h2><span class="doux petit">${esc(fDate(d0))} → ${esc(fDate(d1))}</span></div>
      <div class="pat-deuxchiffres"><div><span class="sur">Dépensé</span><b class="mono">${fArgent(cur.dep)}</b></div><div><span class="sur">Projection fin de mois</span><b class="mono ${A.moyDep != null && proj > A.moyDep ? "baisse" : ""}">${fArgent(proj)}</b></div></div>
      ${A.moyDep != null ? `<p class="doux petit">${proj > A.moyDep ? "Au rythme actuel, tu finirais au-dessus" : "Au rythme actuel, tu restes sous"} de ta moyenne (${fArgent(A.moyDep)}).</p><p class="doux petit">Loyer et abonnements comptés une seule fois.</p>` : ""}
      ${cats.map(([c, v, m]) => `<div class="pat-op"><span class="pat-lib"><i class="pat-pt" style="background:${esc(couleurCat(c))}"></i>${esc(c)}</span><span class="mono ${m && v > m ? "baisse" : ""}">${fArgent(v)}</span><span class="mono doux petit pat-vs">moy. ${fArgent(m)}</span></div>`).join("")}</section>
    <section class="carte"><div class="acc-tete"><h2>Objectifs du mois</h2><button class="acc-ouvrir" data-act="patPerso">Modifier ›</button></div>
      ${objectifs.length ? objectifs.map(([c, b]) => { const v = cur.cats.get(c) || 0, r = v / b; return `<div class="pat-obj"><div class="pat-barre-t"><span><i style="background:${esc(couleurCat(c))}"></i>${esc(c)}</span><b class="mono ${r > 1 ? "baisse" : ""}">${fArgent(v)} / ${fArgent(b)}</b></div><span class="pat-jauge"><span style="width:${Math.min(100, r * 100).toFixed(1)}%;background:${r > 1 ? "var(--baisse)" : r > .8 ? "var(--or)" : "var(--hausse)"}"></span></span></div>`; }).join("") : `<p class="doux petit">Fixe un plafond mensuel par catégorie : je te propose tes moyennes, calculées sur tes relevés.</p><button class="btn" data-act="patPerso">Définir mes objectifs</button>`}</section>
    <section class="carte"><div class="acc-tete"><h2>Abonnements et charges fixes</h2>${Ra.length ? `<span class="mono">${fArgent(totRec)}<span class="doux petit"> /mois</span></span>` : ""}</div>
      ${R.length ? R.slice(0, 10).map(r => `<div class="pat-op"><span class="pat-lib"><i class="pat-pt" style="background:${esc(couleurCat(r.cat))}"></i>${esc(nomMarchand(r.k))}<span class="doux petit"> · ${r.nb} mois${r.actif ? "" : " · arrêté ?"}</span></span><span class="mono">${fArgent(r.moy)}</span></div>`).join("") + (Ra.length ? `<p class="doux petit" style="margin-top:8px">Soit ${fArgent(totRec * 12)} par an.</p>` : "") : '<p class="doux petit">Aucune dépense récurrente repérée : il faut au moins trois mois de relevés.</p>'}</section>
    <section class="carte"><div class="acc-tete"><h2>Où part l'argent</h2><span class="doux petit">${n} mois</span></div>
      ${Mq.map(g => `<div class="pat-op"><span class="pat-lib">${esc(nomMarchand(g.k))}<span class="doux petit"> · ${g.nb} fois</span></span><span class="mono">${fArgent(g.tot)}</span><span class="mono doux petit pat-vs">${totDep ? (g.tot / totDep * 100).toFixed(0) + " %" : ""}</span></div>`).join("")}</section>
    <section class="carte"><div class="acc-tete"><h2>Plus grosses dépenses</h2><span class="doux petit">${n} mois</span></div>
      ${gros.map(x => `<div class="pat-op"><span class="mono doux">${esc(x.o.date.slice(8))}/${esc(x.o.date.slice(5, 7))}</span><span class="pat-lib">${esc(x.o.libelle)}</span><b class="mono">${fArgent(x.v)}</b></div>`).join("")}</section>
    <section class="carte pat-large"><div class="acc-tete"><h2>Catégories mois par mois</h2></div><div class="table-zone sans-cadre"><table class="pat-table pat-tc"><thead><tr><th>Catégorie</th>${A.mois.map(m => `<th>${esc(abrMois(m))}</th>`).join("")}<th>Moyenne</th></tr></thead><tbody>${topCats.map(([c]) => `<tr><td><i class="pat-pt" style="background:${esc(couleurCat(c))}"></i>${esc(c)}</td>${A.mois.map(m => { const v = A.M.get(m).cats.get(c) || 0, mc = A.moyCat.get(c) || 0; return `<td class="mono${mc && v > mc * 1.25 ? " baisse" : ""}">${v ? fArgent(v) : '<span class="doux">—</span>'}</td>`; }).join("")}<td class="mono"><b>${fArgent(A.moyCat.get(c) || 0)}</b></td></tr>`).join("")}</tbody></table></div><p class="doux petit" style="margin-top:8px">En rouge : plus de 25 % au-dessus de ta moyenne. Tout est calculé uniquement à partir de tes relevés importés, sur les comptes du budget.</p></section>
  </div>`;
}
function dialoguePerso() {
  const dlg = $("#dlg"), p = persoPat(), A = analyseBudget(6), jp = jourPaieSuggere(), C = comptesBudget(), cats = catsPat();
  const moyArr = c => Math.round((A.moyCat.get(c) || 0) / 5) * 5;
  dlg.onclose = null; dlg.onchange = null;
  dlg.innerHTML = `<div class="feuille-poignee" aria-hidden="true"></div><form method="dialog" id="f-perso"><h2>Personnaliser le budget</h2>
    <p class="doux petit">Tout est calculé uniquement à partir des relevés que tu importes. Ces réglages sont chiffrés avec le reste du patrimoine.</p>
    <h3 style="margin-top:14px">Mois budgétaire</h3>
    <label class="champ">Le mois commence le<select id="pp-jour">${Array.from({ length: 28 }, (_, i) => i + 1).map(j => `<option value="${j}" ${j === jourDebut() ? "selected" : ""}>${j === 1 ? "1er (mois civil)" : j}</option>`).join("")}</select></label>
    ${jp && jp > 1 ? `<p class="doux petit">D'après tes relevés, ton plus gros revenu arrive vers le ${jp}. <button type="button" class="lien-btn" id="pp-jp">Commencer le mois le ${jp}</button></p>` : ""}
    <h3 style="margin-top:14px">Comptes dans le budget</h3>
    ${PAT.d.comptes.length ? PAT.d.comptes.map(c => `<label class="pp-case"><input type="checkbox" data-compte="${esc(c.id)}" ${C.has(c.id) ? "checked" : ""}> ${esc(c.nom)} <span class="doux petit">${esc((TYPES_COMPTE.find(t => t[0] === c.type) || [, ""])[1])}</span></label>`).join("") : '<p class="doux petit">Aucun compte.</p>'}
    <h3 style="margin-top:14px">Catégories hors budget</h3><p class="doux petit">Ni dépense ni revenu : de l'argent qui change de poche (épargne, virements entre tes comptes…).</p>
    <div class="pp-cases">${cats.map(c => `<label class="pp-case"><input type="checkbox" data-hors="${esc(c)}" ${p.hors_budget.includes(c) ? "checked" : ""}> ${esc(c)}</label>`).join("")}</div>
    <h3 style="margin-top:14px">Objectifs mensuels</h3><p class="doux petit">Laisse vide pour ne pas suivre une catégorie. En grisé : ta moyenne${A.passes.length ? ` sur ${A.passes.length} mois` : ""}.</p>
    <div class="pp-objs">${cats.filter(c => c !== "Revenus").map(c => `<label class="champ pp-obj"><span><i class="pat-pt" style="background:${esc(couleurCat(c))}"></i>${esc(c)}</span><input inputmode="decimal" data-obj="${esc(c)}" value="${p.budgets?.[c] ? esc(String(p.budgets[c]).replace(".", DEC())) : ""}" placeholder="${moyArr(c) || ""}"></label>`).join("")}</div>
    ${A.passes.length ? '<button type="button" class="btn" id="pp-moy" style="margin-top:8px">Reprendre mes moyennes</button>' : ""}
    <h3 style="margin-top:14px">Tes catégories</h3>
    ${tab(p.categories).map((c, i) => `<div class="pat-op"><span class="pat-lib"><i class="pat-pt" style="background:${esc(c.couleur)}"></i>${esc(c.nom)}</span><button type="button" class="btn mini" data-suppr-cat="${i}" aria-label="Supprimer ${esc(c.nom)}">✕</button></div>`).join("")}
    <div class="rang" style="margin-top:6px"><input class="saisie" id="pp-cat" placeholder="Nouvelle catégorie (ex. Sport, Voyages)" maxlength="30" style="flex:1"><button type="button" class="btn" id="pp-cat-ok">Ajouter</button></div>
    <p class="doux petit">Une nouvelle catégorie apparaît dans la liste de chaque opération du Budget ; tu peux y ranger un marchand et toutes ses opérations semblables.</p>
    <div class="rang" style="justify-content:flex-end;margin-top:14px"><button type="button" class="btn" id="pp-annuler">Annuler</button><button class="btn plein" type="submit">Enregistrer</button></div></form>`;
  const lire = () => {
    const q = { ...p, debut_mois: +$("#pp-jour").value || 1 };
    const cc = [...dlg.querySelectorAll("[data-compte]")];
    if (cc.length) { const ids = cc.filter(x => x.checked).map(x => x.dataset.compte), def = PAT.d.comptes.filter(c => ["courant", "autre"].includes(c.type)).map(c => c.id); q.comptes_budget = ids.length === def.length && ids.every(i => def.includes(i)) ? null : ids; }
    q.hors_budget = [...dlg.querySelectorAll("[data-hors]")].filter(x => x.checked).map(x => x.dataset.hors);
    q.budgets = {}; dlg.querySelectorAll("[data-obj]").forEach(x => { const v = nombre(x.value); if (v > 0) q.budgets[x.dataset.obj] = Math.round(v * 100) / 100; });
    return q;
  };
  $("#pp-jp")?.addEventListener("click", () => { $("#pp-jour").value = String(jp); });
  $("#pp-moy")?.addEventListener("click", () => dlg.querySelectorAll("[data-obj]").forEach(x => { if (x.placeholder) x.value = x.placeholder; }));
  $("#pp-cat-ok").onclick = () => {
    const nom = $("#pp-cat").value.trim().replace(/\s+/g, " "); if (!nom) return;
    if (catsPat().some(c => norm(c) === norm(nom))) return toast("Cette catégorie existe déjà");
    PAT.d.perso = { ...lire(), categories: [...tab(p.categories), { nom, couleur: COUL_PERSO[tab(p.categories).length % COUL_PERSO.length] }] }; patSauver(); dialoguePerso();
  };
  dlg.querySelectorAll("[data-suppr-cat]").forEach(b => b.onclick = () => {
    const c = p.categories[+b.dataset.supprCat]; if (!c || !confirm(`Supprimer la catégorie « ${c.nom} » ? Ses opérations seront reclassées automatiquement.`)) return;
    const q = lire(); q.categories = p.categories.filter(x => x !== c); q.hors_budget = q.hors_budget.filter(x => x !== c.nom); delete q.budgets[c.nom];
    PAT.d.perso = q; PAT.d.regles = tab(PAT.d.regles).filter(r => r.categorie !== c.nom);
    PAT.d.operations.forEach(o => { if (o.categorie === c.nom) o.categorie = categoriser(o.libelle, o.montant); }); patSauver(); dialoguePerso();
  });
  $("#pp-annuler").onclick = () => dlg.close();
  $("#f-perso").onsubmit = () => { PAT.d.perso = lire(); PAT.mois = moisBudget(AUJ()); patSauver(); RENDU.patrimoine(); };
  if (!dlg.open) dlg.showModal();
}
const PALETTE_PAT = ["var(--or)", "var(--orange)", "var(--encre)", "#2E9BB5", "#8A5CC7", "#C9A227", "#4E9A6B", "#8B90A8"];
const COUL_TYPE = { courant: "var(--encre)", epargne: "var(--orange)", courtage: "var(--or)", autre: "#8B90A8" };
const barres = (L, total, act, coul = couleurCat) => L.map(([c, v], i) => `<button class="pat-barre" ${act ? `data-act="${act}" data-c="${esc(c)}" aria-pressed="${PAT.cat === c}"` : "tabindex=-1"}><span class="pat-barre-t"><span><i style="background:${esc(coul(c, i))}"></i>${esc(c)}</span><b class="mono">${fArgent(v)}</b></span><span class="pat-jauge"><span style="width:${total ? Math.max(1.5, v / total * 100).toFixed(1) : 0}%;background:${esc(coul(c, i))}"></span></span></button>`).join("");
/* Courbe du patrimoine : trois repères en euros, des dates en bas, un point sur la dernière valeur.
   L est la largeur disponible, pour que les textes gardent leur taille du téléphone à l'écran large. */
function courbePat(H, L) {
  if (H.length < 2) return "";
  const W = Math.max(280, Math.min(1230, Math.round(L))), Ht = 190, g = 50, dr = 10, bas = Ht - 28, x = d => new Date(d + "T12:00:00") / 1;
  const x0 = x(H[0].date), x1 = Math.max(x(H.at(-1).date), x0 + 864e5), v = H.map(h => h.total), mini = Math.min(...v), maxi = Math.max(...v);
  const brut = Math.max(maxi - mini, Math.abs(maxi) * .02, 1) / 2, p10 = 10 ** Math.floor(Math.log10(brut)), pas = [1, 2, 2.5, 5, 10].map(k => k * p10).find(k => k >= brut && Math.ceil(maxi / k) - Math.floor(mini / k) <= 3) || 10 * p10;
  const a = Math.floor(mini / pas) * pas, b = Math.max(Math.ceil(maxi / pas) * pas, a + pas), X = d => g + (x(d) - x0) / (x1 - x0) * (W - g - dr), Y = t => bas - (t - a) / (b - a) * (bas - 12);
  const reperes = Array.from({ length: Math.round((b - a) / pas) + 1 }, (_, i) => a + i * pas), nb = n => n.toLocaleString(LOC(), { style: "currency", currency: "EUR", notation: "compact", maximumFractionDigits: 1 });
  const jours = (x1 - x0) / 864e5, nD = Math.min(W < 520 ? 4 : 7, Math.max(2, Math.round(jours) + 1)), dates = Array.from({ length: nD }, (_, i) => x0 + (x1 - x0) * i / (nD - 1));
  const fD = d => new Date(d).toLocaleDateString(LOC(), jours > 300 ? { month: "short", year: "2-digit" } : { day: "numeric", month: "short" });
  const pts = H.map(h => X(h.date).toFixed(1) + "," + Y(h.total).toFixed(1)).join(" L");
  return `<svg viewBox="0 0 ${W} ${Ht}" class="pat-courbe" role="img" aria-label="Évolution du patrimoine net">${reperes.map(n => `<line x1="${g}" x2="${W}" y1="${Y(n).toFixed(1)}" y2="${Y(n).toFixed(1)}"/><text x="0" y="${(Y(n) + 4.5).toFixed(1)}">${esc(nb(n))}</text>`).join("")}
    <path d="M${pts} L${W - dr},${bas} L${g},${bas}Z" class="pat-aire"/><path d="M${pts}" class="pat-ligne"/><circle cx="${X(H.at(-1).date).toFixed(1)}" cy="${Y(H.at(-1).total).toFixed(1)}" r="6" class="pat-point"/>
    ${dates.map((d, i) => `<text x="${(g + (W - g - dr) * i / (nD - 1) + (i === nD - 1 ? dr : 0)).toFixed(1)}" y="${Ht - 4}" text-anchor="${i === 0 ? "start" : i === nD - 1 ? "end" : "middle"}">${esc(fD(d))}</text>`).join("")}</svg>`;
}
/* Prévision du mois : ce qui revient chaque mois (loyer, abonnements repérés dans les relevés) est compté une seule fois ;
   seules les dépenses courantes sont prolongées au rythme des jours écoulés. Les charges habituelles pas encore passées s'ajoutent. */
function previsionMois() {
  const A = analyseBudget(6), cur = A.M.get(A.fin), [d0, d1] = bornesMois(A.fin), auj = AUJ() < d1 ? AUJ() : d1, ecart = (x, y) => Math.round((new Date(y) - new Date(x)) / 864e5);
  const nbJ = ecart(d0, d1) + 1, ecoules = Math.min(nbJ, Math.max(1, ecart(d0, auj) + 1));
  const R = recurrents(A).filter(r => r.actif), cles = new Set(R.map(r => r.k)), duMois = A.ops.filter(x => x.m === A.fin).map(x => ({ ...x, k: cleMarchand(x.o.libelle) })), passes = new Set(duMois.map(x => x.k));
  const fixe = duMois.filter(x => x.o.categorie === "Logement" || cles.has(x.k)).reduce((a, x) => a + x.v, 0), aVenir = R.filter(r => !passes.has(r.k)).reduce((a, r) => a + r.moy, 0);
  return { A, dep: cur.dep, rev: cur.rev, attendu: Math.max(cur.rev, A.moyRev || 0), aVenir, proj: cur.dep + aVenir + (cur.dep - fixe) / ecoules * (nbJ - ecoules), fin: d1, joursRestants: nbJ - ecoules + 1 };
}
/* Sans centimes : pour les grands chiffres, qu'on lit d'un coup d'œil */
const fRond = (x, signe) => { if (x == null || isNaN(x)) return "n.d."; if (masque()) return "•••• €"; const s = Math.round(x).toLocaleString(LOC(), { style: "currency", currency: "EUR", maximumFractionDigits: 0 }); return signe && x > 0 ? "+" + s : s; };
function carteReste() {
  const P = previsionMois();
  if (!P.A.ops.length && !P.attendu) return `<section class="pat-reste"><h2>Il te reste ce mois-ci</h2><p>Importe un relevé de ton compte courant : ton budget du mois se calcule à partir de lui.</p><div><button class="btn plein" data-act="patImporter">Importer un relevé</button></div></section>`;
  const reste = P.attendu - P.dep, parJour = (reste - P.aVenir) / P.joursRestants, part = P.attendu > 0 ? P.dep / P.attendu : 1;
  return `<section class="pat-reste"><h2>${reste >= 0 ? "Il te reste ce mois-ci" : "Budget du mois dépassé"}</h2>
    <div class="pat-reste-t"><b>${fRond(Math.abs(reste))}</b>${parJour > 0 ? `<span><b>${fRond(parJour)}</b> <span>par jour</span><br><span>${esc("jusqu'au " + fDate(P.fin))}</span></span>` : ""}</div>
    ${masque() ? "" : `<div class="pat-reste-j" aria-hidden="true"><span class="${part > 1 ? "trop" : ""}" style="width:${Math.min(100, part * 100).toFixed(1)}%"></span></div>`}
    <div class="pat-l"><span>${fRond(P.dep)} <span>dépensés</span></span><span>${fRond(P.attendu)} <span>${P.attendu > P.rev ? "attendus" : "reçus"}</span></span></div>
    <dl>${P.aVenir > 0 ? `<div class="pat-l"><dt>Charges encore à venir</dt><dd>${fRond(P.aVenir)}</dd></div>` : ""}<div class="pat-l"><dt>Dépenses prévues en fin de mois</dt><dd>${fRond(P.proj)}</dd></div></dl>
    <p class="petit">Loyer et abonnements comptés une seule fois.</p></section>`;
}
const valPos = p => enEuros(p.valeur, p.devise);
function ecranCode() {
  const neuf = PAT.etat === "absent";
  return `<div class="carte pat-code"><div class="sur">Patrimoine · chiffré</div><h2 style="margin:8px 0">${neuf ? "Choisis ton code patrimoine" : "Déverrouiller le patrimoine"}</h2>
    <p class="petit" style="color:var(--encre2)">${neuf ? "Tes comptes seront chiffrés (AES-256) sur cet appareil avant d'aller dans ton dépôt privé. Sans ce code, personne ne peut les lire, même avec ton jeton GitHub. <b>Si tu l'oublies, les données sont perdues</b> (il suffira de réimporter tes relevés)." : "Le fichier de ton dépôt privé est chiffré. Le code reste sur cet appareil le temps de la session."}${PAT.clair ? " Un fichier non chiffré a été trouvé : il sera chiffré avec ce code." : ""}${PAT.horsLigne ? " Hors ligne : dernière copie gardée sur cet appareil." : ""}</p>
    <form id="f-pat" style="display:grid;gap:10px;margin-top:12px"><label class="champ">Code${neuf ? " (8 caractères au moins)" : ""}<input type="password" id="pat-code" autocomplete="${neuf ? "new-password" : "current-password"}" required minlength="${neuf ? 8 : 1}"></label>${neuf ? '<label class="champ">Le même code, encore une fois<input type="password" id="pat-code2" autocomplete="new-password" required></label>' : ""}
      <p class="baisse petit" id="pat-err" role="alert"></p><button class="btn plein" type="submit">${neuf ? "Créer le patrimoine" : "Déverrouiller"}</button></form></div>`;
}
RENDU.patrimoine = async () => {
  const v = $("#v-patrimoine"), tete = `<header class="hero"><h1>Patrimoine</h1><p>Tes comptes, ton budget du mois et ton portefeuille, chiffrés avec un code à toi.</p></header>`;
  if (["inconnu", "erreur"].includes(PAT.etat) || PAT.etat === "chargement") { v.innerHTML = tete + `<p class="doux">Chargement…</p>`; await patCharger(PAT.etat === "erreur"); if (S.vue !== "patrimoine") return; }
  if (PAT.etat === "erreur") { v.innerHTML = tete + `<div class="vide"><b>Lecture impossible</b>${esc(PAT.erreur)}<br><br><button class="btn" data-act="patRecharger">Réessayer</button></div>`; return; }
  if (["absent", "ferme"].includes(PAT.etat)) {
    v.innerHTML = tete + ecranCode(); const f = $("#f-pat"); setTimeout(() => $("#pat-code")?.focus(), 50);
    f.onsubmit = async e => {
      e.preventDefault(); const c = $("#pat-code").value, err = $("#pat-err");
      if (PAT.etat === "absent") { if (c !== $("#pat-code2").value) return err.textContent = "Les deux codes sont différents."; patCreer(c); RENDU.patrimoine(); return; }
      err.textContent = "Vérification…"; const souci = await patOuvrir(c); if (souci) return err.textContent = souci;
      RENDU.patrimoine(); if (S.vue === "accueil") RENDU.accueil();
    };
    return;
  }
  const d = PAT.d, total = patTotal(), H = tab(d.historique), il30 = (() => { const j = new Date(); j.setDate(j.getDate() - 30); const iso = isoJour(j); return [...H].reverse().find(h => h.date <= iso); })();
  const ong = PAT.onglet, mois = PAT.mois ||= moisBudget(AUJ()), bm = budgetMois(mois), pos = d.positions, totPos = pos.reduce((a, p) => a + (valPos(p) ?? 0), 0);
  const sansT = sansTaux(), partie = { comptes: "synthese", analyse: "budget" }[ong] || ong;
  const ligneCompte = c => { const vieux = c.solde_date && joursDepuis(c.solde_date) > 35; return `<button class="pat-compte" data-act="patCompte" data-id="${esc(c.id)}"><span><b>${esc(c.nom)}</b><span class="doux petit">${esc((TYPES_COMPTE.find(t => t[0] === c.type) || [, ""])[1])}${c.solde_date ? " · au " + esc(fDate(c.solde_date)) : ""}${vieux ? ' · <span class="baisse">à mettre à jour</span>' : ""}</span></span><b class="mono">${c.solde == null ? '<span class="doux">solde ?</span>' : fArgent(c.solde, c.devise)}</b></button>`; };
  const onglets = [["synthese", "Vue d'ensemble"], ["budget", "Budget"], ["portefeuille", "Portefeuille"]];
  let corps = "";
  if (!d.comptes.length && ong !== "comptes") corps = `<div class="vide"><b>Aucun compte pour l'instant</b>Glisse un relevé de ta banque (CSV ou OFX) ou ton relevé Interactive Brokers dans la page, ou ajoute un compte à la main.<br><br><span class="rang" style="justify-content:center"><button class="btn plein" data-act="patImporter">Importer un fichier</button><button class="btn" data-act="patNouveau">Ajouter un compte</button><button class="btn" data-act="patAide">Où trouver mes relevés ?</button></span></div>`;
  else if (ong === "synthese") {
    // Tes comptes, du plus gros au plus petit : une seule barre pour les parts, une ligne par compte
    const L = d.comptes.map(c => ({ c, v: enEuros(c.solde, c.devise) })).sort((a, b) => (b.v ?? -Infinity) - (a.v ?? -Infinity)), plus = L.filter(x => x.v > 0), somme = plus.reduce((a, x) => a + x.v, 0), coul = c => COUL_TYPE[c.type] || COUL_TYPE.autre;
    const detail = c => { const P = pos.filter(p => p.compte === c.id && p.pnl != null), pv = P.reduce((a, p) => a + (enEuros(p.pnl, p.devise) ?? 0), 0);
      return [P.length ? `<span>${fRond(pv, true)}</span> <span>de plus-value</span>` : "", c.solde_date ? `<span>${esc("au " + fDate(c.solde_date))}</span>` : "", c.solde_date && joursDepuis(c.solde_date) > 35 ? '<span class="baisse">à mettre à jour</span>' : ""].filter(Boolean).join(" · "); };
    corps = `<div class="pat-deux">${carteReste()}
      <section><div class="acc-tete"><h2>Où est ton argent</h2><button class="acc-ouvrir" data-act="patOnglet" data-o="comptes">Gérer ›</button></div>
        <div class="pat-part" aria-hidden="true">${plus.map(x => `<i style="flex:${(x.v / somme * 100).toFixed(2)} 0 0;background:${coul(x.c)}"></i>`).join("")}</div>
        ${L.map(({ c, v }) => `<button class="pat-cpt" data-act="patCompte" data-id="${esc(c.id)}"><i style="background:${coul(c)}"></i><span><b>${esc(c.nom)}</b><span class="doux">${detail(c)}</span></span><span><b>${c.solde == null ? "solde ?" : fArgent(c.solde, c.devise)}</b><span class="doux">${v > 0 ? (v / somme * 100).toFixed(0) + " %" : ""}</span></span></button>`).join("")}
        <div class="acc-actions"><button class="btn" data-act="patImporter">Importer un relevé</button></div></section></div>`;
  }
  else if (ong === "comptes") corps = `<div class="rang" style="margin-bottom:14px"><button class="btn" data-act="patOnglet" data-o="synthese">‹ Retour</button><button class="btn plein" data-act="patImporter">Importer un relevé</button><button class="btn" data-act="patNouveau">Ajouter un compte</button><button class="btn" data-act="patAide">Où trouver mes relevés ?</button></div>
      <div class="pat-grille"><section class="carte"><div class="acc-tete"><h2>Tes comptes</h2></div>${d.comptes.length ? d.comptes.map(ligneCompte).join("") : '<p class="doux">Aucun compte.</p>'}<p class="doux petit" style="margin-top:10px">Touche un compte pour corriger son nom, son type ou son solde.</p></section>
      <section class="carte"><div class="acc-tete"><h2>Tes règles de catégories</h2></div>${tab(d.regles).length ? d.regles.map((r, i) => `<div class="pat-op"><span class="pat-lib">« ${esc(r.mot)} »</span><span class="puce"><i style="color:${esc(couleurCat(r.categorie))}"></i>${esc(r.categorie)}</span><button class="btn mini" data-act="patRegleSuppr" data-i="${i}" aria-label="Supprimer la règle">✕</button></div>`).join("") : '<p class="doux petit">Quand tu changes la catégorie d\'une opération dans Budget, tu peux l\'appliquer à toutes les opérations semblables : la règle apparaît ici.</p>'}</section>
      <section class="carte"><div class="acc-tete"><h2>Sécurité</h2></div><p class="petit" style="color:var(--encre2)">Fichier chiffré : <span class="mono">data/patrimoine.json</span> dans ton dépôt privé. Le code n'est enregistré nulle part.</p><div class="rang"><button class="btn" data-act="patVerrouiller">Verrouiller</button><button class="btn" data-act="patChangerCode">Changer le code</button><button class="btn" data-act="patExporter">Télécharger une copie (non chiffrée)</button></div></section></div>`;
  else if (ong === "budget") {
    const O = bm.O.filter(o => (!PAT.cat || o.categorie === PAT.cat) && (!PAT.q || norm(o.libelle).includes(norm(PAT.q)))).sort((a, b) => b.date.localeCompare(a.date)), opts = catsPat();
    const decal = n => { const x = new Date(mois + "-15T12:00:00"); x.setMonth(x.getMonth() + n); return isoJour(x).slice(0, 7); };
    corps = `<div class="rang pat-mois"><button class="btn mini" data-act="patMois" data-m="${decal(-1)}" aria-label="Mois précédent">‹</button><h2>${esc(libMois(mois))}</h2><button class="btn mini" data-act="patMois" data-m="${decal(1)}" aria-label="Mois suivant" ${mois >= moisBudget(AUJ()) ? "disabled" : ""}>›</button><button class="btn mini" data-act="patPerso" style="margin-left:auto">Personnaliser</button></div>${jourDebut() > 1 ? `<p class="doux petit" style="margin:-8px 0 12px">Du ${esc(fDate(bornesMois(mois)[0]))} au ${esc(fDate(bornesMois(mois)[1]))}</p>` : ""}
      <div class="pat-grille"><section class="carte"><div class="pat-deuxchiffres"><div><span class="sur">Dépenses</span><b class="mono">${fArgent(bm.dep)}</b></div><div><span class="sur">Revenus</span><b class="mono hausse">${fArgent(bm.rev)}</b></div><div><span class="sur">Reste</span><b class="mono ${bm.rev - bm.dep >= 0 ? "hausse" : "baisse"}">${fArgent(bm.rev - bm.dep, "EUR", true)}</b></div></div>
        ${bm.cats.length ? barres(bm.cats, bm.dep, "patCat") : '<p class="doux">Aucune dépense ce mois-ci.</p>'}${PAT.cat ? `<button class="btn mini" data-act="patCat" data-c="${esc(PAT.cat)}" style="margin-top:8px">Toutes les catégories</button>` : ""}<p class="doux petit" style="margin-top:8px">Comptes, catégories hors budget et début du mois : réglables dans Personnaliser. Par défaut, seuls les comptes courants comptent, et l'épargne et les placements ne sont ni dépense ni revenu.</p></section>
      <section class="carte pat-ops"><div class="acc-tete"><h2>${PAT.cat ? esc(PAT.cat) : "Opérations"} <span class="doux petit">· ${O.length}</span></h2></div><input class="saisie" type="search" id="pat-q" placeholder="Chercher un libellé" aria-label="Chercher un libellé" value="${esc(PAT.q)}" style="margin-bottom:8px">
        ${O.length ? O.slice(0, 300).map(o => `<div class="pat-op pat-op-l"><span class="mono doux">${esc(o.date.slice(8))}/${esc(o.date.slice(5, 7))}</span><span class="pat-lib"><span>${esc(o.libelle)}</span><select class="pat-sel" data-op="${esc(o.id)}" aria-label="Catégorie" style="--c:${esc(couleurCat(o.categorie))}">${opts.map(c => `<option ${c === o.categorie ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></span><b class="mono ${o.montant >= 0 ? "hausse" : ""}">${fArgent(o.montant, o.devise, true)}</b></div>`).join("") : '<p class="doux">Aucune opération.</p>'}</section></div>`;
  } else if (ong === "analyse") corps = vueAnalyse();
  else {
    const parC = new Map(), parD = new Map(); pos.forEach(p => { parC.set(p.classe || "Autre", (parC.get(p.classe || "Autre") || 0) + (valPos(p) ?? 0)); parD.set(p.devise, (parD.get(p.devise) || 0) + (valPos(p) ?? 0)); });
    const tri = [...pos].sort((a, b) => (valPos(b) ?? 0) - (valPos(a) ?? 0));
    corps = pos.length ? `<div class="pat-grille"><section class="carte"><div class="pat-deuxchiffres"><div><span class="sur">Valeur</span><b class="mono">${fArgent(totPos)}</b></div><div><span class="sur">Plus-value latente</span><b class="mono">${fArgent(pos.reduce((a, p) => a + (enEuros(p.pnl, p.devise) ?? 0), 0), "EUR", true)}</b></div></div><h3 style="margin:12px 0 6px">Par classe</h3>${barres([...parC].sort((a, b) => b[1] - a[1]), totPos, "", (c, i) => PALETTE_PAT[i % 8])}<h3 style="margin:12px 0 6px">Par devise</h3>${barres([...parD].sort((a, b) => b[1] - a[1]), totPos, "", (c, i) => PALETTE_PAT[(i + 2) % 8])}</section>
      <section class="carte pat-large"><div class="table-zone sans-cadre"><table class="pat-table"><thead><tr><th>Ligne</th><th class="p-ext">Quantité</th><th class="p-ext">Cours</th><th>Valeur</th><th>Poids</th><th class="p-ext">Latente</th><th>Jour</th></tr></thead><tbody>${tri.map(p => { const t = valeurM(p.symbole), j = t ? varP(t, "1J") : null; return `<tr${t ? ` data-act="mFiche" data-s="${esc(p.symbole)}" style="cursor:pointer"` : ""}><td><b class="mono">${esc(p.symbole)}</b><span class="doux petit" style="display:block">${esc(p.nom || p.classe)}</span></td><td class="mono p-ext">${p.quantite == null ? "" : esc(String(p.quantite).replace(".", DEC()))}</td><td class="mono p-ext">${p.prix == null ? "" : fArgent(p.prix, p.devise)}</td><td class="mono">${fArgent(p.valeur, p.devise)}</td><td class="mono">${totPos ? ((valPos(p) ?? 0) / totPos * 100).toFixed(1).replace(".", DEC()) + " %" : ""}</td><td class="mono p-ext ${p.pnl > 0 ? "hausse" : p.pnl < 0 ? "baisse" : ""}">${p.pnl == null ? "" : fArgent(p.pnl, p.devise, true)}</td><td class="mono ${j == null ? "" : j >= 0 ? "hausse" : "baisse"}">${j == null ? '<span class="doux">—</span>' : txtVar(t, j)}</td></tr>`; }).join("")}</tbody></table></div><p class="doux petit" style="margin-top:8px">Positions au ${esc(fDate(pos[0].date))}, d'après ton dernier relevé. « Jour » : variation du marché aujourd'hui, quand la valeur est suivie dans l'onglet Marché.</p></section></div>`
      : `<div class="vide"><b>Pas encore de portefeuille</b>Importe ton relevé d'activité Interactive Brokers (CSV) pour voir tes positions.<br><br><button class="btn plein" data-act="patImporter">Importer</button> <button class="btn" data-act="patAide">Comment l'exporter ?</button></div>`;
  }
  if (partie === "budget" && d.comptes.length) corps = `<div class="seg pat-sous" role="group" aria-label="Partie du budget">${[["budget", "Mois par mois"], ["analyse", "Analyse"]].map(([k, l]) => `<button data-act="patOnglet" data-o="${k}" aria-pressed="${ong === k}">${l}</button>`).join("")}</div>${corps}`;
  const picto = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`, oeil = '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>' + (masque() ? '<path d="M4 20 20 4"/>' : ""), libOeil = masque() ? "Afficher les montants" : "Masquer les montants";
  v.innerHTML = `<header class="hero pat-hero"><div class="hero-haut"><h1>Patrimoine net</h1><span class="pat-outils"><button data-act="patMasquer" aria-pressed="${masque()}" aria-label="${libOeil}" title="${libOeil}">${picto(oeil)}</button>${PAT.etat === "ouvert" ? `<button data-act="patVerrouiller" aria-label="Verrouiller" title="Verrouiller">${picto('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>')}</button>` : ""}</span></div>
      <div class="pat-total">${fRond(total)}</div>
      <p>${il30 ? `<span>${fRond(total - il30.total, true)}</span> depuis le ${esc(fDate(il30.date))}` : "L'évolution apparaîtra au fil des mises à jour."}</p>${sansT.length ? `<p>Taux de change manquant pour ${esc(sansT.map(c => c.devise).join(", "))}</p>` : ""}
      ${ong === "synthese" && !masque() ? courbePat(H, v.clientWidth - (petitEcran() ? 44 : 170)) : ""}
      <p class="petit" id="pat-etat">${patEtatTxt()}</p></header>
    <div class="pat-onglets" role="tablist" aria-label="Partie du patrimoine">${onglets.map(([k, l]) => `<button role="tab" aria-selected="${partie === k}" data-act="patOnglet" data-o="${k}">${l}</button>`).join("")}</div>${corps}`;
  couleurBarre();
  const q = $("#pat-q"); if (q) q.oninput = () => { PAT.q = q.value; const p = q.selectionStart; RENDU.patrimoine().then(() => { const i = $("#pat-q"); i?.focus(); i?.setSelectionRange(p, p); }); };
};
$("#v-patrimoine")?.addEventListener("change", e => {
  const s = e.target; if (!s.matches(".pat-sel")) return;
  const o = PAT.d.operations.find(x => x.id === s.dataset.op); if (!o) return; o.categorie = s.value;
  const mot = motsLib(o.libelle).trim().split(" ").filter(m => m.length > 2 && !/^(cb|vir|prlv|sepa|carte|paiement|achat|recu|de|du|le|la)$/.test(m) && !/^\d+$/.test(m)).slice(0, 2).join(" ");
  if (mot && confirm(`Ranger aussi dans « ${s.value} » toutes les opérations dont le libellé contient « ${mot} » ?`)) { PAT.d.regles = tab(PAT.d.regles).filter(r => r.mot !== mot); PAT.d.regles.unshift({ mot, categorie: s.value }); PAT.d.operations.forEach(x => { if (motsLib(x.libelle).includes(motsLib(mot))) x.categorie = s.value; }); }
  patSauver(); RENDU.patrimoine();
});
Object.assign(ACT, {
  patOnglet: d => { PAT.onglet = d.o; RENDU.patrimoine(); },
  patMois: d => { PAT.mois = d.m; PAT.cat = ""; RENDU.patrimoine(); },
  patCat: d => { PAT.cat = PAT.cat === d.c ? "" : d.c; RENDU.patrimoine(); },
  patPeriode: d => { PAT.periode = +d.n; RENDU.patrimoine(); },
  patVoirMois: d => { PAT.mois = d.m; PAT.cat = ""; PAT.onglet = "budget"; RENDU.patrimoine(); },
  patPerso: () => dialoguePerso(),
  patMasquer: () => { R.patMasque = !masque(); sauverReglages(); RENDU.patrimoine(); },
  patImporter: () => choisirFichiers(F => patDepot(F), ".csv,.ofx,.qfx,.txt"),
  patAide: aideImport,
  patNouveau: () => dialogueCompte(),
  patCompte: d => dialogueCompte(PAT.d.comptes.find(c => c.id === d.id)),
  patRegleSuppr: d => { PAT.d.regles.splice(+d.i, 1); patSauver(); RENDU.patrimoine(); },
  patRecharger: () => { PAT.etat = "inconnu"; RENDU.patrimoine(); },
  patVerrouiller: async () => { if (PAT.etat !== "ouvert") return; if (!await patFermer()) return toast("Pas encore enregistré : réessaie dans un instant"); RENDU.patrimoine(); },
  patChangerCode: async () => { const a = prompt("Nouveau code (8 caractères au moins) :"); if (!a) return; if (a.length < 8) return alert("8 caractères au moins."); if (prompt("Le même code, encore une fois :") !== a) return alert("Les deux codes sont différents."); await patNouveauCode(a); toast("Code changé : le fichier est rechiffré"); },
  patExporter: () => { if (confirm("La copie téléchargée n'est pas chiffrée : garde-la en lieu sûr. Continuer ?")) telecharger(`patrimoine-${AUJ()}.json`, JSON.stringify(PAT.d, null, 1)); }
});
/* Carte de l'accueil */
function cartePatrimoine() {
  if (!vuesVisibles().includes("patrimoine")) return "";
  const ouvert = ["ouvert", "demo"].includes(PAT.etat), bm = ouvert ? budgetMois(moisBudget(AUJ())) : null;
  return carteA("patrimoine", "Patrimoine", ouvert ? `<div class="acc-chiffre"><b class="mono">${fArgent(patTotal())}</b><span>${PAT.etat === "demo" ? "exemple" : "net"}</span></div><div class="pat-deuxchiffres"><div><span class="sur">Dépensé ce mois</span><b class="mono">${fArgent(bm.dep)}</b></div><div><span class="sur">Revenus</span><b class="mono hausse">${fArgent(bm.rev)}</b></div></div>`
    : `<p class="doux">Comptes, budget et portefeuille, chiffrés avec ton code.</p><div class="acc-actions"><button class="btn" data-act="aller" data-v="patrimoine">Ouvrir</button></div>`, { vue: "patrimoine" });
}

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {}); // application installable et ouverture hors ligne
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", appliquerTheme);
appliquerTheme();
charger();
