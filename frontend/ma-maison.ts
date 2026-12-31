/* « Lu dans « Ma maison » » (Réglages, 1.6.5): each answer of the common sheet that Chauffage's code reads
   (engine/home.py), in the sheet's order, with what it is for. Shown here, changed there. The sheet's own page is loaded
   only when it opens, so the words of its answers are kept here; tests/test_reglages_utiles.py checks none is missing. */
export type Answers=Record<string,string|string[]>;
const WORKS={combles:'Combles ou toit',murs:'Murs',fenetres:'Fenêtres',plancher:'Plancher bas'};
const HEATING={poele_granules:'Poêle à granulés',radiateurs:'Radiateurs électriques',plancher:'Plancher chauffant électrique',pac:'Pompe à chaleur air-eau',
 pac_geo:'Pompe à chaleur géothermique',clim:'Clim réversible',gaz:'Chaudière gaz',fioul:'Chaudière fioul',bois:'Poêle ou insert à bois'};
const LETTERS={A:'Classe A',B:'Classe B',C:'Classe C',D:'Classe D',E:'Classe E',F:'Classe F',G:'Classe G'};
export const READ:{key:string;name:string;why:string;words:Record<string,string>}[]=[
 {key:'type',name:'Le logement',why:'Pour comparer vos pertes de chaleur à celles d’un logement comme le vôtre.',words:{maison:'Maison individuelle',mitoyenne:'Maison mitoyenne',appartement:'Appartement'}},
 {key:'annee',name:'L’époque de construction',why:'Pour savoir ce que perd un logement de cette époque. Sans elle, les pertes ne se comparent à rien.',
  words:{avant_1948:'Avant 1948','1948_1974':'1948 à 1974','1975_2000':'1975 à 2000','2001_2012':'2001 à 2012',apres_2012:'Après 2012'}},
 {key:'dpe',name:'Le DPE',why:'Pour le comparer à l’efficacité que Hestia mesure.',words:LETTERS},
 {key:'travaux',name:'Les travaux d’isolation',why:'Pour baisser les pertes attendues, et ne pas conseiller des combles déjà isolés.',words:WORKS},
 {key:'travaux_age',name:'L’âge de ces travaux',why:'Pour compter un peu moins des travaux anciens.',words:{moins_10:'Moins de 10 ans',plus_10:'Plus de 10 ans'}},
 {key:'vitrage',name:'Le vitrage',why:'Pour les pertes attendues par les fenêtres.',words:{simple:'Simple',double:'Double',triple:'Triple'}},
 {key:'murs',name:'Les murs',why:'Pour le temps que la maison devrait mettre à perdre 1 °C.',words:{lourds:'Lourds',legers:'Légers'}},
 {key:'ventilation',name:'La ventilation',why:'Pour les pertes attendues par l’air renouvelé.',words:{aucune:'Rien de mécanique',simple_flux:'VMC simple flux',double_flux:'VMC double flux'}},
 {key:'chauffage',name:'Le chauffage principal',why:'Pour nommer, sur la carte maison, ce qui chauffe sans que Hestia le mesure.',words:HEATING},
 {key:'appoint',name:'L’appoint',why:'Pour repérer un poêle à granulés que Hestia n’a pas trouvé.',words:{radiateurs:HEATING.radiateurs,clim:HEATING.clim,poele:HEATING.poele_granules,bois:HEATING.bois}},
];
/** An answer in words: « Aucun » for a question with several answers answered by none, null when nothing is said. */
export function said(key:string,answers:Answers|undefined):string|null{
 const v=answers?.[key],words=READ.find(r=>r.key===key)?.words??{};
 if(v==null)return null;
 return Array.isArray(v)?(v.length?v.map((x,i)=>{const w=words[x]??x;return i?w[0].toLowerCase()+w.slice(1):w;}).join(', '):'Aucun'):words[v]??v;
}
