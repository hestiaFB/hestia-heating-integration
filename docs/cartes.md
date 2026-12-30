# Les cartes de Hestia Chauffage

Une seule carte, **Hestia Chauffage**, fournie par l’intégration. Sur un tableau de bord : **Ajouter une carte → Hestia Chauffage**. Son éditeur propose quatre formes ; tout le reste se règle dans l’onglet Chauffage.

![La maison sur un téléphone, le poêle, une pièce, et une pièce en version compacte](images/hestia-heating-cartes.png)

## La maison

- **À gauche, le cercle des heures de chauffe** : les 24 heures du jour, avec le poêle et les radiateurs. Au centre, la température de la maison et comment elle évolue.
- **À côté, ce qu’il y a à faire** : une seule chose à la fois, la plus urgente d’abord. Une alarme passe avant une question du poêle, qui passe avant un conseil. Sans rien à dire, la carte écrit « Rien à faire ».
- **Les chiffres du jour** : les granulés, l’électricité ou le gaz du chauffage avec leur coût, et la note de la semaine.
- **Trois panneaux** : chaque pièce, le coût du jour comparé à hier à la même heure, les 7 derniers jours.
- **Trois volets repliés** : les 30 derniers jours, le **Bilan** (hier, 7 jours, 30 jours) et **Votre maison** (ce qu’elle perd, combien de temps elle garde la chaleur).

Dans une section d’un tableau de bord, la carte prend toute la largeur. Elle passe d’une à trois colonnes selon la place.

## Une pièce et le poêle : l’horloge

La carte d’une pièce et celle du poêle sont une horloge de 24 heures.

- **L’anneau** est le planning du jour. Les heures passées s’effacent, un point dit l’heure.
- **Le trait orange**, à l’intérieur, montre quand ça a chauffé. Il est plus soutenu quand ça chauffe plus fort.
- **Au centre** : le dessin du chauffage (radiateur électrique ou à eau, clim ou pompe à chaleur, plancher, poêle), la température et ce qui vient ensuite.
- **Une heure touchée ou survolée** donne ses chiffres : la température, la flamme ou le pourcentage de chauffe, les kilos ou les kWh, et leur prix. Une heure à venir dit ce qui est prévu, et la veille à la même heure.

Dessous, des tiroirs : **Argent · Conso · Confort** pour une pièce, **Le feu et les réglages** et **Granulés · Argent · Entretien** pour le poêle. L’onglet **Appris** s’ajoute à une pièce suivie par SmartPI ou Intelligent Heating Pilot.

## Les boutons

C’est vous qui appuyez : la carte envoie l’ordre depuis votre navigateur, comme la carte thermostat de Home Assistant.

- **Une pièce** : les modes de son thermostat (Hors gel, Éco, Confort, Boost) et, avec Versatile Thermostat, **Boost 1 h, puis le planning**.
- **Le poêle** : **Allumer** ou **Éteindre**, et **J’ai nettoyé**. Dans « Le feu et les réglages » : la flamme, la ventilation, la température réglée dans le poêle et l’ÉCO Stop. Si Hestia a mis le poêle en sécurité, la carte le dit et le bouton devient **Lever la sécurité et allumer**.

Ces boutons sont grisés sur un thermostat ou un poêle recopié d’un autre Home Assistant.

## Le planning

La journée de chaque pièce et du poêle, en couleurs.

## En YAML

```yaml
type: custom:hestia-heating-card
card: maison          # maison (par défaut), poele, piece ou planning
```

| Option | Valeurs | Pour |
| --- | --- | --- |
| `card` | `maison`, `poele`, `piece`, `planning` | La forme de la carte |
| `piece` | l’id de la pièce dans Home Assistant | `card: piece` |
| `compacte` | `true` | Le poêle et une pièce : l’horloge en petit, à côté de sa phrase |
| `court` | `true` | Une pièce sur une seule ligne |
| `couleurs` | `normales` (par défaut), `tamisees` | Les mêmes couleurs, plus douces |
| `name` | un texte | Un autre titre |
| `tap_action` | `thermostat`, `page`, `boost`, `volet`, `none` | L’appui court |
| `hold_action` | les mêmes | L’appui long (une demi-seconde) |

Les appuis :

- `thermostat` ouvre la fenêtre du thermostat ;
- `page` ouvre la page de la pièce ou du poêle dans l’onglet Chauffage ;
- `boost` passe en Boost, puis revient au mode d’avant ;
- `volet` déplie ou replie la carte compacte ;
- `none` ne fait rien.

La carte de la maison n’a que `page` et `none`, celle du planning n’en a aucun. Sans réglage, l’appui court ouvre le thermostat d’une pièce ou déplie une carte compacte, et l’appui long ouvre la page.
