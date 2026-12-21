/** The page of one extension (1.4.0b3, Frank, 21 Dec. 2026): a technical page on the extension itself, what it is,
 *  why Chauffage uses it, what it reads there, what it never does, and its links. Model for the other bricks.
 *  Texts only: what is found at home (installed, used, its version) comes from the brick and from Home Assistant. */

export type ExtInfo={
 /** Who makes it, as its project says. */
 auteur?:string;
 /** One line under the title. */
 resume:string;
 /** What the extension is and how it works, a few short paragraphs (`<b>` allowed: fixed text, never data). */
 extension:string[];
 /** Why Chauffage uses it. */
 pourquoi:string[];
 /** What Chauffage reads there: [what, what for]. */
 lit:[string,string][];
 /** What Chauffage never does with it. */
 jamais:[string,string];
 /** Its GitHub repository (owner/name): the project, its issues, and HACS. */
 depot?:string;
 /** Installed by HACS (not built into Home Assistant). */
 hacs?:boolean;
 /** A tip, when there is one. */
 astuce?:string;
};

export const EXT_INFO:Record<string,ExtInfo>={
 versatile_thermostat:{auteur:'jmcollin78',depot:'jmcollin78/versatile_thermostat',hacs:true,
  resume:'Le thermostat de chaque pièce, pour radiateurs, clims et vannes.',
  extension:[
   'Versatile Thermostat crée un thermostat par pièce au-dessus de ce qui chauffe vraiment : un radiateur sur une prise ou un fil pilote, une clim, une tête thermostatique. Il dose la chauffe en pourcentage de temps (TPI, ou SmartPI), gère des préréglages (éco, confort, boost, hors gel) et les adapte à ce qui se passe dans la pièce.',
   'Il réagit seul à une <b>fenêtre ouverte</b>, au <b>délestage</b> quand la maison consomme trop, à la présence ou au mouvement, et coupe en <b>sécurité</b> quand sa sonde ne répond plus. Il sait aussi tenir un préréglage pour un temps donné, ou une consigne changée à la main jusqu’à une heure de fin.'],
  pourquoi:[
   'C’est la source principale de Chauffage pour les radiateurs : il dit tout ce qu’il fait, et pourquoi. Chauffage en tire l’état de chaque pièce, la ligne « pourquoi » de sa carte, le temps passé à chauffer, l’énergie, et l’horloge du jour.',
   'Les plannings Hestia changent son préréglage quand vous l’avez permis, jamais sa consigne ni son allumage : ses réglages restent les vôtres.'],
  lit:[
   ['Préréglage, consigne et température','La carte de la pièce, son horloge et le planning.'],
   ['Demande et puissance','Le temps passé à chauffer, la jauge de la pastille, la conso et le coût.'],
   ['Fenêtre, délestage, présence, sécurité','La ligne « pourquoi » : ce qu’il impose à la pièce, et pourquoi elle ne chauffe pas.'],
   ['Préréglage temporisé et consigne changée à la main','« Boost jusqu’à 14 h 18 », et le planning qui attend la fin d’une consigne changée à la main.'],
   ['Radiateurs qui ne répondent plus','Une alerte sur la carte, et une notification au bout de 10 minutes.'],
   ['Sa régulation et son énergie','TPI, TPI auto ou SmartPI ; ses kWh quand la pièce n’a pas de compteur.']],
  jamais:['Ni allumage ni extinction','Chauffage ne l’allume et ne l’éteint jamais (sauf le thermostat du poêle en « Par Hestia ») et ne change aucun de ses réglages. Le seul ordre est le préréglage d’un planning Hestia actif, sur un thermostat que vous avez permis.']},

 vtherm_smartpi:{auteur:'kipk',depot:'kipk/vtherm_smartpi',hacs:true,
  resume:'Une régulation pour Versatile Thermostat qui apprend votre pièce.',
  extension:[
   'Versatile Thermostat règle d’habitude ses radiateurs par TPI : un pourcentage de chauffe calculé avec deux coefficients fixes, à régler à la main. SmartPI remplace ce calcul par un régulateur qui <b>apprend la pièce</b> pendant qu’elle chauffe : combien elle gagne de degrés à pleine puissance, combien elle en perd vers l’extérieur, combien de temps le radiateur met à se faire sentir.',
   'Il commence par découvrir la pièce, puis apprend, puis confirme. Quand son modèle est sûr, il dose la chauffe au plus juste : moins de dépassement de la consigne, moins de marche-arrêt. Il se choisit dans chaque Versatile Thermostat (régulation « SmartPI ») et publie un capteur de diagnostic par thermostat.'],
  pourquoi:['Ce que SmartPI apprend, Hestia ne sait pas le mesurer aussi bien : il voit chaque cycle du radiateur, Hestia ne voit que la température qui en résulte. Plutôt que de refaire ce travail, Chauffage <b>lit ce que SmartPI sait</b> et le dit en mots. Une brique par décision : SmartPI règle le radiateur, Hestia l’explique.'],
  lit:[
   ['Vitesse de chauffe','Les degrés gagnés en une heure à pleine puissance. Montre si le radiateur est assez puissant pour la pièce.'],
   ['Tenue de la chaleur','Combien d’heures la pièce garde sa chaleur une fois coupée. Une pièce qui tient 15 h peut baisser tôt le soir sans avoir froid.'],
   ['Temps de réaction','Les minutes entre le début de la chauffe et une température qui monte. Il dit pourquoi une pièce met du temps à réagir après un changement de consigne.'],
   ['Étape et sûreté','Découverte, apprentissage, confirmation, ou modèle sûr : c’est le « ✓ SmartPI » sous le nom de la pièce, et ce qu’il attend encore.']],
  jamais:['Rien n’est envoyé à SmartPI','Ni réglage, ni appel de service. Chauffage lit le capteur de diagnostic que nomme chaque Versatile Thermostat (diagnostic au schéma 2), et rien pour un thermostat recopié d’une autre maison.'],
  astuce:'Donnez à SmartPI l’entité « … chauffée par le poêle » de la pièce comme perturbation : il n’apprendra pas la chaleur du poêle comme celle du radiateur.'},

 intelligent_heating_pilot:{auteur:'RastaChaum',depot:'RastaChaum/Intelligent-Heating-Pilot',hacs:true,
  resume:'Démarre la chauffe juste assez tôt pour que la pièce soit chaude à l’heure.',
  extension:[
   'Un planning dit « confort à 7 h ». Sans aide, le radiateur s’allume à 7 h et la pièce n’est chaude que bien plus tard. IHP <b>apprend à quelle vitesse chaque pièce monte en température</b>, préchauffe après préchauffe, et calcule l’heure où il faut commencer pour être à la consigne à l’heure dite.',
   'Il tient compte du froid dehors, du temps mort du radiateur et de ce qu’il a déjà appris, et dit avec quelle confiance il prévoit. Il s’ajoute comme un appareil par Versatile Thermostat, et lit l’heure du prochain confort dans un planning.'],
  pourquoi:['Le planning Hestia dit <b>quand</b> une pièce doit être chaude ; IHP sait <b>combien de temps</b> il faut pour y arriver. Les deux ensemble répondent à la vraie question : « la pièce sera-t-elle chaude à l’heure ? ». Chauffage donne à IHP l’heure du prochain confort (entité « Prochain confort »), IHP décide du démarrage, Hestia le montre sur l’horloge.'],
  lit:[
   ['Heure de démarrage','Un point sur l’horloge de la carte : « Préchauffe à 6 h 40 pour 7 h ».'],
   ['Heure visée','Comparée au planning Hestia de la pièce : si IHP vise une autre heure, la carte le dit (il lit un autre planning).'],
   ['Vitesse de montée apprise','Les degrés par heure en préchauffe, dans l’onglet « Appris », et la montée en température du Bilan quand Hestia ne l’a pas encore apprise.'],
   ['Temps mort et confiance','Le délai avant que la pièce réagisse, et la confiance de sa prévision : tant qu’elle est basse, la carte dit qu’IHP apprend encore.']],
  jamais:['Rien n’est envoyé à IHP','Ni réglage, ni appel de service, ni allumage de sa préchauffe. Rien n’est lu pour un thermostat recopié d’une autre maison.'],
  astuce:'Dans IHP, choisissez comme source de l’heure l’entité « Prochain confort » du thermostat : IHP suivra le planning Hestia.'},

 aguaiot:{auteur:'vincentwolsink',depot:'vincentwolsink/home_assistant_micronova_agua_iot',hacs:true,
  resume:'Les poêles Micronova (et leurs marques) dans Home Assistant, par leur cloud Agua IOT.',
  extension:[
   'Beaucoup de poêles à granulés ont une carte électronique Micronova et se pilotent par l’application de leur marque. Cette intégration parle au même cloud que l’application : elle donne l’état du poêle, sa flamme, ses fumées, son alarme, sa ventilation, et permet de l’allumer, de l’éteindre et de régler sa flamme.',
   'Elle passe par internet : quand le cloud ne répond pas, Home Assistant ne voit plus le poêle, même s’il brûle.'],
  pourquoi:['Sans elle, Hestia ne voit pas le poêle. Avec elle, Chauffage le lit par un <b>profil</b> (« Micronova Agua IOT ») qui traduit ses états et ses codes d’alarme en mots, sait quels ordres il comprend et combien il en accepte par jour. C’est la base de la page Poêle, de la carte du poêle et de son pilote.'],
  lit:[
   ['État et alarme','Éteint, allumage, chauffe, extinction, nettoyage, alarme : traduits et expliqués, avec le code du poêle (A02 : réservoir vide…).'],
   ['Flamme et fumées','La flamme réelle face à celle demandée ; les fumées pour voir un réservoir vide sans capteur de niveau.'],
   ['Ventilation, température interne, ÉCO Stop','Les réglages du poêle, montrés et réglables comme depuis son application.'],
   ['Écritures du jour','Le nombre de réglages écrits dans la mémoire du poêle, pour ne pas l’user.']],
  jamais:['Seulement ce que vous lui confiez','En « Conseil », Hestia ne fait que dire. En « Flamme », il règle la flamme (12 ordres par jour au plus). En « Par Hestia », il allume et éteint (3 démarrages par jour au plus). Jamais rien à un poêle recopié d’une autre maison.']},

 suivi_stock_pellet:{auteur:'Kmaxjojo',depot:'Kmaxjojo/suivi_stock_pellet',hacs:true,
  resume:'Le stock de granulés, les sacs achetés et brûlés, la saison.',
  extension:['Suivi Stock Pellet tient le compte des granulés : les sacs achetés et leur prix, les sacs brûlés, le stock qui reste, la saison. On lui déclare les sacs à la main, ou par une automatisation.'],
  pourquoi:['Hestia compte les granulés brûlés par la flamme du poêle, heure par heure ; Suivi Stock Pellet sait combien de sacs vous avez vraiment. Les deux ensemble donnent les jours qu’il reste, le prix du granulé, et calent le compteur du brasier sur les sacs.'],
  lit:[
   ['Stock et poids d’un sac','Les jours de granulés qu’il reste au rythme de la saison.'],
   ['Sacs achetés et dépense','Le prix du kilo, pour le coût du poêle et sa comparaison avec l’électricité.'],
   ['Sacs brûlés et début de saison','Le compteur de la saison, et le calage du compteur du brasier.']],
  jamais:['Rien n’est changé dans son stock','Chauffage ne déclare aucun sac à votre place.']},

 scheduler:{auteur:'nielsfaber',depot:'nielsfaber/scheduler-component',hacs:true,
  resume:'Des plannings dans Home Assistant, réglés depuis une carte.',
  extension:['Scheduler crée des plannings (« switch.schedule_… ») qui envoient des actions à heure fixe : un préréglage, une consigne, un allumage. On les dessine avec sa carte, jour par jour.'],
  pourquoi:['Beaucoup de maisons chauffent déjà par Scheduler. Chauffage les lit pour dire le prochain changement de chaque pièce et dessiner sa journée, et pour ne jamais se battre avec eux : un thermostat qu’un planning Scheduler allumé vise encore n’est jamais réglé par Hestia.'],
  lit:[
   ['Ses plannings allumés','Le prochain changement de chaque pièce, et la journée dessinée sur l’horloge.'],
   ['Les thermostats visés','Pour qu’un planning Hestia ne touche pas un thermostat que Scheduler pilote encore, et pour dire quand deux plannings visent la même pièce.']],
  jamais:['Rien n’est changé dans Scheduler','Chauffage ne crée, n’éteint ni ne modifie aucun de ses plannings. Pour passer à un planning Hestia, éteignez vous-même celui de Scheduler.']},

 hestia_weather:{auteur:'Hestia-FB',depot:'hestiaFB/hestia-weather-integration',hacs:true,
  resume:'La brique météo de Hestia-FB : le temps local, les prévisions, les vigilances.',
  extension:['Hestia Weather décrit le temps de votre maison : la mesure de votre station si vous en avez une, les prévisions heure par heure, les vigilances, et les degrés-jours (le froid d’une journée, en un chiffre).'],
  pourquoi:['Chauffer dépend du froid. Chauffage lit Hestia Weather par son interface, sans jamais lire ses réglages, pour dire le froid de la nuit et de demain, et pour partager la conso entre chauffage et le reste (plus il fait froid, plus elle vient du chauffage).'],
  lit:[
   ['Prévisions heure par heure','Le froid de la nuit et de demain, sur la carte de la maison et pour la saison douce du poêle.'],
   ['Degrés-jours','La part du chauffage dans le gaz et l’électricité, et les notes « à froid égal » du Bilan.']],
  jamais:['Une brique, une décision','Chauffage ne lit que ce que Weather publie pour les autres briques, jamais ses réglages.']},

 hestia_energy:{auteur:'Hestia-FB',depot:'hestiaFB/hestia-energy-integration',hacs:true,
  resume:'La brique énergie de Hestia-FB : consommation, production, prix, gaz.',
  extension:['Hestia Énergie compte l’électricité et le gaz de la maison, la production solaire, les heures pleines et creuses, et ce que tout cela coûte.'],
  pourquoi:['Énergie compte, Chauffage dit ce qui chauffe. Chauffage lui prend les prix du moment et le gaz, et lui donne en retour le coût du chauffage de chaque jour, qu’Énergie affiche tel quel.'],
  lit:[
   ['Prix du kWh','Le coût de chaque pièce et du poêle, aux prix du moment (heures pleines et creuses).'],
   ['Jours et gaz en direct','La part du chauffage dans le gaz et l’électricité.']],
  jamais:['Une brique, une décision','Chauffage ne lit que ce qu’Énergie publie pour les autres briques, jamais ses réglages.']},
};

/** HACS's page of a repository, opened in the user's Home Assistant. */
export const hacsLink=(repo:string)=>{const [owner,name]=repo.split('/');return `https://my.home-assistant.io/redirect/hacs_repository/?owner=${encodeURIComponent(owner)}&repository=${encodeURIComponent(name)}&category=integration`;};
