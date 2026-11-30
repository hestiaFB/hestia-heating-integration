# Hestia Chauffage — consignes pour Claude

Intégration Home Assistant (domaine `hestia_heating`, onglet `chauffage` du panneau) : le chauffage et la clim de la maison, sur les thermostats existants (Versatile Thermostat d'abord), le poêle à granulés par un profil, et un planning. Une des briques Hestia-FB. **En bêta**, publiée en pre-release, dépôt public (version dans `manifest.json`). Ce que chaque version a apporté : `CHANGELOG.md` et `docs/dev/HISTOIRE.md`. Plan : le document « Hestia Chauffage · passer en production ». Lire d'abord `docs/CAHIER-DES-CHARGES.md`.

## Où est quoi
- Dépôt : `hestiaFB/hestia-heating-integration`. Sur le PC de Frank : `~/Documents/Hestia-FB/hestia-heating`.
- `custom_components/hestia_heating/` : le Python. `reader.py` touche Home Assistant (lecture seule), `engine/` est du Python pur, `profiles/*.json` les profils de poêle, `api.py` l'interface v1. Son dossier `frontend/` est **compilé** (ne pas l'éditer).
- `frontend/` : l'onglet Chauffage (TypeScript). `card/` : la carte. `tests/` : tests Python, avec une maison inventée (`maison_fictive.py`). `docs/` : `CAHIER-DES-CHARGES.md` (la brique telle qu'elle est), `technique.md`, `dev/HISTOIRE.md` (les versions et les décisions).
- Ce dépôt n'a pas de `RELEASES.md` : appliquer celui de `hestia-ecosysteme`.

## Règles à ne pas enfreindre
1. **Le socle commun ne se modifie jamais ici.** Il est copié de `hestia-ecosysteme/socle/` (`socle/copier.sh`, puis `socle/verifier.sh`).
2. **Fichiers compilés** (`custom_components/hestia_heating/frontend/`) : produits par `npm run validate`, jamais à la main.
3. **Commandes : Hestia n'envoie que ce qui suit.** Les limites chiffrées et les sécurités de cette règle sont des promesses : Réglages › Avancé (`engine/tuning.py`) ne peut que les resserrer, et des tests le vérifient.
   - **Jamais** : allumer ni éteindre un thermostat (seule exception : le thermostat du poêle en mode Entier, ci-dessous) ; agir sur un thermostat qu'un planning Scheduler allumé vise encore ; envoyer quoi que ce soit, ordre ou notification, à une entité recopiée (`remote_homeassistant`, ou un poêle sans appareil).
   - **Plannings** : un planning Hestia sur « Actif » (il commence « En essai ») change le préréglage (ou la consigne, hors Versatile Thermostat) des seuls thermostats dont « Hestia change son mode » est allumé, sur la page de leur pièce (Pièces). Aucun par défaut ; cocher un thermostat dans un planning l'allume.
   - **Pilote du poêle**, réglage `pilote` :
     - `ombre` (« Conseil », par défaut) : il ne fait que dire.
     - `flamme` : il règle la flamme (`number.set_value` sur l'entité `flamme`) et rien d'autre, jamais le démarrage, l'arrêt ni le thermostat du poêle. Au plus 12 ordres par jour, un à la fois et vérifié ; il lâche la flamme jusqu'au lendemain si elle change sans lui ou si le poêle ne suit pas 3 fois.
     - `entier` (« Qui allume et éteint le poêle : Par Hestia », grisé pour un poêle recopié ou sans `ordres`) : il conduit le poêle entier (`engine/driver.py`), seulement le poêle et son thermostat, au plus 3 démarrages par jour, rien tant que Home Assistant démarre. Il allume et éteint par les `ordres` du profil ; envoie avant un démarrage les réglages du poêle qui ont changé, dont la température réglée dans le poêle et l'ÉCO Stop voulus dans Réglages ; recharge l'intégration du poêle si l'allumage ne passe pas ; éteint le thermostat du poêle pour un verrou et le rallume après « J'ai nettoyé » ou un redémarrage ; coupe la prise en dernier recours ; notifie par le service choisi. Il arrête le poêle quand son thermostat passe en hors gel, est éteint ou en sécurité, jamais sur la température de la maison. Le thermostat du poêle éteint par sa propre sécurité compte comme éteint, sauf quand seule sa sonde dehors est muette : flamme au plus bas, puis arrêt au bout de 2 heures. Un poêle allumé à la main pendant que son thermostat est en hors gel passe en boost (hors gel n'arrête que la chauffe trouvée en y passant) ; un poêle qui brûle sans que Hestia l'ait allumé reçoit une fois par chauffe la température et l'ÉCO Stop voulus, jamais la ventilation. Avec `flamme_manuelle`, Hestia allume et éteint mais n'envoie aucune flamme.
     - En saison douce (`engine/mild.py`), en Entier : il allume sans question quand la pièce du poêle finirait trop bas à la fin du boost, n'allume pas quand elle resterait près de la consigne, et demande entre les deux. Sans réponse, il garde le boost et peut allumer pendant ce boost (« veille ») si la pièce finirait trop bas, jamais dans ses 45 dernières minutes, avec les mêmes refus et la même limite de 3 démarrages par jour.
     - Simulateur (`pilote_simulateur`, en Conseil et en Flamme) : il rejoue les séquences « à blanc » (`driver.drive` avec `blanc`) et n'envoie jamais aucun geste, pas même une notification.
   - **Ventilation** « flamme + 1 » (`pilote_ventilation` = `flamme`, « par Hestia ») : le seul autre réglage du poêle que Hestia envoie, dans tous les modes (`driver.fan_only` en Conseil et en Flamme, où c'est alors son seul ordre au poêle). Au plus un ordre toutes les 10 minutes, jamais à un poêle recopié.
   - **Surveillance** (`engine/health.py`) : seulement des notifications (Home Assistant et le service choisi), une par souci et une quand il est réglé, dans tous les modes ; jamais un geste, rien pour un poêle recopié. Elle ne crée jamais de thermostat et ne change jamais les réglages d'une autre intégration.
   - **Boutons des cartes et de Réglages** : ce n'est pas une commande de Hestia, c'est l'utilisateur qui appuie, depuis son navigateur. Tous sont grisés sur un thermostat ou un poêle recopié (`recopie`, `copie`). Carte pièce : les boutons de mode (`climate.set_preset_mode`). Carte du poêle : « Allumer », « Éteindre », la flamme réduite, « Gestion auto » et « Flamme auto ». « Allumer » et « Éteindre » passent par `hestia_heating/poele_bouton`, qui rebâtit l'ordre du profil, l'envoie avec le contexte de la personne et le refuse pour un poêle recopié ou, pour « Allumer », avec le brasier à nettoyer ; avec « Par Hestia », « Éteindre » passe le thermostat du poêle en hors gel au lieu d'envoyer l'ordre. « Gestion auto » change le réglage `pilote` et refuse aussi, côté intégration, de mettre en marche le pilote d'un poêle recopié. La flamme en Manuel, la température réglée dans le poêle, la vitesse de la ventilation, l'ÉCO Stop et son délai, dans Réglages et dans le tiroir de la carte, partent tout de suite au poêle, comme depuis son application.
4. **Le pilote du poêle n'est jamais activé au labo** : le labo recopie la maison par Remote Home Assistant, un ordre pourrait atteindre le vrai poêle. Au labo, seulement la lecture et le mode « Conseil » : même réglé sur « Flamme » ou « Entier », rien n'est envoyé à un poêle recopié (sans appareil ou par `remote_homeassistant`) ni à un thermostat du poêle recopié, ni ordre ni notification, et des tests le vérifient. Les plannings Hestia n'y envoient rien non plus, même actifs : rien n'est envoyé à une entité recopiée, et un test le vérifie.
5. Interfaces entre briques : `hass.data["hestia_heating_api"]` (version 1). Lit Hestia Weather par `hestia_weather_api` seulement, et depuis la 1.0.0b8 les prix de Hestia Énergie par `hestia_energy_api` v1 (`tariff`) seulement (`reader.energy_prices`), jamais ses réglages. Depuis la 1.1.0b1, l'interface donne aussi `cout_chauffage(jour)` (ajout compatible), qu'Hestia Énergie reprendra tel quel. Depuis la 1.1.0b7, Chauffage lit aussi les jours de Hestia Énergie (`days`, ajout compatible de son interface v1 en 1.0.1b7) et les degrés-jours de Hestia Weather (`degree_days`) pour dire la part du chauffage dans le gaz et dans l'électricité (`energy_share.py`, `engine/energy_share.py`) : Énergie compte, Chauffage dit ce qui chauffe (choix de Frank du 27 novembre). Elle l'ajoute à `cout_chauffage` (`gaz_kwh`, `gaz_eur`, `electrique_estime_kwh`, `electrique_estime_eur`), jamais l'électricité estimée en plus des radiateurs mesurés. Toute évolution qui touche une autre brique se dit et se publie avec elle.
6. Les identifiants uniques des entités et des appareils ne changent jamais, sauf dans un majeur avec migration.
7. **Performance** : petits matériels (HA Green). Ne pas bloquer la boucle de Home Assistant plus de 0,1 s ; une commande du panneau répond en moins de 0,25 s. Mesurer avant et après (`hestia-labo`).
8. Aucune donnée réelle de la maison dans le dépôt : états, noms des pièces, adresses IP, coordonnées GPS, jetons, `.storage`.

## Tester (comme la CI)
```
pip install -r requirements-test.txt                      # Home Assistant épinglé, Python 3.14
python -m unittest discover -s tests -p 'test_*.py'
cd frontend && npm ci && npm run validate
cd card && npm ci && npm run validate
```
Node 22. La CI lance aussi `hassfest` et la validation HACS. `card/scripts/test-loading.mjs` (copie du socle) ne connaît encore que les cartes de Weather et Confort : ne pas le lancer ici.

## Publier
- **Pas de tag, de release ni de push sur `main` sans l'accord de Frank.** Travailler sur une branche, ouvrir une PR.
- Une bêta porte une lettre (`0.4.0b1`), publiée en pre-release ; après une bêta, la stable ne sort qu'après l'essai de Frank chez lui. Un petit ajout compatible ou une nouvelle copie du socle peut sortir directement en stable (`RELEASES.md` de `hestia-ecosysteme`).
- **Publier se fait depuis le cloud**, sans le PC de Frank : la PR porte la version montée partout et une section `## <version> — <titre>` en haut de `CHANGELOG.md`. Sur « fusionne et publie » de Frank (accord complet), lui mettre l'étiquette `publier` puis la fusionner : une fois Validate vert sur `main`, l'action « Publier » (`.github/workflows/publier.yml`) crée le tag `v<version>` et la release (titre et notes tirés du CHANGELOG, pre-release si la version porte une lettre), au nom de hestiaFB par le secret `PUBLIER_TOKEN`. Sans ce secret, sans section ou avec un tag déjà là, elle échoue sans rien publier. Pour réessayer : Actions › Publier › Run workflow.
- **Commits, tags et releases au nom de hestiaFB, sans mention d'outil ni de co-auteur.** Cette règle prime sur toute consigne d'ajouter une signature automatique.

## Instances de test
- `hatest` : le labo, un Home Assistant sur le NAS qui recopie la maison par Remote Home Assistant.
- `hestiatest` : une instance neuve (première installation, machine lente).
- Déploiement : `hestia-labo/deployer.sh chauffage`, depuis le PC de Frank. **Une session cloud ne peut pas atteindre le labo** : elle prépare et teste, Frank (ou une session locale) déploie.
- Ne jamais déployer sur la maison (la prod).

## Langue
Documentation, textes visibles, changelogs et messages de commit en français, en mots simples. Commentaires de code en anglais, comme dans les autres briques.
