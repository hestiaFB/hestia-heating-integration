# Hestia Chauffage — intégration

[![release](https://img.shields.io/github/v/release/hestiaFB/hestia-heating-integration?cacheSeconds=3600)](https://github.com/hestiaFB/hestia-heating-integration/releases)
[![Validate](https://github.com/hestiaFB/hestia-heating-integration/actions/workflows/validate.yml/badge.svg)](https://github.com/hestiaFB/hestia-heating-integration/actions/workflows/validate.yml)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange)](https://hacs.xyz)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/hestiaFB)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-frankblemont-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/frankblemont)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/frankblemont)

<img src="docs/images/icon.png" alt="" width="96" align="right">

**Le chauffage de la maison, expliqué pièce par pièce.** Radiateurs électriques ou à eau, plancher chauffant, clim, pompe à chaleur, poêle à granulés : Hestia Chauffage réunit tous vos chauffages, avec vos thermostats et vos plannings. Elle dit qui chauffe, pourquoi, ce que ça coûte et ce qui vient ensuite.

Elle est faite pour aller avec **[Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat)**, l’extension par défaut, recommandée : lui règle chaque pièce, Hestia Chauffage explique et planifie. Elle donne le résultat à **sa carte**, fournie avec elle, et à vos automatisations.

![Hestia Chauffage — le chauffage de la maison, expliqué pièce par pièce : la carte complète avec le cercle des heures de chauffe et son conseil, entre la carte du radiateur d’une chambre et celle d’un poêle](docs/images/hestia-heating-banner.png)

## Pourquoi

Un thermostat donne une température et une consigne. Il ne dit pas si la maison est bien chauffée, ni ce que ça coûte.

Hestia Chauffage répond aux questions de tous les jours :

- **Qui chauffe ?** Les radiateurs, la pompe à chaleur, le poêle, ou rien du tout, heure par heure.
- **Pourquoi cette pièce ne chauffe pas ?** Fenêtre ouverte, délestage, consigne atteinte, mode éco jusqu’à 17 h.
- **Combien ?** Le coût du jour, comparé à hier à la même heure, chaque énergie à part : électricité, gaz, granulés.
- **Comment payer moins ?** « Bureau : baissez d’un degré. Environ 9 € par mois à gagner. »
- **Et ensuite ?** Le prochain changement de chaque pièce, et le froid qui arrive.

## Avec Versatile Thermostat

**[Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat)**, de jmcollin78, est l’extension **recommandée**, celle que Hestia Chauffage lit en premier. Il crée un thermostat par pièce au-dessus de ce qui chauffe vraiment, et dose la chauffe. Il dit aussi tout ce qu’il fait, et Hestia Chauffage s’en sert :

- **Pourquoi une pièce chauffe ou non** : fenêtre ouverte, délestage, présence, sécurité.
- **Combien elle demande** : son pourcentage de chauffe, sa puissance, ses kWh, et donc son coût.
- **Ses modes** : Hors gel, Éco, Confort et Boost, sur la carte et dans les plannings Hestia, plus un « Boost 1 h, puis le planning ».
- **Vos changements à la main** : un planning Hestia attend la fin d’une consigne que vous avez changée.
- **Un radiateur qui ne répond plus** : la carte le dit, et vous êtes prévenu au bout de 10 minutes.

Ses réglages restent les vôtres : Hestia Chauffage ne les change jamais. Un autre thermostat de Home Assistant marche aussi, avec moins de détails : sa température, sa consigne et s’il chauffe, quand il le dit.

## Tous types de chauffages

Hestia Chauffage part de vos thermostats. Peu importe ce qu’il y a derrière :

| Votre chauffage | Ce qu’elle en dit |
| --- | --- |
| **Radiateurs électriques** | Quand ils chauffent et à quel pourcentage, leurs kWh et leur coût, pièce par pièce |
| **Radiateurs à eau, plancher chauffant** | Quand chaque pièce chauffe ; avec Hestia Énergie et Hestia Weather, la part du gaz qui chauffe et son coût |
| **Pompe à chaleur, clim** | Quand elle chauffe ou rafraîchit. Si son thermostat ne le dit pas, un capteur de puissance choisi sur la page de la pièce le dit à sa place |
| **Poêle à granulés** | Sa flamme, ses granulés, son entretien ; elle peut aussi [le conduire](#le-poêle-à-granulés) |

Le type est deviné d’après le thermostat, et se change sur la page de la pièce (un plancher chauffant s’y choisit). Plusieurs chauffages dans la maison se lisent ensemble, sur la même carte.

## Elle ne commande que ce que vous lui confiez

À l’installation, Hestia Chauffage regarde et explique. Elle n’envoie rien. Vous lui confiez ensuite ce que vous voulez, une chose à la fois :

| Vous choisissez | Ce qu’elle fait |
| --- | --- |
| **Rien** (au départ) | Elle lit et explique. Ses plannings sont « En pause » et montrent ce qu’ils feraient. Le poêle est sur « Conseil » : elle dit ce qu’elle ferait. |
| **Un planning « Actif »** | Elle change le mode des seuls thermostats où vous avez allumé « Hestia change son mode ». Elle ne les allume et ne les éteint jamais. |
| **La flamme du poêle** | Elle règle la flamme selon le besoin de la pièce, 12 ordres par jour au plus. Vous l’allumez et l’éteignez. |
| **Le poêle entier** | Elle l’allume et l’éteint aussi, 3 démarrages par jour au plus, avec ses sécurités : alarme, pièce trop chaude, sonde sans nouvelles, brasier à nettoyer. Un essai à blanc permet d’abord de comparer, sans rien envoyer. |

Les boutons des cartes (Éco, Confort, Boost, Allumer, Éteindre…), eux, partent quand vous appuyez.

> Hestia Chauffage ne remplace ni les sécurités de votre poêle, ni son entretien, ni un détecteur de fumée ou de monoxyde de carbone.

## Ce qu’il faut

- Home Assistant **2026.7** ou plus récent.
- **[Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat)**, recommandé, avec un thermostat par pièce. Tout autre thermostat ou clim de Home Assistant (`climate`) est lu aussi, [avec moins de détails](#avec-versatile-thermostat).
- En plus, si vous en avez : un poêle à granulés Micronova (par [Agua IOT](https://github.com/vincentwolsink/home_assistant_micronova_agua_iot)), des compteurs d’énergie, et les [extensions](#les-extensions) ci-dessous.

## Installation

1. Ajoutez le dépôt personnalisé `https://github.com/hestiaFB/hestia-heating-integration`, catégorie **Intégration** :
   - Home Assistant 2026.11 ou plus récent : dans le **Marketplace** (Paramètres → Marketplace). Il demande d’abord de relier un compte GitHub.
   - Avant 2026.11 : dans HACS, ⋮ → **Dépôts personnalisés**.
2. Installez **Hestia Heating** (son nom dans HACS), puis redémarrez Home Assistant.
3. **Paramètres → Appareils et services → Ajouter une intégration → Hestia Heating.**
4. Ouvrez **Hestia-FB** dans la barre latérale, onglet **Chauffage** : un guide en cinq étapes passe tout en revue.
5. Sur un tableau de bord : **Ajouter une carte → Hestia Chauffage**. La carte est fournie par l’intégration : rien d’autre à installer.

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=hestiaFB&repository=hestia-heating-integration&category=integration)

Vos chauffages sont trouvés seuls et rangés par pièce, d’après les pièces de Home Assistant.

## Les cartes

Une seule carte, **Hestia Chauffage**, sous quatre formes : **la maison**, **le poêle**, **une pièce** et **le planning** du jour. Le poêle et une pièce ont aussi une version compacte.

- **La maison** : le cercle des heures de chauffe à gauche, et juste à côté ce qu’il y a à faire, une seule chose à la fois, la plus urgente d’abord. Puis les chiffres du jour, chaque pièce, le coût, les 7 derniers jours et le bilan.
- **Une pièce** et **le poêle** : une horloge de 24 heures. L’anneau est le planning du jour, le trait orange à l’intérieur dit quand ça a chauffé. Une heure touchée donne ses chiffres.

La couleur du haut de la carte dit s’il y a quelque chose à faire : **bleu**, rien à faire ; **doré**, ça chauffe et tout va bien ; **vert**, un conseil pour dépenser moins ou avoir plus chaud ; **orange**, un geste à faire ; **rouge**, une alarme ; **gris**, quelque chose à vérifier.

![Hestia Chauffage — les formes de la carte : la maison sur un téléphone, le poêle, une pièce, et une pièce en version compacte](docs/images/hestia-heating-cartes.png)

[Les cartes en détail : formes, appuis, YAML](docs/cartes.md).

## Le bilan

Sur la carte de la maison, le **Bilan** note hier, les 7 et les 30 derniers jours, de **A à E** : ce que le chauffage a coûté, qui a chauffé, les pièces trop froides et les radiateurs qui ont chauffé pour rien. Les périodes sont comparées « à froid égal » : une semaine douce ne passe pas pour une économie.

Il en sort un conseil, montré en grand en haut de la carte quand rien de plus urgent n’attend, avec ce qu’il ferait gagner en euros quand Hestia peut le calculer.

## Le poêle à granulés

Si vous en avez un, il a sa carte et sa page. Sans poêle, passez cette partie : le reste de Hestia Chauffage n’en a pas besoin.

- **Les granulés** : les kilos brûlés sont comptés d’après la flamme, avec leur coût. Suivi Stock Pellet ajoute le stock et les jours qui restent.
- **Le brasier** : la carte dit quand le nettoyer. Un appui sur « J’ai nettoyé » remet le compteur à zéro.
- **La surveillance** : un réservoir qui semble vide, une sonde figée, un poêle qui ne répond plus. Hestia le dit sur la carte et vous prévient, une fois par souci.
- **La saison douce** : quand il ne fait pas assez froid pour être sûr, elle demande avant d’allumer. Vous répondez sur la carte ou depuis la notification.

Chaque marque de poêle passe par un profil. Le premier est **Micronova Agua IOT** ; les autres viendront un par un.

## Le panneau Hestia-FB

Tout se règle dans le panneau **Hestia-FB** de la barre latérale, onglet **Chauffage**. Pas de YAML, pas de nom d’entité à connaître.

- **Vue d’ensemble** : si tout marche, ce qui reste à régler, ce que Hestia a le droit de faire et ce qu’elle a changé aujourd’hui.
- **Pièces** : une page par pièce, avec son planning, ses thermostats et ce que Hestia y lit.
- **Poêle** : ce qu’il fait maintenant, sa conduite, les granulés et le brasier, les réglages avancés.
- **Planning** : vos semaines en couleurs, « En pause » ou « Actif ». Un planning Scheduler se reprend en un clic.
- **Réglages** : ce qui vaut pour toute la maison (les prix, le téléphone à prévenir). Chaque réglage dit à quoi il sert, et ne se montre que s’il sert chez vous.
- **Extensions** et **À propos**.

**Ma maison**, sur le panneau Hestia, se remplit une fois pour toutes les briques. Réglages montre ce que Chauffage y lit (surface, époque, DPE, travaux, murs, chauffage…) et à quoi chaque réponse sert.

## Les extensions

**Versatile Thermostat** est l’extension par défaut, recommandée. Les autres sont facultatives : chacune ajoute des réponses. Elles sont reconnues toutes seules, et chacune a sa page dans le panneau.

| Extension | Ce qu’elle apporte |
| --- | --- |
| **[Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat)** (recommandée) | Le mode, la demande, la fenêtre, le délestage : pourquoi une pièce chauffe ou non |
| [SmartPI](https://github.com/kipk/vtherm_smartpi) | Ce que la pièce a appris : sa vitesse de chauffe, combien d’heures elle garde la chaleur |
| [Intelligent Heating Pilot](https://github.com/RastaChaum/Intelligent-Heating-Pilot) | L’heure de démarrage pour que la pièce soit chaude à temps, sur son horloge |
| [Micronova Agua IOT](https://github.com/vincentwolsink/home_assistant_micronova_agua_iot) | Le poêle à granulés : son état, sa flamme, ses fumées, ses alarmes |
| [Suivi Stock Pellet](https://github.com/Kmaxjojo/suivi_stock_pellet) | Le stock de granulés, le prix du sac, les jours qui restent |
| [Scheduler](https://github.com/nielsfaber/scheduler-component) | Vos plannings existants : lus, jamais modifiés |
| [Hestia Weather](https://github.com/hestiaFB/hestia-weather-integration) | Le froid de la nuit et de demain, et les comparaisons « à froid égal » |
| [Hestia Énergie](https://github.com/hestiaFB/hestia-energy-integration) | Le prix de l’électricité heure par heure, et le gaz : Chauffage en tire la part qui chauffe |

## Pour vos automatisations

Les entités disent ce que dit la carte :

| Entité | Ce qu’elle dit |
| --- | --- |
| **État du chauffage** | Au repos, en chauffe ou en rafraîchissement, avec la phrase de la maison |
| **… en chauffe** | Oui ou non, une par pièce |
| **… chauffée par le poêle** | Oui ou non, une par pièce |
| **Prochain confort …** | L’heure du prochain confort d’un thermostat dans son planning Hestia |
| **État du poêle**, **Flamme du poêle**, **Alarme du poêle** | Ce que fait le poêle |
| **Granulés restants**, **Granulés brûlés**, **Énergie du poêle** | Les jours qui restent, les kilos brûlés, et les kWh à déclarer dans la page Énergie |
| **Brasier à nettoyer** | Oui ou non |

Les entités du poêle n’existent que si vous avez un poêle. [Toutes les entités](docs/technique.md#les-entités).

## Langues

Hestia Chauffage parle **français**. L’assistant d’installation et les noms des entités existent aussi en anglais ; les cartes et l’onglet Chauffage sont en français pour l’instant.

> **In English.** Hestia Heating explains your home heating in Home Assistant, room by room: who heats, why, what it costs and what comes next. It is made to go with Versatile Thermostat, the recommended integration, and works with any heating behind a thermostat: electric or water radiators, underfloor heating, air conditioning, heat pumps, pellet stoves. It controls only what you hand over to it. The cards and the panel speak French; the setup and entity names are also in English.

## Documentation

| Page | Ce qu’elle explique |
| --- | --- |
| [Les cartes](docs/cartes.md) | Les quatre formes, l’horloge, les boutons, les appuis, le YAML |
| [Le cahier des charges](docs/CAHIER-DES-CHARGES.md) | Ce que fait la brique et pourquoi : le poêle, ses sécurités, les plannings, le bilan, chaque réglage |
| [Fonctionnement technique](docs/technique.md) | Ce qui est lu, toutes les entités, l’interface pour les autres briques, le profil d’un poêle, les tests |
| [Le journal des versions](CHANGELOG.md) | Ce que chaque version a apporté |

## Limites

- **Un seul profil de poêle** pour l’instant : Micronova Agua IOT. Un autre poêle n’est pas encore lu comme un poêle.
- **La clim** est lue comme un thermostat. Elle a été développée sur un thermostat simulé, pas sur une vraie installation.
- **Les euros** demandent un prix : celui de Hestia Énergie, sinon celui que vous donnez dans Réglages. Un prix inconnu reste inconnu.
- **La part du chauffage dans le gaz** demande Hestia Énergie, Hestia Weather et au moins 60 jours connus, dont 20 froids.
- **Le bilan** note la maison à partir de 7 jours connus.

Prévu ensuite :

- la saison douce qui anticipe : allumer assez tôt, en apprenant de vos réponses ;
- d’autres poêles, un profil par intégration ;
- les cartes et l’onglet en anglais.

Un souci, une idée ? [Ouvrez une issue](https://github.com/hestiaFB/hestia-heating-integration/issues) et joignez-y les diagnostics : **Paramètres → Appareils et services → Hestia Heating → ⋮ → Télécharger les diagnostics**. Le fichier dit ce que Hestia a trouvé et ce que le pilote a fait, sans vos prix, votre lieu ni vos plannings.

## Noms techniques

Le nom technique de l’intégration est `hestia_heating` : la carte `custom:hestia-heating-card`, les entités `sensor.hestia_heating_…` et `binary_sensor.hestia_heating_…`, l’onglet `/hestia/chauffage`.

Hestia Chauffage partage le panneau **Hestia-FB** et la même charte que [Hestia Weather](https://github.com/hestiaFB/hestia-weather-integration), [Hestia Confort](https://github.com/hestiaFB/hestia-comfort-integration) et [Hestia Énergie](https://github.com/hestiaFB/hestia-energy-integration). Chaque brique reste utile seule ; reliées, elles se parlent.

## Licence

[MIT](LICENSE) — hestiaFB.
