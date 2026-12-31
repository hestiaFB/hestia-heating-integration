# Changements

## 1.6.5b1 — Moins de réglages, et à quoi ils servent

### 🚀 Nouveautés
- Chaque réglage dit à quoi il sert, et ne se montre que s'il sert chez vous (#102)
- Réglages montre ce que Chauffage lit dans « Ma maison », et à quoi ça sert (#102)
- Surface chauffée lue dans « Ma maison », plus demandée dans Réglages (#102)
- « Ce qui chauffe chez vous » : trouvé seul, rien à cocher (#102)
- « Ma maison » dit à quoi sert chaque réponse (#101)

### 🐛 Corrections
- Encadré violet gardé pour les « Bon à savoir » : une erreur est en rouge, une chose à faire en orange (#102)
- Interrupteur de Hestia Énergie retiré des Extensions : il ne coupait rien (#102)

## 1.6.4 — La carte de la maison prend toute la largeur

### 🐛 Corrections
- Carte complète limitée à la moitié d'une section large (#95)
- Liseré blanc dans les coins du haut de la carte (#95)
- « Ne répond plus » dit maintenant de quoi il parle (#95)

## 1.6.3 — Le bouton du poêle dit que l’ordre est parti

### Corrections
- **Rien ne disait que « Allumer » ou « Éteindre » était parti**, alors que le poêle met 20 à 30 secondes à répondre en Bluetooth : on appuyait une seconde fois, et un second ordre partait. Désormais :
  - le bouton affiche « Envoi… », puis « Allumage envoyé… » ou « Arrêt envoyé… », grisé, jusqu’à ce que le poêle change d’état ;
  - une ligne dit l’heure de l’ordre et que le poêle répond en 20 à 30 secondes ;
  - le même appui renouvelé dans les 90 secondes, depuis cette carte, une autre ou un autre téléphone, n’envoie rien de plus tant que le poêle n’a pas changé d’état ;
  - sans changement au bout de 2 min 30, le bouton revient, avec le message habituel.

## 1.6.2 — Un seul ordre d’arrêt pour un poêle en Bluetooth

### Corrections
- **Deux ordres d’arrêt pour un seul arrêt.** Relié en Bluetooth, le poêle met 20 à 24 secondes à montrer qu’il a pris l’ordre. Hestia renvoyait l’arrêt au bout de 15 secondes : à chaque arrêt, un second ordre partait pour rien, et comptait dans les écritures du jour. Hestia attend maintenant 45 secondes avant de renvoyer l’ordre.

## 1.6.1 — La ventilation suit la flamme même quand le poêle décroche

### Corrections
- **La ventilation baissait en retard après une baisse de flamme.** Quand la liaison avec le poêle décroche une minute (cela arrive plusieurs fois par jour avec certaines connexions Bluetooth), Home Assistant redonne à la flamme une nouvelle heure de changement. Hestia recomptait alors ses 15 minutes d’attente depuis le retour du poêle : le 28 décembre, la flamme passée à 2 à 18 h 14 n’a eu sa ventilation à 3 qu’à 18 h 37. Hestia compte maintenant depuis le vrai changement de la flamme.
- **Une ventilation remise au plus bas après une coupure.** Pendant que le poêle ne répondait pas, Hestia oubliait que ses fumées étaient déjà chaudes : à son retour, la ventilation pouvait redescendre au plus bas puis remonter dix minutes plus tard, deux ordres pour rien. Hestia garde maintenant ce qu’il sait du poêle pendant une coupure.

## 1.6.0 — La carte de la maison, disposée comme Énergie

### Nouveautés
- **Le cercle de la journée**, à gauche : une barre par heure. Vers l’extérieur, le poêle ; vers le centre, les radiateurs ; en gris, les heures à venir comme elles étaient hier. La température de la maison est au centre. Une heure survolée ou touchée donne ses chiffres.
- **Ce qu’il y a à faire, en grand, juste à côté** : une seule chose à la fois, la plus urgente d’abord. Une alarme du poêle, une question de Hestia (on répond sur la carte), le brasier à nettoyer (avec « J’ai nettoyé »), un souci, puis un conseil avec ce qu’il fait gagner par mois. Sinon « Rien à faire ».

### Améliorations
- **Aujourd’hui** en tuiles : les kilos du poêle, les kWh des radiateurs avec la part en heures creuses (avec Hestia Énergie), le gaz s’il y en a, et la note de la semaine.
- Trois panneaux dessous : les pièces, le coût du jour face à hier à la même heure avec le temps de chauffe de chaque pièce, et les 7 derniers jours. Les 30 derniers jours, le Bilan et « Votre maison » restent repliés.
- La carte s’adapte à sa largeur : trois colonnes sur un grand écran, le cercle à gauche sur une tablette, tout en une colonne sur un téléphone.
- Le gaz est en violet dans les graphiques de la carte : son gris se confondait avec le reste.

## 1.5.0 — Une horloge plus lisible

### Améliorations
- **Cartes du poêle et des pièces : une nouvelle horloge, « le grand anneau ».** Elle est posée sur la carte, sans le rond presque noir, et la température est en grand au centre. Un seul anneau large montre le planning du jour : les heures passées s’effacent, celles qui restent ressortent, et un point dit où on en est. À l’intérieur, un trait orange montre quand ça a chauffé aujourd’hui, plus soutenu quand ça chauffe plus fort.
- Une heure survolée ou touchée donne toujours ses chiffres au centre. Une heure à venir dit ce qui est prévu, et ce qu’il en était hier à la même heure.
- La courbe de température et la consigne en pointillé ne sont plus dessinées sur l’horloge. La légende est plus courte.

## 1.4.0 — Première version stable

La première version stable de Hestia Chauffage : le chauffage et la clim de la maison sur vos thermostats (Versatile Thermostat d’abord), le poêle à granulés, le planning, ce que ça coûte, et des cartes aux couleurs de la charte commune (palette « Crépuscule », couleurs normales ou tamisées). Le détail des bêtas est plus bas.

## 1.4.0b4 — Les boutons des liens d’une extension

### Corrections
- Page d’une extension : les boutons « Ouvrir dans Home Assistant », « Le projet sur GitHub » et « Signaler un problème » avaient des coins rognés. Ils sont bien ronds.

## 1.4.0b3 — Une vraie page pour chaque extension

### Nouveautés
- **Extensions › une extension** : la page de détail parle de l’extension elle-même. Ce qu’elle est et comment elle marche, sa version installée chez vous, pourquoi Chauffage s’en sert, ce qu’il y lit et à quoi ça sert, ce qu’il ne fait jamais avec elle (et une astuce quand il y en a), puis les liens : ouvrir dans Home Assistant, le projet sur GitHub, signaler un problème. Pas installée : « Installer avec HACS ».
- Pour Versatile Thermostat, SmartPI, Intelligent Heating Pilot, le poêle Micronova, Suivi Stock Pellet, Scheduler, Hestia Weather et Hestia Énergie.

## 1.4.0b2 — SmartPI d’un coup d’œil, et l’onglet « Appris » en entier

### Nouveautés
- **SmartPI d’un coup d’œil**, dans la ligne sous le nom de la pièce, sans prendre de place : « Radiateur électrique · ✓ SmartPI » en vert quand son modèle est sûr, sinon « SmartPI 40 % » en gris. Un appui ouvre l’onglet « Appris ».

### Corrections
- Extensions : SmartPI et Intelligent Heating Pilot ont leur section, « Apprentissage des pièces », sous les thermostats (ils étaient rangés parmi les thermostats).
- Carte d’une pièce, onglet « Appris » : les libellés des tuiles étaient coupés (« monte en préchauffe · I… »). Ils s’affichent en entier, sur deux lignes au besoin.
- La phrase « Hestia lit ces chiffres, il ne change rien chez SmartPI ni chez IHP » est retirée de la carte.

## 1.4.0b1 — Ce que vos radiateurs ont appris (Versatile Thermostat, SmartPI, IHP)

Pour les radiateurs électriques. SmartPI et Intelligent Heating Pilot sont facultatifs : sans eux, rien ne change. Hestia les lit seulement, elle ne leur envoie rien.

### En bref
- La carte d’une pièce dit ce que Versatile Thermostat fait vraiment : un boost pour une heure, une consigne changée à la main, une fenêtre ouverte, un radiateur qui ne répond plus.
- Un onglet « Appris » : la vitesse de chauffe, la tenue de la chaleur et le temps de réaction appris par SmartPI, la préchauffe d’IHP.
- Le planning n’efface plus une consigne changée à la main.

### Nouveautés
- **Versatile Thermostat, mieux lu.** Sous l’horloge de la carte, une ligne « pourquoi » : « Boost jusqu’à 14 h 18, puis éco. Le planning attend la fin. », « Fenêtre ouverte : Versatile Thermostat met la pièce en éco », « Radiateur chambre ne répond plus ». La pastille de chauffe dit « boost · jusqu’à 14 h 18 » ou « radiateur muet ». La première ligne de la carte dit « Radiateur électrique · régulé par SmartPI ».
- **Bouton « Boost 1 h, puis le planning »** sur la carte d’une pièce (pas sur la carte compacte) : un boost d’une heure de Versatile Thermostat, qui revient seul au préréglage du planning. Pendant ce boost : « Arrêter le boost et reprendre le planning ». C’est vous qui appuyez, comme les autres boutons de mode.
- **SmartPI** ([vtherm_smartpi](https://github.com/kipk/vtherm_smartpi)) : onglet « Appris » de la carte et bloc « Ce que la pièce a appris » de sa page : « + 4,8° par heure à fond », « garde sa chaleur 15 h », « réagit en 20 min », son étape et ce qu’il attend. Lien « Voir dans SmartPI ».
- **Intelligent Heating Pilot** ([IHP](https://github.com/RastaChaum/Intelligent-Heating-Pilot)) : un point sur l’horloge à l’heure où la préchauffe commence, « Préchauffe à 6 h 40 pour 7 h », sa pente apprise et sa confiance. Si IHP vise une autre heure que le planning Hestia, la carte le dit.
- **Nouvelle entité par pièce, « chauffée par le poêle »** : oui quand le poêle brûle et chauffe cette pièce. À choisir comme « entité de perturbation » dans SmartPI, pour qu’il n’apprenne pas la chaleur du poêle comme celle du radiateur.
- **Surveillance** : un radiateur que Versatile Thermostat ne joint plus depuis 10 minutes est dit (et « réglé » quand il répond de nouveau).
- SmartPI et IHP apparaissent dans Extensions, où chacun se coupe.

### Améliorations
- **Une consigne changée à la main n’est plus effacée par le planning.** Le changement attend la fin de la dérogation de Versatile Thermostat, le journal le dit (« consigne changée à la main : envoyé à la fin de la dérogation »), puis il part.
- **Bilan : « Chauffe pour rien » compté en minutes**, sans l’heure qui suit une baisse de consigne (la pièce redescend seule, ce n’est pas du gaspillage). Le conseil et la note en sont plus justes.
- **Bilan : la montée en température** d’une pièce que Hestia n’a pas encore apprise vient d’IHP quand il l’a apprise (« appris par Intelligent Heating Pilot »).

## 1.2.0b33 — Prête pour la première stable

Une bêta de finition avant la 1.3.0 : rien ne change dans la conduite du poêle ni dans les plannings.

### Nouveautés
- **Télécharger les diagnostics** (Paramètres → Appareils et services → Hestia Heating → ⋮) : un fichier à joindre à une issue, qui dit ce que Hestia a trouvé (thermostats, poêle et son profil), ce que son pilote a fait (ses 30 dernières lignes de journal) et la surveillance. Sans vos prix, votre lieu, votre téléphone, votre surface ni vos plannings.
- **Une icône pour chaque entité**, qui suit son état (le poêle éteint, en chauffe, en alarme ; la pièce en chauffe ; le brasier à nettoyer).

### Améliorations
- L’écran d’ajout de l’intégration ne dit plus « Elle ne commande rien » : elle ne commande rien que vous ne lui ayez confié (plannings « En pause », pilote sur « Conseil » au départ).
- README et cahier des charges à jour : le Bilan, Ma maison, le gaz, la sécurité du poêle sur la carte, les entités du brasier et des granulés, et la façon de joindre les diagnostics à une issue.
- Les tests tournent aussi chaque lundi, pour voir tout de suite si une nouvelle version de Home Assistant casse quelque chose.

## 1.2.0b32 — Plus de « fumées revenues » le lendemain

### Corrections
- **Le message « Les fumées du poêle sont revenues à leur niveau » arrivait bien après le problème.** Après un poêle arrêté le réservoir vide, ce message ne partait qu’une fois le poêle rallumé et ses fumées remontées, parfois le lendemain. Désormais, le souci « Réservoir vide ? » s’efface dès que le poêle se rallume, et sa notification aussi, sans nouveau message.

## 1.2.0b31 — La sécurité de Hestia sur la carte du poêle, et levée depuis elle

### Corrections
- Avec « Par Hestia », quand le poêle se met en alarme (réservoir vide, A02…) ou que sa pièce est trop chaude, Hestia éteint le thermostat du poêle. Cette sécurité ne se voyait nulle part : la carte proposait « Allumer », le poêle partait, puis Hestia l’arrêtait une seconde après. Désormais :
  - la carte du poêle dit la sécurité sous ses boutons (« Sécurité de Hestia » et sa raison), et sa phrase aussi (« Éteint : Hestia a éteint son thermostat, le poêle était en alarme ») ;
  - « Allumer » devient « Lever la sécurité et allumer » : il rallume le thermostat du poêle en boost, puis Hestia allume le poêle avec ses vérifications habituelles ;
  - tant que le poêle est encore en alarme, le bouton est grisé : « Acquitter l’alarme sur le poêle » ;
  - la notification « Poêle coupé » dit comment relancer.

## 1.2.0b30 — Prêt pour les appareils enfants de Home Assistant 2026.12

### Corrections
- **Un avertissement dans le journal de Home Assistant 2026.12** (« accesses ChildDeviceEntry.manufacturer »), qui deviendrait une erreur en 2027.9. Depuis la 2026.12, un appareil peut être l’enfant d’un autre, et n’a alors ni marque ni modèle à lui. Hestia lit maintenant la marque et le modèle du poêle sur son appareil parent quand il en a un, comme Hestia Énergie (son issue 60).

## 1.2.0b29 — Les heures du planning se tapent, pour l’app Home Assistant sur Mac

### Corrections
- **L’app Home Assistant pour Mac se fermait en touchant une heure du planning.** Les cases « De » et « à » d’une plage ouvraient la roue des heures de l’iPhone, que cette app ne sait pas afficher (même souci que l’issue 52 de Hestia Énergie). Ce sont maintenant de simples cases où l’on tape l’heure : « 22:00 », « 22h30 », « 2230 » ou « 7 » sont compris ; une heure illisible remet la case comme avant.

### Améliorations
- **Une pompe à chaleur géothermique dans « Ma maison ».** Nouvelle copie du socle commun (1.28) : la fiche propose la pompe à chaleur géothermique, et Chauffage la nomme parmi ce qu’il ne mesure pas, comme une pompe à chaleur air-eau.

## 1.2.0b28 — Le gaz d’aujourd’hui, lu en direct par Hestia Énergie

### Améliorations
- **Le gaz d’aujourd’hui sans attendre la fin du jour.** Quand Hestia Énergie lit un compteur de gaz en direct (depuis sa 1.2.0b1), la carte de la maison montre le gaz d’aujourd’hui au lieu d’un tiret, avec son coût. La marque « hier à la même heure » compte aussi le gaz.
- **Ce que la chaudière brûle en ce moment**, en kW, et sa part entre les pièces qui chauffent à cet instant, selon la puissance de leurs radiateurs. Si aucune pièce ne chauffe, ce gaz n’est donné à aucune : c’est l’eau chaude, ou la chaudière seule.
- Ces idées viennent de la PR 72 de Yann. Choix de Frank : le compteur de gaz et son coût sont à Hestia Énergie, qui les lit et les donne ; Hestia Chauffage n’a aucun réglage de compteur et ne fait que dire ce qui chauffe.

### À savoir
- Le gaz d’aujourd’hui est tout le gaz de la maison, l’eau chaude comprise, tant que le jour n’est pas fini. Le jour fini, Hestia reprend la part du chauffage, comme avant.
- Sans Hestia Énergie 1.2.0b1 ou plus récente, ou sans compteur de gaz lu en direct, rien ne change. Rien n’est gardé en plus.

## 1.2.0b27 — Une maison chauffée au gaz, avec des radiateurs à eau

### Améliorations
- **Le gaz du chauffage compte dans la carte de la maison.** Depuis la 1.1.0b7, Hestia sait dire quelle part du gaz compté par Hestia Énergie sert à chauffer. Cette part ne servait qu’à une ligne de la carte et au coût donné à Hestia Énergie. Elle entre maintenant dans chaque jour passé : le coût, les barres des 7 et des 30 derniers jours (une couleur pour le gaz), « à froid égal », le besoin de chaleur, l’efficacité et les pertes de la maison. Avant, une maison chauffée par une chaudière gaz gardait ces chiffres vides.
- **Le gaz est réparti entre les pièces que la chaudière chauffe.** Ce sont les pièces dont le thermostat est réglé sur « vanne » ou « plancher » dans Réglages › Thermostats. Chaque pièce reçoit sa part selon son temps de chauffe et la puissance de ses radiateurs, celle déclarée dans Versatile Thermostat. Si une pièce n’a pas de puissance déclarée, seul le temps de chauffe compte. Ces pièces ne reçoivent plus de part d’électricité.
- **Le gaz d’un jour n’est connu qu’une fois le jour fini.** La carte l’écrit pour aujourd’hui, au lieu de montrer 0 €. Un jour dont le gaz n’est pas encore compté porte un tiret et reste hors de la moyenne : il n’est jamais compté sans son gaz.
- **« Votre maison » ne dit plus que la chaudière gaz n’est pas mesurée** quand Hestia retrouve le chauffage dans le gaz.

### Corrections
- **Les pavés de chauffe d’une pièce restaient vides avec une tête thermostatique.** Un Versatile Thermostat qui pilote une vanne de radiateur ne donne pas sa demande en pour cent. Hestia lit alors ce que le thermostat dit faire (il chauffe ou non) : l’horloge de la pièce montre enfin quand elle a chauffé.

### À savoir
- La chaleur donnée par le gaz est comptée à 90 % du gaz brûlé (une chaudière à condensation fait un peu mieux, une ancienne moins bien). L’efficacité compte le gaz brûlé, fois 1, comme le DPE.
- La part de chaque pièce est une estimation : Hestia ne mesure pas l’eau qui passe dans chaque radiateur.
- Rien n’est gardé en plus dans le journal : le gaz de chaque jour est relu depuis Hestia Énergie. L’interface `cout_chauffage` ne change pas.

## 1.2.0b26 — Une cuisine ouverte sur le salon du poêle

### Améliorations
- **Le poêle tient compte des pièces ouvertes sur la sienne.** Quand la fiche « Ma maison » dit qu’une pièce est ouverte sur celle du poêle (une cuisine ouverte sur le salon), « Ce que le poêle chauffe » la compte comme la pièce du poêle, avant même de l’avoir apprise : le poêle la chauffe beaucoup, au même niveau. Ce que Hestia apprend ensuite de cette pièce passe devant.
- **Plus de surface en double.** La surface chauffée de la fiche « Ma maison » passe maintenant avant celle de Réglages. Quand la fiche la dit, Réglages la montre sans la redemander, avec un lien vers Ma maison. Le champ de Réglages ne reste que si la fiche ne la dit pas ; une valeur déjà réglée n’est pas effacée.

## 1.2.0b25 — Une cuisine ouverte sur le salon

### Améliorations
- **Relier deux pièces ouvertes dans « Ma maison ».** À l’étape des pièces, le bouton « Relier deux pièces ouvertes » dit qu’une cuisine est ouverte sur le salon, par exemple. Les deux pièces comptent alors comme un seul espace : une seule surface et une seule hauteur à donner, chauffé comme la pièce principale. « Séparer » défait le lien. Nouvelle copie du socle commun (1.27), partagée avec Confort, Énergie et Weather.
- La pastille « Lu par » de la question sur l’occupation de la maison est retirée : aucune brique ne la lit encore.

## 1.2.0b24 — Le poêle finit son allumage

### Améliorations
- **Pas d’allumage pour un Boost trop court.** Quand le Boost du planning finit dans moins de 45 minutes, Hestia n’allume pas le poêle : il passerait ce temps à s’allumer. Il le dit dans le journal du pilote. Réglable dans Poêle › Avancé (0 : toujours allumer).
- **Le hors gel attend la fin de l’allumage.** Si le thermostat du poêle passe en hors gel pendant l’allumage, Hestia laisse la flamme prendre, puis arrête le poêle, au plus tard 30 minutes après le début de l’allumage. Arrêter en pleine montée use la bougie et encrasse le brasier. Un thermostat éteint, une alarme ou une pièce trop chaude arrêtent toujours tout de suite.
- Ces deux idées viennent d’un module de régulation des poêles à granulés pour Versatile Thermostat, qui ne coupe jamais un poêle avant 30 minutes de marche.

### Corrections
- **Une heure abîmée dans la mémoire du pilote ne le bloque plus.** Une heure gardée sans son fuseau horaire faisait échouer chaque décision du pilote, qui gardait alors la dernière. Elle est maintenant ignorée. Hestia écrit toujours le fuseau : seule une mémoire abîmée pouvait en manquer.

## 1.2.0b23 — Intelligent Heating Pilot avec les plannings Hestia

### Nouveautés
- **Un capteur « Prochain confort » pour chaque thermostat d’un planning Hestia.** Il donne l’heure du prochain passage en confort (ou en boost). Il sert de « source de réveil » à Intelligent Heating Pilot, qui allume alors plus tôt pour que la pièce soit chaude à l’heure, sans planning Scheduler.
- Dans Intelligent Heating Pilot : laissez « Entités Scheduler » vide, choisissez `sensor.hestia_heating_prochain_confort_<thermostat>` comme source de réveil, et le préréglage cible « comfort ».
- Le capteur reste vide quand Hestia n’enverrait pas lui-même ce changement (planning en pause, « Hestia change son mode » coupé, thermostat recopié ou tenu par Scheduler) ; son attribut `pourquoi` dit la raison.
- Rien ne change dans les plannings ni dans ce que Hestia envoie. Un confort mis en avance par Intelligent Heating Pilot n’est pas défait : Hestia n’envoie qu’au moment de chaque changement.

## 1.2.0b22 — Chauffage lit « Ma maison »

Copie du socle 1.26 (fiche « Ma maison » : DPE, ventilation, occupation, ancienneté des travaux).

### Nouveautés
- **Chauffage lit la fiche « Ma maison » du hub, sans jamais y écrire.** Ce que vous réglez dans Chauffage passe toujours en premier ; la fiche remplit seulement ce qui manque.
- **La surface chauffée** : celle de Réglages › La maison, sinon celle de la fiche. Le Bilan note alors l’isolation et le coût au m² sans rien saisir dans Chauffage.
- **« Votre maison » compare la vôtre à une maison du même genre** : la chaleur perdue face à un repère de son époque, son type, son vitrage et ses travaux, et le temps pour perdre 1 °C face à un repère pour ses murs. Ce sont des ordres de grandeur, et la carte le dit.
- **Un conseil « Isoler les combles »** quand la maison perd nettement plus que son repère et que les combles ne sont pas dans ses travaux (pas pour un appartement).
- **Avec le socle 1.26 (nouvelles questions de la fiche)** : le DPE que vous connaissez est comparé à la lettre d’efficacité du Bilan (chauffage seul) ; la ventilation et l’ancienneté des travaux affinent le repère d’isolation ; « plancher chauffant » et « clim réversible » sont reconnus, « pompe à chaleur » veut dire PAC air-eau.
- **Ce que Chauffage ne voit pas** : une chaudière gaz, fioul ou bois ou une pompe à chaleur non mesurée est nommée dans « Votre maison » et dans Réglages ; un poêle à granulés dit dans la fiche mais pas trouvé est signalé dans Réglages.

## 1.2.0b21 — L’horloge d’une pompe à chaleur montre sa chauffe

### Corrections
- **L’horloge d’une pièce chauffée par une pompe à chaleur ne montrait jamais de chauffe** (issue 38). Ses pavés suivent la demande du thermostat, et le thermostat de certaines pompes à chaleur n’en donne pas. Quand un capteur de consommation est choisi sur la page de la pièce, l’horloge le relit : chaque moment à 50 W ou plus compte comme de la chauffe.
- **La carte maison disait « Rien ne chauffe » alors qu’une pièce chauffait** (issue 38). La phrase du haut ne comptait que les radiateurs et les pompes à chaleur : un thermostat réglé « plancher » dans Réglages (un plancher chauffant, une pompe à chaleur air-eau) chauffait sur la ligne de sa pièce, mais pas dans la phrase de la maison. Elle compte maintenant tout ce qui chauffe, sauf le poêle, qu’elle nomme à part.
- **Une pompe à chaleur était appelée « radiateur »** dans cette phrase. Elle dit maintenant « Une pompe à chaleur chauffe », « Un plancher chauffant chauffe », ou « Deux appareils chauffent » quand ce sont des appareils différents.

## 1.2.0b20 — Une carte maison plus belle

### Améliorations
- **Le bandeau de la carte maison est refait.** La température moyenne de la maison s’affiche en très gros, avec sa pente, et la note de la semaine dans un anneau à côté. Dessous : ce qui chauffe, puis des pastilles pour la nuit et les prochains changements.
- **« Combien ça coûte » devient un graphique.** Un anneau montre le coût du jour, poêle et électrique, avec l’écart à froid égal avec hier. Les barres des 7 derniers jours suivent ; celle d’aujourd’hui porte un trait pour ce qu’avait coûté hier à la même heure.
- Les jours gardés retiennent maintenant leurs kWh et leurs granulés heure par heure, pour ce trait. Pour les jours d’avant, Hestia répartit selon les minutes de chauffe.

## 1.2.0b19 — Plus de « réservoir vide » juste après l’allumage

### Corrections
- **« Réservoir de granulés peut-être vide » juste après un allumage, alors que le poêle brûlait bien.** Hestia attendait 20 minutes de flamme stable avant de juger les fumées. Mais 20 minutes après « On », les fumées montent encore : 159 °C en flamme 5 le 1er décembre, pour 175 °C une fois installées, 30 à 45 minutes après. Un réservoir vide fait baisser les fumées, jamais monter : Hestia ne juge plus tant qu’elles montent encore (5 °C ou plus en 10 minutes, avec les réglages par défaut). Un vrai réservoir vide se voit toujours.

## 1.2.0b18 — Une pompe à chaleur vue par sa consommation

### Corrections
- **Une pompe à chaleur ne chauffait jamais sur la carte** (issue 38). Hestia savait qu’un thermostat chauffe par ce qu’il dit lui-même (« chauffe », ou sa demande en %). Le thermostat de certaines pompes à chaleur ne dit ni l’un ni l’autre : la pièce restait « au repos », et le temps de chauffe et le Bilan étaient faux.

### Nouveautés
- **Sur la page de chaque pièce, deux choix facultatifs pour un thermostat**, avec le sélecteur de Home Assistant :
  - **Sa consommation électrique** : le capteur de puissance (W ou kW) de l’appareil. Au-dessus de 50 W, le thermostat compte comme « chauffe », et sa puissance s’affiche. Le journal de la maison relit aussi l’historique de ce capteur pour les jours passés.
  - **Son compteur d’énergie** : le compteur (kWh) de l’appareil, quand Hestia ne le trouve pas seul.
- Hestia ne fait que lire ces capteurs. Un thermostat éteint reste éteint, quoi que la pompe consomme.

## 1.2.0b17 — La pompe à chaleur mesurée par une prise compte

### Corrections
- **Une pompe à chaleur mesurée par une prise n'était pas comptée** (issue 40 de Hestia Énergie). Hestia ne comptait l'électricité du chauffage que par les compteurs des thermostats, sinon il l'estimait d'après le froid, après 60 jours. Maintenant, quand Hestia Énergie mesure du chauffage par une prise (un appareil rangé dans « Chauffage » sur sa page Appareils), Hestia le compte tel quel, jour par jour, dans le coût du chauffage et sur la carte maison (« Électricité du chauffage… (mesuré) »). Les compteurs des thermostats restent prioritaires : rien n'est compté deux fois. Il faut Hestia Énergie 1.0.3b2.

## 1.2.0b16 — La carte du poêle ne se dit plus « recopiée »

### Corrections
- **Avec le brasier à nettoyer, la carte du poêle disait « Poêle recopié d’une autre maison : ses boutons sont grisés ».** C’était faux (la 1.2.0b15 grisait « Allumer » et reprenait cette phrase), et elle débordait sur la légende. Seul le bouton dit maintenant « Nettoyer avant d’allumer ». La phrase « Poêle recopié » de la carte est retirée pour de bon : les boutons grisés et leur info-bulle suffisent.

## 1.2.0b15 — « Allumer » attend le brasier nettoyé

### Corrections
- **Le bouton « Allumer » de la carte démarrait le poêle avec le brasier à nettoyer.** Seuls les allumages de Hestia attendaient « J’ai nettoyé ». Maintenant le bouton dit « Nettoyer avant d’allumer » et ne fait rien tant que le brasier est à nettoyer ; l’intégration refuse aussi l’ordre.

## 1.2.0b14 — Le poêle écrit moins dans sa mémoire

### Améliorations
- **La flamme la plus basse est 2.** La flamme 1 encrasse plus et coûte deux écritures (la flamme et la ventilation). Quand la pièce du poêle devient trop chaude et que la maison est à sa consigne, Hestia vous demande « Passer le poêle en flamme 1 ? », une fois par chauffe, avec Oui et Non (sur le téléphone, la carte et la page du poêle). Sans réponse, ou Non : flamme 2. Flamme 1 sans question seulement à 4 °C au-dessus de la consigne, avec l’interrupteur « flamme au plus bas » ou le thermostat en sécurité.
- **La flamme baisse en une fois.** Elle attend que la demande du thermostat reste basse 20 minutes, puis va droit au palier demandé. Le 30 novembre, elle était passée de 5 à 4, 3, 2 puis 1 en moins d’une heure : quatre changements, rejoués aujourd’hui en deux. Une pièce trop chaude baisse toujours tout de suite.
- **La ventilation attend que la flamme se pose** (15 minutes) avant de baisser.
- Les trois réglages sont dans Poêle › Avancé.

## 1.2.0b13 — La carte maison refaite, le halo qui dit si ça chauffe

### Améliorations
- **La carte maison refaite de A à Z.** Elle répond à trois questions : la maison est-elle bien (une phrase, puis chaque pièce avec son mode, sa température, sa consigne et sa pente), combien ça coûte (aujourd’hui, face à hier à froid égal), y a-t-il quelque chose à faire (au plus deux conseils, sinon « Rien à faire, tout va bien »). Le reste se replie : les 30 derniers jours, le Bilan et « Votre maison » en trois phrases.
- **Le Bilan se replie, et ses quatre pavés suivent l’onglet Hier / 7 jours / 30 jours** : ce que ça a coûté, qui a chauffé, trop froid, radiateurs pour rien.
- **Moins de chiffres** : les tuiles du haut, la barre des kW, le tableau « À froid égal », les chiffres par an, la montée en température, le temps de chauffe, les heures creuses et la liste « Chaque pièce » quittent la carte. La note ne compte plus que ce qui se montre.
- **Le halo derrière les cartes à horloge dit si ça chauffe** : orange quand la pièce chauffe (ou quand le poêle brûle), bleu sinon, rouge sur une alerte. Avant, il suivait le mode du thermostat : une pièce en confort restait orange même sans chauffer.

### Corrections
- **La pièce du poêle n’est plus jugée sur sa sonde.** Le poêle se règle sur sa propre sonde : comparer la pièce à sa consigne la disait toujours « chauffée pour rien ». Elle sort de « trop froid », de « pour rien » et des conseils, avec le conseil « laisser le poêle faire plus ».

## 1.2.0b12 — Ma maison, une fiche pour toutes les briques

### Nouveautés

- « Ma maison », dans le menu Hestia-FB, sous « Accueil Hestia-FB » : la maison décrite une seule fois, lue par toutes les briques. Onze questions, une à la fois : le logement, son époque, l'isolation, le vitrage, les murs, le chauffage, l'eau chaude, les habitants, les pièces et la surface chauffée. Chaque question accepte « Je ne sais pas ».
- Les pièces sont les zones de Home Assistant, avec leur surface, leur hauteur sous plafond, les côtés de leurs fenêtres et une case « Chauffée ». « Ajouter une pièce » peut créer la zone dans Home Assistant. Hestia ne renomme et ne supprime jamais une zone.

### Améliorations

- Le passage de l'ancien nom au nom Hestia est le même dans toutes les briques.

## 1.2.0b11 — La pente de chaque pièce sur la carte maison

### Améliorations
- **La pente de chaque thermostat sur la carte maison**, sous sa température : « ↗ +0,4 °C/h » quand la pièce monte, « ↘ −0,2 °C/h » quand elle descend, « → stable » entre les deux. C’est la pente que donne Versatile Thermostat : ce que la pièce gagne ou perd en une heure.

### Corrections
- **« Chaque pièce » ne dit plus « trop chaud » pour la chaleur du poêle.** Une chambre en éco le jour, chauffée par le poêle, passait pour « trop chaude 17 h par jour », et une même pièce pouvait être dite trop froide et trop chaude. Chaque pièce dit maintenant seulement ce qui coûte : « trop froide 25 min par jour, surtout le soir », ou « son radiateur (ou le poêle) a chauffé 2 h par jour alors que la pièce avait déjà 1 °C de trop », sinon « rien à signaler ». La phrase sous la note suit.

## 1.2.0b10 — La flamme et la ventilation jusqu’au plafond, l’arrêt toujours

### Corrections
- **La ventilation restait à 5 avec une flamme à 3.** Le poêle n’accepte qu’un nombre d’ordres par jour. Hestia arrêtait de régler la ventilation 6 ordres avant la fin, mais changeait encore la flamme jusqu’à 4 ordres de la fin : la flamme bougeait, la ventilation ne suivait plus.

### Améliorations
- **La flamme et la ventilation vont jusqu’au plafond du poêle.** Plus de réserve : chaque ordre du jour peut servir. Avec la ventilation par Hestia, la flamme garde toujours le dernier pour que la ventilation la suive.
- **L’arrêt passe toujours, même au-delà du plafond.** Hestia le dit : une ligne dans le journal du poêle et une notification « Poêle éteint au-delà du plafond ». Quand la flamme ne peut plus bouger, sa phrase le dit aussi.
- Dans Réglages › Avancé, « En garder sous le plafond » vaut 0 par défaut (4 avant). « En garder avant de toucher à la ventilation » disparaît.

## 1.2.0b9 — Le poêle n'est plus coupé au redémarrage

### Corrections
- **Le poêle en marche était coupé juste après un redémarrage de Home Assistant.** Pendant les quelques secondes où Versatile Thermostat se recharge, son thermostat paraît éteint, puis revient en boost ; le poêle, lui, n'a pas encore répondu à son cloud. Hestia prenait ce retour pour un nouveau passage en boost devant un poêle muet, refusait l'allumage, verrouillait le thermostat et éteignait le poêle. Maintenant, un retour au boost après un redémarrage n'est pas un nouveau passage, et Hestia ne verrouille rien dans les 3 minutes qui suivent le démarrage.
- **Un poêle muet un moment n'empêche plus un passage en boost.** Hestia attend jusqu'à 10 minutes qu'il réponde avant de décider ; il ne dit « le poêle ne répond pas » qu'après 15 minutes de silence, comme ailleurs.

## 1.2.0b8 — Le bouton Allumer dit quand le poêle refuse

### Corrections
- **« Allumer » ne disait rien quand le poêle refusait l’ordre.** Le cloud du poêle peut refuser un ordre ; certaines intégrations, comme Agua IOT, l’écrivent seulement dans le journal de Home Assistant, et la carte croyait que c’était passé. Maintenant, « Allumer » et « Éteindre » passent par Hestia, qui écoute ce que l’intégration du poêle écrit pendant l’envoi. Un refus s’affiche sous les boutons, avec ses mots : « Ce n’est pas passé : le poêle n’a pas pris l’ordre. Son intégration dit : « … » ».
- Si le poêle n’a pas changé d’état 2 minutes 30 après l’appui, la carte le dit aussi, et propose de réessayer ou de passer par son application.
- Rien ne change dans ce qui est envoyé : le même ordre, au nom de la personne qui appuie, jamais à un poêle recopié d’une autre maison.

## 1.2.0b7 — Une carte maison plus simple

### Améliorations
- **Le mode du thermostat se voit sur la carte maison.** Chaque pièce dit son mode : « poêle · hors gel », « poêle · boost · flamme 3 », « confort · chauffe », « éco ».
- **Le bilan de la carte maison en quatre tuiles, chaque chiffre une seule fois** : Énergie, Coût, Murs et fenêtres (ce que la maison perd, et en combien de temps elle perd 1 °C sans chauffage), Chauffe pour rien (les heures au-dessus de la consigne). L’inertie n’est plus répétée plus bas.
- **Chaque pièce en mots, plus en pourcentage.** Les « 100 % » disaient seulement que la pièce n’était jamais trop froide, même très au-dessus de sa consigne. Chaque pièce dit maintenant « trop froid 1 h par jour, surtout le matin », « trop chaud 10 h par jour » ou « à sa consigne ». Sous la note, une phrase : ce qui va et ce qui ne va pas.
- **Des conseils plus clairs.** Pour la pièce du poêle trop chaude : le poêle chauffe tant que sa propre sonde n’a pas atteint la température réglée dans le poêle ; la baisser d’un ou deux degrés l’arrête plus tôt.
- **Le coût du jour dans la troisième tuile** en haut de la carte (et ce que le poêle a fait gagner) ; la section « Aujourd’hui » disparaît. « À froid égal » rejoint « Votre maison en chiffres », repliée.
- **L’appui court et l’appui long se choisissent**, comme sur la carte de Hestia Weather, sur la carte maison, la carte du poêle et la carte d’une pièce (Fonctionnalités) : déplier la carte, ouvrir la fenêtre du thermostat, ouvrir sa page, passer en Boost et revenir au mode d’avant, ou rien. Par défaut, rien ne change pour l’appui court ; l’appui long ouvre la page dans l’onglet Chauffage.

## 1.2.0b6 — Le poêle apprend ce qu’il chauffe

### Nouveautés
- **Hestia apprend ce que le poêle apporte à chaque pièce.** Chaque nuit, sur les 7 derniers jours, il compare la courbe de chaque pièce quand le poêle brûle et quand il est éteint, son radiateur arrêté. Il en tire ce que le poêle lui apporte (« beaucoup », « un peu », « pas en ce moment ») et l’écart où elle se tient d’habitude face à la pièce du poêle : la chaleur monte, l’étage se tient plus haut, une pièce loin du poêle plus bas. Une porte fermée se voit en quelques jours. Rien à cocher.
- **La flamme pour les autres pièces se décide sur ce qu’elles peuvent attendre du poêle** : la consigne du poêle plus leur écart appris, et pas leur propre consigne (souvent en éco le jour). Chaque pièce compte selon ce que le poêle lui apporte, une heure en avance sur sa courbe : une pièce qui monte déjà n’en demande pas plus. En moyenne 0,5 °C de manque : flamme 3 ; 1,5 °C : flamme 4. Une pièce bien chauffée par le poêle qui dépasse de plus de 1 °C ce qu’elle peut attendre arrête la poussée. La pièce du poêle décide toujours en premier, avec son plafond.
- **Un seul choix, dans Poêle › La flamme et la ventilation : « Le poêle chauffe aussi les autres pièces » : Non, En suggestion, Oui.** « En suggestion » par défaut : Hestia dit dans le journal du poêle ce qu’il ferait, sans toucher à la flamme. Sur « Oui », il le fait, et la ventilation par Hestia monte d’un cran pour pousser la chaleur.
- La page du poêle montre, pour chaque pièce, ce que le poêle lui apporte.

### Améliorations
- Les cases par pièce et les trois chiffres de la 1.2.0b3 quittent Poêle › Avancé.

## 1.2.0b5 — Le poêle ne s’arrête plus sur la température de la maison

### Corrections
- **Le poêle s’arrêtait en plein Boost, sans rien dire.** Hestia l’éteignait dès que la maison atteignait la consigne du Boost (ou s’en approchait à 1 °C dans les autres modes), en passant son thermostat en Hors gel. La carte disait seulement « en hors gel jusqu’au prochain boost », alors que le planning prévoyait encore le Boost. Maintenant, Hestia n’arrête le poêle que dans trois cas : son thermostat passe en Hors gel (le planning, ou vous), il est éteint, ou il se met en sécurité. Le reste du temps, le poêle reste allumé et sa flamme suit la pièce : elle redescend quand la pièce est chaude.
- La maison déjà chaude au passage en Boost empêche toujours d’allumer, comme avant : Hestia le dit sur la carte.
- Poêle › Avancé : « Assez chaude depuis » disparaît, et « Éteindre quand la maison est à moins de » devient « Pas d’allumage quand la maison est à moins de ».

## 1.2.0b4 — Le poêle ne surchauffe plus l’étage

### Corrections
- **La chaleur monte à l’étage, la moyenne le cachait.** Avec la 1.2.0b3, le poêle continuait de chauffer pour la maison parce que la moyenne des chambres restait sous sa consigne, alors que des chambres de l’étage étaient déjà à plus de 23 °C (une chambre fermée tirait la moyenne vers le bas). Maintenant, dès qu’une des pièces que le poêle chauffe atteint sa consigne, il ne pousse plus : la chaleur y arrive déjà. La flamme revient alors à ce que demande la pièce du poêle.
- Pensez à décocher dans Poêle › Avancé les pièces fermées : le poêle ne les atteint pas.

## 1.2.0b3 — Le poêle chauffe toute la maison

### Améliorations
- **Le poêle ne baisse plus quand seule sa pièce est chaude.** Sa consigne ne regarde que la pièce où il est : une fois celle-ci à 21,5 °C, la flamme tombait alors que le reste de la maison était encore à 19 °C. Hestia regarde maintenant aussi les autres pièces. Quand elles sont en moyenne à 1 °C sous la consigne du poêle, la flamme reste à 3 au moins ; à 2 °C sous, à 4 au moins. La pièce du poêle peut alors monter jusqu’à sa consigne + 2 °C (« Flamme 1 quand la pièce dépasserait sa consigne de ») : là, la flamme repasse à 1, comme avant.
- **La ventilation pousse la chaleur vers les autres pièces.** Avec la ventilation par Hestia, elle monte d’un cran de plus tant que la pièce du poêle est à sa consigne et les autres pièces trop froides.
- **Choisir les pièces que le poêle chauffe** : Poêle › Avancé › « La maison par la pièce du poêle ». Toutes les pièces chauffées par défaut ; décochez celles qu’il n’atteint pas. Une pièce en Hors gel ou éteinte ne compte pas. Les trois écarts s’y règlent aussi (0 pour ne jamais s’en servir).
- Le seul changement de comportement : la flamme reste plus haute plus longtemps. L’arrêt du poêle ne change pas, toujours sur la température de la maison.

## 1.2.0b2 — La température dehors des jours passés

### Corrections
- **L’efficacité, l’isolation, le coût et l’inertie du bilan restaient sur « pas encore ».** Les jours passés étaient relus sans leur température dehors : Versatile Thermostat ne l’enregistre pas dans l’historique de Home Assistant. Sans elle, pas de degrés-jours, donc rien à comparer au froid. Hestia la prend maintenant dans les statistiques de la sonde de température de la station de Hestia Weather. La température vue par les thermostats pendant la journée passe en premier, la station remplit les heures qui manquent.
- Les jours déjà gardés sont relus une fois, à raison d’un jour toutes les 90 secondes : le bilan se remplit dans l’heure qui suit la mise à jour. « Face à hier » et « Besoin de chauffe » de la carte maison en profitent aussi.

## 1.2.0b1 — Le bilan du chauffage, noté de A à G

### Nouveautés
- **Un bilan sur la carte maison**, comme celui de Hestia Confort, pour connaître sa maison : une note sur 100 et une lettre, puis six tuiles notées de A à G.
  - **Efficacité** : les kWh pour chaque m² sur une année de froid normale, comptés « façon DPE » (électricité ×1,9, granulés ×1). C'est une estimation pour le chauffage seul, pas un DPE : le DPE compte aussi l'eau chaude et l'éclairage, et il se calcule sur plan.
  - **Isolation** : ce que la maison perd par degré d'écart avec dehors, en watts par m².
  - **Inertie** : le temps qu'il faut à la maison pour perdre 1 °C sans chauffage.
  - **Confort tenu** : la part du temps où chaque pièce est à sa consigne, avec la pièce la mieux chauffée et la moins bien chauffée.
  - **Coût** : les euros par m² sur une année normale, et par degré-jour.
  - **Réglages** : la chauffe pour rien, quand une pièce chauffe à plus de 1 °C au-dessus de sa consigne ou chauffe fenêtre ouverte.
- **Jour, Semaine, Mois** : la note suit la période choisie. L'efficacité, l'isolation et l'inertie se lisent toujours sur 14 jours, car sur un seul jour elles bougent trop. La maison est notée après une semaine de chauffe.
- **Au plus trois conseils, avec ce qu'ils font gagner par mois** : une pièce qui dépasse sa consigne, une pièce qui chauffe fenêtre ouverte, une pièce qui démarre trop tard le matin, des radiateurs qui font la chaleur que le poêle ferait moins cher.
- **Chaque pièce a sa petite note sur sa carte**, à côté de l'image d'état (sa lettre et sa note de la semaine). Un appui ouvre la carte sur son nouvel onglet **Bilan**, placé devant Argent, Conso et Confort. On y trouve la consigne tenue, la mise en chauffe, la chauffe pour rien, la part du coût de la pièce, et ce qui lui fait perdre des points. L'horloge et la carte ne changent pas.
- **Réglages › La maison** : la surface chauffée (en m²) et le froid d'une année chez vous (degrés-jours, 2 200 par défaut). Sans la surface, l'efficacité, l'isolation et le coût s'affichent sans lettre. La surface viendra plus tard de la fiche « Ma maison », commune aux briques Hestia.

## 1.1.0b10 — Les boutons de mode disent les consignes d’absence

### Corrections
- **Les boutons de mode donnent la température que Versatile Thermostat applique vraiment.** Quand son capteur de présence dit que personne n’est là, Versatile Thermostat règle chaque mode sur sa température d’absence (par exemple confort à 18 °C au lieu de 19 °C). Les boutons montraient les températures de présence : ils montrent maintenant les mêmes que lui, et reviennent aux autres quand quelqu’un rentre.

## 1.1.0b9 — Le réservoir vide, vu par les fumées

### Nouveautés
- **Hestia remarque quand le réservoir de granulés est peut-être vide**, même sans capteur de niveau. Il apprend les fumées habituelles de votre poêle à chaque flamme. Quand le poêle chauffe, la flamme inchangée depuis 20 minutes, et que ses fumées tombent de 15 °C sous leur niveau habituel (ou de 10 °C en 10 minutes), une annonce « Réservoir vide ? » s’affiche sur la carte du poêle et une notification part, une fois. Le 27 novembre, le poêle disait encore « On » en flamme 1, sans alarme, alors que ses fumées étaient passées de 120 °C à 76 °C.
- Chaque poêle a ses propres fumées : Hestia ne dit rien pour une flamme qu’il ne connaît pas encore (une demi-heure de chauffe à cette flamme). Les trois chiffres se règlent dans Réglages › Avancé › « Le réservoir vide, vu par les fumées » ; l’écart à 0 coupe cette surveillance.
- Le souci part tout seul quand le poêle chauffe de nouveau avec des fumées revenues à leur niveau, et les téléphones reçoivent « réglé ».

### Corrections
- **Les granulés ne sont plus comptés pendant ce doute** : avant, Hestia comptait les kilos d’un poêle qui ne brûlait plus rien.

## 1.1.0b8 — La saison douce regarde si le poêle sert vraiment

### Améliorations
- **En saison douce, Hestia regarde la fin du boost, pas seulement la température du moment.** Quand le planning passe le thermostat du poêle en boost et que la maison est à 18 °C ou plus, Hestia prolonge la température de la pièce du poêle jusqu’à la fin du boost du planning, sans le poêle. Il se sert de la vitesse à laquelle la pièce a refroidi ces dernières heures et des températures dehors prévues par Hestia Weather. Ensuite :
  - si la pièce finirait à 1,5 °C ou plus sous la consigne, **il allume le poêle sans demander** ;
  - si elle finirait à 0,5 °C de la consigne ou plus près, **il n’allume pas et vous le dit** (« Pas besoin du poêle : la pièce est à 21,4 °C et serait à 21 °C à 22 h, pour 21,5 °C visés ») ;
  - entre les deux, il vous demande, comme avant.
- **Hestia garde le boost et surveille la pièce.** Quand il n’a pas allumé, ou quand personne n’a répondu à la question, il n’abandonne plus le boost : il prolonge la pièce à chaque regard, et allume le poêle si une soirée plus froide que prévu la ferait finir trop bas. Il n’allume plus dans les 45 dernières minutes du boost. Sans réponse, le thermostat ne repasse donc plus hors gel au bout de 15 minutes. « Non » le remet toujours hors gel.
- Les deux écarts se règlent dans Réglages › Avancé › L’allumage : « Allumer sans demander sous la consigne de » et « Pas besoin du poêle à moins de ». « Demander avant d’allumer à partir de » devient « Saison douce à partir de ».
- **La question s’affiche aussi sur la carte du poêle**, avec ses boutons « Oui, allumer » et « Non », tant que Hestia attend. Sur la carte compacte, elle prend la ligne de la phrase.

### Nouveautés
- **Un essai pour les messages, dans Réglages › Les messages de Hestia.** « Envoyer un essai » envoie un message avec un bouton « Bien reçu », comme les questions. La ligne montre aussi le dernier message envoyé, et l’erreur de Home Assistant s’il n’est pas parti. Le 27 novembre, la question de la saison douce n’est pas arrivée sur le téléphone.

## 1.1.0b7 — Le gaz et l’électricité qui chauffent la maison

### Nouveautés
- **Hestia Chauffage dit maintenant quelle part du gaz sert à chauffer.** Hestia Énergie compte le gaz et l’électricité de chaque jour, sans dire à quoi ils servent. Hestia Chauffage met chaque jour en face du froid (les degrés-jours de Hestia Weather) : ce qui monte avec le froid, c’est le chauffage ; ce qui reste l’été, c’est la cuisine et l’eau chaude. Le gaz se lit trois jours ensemble, car une chaudière est souvent comptée le lendemain.
- **Pour une maison chauffée à l’électricité sans thermostat dans Home Assistant**, Hestia estime de la même façon l’électricité due au froid. Quand Hestia mesure déjà les radiateurs, c’est la mesure qui compte, jamais les deux.
- Pas de chiffre avant 60 jours, dont 20 froids, ni quand le froid explique moins de la moitié des écarts d’un jour à l’autre.
- **La carte maison** dit, sous « Qui chauffe », combien de kWh de gaz (ou d’électricité due au froid) ont chauffé la maison par jour ces 7 derniers jours. La part de la saison compte aussi le gaz.
- **Le coût du chauffage donné à Hestia Énergie** (`cout_chauffage`) compte aussi le gaz du chauffage (`gaz_kwh`, `gaz_eur`) et l’électricité estimée (`electrique_estime_kwh`, `electrique_estime_eur`), une seule fois. Une maison sans thermostat dans Home Assistant a aussi son coût du jour.
- Il faut Hestia Énergie 1.0.1b7 (ses jours de gaz et d’électricité) et Hestia Weather (le froid de chaque jour). Le gaz est compté en euros au prix du kWh de gaz de Hestia Énergie ; sans prix, il est dit en kWh.

## 1.1.0b6 — Hestia surveille le poêle et prévient

### Nouveautés
- **Hestia contrôle toutes les minutes que tout va bien, et le dit quand ce n’est pas le cas.** Cinq contrôles :
  - une entité du poêle (son état, sa flamme, sa ventilation, ses sondes, son thermostat, sa prise) ou le thermostat d’une pièce **ne répond plus** depuis plus de 10 minutes ; si Hestia lit un ventilateur de secours à sa place, elle le dit aussi ;
  - **la ventilation ne suit pas** : 15 minutes après l’ordre de Hestia, elle n’est toujours pas au niveau demandé ;
  - **la sonde de la pièce du poêle semble figée** : sa température n’a pas bougé depuis 2 heures alors que le poêle chauffe ;
  - **le recorder de Home Assistant n’enregistre pas** les granulés brûlés ou l’énergie du poêle, dont la carte maison a besoin ;
  - **Hestia Weather ou Hestia Énergie ne répondent pas** depuis plus de 10 minutes, alors qu’elles sont installées et utilisées.
- **Les annonces de la carte du poêle défilent comme les alertes Météo-France de Hestia Weather** : une annonce à la fois, toutes les 5 secondes, avec son icône teintée, son titre en petites capitales et sa phrase. Une phrase trop longue défile, et l’annonce reste jusqu’à la fin de sa phrase. Une barre par annonce montre où on en est. Passer la souris sur la carte met en pause. On y trouve l’alarme du poêle (en rouge), les soucis (en orange) et le brasier à nettoyer. Sur la carte compacte, les annonces défilent sur une ligne, à la place de la phrase. La Vue d’ensemble du panneau liste aussi les soucis, sous « Ce qui ne va pas ».
- **Hestia prévient une seule fois par souci** : dans les notifications de Home Assistant, et sur les téléphones du service de notification choisi dans Réglages. Quand le souci est réglé, la notification de Home Assistant s’efface et les téléphones reçoivent un dernier message, « réglé ».
- Hestia ne fait rien d’autre : ces contrôles n’envoient jamais d’ordre au poêle ni aux thermostats. Pour un poêle recopié d’une autre maison (un labo), les soucis s’affichent, mais aucune notification ne part.

### Corrections
- **Les cartes retrouvent toute leur mise en forme.** Depuis la 1.1.0b4, une accolade manquante dans le style des cartes faisait ignorer une grande partie de leur mise en page (légende de l’horloge, carte maison, pièces), sauf sur un appareil réglé pour réduire les animations.

## 1.1.0b5 — La ventilation sur le ventilateur qui répond

### Corrections
- **« Ventilation par Hestia » marche de nouveau quand le poêle ne donne plus son ventilateur avant.** Après un redémarrage de Home Assistant, l’intégration du poêle (Micronova Agua IOT) peut laisser le ventilateur avant (`…_vent_front`) indisponible, alors que le ventilateur principal (`…_vent_main`) répond. Hestia lisait alors une ventilation inconnue et ne la réglait plus, sans rien dire : flamme 1, ventilation restée à 5. Maintenant, Hestia prend le ventilateur avant quand il répond, et sinon le ventilateur principal ; il revient au ventilateur avant dès qu’il répond de nouveau.

## 1.1.0b4 — La carte du poêle sans « Flamme auto »

### Améliorations
- **Le bouton « Flamme auto » quitte la face de la carte du poêle.** Il faisait la même chose que « Flamme : Auto » dans le volet de la carte, qui reste. La face garde « Éteindre » (ou « Allumer ») et le brasier ; sur la carte compacte, « Éteindre » prend toute la largeur.

## 1.1.0b3 — Les granulés du jour comptés

### Corrections
- **La carte maison compte de nouveau les granulés** quand Home Assistant n’enregistre pas le capteur « Granulés brûlés » de Hestia, par exemple parce qu’un filtre du recorder le laisse de côté. Les kilos et les euros des granulés restaient alors à 0, alors que le poêle avait chauffé. Hestia les retrouve maintenant à partir de l’énergie du poêle, qui est enregistrée : un kilo, c’est 4,2 kWh. Les 30 derniers jours se recomptent de la même façon.
- **Le dessin de la pastille, en haut à droite des cartes compactes, est centré.** Un radiateur qui ne chauffe pas était dessiné trop bas et un peu à gauche. Elle a aussi un contour, comme les boutons de mode, pour se détacher de la carte.

## 1.1.0b2 — Choisir une entité avec la recherche

### Améliorations
- **Les entités se choisissent comme dans Hestia Confort et Hestia Énergie** : avec le sélecteur de Home Assistant et sa recherche, au lieu d’une longue liste. Il ne propose que ce qui convient, sans les réglages ni les diagnostics des autres appareils (le « Flip » d’une caméra), ni les entités masquées. L’entité déjà choisie reste toujours proposée. Sont concernés : la température de la maison, le thermostat du poêle, la prise du poêle, l’interrupteur de sa prise et le bouton « flamme au plus bas ».
- La croix du sélecteur retire le choix : Hestia revient à ce qu’elle trouve seule (« Trouvé seul », « Moyenne des pièces », « Aucun »).
- Si le sélecteur de Home Assistant ne se charge pas, la liste simple reste.

## 1.1.0b1 — La carte maison complète

### Nouveautés
- **La carte maison devient une vraie carte de la maison.** En haut, trois chiffres : la maison en moyenne (et la consigne moyenne), dehors (maintenant, cette nuit, demain), le coût du chauffage en ce moment, en euros par heure. Puis qui chauffe, en une barre : le poêle et l’électrique, en pourcentage et en kW.
- **Chaque pièce dit combien de temps elle a chauffé aujourd’hui**, à côté de sa température et de sa consigne.
- **Aujourd’hui en euros** : l’électrique, les granulés, et ce que les granulés ont fait gagner face au tout électrique. Aux prix de Hestia Énergie, heure par heure, ou au prix des réglages.
- **À froid égal** : le coût du jour ramené au froid du jour (les degrés-jours), comparé à hier et à la semaine passée. Un jour plus froid n’est pas compté comme une dépense de plus.
- **« Votre maison, sur 14 jours »**, repliée : l’inertie (ce que la maison perd par heure quand tout s’arrête, et en combien d’heures elle perd la moitié de sa chaleur), le besoin de chauffe (kWh par degré-jour, et la quinzaine d’avant), la montée en température de chaque pièce, le temps de chauffe par jour, la part du temps où la consigne est tenue, la part du poêle dans la chaleur de la saison, et la part des heures creuses.
- **« 30 derniers jours »**, repliée : l’électrique et les granulés de chaque jour, avec le froid du dehors en pointillé.
- **Un seul coût pour Hestia Énergie** : l’interface de Chauffage donne maintenant le coût du chauffage du jour (`cout_chauffage`), pour qu’Énergie montre le même chiffre au lieu de le recompter. Ajout compatible : rien ne change pour une version d’Énergie qui ne le lit pas encore.

### Comment ça marche
- Hestia tient un **journal de la maison, heure par heure** : la température et la consigne de chaque pièce, ses minutes de chauffe, le froid dehors, les minutes du poêle allumé, les kWh, les kilos et les euros. Aujourd’hui se remplit en direct ; les 30 jours d’avant sont relus une seule fois dans l’historique de Home Assistant, un jour à la fois, puis la veille chaque nuit vers 3 h 10.
- Rien n’est affiché tant qu’il n’y a pas assez d’heures utiles : une statistique dit « pas encore » plutôt qu’un chiffre tiré de deux heures.
- Hestia ne fait que lire : aucun ordre n’est envoyé pour ces chiffres.

## 1.0.1b4 — Le poêle allumé à la main ne se bride plus

### Corrections
- **Un poêle allumé à la main reçoit les 28 °C.** Hestia n’envoyait la température réglée dans le poêle qu’avant ses propres allumages. Allumé depuis son application, le poêle gardait ses 25 °C : sa sonde les atteignait en une heure, et il descendait seul en flamme 1. Maintenant, en mode « Par Hestia », un poêle qui brûle sans que Hestia l’ait allumé reçoit une fois par chauffe la température et l’ÉCO Stop voulus dans Réglages, s’ils diffèrent. C’est aussi vrai pour un poêle allumé avant un redémarrage de Home Assistant. La ventilation n’est jamais touchée par ce réglage.
- **La ventilation suit la vraie flamme quand le poêle se bride.** Avec « Ventilation par Hestia », elle suivait la flamme demandée : flamme 1 et ventilation à fond. Quand le poêle se bride lui-même, elle suit maintenant la flamme qu’il a vraiment. Une baisse d’un instant ne la change toujours pas.
- **Le panneau dit quand le poêle n’est pas à la température voulue.** Sous « Température réglée dans le poêle », la page Poêle affiche « Le poêle est encore à 25 °C », avec un bouton « Envoyer 28 °C ». Avant, le champ montrait déjà 28 °C, et retaper 28 n’envoyait rien.

## 1.0.1b3 — La carte compacte s’étire bien

### Corrections
- **Une carte compacte étirée sur toute la largeur reste à sa taille.** L’horloge ne grossit plus au-delà de sa taille habituelle, et les quatre boutons de mode restent sur deux rangées au lieu de devenir quatre grands carrés. La place en plus reste à droite, et les cartes côte à côte gardent la même hauteur.
- **La carte complète d’une pièce ou du poêle aussi** : étirée, son horloge reste à 480 px au plus, au centre, au lieu de remplir toute la largeur.

## 1.0.1b2 — Les cartes compactes, toutes de la même hauteur

### Améliorations
- **Toutes les cartes compactes ont la même hauteur**, qu’une pièce chauffe ou non, côte à côte comme sur un téléphone.
- **Sous le nom, la phrase de la pièce** (« Éco jusqu’à 17 h, puis confort », « Monte lentement vers 21,5 °C ») remplace le type de chauffage, sur une ligne.
- **La consigne de chaque mode est écrite sur son bouton** (Éco 17°, Confort 19,5°…), lue dans les préréglages de Versatile Thermostat. Un autre thermostat la montre sur le mode en cours.
- **La pastille en haut montre l’état en image** : le radiateur, avec ses vagues et la part de chauffe quand il chauffe ; le poêle, avec sa flamme et « 4/5 ». Les mots restent pour ce qu’une image ne dit pas, comme « fenêtre ouverte ».
- **Le centre de l’horloge est allégé** : la température, et en dessous la consigne à atteindre.
- **La légende garde toujours ses trois lignes**, « un pavé : 20 % de chauffe » compris, même un jour sans chauffe. Sur la carte complète aussi.
- Sur la carte du poêle, les boutons tiennent sur deux rangées : Éteindre et Flamme auto, puis le brasier, avec les jours avant le nettoyage.

## 1.0.1b1 — Le brasier compte de nouveau, « Argent » trouve les prix de Hestia Énergie

Les corrections prévues pour la 1.0.0b12 et la 1.0.0b13 sortent ensemble sous ce numéro, pour que Home Assistant propose bien la mise à jour.

### Corrections
- **Le brasier ne reste plus à 0 kg après « J’ai nettoyé ».** Avec Suivi Stock Pellet, Hestia comptait le brasier à partir des sacs déclarés : un sac versé, moins ce qu’elle estime rester dans le réservoir. Quand elle a compté un sac entier brûlé depuis le dernier sac déclaré, elle croit le réservoir vide, et il ne descend pas plus bas : tant qu’aucun nouveau sac n’était déclaré, tout ce qui brûlait comptait pour rien, et le brasier restait à 0 toute la soirée. Hestia prend maintenant ses propres kilos depuis le nettoyage quand ils disent plus que les sacs. Sans rien faire, le brasier reprend son compte depuis le dernier nettoyage noté.
- **L’onglet Argent d’une pièce ne demande plus le prix du kWh quand Hestia Énergie le donne.** Juste après un redémarrage, la carte pouvait lire les derniers jours avant que Hestia Énergie soit prête : elle disait alors « Donnez le prix du kWh dans les réglages » pendant dix minutes. Ces jours sont maintenant relus au bout d’une minute.
- **En attendant, la carte compte au prix de Hestia Énergie en ce moment**, et le dit, au lieu de ne rien montrer. Même chose pour le poêle face à l’électricité.
- **Une heure sans prix ne fait plus perdre tous les prix** : seul son jour reste sans euros.

## 1.0.0b11 — La carte compacte se replie, comme celle de Hestia Confort

### Améliorations
- **La carte compacte est plus large que haute.** L’horloge à gauche ; à droite, la phrase (« Éco jusqu’à 20 h, puis confort »), les modes du thermostat en deux rangées, puis une légende courte. Pour le poêle : Éteindre, Flamme auto et le bouton du brasier.
- **Elle se replie, comme la carte de Confort.** Un appui sur la carte, ou sur la petite barre en bas, la déplie : les onglets Argent · Conso · Confort d’une pièce, le feu et les granulés du poêle, avec les chiffres du jour, puis le bouton des réglages. Un appui sur l’horloge d’une pièce ouvre toujours son thermostat.
- **Une lumière de couleur en haut des cartes**, comme sur Confort : orange quand la pièce chauffe ou que le poêle brûle, bleue en éco, grise à l’arrêt. Sur les cartes compactes et complètes.
- Sur un téléphone étroit, l’horloge de la carte compacte repasse au-dessus du texte.

## 1.0.0b10 — Un panneau rangé par pièce et par appareil

### Améliorations
- **Une page par chose que vous possédez.** Le menu de Chauffage devient : Vue d’ensemble, Pièces, Poêle, Planning, Réglages, Extensions, À propos. Les réglages d’un même appareil ne sont plus éparpillés sur plusieurs écrans.
- **Pièces** : un tableau de vos pièces (ce qui les chauffe, leur température, leur planning, et si Hestia change leur mode ou regarde seulement). Une pièce a sa page : son planning, « Hestia change son mode », ce qui la chauffe, la montrer ou non, ce que Hestia y lit. Chaque thermostat est dans son cadre : plus de dépliants dont on ne voit pas la fin.
- **Poêle** : une seule page, en quatre onglets. Maintenant (ce que Hestia lit et a changé aujourd’hui, l’ancienne page cachée), Conduite (la flamme, la ventilation, l’ÉCO Stop, qui allume et éteint), Granulés et brasier, Avancé.
- **Réglages** ne garde que la maison, sur une seule page. Le prix de l’électricité est repris de Hestia Énergie quand elle est installée : plus rien à saisir.
- **La vue d’ensemble** : la phrase « Maintenant », ce qui est à régler, puis quatre tuiles (Pièces, Poêle, Planning, Aujourd’hui) qui mènent chacune à leur page. Le guide devient un bouton en haut.
- **Un seul geste pour qu’un planning règle un thermostat** : le cocher dans le planning suffit. La permission « Hestia change son mode » s’allume avec, et reste sur la page de la pièce pour la retirer.
- **« Enregistrer » ne garde que les changements de la page ouverte.** Si une autre page en garde encore, une note le dit en haut, avec son lien.

## 1.0.0b9 — Le poêle ne se bride plus tout seul

### Corrections
- **Le poêle ne se met plus tout seul en flamme 1.** Avant un allumage, Hestia réglait la température du poêle lui-même à 25 °C. Sa sonde, posée près de lui, lit plus chaud que la pièce : elle atteignait ces 25 °C en 40 minutes à la flamme 5, la pièce encore à 21 °C. Le poêle se mettait alors seul en flamme 1, quelle que soit la flamme demandée, et revenait à la flamme demandée dès que sa sonde redescendait : la flamme et la ventilation faisaient le yoyo, et l’ÉCO Stop pouvait l’éteindre. Hestia règle maintenant 28 °C par défaut : sa sonde n’y arrive pas pendant une chauffe normale, et l’ÉCO Stop reste la sécurité du poêle. Sans rien changer, les 28 °C partent au poêle au prochain allumage par Hestia, ou en revenant à la flamme Automatique.

### Améliorations
- **La température réglée dans le poêle se règle à côté de l’ÉCO Stop** (Réglages › Poêle à granulés), et plus dans Avancé : de 15 à 35 °C, 28 °C conseillés. Elle part au poêle dès qu’on la change, avec la flamme automatique. Un avertissement de sécurité l’accompagne : avec l’ÉCO Stop, c’est la seule sécurité qui marche sans Home Assistant ni internet ; plus elle est haute, plus la pièce chauffe avant que le poêle ne se bride puis ne s’éteigne. Au-dessus de 30 °C, ou l’ÉCO Stop coupé, l’avertissement le dit en gras.
- **La carte et la phrase du poêle disent quand il se bride lui-même** : « Se bride lui-même en flamme 1 : sa sonde lit 25 °C pour 25 °C réglés dans le poêle ». Sur la page Réglages du poêle, l’explication de l’ÉCO Stop le dit aussi, et conseille de monter un peu la température réglée dans le poêle.

## 1.0.0b8 — Les cartes à l’image de Hestia Confort

### Améliorations
- **Les cartes ressemblent à celles de Hestia Confort.** Les pastilles (chauffe, mode) en haut à droite, l’une sous l’autre ; la phrase sous l’horloge retirée (le centre de l’horloge et le nom du poêle la disent déjà) ; plus de pastille qui répète le mode choisi ou « Flamme auto », déjà dits par leurs boutons ; le bouton des réglages passe en bas de la carte (« Réglages de la pièce », « Réglages du poêle »), comme « Configurer cette pièce » dans Confort : le nom n’est plus serré en haut. Les tiroirs prennent la forme de la section « Détails » de Confort, et le bandeau de la carte maison celle de son bandeau.
- **Les paliers du poêle se lisent d’un coup d’œil.** Autour de l’horloge, chaque heure a ses petits pavés, un par palier de flamme : autant d’allumés que le palier atteint, du jaune pâle à l’orange. Toutes les heures ont les leurs, le tour est complet. Pour une pièce, un pavé par 20 % de chauffe.
- **Une légende plus courte** : les modes du planning, la température, la consigne, les pavés. Plus de pastilles « allumage », « arrêt prévu », « prochain changement », ni la phrase « Survolez ou touchez une heure » (le survol marche toujours).
- **La flamme et la ventilation tiennent chacune sur une ligne** dans le tiroir du poêle : « Auto 1 2 3 4 5 » et « Poêle Hestia 1 2 3 4 5 ». En Auto, la puissance que Hestia a réglée est entourée.
- **La roue des cartes compactes est plus grande et plus légère** : coupée à sa taille, seulement les pavés allumés, sans les cercles de repère, la courbe plus épaisse, avec sa légende. Pour une pièce, la légende dit « temps de chauffe : un pavé par 20 % de l’heure ».
- **Le brasier se comprend** : « Brasier propre · nettoyage dans 12 jours », puis « Brasier rempli à 40 % · nettoyage dans 7 jours », au lieu de « Brasier 0 % ».
- **Les graphes des tiroirs parlent** : un titre (« Euros par jour », « kWh par jour », « Granulés brûlés, kg par jour »), la moyenne des jours d’avant en pointillé, et une légende.
- **« Argent » reprend les prix de Hestia Énergie** quand elle est installée : chaque heure à son prix (heures creuses, heures pleines), les euros de chaque jour empilés par période, et le poêle comparé à la même chaleur à l’électricité à ces prix. Sans Hestia Énergie, le prix du kWh des Réglages, comme avant. Tempo : Hestia Énergie ne donne encore que la couleur du jour, les jours d’avant restent sans euros plutôt que comptés à la mauvaise couleur.

### Corrections
- **La carte maison ne dit plus « au repos » pour une pièce en confort.** Une pièce qui ne chauffe pas dit son mode, comme sa carte : confort, éco, hors gel ou boost.

## 1.0.0b7 — La station dehors figée n’éteint plus le poêle

### Corrections
- **Le poêle n’est plus éteint quand seule la sonde dehors ne donne plus de nouvelles.** Le thermostat du poêle (Versatile Thermostat) se met en sécurité et s’éteint quand une de ses sondes reste muette une heure : Hestia prenait ça pour un vrai arrêt et éteignait le poêle 30 secondes après. Maintenant, pour la sonde dehors seule, la pièce reste surveillée : Hestia garde le poêle à la flamme la plus basse jusqu’au retour du thermostat, et ne l’éteint que si ça dure plus de 2 heures.
- **La sonde de la pièce sans nouvelles arrête toujours le poêle**, comme un thermostat éteint : sans elle, ni la consigne ni la sécurité des 28 °C ne voient plus la pièce. De même quand le thermostat ne dit pas quelle sonde est muette.
- **Le retour du thermostat après sa sécurité ne rallume pas le poêle** : ce n’est pas un passage en Boost. Un poêle arrêté attend le prochain.

### Améliorations
- **La carte et le journal le disent** : « Thermostat en sécurité, la sonde dehors ne répond plus : flamme au plus bas », ou « la sonde de la pièce ne répond plus : arrêt du poêle ».
- **Réglages › Avancé › Les sécurités** : « Sonde dehors sans nouvelles, au plus », 2 heures par défaut, seulement plus court.

## 1.0.0b6 — L’horloge du poêle montre ses paliers en entier, et la carte son brasier

### Améliorations
- **Chaque trait de flamme autour de l’horloge montre son palier en entier** : une flamme 3 a toujours la longueur d’une flamme 3, même si le poêle n’a brûlé que vingt minutes dans l’heure. Les flammes 1 et 2 se voient bien. Les minutes de l’heure restent au centre, au survol.
- **Le brasier se voit sur la carte du poêle**, sans rien ouvrir : le bouton « J’ai nettoyé » dit où il en est (« Brasier 10 % · encore 9 jours », « Brasier à nettoyer ») et se remplit comme lui, vert, puis orange quand le nettoyage approche, rouge quand il est dû. L’appui fait toujours « J’ai nettoyé », avec sa confirmation.
- **La consigne du poêle se lit en marches nettes** sur toutes les heures où son thermostat la demandait (le Boost), et plus seulement par bouts pendant que le poêle brûlait. Le trait est plus épais et passe par-dessus la courbe. Le Hors gel n’est toujours pas dessiné.

### Corrections
- **La ventilation « par Hestia » suit la flamme réglée**, plus la flamme que le poêle affiche : celle-ci baisse un instant quand le poêle module, et chaque baisse coûtait un ordre de ventilation de trop.

## 1.0.0b5 — Le poêle allumé à la main reste allumé

### Corrections
- **Un poêle allumé à la main n’est plus éteint par Hestia** quand « Par Hestia » allume et éteint le poêle. Son thermostat était resté en Hors gel : Hestia arrêtait le poêle aussitôt. Maintenant, Hestia met le thermostat du poêle en Boost et conduit le poêle comme d’habitude : la flamme, puis l’arrêt quand la maison est assez chaude ou quand le thermostat repasse en Hors gel. Cela vaut pour un allumage sur le poêle, depuis son application ou par « Allumer » sur la carte.
- **Hors gel arrête le poêle au moment où le thermostat y passe**, comme une automatisation d’arrêt du poêle, et non plus tant qu’il y reste.

### Améliorations
- **« Éteindre » sur la carte du poêle, avec « Par Hestia »**, passe le thermostat du poêle en Hors gel : Hestia arrête le poêle et vérifie l’arrêt, et le thermostat dit la même chose que le poêle.

## 1.0.0b4 — La carte du poêle dit le mode de son thermostat, et les jours avant le nettoyage

### Améliorations
- **L’horloge de la carte du poêle montre le mode de son thermostat** (Hors gel, Éco, Confort, Boost), comme les autres chauffages, au lieu de « poêle en chauffe ». L’état du poêle reste au centre et dans sa phrase.
- **Les jours avant le nettoyage du brasier**, au rythme depuis le dernier nettoyage, sur la carte du poêle (« brasier dans 3 jours ») et sur la page du poêle. Le compte démarre au premier « J’ai nettoyé » appuyé dans Hestia : la carte le rappelle tant qu’il n’a pas été fait.

### Corrections
- **Un réglage refusé se voit** : la raison, écrite en haut de la page, vient sous les yeux quand vous appuyez sur Enregistrer. Avant, le bouton semblait ne rien faire.

## 1.0.0b3 — Un panneau technique et simple, et le poêle réglé comme sur son application

**L’onglet Chauffage devient technique et simple** : une vue d’ensemble qui dit si tout marche et ce que Hestia a changé aujourd’hui, des Réglages en onglets, et tous les chiffres du poêle dans un écran Avancé. **Le poêle se règle comme sur son application** : la flamme et la ventilation en Automatique ou en Manuel, l’ÉCO Stop expliqué, et l’allumage par Hestia de nouveau au choix. Vos réglages restent comme vous les avez laissés.

### Nouveautés
- **La vue d’ensemble** remplace l’accueil : les thermostats qui répondent, les mesures reçues, les changements faits aujourd’hui ; vos appareils (radiateurs, poêle, clim, stock de granulés, météo, plannings Scheduler) avec leur dernière nouvelle ; ce que Hestia fait pour vous, et ce qu’elle a changé aujourd’hui. La température de chaque pièce reste sur les cartes.
- **La page technique du poêle** (depuis la vue d’ensemble) : chaque entité lue, sa valeur et son âge ; ce que Hestia y a changé aujourd’hui ; le journal du jour ; l’essai à blanc (« comme vos automatisations 11 fois sur 12 ») et la dernière différence ; le brasier.
- **Réglages en onglets** : La maison (ce qui chauffe chez vous, la température de la maison, la météo, le prix du kWh, le téléphone qui reçoit les messages), Thermostats (pour chacun : « Le planning change son mode », ce qui chauffe la pièce, le montrer ou non, ses modes, ce que Hestia y lit) et Poêle à granulés.
- **La flamme : Automatique ou Manuel.** En manuel, la puissance de 1 à 5 et la température réglée dans le poêle partent au poêle dès que vous les touchez, comme depuis son application.
- **La ventilation à trois choix** : automatique par le poêle, automatique par Hestia (au plus bas tant que le poêle est froid, puis un cran au-dessus de la flamme, maintenant aussi quand vos automatisations allument le poêle), ou manuelle avec sa vitesse.
- **L’ÉCO Stop** se règle dans Réglages et sur la carte, avec son délai, et dit ce qu’il fait vraiment : le poêle s’éteint seul seulement si sa propre sonde dépasse la température réglée dans le poêle ; avec la flamme automatique, Hestia règle 25 °C, presque jamais atteints.
- **Allumer et éteindre : par Hestia** est de nouveau proposé, avec la flamme automatique ou manuelle. À choisir après avoir coupé vos automatisations qui allument et éteignent le poêle.
- **Avancé : comment Hestia conduit le poêle** : les paliers de la flamme, sa marge, l’allumage, l’arrêt, les sécurités, les écritures gardées dans la mémoire du poêle, les débits de granulés, l’énergie d’un kilo et le rendement. Chaque chiffre dit sa valeur par défaut, et « Tout remettre par défaut » les rétablit.
- **Ce qui chauffe la pièce** se corrige quand Hestia l’a mal reconnu (radiateur électrique, radiateur à eau, plancher chauffant, clim, pompe à chaleur) : il donne le dessin de sa carte.
- **Un guide en cinq étapes** : ce qui chauffe chez vous, vos thermostats, le poêle, le planning, les prix.
- **La carte du poêle** règle la flamme (Auto ou une puissance), la ventilation (par le poêle, par Hestia, ou une vitesse) et l’ÉCO Stop, dans « Le feu et les réglages ». Son bouton « Gestion auto » devient « Flamme auto ».

### Améliorations
- Le menu de l’onglet : Vue d’ensemble, Planning, Réglages, Extensions, À propos. Les pages d’une pièce disparaissent : les cartes les remplacent.
- Avant un allumage par Hestia, la température réglée dans le poêle et l’ÉCO Stop sont ceux choisis dans Réglages (25 °C et activé par défaut, comme avant).

## 1.0.0b2 — Le poêle dit ce qu’il fait, et le mode Entier s’essaie à blanc

**Le poêle dit en une phrase ce qu’il fait**, sur sa carte et sur la page Poêle. **Le mode Entier a son simulateur** : il rejoue les démarrages et les arrêts sans rien envoyer, à côté de ce que font vos automatisations.

### Nouveautés
- **La phrase du poêle**, sous son nom, dans la couleur de son état : « Consigne atteinte, le poêle entretient », « 21,5 °C vers 18 h 30 », « Brasier à nettoyer : 16,2 kg brûlés », « En chauffe, fenêtre ouverte », « Éteint, en hors gel jusqu’au prochain boost du planning »… Un message pour chaque état, du plus urgent (alarme, surchauffe, poêle qui ne répond plus) au plus calme. Les poêles en veille (« Stand-by ») sont reconnus : « En veille, il repartira seul ».
- **Le simulateur du mode Entier** (Réglages, « Simulateur du mode Entier », en Conseil et en Flamme) : Hestia fait comme si elle conduisait le poêle, sans rien lui envoyer, pas même une notification. Le journal du jour le dit au conditionnel (« Hestia allumerait le poêle », « Hestia éteindrait le poêle »), et note un désaccord quand la maison n’allume pas ou n’éteint pas le poêle dans les minutes qui suivent. La page Poêle montre ce que le mode Entier ferait en ce moment.
- **La ventilation au choix** pour le mode Entier (et son simulateur) : AUTO, réglée une fois avant chaque démarrage, comme avant ; ou **Flamme + 1** : au plus bas tant que les fumées sont sous 110 °C, puis la flamme + 1, 5 au plus. Chaque changement coûte un ordre du jour : au plus un toutes les 10 minutes, et seulement s’il en reste plus de 6.
- **Les cartes Poêle et Pièce en version compacte** : l’horloge en petit, à côté de sa phrase, sans légende. Environ deux fois moins hautes.

### Améliorations
- **La pièce trop chaude** : la flamme ne passe à 1 que si la pièce du poêle dépasserait sa consigne de 2 °C dans 15 minutes (avant : 0,5 °C). L’écart se règle dans Réglages, « Pièce trop chaude ». La flamme 1 encrasse plus : elle reste rare.
- **Les réglages de la carte** ressemblent à ceux de Weather, Confort et Énergie : les formes en tuiles, puis la pièce, la version, le titre, et l’appui sur la carte dans « Fonctionnalités ».
- Le cahier des charges n’a plus de points « à trancher » : ils deviennent « Les choix faits ».

### Corrections
- Réglages enregistre bien « Pièce trop chaude ».

## 1.0.0b1 — La version de production

**Hestia Chauffage ne parle plus d’essai.** Seuls les mots changent : vos réglages, vos plannings et le pilote du poêle restent comme vous les avez laissés.

### Améliorations
- Un planning qui montre ce qu’il ferait, sans rien envoyer, est maintenant « En pause » (avant : « En essai »). « Actif » ne change pas.
- Le pilote du poêle qui dit ce qu’il ferait, sans rien commander, s’appelle « Conseil » (avant : « À l’ombre »). Flamme, Entier et Éteint ne changent pas.
- Un thermostat ou un poêle recopié d’une autre maison (Remote Home Assistant) porte la note « Recopié » (avant : « Labo »).
- Le mode « Entier » du pilote (Hestia allume et éteint le poêle) n’est plus proposé dans Réglages : il reviendra une fois essayé dans une vraie maison. Un poêle déjà réglé sur « Entier » le garde.
- Le README et le cahier des charges décrivent la brique telle qu’elle est ; l’histoire des versions et les décisions passent dans `docs/dev/HISTOIRE.md`.

## 0.8.0b3 — La roue au survol

**L’horloge des cartes Pièce et Poêle se lit heure par heure**, comme la roue d’Hestia Énergie.

### Nouveautés
- **Passez la souris sur une heure, ou touchez-la** : elle grossit, les autres s’effacent, et ses chiffres viennent au centre. La température moyenne de l’heure, la flamme du poêle (et combien de minutes il a brûlé) ou le % de chauffe du radiateur, les kilos de granulés ou les kWh de l’heure, et ce qu’ils ont coûté. Un deuxième appui sur l’heure, ou un appui au centre, la relâche. Au clavier aussi : Tab, les flèches, Entrée, Échap.
- **Une heure, un trait**, hors de l’anneau : plus il est long et orangé, plus ça a chauffé (la flamme pour le poêle, le % de chauffe pour un radiateur).
- **Les 4 heures à venir**, juste après l’aiguille : le planning prévu, et en gris ce qui s’est passé hier à la même heure.

### Améliorations
- L’anneau du planning est découpé en 24 heures : elles se comptent d’un coup d’œil.
- La consigne suit le planning en marches (éco, confort, poêle en chauffe) au lieu d’un cercle fixe. Celle du poêle n’est dessinée que lorsqu’il brûle.
- La courbe a un dégradé qui part du centre ; ses degrés restent écrits juste après l’aiguille.
- Sur la carte d’une pièce, un appui hors des heures ouvre toujours le thermostat (ou la page de la pièce, selon le réglage « Clic sur la carte »).

## 0.8.0b2 — Une horloge plus facile à lire

### Corrections
- **Carte du poêle** : poêle éteint, la courbe du salon semblait tourner autour de 14 °C. Ce 14 °C était la consigne hors gel du thermostat du poêle, et c’était le seul chiffre de l’horloge. La consigne du poêle n’est plus montrée que lorsqu’il brûle.
- Sur les deux cartes, une consigne bien plus basse que toute la courbe (3 °C ou plus, un hors gel par exemple) n’écrase plus la courbe vers le centre.

### Améliorations
- **L’échelle de la courbe est écrite** : des cercles en pointillés aux degrés ronds, avec leur valeur (18°, 20°, 22°…), écrite dans l’espace libre juste après l’aiguille. La consigne a son cercle en tirets et sa valeur en couleur, et la légende dit « consigne ».
- **Des repères plus marqués** : une petite encoche à chaque heure sur l’anneau, une plus grande à 0 h, 6 h, 12 h et 18 h, des heures écrites plus gros, et un point au bout de la courbe pour la température de maintenant.
- En thème clair, la courbe et la consigne sont d’un orange plus soutenu, pour se lire aussi bien qu’en thème sombre.

## 0.8.0b1 — Les cartes en horloge

**La carte d’une pièce et la carte du poêle deviennent une horloge de 24 heures**, avec le dessin de votre chauffage au centre et un tiroir dessous. Les cartes Maison, Planning et la pièce sur une ligne ne changent pas.

### Nouveautés
- **L’horloge du jour**, minuit en haut. L’anneau montre le planning de la journée. La courbe montre la température des 20 dernières heures : plus elle s’éloigne du centre, plus il fait chaud. Les petits traits à l’intérieur montrent la chauffe (la demande du thermostat, ou la flamme du poêle). L’aiguille montre l’heure. Au centre : un radiateur électrique, un radiateur à eau, une clim ou une pompe à chaleur, ou le poêle, avec la température et ce qui vient ensuite.
- **La carte d’une pièce** : un témoin « Chauffe 21 % » ou « Ne chauffe pas », le mode du thermostat, un bouton vers la page de la pièce, et le tiroir **Argent · Conso · Confort** : ce que coûte la pièce aujourd’hui, sur 7 jours et sur le mois, ses kWh, son temps de chauffe du jour, l’humidité et la consigne.
- **La carte du poêle** : « Gestion auto » ou « À la main », la flamme, ce que fait Hestia, et trois boutons : **Éteindre** (ou **Allumer**), **Gestion auto** et **J’ai nettoyé**. Éteindre, Allumer et J’ai nettoyé demandent de confirmer.
- Le tiroir **Le feu et les réglages**, ouvert : la pièce et sa consigne, les fumées, les granulés de l’heure et leur prix, la flamme réduite, la ventilation, la prise, le planning et le radiateur d’appoint.
- Le tiroir **Granulés · Argent · Entretien**, fermé : jusqu’à quand durent les granulés et les 14 derniers jours ; ce que coûte le poêle face à la même chaleur à l’électricité (aujourd’hui, 7 jours, la saison) ; le brasier, l’alarme et la prise.
- **Dans Réglages, « L’électricité »** : le prix du kWh, pour l’argent des cartes. Sans lui, les cartes disent où le donner.

### Améliorations
- Les cartes lisent les 24 dernières heures et les totaux des 14 derniers jours dans l’historique de Home Assistant : les kWh du compteur d’énergie du thermostat, les kilos de granulés comptés par Hestia.
- « Gestion auto » remet le pilote dans le mode choisi dans Réglages (« Flamme » ou « Entier »), et le coupe en le laissant « à l’ombre ».

### Ce qui protège la maison
- Les boutons des cartes sont vos propres appuis, envoyés depuis votre navigateur, comme les cartes de Home Assistant.
- Sur un poêle recopié d’une autre maison (au labo), Éteindre, Allumer, Gestion auto, la flamme réduite, la ventilation et la prise sont grisés : rien n’est envoyé. « Gestion auto » ne s’y met jamais en marche, même demandé par un autre chemin.
- La ventilation et la prise ouvrent la fenêtre de Home Assistant : la carte ne les change pas toute seule.

## 0.7.0b1 — Première bêta : le chauffage de la maison, le poêle et vos plannings

**Hestia Chauffage explique le chauffage de la maison, pièce par pièce, suit le poêle à granulés, et a ses propres plannings.**
**Au départ, elle ne commande rien** : les plannings commencent « En essai », le pilote du poêle est « à l’ombre », et aucun thermostat n’est coché dans « Ce que Hestia peut régler ».

C’est la première bêta publiée. Les versions 0.1 à 0.6, plus bas, n’ont jamais été publiées seules : elle les réunit toutes.

### Nouveautés
- **L’onglet Chauffage** du panneau Hestia-FB : la maison en une phrase, chaque pièce (sa température, sa consigne, pourquoi elle chauffe ou non), le poêle, le planning, les réglages et les extensions trouvées.
- **Une carte** pour vos tableaux de bord, sous quatre formes : la maison, le poêle, une pièce (longue ou courte) et le planning du jour. La carte d’une pièce a les modes de son thermostat (Hors gel, Éco, Confort, Boost), sa courbe du jour, et un clic ouvre son thermostat.
- **Vos thermostats** : Versatile Thermostat d’abord, et tout thermostat ou clim de Home Assistant. Hestia ne crée aucun thermostat.
- **Vos plannings** : chacun est une semaine en couleurs et les thermostats qu’il règle. « En essai », il montre ce qu’il ferait. « Actif », il règle le préréglage, et seulement des thermostats cochés dans Réglages. Les plannings de Scheduler sont lus, et se reprennent dans Hestia en un clic.
- **Le poêle à granulés** (Micronova par Agua IOT) : son état, sa flamme, ses fumées, sa prise, ses ordres du jour et sa journée.
- **Le pilote du poêle, à l’ombre** : ce que Hestia ferait, face à ce que font vos automatisations, avec un journal de 7 jours. En option, il règle la flamme seulement (« Flamme »), ou conduit le poêle entier (« Entier ») à la place de vos automatisations.
- **Les granulés et le brasier** : ce que brûle le poêle, en kilos, en chaleur et en euros, calé sur vos sacs, et quand nettoyer le brasier.
- **Pour Hestia Énergie** : le chauffage de chaque thermostat et l’énergie du poêle, prêts à être lus.
- Quelques entités pour vos automatisations : l’état de la maison, de chaque pièce et du poêle, la flamme, l’alarme, les granulés, le brasier.

### Le pilote entier, nouveau dans cette version
- **Dans Réglages, « Le pilote de Hestia » a un quatrième choix : « Entier »**. Hestia fait alors ce que font vos automatisations du poêle : elle le démarre au passage de son thermostat en boost, règle sa flamme, l’arrête en hors gel, vérifie l’arrêt, et tient les sécurités. Coupez d’abord vos automatisations du poêle : deux pilotes en même temps se contrediraient.
- **Le démarrage** : les réglages du poêle qui ont changé (consigne interne à 25 °C, ECO Stop, ventilation en AUTO s’il reste assez d’ordres), puis l’ordre d’allumage. Pas pris en 3 minutes : Hestia recharge l’intégration du poêle et renvoie l’ordre ; toujours rien, elle vous prévient. 3 démarrages par jour au plus.
- **Les refus qui verrouillent** : la pièce trop chaude, le brasier à nettoyer, une alarme ou un poêle muet éteignent le thermostat du poêle, comme le fait la maison. « J’ai nettoyé » le rallume, en hors gel, pour le brasier.
- **L’arrêt vérifié** : jusqu’à 3 ordres, puis une vérification 25 minutes après (l’état, les fumées sous 60 °C, la prise sous 70 W). Le poêle chauffe encore : l’ordre de nouveau, puis « Couper la prise ? », coupée sans réponse en 5 minutes si Réglages le permettent.
- **La saison douce** : Hestia vous demande avant d’allumer, Oui ou Non, sur le téléphone et sur la page Poêle. Sans réponse en 15 minutes, le thermostat repasse hors gel, sauf si le poêle est déjà en route.
- **Après un redémarrage de Home Assistant** : un poêle qui brûle avec son thermostat éteint retrouve son thermostat, en boost.
- **Dans Réglages** : le service de vos téléphones pour les notifications (avec leurs boutons), l’interrupteur de la prise du poêle (trouvé seul quand c’est possible), et « Couper la prise sans réponse ».
- À l’ombre aussi, le pilote refuse un démarrage quand le brasier est à nettoyer.
- Un arrêt demandé pendant que le poêle ne dit plus son état attend 2 minutes qu’il le dise, puis l’envoie quand même, comme la maison.

### Ce qui protège la maison
- Au labo, rien n’est jamais envoyé : ni ordre, ni notification, à un poêle ou un thermostat recopié d’une autre maison.
- « À l’ombre » reste le choix de départ, et le retour arrière en un clic.
- Hestia n’allume ni n’éteint jamais un thermostat de pièce, et ne touche jamais un thermostat qu’un planning Scheduler allumé règle encore.

## 0.6.0b1

Hestia compte les granulés du poêle et dit quand nettoyer le brasier. Elle n’envoie rien au poêle pour ça.

### Nouveautés
- **Sur la page Poêle, « Granulés »** : ce que le poêle brûle en ce moment (kg/h), aujourd’hui et cette saison, en kilos, en chaleur (kWh) et en euros. Le débit se lit sur l’état du poêle et sa flamme, jamais sur la flamme seule.
- **Le calage sur vos sacs** : à chaque sac déclaré dans Suivi Stock Pellet (un réservoir vide), Hestia ajuste ses débits sur le poids réel du sac, entre 0,7 et 1,6 fois. Pas au premier sac qu’elle voit.
- **« Le brasier »** : les kilos brûlés depuis le dernier nettoyage, sur 15 kg par défaut, avec « bientôt » à 4 kg du seuil, et un bouton « J’ai nettoyé » qui demande une confirmation. Avec Suivi Stock Pellet, le compte se fait sur les sacs versés.
- **Quatre entités** : `sensor.hestia_heating_poele_granules_brules` (kg), `sensor.hestia_heating_poele_energie` (kWh, à déclarer dans la page Énergie de Home Assistant), `sensor.hestia_heating_poele_brasier` (kg depuis le nettoyage) et `binary_sensor.hestia_heating_poele_brasier_a_nettoyer`.
- **Dans Réglages, « Les granulés »** : le seuil du brasier, le prix et le poids d’un sac. Laissés vides, ils viennent de Suivi Stock Pellet (le prix : la dépense ÷ les sacs achetés).

### Ce qui change
- Pour Hestia Énergie, l’énergie du poêle est maintenant celle comptée par Hestia sur les kilos (4,176 kWh utiles par kg), jamais le compteur de son thermostat, qui ne mesure que le temps d’un interrupteur.
- La saison des granulés va du 1er septembre au 31 août, ou commence le mois où Suivi Stock Pellet commence la sienne.

### Ce qui ne change pas
- Rien n’est envoyé au poêle pour compter. « J’ai nettoyé » remet seulement le compteur à zéro : le blocage du prochain démarrage viendra avec le pilote entier.
- Un arrêt de Home Assistant ne compte rien : plutôt rien qu’une supposition.

## 0.5.0b1

Le pilote du poêle peut régler la flamme, en option. Il reste « à l’ombre » tant que vous ne l’avez pas choisi.

### Nouveautés
- **Dans Réglages, « Le pilote de Hestia » a un troisième choix : « Flamme »**. Hestia règle alors la flamme du poêle selon la demande de son thermostat, avec les mêmes règles qu’à l’ombre. Seulement la flamme : le démarrage, l’arrêt et les sécurités restent à vos automatisations.
- Sur la page Poêle, « Hestia fait » et « Ordres de Hestia aujourd’hui » (par exemple 4 sur 12), avec la flamme demandée en attente de vérification. Le journal dit chaque ordre et s’il a été suivi.
- **Hestia est prudente** : un ordre à la fois, vérifié 5 minutes après, la même flamme renvoyée au plus toutes les 10 minutes, 12 ordres par jour au plus. Si la flamme change sans elle (une autre automatisation la règle encore), ou si le poêle ne suit pas 3 fois, elle laisse la flamme jusqu’au lendemain et le dit en haut de la page Poêle.
- Dans Réglages, « Flamme au plus bas » : un interrupteur (`input_boolean`) qui, allumé, demande la flamme 1, comme le font déjà certaines automatisations. Le pilote en tient compte, à l’ombre aussi.

### Ce qui change
- Le nombre d’ordres que l’extension du poêle laisse passer chaque jour est lu dans ses options (Agua IOT : `max_eeprom_writes_per_day`). Sans cette option, le profil Micronova compte 20 (25 avant), la valeur par défaut de l’extension.

### Corrections
- Poêle éteint, la page et la carte n’affichent plus « Flamme 1 » : certains poêles donnent une flamme réelle de 1 même éteints. La courbe du jour met la flamme à 0 quand le poêle ne brûle pas.
- Le pilote ne prend plus un thermostat remis sur « éteint » par un redémarrage de Home Assistant pour une demande d’arrêt, ni un poêle relu au redémarrage pour un démarrage. Ce faux écart pouvait apparaître dans le bilan.
- En saison douce, le pilote dit qu’il ne couperait rien, sans réponse, à un poêle déjà en route.

### Ce qui ne change pas
- Par défaut, le pilote est « à l’ombre » : il n’envoie rien. Revenir « À l’ombre » arrête les ordres tout de suite.
- Jamais d’ordre à un poêle recopié d’une autre maison (le labo), même réglé sur « Flamme ».
- Avant de choisir « Flamme », éteignez votre automatisation qui règle déjà la flamme : sinon Hestia la voit faire et s’arrête pour la journée.

## 0.4.0b1

Le pilote du poêle, « à l’ombre » : Hestia dit ce qu’elle ferait du poêle, à côté de ce que font vos automatisations. Elle ne le commande pas.

### Nouveautés
- **Le pilote, à l’ombre**, sur la page Poêle : « Hestia ferait » (démarrer, flamme 3, arrêter, couper, ou rien) et pourquoi, face à « La maison fait », avec « d’accord » ou « autrement ».
- **Le journal du pilote** : ce que Hestia aurait fait, ce que la maison a fait, et combien de fois elles étaient d’accord, aujourd’hui et depuis une semaine (« d’accord 46 fois sur 48 »), avec les derniers écarts. Il est gardé 7 jours, même après un redémarrage.
- **Ses règles**, en clair, les mêmes que celles des automatisations qui pilotent déjà un poêle : démarrage à chaque passage du thermostat en boost (jamais de lui-même), avec une question d’abord en saison douce ; flamme selon la demande du thermostat, avec 7 points de marge autour de la flamme du poêle ; flamme 1 avant que la pièce dépasse sa consigne, sur sa température lissée (une bouffée d’air chaud sur la sonde ne compte pas) ; 4 ordres du jour gardés pour pouvoir éteindre ; arrêt quand la maison est assez chaude, arrêt vérifié ; coupure sur une alarme qui dure 2 minutes ou une pièce au-dessus de 28 °C ; un poêle muet 15 minutes est seulement signalé.
- Dans Réglages, « Le pilote de Hestia » : à l’ombre (par défaut) ou éteint.
- **Un verrou, dans Réglages : « Ce que Hestia peut régler »**. Un planning actif n’envoie qu’aux thermostats cochés là, et à aucun autre. Aucun n’est coché au départ : pour un essai, cochez seulement vos thermostats d’essai. Un thermostat d’un planning actif qui n’est pas coché est signalé dans À régler.
- Dans Réglages, « La température de la maison » : le capteur que lisent vos automatisations du poêle, ou la moyenne des pièces (par défaut). Le pilote la compare à la consigne pour savoir si la maison est assez chaude.
- **La carte d’une pièce a ses modes** : Hors gel, Éco, Confort, Boost (ceux que propose son thermostat), en bas de la carte, comme la carte thermostat de Home Assistant. C’est vous qui choisissez : la carte envoie le mode au thermostat depuis votre navigateur. Sur un thermostat recopié d’une autre maison (le labo), les boutons sont grisés.
- **Un clic sur la carte d’une pièce ouvre son thermostat** (la fenêtre de Home Assistant). Dans les réglages de la carte, « Clic sur la carte » : ouvrir le thermostat, ouvrir la page de la pièce dans l’onglet Chauffage, ou rien. Le « i » ouvre toujours la page de la pièce.
- La courbe du jour d’une pièce montre aussi, en bas, quand son thermostat a chauffé.
- La demande du thermostat n’est montrée (carte et page de la pièce) que quand il demande à chauffer : à 0 %, il reste la phrase seule (« Chauffage en pause », « Éco jusqu’à 20 h 30, puis confort »).

### Corrections
- **Les courbes du jour restaient vides** (carte et onglet) : la température et la consigne d’un thermostat tombaient toutes à minuit, ou au dernier changement de mode. Elles sont maintenant placées à l’heure où elles ont été lues.

### Ce qui ne change pas
- Le pilote n’envoie rien au poêle ni à son thermostat. Un pilote qui commande viendra ensuite, en option, éteint par défaut, et jamais au labo.

## 0.3.0b1

Les plannings Hestia : des plannings simples, réglés dans l’onglet, et Scheduler toujours lu pour les thermostats qui le suivent. Chaque planning commence « En essai » : il montre ce qu’il ferait, sans rien envoyer.

### Nouveautés
- **La page Planning** : la liste de vos plannings, chacun avec sa semaine en couleurs, ses thermostats, ce qu’il fait maintenant et son prochain changement.
- **Créer un planning** : un nom, la semaine (tous les jours pareils, semaine et week-end, ou jour par jour), des plages (de 6 h 30 à 8 h 30 en confort…) et le niveau du reste du temps. On touche une plage pour changer ses heures ou son niveau.
- **Les thermostats de ce planning**, à cocher : un thermostat suit un seul planning. Le thermostat du poêle aussi : Boost l’allume, Hors gel l’éteint, et l’éditeur dit combien de fois par semaine il s’allumerait.
- **En essai ou Actif**, pour chaque planning. En essai, rien n’est envoyé : la page dit ce que ferait Hestia, et « Ce qu’a fait Hestia aujourd’hui » ce qu’elle aurait fait.
- **Reprendre dans Hestia** : un planning de Scheduler recopié en planning Hestia, en un clic.
- La carte « planning » dit qui règle chaque ligne (Hestia ou Scheduler), et quand un planning est en essai.

### Ce qu’il envoie, et seulement ça
- Quand une plage commence ou finit, un préréglage (confort, éco, hors gel, boost) à chaque Versatile Thermostat d’un planning actif, ou une consigne à un autre thermostat.
- Il n’allume ni n’éteint jamais un thermostat, ne change aucun réglage de Versatile Thermostat ni de Scheduler, et ne commande jamais un thermostat qu’un planning Scheduler allumé vise encore (« suit deux plannings », dans À régler). Le poêle lui-même n’est jamais commandé : seulement le préréglage de son thermostat.
- Rien n’est envoyé à l’enregistrement : le planning compte dès le prochain changement. Un changement manqué pendant un arrêt de Home Assistant est rattrapé au démarrage, une fois.
- Rien n’est jamais envoyé à un thermostat recopié d’une autre maison (Remote Home Assistant, comme au labo).

## 0.2.0b1

Hestia Énergie peut lire le vrai chauffage, au lieu de deviner le poêle par une source « gaz ». Toujours en lecture seule.

### Nouveautés
- L’interface `hestia_heating_api` donne le **compteur d’énergie** de chaque thermostat (`energie_stat`), trouvé sur son appareil ou par son nom (un thermostat recopié aussi).
- Elle donne aussi **le poêle** (`poele()`) : son état, sa flamme, son thermostat, son compteur d’énergie et ses granulés (Suivi Stock Pellet). C’est un ajout : la version 1 de l’interface ne change pas.
- **Hestia Énergie** apparaît dans Extensions, liée quand elle lit Chauffage.

## 0.1.0b1

Première bêta, en lecture seule : Hestia Chauffage lit et explique, elle ne commande rien.

### Nouveautés
- L’onglet **Chauffage** du panneau Hestia-FB : la maison en une phrase, chaque pièce, le poêle, le planning du jour, les réglages et les extensions.
- La **carte** pour les tableaux de bord : la maison, le poêle, une pièce (longue ou courte), le planning du jour.
- Les thermostats lus seuls : Versatile Thermostat et tout thermostat ou clim de Home Assistant, rangés par pièce.
- Le **poêle à granulés** par un profil : Micronova par Agua IOT, ses mots traduits (un mot inconnu est montré tel quel, jamais deviné), son thermostat et sa prise trouvés seuls ou choisis dans Réglages.
- Les **granulés** de Suivi Stock Pellet : le stock et les jours qu’il reste au rythme de la saison.
- Le **planning** lu dans Scheduler, sans rien y changer, et le froid à venir d’Hestia Weather.
- Quelques entités pour les automatisations, et l’interface `hestia_heating_api` (version 1) pour les autres briques.
