# Hestia Chauffage — cahier des charges

Version du 21 décembre 2026 (première version le 20 novembre). Document vivant : il décrit la brique telle qu’elle est.

**Ce que fait la brique** : elle lit et explique le chauffage de la maison (thermostats, poêle à granulés, plannings). Elle a ses propres plannings, « En pause » d’abord, « Actif » quand vous le décidez, et un pilote du poêle, sur « Conseil » au départ (il dit ce qu’il ferait), qui peut en option régler la flamme ou conduire le poêle entier. Elle compte aussi les granulés et le brasier. Le fonctionnement complet du poêle de la maison de référence est la base de la gestion des poêles (« Le poêle : la base de sa gestion », plus bas). Le détail technique (entités, interface, commandes, profils) est dans [technique.md](technique.md) ; l’histoire des versions et les décisions, dans [dev/HISTOIRE.md](dev/HISTOIRE.md).

## Place dans l’écosystème

Hestia Chauffage dit, pour toute la maison, qui chauffe ou rafraîchit, pourquoi, et ce qui vient ensuite. Elle lit et explique d’abord, et ne commande que ce que vous lui confiez : les préréglages d’un planning actif, et en option la flamme ou le poêle entier. Elle est prévue dans `ECOSYSTEME.md` de `hestia-ecosysteme` (« Pilote la chaleur, seul propriétaire des commandes thermiques »).

| Sens | Ce qui circule | Intensité | Aujourd’hui |
| --- | --- | --- | --- |
| Weather → Chauffage | froid et soleil à venir, degrés-jours (`hestia_weather_api` v1, déjà publiée) | forte | lu, affiché (« −3 °C cette nuit ») |
| Chauffage → Énergie | chaque source de chaleur : en marche, puissance, compteurs (`hestia_heating_api` v1) | moyenne | publiée, Énergie ne la lit pas encore |
| Chauffage → Confort | état réel par pièce | moyenne | publiée, Confort continue de lire Versatile Thermostat lui-même |
| Confort → Chauffage | besoins par pièce, fenêtres, propositions de pause (passerelle) | forte | non, plus tard |

Sans les autres briques, elle reste utile : thermostats, poêle et planning sur une même page. Un lien absent est dit (« Hestia Weather non installé »), jamais simulé.

## Ce qu’elle lit

Tout est trouvé seul, rangé par pièce (les pièces de Home Assistant), et chaque source se coupe d’un interrupteur dans Réglages, comme les extensions des autres briques.

| Source | Reconnue par | Ce qui en est lu |
| --- | --- | --- |
| Versatile Thermostat | sa plateforme `versatile_thermostat` | mode, préréglage, consigne, température, demande (%), puissance, fenêtre, délestage, sécurité, type (radiateur, clim, vanne) ; depuis la 1.4.0b1 : un préréglage temporisé ou une consigne changée à la main et leur fin (`timed_preset_manager`), le mode qu’il impose et pourquoi (`specific_states.messages`), ses radiateurs qui ne répondent plus (`unavailable_underlying_entities`), sa régulation (TPI, TPI auto, SmartPI), son énergie (`total_energy`) |
| SmartPI (1.4.0b1, facultatif) | le capteur de diagnostic que nomme le Versatile Thermostat (`specific_states.regulation_diagnostics`), régulation `smartpi`, schéma 2 | ce que la pièce a appris : vitesse de chauffe à fond (°C par heure), heures pendant lesquelles elle garde sa chaleur, temps de réaction, étape et sûreté du modèle, ce qu’il attend |
| Intelligent Heating Pilot (1.4.0b1, facultatif) | ses entrées (`vtherm_entity_id` = le thermostat visé) et leurs entités `<entrée>_<clé>` | heure de démarrage de la prochaine préchauffe et l’heure visée, pente apprise, temps mort, confiance, préchauffe allumée ou non |
| Autres thermostats et clims | tout `climate` qui a une température | mode (chaud, froid, auto), consigne, ce qu’il fait ; la clim par ses modes « froid » |
| Le poêle | son intégration + un profil (voir plus bas), ex. `aguaiot` | état traduit (éteint, allumage, chauffe, extinction, nettoyage, alarme), flamme, fumées, alarme |
| Le lien poêle ↔ son thermostat | celui choisi dans Réglages, sinon le Versatile Thermostat qui pilote une entité du poêle, sinon celui dont le nom dit « poêle » | demande du thermostat face à la flamme réelle |
| Les granulés | Suivi Stock Pellet (rôles `suivi_stock_pellet_key`, comme Hestia Énergie) | stock, jours restants, kilos de la saison |
| Le planning existant | Scheduler (entités `switch.schedule_*` qui visent un thermostat) et l’assistant Planning de Home Assistant | prochain changement de chaque pièce et du poêle |
| Le temps | `hestia_weather_api` v1 (`hourly`, `degree_days`) | froid de la nuit et du lendemain |

La prise mesurée du poêle, si elle existe, sert de témoin hors cloud (le poêle tourne-t-il vraiment ?). La lecture n’écrit rien : pas d’appel de service, pas de réglage changé dans une autre intégration. Ce que Hestia peut commander (un planning actif, le pilote du poêle) est toujours en option, et dit plus bas.

**SmartPI et IHP sont seulement lus (1.4.0b1).** Hestia ne leur envoie rien et ne change aucun de leurs réglages : la pièce est apprise par eux, Hestia le dit en mots (onglet « Appris » de la carte d’une pièce, bloc « Ce que la pièce a appris » de sa page). Une forme qu’elle ne connaît pas (un autre schéma) est laissée de côté, jamais devinée. Chacun se coupe dans Extensions. Depuis la 1.4.0b3, chaque extension a sa page (ce qu’elle est, sa version, pourquoi Chauffage s’en sert, ce qu’il y lit, ce qu’il ne fait jamais, ses liens), modèle pour les autres briques. Un thermostat recopié (labo) n’est pas lu par eux. Quand l’heure visée par IHP n’est pas celle du planning Hestia de la pièce (plus de 5 minutes d’écart), la carte le dit : IHP lit un autre planning (il peut lire « Prochain confort »).

**Une consigne changée à la main attend (1.4.0b1).** Sur un Versatile Thermostat, une consigne changée à la main est une « dérogation » avec une fin ; un préréglage envoyé l’annulerait. Le changement du planning Hestia attend donc sa fin, le journal le dit une fois (« consigne changée à la main : envoyé à la fin de la dérogation »), puis part. Un préréglage temporisé (un boost d’une heure) n’arrête pas le planning : Versatile Thermostat garde le préréglage demandé et l’applique à la fin.

La clim est lue comme un thermostat. Elle est développée sur un thermostat simulé, faute d’une maison de référence qui en ait une.

## Ce qu’elle montre

Un onglet **Chauffage** dans le panneau Hestia-FB (adresse `/hestia/chauffage`) et une carte pour les tableaux de bord, sur le socle commun, comme Weather, Confort et Énergie.

Depuis la 1.0.0b3 (maquette « panneau technique » validée par Frank le 24 novembre), l’onglet est technique et simple : il dit si tout marche et ce que Hestia a fait ; la température de chaque pièce vit sur les cartes. Depuis la 1.0.0b10 (maquette « nouveau parcours », validée le 25 novembre), chaque chose que l’on possède a sa page : une pièce, le poêle. Un réglage n’existe qu’à un endroit, et « Enregistrer » ne garde que les changements de la page ouverte (une note dit quand une autre page en garde).

| Page | Ce qu’on y voit |
| --- | --- |
| Vue d’ensemble | Si tout marche ; la phrase « Maintenant » ; ce qui est à régler ; quatre tuiles (Pièces, Poêle, Planning, Aujourd’hui) qui mènent chacune à leur page ; ce que Hestia a le droit de faire ; ce qu’elle a changé aujourd’hui ; le bouton du guide |
| Pièces | Un tableau : chaque pièce, ce qui la chauffe, sa température, son planning, et si Hestia change son mode ou regarde ; les thermostats pas montrés |
| Une pièce | Ses chiffres (température, voulu, chauffe, humidité, fenêtre) ; pour chacun de ses thermostats, dans son cadre : son planning (le même choix que dans Planning), « Hestia change son mode », ce qui chauffe la pièce, sa consommation électrique et son compteur d’énergie (1.2.0b18, facultatifs), le montrer, ses modes, ce qui est lu ; le lien vers le poêle s’il y en a un |
| Poêle | Une page, quatre onglets : Maintenant (chaque entité lue, sa valeur et son âge, la question en attente, ce que Hestia y a changé, le journal du jour, l’essai à blanc), Conduite (son thermostat et sa prise, la flamme, la ventilation, l’ÉCO Stop, allumer et éteindre), Granulés et brasier (le stock, le prix et le poids d’un sac, le brasier et « J’ai nettoyé »), Avancé (tous les chiffres du pilote) |
| Planning | La liste des plannings Hestia (une semaine en couleurs, ses thermostats, En pause ou Actif), un éditeur par planning, et les plannings de Scheduler, lus et repris en un clic. Cocher un thermostat dans un planning allume aussi « Hestia change son mode » |
| Réglages | La maison seulement : ce qui chauffe chez vous (dit, rien à cocher), sa température quand il y a un poêle, la surface lue dans « Ma maison », les prix (l’électricité reprise de Hestia Énergie quand elle en donne, sinon le prix du kWh ; les granulés renvoient au poêle), le téléphone |
| Le guide | Cinq étapes, une question à la fois : ce qui chauffe, vos thermostats, le poêle, le planning, les prix |
| Extensions, À propos | Les intégrations lues ; les versions |

Les anciennes adresses (`reglages/thermostats`, `reglages/poele`, `reglages/poele/avance`, `reglages/maison`) mènent aux nouvelles pages.

**Ce qui part au poêle depuis l’onglet ou la carte**, appuyé par l’utilisateur et envoyé depuis son navigateur comme depuis l’application du poêle (jamais à un poêle recopié : grisé) : la puissance et la température réglée dans le poêle en flamme manuelle, la température réglée dans le poêle pour la flamme automatique (à côté de l’ÉCO Stop, depuis la 1.0.0b9 : gardée aussitôt dans les réglages, et envoyée aussitôt au poêle quand la flamme est automatique), la vitesse de la ventilation en manuel, l’ÉCO Stop et son délai. Revenir à la flamme automatique remet la température réglée dans le poêle à celle de Hestia (28 °C par défaut, 25 °C avant la 1.0.0b9) ; revenir à la ventilation « par le poêle » la remet en AUTO. Le reste (Automatique ou Manuel, qui allume) s’enregistre avec les réglages.

La carte a quatre formes (maquette validée le 20 novembre) : la maison, le poêle, une pièce et le planning du jour. Le poêle et une pièce ont deux versions : complète (l’horloge du jour en grand, sa légende) et compacte (l’horloge en petit à côté de sa phrase, environ deux fois moins haute) ; une pièce a aussi sa version sur une ligne. Sous le nom du poêle, sa phrase (voir « Ce que montre la page Poêle »), dans la couleur de son état. Les réglages de la carte sont ceux des autres briques : les formes en tuiles, puis un formulaire (la pièce, la version, le titre, et l’appui dans « Fonctionnalités »). La carte d’une pièce a aussi, depuis le 23 novembre (demande de Frank), les modes de son thermostat en bas (Hors gel, Éco, Confort, Boost, ceux qu’il propose) et un clic qui ouvre le thermostat (au choix dans ses réglages : le thermostat, la page de la pièce, ou rien). Le mode est choisi par l’utilisateur et envoyé depuis son navigateur, comme avec la carte thermostat de Home Assistant : ce n’est pas une commande de Hestia, et jamais vers un thermostat recopié (boutons grisés). L’horloge (1.5.0, « le grand anneau », choisi par Frank le 28 décembre parmi quatre maquettes : l’ancienne, un rond presque noir et beaucoup de traits fins, se lisait mal) est posée sur la carte : un seul anneau large, le planning du jour, dont le passé s’efface ; un trait orange à l’intérieur aux heures d’aujourd’hui qui ont chauffé ; la température en grand au centre. Ni courbe, ni consigne dessinée, ni pavés ; la légende dit les modes du planning et la chauffe. Une heure survolée donne ses chiffres ; une heure à venir dit le prévu, et la veille à la même heure. Le bouton « J’ai nettoyé » montre aussi le brasier, rempli comme lui, avec ses jours restants. Depuis la 1.0.0b3, le tiroir « Le feu et les réglages » de la carte du poêle a la flamme (Auto ou une puissance), la ventilation (par le poêle, par Hestia, ou une vitesse) et l’ÉCO Stop avec sa phrase ; son bouton « Gestion auto » devient « Flamme auto ». Depuis la 1.0.0b8 (demande de Frank, 25 novembre), les cartes suivent celle de Hestia Confort : les pastilles (chauffe, mode) en haut à droite, plus de phrase sous l’horloge ; dans le tiroir du poêle, la flamme (« Auto » ou une puissance) et la ventilation (« Poêle », « Hestia » ou une vitesse) sur une ligne chacune ; le bouton « Réglages de la pièce » ou « Réglages du poêle » en bas de la carte, et plus l’engrenage en haut ; les tiroirs comme la section « Détails » de Confort (titre en petites capitales, résumé, chevron rond). Le brasier se dit « Brasier propre · nettoyage dans 12 jours » ou « Brasier rempli à 40 % · … ». Les graphes des tiroirs ont un titre, leur moyenne en pointillé et une légende. Avec Hestia Énergie installée, « Argent » reprend ses prix, heure par heure (heures creuses, heures pleines, Tempo) par son interface v1 (`tariff`), sans lire ses réglages : la pièce en euros par jour empilés par période, le poêle face à la même chaleur à l’électricité à ses prix. Sans elle, le prix du kWh des Réglages. Tempo : l’interface v1 ne donne que la couleur du jour, les jours d’avant restent sans euros. Depuis la 1.0.0b11 (demande de Frank, 25 novembre), la version compacte est plus large que haute et se replie comme la carte de Confort : l’horloge à gauche ; à droite la phrase, les modes en deux rangées (ou, pour le poêle, Éteindre et le brasier ; « Flamme auto » en est parti en 1.1.0b4, il reste dans le volet) et une légende courte ; une petite barre en bas. Un appui sur la carte ou sur la barre déplie le reste : les onglets Argent · Conso · Confort de la pièce (ou les tiroirs du feu et des granulés), avec les chiffres du jour, et le bouton des réglages. Un appui sur l’horloge d’une pièce ouvre toujours son thermostat. Toutes les cartes à horloge ont en haut une lumière, comme celles de Confort : depuis la 1.2.0b13 (Frank, 30 novembre), orange quand la pièce chauffe ou que le poêle brûle, bleu sinon, rouge sur une alerte (avant : la couleur de son mode). Dans la liste de la carte maison, une pièce qui ne chauffe pas dit son mode (confort, éco, hors gel, boost) comme sa carte, et plus « au repos ». Avec le socle 1.24, la porte de l’accueil Hestia-FB prend l’icône « maison » par défaut ; son icône et sa couleur propres demandent un petit ajout au socle (1.25), à faire avant la 1.0.0.

**Le bilan** (1.2.0b1, `engine/bilan.py`, maquette validée par Frank le 29 novembre). Sur la carte maison, la maison reçoit une note sur 100 et une lettre (A dès 85, B dès 70, C dès 55, D dès 40, sinon E, comme Confort), sur Jour (hier), Semaine ou Mois. Six tuiles sont notées de A à G :

| Tuile | Ce qu’elle compte | A | G |
| --- | --- | --- | --- |
| Efficacité (×2) | kWh d’énergie primaire par m² sur une année de degrés-jours normale (électricité ×1,9, granulés ×1), sur 14 jours, « façon DPE » estimée, jamais appelée DPE | < 70 | ≥ 420 |
| Isolation | W perdus par m² et par degré d’écart avec dehors, sur 14 jours | < 0,6 | ≥ 3 |
| Inertie | heures pour perdre 1 °C sans chauffage, à 15 °C d’écart, sur 14 jours | ≥ 8 | < 1 |
| Confort tenu | part des heures à 0,5 °C de la consigne (hors gel exclu) | ≥ 95 % | < 50 % |
| Coût (×2) | € par m² sur une année normale | < 5 | ≥ 26 |
| Réglages | 100 moins 300 fois la part des heures de chauffe perdues (plus de 1 °C au-dessus de la consigne, fenêtre ouverte) | ≥ 95 | < 50 |

La note pèse chaque lettre (A = 100 … G = 10). Une tuile sans ce qu’il lui faut (surface, prix, heures) n’a pas de lettre et ne compte pas. La maison est notée à partir de 7 jours connus et de 3 tuiles notées. Viennent ensuite les pièces, classées par confort tenu, puis au plus trois conseils, chacun avec son gain en euros par mois quand il en a un (dépassement de consigne, fenêtre ouverte en chauffe, pièce en retard le matin, radiateurs face au poêle). Les conseils restent sur la carte, sans notification (choix de Frank). Chaque carte pièce porte sa note de la semaine à côté de l’image d’état ; un appui ouvre son onglet « Bilan » (consigne tenue, mise en chauffe, chauffe pour rien notées ; sa part du coût, estimée d’après son temps de chauffe, sans lettre). Les degrés-jours d’une année se règlent dans Réglages ; la surface chauffée vient de la fiche « Ma maison » (Réglages seulement quand la fiche ne la dit pas).

**La carte maison plus simple** (1.2.0b7, maquette validée par Frank le 29 novembre : « incompréhensible », « à quoi correspond les 100 % ? », l’inertie deux fois). Chaque chiffre une seule fois. En haut, trois tuiles : la maison, dehors, le coût du jour (et ce que le poêle a fait gagner) ; la section « Aujourd’hui » est partie. Chaque pièce dit le mode de son thermostat dans sa pastille (« poêle · hors gel », « poêle · boost · flamme 3 », « confort · chauffe »), plus de barre de demande. Le bilan montre quatre tuiles : Énergie (efficacité), Coût, Murs et fenêtres (l’isolation, avec l’inertie en phrase), Chauffe pour rien (les heures à plus de 1 °C au-dessus de la consigne en chauffe, par jour). Le confort tenu et l’inertie comptent toujours dans la note, sans tuile. Sous la note, une phrase sur les pièces trop froides ou trop chaudes ; puis « Chaque pièce » en mots, depuis la 1.2.0b11 (Frank : « complètement inutiles… elle se contredit ») seulement ce qui coûte : « trop froide 1 h par jour, surtout le matin » (plus de 0,5 °C sous sa consigne), « son radiateur (ou le poêle, pour sa pièce) a chauffé 2 h par jour alors que la pièce avait déjà 1 °C de trop » (`reglages.trop_h`), sinon « rien à signaler », à partir d’un quart d’heure par jour. Jamais « trop chaud » face à la consigne de la pièce : une chambre en éco le jour chauffée par le poêle, c’est voulu. « À froid égal » rejoint « Votre maison en chiffres », repliée, sans l’inertie. Le graphe des 30 derniers jours ne change pas. Les conseils disent qui chauffe et quoi changer. La carte du poêle ne change pas : son mode se voit sur la roue.

**La carte maison refaite** (1.2.0b13, maquette validée par Frank le 30 novembre : « trop abstrait, trop d’infos… revoir la carte de A à Z »). La face répond à trois questions, sans phrase d’explication :
- *Est-ce que la maison est bien ?* La phrase de ce qui chauffe, puis « La maison est à 20,6 °C. », la nuit et le prochain changement ; chaque pièce avec la pastille de son mode, sa température, sa consigne et sa pente.
- *Combien ça coûte ?* Le coût d’aujourd’hui jusqu’à maintenant, poêle et électrique, et une phrase face à hier à froid égal (`froid_egal.vs_hier`). Le gaz ou l’électricité estimés au froid restent sur une ligne.
- *Quelque chose à faire ?* Au plus deux conseils, ceux des 7 derniers jours, seulement s’il y a vraiment quelque chose à faire ; sinon « Rien à faire, tout va bien. »

**Bandeau et coût modernisés** (1.2.0b20, maquette validée par Frank le 3 décembre : « moins sexy… mettre en plus gros la température moyenne… la note de la semaine… un joli graphique »). Le bandeau montre la température moyenne de la maison en très gros avec la pente moyenne des pièces, la note de la semaine dans un anneau (`bilan.maison.semaine.note`), ce qui chauffe, et des pastilles : la nuit, les deux prochains changements. « Combien ça coûte » devient un anneau du jour (poêle et électrique, total au centre, écart à froid égal avec hier), puis les barres des 7 derniers jours ; celle d’aujourd’hui porte un trait pour hier à la même heure (`hier_meme_heure`, `house_stats.same_time` : les kWh et les kilos heure par heure du jour gardé, `kwh_h` et `kg_h`, sinon les minutes de chauffe).

**Disposée comme Énergie** (1.6.0, demande de Frank du 29 décembre : « la même disposition à gauche et ce qu’il y a à faire juste à droite », cercle « Heures de chauffe » choisi sur maquette). Elle remplace le bandeau et l’anneau du coût. En haut : le cercle de 24 heures (une barre par heure : vers l’extérieur les kilos du poêle, sinon le gaz, sinon l’électricité ; vers le centre les kWh des radiateurs, chacun à son échelle ; en gris les heures à venir, comme hier), la température de la maison au centre ; à côté, une seule chose à faire (`_advice`), dans cet ordre : alarme du poêle, question de Hestia, brasier à nettoyer, sécurité de Hestia (jamais un thermostat simplement éteint), alerte puis souci du poêle, conseil des 7 derniers jours (`court` et `ligne`, avec son gain face au coût des 30 jours), sinon « Rien à faire » ; puis les chiffres du jour et la note de la semaine. Dessous, trois panneaux : les pièces, aujourd’hui (face à hier à la même heure, temps de chauffe par pièce), les 7 derniers jours. Les volets repliés ne changent pas. Trois colonnes dès 1 150 px, deux dès 680 px, une seule en dessous.

**« Ma maison »** (1.2.0b22, choix de Frank du 3 décembre : « le socle commun est une base, chaque brique vient puiser si nécessaire, mais on supprime pas ses autres ressources »). Chauffage lit la fiche du hub par `socle.async_home` au démarrage et à chaque changement (`SIGNAL_HOME`, `home_sheet.py`), jamais ne l’écrit, et rien de ses réglages n’est retiré (`engine/home.py`). Il y prend la surface chauffée quand Réglages n’en a pas ; l’époque, le type, le vitrage et les travaux pour un repère de pertes (W par m² et par degré) ; les murs pour un repère d’inertie ; le chauffage principal et l’appoint pour nommer ce qu’il ne mesure pas (chaudière gaz, fioul, bois, pompe à chaleur) et signaler un poêle à granulés dit mais pas trouvé. « Isoler les combles » s’ajoute aux conseils quand la maison perd 25 % de plus que son repère, combles non refaits, hors appartement. Avec le socle 1.26, il lit aussi le DPE connu (comparé à la lettre d’efficacité du Bilan, chauffage seul), la ventilation et l’ancienneté des travaux (qui affinent le repère de pertes). Il ne lit ni l’eau chaude, ni les habitants, ni l’occupation (pas encore).

**Pièces ouvertes et doublons** (1.2.0b26, choix de Frank du 3 décembre : « chauffage doit prendre en compte les pièces ouvertes », « nettoyer leur propre fiche pour enlever les doublons »). Avec le socle 1.27, Chauffage lit les espaces de la fiche (`spaces`, une pièce « ouverte sur » une autre) par pièce Home Assistant. Une pièce ouverte sur celle du poêle (une cuisine ouverte sur le salon) compte, dans « Ce que le poêle chauffe », comme la pièce du poêle tant que Hestia ne l’a pas apprise : poids plein, même niveau, « Beaucoup ». Ce que Hestia apprend ensuite passe devant. La surface chauffée de la fiche passe désormais avant celle de Réglages : quand la fiche la dit, Réglages la montre sans champ, avec un lien vers Ma maison ; le champ de Réglages ne sert plus que de repli quand la fiche ne dit rien, et une valeur déjà gardée n’est pas effacée.

**Moins de réglages** (1.6.5b1, choix de Frank du 30 décembre : « alléger les réglages et puiser depuis Ma maison, si un réglage est utilisé, l’indiquer »). En bas de Réglages, « Lu dans « Ma maison » » montre, sans rien y changer, chaque réponse que le code lit (`engine/home.py`), sa valeur et à quoi elle sert, sous la même forme que Confort ; un poêle à granulés dit dans la fiche mais pas trouvé se signale dans « Ce qui chauffe chez vous ». La surface chauffée ne se demande plus que dans « Ma maison » ; celle déjà donnée dans Réglages compte tant que la fiche ne dit rien. Deux interrupteurs ne changeaient rien et disparaissent : les types de chauffage de « Ce qui chauffe chez vous » (seule reste la page du poêle, montrée ou non) et Hestia Énergie dans Extensions. Un réglage se montre seulement quand il sert : la température de la maison avec un poêle, le froid d’une année avec une surface, la puissance d’un appareil dont le thermostat ne dit pas sa demande, le poids d’un sac sans Suivi Stock Pellet, et dans Poêle › Avancé les chiffres du choix d’aujourd’hui (flamme automatique, ventilation par Hestia, poêle conduit par Hestia ou essai à blanc, prise). Un chiffre déjà changé se montre toujours, et les sécurités aussi. Rien d’enregistré n’est effacé. Chaque réglage dit à quoi il sert ; `tests/test_reglages_utiles.py` vérifie que chacun est lu par le code.

Puis trois volets repliés : les 30 derniers jours (le graphe, inchangé), le **Bilan** et **Votre maison**. Le Bilan a les onglets Hier, 7 jours, 30 jours, sa note et quatre pavés qui suivent tous l’onglet (`house_period`) : ce que ça a coûté (et l’écart avec la période d’avant à froid égal, `cout.vs_avant`), qui a chauffé (heures de poêle et de radiateurs, `qui` ; sans poêle, les pièces), trop froid (`confort.froid_h`, les pièces), radiateurs pour rien (`reglages.trop_h`, les pièces). **La pièce du poêle n’entre ni dans « trop froid », ni dans « pour rien », ni dans les conseils** : le poêle se règle sur sa propre sonde, le comparer à celle de la pièce ne voulait rien dire. Le conseil « laisser le poêle faire plus » est parti. La note ne compte plus que ce qui se montre : le coût (double), trop froid, pour rien et les murs ; elle vient avec deux de ces lettres. Votre maison dit en trois phrases comment elle garde sa chaleur (l’inertie), la part du poêle (ou du gaz) dans la saison et ses murs (lettre et watts par degré). Partis de la face : les trois tuiles du haut, la barre des kW, le tableau « À froid égal », les chiffres par an, le besoin par degré-jour, la montée en température, le temps de chauffe, les heures creuses et la liste « Chaque pièce ». Une maison sans poêle a la même carte, sans ce qui parle du poêle.

Depuis la 1.2.0b11 (demande de Frank), chaque ligne de la carte maison montre sous sa température la pente de son thermostat (`pente`, °C par heure, celle de Versatile Thermostat) : « ↗ +0,4 °C/h », « ↘ −0,2 °C/h », ou « → stable » sous 0,05 °C/h.

**Les appuis** (1.2.0b7, demande de Frank : « choisir les actions comme dans Weather »). Sur la carte maison, la carte du poêle et la carte d’une pièce, « Fonctionnalités » propose l’appui court (`tap_action`) et l’appui long (`hold_action`, une demi-seconde ; Maj + Entrée au clavier) : `volet` (déplier la carte compacte), `thermostat` (sa fenêtre dans Home Assistant ; pour le poêle, son thermostat), `page` (sa page dans l’onglet Chauffage), `boost` (passer en Boost, puis revenir au mode d’avant, ou Confort ; comme un bouton de mode, envoyé depuis le navigateur, jamais à un thermostat recopié), `none`. La carte maison n’a que `page` et `none`. Par défaut : appui court comme avant (déplier la carte compacte, le thermostat pour une pièce, rien sinon), appui long sur la page. Un appui sur un bouton, un onglet ou une heure de l’horloge reste le sien.

**Allumer et Éteindre** (1.2.0b8, Frank, 29 novembre : « le bouton ne répond pas »). Les deux boutons de la carte du poêle passent par Hestia (commande `hestia_heating/poele_bouton`), qui reprend l’ordre du profil dans sa propre vue (jamais celui du navigateur), l’envoie au nom de la personne qui appuie, et écoute pendant l’envoi ce que l’intégration du poêle écrit dans le journal (ses avertissements et ses erreurs). Agua IOT, par exemple, écrit un refus du cloud (« Error while request device writing ») sans le renvoyer : la carte l’affiche sous les boutons. Si le poêle n’a pas changé d’état 2 min 30 après, la carte le dit aussi. Toujours refusé pour un poêle recopié. Avec une intégration plus ancienne que la carte, l’ordre part directement, comme avant.

**Après un redémarrage** (1.2.0b9, Frank, 29 novembre : « ça l’a coupé tout seul »). Le thermostat que Versatile Thermostat recharge (éteint un instant, puis de retour en boost) ne compte pas comme un nouveau passage en boost. Dans les 3 minutes après le démarrage de Home Assistant, Hestia ne verrouille rien : il note seulement la raison dans le journal du poêle. Un poêle qui ne répond pas encore à son cloud fait attendre un passage en boost jusqu’à 10 minutes ; il n’est jugé muet qu’après 15 minutes (`muet_min`).

## Ce qu’elle publie

Peu d’entités, aux identifiants stables (`<entrée>_<clé>`, jamais changés ensuite sauf majeur avec migration), et une interface Python versionnée pour les autres briques.

| Entité | Clé stable | Valeurs |
| --- | --- | --- |
| État de la maison | `maison_etat` | repos, chauffe, rafraîchit ; en attributs : les sources en marche |
| Pièce en chauffe (une par pièce) | `piece_<id de la pièce HA>_en_chauffe` | oui / non |
| Pièce chauffée par le poêle (une par pièce, avec un poêle, 1.4.0b1) | `piece_<id de la pièce HA>_poele_chauffe` | oui quand le poêle brûle et chauffe cette pièce (la sienne, ou une qu’il chauffe par la maison) ; pour l’« entité de perturbation » de SmartPI |
| État du poêle | `poele_etat` | éteint, allumage, chauffe, extinction, nettoyage, alarme, inconnu |
| Flamme du poêle | `poele_flamme` | 1 à 5 (selon le profil) ; en attribut la flamme demandée par le thermostat |
| Alarme du poêle | `poele_alarme` | oui / non, avec le texte du poêle |
| Granulés | `poele_granules_jours` | jours restants au rythme de la saison |
| Granulés brûlés | `poele_granules_brules` | kilos brûlés depuis l’installation, jamais remis à zéro (pour la page Énergie) |
| Énergie du poêle | `poele_energie` | kWh utiles de ces granulés, à déclarer dans la page Énergie |
| Brasier | `poele_brasier` | kilos brûlés depuis le dernier nettoyage |
| Brasier à nettoyer | `poele_brasier_a_nettoyer` | oui au-delà du seuil, inconnu tant qu’aucun nettoyage n’a été dit |
| Prochain confort (une par thermostat d’un planning Hestia, 1.2.0b23) | `prochain_confort_<thermostat>` | l’heure du prochain passage en confort ou en boost ; en attributs : `planning`, `niveau`, `preset`, et `pourquoi` quand elle est vide |

**Prochain confort, pour un outil de préchauffe (1.2.0b23).** Intelligent Heating Pilot (IHP) apprend combien de temps une pièce met à chauffer et allume plus tôt pour qu’elle soit chaude à l’heure. Il lisait l’heure dans un planning Scheduler ; avec les plannings Hestia, il la lit dans ce capteur, sa « source de réveil ». Le capteur donne l’heure où le planning remonte en confort ou en boost depuis éco ou hors gel (pas le passage de boost à confort, déjà chaud), sur les trois jours qui viennent. Il n’est rempli que si Hestia envoie lui-même ce changement : planning actif, « Hestia change son mode » allumé, thermostat non recopié et pas tenu par un planning Scheduler allumé ; sinon il est vide et `pourquoi` dit la raison. Il ne fait rien d’autre : Hestia ne change rien à ses plannings ni à ses envois, et un confort mis en avance par IHP n’est pas défait, puisque Hestia n’envoie qu’au moment de chaque changement. Réglage d’IHP : « Entités Scheduler » vide, ce capteur en source de réveil, préréglage cible « comfort ».

**`hass.data["hestia_heating_api"]`, version 1 :**

- `sources()` : chaque source de chaleur ou de froid, avec `id` stable, `nom`, `type` (radiateur, poele, clim, pac, autre), `piece`, `etat` (chauffe, rafraichit, repos, arret, inconnu), `puissance_w`, `demande_pct`, et ses compteurs connus (`energie_stat`, `granules_stat`).
- `maison()` : l’état de la maison en une phrase et ses chiffres.
- `add_listener(update, brick="hestia_energy")` : prévenir une brique abonnée, qui apparaît alors « reliée » des deux côtés.

Dans la version 1, une méthode s’ajoute, ne se renomme ni ne se retire. Le contrat est décrit dans [technique.md](technique.md) et dans le tableau des interfaces d’`ECOSYSTEME.md`.

**Les diagnostics** (1.2.0b33). « Télécharger les diagnostics », sur l’intégration dans Home Assistant, donne en un fichier à joindre à une issue : la version, les réglages (sans les prix, le lieu, le téléphone, la surface ni les plannings), les thermostats et le poêle trouvés (leurs entités et leur profil), le mode du pilote et ses 30 dernières lignes de journal, la surveillance, le nombre de plannings et leur état, la durée du dernier calcul. Ni nom de planning, ni heure, ni relevé de compteur. Chaque entité a aussi son icône (`icons.json`), qui suit son état.

## Le profil de poêle

Un profil est un fichier de données par intégration, sans code : il dit où trouver chaque rôle sur l’appareil du poêle et comment traduire ses mots. La lecture se sert des rôles de lecture ; le pilote utilise aussi `thermostat`, `flamme` et la limite d’ordres par jour ; le pilote entier, le rôle `ventilation` et les `ordres`. Les textes ci-dessous ont été relevés sur un poêle Micronova par Agua IOT, en français (« Éteindre » est le poêle éteint), avec les mots anglais du même poêle.

```json
{
  "profil": "micronova_agua_iot",
  "nom": "Micronova Agua IOT",
  "integration": "aguaiot",
  "lien": "https://github.com/vincentwolsink/home_assistant_micronova_agua_iot",
  "roles": {
    "thermostat": {"domaine": "climate", "principal": true},
    "etat": {"domaine": "sensor", "fin": "_status"},
    "alarme": {"domaine": "sensor", "fin": "_alarm"},
    "fumees": {"domaine": "sensor", "fin": "_smoke_temperature"},
    "air": {"domaine": "sensor", "fin": "_air_temperature"},
    "flamme": {"domaine": "number", "fin": "_power", "min": 1, "max": 5},
    "flamme_reelle": {"domaine": "sensor", "fin": "_real_power"},
    "ecritures": {"domaine": "sensor", "fin": "_eeprom_writes_today"},
    "eco_stop": {"domaine": "switch", "fin": "_eco_stop"},
    "ventilation": {"domaine": "climate", "fin": "_vent_front"}
  },
  "etats": {
    "eteint": ["Off", "Éteindre", "Stand-by", "Standby"],
    "allumage": ["Allumage", "Commencez", "En attente de flamme", "Starting", "Ignition", "Waiting for flame"],
    "chauffe": ["On", "Work", "Working"],
    "nettoyage": ["Nettoyage", "Cleaning"],
    "extinction": ["Extinction", "Final cleaning", "Shutdown"],
    "alarme": ["ALARM", "MEM. ALARM", "Alarm"]
  },
  "alarme_ok": ["OK", "0", "None", "Aucune"],
  "limites": {"ecritures_par_jour": 20, "option_ecritures": "max_eeprom_writes_per_day", "cloud": true},
  "debits": {"allumage": 1.2, "flammes": [0.55, 0.81, 1.07, 1.34, 1.60]},
  "ordres": {
    "allumer": {"role": "thermostat", "service": "climate.set_hvac_mode", "donnees": {"hvac_mode": "heat"}},
    "eteindre": {"role": "thermostat", "service": "climate.set_hvac_mode", "donnees": {"hvac_mode": "off"}},
    "allume_si": {"role": "thermostat", "etat": "heat"},
    "recharger": true,
    "reglages": [
      {"nom": "Consigne interne à 28 °C", "role": "thermostat", "attribut": "temperature", "valeur": 28,
       "service": "climate.set_temperature", "donnees": {"temperature": 28}},
      {"nom": "ECO Stop", "role": "eco_stop", "valeur": "on", "service": "switch.turn_on"},
      {"nom": "Ventilation en AUTO", "role": "ventilation", "attribut": "fan_mode", "valeur": "AUTO",
       "service": "climate.set_fan_mode", "donnees": {"fan_mode": "AUTO"}, "reserve": 6}
    ]
  }
}
```

`ordres` (0.7) dit comment le pilote entier parle au poêle : le service qui l’allume et celui qui l’éteint, ce qui dit qu’il a pris l’ordre d’allumage (ici, le thermostat interne du poêle en « chauffe »), si son intégration peut être rechargée, et les réglages envoyés avant un démarrage, chacun seulement s’il a changé (`reserve` : seulement s’il reste plus d’ordres que ce nombre). Un profil sans `ordres` ne peut pas être conduit entier : Hestia le dit et n’envoie rien.

Un texte inconnu reste affiché tel quel et marqué « à traduire », jamais deviné. `Stand-by` est rangé avec « éteint » : la page dit « en veille, il repartira seul ».

Depuis la 0.5, le profil dit où lire le plafond d’ordres (`option_ecritures`) ; depuis la 0.6, les débits de granulés (`debits`) ; depuis la 0.7, comment allumer et éteindre le poêle (`ordres`). La flamme réelle n’est lue que poêle en feu : sur ce poêle, elle vaut 1 poêle éteint.

## Le poêle : la base de sa gestion

Écrit le 22 novembre 2026 d’après le fonctionnement complet du poêle de la maison de référence : un poêle à granulés Micronova de 7 kW, par le cloud Agua IOT, piloté depuis l’automne par des automatisations Home Assistant et un Versatile Thermostat. Ce document de référence reste hors du dépôt, car il contient les entités de la maison. On en garde ici les règles, les chiffres et leurs raisons. C’est la base de la gestion des poêles dans la brique : le pilote de Hestia les reprend une à une, et un autre poêle les reçoit par son profil.

**Presque chaque règle vient d’un incident vécu.** Avant d’en simplifier une, lire sa raison (colonne « Pourquoi »).

### Les principes

Quatre règles de la maison de référence, dont tout le reste découle :

1. **Le poêle est le chauffage principal, l’électrique est un tampon.** Le kWh utile du poêle coûte 2 à 2,6 fois moins cher.
2. **Le poêle ne se rallume jamais seul.** Une extinction impose un cycle d’environ 20 minutes, et chaque allumage use la bougie d’allumage. Un seul organe envoie l’ordre d’allumage.
3. **Un démarrage automatique par jour, par le planning.** Les suivants sont des gestes de la personne (le bouton Allumer).
4. **Chauffer longtemps, au bon moment** : mieux vaut une flamme basse qui dure que des marches et des arrêts.

Et des règles de conception, valables pour toute la brique :

- **Le thermostat décide combien chauffer, Hestia règle la flamme.** Le poêle n’est qu’un exécutant.
- **Mieux vaut une absence qu’un zéro trompeur.** Un capteur muet ne s’affiche pas « 0 » : il ne s’affiche pas, ou il dit « on ne sait pas ».
- **La page montre l’exception.** Au repos, aucune alerte ; hors saison, ni bilan ni conseil.
- **Une seule définition de chaque chose** : la famille « il brûle » (allumage, chauffe, nettoyage) et l’escalier de flamme sont écrits une fois, et servent au pilote comme à l’affichage.
- **Ce qui dépend du foyer est un réglage avec une valeur par défaut**, jamais une constante (voir « Les réglages »). La physique reste fixe.

### Ce qu’il faut savoir du poêle

| Piège | Ce que Hestia en fait | Pourquoi |
| --- | --- | --- |
| La flamme réelle vaut 1 même poêle éteint | « Il chauffe » se lit sur l’état, jamais sur la flamme. Poêle éteint, la page ne montre jamais « 1 sur 5 » : la flamme visée, en pâle, ou rien | relevé sur le poêle d’essai |
| Les alarmes s’écrivent en majuscules (`ALARM`, `MEM. ALARM`) | le profil les liste telles quelles | une automatisation qui cherchait `alarm` ne se déclenchait jamais |
| Une alarme fantôme juste après l’allumage, environ une minute | une alarme compte quand elle tient 2 minutes (le relevé passe chaque minute : 30 s ne filtreraient rien) | une ancienne alarme renvoyée par le cloud après l’allumage |
| Le cloud a environ une minute de retard | un ordre à la fois ; on attend d’en voir l’effet avant de redécider ; un démarrage en cours n’est jamais relancé parce que le poêle « n’a pas encore l’air allumé » | un double démarrage a reposé la question de saison douce et éteint le poêle 15 min plus tard |
| La mémoire du poêle n’accepte qu’un nombre d’ordres par jour (voir plus bas) | Hestia lit ce plafond, n’envoie jamais un ordre qui ne change rien, et garde une réserve | quota épuisé en fin de matinée, flamme bloquée à 4 pour une demande de 0 % |
| Le cloud peut refuser un ordre sans le dire : les états gardent leurs dernières valeurs, le poêle ne démarre pas | contrôle d’allumage, avec rechargement de l’intégration et seconde tentative | deux allumages refusés ; recharger l’intégration a suffi |
| Au démarrage de Home Assistant, l’intégration du poêle peut ne pas être chargée pendant quelques minutes | tout ce qui agit au démarrage attend que l’état du poêle soit connu | fausse alerte d’extinction sur un poêle « indisponible » |
| Au redémarrage, Versatile Thermostat passe parfois par « éteint », ou restaure « éteint » alors que le poêle brûle ; son préréglage passe par « vide » | une transition depuis « indisponible », « inconnu », « éteint » ou un préréglage vide n’est jamais une demande d’arrêt ; Hestia resynchronise (voir « Démarrer ») | deux heures sans pilotage après un redémarrage, le bouton Éteindre sans effet |

**Le plafond d’ordres** (intégration Agua IOT 2.3 et suivantes) : réglable dans les options de l’intégration (`max_eeprom_writes_per_day`, 20 par défaut), remis à zéro à minuit, heure locale. Les tentatives ratées comptent ; la flamme, la ventilation et la consigne comptent ; l’ordre d’arrêt ne compte pas. Plafond atteint : plus aucun réglage ne passe avant minuit, sans erreur visible. Hestia lit ce plafond dans les options de l’entrée de l’intégration (le profil ne donne que la valeur par défaut) et le nombre d’ordres du jour sur le compteur de l’intégration. Depuis la 1.2.0b10 (Frank, 29 novembre : « on peut aller jusqu’à la limite pour la flamme et le ventilo, et déborder exceptionnellement pour éteindre le poêle, mais il faut l’indiquer »), la flamme et la ventilation vont jusqu’au plafond (réserve `garde`, 0 par défaut, réglable jusqu’à 10). Avec la ventilation par Hestia, la flamme garde le dernier ordre pour que la ventilation la suive. L’arrêt n’est jamais retenu par le plafond : au-delà, Hestia l’écrit dans le journal et envoie une notification « Poêle éteint au-delà du plafond ». Les réglages envoyés avant un démarrage gardent leur propre réserve (celle du profil). Avant la 1.2.0b10, 4 ordres gardés pour l’éteindre, 6 avant la ventilation.

### Le montage, à ne pas défaire

- **La consigne interne du poêle est gardée assez haute (28 °C), et son ECO Stop reste actif.** Sa sonde, posée près du poêle, n’atteint pas cette consigne pendant une chauffe normale, donc il ne se bride pas et ne se met pas en veille de lui-même : il applique la flamme qu’on lui envoie. Cette consigne est réaffirmée à chaque allumage, seulement si elle a changé (quota). *Pourquoi 28 °C : à 25 °C (jusqu’à la 1.0.0b8), la sonde d’un poêle y arrivait en 40 minutes à la flamme 5, la pièce encore à 21 °C (25 novembre). Le poêle se mettait alors seul en flamme 1, quelle que soit la flamme demandée, et remontait dès que sa sonde redescendait d’un demi-degré : la flamme et la ventilation faisaient le yoyo, et l’ÉCO Stop (5 minutes au-dessus) pouvait l’éteindre. 30 °C ont paru trop hauts à Frank : c’est aussi la sécurité du poêle quand Home Assistant ne tourne pas. Elle se règle donc à côté de l’ÉCO Stop, avec un avertissement, et se monte par petits pas seulement si le poêle se bride.* La phrase du poêle le dit quand il se bride quand même (« se bride lui-même en flamme 1 : sa sonde lit 25 °C pour 25 °C réglés dans le poêle ») : flamme réelle plus basse que la flamme réglée, sa sonde à moins d’un demi-degré de sa consigne, en chauffe.
- **Deux filets indépendants** : ECO Stop côté poêle (il survit à une panne de Home Assistant), la sécurité surchauffe à 28 °C côté Home Assistant.
- **La ventilation est en AUTO**, réglée une fois au démarrage : la régler à chaque variation des fumées vidait le quota. L’autre choix, dans Réglages (mode Entier et son simulateur) : **flamme + 1**, au plus 5, et au plus bas tant que les fumées sont sous 110 °C. Chaque changement coûte alors un ordre : au plus un toutes les 10 minutes, jusqu’au plafond du jour ; la flamme garde le dernier ordre pour que la ventilation la suive (1.2.0b10, Frank, 29 novembre : flamme 3 et ventilation 5, « il faut que la ventilation suive la flamme sinon cela casse tout ») ; rien n’est réglé avant le démarrage. La flamme qui compte est la flamme réglée (un creux d’un instant coûterait un ordre), sauf quand le poêle se bride lui-même (1.0.1b4) : il brûle alors en flamme 1 tant que sa sonde reste à sa température, et la ventilation suit la flamme qu’il a vraiment. *Pourquoi : le 26 novembre, flamme 1 et ventilation à 5 pendant que le poêle se bridait.*

Hestia lit ce montage et le signale s’il change (consigne interne plus basse, ECO Stop coupé). Elle ne le règle qu’au démarrage, le jour où c’est elle qui démarre le poêle.

### Le thermostat pilote

Un Versatile Thermostat dont la sonde est dans la pièce du poêle. Il ne commande pas le poêle : il dit combien chauffer.

- **Sa demande** (`power_percent`, 0 à 100 %) donne la flamme.
- **Son préréglage** : boost = chauffer, hors gel = arrêter. Le planning ne change que le préréglage, jamais le mode.
- **Son état « éteint » est un verrou** : rien ne démarre, et Hestia le dit (« Le poêle n’est pas lancé : son thermostat est éteint »). Rallumer le thermostat suffit : la demande reprend quand il est en chauffe depuis 10 s. C’est aussi ce verrou qui rend les coupures effectives (elles éteignent le thermostat). En début de saison, il faut allumer ce thermostat en mode Chauffe : Hestia le rappelle. *Pourquoi : un thermostat resté éteint depuis l’été a laissé un boost allumer le poêle sans demande à suivre, flamme bloquée à 2.*
- **Sa température lissée** (attribut `ema_temp`, sinon la température) sert à la flamme ; **sa pente** (°C par heure) à l’anticipation et à l’heure d’arrivée ; **sa température en direct** à l’affichage, jamais le dernier point d’une courbe.
- Son interrupteur sous-jacent ne pilote rien (il suit l’état du poêle pour que le thermostat affiche « Chauffe » juste). **Son compteur d’énergie est donc faux pour le poêle** : l’énergie du poêle se calcule sur les kilos de granulés.
- Sa puissance (`device_power`) est une puissance de chaleur : jamais à additionner aux kWh électriques.

### Démarrer

**Déclenché** par le passage du préréglage en boost, ou par le thermostat en chauffe depuis 10 s avec le préréglage boost (la reprise après le verrou). **Conditions** : la gestion automatique du poêle est allumée, le préréglage est boost, le poêle est éteint. **Un seul démarrage à la fois** : un second déclenchement pendant un démarrage en cours (jusqu’à environ 7 min avec la relance) est ignoré, c’est voulu.

Puis la première raison vraie :

| Cas | Ce que fait Hestia |
| --- | --- |
| thermostat éteint | rien, et le dit |
| pièce du poêle au-dessus de 28 °C | éteint le thermostat, prévient |
| brasier à nettoyer | éteint le thermostat, prévient, avec le bouton « J’ai nettoyé » ; le bouton « Allumer » de la carte ne fait rien non plus (« Nettoyer avant d’allumer », refusé aussi par l’intégration, 1.2.0b15) |
| poêle muet ou en alarme | éteint le thermostat, prévient, avec l’état et l’alarme |
| la maison est assez chaude | refuse et le dit ; le préréglage reste boost : le poêle partira au prochain passage en boost |
| le boost du planning finit dans moins de 45 minutes (1.2.0b24) | refuse et le dit : le poêle passerait ce temps à s’allumer ; réglable dans Avancé, 0 pour toujours allumer |
| sinon | démarre |

*Corrigé le 22 novembre* : l’ancienne ligne disait « le poêle partira dès que l’écart se creusera ». Rien dans la maison de référence ne relance le démarrage quand l’écart se creuse, et c’est voulu (le poêle ne se rallume jamais seul) : seul un nouveau passage en boost le relance. Hestia fait de même.

**Hestia ne démarre pas le poêle plus de 3 fois par jour** (une garde de Hestia : au-delà, c’est un geste de la personne). Un démarrage refusé, une question et ses réponses, chaque ordre et son résultat sont écrits dans le journal du jour.

**La maison a besoin du poêle** quand, avec `c` la température de la maison et `t` la consigne du thermostat du poêle : `t − c > 1 °C`, ou, en boost, `c < t`. La température de la maison est la moyenne des sondes choisies (par défaut les pièces chauffées ; une pièce non chauffée et fermée n’y est pas). En boost, le poêle continue tant que cette moyenne est sous la consigne : il chauffe la maison **par sa pièce**, qui peut monter bien au-dessus de la sienne (point ouvert n° 2).

**Saison douce** : la maison sous 18 °C, le démarrage est permis ; au-dessus de 19 °C, c’est la saison douce ; entre les deux, l’état d’avant. Depuis la 1.1.0b8 (Frank, 27 novembre : « se baser uniquement sur la température au moment de la bascule c’est un peu léger », « il faut également penser à la température en fin de planning boost »), la saison douce juge du besoin (`engine/mild.py`) : la pièce du poêle est prolongée jusqu’à la fin du boost du planning (3 heures sans planning), sans le poêle, heure par heure vers la température dehors prévue par Hestia Weather, au rythme où elle a refroidi ces 90 minutes à 3 heures, poêle éteint (relevés gardés toutes les 10 minutes ; sinon 4 % de l’écart avec dehors par heure). Elle finirait 1,5 °C ou plus sous la consigne (ou y est déjà) : allumage sans question. À 0,5 °C ou moins : pas d’allumage, dit sur la carte et le téléphone (« Pas besoin du poêle »), sans verrou. Entre les deux : la question, deux réponses, Oui et Non, et 15 minutes pour répondre. Non, le préréglage qui quitte boost ou le thermostat éteint valent « non » (Non remet hors gel). Sans réponse : le boost reste et Hestia **surveille** (« veille ») ; avant la 1.1.0b8, hors gel. En veille, jusqu’à 45 minutes de la fin du boost, chaque regard prolonge de nouveau la pièce : si elle finirait 1,5 °C sous la consigne, Hestia allume (une fois, avec les mêmes refus que le passage en boost). Les deux écarts se règlent dans Avancé. Une question restée orpheline (Home Assistant redémarré pendant l’attente) est effacée. La question est aussi sur la carte du poêle, avec ses boutons.

**Allumer** :

1. Les réglages du poêle, chacun envoyé seulement s’il a changé : consigne interne, ECO Stop, ventilation AUTO (seulement s’il reste plus de 6 ordres).
2. 2 s plus tard, l’ordre d’allumage.
3. **Contrôle d’allumage** : le poêle doit passer en marche dans les 3 minutes. Sinon : recharger l’intégration du poêle, attendre 20 s, renvoyer l’ordre, attendre encore 3 minutes. Toujours rien : « l’ordre d’allumage n’est pas passé », en alerte sur la page et en notification. Le prochain succès l’efface.

**Après un redémarrage de Home Assistant** : 3 minutes après, une fois l’état du poêle connu (5 minutes au plus), si le poêle brûle et que son thermostat est éteint, Hestia remet le thermostat en chauffe et en boost, et le dit (« Poêle repris en main »). Aucun ordre n’est envoyé au poêle.

### La flamme

Dans tous les états où le poêle brûle (allumage, chauffe, nettoyage), sauf alarme ou surchauffe :

- **L’escalier** : demande ≥ 85 % → 5, ≥ 65 % → 4, ≥ 45 % → 3, sinon 2. La flamme du poêle tient tant qu’elle reste entre le palier de la demande − 7 points et celui de la demande + 7 points. *Pourquoi : cinq paliers et une marge, pour ne pas osciller autour d’un seuil.*
- **Plancher normal : 2.** Un poêle qui brûle longtemps en flamme 1 a trop d’air, brûle moins bien et encrasse plus par kilo. La flamme 1 est réservée au choix de la personne (« flamme au plus bas ») et à la pièce trop chaude Depuis la 1.2.0b14 (Frank, 30 novembre : « on est à 18 écritures par jour… enlever le palier 1, le mettre à la demande »), la pièce trop chaude ne donne plus que la flamme 2. La flamme 1 se demande (« Passer le poêle en flamme 1 ? », Oui / Non, sur le téléphone, la carte et la page du poêle), une fois par chauffe, seulement si la maison est à moins de 0,3 °C de la consigne du poêle (`flamme1_maison_c`) ; sans réponse en 15 minutes ou Non, flamme 2 jusqu’à l’arrêt. Sans question : l’interrupteur « flamme au plus bas », le thermostat en sécurité, ou la pièce 4 °C au-dessus de sa consigne (`flamme1_auto_c`).
- **Baisser en une fois** (1.2.0b14) : une baisse attend que la demande reste plus basse pendant 20 minutes (`baisser_min`, 0 : tout de suite), puis va droit au palier demandé. La pièce trop chaude baisse tout de suite. La ventilation « flamme + 1 » ne baisse qu’une fois la flamme posée depuis 15 minutes (`ventil_pose_min`). *Pourquoi : le 30 novembre, 5 → 4 → 3 → 2 → 1 en moins d’une heure, avec la ventilation à chaque fois : environ 10 écritures pour une soirée, sur 25 par jour.*
- **La pièce trop chaude, avec anticipation** (flamme 2 depuis la 1.2.0b14, la flamme 1 sur votre accord) : sur la température **lissée** `t` de la pièce, prolongée de 15 minutes sur sa pente quand elle monte (`t + max(pente, 0) × 0,25`), au-dessus de la consigne + 2 °C (réglable dans Réglages, « Pièce trop chaude », de 0,5 à 5 °C) ; ou la flamme déjà à 1 et `t` à la consigne ou au-dessus. Retour au palier normal sous la consigne. *Pourquoi : une pièce montée de plus de 3 °C en 35 minutes en flamme 3 ; et la température lissée, parce qu’une bouffée d’air chaud sur la sonde avait fait passer la flamme à 1 pendant 4 minutes, deux ordres perdus.*
- **La maison par la pièce du poêle** (1.2.0b3, Frank, 29 novembre : « la consigne du poêle ne concerne que le salon », la flamme baissait alors que la maison était à 19 °C) : la moyenne des pièces que le poêle chauffe (toutes les pièces chauffées sauf la sienne, moins celles décochées dans Poêle › Avancé, `poele_pieces_exclues` ; une pièce dont la consigne est sous 12 °C ou éteinte ne compte pas) est comparée à la **consigne du poêle**, comme l’arrêt compare la maison. 1 °C sous (`maison_ecart_c`) : flamme 3 au moins ; 2 °C sous (`maison_fort_c`) : flamme 4 au moins, quoi que demande le thermostat du poêle. La flamme 1 de la pièce trop chaude passe toujours avant : la pièce du poêle peut monter jusqu’à sa consigne + l’écart de « Pièce trop chaude » (son plafond), et la flamme y reste à 1 tant qu’elle est à moins de 0,5 °C de ce plafond. Jamais dès qu’une de ces pièces atteint la consigne du poêle (1.2.0b4 : la chaleur monte, la moyenne cachait une chambre de l’étage à 23 °C ; `stove_rooms` donne `max_c`). Avec la ventilation par Hestia, `maison_ventil_cran` crans de plus (1 par défaut, 0 à 2) tant que la pièce du poêle est à sa consigne. *Pourquoi la consigne du poêle et pas celle de chaque pièce : leurs radiateurs les tiennent déjà à leur consigne, la règle ne servirait jamais ; le poêle est là pour prendre le relais, moins cher.*
- **Ce que le poêle chauffe, appris** (1.2.0b6, Frank, 29 novembre : « on ne peut pas se baser sur les consignes actuelles », les chambres en éco le jour ; « on ne peut pas demander 21,5 dans le salon et avoir 21,5 dans la chambre P » ; la chaleur monte). Remplace la règle de la 1.2.0b3 et de la 1.2.0b4. `engine/reach.py` lit chaque nuit les 7 derniers jours du journal de la maison. Pour chaque pièce sauf celle du poêle, son radiateur à moins de 10 min dans l’heure et l’heure d’avant : son gain (montée moyenne d’une heure où le poêle a brûlé 45 min ou plus, l’heure d’avant aussi, moins celle d’une heure où il était éteint), « beaucoup » dès 0,6 °C/h, « un peu » dès 0,2 ; son écart (médiane de sa température moins celle de la pièce du poêle, après 3 heures de poêle) ; 6 heures au moins pour dire un chiffre. Le poids d’une pièce : gain ÷ 0,6, borné à 1 (0,5 tant qu’il n’est pas appris, écart −2 °C). La flamme (`pilot.house_need`) : pour chaque pièce, ce qu’elle peut attendre du poêle = consigne du poêle + son écart ; son manque = ce chiffre moins sa température prolongée d’une heure sur sa pente (montée seulement), borné de −1 à 4 °C ; la moyenne des manques pondérée par les poids : `maison_ecart_c` (0,5 °C) donne la flamme 3, `maison_fort_c` (1,5 °C) la flamme 4. Une pièce de poids 0,5 ou plus à plus de 1 °C au-dessus de ce qu’elle peut attendre : rien. Réglage `poele_maison` (Poêle › La flamme et la ventilation) : « non », « suggestion » (par défaut : le pilote garde sa flamme, `pour_maison.suggestion` et une ligne au journal à chaque changement), « oui » (la flamme et la ventilation + 1 cran).
- **Baisser tout de suite, monter au plus une fois par demi-heure** après le dernier changement de flamme (par qui que ce soit), sauf deux paliers d’écart ou la flamme au plus bas choisie.
- **Rien à changer, rien envoyé** : la demande bouge à chaque calcul, un ordre qui redonne la même flamme vide le quota.
- **Réserve** : avec 4 ordres ou moins sous le plafond, la flamme ne change plus.

L’escalier est **une seule fonction**, appelée par le pilote et par l’affichage (« la flamme devrait être à X ») : dans la maison de référence, sa copie pour l’affichage a pris du retard sur celle qui agit.

### Arrêter

**Déclenché** par :

- le préréglage qui passe en hors gel ;
- le thermostat éteint **depuis 30 s**, et seulement s’il était avant dans un état connu, avec un préréglage (pas un retour de redémarrage) ; éteint par sa propre sécurité, il compte aussi, sauf pour la sonde dehors seule (voir « Les sécurités ») ;
- **jamais la température de la maison** (1.2.0b5). Elle ne fait que refuser un démarrage au passage en boost ; un poêle qui brûle garde sa flamme, qui suit la pièce. *Pourquoi : le 29 novembre, Hestia a arrêté le poêle à 17 h 02 en plein boost prévu jusqu’à 21 h, la maison à 21,46 °C pour 21,5 °C, sans que rien ne le dise sur la carte. Choix de Frank : « on le coupe uniquement quand on passe en hors gel ou sur sécurité ».*

**Hors gel pendant l’allumage** (1.2.0b24) : l’arrêt attend que la flamme prenne (le poêle « en chauffe »), au plus 30 minutes après le début de l’allumage. Le pilote le dit (« Arrêt après l’allumage ») et n’envoie rien d’autre pendant ce temps. Seulement pour le hors gel : un thermostat éteint, une alarme ou une pièce trop chaude arrêtent tout de suite. *Pourquoi : arrêter un poêle en pleine montée use la bougie et encrasse le brasier. Idée reprise d’un module de régulation des poêles à granulés pour Versatile Thermostat, qui ne coupe jamais un poêle avant 30 minutes de marche ; choix de Frank du 3 décembre.*

Un thermostat **déjà** éteint ne déclenche rien : les sécurités et le bouton Éteindre lancent alors l’arrêt eux-mêmes.

Un thermostat **déjà** en hors gel non plus (1.0.0b5) : hors gel arrête la chauffe qu’il trouve en y passant, pas un poêle allumé ensuite. **Un poêle allumé à la main** (sur le poêle, son application ou « Allumer » sur la carte), son thermostat en hors gel, est gardé : Hestia passe le thermostat en boost, une fois par allumage, et conduit le poêle de là (la flamme, un passage en hors gel). Jamais pendant un arrêt de Hestia, ni le thermostat éteint (un verrou). Depuis la 1.0.1b4, un poêle qui brûle sans que Hestia l’ait allumé (à la main, ou allumé avant un redémarrage de Home Assistant) reçoit aussi, une fois par chauffe, les réglages que Hestia envoie avant ses propres allumages : la température réglée dans le poêle et l’ÉCO Stop voulus dans Réglages, chacun seulement s’il diffère ; jamais la ventilation, ni dans les 3 minutes après un redémarrage. *Pourquoi : le 26 novembre, le poêle allumé à la main a gardé ses 25 °C et s’est bridé en flamme 1 en moins d’une heure.* *Pourquoi le boost : le 24 novembre, le poêle allumé à la main après un redémarrage a été arrêté au bout de 14 secondes, son thermostat resté en hors gel ; l’automatisation « Arrêt » de la maison ne réagissait qu’au passage.*

**Séquence** :

1. Attendre que l’état du poêle soit connu (2 minutes au plus).
2. Jusqu’à 3 ordres d’arrêt, 45 s entre deux (un poêle en Bluetooth met 20 à 24 s à montrer qu’il a pris l’ordre), jusqu’à ce que le poêle soit en extinction, éteint, en veille ou en nettoyage. Sinon, prévenir (« Ordre d’extinction non confirmé, vérification dans 25 minutes »).
3. **La vérification, 25 minutes après** (le cycle d’extinction dure 20 minutes : 10 criaient au loup), si le préréglage est toujours hors gel, du plus sûr au moins sûr : en extinction ou en nettoyage, c’est normal ; éteint ou en veille, c’est fait ; état connu et fumées sous 60 °C, c’est fait ; prise sous 70 W, c’est fait.
4. Sinon : prévenir et renvoyer l’arrêt. 30 s plus tard, prise sous 70 W ou poêle éteint : confirmé. Sinon, une alerte « Le poêle chauffe toujours. Couper la prise ? » avec Couper et Ignorer. **Sans réponse en 5 minutes, la prise est coupée** (le choix de la maison de référence, un réglage chez Hestia).

Couper la prise en pleine chauffe arrête aussi l’extracteur qui refroidit le poêle : c’est un dernier recours. La page n’offre jamais la prise en bascule : elle ouvre sa fiche. Le bouton « Couper la prise » d’une alerte, d’où qu’elle vienne, coupe la prise et le confirme.

### Les sécurités

| Quoi | Délai | Effet |
| --- | --- | --- |
| Alarme (l’état, ou le texte d’alarme autre que OK) | 2 min | éteint le thermostat (et lance l’arrêt lui-même s’il l’était déjà), prévient avec le texte de l’alarme |
| Pièce du poêle au-dessus de 28 °C | aucun | pareil |
| Poêle muet | 15 min | prévient seulement, avec la prise : au-dessus de 60 W, « il chauffe encore et ne reçoit plus d’ordre » ; sinon « physiquement à l’arrêt ». Propose de couper la prise |
| Brasier à nettoyer | aucun | prévient : la chauffe en cours finit, le prochain démarrage est bloqué |
| Thermostat du poêle en sécurité, sonde de la pièce sans nouvelles (ou sans dire laquelle) | 30 s | arrêt, comme un thermostat éteint |
| Thermostat du poêle en sécurité, sonde dehors seule sans nouvelles | 2 h | flamme au plus bas jusqu’à son retour, puis arrêt |

- **Un poêle muet ne coupe pas le thermostat** (le choix de la maison de référence) : les ordres ne passent plus, couper ne ferait qu’arrêter la modulation et perdre la trace. Le seul levier qui marche encore est la prise.
- **Le thermostat du poêle en sécurité** (1.0.0b7) : Versatile Thermostat se met en sécurité quand une de ses sondes ne donne plus de nouvelles pendant son délai (60 min dans la maison de référence), et s’éteint (chauffe de sécurité à 0 %). Il dit dans ses attributs quand chaque sonde a parlé pour la dernière fois (`last_temperature_datetime`, `last_ext_temperature_datetime`). **La sonde de la pièce sans nouvelles** : la pièce n’est plus surveillée (ni la consigne, ni les 28 °C), Hestia arrête le poêle, comme pour un thermostat éteint ; de même quand le thermostat ne dit pas quelle sonde. **La sonde dehors seule** : elle ne sert qu’à affiner la chauffe (coefficient 0,03 contre 0,7 pour la pièce dans la maison de référence), la pièce reste surveillée : flamme au plus bas jusqu’au retour du thermostat, et arrêt si ça dure 2 heures (Réglages › Avancé, seulement plus court). Le retour du thermostat n’est pas un passage en boost : un poêle arrêté attend le prochain. *Pourquoi : le 25 novembre, la station dehors est restée figée à 12,0 °C une heure ; le thermostat s’est mis en sécurité et Hestia a arrêté le poêle 30 secondes après. Choix de Frank : une sécurité en plus de l’ÉCO Stop pour la sonde de la pièce, pas pour la sonde dehors.*
- **La veille** : dans la maison de référence, les sécurités partent sur un changement d’état, qui peut être manqué (un redémarrage, un rechargement) ; une veille repasse toutes les 2 minutes et au démarrage. Hestia décide sur l’état à chaque calcul, pas sur les changements : la veille est faite à chaque calcul.

### Les granulés

**Le débit estimé**, lu sur l’état, jamais sur la flamme seule :

| État | Débit (kg/h, poêle de 7 kW) |
| --- | --- |
| allumage | 1,2 |
| chauffe, nettoyage | selon la flamme réelle : 1 → 0,55 · 2 → 0,81 · 3 → 1,07 · 4 → 1,34 · 5 → 1,60 |
| muet, prise au-dessus de 60 W | 1,07 (le palier du milieu) |
| le reste | 0 |

Ce sont des ordres de grandeur, pas des mesures : la forme est bonne, l’échelle se règle d’un seul facteur, appris sur les sacs. Muet et prise à zéro : rien n’est compté. On sous-estime plutôt que d’inventer. Les débits vont dans le profil ; le facteur est appris.

**Les kilos** : le débit intégré dans le temps, puis par jour et par saison. La saison va du 1er septembre au 31 août, ou part du mois où Suivi Stock Pellet commence la sienne, pour que les deux comptent la même saison (une saison au 1er janvier couperait l’hiver en deux). Un arrêt de Home Assistant ne compte rien : plutôt rien qu’une supposition.

**Le nettoyage du brasier** : seuil réglable, **15 kg** par défaut (un sac). Le brasier était déjà sale à 18 kg. Les kilos depuis le dernier nettoyage se calent sur les sacs déclarés dans Suivi Stock Pellet : un sac déclaré, c’est un réservoir vide, donc un sac entier brûlé depuis le remplissage précédent. Depuis la 1.0.1b1, quand le compte par les sacs dit moins que les kilos comptés par Hestia depuis le nettoyage, c’est le compte de Hestia qui vaut : un réservoir que Hestia croit vide (un sac compté depuis le dernier sac déclaré) arrêtait le compte par les sacs à 0, le poêle brûlant toute la soirée (vu le 25 novembre). Le plus grand des deux fait nettoyer un peu tôt plutôt que trop tard. La correction apprise (sac ÷ estimation) est bornée entre 0,7 et 1,6 ; l’estimation seule comptait 30 % trop bas. Hestia n’apprend pas du premier sac qu’elle voit : elle ne sait pas si le réservoir était vide quand elle a commencé à compter. « J’ai nettoyé » remet le compteur à zéro (arrondi vers le bas, avec une marge de 0,5 kg), et remet le thermostat en hors gel et allumé, ce qui lève le verrou. **Le nettoyage bloque le prochain démarrage, jamais la chauffe en cours.** Avec le pilote entier (0.7), un démarrage refusé pour le brasier éteint le thermostat, et « J’ai nettoyé », sur la page Poêle ou le téléphone, le remet en hors gel et allumé. En « Conseil » ou en « Flamme », « J’ai nettoyé » ne fait que remettre le compteur à zéro, et le refus n’est que dit.

**L’énergie et le prix** :

```
kWh utiles par kg  = 4,8 (pouvoir calorifique) × 0,87 (rendement) = 4,176
prix du kg         = prix du sac ÷ poids du sac
prix du kWh utile  = prix du kg ÷ 4,176
énergie du poêle   = kilos × 4,176          ← c’est elle qu’Énergie doit recevoir
```

Le prix ne vit qu’à un seul endroit (le sac et son poids). Un prix « sans rendement » est environ 20 % trop bas. Suivi Stock Pellet compte 4,6 kWh par kg, sans rendement : son énergie est la chaleur du granulé, pas celle qui entre dans la maison. Sans prix saisi dans Hestia, le prix du sac est la dépense de la saison ÷ les sacs achetés, lus dans Suivi Stock Pellet.

### Ce que montre la page Poêle

Toute la logique d’affichage vit dans le calcul, la page ne fait que la mettre en forme.

- **La couleur**, première vraie : rouge pour une alarme, une surchauffe, un poêle muet dont la prise tire plus de 60 W (« il brûle sans commande »), ou une chauffe avec un ouvrant ouvert dans sa pièce ; orange pour un brasier à nettoyer, un poêle muet, un ordre refusé ; bleu en chauffe ; gris sinon.
- **La phrase**, sur la page et sur la carte du poêle, première vraie : l’alarme ; la surchauffe ; « ne répond plus mais la prise mesure N W » ; « ne répond plus » ; « l’ordre d’allumage n’est pas passé » ; « brasier à nettoyer : X kg brûlés » ; allumage en cours ; « extinction en cours, comptez vingt minutes » ; nettoyage automatique du brasier ; chauffe avec un ouvrant ouvert ; en chauffe, « se bride lui-même en flamme N : sa sonde lit X pour Y réglés dans le poêle » (1.0.0b9) ; en chauffe, selon l’arrivée (« consigne atteinte, le poêle entretient », « monte lentement », « consigne à plus de 5 h », ou l’heure : « 21,5 °C vers 18 h 20 ») ; « en veille, il repartira seul » ; « thermostat éteint : le poêle ne démarrera pas » ; « éteint, en hors gel jusqu’au prochain boost du planning » ; « éteint : » et la raison du blocage ; sinon « éteint, démarrage au prochain passage en boost ». *Pourquoi « jusqu’au prochain boost » : l’ancien texte « la relance est manuelle » a fait éteindre le thermostat pour rien.*
- **Pourquoi il ne démarre pas**, quand il est éteint : une question attend ; la gestion automatique est coupée ; l’alarme ; la surchauffe ; le brasier ; le poêle ne répond pas ; l’ordre d’allumage n’est pas passé ; le thermostat est éteint ; une consigne réglée à la main (le démarrage n’écoute que le boost) ; le thermostat en hors gel ; la maison déjà à X °C pour Y °C ; pas besoin pour l’instant, Hestia surveille la pièce jusqu’à la fin du boost ; la saison douce jugera du besoin.
- **Les alertes**, en trois niveaux (urgent, à faire, pour info), **jamais réduites à une seule** : deux blocages sont deux choses à savoir. Dont le quota : atteint (urgent, « réglez le poêle depuis l’appli du fabricant ») ou presque (à faire).
- **La flamme bloquée** : une ligne seulement pour l’anomalie durable (le poêle brûle, le quota est dans sa réserve, la flamme n’est pas celle visée). Un écart passager est voulu (marge, demi-heure) et ne se signale pas.
- **L’heure d’arrivée** : `écart ÷ pente`. Rien si le poêle ne chauffe pas ; « atteinte » sous zéro ; « trop lente » sous 0,4 °C par heure ; « lointaine » au-delà de 5 heures ; sinon l’heure.
- **La jauge** : en chauffe, la flamme réelle ; éteint, la flamme visée en pâle, jamais « 1 sur 5 ». **Pas de fumées quand le poêle est muet** (le capteur retombe à 0, qui se lirait comme une mesure). Le débit reste, c’est une estimation assumée.
- **Un seul bouton d’action à la fois** : Non et « Oui, chauffer » pendant une question ; Éteindre si le poêle brûle, s’allume ou s’éteint ; sinon Allumer. Et « J’ai nettoyé » quand des kilos ont brûlé depuis le dernier nettoyage. La gestion automatique et la flamme au plus bas sont des bascules ; la prise et la ventilation, pilotées par ailleurs, ouvrent leur fiche.
- **Le radiateur de secours de la pièce du poêle** : quand un radiateur électrique partage la pièce et le planning du poêle avec un boost plus bas que son confort, c’est voulu (il ne prend le relais que si le poêle ne suffit pas). La page le dit en clair (par exemple « poêle 21,5 °C · relais électrique à 18 °C ») et ne le signale jamais comme une erreur.

### Les gestes et les notifications

- **Allumer** : le thermostat en chauffe, puis en boost ; déjà en boost, relancer le démarrage. Ne contourne aucune sécurité : la saison douce demande toujours.
- **Éteindre** : le préréglage hors gel. Si le poêle brûle encore et que l’arrêt ne tourne pas (thermostat déjà éteint), lancer l’arrêt directement. *Pourquoi : trois appuis sur Éteindre n’avaient rien envoyé, le thermostat restauré éteint.*
- **Oui** et **Non**, seulement quand une question attend. Sans Non, il faudrait attendre 15 minutes, la page en alerte tout ce temps.
- **Les notifications** vont au destinataire choisi dans Réglages, avec une étiquette par sujet (une nouvelle remplace l’ancienne) : thermostat éteint, saison douce, refus, ordre d’allumage refusé, alarme, surchauffe, poêle muet, brasier, arrêt non confirmé, prise coupée, coupure de rattrapage, reprise après un redémarrage. Les plus graves restent aussi dans les notifications de Home Assistant. Leurs boutons : Oui, Non, J’ai nettoyé, Couper la prise, Ignorer.

### Le gaz et l’électricité qui chauffent (1.1.0b7)

Choix de Frank du 27 novembre : l’énergie (gaz, électricité) se compte dans Hestia Énergie, sans dire à quoi elle sert ; ce qui concerne le chauffage revient à Hestia Chauffage. Chauffage lit les jours de Hestia Énergie (`days`) et le froid de chaque jour (degrés-jours de Hestia Weather), puis trace la même droite qu’Énergie traçait pour « l’électricité due au froid » : au moins 60 jours, dont 20 froids, et le froid doit expliquer au moins la moitié des écarts. Le gaz du chauffage est ce qui est brûlé au-delà d’un jour sans froid (lu sur deux semaines d’été), lu trois jours ensemble. L’électricité n’est estimée que si Hestia ne mesure pas déjà les radiateurs. Le tout va dans `cout_chauffage` et sur la carte maison. *Pourquoi : une maison au gaz voyait son chauffage compté par Énergie, qui ne sait pas ce qui chauffe.*

**Une chaudière gaz et des radiateurs à eau (1.2.0b27).** Quand le gaz dit le chauffage (état « prêt »), le gaz brûlé pour chauffer chaque jour passé entre dans les jours de la carte maison (`gaz_kwh`, `argent.gaz`), ajouté à la lecture (`house_journal._with_gas`), jamais gardé dans le journal : la droite est retracée chaque heure. Il compte alors comme l’électricité et les granulés : coût, barres des 7 et 30 jours (`jours[].gaz_kwh`, `eur_gaz`, `chaleur_gaz_kwh`), « à froid égal », besoin de chaleur, pertes et efficacité (`engine/house_stats.py`, `engine/bilan.py`). La chaleur donnée est 90 % du gaz brûlé (`GAS_HEAT`) ; l’efficacité compte le gaz brûlé fois 1. Un jour dont le gaz n’est pas encore connu (`gaz_inconnu`, aujourd’hui toujours) n’a ni chaleur ni coût, n’est pas comparé « à froid égal », et la carte lui met un tiret, jamais 0 €. Le gaz est réparti entre les pièces dont le thermostat est réglé sur « vanne » ou « plancher » (`sources.WATER`), selon leurs minutes de chauffe fois la puissance de leurs radiateurs (`device_power` de Versatile Thermostat ; les minutes seules si l’une n’en déclare pas) ; ces pièces ne prennent pas de part d’électricité. Sans thermostat sur les radiateurs de la chaudière, le gaz reste à la maison. `cout_chauffage` est inchangé : le gaz y est compté une fois, comme avant. *Pourquoi : dans une maison chauffée par une chaudière gaz, avec des têtes thermostatiques pilotées par Versatile Thermostat, la carte maison restait vide : pas de coût, pas de barres, pas d’efficacité, 0 € par pièce.*

**Le gaz d’aujourd’hui, lu en direct par Hestia Énergie (1.2.0b28).** Choix de Frank du 7 décembre : le compteur de gaz et son coût sont à Hestia Énergie, le chauffage à Hestia Chauffage. Hestia Énergie (1.2.0b1) lit les compteurs de gaz de sa page Énergie en direct et donne, dans son interface v1, `gas_now()` (les kW brûlés en ce moment) et `gas_day(jour)` (le gaz d’un jour heure par heure). Chauffage ne fait que les lire (`gas_live.py`), quand le gaz dit le chauffage (état « prêt ») : le gaz d’aujourd’hui sans attendre la fin du jour (`aujourdhui.gaz_kwh`, `gaz_direct` ; tout le gaz de la maison tant que le jour n’est pas fini), le gaz heure par heure pour « hier à la même heure » (`gaz_h`), et ce que brûle la chaudière (`maintenant.gaz_kw`), partagé entre les pièces sur la chaudière dont le thermostat chauffe, selon la puissance de leurs radiateurs (`maintenant.gaz_pieces`, `engine/gas_live.share`). Aucun réglage, rien de gardé ; sans ces deux appels, rien ne change.

### La surveillance (1.1.0b6)

Depuis la 1.4.0b1, elle dit aussi un radiateur qu’un Versatile Thermostat ne joint plus depuis 10 minutes (« la pièce ne chauffe peut-être pas »), jamais pour un thermostat recopié.

Chaque minute, Hestia vérifie que tout va bien, dans tous les modes, même en « Conseil » (`engine/health.py`). Un souci n’est dit que s’il dure : une entité du poêle ou le thermostat d’une pièce indisponible depuis 10 minutes ; la ventilation par Hestia pas au niveau demandé 15 minutes après l’ordre ; la température de la pièce du poêle immobile depuis 2 heures pendant qu’il chauffe ; les granulés brûlés ou l’énergie du poêle laissés de côté par le recorder ; Hestia Weather ou Hestia Énergie installées, utilisées, mais muettes depuis 10 minutes. Chaque souci est une annonce sur la carte du poêle, qui défile comme les alertes Météo-France de Hestia Weather (`card/src/ticker.ts`), et une ligne dans la Vue d’ensemble, et une notification, une seule fois (Home Assistant et téléphones), puis un message « réglé » quand il disparaît. Les minutes d’un redémarrage ne comptent pas : ni souci, ni « réglé » avant le délai. La surveillance ne fait aucun geste, et n’envoie rien pour un poêle recopié. *Pourquoi : le 26 novembre, le ventilateur avant resté indisponible après un redémarrage a laissé la ventilation à 5 pendant 14 heures, sans un mot.*

**Le réservoir vide, vu par les fumées (1.1.0b9, `engine/tank.py`).** Sans capteur de niveau, Hestia apprend les fumées habituelles de chaque poêle, flamme par flamme : une moyenne de ses propres relevés, prise toutes les 5 minutes quand la flamme n’a pas bougé depuis 20 minutes, que les fumées sont posées (pas plus de la moitié de l’écart entre leurs relevés des 15 dernières minutes) et proches de ce qu’il connaît. Il ne dit rien pour une flamme qu’il ne connaît pas encore (une demi-heure de chauffe à cette flamme). Ensuite, le poêle en chauffe et la flamme inchangée depuis 20 minutes : des fumées 15 °C sous leur niveau habituel, ou tombées de 10 °C en 10 minutes et déjà à mi-chemin, font le souci « Réservoir vide ? » (carte, Vue d’ensemble, une notification), jamais tant que les fumées montent encore (d’un tiers de l’écart ou plus en 10 minutes : un poêle qui chauffe après son allumage, 1.2.0b19 ; le 1er décembre, 159 °C 20 minutes après « On » en flamme 5, 175 °C une fois installées). Le souci reste si le poêle s’arrête seul, et part quand il chauffe de nouveau avec ses fumées revenues près de leur niveau. Pendant le doute, les granulés ne sont plus comptés. Les trois chiffres se règlent dans Avancé ; l’écart à 0 coupe la surveillance, pour un poêle dont les fumées ne disent rien de son réservoir. *Pourquoi : le 27 novembre, le réservoir vide, le poêle disait encore « On » en flamme 1 sans alarme, ses fumées passées de 115-125 °C à 76 °C en une heure, sa prise 30 W plus bas ; Hestia comptait des granulés.*

## Les pièces, le planning et le bilan : ce que la maison de référence apprend

- **Une pièce chauffe** quand son thermostat chauffe **ou** que sa puissance moyenne du cycle est au-dessus de zéro : `hvac_action` seul disait « poêle seul » au-dessus de « électrique 3 % ».
- **Un thermostat sans demande** (1.2.0b27 : un Versatile Thermostat sur une tête thermostatique ne donne pas `power_percent`) : l’horloge de sa pièce lit son `hvac_action` enregistré, 100 % quand il chauffe, 0 % sinon (`sources.demand_of_action`), lu seulement pour lui. Le capteur de puissance choisi sur la page de la pièce passe devant.
- **Un thermostat qui ne dit pas qu’il chauffe** (1.2.0b18, issue 38 : le thermostat d’une pompe à chaleur, sans `hvac_action` ni demande) se lit sur le capteur de puissance choisi sur la page de sa pièce (réglage `puissances`) : au-dessus de 50 W il chauffe, en dessous il est au repos, éteint il reste éteint ; sans valeur, sa propre parole compte. Le journal relit l’historique de ce capteur (`journal.with_power`). Son compteur d’énergie peut aussi se choisir là (réglage `compteurs`) quand Hestia n’en trouve pas sur son appareil. Lecture seule.
- **L’ouvrant** se lit dans le Versatile Thermostat, à chaque fois, jamais recopié : une pièce recâblée suit seule. Une chauffe avec l’ouvrant ouvert est urgente ; l’ouvrant ouvert sans chauffe est une info. L’ouvrant de la pièce du poêle n’est pas suivi par son thermostat : Hestia alerte, elle ne coupe pas (point ouvert n° 5).
- **Pas de consigne affichée pour un thermostat éteint** (« 20,3 → 18 » laissait croire que la pièce visait 18 °C alors que le poêle la chauffait). Pas de jauge de demande si elle est inconnue. Seuls les préréglages que le thermostat propose ; « manuel » n’est jamais un bouton. Chaque bouton de mode dit la température que Versatile Thermostat applique : celle d’absence (`*_away_temp`) quand son capteur de présence dit que personne n’est là (1.1.0b10). Les boutons − et + suivent le pas du thermostat (au moins 0,5 °C), dans ses bornes.
- **Une pièce à 100 % qui ne monte pas** (pente sous 0,2 °C par heure) : « consigne hors d’atteinte ». La sécurité du Versatile Thermostat déclenchée : urgent.
- **« Chauffe pour rien » se compte en minutes** (1.4.0b1) : les minutes chauffées au-dessus de la consigne, sans l’heure d’une baisse de consigne ni la suivante (la pièce redescend seule, ce n’est pas du gaspillage). La montée en température d’une pièce que Hestia n’a pas encore apprise vient d’IHP quand il l’a apprise (« appris par Intelligent Heating Pilot »).
- **Les sèche-serviettes** sont dans le planning, **jamais dans le bilan** : ils sèchent du linge, le poêle ne peut pas les remplacer. Un sèche-serviettes oublié une douzaine de jours avait faussé le bilan et trois conseils. Allumé depuis plus de 24 h : « oublié ? ».
- **La maison en une phrase** : poêle et appoint, poêle seul, électrique, à l’arrêt. Au-delà d’une puissance électrique simultanée (un réglage), une info, **pas un délestage** : c’est le planning qui évite les simultanéités.
- **Scheduler** : les jours comptent depuis lundi ; sans capteur de jours ouvrés, « semaine » veut dire lundi à vendredi, jours fériés compris ; une fin avant le début vaut minuit ; deux créneaux accolés de même action n’en font qu’un. Deux plannings armés sur la même pièce : urgent, le dernier déclenché gagne et rien ne le montre. Une pièce sans planning garde le préréglage de la veille. La couleur d’un créneau monte avec la consigne, et son infobulle donne la consigne réelle de cette pièce (le même boost ne vaut pas la même chose au radiateur de secours et au poêle).
- **Le bilan en euros** revient à Hestia Énergie, qui lit Chauffage. Les règles à lui transmettre : l’énergie du poêle sur les kilos, jamais sur le thermostat ; la référence « à froid égal » sur les seuls jours vraiment chauffés (sinon le premier jour de chauffe est « 645 % plus cher ») ; les conseils qui dépendent du froid se taisent hors saison ; le bilan disparaît plutôt que d’aligner des zéros ; le vert est réservé au gain.
- **Les courbes** : 24 h au quart d’heure ; pas de relevé au démarrage de Home Assistant (un point vide couperait tout) ; un trou de 30 minutes au plus est enjambé ; une amplitude d’au moins 1,5 °C (sinon une pièce stable dessine des dents de scie) ; la température est adoucie, **la consigne jamais** ; moins de 3 points : « courbe en construction ».

## Les réglages

Ce qui dépend du foyer, avec sa valeur par défaut. Depuis la 1.0.0b3, tous les chiffres du pilote sont dans Réglages › Poêle à granulés › Avancé (page Poêle, onglet Avancé, depuis la 1.0.0b10) (`engine/tuning.py`, leurs bornes y sont) : ce qui était « fixe » ci-dessous l’est seulement par défaut.

| Réglage | Par défaut | Où |
| --- | --- | --- |
| La flamme : Automatique ou Manuel | Automatique en mode Flamme | Poêle à granulés (réglages `pilote` et `flamme_manuelle`) |
| Allumer et éteindre : par vos automatisations, ou par Hestia | par vos automatisations | Poêle à granulés (`pilote` = `entier`) |
| La ventilation : par le poêle, par Hestia (flamme + 1), Manuel | par le poêle | Poêle à granulés (`pilote_ventilation`) |
| ÉCO Stop voulu avant un allumage | activé | Poêle à granulés (`poele_eco_stop`) |
| Température réglée dans le poêle | 28 °C (de 15 à 35 ; 25 °C avant la 1.0.0b9) | Poêle à granulés, à côté de l’ÉCO Stop (`avance.consigne_poele` ; dans Avancé avant la 1.0.0b9) |
| Montrer la page du poêle | oui dès qu’un poêle est trouvé | Réglages, « Ce qui chauffe chez vous » (`equipements`) |
| Ce qui chauffe une pièce | reconnu seul | Thermostats (`types`) |

L’histoire de chaque réglage :

| Réglage | Par défaut | Depuis |
| --- | --- | --- |
| Thermostat pilote du poêle | à choisir (trouvé seul quand c’est possible) | 0.1 |
| Température de la maison | la moyenne des pièces chauffées, ou un capteur choisi | 0.4 |
| Le pilote : Conseil, Flamme, Entier (proposé de nouveau une fois essayé dans une vraie maison), Éteint | Conseil | 0.4, 0.5, 0.7 |
| Flamme au plus bas (un interrupteur) | aucun | 0.5 |
| Paliers de flamme | 45 · 65 · 85 % | 0.4, fixe |
| Marge de flamme | 7 points | 0.4, fixe |
| Flamme minimale de croisière | 2 | 0.4, fixe |
| Pièce trop chaude | consigne + 2 °C, prévue à 15 min | 0.4 ; Réglages depuis la 1.0 (0,5 à 5 °C) |
| La maison par la pièce du poêle | flamme 3 à 1 °C sous la consigne du poêle, 4 à 2 °C, ventilation + 1 ; toutes les pièces chauffées | 1.2.0b3, Poêle › Avancé |
| Délai entre deux hausses de flamme | 30 min | 0.4, fixe |
| Réserve d’ordres | 4 (6 avant la ventilation) | 0.4, fixe |
| Plafond d’ordres du poêle | lu dans les options de son intégration | 0.5, lu (sinon celui du profil) |
| Écart d’hystérésis hors boost | 1,0 °C | 0.4, fixe |
| Saison douce | permis sous 18 °C, jugée sur le besoin au-dessus de 19 °C (allumer à 1,5 °C sous la consigne en fin de boost, pas besoin à 0,5 °C) | 0.4 ; besoin en 1.1.0b8, Avancé |
| Délai de réponse en saison douce | 15 min | 0.4, fixe |
| Sécurité surchauffe | 28 °C | 0.4, fixe |
| Vérification d’arrêt | 25 min | 0.7, fixe |
| Ventilation (mode Entier) | AUTO, une fois avant le démarrage ; ou flamme + 1 | 1.0, Réglages |
| Simulateur du mode Entier (en Conseil et en Flamme) | non | 1.0, Réglages |
| Couper la prise sans réponse | oui, après 5 min | 0.7, Réglages |
| Interrupteur de la prise | trouvé seul (l’appareil de la prise mesurée, ou son nom) | 0.7, Réglages |
| Démarrages de Hestia par jour | 3 | 0.7, fixe |
| Prix et poids du sac | à saisir (lus dans Suivi Stock Pellet s’il est là) | 0.6, Réglages |
| Seuil de nettoyage du brasier | 15 kg | 0.6, Réglages |
| Débits par flamme | ceux du profil, puis appris sur les sacs | 0.6 : le profil, et le facteur appris |
| Puissance électrique simultanée | selon l’abonnement | à faire |
| Destinataire des notifications | aucun (seulement les notifications de Home Assistant et la page Poêle) | 0.7, Réglages |

« Fixe » : une constante du pilote aujourd’hui, à ouvrir en réglage quand un deuxième foyer en aura besoin. Les constantes qui restent fixes : 4,8 kWh par kg, rendement 0,87, base des degrés-jours 18 °C, fumées froides sous 60 °C, prise en veille sous 70 W, prise active au-dessus de 60 W, alarme tenue 2 minutes.

## Les choix faits

Les questions laissées ouvertes par la maison de référence, tranchées par Frank pour la 1.0.0 (24 novembre 2026).

1. **Le plancher de flamme reste à 2.** La flamme 1 ne sert qu’à la pièce trop chaude, et seulement à la consigne + 2 °C (au lieu de + 0,5 °C), un écart réglable : la flamme 1 encrasse plus par kilo, elle doit rester rare.
2. **Le boost reste tel quel.** Le poêle chauffe d’abord le salon ; les autres pièces en profitent par l’inertie de la maison. La pièce du poêle peut finir plus chaude que les chambres : c’est voulu.
3. **La ventilation : les deux, au choix.** AUTO par défaut ; flamme + 1 dans Réglages, facile à changer (voir « Le montage »).
4. **L’ouvrant de la pièce du poêle : prévenir seulement.** Baisser la flamme à chaque ouverture coûterait des ordres du quota ; la carte et la page le disent en rouge (« En chauffe, fenêtre ouverte »).
5. **Les seuils TPI du thermostat du poêle** et **« éteint » restauré par Versatile Thermostat au redémarrage** : des réglages de Versatile Thermostat, hors de Hestia. Hestia corrige l’effet (la reprise après un redémarrage), pas la cause.
6. **La saison des compteurs** : du 1er septembre au 31 août, ou du mois où Suivi Stock Pellet commence la sienne (depuis la 0.6).
7. **Le conseil « allumer le poêle »** et le prix du granulé face à l’électricité : le bilan revient à Hestia Énergie, qui lit Chauffage.
8. **Le démarrage anticipé** : pas d’heure calculée ; la page montre le prochain changement du planning.
9. **Le plafond d’ordres** : lu à la source, dans les options de l’intégration du poêle (depuis la 0.5).
10. **Le mode Entier** n’était plus proposé dans Réglages (sauf à un poêle déjà réglé dessus) tant qu’il n’avait pas été essayé dans une vraie maison. Depuis la 1.0.0b3 (maquette validée par Frank le 24 novembre), il revient sous le nom « Allumer et éteindre : par Hestia », avec la flamme automatique ou manuelle. Son **simulateur** (Réglages, en Conseil et en Flamme) rejoue ses démarrages, ses arrêts et ses sécurités sans rien envoyer : le journal les dit au conditionnel (« Hestia allumerait le poêle »), et note un désaccord quand la maison n’allume pas ou n’éteint pas le poêle dans les minutes qui suivent. La 1.0.0 stable attend une semaine d’accord de ce simulateur dans la maison de référence.

## La suite

- Les boutons Allumer et Éteindre de la page du poêle (la carte du poêle les a déjà).
- L’anticipation de la saison douce : allumer assez tôt, apprendre des Oui et des Non.
- Les autres profils de poêle (Palazzetti, Fumis, Rika, Edilkamin, MCZ…), un par un.
- L’onglet et les cartes en anglais (Réglages de l’intégration et entités le sont déjà).
