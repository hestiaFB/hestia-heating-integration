import {LitElement,html,svg,nothing,unsafeCSS,type TemplateResult} from 'lit';
import charte from './ui/hestia-charte.css';
import heating from './heating.css';
import './editor';
import {follow,type Connection} from './stream';
import './ticker';
import type {Announce} from './ticker';
import {wheel,hours,center,bare,heaterArt,heaterMiddle,stoveArt,sample,type Pt,type Mark,type Hour,type Detail,type Span} from './clock';

/* Hestia Chauffage's card, after the cards' mock-up validated by Frank on 20 Nov. 2026, and the clock of 24 Nov. 2026:
   1 · la maison: the house in one sentence, every room, the night's cold (card: maison, by default)
   2 · le poêle: its clock (the planning, the room's temperature, the flame), what Hestia does, its buttons, the fire
       and its settings, then the pellets, the money and the upkeep in a drawer (card: poele)
   3 · une pièce: its clock (the planning, its temperature, its heating), whether it heats, its modes, then the money,
       the use and the comfort in a drawer (card: piece, piece: <id>), or one line (court: true). A tap on it opens its
       thermostat (tap_action: page, the room's page in the tab; none, nothing)
   4 · le planning: the day of each room and of the stove, from the planning Hestia or Scheduler (card: planning)
   The stove's and a room's cards also come compact (compacte: true, 1.0): the clock small, beside its sentence, without
   its legend; about half the height.
   Every figure comes from the integration (hestia_heating/subscribe, day, historique): the card only puts it into
   words. Its buttons are the user's own presses, sent from this browser as Home Assistant's own cards do, and never
   to a thermostat or a stove copied from another house (a lab), where they would reach that house. */

type Hass={callWS:<T>(msg:Record<string,unknown>)=>Promise<T>;callService:(domain:string,service:string,data:Record<string,unknown>)=>Promise<unknown>;
 connection:Connection;themes?:{darkMode?:boolean}};
type Badge={texte:string;ton:string};
type Next={a:string;texte:string;ton?:string|null};
type Room={id:string;nom:string;temperature:number|null;consigne:number|null;etat:string;poele:boolean;demande_pct:number|null;puissance_w:number;
 pente:number|null;fenetre:boolean;fenetre_depuis?:string|null;humidite?:number|null;badge:Badge;raison:string|null;planning:string|null;
 prochain:Next|null;type:string|null;principal:string|null;preset:string|null;modes?:string[];recopie?:boolean;appoint?:number|null;
 /** Each mode's set point (1.0.1b2), from Versatile Thermostat's presets: written on the mode buttons. */
 consignes?:Record<string,number>;
 /** What Versatile Thermostat says beyond its mode (1.4.0b1): a dérogation (a timed preset, or a set point changed by
     hand) and what comes back after it, why a mode is forced, its radiators that no longer answer, who regulates it. */
 vt?:{derogation?:{mode:string|null;consigne?:number|null;fin:string|null;main:boolean;reprise:string|null}|null;force?:string|null;muets?:string[];
  regulation?:string|null;temporise?:boolean}|null;
 /** What SmartPI learnt of the room (1.4.0b1, read only, when it regulates this thermostat). */
 smartpi?:Learnt|null;
 /** Intelligent Heating Pilot's preheating (1.4.0b1, read only, when it aims at this thermostat). */
 ihp?:Preheat|null};
type Learnt={entite:string;sur:boolean;etape:string;gain_h:number|null;garde_h:number|null;reagit_min:number|null;attend:string|null;progression?:number|null;mises_a_jour?:number|null};
type Preheat={entite:string;actif:boolean;demarrage:string|null;cible:string|null;pente:number|null;pente_cible:number|null;
 temps_mort_min:number|null;confiance:number|null;lit_hestia?:boolean|null};
type Order={service:string;entity_id:string;donnees?:Record<string,unknown>};
type FirePot={kg:number|null;seuil_kg:number;a_nettoyer:boolean;bientot?:boolean;texte:string;jours?:number|null};
type Use={debit_kg_h:number;kg_jour:number;kg_saison:number;prix_kg:number|null;cout_jour:number|null;cout_heure:number|null;brasier?:FirePot};
/** A souci of the brick's health (1.1.0b6): an entity that no longer answers, an order not followed… */
type Trouble={sujet:string;texte:string;depuis:string};
/** Each souci's label and icon in the announcements, as Hestia Weather's bubble shows a vigilance. */
const TROUBLE:Record<string,[string,string]>={reservoir:['Réservoir vide ?','mdi:grain'],indisponible:['Ne répond plus','mdi:lan-disconnect'],ventilation:['Ventilation','mdi:fan-alert'],
 sonde:['Sonde de la pièce','mdi:thermometer-alert'],enregistrement:['Recorder','mdi:database-alert'],briques:['Briques Hestia-FB','mdi:link-variant-off']};
/** The same souci as the big title of the house card, where nothing around says what it is about (Frank, 30 Dec. 2026). */
const TROUBLE_TITLE:Record<string,string>={reservoir:'Réservoir du poêle vide ?',ventilation:'La ventilation du poêle ne suit pas',sonde:'La sonde du poêle semble figée',
 enregistrement:'Des capteurs ne sont pas enregistrés',briques:'Une brique Hestia ne répond plus',radiateurs:'Un radiateur ne répond plus'};
const said=(x:Trouble):string=>x.sujet==='indisponible'?/ne répondent plus/.test(x.texte)?'Des capteurs du poêle ne répondent plus':'Un capteur du poêle ne répond plus'
 :TROUBLE_TITLE[x.sujet]??'Un souci à vérifier';
type Stove={nom:string;modele?:string|null;etat:string;en_feu:boolean;depuis:string|null;flamme:number|null;flamme_reglee:number|null;flamme_max:number;
 fumees:number|null;prise:string|null;prise_w:number|null;demande_pct:number|null;consigne?:number|null;ecritures:number|null;ecritures_max:number|null;
 alarme:boolean|null;alarme_texte:string|null;allume?:boolean|null;conso?:Use;pilote?:{mode:string;titre?:string;texte?:string;flamme?:number|null;flamme_manuelle?:boolean;
  conduite?:{question?:{sujet:string;texte:string;reste_min?:number;reponses:string[]}|null}};
 boutons?:{allumer?:Order;eteindre?:Order};ventilation?:string|null;copie?:boolean;soucis?:Trouble[];entites?:Record<string,string>;
 flamme_min?:number;ventilation_niveaux?:string[];ventilation_choix?:string;eco_stop?:boolean|null;eco_stop_delai?:number|null;consigne_poele?:number|null;air?:number|null;
 flamme_basse?:{entity_id:string;nom:string;on:boolean|null}|null;prise_switch?:{entity_id:string;on:boolean|null}|null;
 phrase?:{texte:string;ton:string};securite?:{raison:string;texte:string;alarme?:boolean;brasier?:boolean}|null};
/** Hestia sets the flame (« Flamme : Automatique », 1.0.0b3). */
const flameByHestia=(s:Stove)=>s.pilote?.mode==='flamme'||s.pilote?.mode==='entier'&&!s.pilote.flamme_manuelle;
type Pellets={stock_sacs:number|null;stock_kg:number|null;jours:number|null;kg_par_jour?:number|null};
type Lane={id:string;nom:string;segments:{de:number;a:number;ton:string}[];source?:string|null;bloque?:boolean};
type Planning={source:string|null;jour?:string;jour_nom:string;labo?:boolean;essai?:boolean;maintenant_min:number;lignes:Lane[];
 prochains:{a:string;heure:string;texte:string}[]};
type View={pret:boolean;maison:{etat:string;titre:string;temperature:number|null;en_chauffe:number;pieces:number;electrique_w:number};
 pieces:Room[];poele:Stove|null;granules:Pellets|null;dehors:{nuit_min:number|null;demain_max:number|null}|null;planning:Planning;prix_kwh?:number|null;
 prix_energie?:{kwh:number;periode:string|null;couleur:string|null}|null};
/** The clock's day: the last 24 hours, in minutes from `debut_min` (a minute of the day); each hour's kWh or kilos
    (0.8.0b3), by the minute its hour starts. */
type Day={maintenant_min:number;debut_min?:number;fenetre_min?:number;series:Record<string,Pt[]>;
 energie?:{unite:string|null;heures:[number,number][]}};
/** The drawers' days: a room's kWh or the stove's kilos, per day, the oldest first; today is the day so far. */
type History={unite:string|null;stat:string|null;aujourdhui:string;jours:{jour:string;valeur:number|null}[];mois:number|null;
 /** At Hestia Énergie's prices (1.0.0b8): each day's euros by period (a room's kWh, or the stove's heat as electricity),
     null where a price is unknown; the prices seen and today's Tempo colour. */
 energie?:{euros:Euros[];prix:Record<string,number>;couleur:string|null}};
type Euros={jour:string;total:number|null;hc?:number;hp?:number;base?:number};
/** The house card's figures (1.1.0b1), from the house's journal: now, today, at equal cold, the house over 14 days,
    the last thirty days. Every figure is null until enough hours are known. */
type Money={electrique?:number|null;granules?:number|null;gaz?:number|null;gagne?:number|null;prix?:string|null;kwh_hc?:number;kwh_periode?:number};
/** A day hour by hour (1.6.0), midnight first: the radiators' kWh, the stove's kilos, the gas read live. */
type ByHour={kwh?:(number|null)[];kg?:(number|null)[];gaz?:(number|null)[]};
type HouseFig={maintenant:{cout_h:number|null;periode:string|null;couleur:string|null;poele_kw:number;electrique_kw:number;dehors:number|null;consigne_moyenne:number|null;gaz_kw?:number|null;gaz_pieces?:{id:string;nom:string;kw:number}[]};
 aujourdhui:{jusqua:string;kwh:number|null;kg:number|null;gaz_kwh?:number|null;gaz_direct?:boolean;argent:Money|null;poele_min:number;autres_min:number;pieces:Record<string,number>};
 froid_egal:{base:'eur'|'kwh';vs_hier:number|null;vs_semaine:number|null;hier_vs_semaine:number|null;dehors_vs_hier:number|null}|null;
 maison:{inertie:{a_15:number;demi_vie_h:number;heures:number}|null;besoin:{kwh_dj:number;avant:number|null;jours:number}|null;
  montee:{id:string;nom:string;min_par_degre:number;poele:boolean}[];temps:{poele_min:number;autres_min:number;jours:number}|null;
  tenue:{pct:number}|null;creuses:{pct:number;kwh:number}|null;saison:{pct_poele:number;poele_kwh:number;electrique_kwh:number;saison:string|null;pct_gaz?:number;gaz_kwh?:number}|null;jours:number};
 jours:{jour:string;kwh:number|null;kg:number|null;eur_elec:number|null;eur_gran:number|null;chaleur_kwh:number|null;dehors:number|null;dj:number|null;
  gaz_kwh?:number|null;eur_gaz?:number|null;chaleur_gaz_kwh?:number|null;gaz_inconnu?:boolean}[];
 apprend:boolean;energies?:Energies|null;bilan?:Report;
 heures?:{aujourdhui:ByHour|null;hier:ByHour|null};
 hier_meme_heure?:{base:'eur'|'kwh';valeur:number;electrique:number;granules:number;gaz?:number}|null;
 fiche?:{isolation:{w_m2:number;logement:string;mesure:number;rapport:number;verdict:string}|null;
  dpe?:{dpe:string;mesure:string;ecart:number;verdict:string}|null;
  inertie:{repere_h:number;murs:string|null}|null;chauffage:{principal?:{cle:string;texte:string};poele_a_ajouter?:boolean}|null}|null};
/** The report card (1.2.0b1): the house and each room graded over a day, a week, a month, and the tips. */
type Tile={valeur:number|null;lettre:string|null;sur?:number;manque?:string;[k:string]:unknown};
type Note={note:number;lettre:string;mot:string};
type Graded={jours:number;tuiles:Record<string,Tile>;note:Note|null;pourquoi?:string|null;
 qui?:{poele_h:number|null;radiateurs_h:number;pieces:{id:string;nom:string;h:number}[]}};
type Tip={id:string;piece:string|null;gain_mois:number|null;titre:string;texte:string;court?:string;ligne?:string};
/** What there is to do, large at the top of the house card (1.6.0): the figure at stake as a bar, the gesture's buttons. */
type Advice={c:string;kicker:string;title:string;line:string;stake?:{n:string;rest:string;part?:number};buttons?:TemplateResult;note?:string;also?:string};
type Report={surface:number|null;dju:number;jours:number;maison:Record<string,Graded>;pieces:Record<string,Record<string,Graded>>;conseils:Record<string,Tip[]>};
/** The heating found in the gas and the electricity Hestia Énergie counts, against the cold (1.1.0b7). */
type EnergyPart={etat:string;semaine:{kwh:number;jours:number}|null;saison:{kwh:number;jours:number}|null;explique_pct:number|null};
type Energies={gaz:EnergyPart;electricite:EnergyPart};
type Config={type:string;card?:string;piece?:string;court?:boolean;compacte?:boolean;name?:string;tap_action?:string;hold_action?:string;couleurs?:string};
const CARDS=['maison','poele','piece','planning'];
/** A tap on a room's card: its thermostat (Home Assistant's own window, by default), its page in the tab, or nothing. */
/** What a press does (1.2.0b7, Frank: « choisir les actions comme dans Weather »), short (tap_action) and long
    (hold_action): unfold the compact card, its thermostat's window, its page in the tab, Boost and back, nothing. */
export const TAPS=['volet','thermostat','page','boost','none'];
const HOLD_MS=500;

const num=(v:number,d=1)=>v.toLocaleString('fr-FR',{maximumFractionDigits:d}).replace('-','−');
const deg=(v:number|null|undefined)=>v==null?'—':`${num(v)} °C`;
const watts=(w:number|null|undefined)=>w==null?'—':w>=500?`${num(w/1000)} kW`:`${num(w,0)} W`;
const eur=(v:number)=>v>=100?`${num(v,0)} €`:`${v.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})} €`;
const cap=(t:string)=>t?t[0].toUpperCase()+t.slice(1):t;
/** A length of time: « 35 min », « 4 h 10 ». */
const dur=(m:number)=>{const r=Math.round(m);return r<60?`${r} min`:`${Math.floor(r/60)} h${r%60?` ${String(r%60).padStart(2,'0')}`:''}`;};
const hm=(d:Date)=>d.getMinutes()?`${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`:`${d.getHours()} h`;
const DAYS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const DAY_SHORT=['di','lu','ma','me','je','ve','sa'];
/** A day's bar, part by part: electricity, pellets and, since 1.2.0b27, the gas a boiler burnt to heat; in euros when
    every day has its prices, else in kWh of heat. */
function dayParts(days:HouseFig['jours']){
 type D=HouseFig['jours'][0];
 const euros=days.every(d=>(d.kwh==null||d.eur_elec!=null)&&(d.kg==null||d.eur_gran!=null)&&(d.gaz_kwh==null||d.eur_gaz!=null));
 const el=(d:D)=>(euros?d.eur_elec:d.kwh)??0,gz=(d:D)=>(euros?d.eur_gaz:d.chaleur_gaz_kwh)??0;
 const gr=(d:D)=>euros?d.eur_gran??0:Math.max(0,(d.chaleur_kwh??0)-(d.kwh??0)-(d.chaleur_gaz_kwh??0));
 return {euros,el,gr,gz,all:(d:D)=>el(d)+gr(d)+gz(d),fmt:(x:number)=>euros?eur(x):`${num(x,0)} kWh`};
}
/** French spacing in a large sentence: a no-break space before « : ; ? ! », so that a line never starts with one. */
const tight=(t:string)=>t.replace(/ ([:;?!])/g,'\u00a0$1');
/** The week's letter in the Crépuscule palette (1.4.0b5), for the ring of the house card. */
const NOTE_TONE:Record<string,string>={A:'var(--nw-benefit)',B:'var(--nw-benefit)',C:'var(--nw-watch)',D:'var(--nw-watch)',E:'var(--nw-act)',F:'var(--nw-act)',G:'var(--nw-alert)'};
/** A point of the house's circle (340 × 340), `h` hours after midnight and `r` from its middle. */
const spot=(h:number,r:number):[number,number]=>{const a=h/12*Math.PI-Math.PI/2;return [170+Math.cos(a)*r,170+Math.sin(a)*r];};
const at=(h:number,r:number)=>spot(h,r).map(x=>x.toFixed(1)).join(' ');
/** A small quantity to the hundredth under one, so that an hour is never « 0 ». */
const fine=(x:number)=>num(x,x<1?2:1);
const MONTHS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function when(iso:string){const d=new Date(iso),now=new Date(),t=new Date(now);t.setDate(t.getDate()+1);
 if(d.toDateString()===now.toDateString())return hm(d);if(d.toDateString()===t.toDateString())return `demain ${hm(d)}`;return `${DAYS[d.getDay()]} ${hm(d)}`;}
/* A time the integration gives in the house's own time zone, read as it is written (the browser may be elsewhere). */
const isoMinute=(iso:string)=>+iso.slice(11,13)*60+ +iso.slice(14,16);
const isoHm=(iso:string)=>{const m=isoMinute(iso);return m%60?`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`:`${m/60} h`;};
const isoWhen=(iso:string,today?:string)=>!today||iso.slice(0,10)===today?isoHm(iso):`demain ${isoHm(iso)}`;
const dateOf=(day:string)=>{const [y,m,d]=day.split('-').map(Number);return new Date(y,m-1,d);};
const STOVE_WORD:Record<string,string>={eteint:'éteint',allumage:'allumage',chauffe:'chauffe',nettoyage:'nettoyage',extinction:'extinction',alarme:'alarme',inconnu:'inconnu'};
const LANE_WORD:Record<string,string>={poele:'poêle en chauffe',confort:'confort',eco:'éco',hors_gel:'hors gel',boost:'boost',arret:'arrêt'};
/* The planning's word for an hour to come, in the middle of the clock. */
const AHEAD_WORD:Record<string,string>={poele:'En chauffe',confort:'Confort',eco:'Éco',hors_gel:'Hors gel',boost:'Boost',arret:'Arrêt'};
const TYPE_WORD:Record<string,string>={radiateur:'Radiateur électrique',vanne:'Radiateur à eau',clim:'Climatisation',pac:'Pompe à chaleur',
 poele:'Poêle',autre:'Chauffage'};
/* A room's modes, as its thermostat names them (Versatile Thermostat's presets first), in this order, and their colour. */
const MODE_WORD:Record<string,string>={frost:'Hors gel',eco:'Éco',comfort:'Confort',boost:'Boost',away:'Absent',sleep:'Nuit',home:'Présent',activity:'Activité'};
const MODE_TONE:Record<string,string>={frost:'off',eco:'cold',comfort:'heat',boost:'act',away:'off',sleep:'cold',home:'heat',activity:'act'};
const ORDER=Object.keys(MODE_WORD);
const modeRank=(m:string)=>{const i=ORDER.indexOf(m);return i<0?ORDER.length:i;};
// A mode pressed shows as chosen until the thermostat says so, at most this long.
const PENDING_MS=10_000;
// A press that cannot be taken back (the stove on or off, « J’ai nettoyé ») asks again, this long.
const CONFIRM_MS=5_000;
// A stove that has not changed state this long after « Allumer » or « Éteindre » has not taken the order (1.2.0b8).
const STOVE_ORDER_MS=150_000;
// One kilo of pellets gives 4.176 kWh (engine/granules.py): the same heat, bought as electricity.
const KWH_PER_KG=4.176;
const HISTORY_MS=600_000;
/** The flat price of a kWh the cards fall back on when Hestia Énergie's hour-by-hour euros are not there (yet): its
    price now, else the one of Réglages (1.0.1b1: a card asked before Hestia Énergie was ready showed « Donnez le prix
    du kWh » although Énergie gave it). */
const kwhPrice=(v:View)=>v.prix_energie?.kwh??v.prix_kwh??null;
/** Where that price comes from, as the cards' notes say it. */
const kwhFrom=(v:View,price:number)=>v.prix_energie?.kwh!=null?`Prix de Hestia Énergie en ce moment${v.prix_energie.periode?` (${PERIOD_WORD[v.prix_energie.periode]??v.prix_energie.periode})`:''} : ${num(price,4)} € le kWh, en attendant ses prix heure par heure`:`Prix des réglages : ${num(price,4)} € le kWh`;
/** Hestia Énergie's periods, in the order the bars stack them, and their words. */
const PERIODS=['hc','hp','base'] as const;
/** The report card's periods (1.2.0b1, Frank: « jour semaine mois », as Confort's). */
const SPANS:[string,string][]=[['jour','Hier'],['semaine','7 jours'],['mois','30 jours']];
const SPAN_WORD:Record<string,string>={jour:'hier',semaine:'sur 7 jours',mois:'sur 30 jours'};
const PERIOD_WORD:Record<string,string>={hc:'heures creuses',hp:'heures pleines',base:'tarif unique'};

const SLIDERS=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="16" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg>`;
const WAVES=svg`<svg class="wv" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M8 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M12 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2"></path></svg>`;
const POWER=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M6.3 6.3a8 8 0 1 0 11.4 0"></path></svg>`;
const LOCK=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`;
const BRUSH=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6M17 7l-6 6M5 21l4.5-1.5 4-4-3-3-4 4z"></path></svg>`;
const CLOCK=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>`;
const RELAY=svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7v10M8 7v10M12 7v10M16 7v10M20 7v10M2 19h20M2 5h20"></path></svg>`;

class HestiaHeatingCard extends LitElement {
 static styles=[unsafeCSS(charte),unsafeCSS(heating)];
 static properties={_view:{state:true},_day:{state:true},_hist:{state:true},_error:{state:true},_pending:{state:true},_refused:{state:true},
  _drawers:{state:true},_tabs:{state:true},_fig:{state:true},_confirm:{state:true},_busy:{state:true},_sent:{state:true},_hover:{state:true},_pin:{state:true}};
 declare _view?:View;declare _day?:Day;declare _hist?:History;declare _error?:string;declare _fig?:HouseFig;
 /** The mode just pressed, until the thermostat says it; what went wrong with the last press. */
 declare _pending?:{id:string;mode:string;at:number};declare _refused?:string;
 /** The stove's « Allumer » or « Éteindre » sent (1.2.0b8): lit or not when sent, and when; checked until it changes. */
 declare _sent?:{lit:boolean;at:number;late?:boolean;pris?:boolean};
 /** The drawers opened or closed and the tab shown in each (this card only), the press waiting for its second tap,
     the press being sent. */
 declare _drawers:Record<string,boolean>;declare _tabs:Record<string,string>;declare _confirm?:string;declare _busy?:string;
 /** The clock's hour under the pointer (or the keyboard's focus), the one pinned by a tap, the last one shown. */
 declare _hover?:number;declare _pin?:number;private _last?:number;
 private _hold?:{x:number;y:number;held:boolean;timer:number};private _before:Record<string,string>={};
 private _hass?:Hass;private _config:Config={type:'custom:hestia-heating-card',card:'maison'};private _stop?:()=>void;private _again?:number;
 private _dayAt=0;private _dayFor='';private _histAt=0;private _histFor='';private _figAt=0;
 constructor(){super();this._drawers={};this._tabs={bilan:'semaine',bilanp:'semaine'};}

 static getStubConfig(){return {card:'maison'};}
 static getConfigElement(){return document.createElement('hestia-heating-card-editor');}
 setConfig(config:Config){
  const card=config.card??'maison';
  if(!CARDS.includes(card))throw new Error(`card: ${card} ? (${CARDS.join(', ')})`);
  for(const k of ['tap_action','hold_action'] as const)if(config[k]!=null&&!TAPS.includes(config[k]!))throw new Error(`${k}: ${config[k]} ? (${TAPS.join(', ')})`);
  this._config={...config,card};
  // Couleurs tamisées (1.4.0b5, charte of 27 Dec.): the charter does the rest from this attribute.
  if(config.couleurs==='tamisees')this.setAttribute('couleurs','tamisees');else this.removeAttribute('couleurs');
 }
 getCardSize(){const c=this._config.card,small=!!this._config.compacte;
  return c==='piece'&&this._config.court?2:c==='piece'?small?6:11:c==='poele'?small?7:13:c==='planning'?6:5;}
 /** The house card takes the whole section, as Hestia Énergie's full card: its three columns need the width, and twelve
     columns are only half of a double section (Frank, 29 Dec. 2026). A size chosen in the dashboard still wins. */
 getGridOptions(){const c=this._config.card;return c==='planning'?{columns:'full',rows:'auto'}:c==='maison'?{columns:'full',rows:'auto',min_columns:6}:{columns:12,rows:'auto',min_columns:6};}
 set hass(hass:Hass){
  const other=this._hass?.connection!==hass.connection;
  this._hass=hass;
  this.setAttribute('theme',hass.themes?.darkMode===false?'light':'dark');
  if(other||!this._stop)this._follow();
 }
 connectedCallback(){super.connectedCallback();this._follow();}
 disconnectedCallback(){super.disconnectedCallback();this._unfollow();}
 private _unfollow(){this._stop?.();this._stop=undefined;window.clearTimeout(this._again);}
 private _follow(){
  this._unfollow();
  if(!this._hass||!this.isConnected)return;
  this._stop=follow(this._hass.connection,v=>{this._view=v as unknown as View;this._error=undefined;this._maybeDay();},
   e=>{this._stop=undefined;this._error=e.message??'Hestia Chauffage ne répond pas.';this._again=window.setTimeout(()=>this._follow(),30000);},
   ()=>{this._stop=undefined;this._again=window.setTimeout(()=>this._follow(),2000);});
 }
 /** The clock's last 24 hours (stove, room): asked when the card shows, then every two minutes at most; the drawers'
     days every ten minutes at most. */
 private _maybeDay(){
  const c=this._config,v=this._view,room=c.card==='piece'&&!c.court&&v?this._roomOf(v):undefined;
  // The house card's figures (1.1.0b1): asked when it shows, then every two minutes at most.
  // 1.2.0b1: a room card reads them too, for its note and its Bilan (every ten minutes: they change once a night).
  if((c.card==='maison'||room)&&this._hass&&Date.now()-this._figAt>=(room?HISTORY_MS:120_000)){
   this._figAt=Date.now();
   this._hass.callWS<HouseFig>({type:'hestia_heating/maison'}).then(f=>{this._fig=f;}).catch(()=>{/* an older integration: the card without them */});
  }
  const target=c.card==='poele'?'poele':room?`piece/${room.id}`:'';
  if(!target||!this._hass)return;
  // Another room or the stove: never show the last one's day in the meantime.
  if(target!==this._dayFor){this._day=undefined;this._hover=this._pin=undefined;}
  if(target!==this._histFor)this._hist=undefined;
  if(target!==this._dayFor||Date.now()-this._dayAt>=120_000){
   this._dayFor=target;this._dayAt=Date.now();
   this._hass.callWS<Day>({type:'hestia_heating/day',cible:target,heures:24}).then(d=>{this._day=d;}).catch(()=>{/* no recorder: no curve */});
  }
  // Hestia Énergie gives its price now but the days were read without its prices (asked while it started): ask again
  // a minute later rather than ten.
  const late=!!v?.prix_energie&&!!this._hist?.stat&&!this._hist.energie&&Date.now()-this._histAt>=60_000;
  if(target!==this._histFor||late||Date.now()-this._histAt>=HISTORY_MS){
   this._histFor=target;this._histAt=Date.now();
   this._hass.callWS<History>({type:'hestia_heating/historique',cible:target}).then(h=>{this._hist=h;}).catch(()=>{/* no statistics: no days */});
  }
 }
 private _open(path:string){history.pushState(null,'','/hestia/chauffage'+(path?'/'+path:''));window.dispatchEvent(new CustomEvent('location-changed',{bubbles:true,composed:true}));}
 private _info(path:string,label:string){return html`<button class="nw-info" aria-label=${label} @click=${()=>this._open(path)}></button>`;}
 private _chip(b:Badge){return html`<span class=${'nw-chip '+b.ton}>${b.texte}</span>`;}
 private _more(entityId:string){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));}

 render(){
  const v=this._view;
  if(this._error)return html`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">${this._error}</p></ha-card>`;
  if(!v||!v.pret)return html`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">Lecture des thermostats…</p></ha-card>`;
  const c=this._config.card;
  if(c==='piece'){
   const r=this._roomOf(v),tap=r&&this._action('tap',v),clock=r&&!this._config.court;
   if(clock&&this._config.compacte)return this._pressable(html`${this._room(v)}`,'clock small '+(this._unfolded()?'open':'folded'),v);
   return this._pressable(html`${this._room(v)}`,(tap?'tap ':'')+(clock?'clock':''),v);
  }
  if(c==='poele'&&v.poele&&this._config.compacte)return this._pressable(html`${this._stove(v)}`,'clock small '+(this._unfolded()?'open':'folded'),v);
  if(c==='poele')return this._pressable(html`${this._stove(v)}`,v.poele?'clock':'',v);
  if(c==='planning')return html`<ha-card>${this._planning(v)}</ha-card>`;
  return this._pressable(html`${this._house(v)}`,this._action('tap',v)?'tap':'',v);
 }

 /* The clock cards' pieces: the head (name, what heats, two pills, the settings' button), a drawer, its tabs, a press
    that asks again before it is sent. */
 private _head(title:string,sub:unknown,pills:unknown){
  // 1.0.0b8: the name and its line on the left, the pills on the right (Frank, 25 Nov.); the settings' button moved to
  // the card's foot (_foot), so that nothing squeezes the name.
  return html`<div class="chead"><div class="ttl"><h2 class="nw-title">${title}</h2>${sub?html`<div class="sub">${sub}</div>`:nothing}</div>
   <div class="pills">${pills}</div></div>`;
 }
 /** The card's foot (1.0.0b8): the settings' button, at the bottom as on Confort's card (« Configurer cette pièce »). */
 private _foot(path:string,label:string,word:string){
  return html`<div class="foot" @click=${(e:Event)=>e.stopPropagation()}><button class="nw-badge setb" aria-label=${label} @click=${()=>this._open(path)}>${SLIDERS}${word}</button></div>`;
 }
 /* The compact cards (1.0.0b9, Frank: « plus large que haute », « comme Confort »): the clock on the left, the sentence,
    the modes or the buttons and a short legend on its right; a press on the card or on its handle unfolds the rest (the
    drawers with their figures, the settings' button), as Confort's foldable card does. Frank: the day's figures are
    more to know, they go in the fold; the fire pot's button stays on the face. */
 private _unfolded(){return !!this._drawers.carte;}
 private _fold(){this._drawers={...this._drawers,carte:!this._unfolded()};}
 /* 1.0.1b2 (Frank, 26 Nov.: « toutes la même taille verticalement »): every compact card has the same rows, whatever it
    says: its name and its state's picture, its sentence on one line where the kind of heating was, the clock beside two
    rows of buttons and a legend of three lines, always all of them. */
 private _compact(o:{tone:string;title:string;say:{texte:string;ton?:string}|null;ticker?:unknown;pill:unknown;clock:unknown;side:unknown;legend:unknown;body:()=>unknown}){
  const open=this._unfolded();
  return html`<div class="glow" style=${`--c:var(${o.tone})`} aria-hidden="true"></div>
   <div class="top compact"><div class="chead"><h2 class="nw-title">${o.title}</h2><div class="pills">${o.pill}</div>
     ${o.ticker?html`<div class="say line ticker">${o.ticker}</div>`:html`<p class=${'say line '+(o.say?.ton??'')} title=${o.say?.texte??''}>${o.say?.texte??''}</p>`}</div>
    <div class="pair">${o.clock}<div class="side"><div class="face">${o.side}</div>${o.legend}</div></div>
   </div>
   ${open?html`<div class="unfold">${o.body()}</div>`:nothing}
   <button class="handle" aria-expanded=${open?'true':'false'} aria-label=${open?'Replier la carte':'Déplier la carte'}
    @click=${(e:Event)=>{e.stopPropagation();this._fold();}}><i></i></button>`;
 }
 /** The compact cards' pill (1.0.1b2, Frank): the state's picture rather than words, which leaves the clock's middle to
     the temperatures; a figure beside it (the stove's flame, a room's demand), and the words only for what a picture
     cannot say (a window open, a load shed, an alarm). */
 private _artPill(art:TemplateResult,tone:string,label:string,figure:string,middle=25){
  // The picture centred in its pill (1.1.0b3, Frank): `middle` is the height its drawing is centred on.
  return html`<span class=${'pill art-pill '+tone+(figure?'':' solo')} role="img" aria-label=${label} title=${label}><svg class="art" viewBox=${`0 ${middle-27} 64 54`} aria-hidden="true">${art}</svg>${
   figure?html`<b>${figure}</b>`:nothing}</span>`;
 }
 private _roomArtPill(r:Room,art:TemplateResult,mid:number){
  const text=r.badge.ton==='alert'||r.badge.ton==='act'||r.etat==='arret'||r.etat==='inconnu';
  if(text)return this._artPill(art,r.badge.ton==='alert'||r.badge.ton==='act'?r.badge.ton:'off',r.badge.texte,r.badge.texte,mid);
  if(r.etat==='chauffe'&&r.poele)return this._artPill(art,'stove',`Chauffe par le poêle`,'',mid);
  if(r.etat==='chauffe'||r.etat==='rafraichit'){
   const cool=r.etat==='rafraichit',pct=r.demande_pct,word=cool?'Rafraîchit':'Chauffe';
   return this._artPill(art,cool?'cold':'heat',pct!=null?`${word}, demande ${pct} %`:word,pct!=null?`${pct} %`:'',mid);
  }
  return this._artPill(art,'off','Ne chauffe pas','',mid);
 }
 /** The halo behind a clock card (1.2.0b13, Frank: « orange quand le chauffage est en chauffe, et bleu non »): orange
     while it heats (the stove's orange for its room), red on an alert, blue otherwise. */
 private _roomTone(r:Room){
  if(r.badge.ton==='alert')return '--nw-alert';
  if(r.etat==='chauffe')return '--nw-fire';
  return '--nw-cold';
 }
 private _stoveTone(s:Stove){return s.etat==='alarme'?'--nw-alert':s.en_feu?'--nw-fire':'--nw-cold';}
 /** The top of a clock card (1.4.0b5, the charter's « haut de carte », palette « Crépuscule »): its name and pills, a
     kicker, the sentence large, a line; the colour of what happens behind it, fading over the clock. */
 private _crest(mood:string,name:string,pills:unknown,kicker:unknown,title:string,line:unknown){
  return html`<div class="lueur" data-c=${mood} aria-hidden="true"></div><div class="nw-band crest haut" data-c=${mood}>
   <div class="chead"><div class="ttl"><h2 class="nw-title">${name}</h2></div><div class="pills">${pills}</div></div>
   <p class="nw-band-kicker">${kicker}</p><p class=${'nw-band-title'+(title.length>22?' long':'')}>${tight(title)}</p>
   ${line&&line!==nothing?html`<p class="nw-band-line">${line}</p>`:nothing}</div>`;
 }
 /** The colour of a room's top: red for an alert, orange for a gesture asked, gold while it heats, blue otherwise. */
 private _roomMood(r:Room){
  if(r.badge.ton==='alert')return 'urgent';
  if(r.badge.ton==='act')return 'action';
  return r.etat==='chauffe'?'fire':'calm';
 }
 /** The stove's: red for an alarm, orange for the fire pot to clean or a question waiting for an answer, gold while it
     burns; grey for anything else to look at (it does not answer, an order did not go through), blue otherwise. */
 private _stoveMood(s:Stove){
  if(s.etat==='alarme'||s.alarme||s.phrase?.ton==='alert')return 'urgent';
  if(s.conso?.brasier?.a_nettoyer||(s.pilote?.mode==='entier'&&s.pilote.conduite?.question))return 'action';
  if(s.en_feu)return 'fire';
  return s.phrase?.ton==='act'?'neutral':'calm';
 }
 /** A room's kicker and sentence, from what it does now and its set point. */
 private _roomWords(r:Room):[string,string]{
  const t=r.temperature,c=r.consigne;
  if(r.badge.ton==='alert'||r.badge.ton==='act')return ['À voir',r.raison??cap(r.badge.texte)];
  if(r.etat==='inconnu')return ['Maintenant','Le thermostat ne répond pas'];
  if(r.etat==='arret')return ['Maintenant','Thermostat à l’arrêt'];
  if(r.etat==='chauffe'){
   const k=r.poele?'Chauffe par le poêle':r.demande_pct!=null?`Chauffe à ${r.demande_pct} %`:'En chauffe';
   return [k,c==null?'En chauffe':t!=null&&t>=c?`Tient ${deg(c)}`:`Monte vers ${deg(c)}`];
  }
  if(r.etat==='rafraichit')return ['Rafraîchit',c!=null?`Descend vers ${deg(c)}`:'Rafraîchit'];
  if(t!=null&&c!=null&&t<c-.5)return ['Maintenant',`Consigne ${deg(c)}`];
  return ['Maintenant','À température'];
 }
 private _drawer(key:string,title:string,say:string,byDefault:boolean,body:()=>unknown,cls=''){
  const open=this._drawers[key]??byDefault;
  // A press in a drawer is never a tap on the card.
  return html`<div class=${'dbox '+cls} @click=${(e:Event)=>e.stopPropagation()}>
   <button class="nw-fold-head drawer" aria-expanded=${open?'true':'false'} @click=${()=>{this._drawers={...this._drawers,[key]:!open};}}>
    <span class="dt"><span class="nw-label">${title}</span>${say?html`<span class="nw-sum">${say}</span>`:nothing}</span><span class="nw-chevron"><i class="nw-chev"></i></span></button>
   ${open?html`<div class="dbody">${body()}</div>`:nothing}</div>`;
 }
 private _tabbar(key:string,tabs:[string,string][],label:string){
  const on=this._tab(key,tabs);
  return html`<div class="tabs" role="tablist" aria-label=${label}>${tabs.map(([id,l])=>html`<button class="tab" role="tab"
   aria-selected=${id===on?'true':'false'} @click=${()=>{this._tabs={...this._tabs,[key]:id};}}>${l}</button>`)}</div>`;
 }
 private _tab(key:string,tabs:[string,string][]){const t=this._tabs[key];return tabs.some(x=>x[0]===t)?t:tabs[0][0];}
 private async _press(key:string,run:()=>Promise<unknown>,confirm=false){
  if(confirm&&this._confirm!==key){
   this._confirm=key;
   window.setTimeout(()=>{if(this._confirm===key)this._confirm=undefined;},CONFIRM_MS);
   return;
  }
  this._confirm=undefined;this._busy=key;this._refused=undefined;
  try{await run();}
  catch(e){this._refused=`Ce n’est pas passé : ${(e as {message?:string}).message??'pas de réponse'}.`;}
  finally{this._busy=undefined;}
 }
 private _service(o:Order){
  const [domain,service]=o.service.split('.');
  return this._hass!.callService(domain,service,{...(o.donnees??{}),entity_id:o.entity_id});
 }
 /** « Allumer » or « Éteindre » (1.2.0b8, Frank, 29 November: pressed twice, nothing said, the stove's cloud had
     refused it). Sent through Hestia, which answers with what the stove's integration said; then checked: a stove that
     has not changed state after 2 min 30 has not taken it. An older integration: the order straight, as before. */
 private async _power(s:Stove,lit:boolean,o:Order){
  let res:{ok:boolean;erreur?:string|null};
  try{res=await this._hass!.callWS({type:'hestia_heating/poele_bouton',geste:lit?'eteindre':'allumer'});}
  catch(e){
   if((e as {code?:string}).code!=='unknown_command')throw e;
   await this._service(o);res={ok:true};
  }
  if(!res.ok){this._sent=undefined;throw new Error(res.erreur??'pas de réponse');}
  const sent={lit,at:Date.now()};this._sent=sent;
  window.setTimeout(()=>{if(this._sent===sent&&this._stoveLit()===lit){this._sent={...sent,late:true};}},STOVE_ORDER_MS);
 }
 private _stoveLit(){const s=this._view?.poele;return s?!!(s.allume??(s.en_feu||s.etat==='allumage')):undefined;}
 /** The note under the stove's buttons: the order still not taken, or what went wrong with the last press. */
 private _powerNote(lit:boolean){
  const sent=this._sent;
  if(sent&&sent.lit!==lit)return this._refused??null;
  if(sent?.late)return `Le poêle n’a pas pris l’ordre « ${sent.lit?'Éteindre':'Allumer'} » : il n’a pas changé d’état. Sa liaison (cloud ou Bluetooth) ne répond peut-être pas : réessayez, ou essayez depuis son application.`;
  return this._refused??null;
 }
 private _toSettings(){return html`<button class="link" @click=${()=>this._open('reglages')}>Ouvrir les réglages</button>`;}

 /* A room's card: a tap opens its thermostat, its page in the tab, or nothing (the card's settings, « Clic sur la
    carte »). A press on a mode or on « i » is not a tap on the card. */
 private _roomOf(v:View){return v.pieces.find(x=>x.id===this._config.piece)??v.pieces[0];}
/** The room a press acts on: the card's room, the stove's room for the stove's card, none for the house. */
 private _pressRoom(v:View){const c=this._config.card;return c==='piece'?this._roomOf(v):c==='poele'?v.pieces.find(p=>p.poele):undefined;}
 /** What a short or a long press does on this card, '' for nothing: the setting, else the card's own default (a
     compact card unfolds, a room's card opens its thermostat, a long press opens the page), and never what this card
     cannot do (a thermostat it has not, a fold it has not). */
 private _action(kind:'tap'|'hold',v:View):string{
  const c=this._config.card,small=!!this._config.compacte&&!this._config.court&&(c==='piece'||c==='poele');
  const set=kind==='tap'?this._config.tap_action:this._config.hold_action;
  let t=set??(kind==='hold'?'page':small?'volet':c==='piece'?'thermostat':'none');
  const r=this._pressRoom(v);
  if(t==='volet'&&!small)t='none';
  if(t==='thermostat'&&!r?.principal)t=c==='piece'?'page':'none';
  if(t==='boost'&&(!r?.principal||r.recopie||!(r.modes??[]).includes('boost')))t='none';
  return t==='none'?'':t;
 }
 private _act(t:string,v:View){
  const c=this._config.card,r=this._pressRoom(v);
  if(t==='volet')this._fold();
  else if(t==='thermostat'&&r?.principal)this._more(r.principal);
  else if(t==='page')this._open(c==='piece'&&r?'pieces/'+r.id:c==='poele'?'poele':'');
  else if(t==='boost'&&r)this._boost(r);
 }
 /** Boost, and back to the mode it was on (the one before Boost, else Confort). The user's press, as a mode button. */
 private _boost(r:Room){
  if(!r.principal)return;
  if(r.preset==='boost'){const back=this._before[r.principal]??((r.modes??[]).includes('comfort')?'comfort':(r.modes??[]).find(m=>m!=='boost'&&m!=='none'));if(back)void this._setMode(r,back);}
  else{if(r.preset)this._before[r.principal]=r.preset;void this._setMode(r,'boost');}
 }
 /** Whether a press landed on something of its own: a button, a link, a field, an hour of the clock, the fold's body. */
 private _own(e:Event){return e.composedPath().some(n=>n instanceof Element&&n!==e.currentTarget&&(['BUTTON','A','INPUT','SELECT','TEXTAREA'].includes(n.tagName)
  ||n.classList.contains('unfold')||n.classList.contains('hit')||n.getAttribute('role')==='tab'));}
 private _pressable(body:unknown,cls:string,v:View){
  const tap=this._action('tap',v),hold=this._action('hold',v);
  const down=(e:PointerEvent)=>{if(!hold||e.button!==0||this._own(e))return;window.clearTimeout(this._hold?.timer);
   this._hold={x:e.clientX,y:e.clientY,held:false,timer:window.setTimeout(()=>{if(this._hold){this._hold.held=true;this._act(hold,v);}},HOLD_MS)};};
  const move=(e:PointerEvent)=>{if(this._hold&&!this._hold.held&&Math.hypot(e.clientX-this._hold.x,e.clientY-this._hold.y)>10){window.clearTimeout(this._hold.timer);this._hold=undefined;}};
  const stop=()=>{if(this._hold&&!this._hold.held){window.clearTimeout(this._hold.timer);this._hold=undefined;}};
  const click=(e:MouseEvent)=>{
   if(this._hold?.held){this._hold=undefined;return;}
   if(this._own(e))return;
   // On a compact card that unfolds, a press on the clock opens the thermostat, as before 1.2.0b7.
   const onClock=e.composedPath().some(n=>n instanceof Element&&n.classList.contains('wheel'));
   const t=onClock&&tap==='volet'?(this._config.card==='piece'&&this._pressRoom(v)?.principal?'thermostat':''):tap;
   if(t)this._act(t,v);
  };
  const key=(e:KeyboardEvent)=>{if(e.key!=='Enter'&&e.key!==' '||this._own(e)||e.target!==e.currentTarget)return;e.preventDefault();const t=e.shiftKey?hold:tap;if(t)this._act(t,v);};
  return html`<ha-card class=${cls} tabindex=${tap||hold?0:nothing} @pointerdown=${down} @pointermove=${move} @pointerup=${stop} @pointercancel=${stop} @pointerleave=${stop}
   @click=${click} @keydown=${key} @contextmenu=${(e:Event)=>{if(this._hold?.held)e.preventDefault();}}>${body}</ha-card>`;
 }

 /* A room's modes: the thermostat's own presets. The press is the user's, sent from this browser as Home Assistant's
    own thermostat card does; never to a thermostat copied from another house (a lab), where it would reach that
    house. */
 /** Whether the card shows the thermostat's modes as buttons: then the chosen one says the mode, no pill repeats it
     (1.0.0b8, Frank: « confort » said twice). */
 private _modeButtons(r:Room){return !!r.principal&&(r.modes??[]).some(m=>m!=='none');}
 private _modes(r:Room){
  const modes=[...(r.modes??[])].filter(m=>m!=='none').sort((a,b)=>modeRank(a)-modeRank(b));
  if(!modes.length||!r.principal)return nothing;
  const p=this._pending,pending=p&&p.id===r.principal&&Date.now()-p.at<PENDING_MS&&r.preset!==p.mode?p.mode:null,on=pending??r.preset;
  const locked=!!r.recopie;
  // 1.0.1b2 (Frank: « il manque la consigne à atteindre »): each mode's set point on its button; a thermostat that does
  // not give them shows its set point now on the mode it is on.
  const at=(m:string)=>r.consignes?.[m]??(m===r.preset&&!pending?r.consigne:null);
  // A press here, even on a greyed button, is never a tap on the card.
  return html`<div class="modes" role="group" aria-label="Mode du thermostat" style=${`--n:${Math.min(modes.length,4)}`} @click=${(e:Event)=>e.stopPropagation()}>
   ${modes.map(m=>html`<button type="button" class=${'mode '+(MODE_TONE[m]??'heat')+(m===on?' on':'')} aria-pressed=${m===on} ?disabled=${locked}
     title=${locked?'Thermostat recopié d’une autre maison : rien ne lui est envoyé.':''} @click=${()=>this._setMode(r,m)}><span class="mw">${MODE_WORD[m]??m}</span>${
     at(m)!=null?html`<span class="mt">${num(at(m)!)}°</span>`:nothing}</button>`)}</div>
   ${r.vt?.temporise&&modes.includes('boost')&&!locked&&!this._config.compacte?html`<div class="timed" @click=${(e:Event)=>e.stopPropagation()}>${r.vt.derogation?.mode?
    html`<button type="button" class="link" @click=${()=>this._timed(r,null)}>Arrêter le ${(MODE_WORD[r.vt.derogation.mode]??r.vt.derogation.mode).toLowerCase()} et reprendre le planning</button>`:
    html`<button type="button" class="mode act" @click=${()=>this._timed(r,60)}><span class="mw">Boost 1 h</span><span class="mt">puis le planning</span></button>`}</div>`:nothing}
   ${locked?html`<p class="note">Thermostat recopié d’une autre maison : les modes se choisissent là-bas.</p>`:this._refused?html`<p class="note bad">${this._refused}</p>`:nothing}`;
 }
 /** A timed preset of Versatile Thermostat (1.4.0b1): the user's own press, as from its card; it goes back by itself. */
 private async _timed(r:Room,minutes:number|null){
  if(!this._hass||!r.principal||r.recopie)return;
  this._refused=undefined;
  try{await this._hass.callService('versatile_thermostat',minutes?'set_timed_preset':'cancel_timed_preset',
   minutes?{entity_id:r.principal,preset:'boost',duration_minutes:minutes}:{entity_id:r.principal});}
  catch(e){this._refused=`Le thermostat n’a pas pris le boost : ${(e as {message?:string}).message??'pas de réponse'}.`;}
 }
 private async _setMode(r:Room,mode:string){
  if(!this._hass||!r.principal||r.recopie||mode===r.preset)return;
  this._pending={id:r.principal,mode,at:Date.now()};this._refused=undefined;
  window.setTimeout(()=>{if(this._pending?.at&&Date.now()-this._pending.at>=PENDING_MS)this._pending=undefined;},PENDING_MS+50);
  try{await this._hass.callService('climate','set_preset_mode',{entity_id:r.principal,preset_mode:mode});}
  catch(e){this._pending=undefined;this._refused=`Le thermostat n’a pas pris « ${MODE_WORD[mode]??mode} » : ${(e as {message?:string}).message??'pas de réponse'}.`;}
 }

 /* 1 · La maison. 1.6.0 (Frank, 29 Dec.: « réutiliser la nouvelle thématique d'Énergie, avec la même disposition : à gauche,
    et ce qu'il y a à faire juste à droite », circle A of the mock-up): the day's circle on the card's colour, what there is
    to do large beside it, the day's figures; then the rooms, today's money and the last seven days in three panels; the
    last 30 days, the Bilan and the house stay folded. One column on a phone, the gesture first. */
 private _house(v:View){
  const f=this._fig,out=v.dehors,a=this._advice(v,f),m=v.planning.maintenant_min,next=v.planning.prochains[0];
  const time=`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`,day=v.planning.jour?new Date(v.planning.jour+'T12:00'):new Date();
  const date=`${DAYS[day.getDay()]} ${day.getDate()} ${MONTHS[day.getMonth()]}`;
  const night=out?.nuit_min!=null?`${deg(out.nuit_min)} cette nuit`:'';
  const own=(e:Event)=>e.stopPropagation();
  const panels=[html`<section class="sec"><h3 class="nw-title">Les pièces <small>température / consigne</small></h3>
    <div class="rooms" role="list">${v.pieces.map(r=>this._houseRoom(r))}</div></section>`,f?this._cost(v,f):null,f?this._week(f):null].filter(x=>x&&x!==nothing);
  return html`<div class="nw-band crest house" data-c=${a.c}>
    <div class="cr-top"><h2 class="nw-title">${this._config.name||'Chauffage'}</h2><span class="cr-r">${night?html`<span>${night}</span>`:nothing}<span class="date">${date}</span><span>${time}</span></span>${this._info('','Ouvrir l’onglet Chauffage')}</div>
    <div class="face"><div class="nw-band-text"><p class="nw-band-kicker">${a.kicker}</p>
      <p class=${`nw-band-title${a.title.length>24?' long':''}`}>${tight(a.title)}</p>${a.line?html`<p class="nw-band-line">${tight(a.line)}</p>`:nothing}
      ${a.stake?html`<div class="stake"><p><b>${a.stake.n}</b> ${a.stake.rest}</p>${a.stake.part!=null?html`<div aria-hidden="true"><i style=${`width:${(Math.max(0,Math.min(1,a.stake.part))*100).toFixed(1)}%`}></i></div>`:nothing}</div>`:nothing}
      ${a.buttons?html`<div class="gestes" @click=${own}>${a.buttons}</div>`:nothing}
      ${this._refused?html`<p class="more" role="alert">${this._refused}</p>`:nothing}
      ${a.note?html`<p class="more">${a.note}</p>`:nothing}
      ${a.also?html`<p class="more"><b>Aussi</b> ${a.also}</p>`:nothing}
      ${next?html`<p class="more"><b>Ensuite</b> ${when(next.a)}, ${next.texte}</p>`:nothing}</div>
     ${this._circle(v,f)}${f?this._figures(v,f):nothing}</div></div>
   <div class=${`panels n${panels.length}`}>${panels}</div>
   ${f?html`<div class="folds">${this._monthFold(f)}${this._report(v,f)}${this._houseFold(v,f)}</div>`:nothing}`;
 }
 /** What there is to do now (1.6.0), one thing only, the most urgent first: the stove's alarm, Hestia's question, the fire
     pot to clean, the stove stopped by Hestia's safety, a souci of the brick's health, a tip of the last seven days; else
     « Rien à faire », gold while it heats and blue otherwise. */
 private _advice(v:View,f?:HouseFig):Advice{
  const s=v.poele,see=html`<button class="go" @click=${()=>this._open('poele')}>Voir le poêle</button>`;
  if(s&&(s.etat==='alarme'||s.alarme)){
   const t=s.alarme_texte??'',empty=/granul|pellet|réservoir/i.test(t)||!!s.soucis?.some(x=>x.sujet==='reservoir');
   return {c:'urgent',kicker:'Le poêle est en alarme',title:empty?'Remettez des granulés':'Regardez le poêle',
    line:t?`Il affiche « ${t} ». Une fois réglé, acquittez l’alarme sur le poêle.`:'Une fois réglé, acquittez l’alarme sur le poêle.',buttons:see};
  }
  const q=s?.pilote?.mode==='entier'?s.pilote.conduite?.question:null;
  if(s&&q&&(q.sujet==='saison'||q.sujet==='flamme1')){
   const low=q.sujet==='flamme1',busy=this._busy==='oui'||this._busy==='non'||!!s.copie;
   const answer=(r:string)=>()=>void this._press(r,()=>this._hass!.callWS({type:'hestia_heating/repondre',reponse:r}));
   return {c:'action',kicker:'Hestia vous demande',title:low?'Passer en flamme 1 ?':'Allumer le poêle ?',line:low?s.pilote?.texte??'':q.texte,
    buttons:html`<button class="go" ?disabled=${busy} @click=${answer('oui')}>${low?'Oui, flamme 1':'Oui, allumer'}</button><button ?disabled=${busy} @click=${answer('non')}>Non</button>`,
    note:q.reste_min!=null?low?`Sans réponse dans ${q.reste_min} min, le poêle reste en flamme 2.`:`Sans réponse dans ${q.reste_min} min, Hestia garde le boost et surveille la pièce.`:undefined};
  }
  const pot=s?.conso?.brasier;
  if(s&&pot?.a_nettoyer)return {c:'action',kicker:'À faire',title:'Nettoyez le brasier',
   line:s.en_feu?'Le poêle brûle : attendez qu’il soit éteint et froid.':'Le poêle est éteint : dès qu’il est froid, c’est le bon moment.',
   stake:pot.kg!=null?{n:`${num(pot.kg)} kg brûlés`,rest:`depuis le dernier nettoyage, pour ${num(pot.seuil_kg)} kg prévus`,part:pot.kg/Math.max(1,pot.seuil_kg)}:undefined,
   buttons:html`<button class="go" ?disabled=${this._busy==='clean'} @click=${()=>this._press('clean',()=>this._hass!.callWS({type:'hestia_heating/brasier_nettoye'}),true)}>${this._confirm==='clean'?'Remettre à zéro ?':'J’ai nettoyé'}</button>`};
  // Its thermostat simply off (the summer) is the household's choice, not something to do.
  if(s?.securite&&s.securite.raison!=='eteint')return {c:'action',kicker:'Sécurité de Hestia',title:'Le poêle ne démarre plus',line:s.securite.texte,buttons:see};
  if(s?.phrase?.ton==='alert'){const [head,...rest]=s.phrase.texte.split(' : ');return {c:'urgent',kicker:'Le poêle',title:head,line:rest.length?`${cap(rest.join(' : '))}.`:'',buttons:see};}
  const x=s?.soucis?.[0];
  if(x)return {c:'neutral',kicker:'À vérifier',title:said(x),line:x.texte,buttons:see};
  const [tip,other]=f?.bilan?.conseils.semaine??[];
  if(tip){
   const month=f!.bilan!.maison.mois,all=month&&month.jours>=20?month.tuiles.cout?.eur as number|null|undefined:null;
   return {c:'benefit',kicker:tip.gain_mois!=null?'Pour dépenser moins':'Pour plus de confort',title:tip.court??tip.titre,line:tip.ligne??tip.texte,
    stake:tip.gain_mois==null?undefined:{n:`Environ ${num(tip.gain_mois,tip.gain_mois<10?1:0)} € par mois`,rest:all?`à gagner, sur ${num(all,0)} € de chauffage`:'à gagner',part:all?tip.gain_mois/all:undefined},
    also:other?.titre};
  }
  return {c:v.maison.etat==='chauffe'?'fire':'calm',kicker:'En ce moment',title:'Rien à faire',line:v.maison.titre};
 }
 /** « Radiateurs », or « Électrique » where a heat pump, a floor or an air conditioner heats too. */
 private _elec(v:View){return v.pieces.some(r=>!r.poele&&['clim','pac','plancher'].includes(r.type??''))?'Électrique':'Radiateurs';}
 /** The day's circle (circle A): one bar an hour, outwards the stove's kilos (else the gas, else the electricity), inwards
     the radiators' kWh, each at its own scale; the hours to come in grey, as yesterday was. An hour hovered, tapped or
     reached with the keyboard says its figures in the middle, else the house's temperature and its slope. */
 private _circle(v:View,f?:HouseFig){
  const t=f?.heures?.aujourdhui??{},y=f?.heures?.hier??{},m=v.planning.maintenant_min/60,hour=Math.floor(m),R=98;
  type Track={rows:(number|null)[];cls:string;unit:string;of:string;top:number};
  const track=(k:keyof ByHour,cls:string,unit:string,of:string,least:number):Track|null=>{
   const rows=Array.from({length:24},(_,i)=>(i>hour?y[k]?.[i]:t[k]?.[i])??null);
   return t[k]||y[k]?{rows,cls,unit,of,top:Math.max(least,...(t[k]??[]).map(x=>x??0),...(y[k]??[]).map(x=>x??0))}:null;};
  const elec=track('kwh','el','kWh',this._elec(v)==='Radiateurs'?'de radiateurs':'d’électricité',.3);
  const main=(v.poele?track('kg','st','kg','de granulés',.5):null)??track('gaz','gz','kWh','de gaz',.5),outer=main??elec,inner=main?elec:null;
  const pick=this._pin??this._hover,far=(i:number)=>{const k=Math.abs(i-(pick??i));return Math.min(k,24-k);};
  const line=(i:number,a:number,b:number)=>`M${at(i+.5,a)}L${at(i+.5,b)}`;
  const bars=Array.from({length:24},(_,i)=>{const o=outer?.rows[i]??0,n=inner?.rows[i]??0,grow=pick==null?0:far(i)===0?8:far(i)===1?3:0;
   return svg`<g class=${pick==null?'':far(i)===0?'on':far(i)===1?'near':'far'}>${o>0?svg`<path class=${i>hour?'next':outer!.cls} d=${line(i,R+1,R+4+o/outer!.top*40+grow)}></path>`:nothing}
    ${n>0?svg`<path class=${i>hour?'next':inner!.cls} d=${line(i,R-13,R-15-n/inner!.top*24)}></path>`:nothing}</g>`;});
  const say=(i:number):[string,string,string]=>{
   const got=[outer,inner].filter((x):x is Track=>!!x&&(x.rows[i]??0)>0),q=(x:Track)=>`${fine(x.rows[i]!)} ${x.unit}`;
   const range=`${i} h – ${i===hour?'maintenant':`${i+1} h`}${i>hour?' · hier':''}`;
   return got.length?[q(got[0]),range,got[1]?`et ${q(got[1])}`:got[0].of]:['—',range,'rien n’a chauffé'];};
  const slopes=v.pieces.map(r=>r.pente).filter((x):x is number=>x!=null&&Number.isFinite(x)),slope=slopes.length?slopes.reduce((a,b)=>a+b,0)/slopes.length:null;
  const mid=pick!=null?say(pick):[v.maison.temperature!=null?`${num(v.maison.temperature)}°`:'—','dans la maison',
   slope==null?'':Math.abs(slope)<.05?'stable':`${slope>0?'+':'−'}${num(Math.abs(slope))} °C par heure`];
  const [hx,hy]=spot(m,R+50),pin=(e:Event,i:number)=>{e.stopPropagation();this._pin=this._pin===i?undefined:i;};
  const key=(e:KeyboardEvent,i:number)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin(e,i);}else if(e.key==='Escape')this._pin=undefined;};
  return html`<svg class="dial" viewBox="0 0 340 340" role="group" aria-label=${`La maison est à ${deg(v.maison.temperature)}. Le chauffage d’aujourd’hui, heure par heure`} @pointerleave=${()=>{this._hover=undefined;}}>
   <circle class="ring" cx="170" cy="170" r=${R-6}></circle><g class="bars24">${bars}</g>
   ${([[0,'middle',0],[6,'start',4],[12,'middle',8],[18,'end',4]] as [number,string,number][]).map(([h,anchor,dy])=>{const [x,yy]=spot(h,R+58);return svg`<text x=${x} y=${yy+dy} text-anchor=${anchor}>${h} h</text>`;})}
   <path class="now" d=${`M${at(m,R-10)}L${at(m,R+50)}`}></path><circle class="dot" cx=${hx} cy=${hy} r="4.5"></circle>
   <text class=${`cv${pick!=null?' pk':''}`} x="170" y="168">${mid[0]}</text><text class="cl" x="170" y="188">${mid[1]}</text><text class="cl" x="170" y="204">${mid[2]}</text>
   ${outer?Array.from({length:24},(_,i)=>svg`<path class="spoke" data-k=${i} d=${line(i,60,164)} tabindex="0" role="button" aria-pressed=${this._pin===i?'true':'false'} aria-label=${say(i).join(', ')}
    @pointerenter=${()=>{this._hover=i;}} @focus=${()=>{this._hover=i;}} @blur=${()=>{this._hover=undefined;}} @click=${(e:Event)=>pin(e,i)} @keydown=${(e:KeyboardEvent)=>key(e,i)}></path>`):nothing}</svg>`;
 }
 /** Today's heating by what gave it: its quantity large, its euros, the off-peak share; then the week's note; the
     circle's legend under them. */
 private _figures(v:View,f:HouseFig){
  const t=f.aujourdhui,m=t.argent??{},gas=f.energies?.gaz?.etat==='pret',week=f.bilan?.maison?.semaine?.note,elec=this._elec(v),h=f.heures;
  const tile=(c:string,name:string,value:string,unit:string,small:unknown,more:unknown=nothing)=>html`<div class="cstat" style=${`--c:${c}`}><span><i></i>${name}</span><b>${value}${unit?html`<small class="u"> ${unit}</small>`:nothing}</b><small>${small}</small>${more}</div>`;
  const hc=m.kwh_hc??0,hp=Math.max(0,(m.kwh_periode??0)-hc);
  const tiles=[
   v.poele&&t.kg!=null?tile('var(--hc-stove)','Poêle',num(t.kg),'kg',m.granules!=null?html`<strong>${eur(m.granules)}</strong> de granulés`:'de granulés'):null,
   t.kwh!=null&&(t.kwh>0||!gas)?tile('var(--hc-demand)',elec,num(t.kwh),'kWh',m.electrique!=null?html`<strong>${eur(m.electrique)}</strong> d’électricité`:'prix du kWh à donner dans Réglages',
    hc+hp>0?html`<div class="cbar"><i style=${`flex:${hp};background:var(--hc-demand)`}></i><i style=${`flex:${hc};background:var(--nw-cold)`}></i></div>
     <div class="cbk"><span><i style="background:var(--hc-demand)"></i>${num(hp)} pleines</span><span><i style="background:var(--nw-cold)"></i>${num(hc)} creuses</span></div>`:nothing):null,
   gas?t.gaz_direct&&t.gaz_kwh!=null?tile('var(--hc-gaz)','Gaz',num(t.gaz_kwh),'kWh',m.gaz!=null?html`<strong>${eur(m.gaz)}</strong> pour chauffer`:'pour chauffer'):tile('var(--hc-gaz)','Gaz','—','','une fois la journée finie'):null,
   week?tile(NOTE_TONE[week.lettre]??'var(--nw-ok)','Note de la semaine',week.lettre,`${week.note}/100`,week.mot,html`<div class="cbar"><i style=${`flex:${week.note};background:var(--c)`}></i><i style=${`flex:${100-week.note}`}></i></div>`):null].filter(Boolean);
  const has=(k:keyof ByHour)=>!!(h?.aujourdhui?.[k]||h?.hier?.[k]),dot=(c:string,w:string)=>html`<span><i style=${`--c:${c}`}></i>${w}</span>`;
  const legend=has('kg')||has('kwh')||has('gaz');
  if(!tiles.length&&!legend)return nothing;
  return html`<div class="ct">${tiles.length?html`<p class="cday">Aujourd’hui</p><div class="cstats">${tiles}</div>`:nothing}
   ${legend?html`<div class="nw-legend">${v.poele&&has('kg')?dot('var(--hc-stove)','poêle'):has('gaz')?dot('var(--hc-gaz)','gaz'):nothing}${has('kwh')?dot('var(--hc-demand)',elec.toLowerCase()):nothing}
    ${h?.hier?dot('color-mix(in srgb, var(--nw-fg) 22%, transparent)','hier, à la même heure'):nothing}<span class="hint">touchez une heure pour ses chiffres</span></div>`:nothing}</div>`;
 }
 /** 2 · Combien ça coûte ? Today's money in large, against yesterday at equal cold, then as two bars, today so far and
     yesterday up to the same time; what heated the longest, room by room. */
 private _cost(v:View,f:HouseFig){
  const t=f.aujourdhui,m=t.argent??{};
  // 1.2.0b27: a house heated by a gas boiler; today's gas is counted once the day is over, never said as 0 €.
  // With a gas counter read live (Réglages), today's gas so far counts at once, and the card says what burns now.
  const gas=f.energies?.gaz?.etat==='pret',live=gas&&!!t.gaz_direct&&t.gaz_kwh!=null;
  const euros=(m.electrique!=null||m.granules!=null||live)&&!(live&&m.gaz==null);
  const [st,el,gz]=euros?[v.poele?m.granules??0:0,m.electrique??0,live?m.gaz??0:0]:[0,t.kwh??0,live?t.gaz_kwh??0:0],total=st+el+gz;
  const onlyGas=gas&&!live&&!total&&!t.kwh,fmt=(x:number)=>euros?eur(x):`${num(x)} kWh`;
  const value=onlyGas||!euros&&t.kwh==null&&!live?'—':fmt(total);
  const y=f.hier_meme_heure,same=y&&(y.base==='eur')===euros&&(euros||!v.poele&&!gas)?y:null,max=Math.max(.01,total,same?.valeur??0);
  const c=f.froid_egal,x=c?.vs_hier,out=c?.dehors_vs_hier;
  const row=(w:string,cls:string,a:number,b:number,g:number)=>html`<div class=${`duo ${cls}`}><span>${w}</span><div>${([['st',a],['gz',g],['el',b]] as [string,number][]).filter(([,n])=>n>0).map(([k,n])=>html`<i class=${k} style=${`width:${(n/max*100).toFixed(1)}%`}></i>`)}</div><b>${fmt(a+b+g)}</b></div>`;
  const rooms=v.pieces.map(r=>({nom:r.nom,poele:r.poele,min:t.pieces?.[r.id]??0})).filter(r=>r.min>=5).sort((a,b)=>b.min-a.min).slice(0,5),longest=rooms[0]?.min??1;
  return html`<section class="sec"><h3 class="nw-title">Aujourd’hui <small>jusqu’à maintenant</small></h3>
   <p class="hero"><b>${value}</b>${x==null?nothing:html`<span class=${'pill '+(x===0?'':x<0?'good':'bad')} title="Face à hier, à froid égal">${x===0?'comme hier à froid égal':`${x<0?'−':'+'}${Math.abs(x)} % à froid égal`}</span>`}</p>
   ${same&&!onlyGas?html`${row('auj.','now',st,el,gz)}${row('hier','',same.granules,same.electrique,same.gaz??0)}`:nothing}
   <p class="k">${[onlyGas?'Le gaz se compte une fois la journée finie.':same?'Hier, à la même heure.':'',out!=null&&Math.abs(out)>=0.3?`Il fait ${num(Math.abs(out))} °C de ${out>0?'plus':'moins'} qu’hier.`:''].filter(Boolean).join(' ')}</p>
   ${gas?this._gasNow(f):nothing}
   ${rooms.length?html`<div class="who"><span class="k">Temps de chauffe</span>${rooms.map(r=>html`<p><span>${r.nom}</span><i><u class=${r.poele?'st':'el'} style=${`width:${Math.round(r.min/longest*100)}%`}></u></i><b>${dur(r.min)}</b></p>`)}</div>`:nothing}
   ${this._dailyEnergies(f)}</section>`;
 }
 /** The last seven days, today last: electricity, pellets and gas stacked. */
 private _week(f:HouseFig){
  const days=f.jours.slice(-7);
  if(days.length<2)return nothing;
  const {euros,el,gr,gz,all,fmt}=dayParts(days),max=Math.max(0.01,...days.map(all)),n=days.length,sum=days.reduce((a,d)=>a+all(d),0);
  // A day whose gas is not counted yet (1.2.0b27) is written « — », never 0, and stays out of the mean.
  const past=days.slice(0,-1).filter(d=>!d.gaz_inconnu),mean=past.length?past.reduce((a,d)=>a+all(d),0)/past.length:null;
  // The last day is today's, still running (house_journal.house: the past days, then today).
  const word=(d:string,i:number)=>i===n-1?'auj.':DAY_SHORT[new Date(d+'T12:00').getDay()];
  return html`<section class="sec"><h3 class="nw-title">${n} derniers jours</h3>
   <p class="hero"><b>${fmt(sum)}</b>${mean!=null?html`<span>${fmt(mean)} par jour</span>`:nothing}</p>
   <div class="wcols" role="img" aria-label=${days.map((d,i)=>`${word(d.jour,i)} ${d.gaz_inconnu&&!all(d)?'pas encore compté':fmt(all(d))}`).join(', ')} style=${`--n:${n}`}>${days.map((d,i)=>{const v=all(d);
    return html`<div class=${i===n-1?'today':''}><span class="wv">${d.gaz_inconnu&&!v?'—':num(v,euros?1:0)}</span>
     <span class="wbar"><span class="wfill" style=${`height:${Math.max(2,Math.round(v/max*100))}%`}>${gz(d)>0?html`<i class="gz" style=${`flex:${gz(d)}`}></i>`:nothing}${gr(d)>0?html`<i class="st" style=${`flex:${gr(d)}`}></i>`:nothing}${el(d)>0?html`<i class="el" style=${`flex:${el(d)}`}></i>`:nothing}</span></span>
     <span class="wd">${word(d.jour,i)}</span></div>`;})}</div></section>`;
 }
 /** What the boiler burns now and its share between the rooms that heat (1.2.0b27): only with a gas counter read
     live, chosen in Réglages. The share is an estimate: by the power of the radiators, no water is measured. */
 private _gasNow(f:HouseFig){
  const kw=f.maintenant.gaz_kw,rooms=f.maintenant.gaz_pieces??[];
  if(kw==null)return nothing;
  return html`<div class="csplit gnow"><p><i class="sw gz"></i><span>Gaz en ce moment</span><b>${kw>0?`${num(kw)} kW`:'chaudière à l’arrêt'}</b></p>
   ${rooms.map(r=>html`<p class="r"><span>${r.nom}</span><b>${num(r.kw)} kW</b></p>`)}
   ${kw>0?html`<span class="k">${rooms.length?'Partagé entre les pièces qui chauffent, selon leurs radiateurs : une estimation.':'Aucune pièce ne chauffe : l’eau chaude, ou la chaudière seule.'}</span>`:nothing}</div>`;
 }
 /** The gas and the electricity Hestia does not see live (1.1.0b7): what the cold made them heat, a day on average
     over the last 7 days, estimated from Hestia Énergie's days. */
 private _dailyEnergies(f?:HouseFig){
  const e=f?.energies;
  if(!e)return nothing;
  // « prise » (1.2.0b17): measured by a plug in Hestia Énergie (a heat pump), not estimated.
  const line=(p:EnergyPart,cls:string,word:string)=>(p.etat==='pret'||p.etat==='prise')&&p.semaine&&p.semaine.jours?html`<span><i class=${'sw '+cls}></i><b>${word}</b> · environ ${num(p.semaine.kwh/p.semaine.jours,0)} kWh par jour pour chauffer (${p.etat==='prise'?'mesuré':'estimé'})</span>`:nothing;
  const gas=line(e.gaz,'gz','Gaz'),elec=line(e.electricite,'el',e.electricite.etat==='prise'?'Électricité du chauffage':'Électricité due au froid');
  if(gas===nothing&&elec===nothing)return nothing;
  return html`<div class="wholines daily">${gas}${elec}</div>`;
 }
 private _houseRoom(r:Room){
  return html`<button class="room" role="listitem" @click=${()=>this._open('pieces/'+r.id)}><span class="n">${r.nom}</span>
   ${this._chip(r.badge)}
   <span class="t">${r.temperature!=null?num(r.temperature):'—'}${r.consigne!=null?html` <small>/ ${num(r.consigne)}</small>`:nothing}${this._slope(r)}</span></button>`;
 }
 /** The thermostat's slope under its temperature (1.2.0b11, Frank: « le slope sur la carte globale »): °C an hour,
     as Versatile Thermostat gives it; a quiet room reads « stable ». */
 private _slope(r:Room){
  const p=r.pente;
  if(p==null||!Number.isFinite(p))return nothing;
  const flat=Math.abs(p)<0.05,tone=flat?'':p>0?'up':'down';
  return html`<span class=${'slope '+tone} title="Pente du thermostat : ce que la pièce gagne ou perd en une heure">${flat?'→ stable':`${p>0?'↗ +':'↘ −'}${num(Math.abs(p),1)} °C/h`}</span>`;
 }
 /* The Bilan, folded (1.2.0b13, Frank: « le bilan doit être rétractable… les 4 pavés ne reflètent pas l’onglet »): the
    note, then four tiles that all follow Hier / 7 jours / 30 jours: what it cost, who heated, too cold, radiators for
    nothing. The stove's room is left out of the last two (the stove runs on its own probe). */
 private _report(v:View,f:HouseFig){
  const b=f.bilan;
  if(!b)return nothing;
  const span=this._tab('bilan',SPANS),g=b.maison[span];
  if(!g)return nothing;
  const t=g.tuiles,n=g.note,q=g.qui;
  const co=t.cout,c=t.confort,s=t.reglages;
  const rooms=(xs:unknown)=>((xs as {nom:string;h:number}[]|undefined)??[]).slice(0,3).map(x=>`${x.nom} ${dur(x.h*60)}`).join(', ');
  const tile=(label:string,x:Tile|null,value:string,sub:string)=>html`<div class="gtile"><div class="gh"><span class="k">${label}</span>${x?.lettre?html`<span class=${'lt lt-'+x.lettre}>${x.lettre}</span>`:nothing}</div>
    <b>${value}</b><span class="k">${sub}</span></div>`;
  const before={jour:'la veille',semaine:'la semaine d’avant',mois:'les 30 jours d’avant'}[span]??'avant';
  const vs=co.vs_avant as number|null|undefined;
  const coldH=(c.froid_h as number|undefined)??0,overH=(s.trop_h as number|undefined)??0,win=(s.fenetre_min as number|undefined)??0;
  const stoveH=q?.poele_h,radH=q?.radiateurs_h??0;
  const say=[n?`${n.lettre} · ${n.note}/100`:'',SPAN_WORD[span],co.eur!=null?eur(co.eur as number):'',coldH?'':'aucune pièce trop froide'].filter(Boolean).join(' · ');
  return this._drawer('bilan','Bilan',say,false,()=>html`${this._tabbar('bilan',SPANS,'Période du bilan')}
   ${n?html`<div class="overall"><span class=${'lt big lt-'+n.lettre}>${n.lettre}</span><b class="n">${n.note}<small> / 100 · ${n.mot}</small></b></div>`
   :html`<p class="note">${b.jours<7?`La note vient après une semaine de chauffe (${b.jours} jour${b.jours>1?'s':''} connu${b.jours>1?'s':''}).`:'Pas encore assez de chiffres pour noter la maison.'}</p>`}
   <div class="gtiles">
    ${tile('Ce que ça a coûté',co,co.eur!=null?eur(co.eur as number):'pas encore',
      vs!=null?(vs===0?`comme ${before}, à froid égal.`:`${Math.abs(vs)} % de ${vs<0?'moins':'plus'} que ${before}, à froid égal.`):co.eur!=null?'':'prix du kWh à donner dans Réglages.')}
    ${q?tile('Qui a chauffé',null,stoveH!=null?`poêle ${dur(stoveH*60)}`:`${dur(radH*60)}`,
      stoveH!=null?`radiateurs ${dur(radH*60)}, pièces additionnées.`:rooms(q.pieces)||'aucun radiateur.'):nothing}
    ${tile('Trop froid',c,c.valeur==null?'pas encore':coldH?dur(coldH*60):'jamais',coldH?rooms(c.pieces):'aucune pièce à plus de 0,5 °C sous sa consigne.')}
    ${tile(v.poele?'Radiateurs pour rien':'Chauffé pour rien',s,s.valeur==null?'pas encore':overH?dur(overH*60):'jamais',
      [overH?`${rooms(s.pieces)}, déjà à 1 °C de trop`:'',win?`${dur(win)} fenêtre ouverte`:''].filter(Boolean).join(' ; ')||'aucune pièce chauffée au-dessus de sa consigne.')}
   </div>`,'hfold report');
 }
 /** A room's note on its card (1.2.0b1, Frank: « une petite note »): its letter and its note over the week; a press
     opens the card on its Bilan. */
 private _roomNote(r:Room,compact:boolean){
  const g=this._fig?.bilan?.pieces[r.id]?.semaine,n=g?.note;
  if(!n)return nothing;
  return html`<button class=${'gnote lt-'+n.lettre} aria-label=${`Note de la pièce : ${n.lettre}, ${n.note} sur 100. Ouvrir son bilan`} title=${`${n.mot} : ${n.note} / 100 sur 7 jours`}
   @click=${(e:Event)=>{e.stopPropagation();this._tabs={...this._tabs,piece:'bilan'};
    this._drawers=compact?{...this._drawers,carte:true}:{...this._drawers,piece:true};}}>${n.lettre}<small>${n.note}</small></button>`;
 }
 /** A room's Bilan (its drawer's first tab): four graded tiles over a day, a week or a month, what costs it points. */
 private _roomReport(r:Room){
  const b=this._fig?.bilan,all=b?.pieces[r.id];
  if(!all)return html`<p class="note">Le bilan de la pièce arrive après une semaine de chauffe.</p>`;
  const span=this._tab('bilanp',SPANS),g=all[span],t=g.tuiles,n=g.note;
  const tile=(key:string,label:string,value:string|null,sub:string)=>{const x=t[key];
   return html`<div class="gtile"><div class="gh"><span class="k">${label}</span>${x?.lettre?html`<span class=${'lt lt-'+x.lettre}>${x.lettre}</span>`:nothing}</div>
    <b>${value??'pas encore'}</b><span class="k">${sub}</span></div>`;};
  const c=t.confort,m=t.montee,s=t.reglages,co=t.cout;
  const tips=(b!.conseils.semaine??[]).filter(x=>x.piece===r.id).length;
  return html`${this._tabbar('bilanp',SPANS,'Période du bilan de la pièce')}
   ${n?html`<div class="overall small"><span class=${'lt big lt-'+n.lettre}>${n.lettre}</span><b class="n">${n.note}<small> / 100 · ${n.mot} · ${SPAN_WORD[span]}</small></b></div>`:nothing}
   <div class="gtiles">
    ${tile('confort','Consigne tenue',c.valeur!=null?`${c.valeur} %`:null,c.froid?`sous la consigne surtout ${c.froid}.`:'du temps à 0,5 °C près.')}
    ${tile('montee','Mise en chauffe',m.valeur!=null?`${dur(m.valeur)} pour +1 °C`:null,m.source==='ihp'?'appris par Intelligent Heating Pilot.':m.source==='pente'?'d’après la pente du thermostat, sur 14 jours.':'en pleine chauffe, sur 14 jours.')}
    ${tile('reglages','Chauffe pour rien',s.valeur!=null?`${s.valeur} / 100`:null,s.valeur!=null?[s.trop_min!=null?`${dur(s.trop_min as number)} de chauffe au-dessus de la consigne`:s.trop_h?`${s.trop_h} h au-dessus de la consigne`:'',s.fenetre_min?`${dur(s.fenetre_min as number)} fenêtre ouverte`:''].filter(Boolean).join(', ')||'rien de chauffé pour rien.':'trop chaud, fenêtre ouverte.')}
    ${tile('cout','Coût',co.eur!=null?eur(co.eur as number):null,co.eur_dj!=null?`${num(co.eur_dj as number,2)} € par degré-jour, estimé d’après son temps de chauffe.`:'sa part du chauffage, avec les prix.')}
   </div>
   ${g.pourquoi?html`<p class="note left"><b>Ce qui coûte des points :</b> ${g.pourquoi}</p>`:nothing}
   ${tips?html`<p class="callout">${tips} conseil${tips>1?'s':''} pour cette pièce sur la carte maison.</p>`:nothing}`;
 }
 /** « Votre maison » (folded): what does not change from one day to the next, in three sentences: how it keeps its
     heat, the stove's share of the season, its walls. */
 private _houseFold(v:View,f:HouseFig){
  const m=f.maison,s=m.saison,w=f.bilan?.maison.semaine?.tuiles,i=w?.isolation,r=w?.inertie;
  const hours=r?.valeur!=null?(r.valeur as number):m.inertie&&m.inertie.a_15>0?1/m.inertie.a_15:null;
  const keeps=hours==null?null:html`<p>${hours>=6?'Elle garde bien sa chaleur.':hours>=3?'Elle garde sa chaleur moyennement.':'Elle perd vite sa chaleur.'}
   Sans chauffage, elle perd 1 °C en <b>${dur(hours*60)}</b>.${hours>=3?' Couper 2 ou 3 heures en journée ne se sent presque pas.':''}</p>`;
  const gas=!!s?.gaz_kwh&&!s?.poele_kwh;
  const share=!s||(!v.poele&&!gas)?null:html`<p>${gas?'Le gaz':'Le poêle'} fait <b>${gas?s.pct_gaz:s.pct_poele} %</b> de la chaleur depuis le début de la saison, ${gas?'l’électricité':'les radiateurs'} le reste.</p>`;
  const wd=i?.w_par_degre as number|undefined;
  const walls=wd==null?null:html`<p>Ses murs et fenêtres${i?.lettre?html` : <span class=${'lt lt-'+i.lettre}>${i.lettre}</span>`:''}. Elle perd <b>${num(wd,0)} W</b> par degré d’écart avec dehors.</p>`;
  // 1.2.0b22: against a home like this one, from « Ma maison » (orders of magnitude, said as such).
  const sh=f.fiche,iso=sh?.isolation,inr=sh?.inertie,main=sh?.chauffage?.principal;
  const like=iso?html`<p>Pour ${iso.logement}, on attend environ <b>${num(iso.w_m2,1)} W</b> par m² et par degré ; la vôtre perd <b>${num(iso.mesure,1)}</b>,
   ${iso.verdict==='mieux'?'mieux que la moyenne':iso.verdict==='moins bien'?'plus que la moyenne':'dans la moyenne'}. <span class="k">Repère approximatif, tiré de la fiche Ma maison.</span></p>`:null;
  const walls2=inr&&hours!=null?html`<p>Avec des murs ${inr.murs==='lourds'?'lourds':'légers'}, on attend environ <b>${dur(inr.repere_h*60)}</b> pour perdre 1 °C ;
   la vôtre en met ${dur(hours*60)}.</p>`:null;
  const dpe=sh?.dpe;
  const dpeLine=dpe?html`<p>Votre DPE dit <span class=${'lt lt-'+dpe.dpe}>${dpe.dpe}</span> ; pour le chauffage seul, ce que Hestia mesure ${dpe.verdict==='comme'?'dit la même chose':html`ressemble plutôt à <span class=${'lt lt-'+dpe.mesure}>${dpe.mesure}</span>`}.
   <span class="k">${dpe.verdict==='mieux'?'Un DPE compte aussi l’eau chaude et se calcule sur une maison type : il est souvent plus sévère.':dpe.verdict==='moins bien'?'La maison consomme plus que son DPE ne le prévoit : réglages, ventilation ou travaux à revoir.':''}</span></p>`:null;
  const unseen=main?html`<p>D’après la fiche Ma maison, elle est surtout chauffée par <b>${main.texte}</b>, que Hestia ne mesure pas.</p>`:null;
  const lines=[keeps,walls2,share,walls,like,dpeLine,unseen].filter(Boolean);
  return this._drawer('maison','Votre maison','ce qui ne change pas d’un jour à l’autre',false,()=>lines.length?html`<div class="house-says">${lines}</div>`
   :html`<p class="note">${f.apprend?'Hestia relit les jours passés de la maison…':'Il faut encore quelques jours de chauffe pour la connaître.'}</p>`,'hfold');
 }
 /** « 30 derniers jours » (folded): each day's electricity, pellets and gas, the cold outside as a dotted line. */
 private _monthFold(f:HouseFig){
  const days=f.jours;
  if(!days.length)return nothing;
  const {euros,el,gr,gz,all,fmt}=dayParts(days);
  const sumE=days.reduce((a,d)=>a+el(d),0),sumG=days.reduce((a,d)=>a+gr(d),0),sumZ=days.reduce((a,d)=>a+gz(d),0),max=Math.max(0.01,...days.map(all));
  const say=sumZ?`${fmt(sumE+sumG+sumZ)}${sumE||sumG?` · ${fmt(sumZ)} gaz${sumE?` · ${fmt(sumE)} électrique`:''}${sumG?` · ${fmt(sumG)} granulés`:''}`:''}`
   :`${fmt(sumE+sumG)}${sumG?` · ${fmt(sumE)} électrique · ${fmt(sumG)} granulés`:''}`;
  const dj=days.map(d=>d.dj),djMax=Math.max(1,...dj.map(x=>x??0)),n=days.length;
  const pts=dj.map((x,i)=>x==null?null:`${((i+.5)/n*100).toFixed(2)},${(100-x/djMax*92).toFixed(2)}`);
  const line=pts.filter(Boolean).join(' ');
  return this._drawer('mois',`${n} dernier${n>1?'s':''} jour${n>1?'s':''}`,say,false,()=>html`<div class="month" role="img" aria-label=${`${n} jours : ${say}`}>
   <div class="mcols" style=${`--n:${n}`}>${days.map((d,i)=>html`<span class=${i===n-1?'today':''} title=${`${d.jour.slice(8)}/${d.jour.slice(5,7)} : ${d.gaz_inconnu&&!all(d)?'gaz pas encore compté':fmt(all(d))}${d.dehors!=null?`, ${num(d.dehors)} °C dehors`:''}`}
     style=${`height:${Math.round(all(d)/max*100)}%`}>${gz(d)>0?html`<i class="gz" style=${`flex:${gz(d)}`}></i>`:nothing}${gr(d)>0?html`<i class="st" style=${`flex:${gr(d)}`}></i>`:nothing}${el(d)>0?html`<i class="el" style=${`flex:${el(d)}`}></i>`:nothing}</span>`)}
    ${line?svg`<svg class="cold" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=${line} fill="none" vector-effect="non-scaling-stroke"></polyline></svg>`:nothing}</div>
   <div class="mlegend">${sumZ?html`<span><i class="sw gz"></i>gaz</span>`:nothing}${sumG?html`<span><i class="sw st"></i>granulés</span>`:nothing}${!sumZ||sumE?html`<span><i class="sw el"></i>électrique</span>`:nothing}<span><i class="sw cold"></i>froid dehors</span></div>
   ${!euros?html`<p class="note">En kWh de chaleur : sans le prix de chaque jour, les euros ne sont pas comptés.</p>`:nothing}</div>`,'hfold');
 }

 /* The clock's window (the last 24 hours, cached two minutes): where its minutes start, its length, now, its series.
    Until it is read, an empty day that ends now. */
 private _window(v:View):{d?:Day;series:Record<string,Pt[]>;span:Span}{
  const d=this._day,now=v.planning.maintenant_min;
  return {d,series:d?.series??{},span:{start:d?.debut_min??now,length:d?.fenetre_min??1440,now}};
 }
 /** The clock's hover and tap: the hour shown, the one pinned, and what changes them. */
 private _picker(){
  return {pick:this._pin??this._hover,pin:this._pin,last:this._last,
   onHover:(k?:number)=>{if(k!=null)this._last=k;this._hover=k;},onPin:(k?:number)=>{if(k!=null)this._last=k;this._pin=k;}};
 }
 /** An hour's time in the middle: « 11 h – maintenant », « 13 h – 14 h », « 18 h – 19 h, à venir ». */
 private _range(h:Hour){
  const hh=(k:number)=>`${k%24} h`;
  return h.current?`${hh(h.k)} – maintenant`:`${hh(h.k)} – ${hh(h.k+1)}${h.ahead?', à venir':''}`;
 }
 /** An hour to come: its planning, and yesterday at the same hour. */
 private _ahead(h:Hour,was:string|null):Detail{
  return {range:this._range(h),value:h.ton?AHEAD_WORD[h.ton]??cap(h.ton):'Rien de prévu',word:true,
   lines:[`hier : ${h.temp!=null?`${num(h.temp)}°`:'—'}`,was??''],};
 }
 /** The middle's value and its two first lines that are known, in this order. */
 private _past(h:Hour,lines:(string|null)[]):Detail{
  const kept=lines.filter((x):x is string=>!!x);
  return {range:this._range(h),value:h.temp!=null?`${num(h.temp)}°`:'—',lines:[kept[0]??'',kept[1]??'']};
 }
 private _plan(h:Hour){return h.ton?`${LANE_WORD[h.ton]??h.ton} au planning`:null;}
 /** What comes next, in the house's own time: « confort à 20 h 30 », « éco demain 6 h 30 ». */
 private _next(n:Next,v:View){const w=isoWhen(n.a,v.planning.jour);return `${n.texte} ${w.startsWith('demain')?w:'à '+w}`;}
 private _soon(n:Next|null|undefined){return n&&Date.parse(n.a)-Date.now()<86_400_000?n:null;}
 private _tile(value:string,key:string,unit=''){
  return html`<div class="tile"><b class="v">${value}${unit?html`<small class="u">${unit}</small>`:nothing}</b><span class="k">${key}</span></div>`;
 }
 /** Days as bars (1.0.0b8, with their legend): a title and the mean of the days before today above them, today's
     bar last and highlighted, its values under it (up to a week), then the days' letters; a dotted line at the mean.
     With `parts` (Hestia Énergie's euros), each bar is stacked by period: off-peak at the bottom, then peak. */
 private _bars(days:{jour:string;valeur:number|null}[],label:(x:number)=>string,aria:string,title:string,parts?:(Euros|undefined)[]){
  const max=Math.max(0,...days.map(d=>d.valeur??0)),last=days.length-1,H=72;
  const before=days.slice(0,-1).map(d=>d.valeur).filter((x):x is number=>x!=null);
  const mean=before.length>1?before.reduce((a,b)=>a+b,0)/before.length:null;
  const stacked=!!parts?.some(p=>p&&p.total!=null&&((p.hc??0)>0||(p.base??0)>0));
  const periods=PERIODS.filter(k=>parts?.some(p=>(p?.[k]??0)>0));
  const col=(d:{valeur:number|null},i:number)=>{
   const h=max&&d.valeur?Math.max(4,Math.round(d.valeur/max*H)):0,p=parts?.[i];
   if(!stacked||!p||p.total==null||!p.total)return html`<span class=${i===last?'today':''} style=${`height:${h}px`}></span>`;
   return html`<span class=${'stack'+(i===last?' today':'')} style=${`height:${h}px`}>${periods.map(k=>html`<i class=${k} style=${`flex:${p[k]??0}`}></i>`)}</span>`;
  };
  const legend:[string,string][]=stacked?periods.map(k=>[k,PERIOD_WORD[k]]):[['past','jours passés'],['today','aujourd’hui, jusqu’à maintenant']];
  return html`<div class="bars" role="img" aria-label=${aria} style=${`--n:${days.length}`}>
   <div class="bhead"><b>${title}</b>${mean!=null?html`<span>moyenne ${label(mean)}</span>`:nothing}</div>
   <div class="cols">${days.map(col)}${mean!=null&&max?html`<em class="avg" style=${`bottom:${Math.round(mean/max*H)}px`}></em>`:nothing}</div>
   ${days.length<=7?html`<div class="vals">${days.map((d,i)=>html`<span class=${i===last?'today':''}>${d.valeur!=null?label(d.valeur):'—'}</span>`)}</div>`:nothing}
   <div class="days">${days.map((d,i)=>html`<span>${i===last?'auj.':DAY_SHORT[dateOf(d.jour).getDay()]}</span>`)}</div>
   <div class="blegend">${legend.map(([k,w])=>html`<span><i class=${'sw '+k}></i>${w}</span>`)}${mean!=null?html`<span><i class="sw mean"></i>moyenne</span>`:nothing}</div></div>`;
 }
 private _dayList(days:{jour:string;valeur:number|null}[],words:(x:number)=>string){
  return days.map(d=>`${DAYS[dateOf(d.jour).getDay()]} ${d.valeur!=null?words(d.valeur):'—'}`).join(', ');
 }

 /* 2 · Le poêle: its clock, what Hestia does, its buttons; the fire and its settings (open); the pellets, the money and
    the upkeep (closed). */
 private _stove(v:View){
  const s=v.poele;
  if(!s)return html`<div class="head"><h2 class="nw-title">${this._config.name||'Poêle'}</h2></div><p class="empty">Aucun poêle trouvé.</p>`;
  const room=v.pieces.find(r=>r.poele),{d,series,span}=this._window(v);
  // « Flamme : Automatique » (1.0.0b3): Hestia sets the flame, in « Flamme » or in « Entier » unless the flame is left
  // to the user there.
  const auto=flameByHestia(s),max=s.flamme_max||5,level=s.en_feu?s.flamme??0:0;
  const lane=v.planning.lignes.find(l=>l.id==='poele'),segments=lane?.segments??[],tones=[...new Set(segments.map(x=>x.ton))];
  const flame=series.flamme??[];
  // The last start within the trace, and the stop the planning has next while the stove burns.
  const next=this._soon(room?.prochain);
  // Since 1.0.0b4 the stove's lane says its thermostat's modes: a stop is the next Hors gel or Arrêt.
  const stop=s.en_feu&&next&&(next.ton==='hors_gel'||next.ton==='arret')?next:null;
  // 1.0.0b8: no more dots on the ring for the last start and the next stop (two more words in the legend, said in
  // the sentence under the clock already).
  const marks:Mark[]=[];
  const t=room?.temperature??null,where=room?room.nom:'la pièce';
  const state=s.etat==='alarme'?'alarme':s.en_feu&&level?`flamme ${level} sur ${max}`:STOVE_WORD[s.etat]??s.etat;
  const sub=s.etat==='alarme'?'en alarme':s.en_feu?s.consigne!=null?`consigne ${num(s.consigne)}°`:`flamme ${level}`:
   s.etat==='eteint'?'poêle éteint':STOVE_WORD[s.etat]??'';
  // The stove's set point in whole steps (1.0.0b6): over every hour its thermostat held a set point the stove burnt to
  // for a quarter of an hour at least today (Boost's 21,5 °C), not only in the bits it burnt; never its frost guard
  // (14 °C), which says nothing of the room.
  const flames=sample(flame,0,span.length),cons=sample(series.consigne??[],0,span.length);
  const burnt=new Map<number,number>();
  cons.forEach(([,c],i)=>{if(c!=null&&(flames[i][1]??0)>0)burnt.set(c,(burnt.get(c)??0)+1);});
  const sets=cons.map(([m,c],i):Pt=>[m,c!=null&&((flames[i][1]??0)>0||(burnt.get(c)??0)>=3)?c:null]);
  const kg=d?.energie?.unite==='kg'?d.energie.heures:[],price=s.conso?.prix_kg??null;
  const series_={temp:series.temperature??[],heat:flame.map(([m,x]):Pt=>[m,x==null?null:x/max]),level:flame,sets,energy:kg};
  const hrs=hours(span,segments,series_);
  const say=(h:Hour):Detail=>{
   const off=h.burn==null||h.burn<.05;
   if(h.ahead)return this._ahead(h,h.burn==null?null:off?'poêle éteint':`flamme ${num(h.level??0,0)}`);
   const kilos=h.energy!=null?`${num(h.energy,2)} kg${price!=null?` · ${eur(h.energy*price)}`:''}`:null;
   if(off)return this._past(h,['poêle éteint',this._plan(h)]);
   const minutes=Math.round((h.burn??0)*(h.to-h.from)/5)*5;
   return this._past(h,[`flamme ${num(h.level??0,0)}${(h.burn??0)<.95?` · ${minutes} min`:` sur ${max}`}`,kilos,
    h.set!=null?`consigne ${num(h.set)}°`:null,this._plan(h)]);
  };
  const clock=wheel({span,segments,hours:hrs,kind:'flame',max,marks,say,...this._picker(),tight:!!this._config.compacte,
   label:`Horloge du jour : ${where} à ${deg(t)}, poêle ${state}${stop?`, arrêt prévu à ${isoHm(stop.a)}`:''}.`},
   this._config.compacte?bare(t,s.en_feu?s.consigne??null:null):center(stoveArt(level,max,s.en_feu),t!=null?`${num(t)}°`:'—',sub));
  const why=this._why(s,room,auto,level);
  if(this._config.compacte)return this._compact({tone:this._stoveTone(s),title:this._config.name||s.nom,
   say:s.phrase??(why?{texte:why}:null),ticker:this._ask(s,true)??this._ticker(s,true),
   pill:this._artPill(stoveArt(level,max,s.en_feu),s.etat==='alarme'?'alert':s.en_feu?'stove':'off',`Poêle : ${state}`,
    s.etat==='alarme'?'alarme':s.en_feu&&level?`${level}/${max}`:''),clock,
   side:this._stoveButtons(s,true),
   legend:this._legend(tones,'flame',true),
   body:()=>html`${this._fireDrawer(v,s,room)}${this._pelletDrawer(v,s)}${this._foot('poele','Ouvrir les réglages du poêle','Réglages du poêle')}`});
  // 1.4.0b5 (« Crépuscule »): the stove's own sentence large on the top in its colour (engine/stove_says.py).
  const mood=this._stoveMood(s),title=s.phrase?.texte??(why||(STOVE_WORD[s.etat]??''));
  return html`<div class="top">
   ${this._crest(mood,this._config.name||s.nom,html`<span class=${'pill '+(s.etat==='alarme'?'alert':s.en_feu?'stove':'off')}>${state}</span>`,
    s.etat==='alarme'||s.alarme?'Poêle en alarme':s.conso?.brasier?.a_nettoyer?'Brasier':s.en_feu?'Le poêle chauffe':`Poêle à granulés${s.modele?` · ${s.modele}`:''}`,
    title,s.phrase&&why&&why!==title?why:'')}
   ${clock}
   ${this._legend(tones,'flame')}
   ${this._stoveButtons(s)}
   ${this._ask(s)}
   ${this._ticker(s)}
  </div>
  ${this._fireDrawer(v,s,room)}
  ${this._pelletDrawer(v,s)}
  ${this._foot('poele','Ouvrir les réglages du poêle','Réglages du poêle')}`;
 }
 /** The clock's legend (1.5.0, « le grand anneau »): the planning's colours, and the orange line where it heated. The
     compact cards keep theirs on two lines, so that they are all as high. */
 private _legend(tones:string[],kind:'flame'|'demand'|null,mini=false){
  const plan=tones.map(x=>html`<span><i class=${'sw t-'+x}></i>${LANE_WORD[x]??x}</span>`);
  const warm=kind?html`<span><i class="sw warm"></i>${kind==='flame'?'le poêle a brûlé':'a chauffé'}</span>`:nothing;
  return mini?html`<div class="legend mini"><div>${plan}</div><div>${warm}</div></div>`:html`<div class="legend">${plan}${warm}</div>`;
 }
 /** The card's announcements (1.1.0b6, Frank: « reprendre le format des alertes Météo-France, les messages qui
     défilent »): Hestia Weather's bubble, one point at a time, every 5 s (ticker.ts). The stove's alarm first, then
     the soucis of the brick's health, then a fire pot to clean. Under the buttons; in the compact card, in place of
     its sentence, on one line. Nothing when all is well. */
 private _announces(s:Stove):Announce[]{
  const out:Announce[]=[];
  if(s.etat==='alarme'||s.alarme)out.push({cle:'alarme',label:'Alarme du poêle',icone:'mdi:alert-octagon',ton:'alert',
   texte:s.alarme_texte?`Le poêle est en alarme : ${s.alarme_texte}.`:'Le poêle est en alarme.'});
  for(const x of s.soucis??[]){
   const [label,icone]=TROUBLE[x.sujet]??['Souci','mdi:alert-circle-outline'];
   out.push({cle:x.sujet,label,icone,ton:'act',texte:x.texte});
  }
  const pot=s.conso?.brasier;
  if(pot?.a_nettoyer)out.push({cle:'brasier',label:'Brasier',icone:'mdi:broom',ton:'act',texte:'Brasier à nettoyer : appuyez sur « J’ai nettoyé » une fois fait.'});
  return out;
 }
 /** Hestia's question, on the card too (1.1.0b8: on 27 November it did not reach the phone): the mild season's « allumer
     le poêle ? », with its buttons, for as long as Hestia waits. In the compact card, one line in place of its sentence. */
 private _ask(s:Stove,line=false){
  const q=s.pilote?.mode==='entier'?s.pilote.conduite?.question:null;
  if(!q||(q.sujet!=='saison'&&q.sujet!=='flamme1'))return null;
  // 1.2.0b14: flame 1 on request (Frank: « le mettre à la demande, message avec oui non »).
  const low=q.sujet==='flamme1',title=low?'Passer en flamme 1 ?':'Allumer le poêle ?';
  const busy=this._busy==='oui'||this._busy==='non',locked=!!s.copie;
  const answer=(r:string)=>()=>void this._press(r,()=>this._hass!.callWS({type:'hestia_heating/repondre',reponse:r}));
  const buttons=html`<span class="ask-btns" @click=${(e:Event)=>e.stopPropagation()}>
   <button class="btn yes" ?disabled=${busy||locked} @click=${answer('oui')}>${line?'Oui':low?'Oui, flamme 1':'Oui, allumer'}</button>
   <button class="btn" ?disabled=${busy||locked} @click=${answer('non')}>Non</button></span>`;
  if(line)return html`<span class="ask line"><b>${title}</b>${buttons}</span>`;
  return html`<div class="annonces act ask"><b>${title} Hestia vous demande</b>
   <p>${low?(s.pilote?.texte??''):q.texte}</p>
   ${q.reste_min!=null?html`<small>${low?`Sans réponse dans ${q.reste_min} min, le poêle reste en flamme 2.`:`Sans réponse dans ${q.reste_min} min, Hestia garde le boost et surveille la pièce.`}</small>`:nothing}
   ${buttons}</div>`;
 }
 private _ticker(s:Stove,line=false){
  const points=this._announces(s);
  if(!points.length)return null;
  return line?html`<hestia-heating-ticker line .points=${points}></hestia-heating-ticker>`
   :html`<div class=${'annonces '+(points.some(p=>p.ton==='alert')?'alert':'act')}><hestia-heating-ticker .points=${points}></hestia-heating-ticker></div>`;
 }
 /* The sentence under the clock: what Hestia does when it drives the stove (« Gestion auto »), else what the stove does. */
 private _why(s:Stove,room:Room|undefined,auto:boolean,level:number){
  if(s.etat==='alarme')return s.phrase?'':`Le poêle est en alarme${s.alarme_texte?` : ${s.alarme_texte}`:''}.`;
  if(auto&&s.pilote?.texte)return s.pilote.texte;
  const since=s.depuis?` depuis ${hm(new Date(s.depuis))}`:'';
  const now=s.en_feu&&level?`Flamme ${level}.${room&&room.temperature!=null?` ${room.nom} : ${deg(room.temperature)}${s.consigne!=null?`, consigne ${deg(s.consigne)}`:''}.`:''}`:
   `${({eteint:'Poêle éteint',allumage:'Le poêle s’allume',chauffe:'En chauffe',nettoyage:'Le poêle se nettoie',extinction:'Le poêle s’éteint'} as Record<string,string>)[s.etat]??'Le poêle ne dit pas son état'}${since}.`;
  return (s.pilote&&!auto?'Flamme à la main : Hestia ne la change pas. ':'')+now;
 }
 /* « Éteindre » or « Allumer » (the profile's own orders), « J’ai nettoyé » (Hestia's count only). « Flamme auto » left
    the face in 1.1.0b4 (Frank): the drawer's « Flamme : Auto » does the same. Both ask again before they are
    sent; nothing is sent to a stove copied from another house. */
 private _stoveButtons(s:Stove,short=false){
  const lit=s.allume??(s.en_feu||s.etat==='allumage'),order=s.boutons?.[lit?'eteindre':'allumer'];
  // 1.2.0b15 (Frank: « le brasier est sale… le bouton allumage me laisse quand même démarrer »): no start while the
  // fire pot is to be cleaned; the integration refuses it too.
  const pot=s.conso?.brasier,dirty=!lit&&!!pot?.a_nettoyer,ask=this._confirm;
  // 1.2.0b31 (Frank, 15 December: « rien ne m'empêche ni m'indique cette sécurité… je devrais pouvoir la débrayer depuis
  // la carte »): Hestia's safety, the stove's thermostat off with « Par Hestia ». Said under the buttons; « Allumer »
  // becomes « Lever la sécurité » (the thermostat back on, in boost, then Hestia lights the stove), greyed while the
  // stove is still in alarm.
  const safe=!lit?s.securite:null,alarm=!!safe?.alarme;
  // 1.6.3 (Frank, 29 December: « je n'ai pas de retour d'état comme quoi la demande est bien partie… on appuie 2 fois »):
  // once the order is sent, the button says so and waits for the stove (20 to 30 s through Bluetooth), greyed: no
  // second order. Back as it was once the stove has changed state, or late (2 min 30) to try again.
  const sending=this._busy==='power',sent=this._sent;
  if(sent&&sent.lit!==lit)sent.pris=true;   // taken: the stove changed state (a later change back is not this order)
  const waiting=!!sent&&!sent.late&&!sent.pris&&sent.lit===lit&&Date.now()-sent.at<STOVE_ORDER_MS;
  const locked=!!s.copie||dirty||alarm||waiting;
  const why=s.copie?'Poêle recopié d’une autre maison : rien ne lui est envoyé.':dirty?'Brasier à nettoyer : appuyez d’abord sur « J’ai nettoyé ».'
   :alarm?'Le poêle est encore en alarme : acquittez-la sur le poêle.':'';
  const word=sending?'Envoi…':waiting?(lit?'Arrêt envoyé…':'Allumage envoyé…'):lit?'Éteindre':dirty?'Nettoyer avant d’allumer'
   :alarm?(short?'Alarme à acquitter':'Acquitter l’alarme sur le poêle'):safe?(short?'Lever la sécurité':'Lever la sécurité et allumer'):'Allumer';
  return html`<div class="btns" @click=${(e:Event)=>e.stopPropagation()}>
   ${order?html`<button class=${'btn'+(ask==='power'?' ask':'')+(safe&&!dirty?' safety':'')+(sending||waiting?' sent':'')} ?disabled=${locked||sending} aria-busy=${sending||waiting?'true':'false'}
     title=${waiting?'Ordre envoyé : le poêle répond en 20 à 30 secondes.':why||(safe?.texte??'')}
     @click=${()=>this._press('power',()=>this._power(s,lit,order),true)}>${safe&&!dirty?LOCK:POWER}${ask==='power'?lit?'Vraiment éteindre ?':safe?'Vraiment lever ?':'Vraiment allumer ?':word}</button>`:nothing}
   ${pot?html`<button class=${'btn pot'+(pot.a_nettoyer?' due':pot.bientot?' soon':'')+(ask==='clean'?' ask':'')} ?disabled=${this._busy==='clean'}
     style=${`--fill:${this._potFill(pot)}%`} aria-label=${`${this._potWord(pot)}. J’ai nettoyé le brasier`} title=${pot.texte}
     @click=${()=>this._press('clean',()=>this._hass!.callWS({type:'hestia_heating/brasier_nettoye'}),true)}>${BRUSH}<span class="pot-say"><b>${short?this._potWord(pot,false):this._potWord(pot)}</b>
     <small>${ask==='clean'?'Remettre à zéro ?':short&&this._potWhen(pot)?`J’ai nettoyé · ${this._potWhen(pot).replace('nettoyage ','')}`:'J’ai nettoyé'}</small></span></button>`:nothing}
  </div>
  ${safe&&!short?html`<p class="note bad safety"><b>Sécurité de Hestia</b> ${safe.texte}</p>`:nothing}
  ${waiting&&!short?html`<p class="note">Ordre parti à ${new Date(sent!.at).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})} : le poêle répond en 20 à 30 secondes.</p>`:nothing}
  ${this._powerNote(lit)?html`<p class="note bad">${this._powerNote(lit)}</p>`:nothing}`;
 }
 /* The fire pot on the card's face (1.0.0b6): how full it is, and the days left at the pace since its cleaning; the
    button that says it is also « J’ai nettoyé ». */
 private _potFill(pot:FirePot){return pot.a_nettoyer?100:pot.kg!=null&&pot.seuil_kg?Math.max(0,Math.min(100,Math.round(pot.kg/pot.seuil_kg*100))):0;}
 private _potWord(pot:FirePot,withWhen=true){
  if(pot.a_nettoyer)return 'Brasier à nettoyer';
  if(pot.kg==null)return 'Brasier pas encore compté';
  // 1.0.0b8: « Brasier 0 % » read as a pot at 0 % of clean. It says how full it is, and when to clean it.
  const fill=this._potFill(pot),when=this._potWhen(pot);
  return `${fill<5?'Brasier propre':`Brasier rempli à ${fill} %`}${when&&withWhen?` · ${when}`:''}`;
 }
 /** When the pot is to be cleaned, at the pace since its last cleaning: « nettoyage dans 12 jours ». */
 private _potWhen(pot:FirePot){
  return pot.jours==null?'':pot.jours<1?'nettoyage aujourd’hui':pot.jours<1.5?'nettoyage demain':`nettoyage dans ${num(pot.jours,0)} jours`;
 }
 private _fireDrawer(v:View,s:Stove,room:Room|undefined){
  const c=s.conso,rate=s.en_feu&&c?.debit_kg_h?c.debit_kg_h:null,hour=rate&&c?.cout_heure!=null?`${eur(c.cout_heure)} de l’heure`:null;
  const say=[s.fumees!=null?`fumées ${num(s.fumees,0)} °C`:null,rate?`${num(rate,2)} kg/h`:s.en_feu?null:'à l’arrêt',hour].filter(Boolean).join(' · ');
  return this._drawer('feu','Le feu et les réglages',say,!this._config.compacte,()=>{
   const locked=!!s.copie,low=s.flamme_basse,plug=s.prise_switch,next=this._soon(room?.prochain);
   const chips=[
    low?html`<button class=${'chip'+(low.on?' on stove':'')} aria-pressed=${low.on?'true':'false'} ?disabled=${locked||this._busy==='low'} title=${low.nom}
      @click=${()=>this._press('low',()=>this._hass!.callService(low.entity_id.split('.')[0],low.on?'turn_off':'turn_on',{entity_id:low.entity_id}))}><i class="dot"></i>Flamme réduite</button>`:null,
    plug?html`<button class=${'chip'+(plug.on?' on calm':'')} ?disabled=${locked} title="Ouvrir la prise"
      @click=${()=>this._more(plug.entity_id)}><i class="dot"></i>${plug.on?'Prise allumée':plug.on===false?'Prise coupée':'Prise'}</button>`:null,
   ].filter(Boolean);
   const rows=[
    next?html`<div class="row">${CLOCK}<span><b>Planning.</b> ${room?.planning?`${cap(room.planning)} maintenant, puis `:'Ensuite : '}${this._next(next,v)}.</span></div>`:null,
    room?.appoint!=null?html`<div class="row cold">${RELAY}<span><b>Radiateur d’appoint.</b> Réglé à ${deg(room.appoint)} : il prend le relais si le poêle ne suffit pas.</span></div>`:null,
   ].filter(Boolean);
   return html`<div class="tiles">${this._tile(room?.temperature!=null?num(room.temperature):'—',`${room?room.nom.toLowerCase():'pièce'}, °C`,s.consigne!=null?`→ ${num(s.consigne)}`:'')}
     ${this._tile(s.fumees!=null?num(s.fumees,0):'—','fumées','°C')}${this._tile(rate?num(rate,2):'—',hour??'granulés','kg/h')}</div>
    ${this._controls(s)}
    ${chips.length?html`<div class="chips">${chips}</div>`:nothing}${rows.length?html`<div class="rows boxed">${rows}</div>`:nothing}`;
  },'fire');
 }
 /** The stove's settings on its card (1.0.0b3), as in Réglages › Poêle à granulés: the flame (Automatique or a
     power from 1 to 5), the fan (by the stove, by Hestia, or a speed) and the ÉCO Stop. The user presses them: a power
     or a speed goes to the stove at once, as from its app; greyed out on a stove copied from another house. */
 private _controls(s:Stove){
  const locked=!!s.copie,ids=s.entites??{},auto=flameByHestia(s),busy=!!this._busy;
  const lo=s.flamme_min??1,hi=s.flamme_max||5,set=s.flamme_reglee;
  const settings=(reglages:Record<string,unknown>)=>this._hass!.callWS({type:'hestia_heating/set_settings',reglages});
  const power=(n:number)=>this._press('flame',async()=>{
   if(auto)await this._hass!.callWS({type:'hestia_heating/gestion_auto',actif:false});
   await this._hass!.callService('number','set_value',{entity_id:ids.flamme,value:n});});
  const levels=s.ventilation_niveaux??[],fanBy=s.ventilation_choix??'auto',fanNow=s.ventilation;
  const fanAuto=()=>this._press('fan',async()=>{await settings({pilote_ventilation:'auto'});
   if(fanNow&&fanNow.toLowerCase()!=='auto'){const modes=(this._hass as unknown as {states?:Record<string,{attributes:Record<string,unknown>}>}).states?.[ids.ventilation]?.attributes.fan_modes as string[]|undefined;
    await this._hass!.callService('climate','set_fan_mode',{entity_id:ids.ventilation,fan_mode:(modes??[]).find(m=>String(m).toLowerCase()==='auto')??'AUTO'});}});
  const speed=(n:string)=>this._press('fan',async()=>{if(fanBy!=='manuel')await settings({pilote_ventilation:'manuel'});
   await this._hass!.callService('climate','set_fan_mode',{entity_id:ids.ventilation,fan_mode:n});});
  const eco=s.eco_stop,delay=s.eco_stop_delai??5;
  const ecoSay=eco?`Le poêle s’éteint seul si sa sonde reste ${num(delay,0)} min au-dessus de ${s.consigne_poele!=null?`${num(s.consigne_poele)} °C`:'sa consigne'}${s.air!=null?` (elle lit ${num(s.air)} °C)`:''}, même sans Home Assistant.`
   :'Le poêle ne s’éteint jamais seul : il descend à la flamme 1 et continue de brûler.';
  const seg=(on:boolean,label:string,run:()=>void,dis=false)=>html`<button class=${'seg'+(on?' on':'')} aria-pressed=${on?'true':'false'} ?disabled=${locked||busy||dis} @click=${run}>${label}</button>`;
  return html`<div class="ctl" @click=${(e:Event)=>e.stopPropagation()}>
   ${ids.flamme?html`<div class="ctl-row"><b>Flamme</b><span class="segs one">${seg(auto,'Auto',()=>void this._press('auto',()=>this._hass!.callWS({type:'hestia_heating/gestion_auto',actif:true})),!!s.copie)}${
    Array.from({length:hi-lo+1},(_,i)=>i+lo).map(n=>html`<button class=${'seg step'+(!auto&&set===n?' on':auto&&set===n?' cur':'')} aria-pressed=${!auto&&set===n?'true':'false'}
     aria-label=${`Puissance ${n}, à la main`} title=${auto&&set===n?'La flamme que Hestia a réglée':''} ?disabled=${locked||busy} @click=${()=>void power(n)}>${n}</button>`)}</span></div>`:nothing}
   ${ids.ventilation&&levels.length?html`<div class="ctl-row"><b>Ventilation</b><span class="segs one">${seg(fanBy==='auto','Poêle',()=>void fanAuto())}${seg(fanBy==='flamme','Hestia',()=>void this._press('fan',()=>settings({pilote_ventilation:'flamme'})))}${
    levels.map(n=>html`<button class=${'seg step'+(fanBy==='manuel'&&fanNow===n?' on':fanBy!=='manuel'&&fanNow===n?' cur':'')} aria-pressed=${fanBy==='manuel'&&fanNow===n?'true':'false'}
     aria-label=${`Vitesse ${n}, à la main`} ?disabled=${locked||busy} @click=${()=>void speed(n)}>${n}</button>`)}</span></div>`:nothing}
   ${ids.eco_stop&&eco!=null?html`<div class="ctl-row"><b>ÉCO Stop</b><span class="segs">${seg(eco,'Activé',()=>void this._press('eco',async()=>{await this._hass!.callService('switch','turn_on',{entity_id:ids.eco_stop});await settings({poele_eco_stop:true});}))}${seg(!eco,'Coupé',()=>void this._press('eco',async()=>{await this._hass!.callService('switch','turn_off',{entity_id:ids.eco_stop});await settings({poele_eco_stop:false});}))}</span>
    <p class="ctl-say">${ecoSay}</p></div>`:nothing}
  </div>`;
 }
 /** What the pellets' drawer says when closed, and the compact card in its chips. */
 private _pelletSay(v:View,s:Stove):string[]{
  const g=v.granules,c=s.conso,pot=c?.brasier;
  const until=g?.jours!=null?this._dayIn(g.jours):null;
  const potPct=pot?.kg!=null&&pot.seuil_kg?Math.round(pot.kg/pot.seuil_kg*100):null;
  return [until?`granulés jusqu’au ${until}`:null,c?.cout_jour!=null?`${eur(c.cout_jour)} aujourd’hui`:c?`${num(c.kg_jour,1)} kg aujourd’hui`:null,
   pot?.a_nettoyer?'brasier à nettoyer':pot?.jours!=null?`brasier : ${this._potWhen(pot)}`:
   potPct!=null?`brasier rempli à ${potPct} %`:pot?'brasier pas encore compté':null].filter((x):x is string=>!!x);
 }
 private _pelletDrawer(v:View,s:Stove){
  const g=v.granules,c=s.conso,pot=c?.brasier,h=this._hist?.unite==='kg'?this._hist:undefined;
  const until=g?.jours!=null?this._dayIn(g.jours):null;
  const say=this._pelletSay(v,s).join(' · ');
  const TABS:[string,string][]=[['granules','Granulés'],['argent','Argent'],['entretien','Entretien']];
  return this._drawer('granules','Granulés · Argent · Entretien',say,false,()=>{
   const tab=this._tab('poele',TABS);
   return html`${this._tabbar('poele',TABS,'Détails du poêle')}<div role="tabpanel" class="panel">${
    tab==='granules'?this._pellets(g,c,h,until):tab==='argent'?this._stoveMoney(v,c,h):this._upkeep(s)}</div>`;
  },'pellets');
 }
 private _dayIn(days:number){const d=new Date();d.setDate(d.getDate()+days);return `${d.getDate()===1?'1er':d.getDate()} ${MONTHS[d.getMonth()]}`;}
 private _sacks(n:number){
  const full=Math.floor(n+.05),part=n-full>.05;
  if(!full)return part?'un sac entamé':'plus aucun sac';
  return `${full} sac${full>1?'s':''}${part?' et un entamé':''}`;
 }
 private _sackArt(n:number){
  const full=Math.floor(n+.05),part=n-full>.05?n-full:0,count=Math.min(12,full+(part?1:0));
  const SACK='M7 2h12l-1.5 4c3 2 4.5 5.5 4.5 10v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4c0-4.5 1.5-8 4.5-10z';
  return html`<svg class="sacks" viewBox="0 0 150 90" role="img" aria-label=${this._sacks(n)}><defs><linearGradient id="hcSack" x1="0" y1="1" x2="0" y2="0">
   <stop offset="0" class="full"></stop><stop offset=${part.toFixed(2)} class="full"></stop><stop offset=${part.toFixed(2)} class="empty"></stop><stop offset="1" class="empty"></stop></linearGradient></defs>
   ${Array.from({length:count},(_,i)=>svg`<path class=${'sack'+(part&&full<12&&i===count-1?' part':'')} fill=${part&&full<12&&i===count-1?'url(#hcSack)':nothing} transform=${`translate(${(i%6)*24+(i>=6?12:0)} ${i<6?58:30})`} d=${SACK}></path>`)}</svg>`;
 }
 private _pellets(g:Pellets|null,c:Use|undefined,h:History|undefined,until:string|null){
  const days=h?.stat?h.jours:[],top=days.reduce<{jour:string;valeur:number|null}|null>((a,d)=>d.valeur!=null&&(a==null||d.valeur>(a.valeur??0))?d:a,null);
  return html`${g?.stock_sacs!=null?html`<div class="stock"><div><div class="nw-label">${until?'Il en reste jusqu’au':'Il en reste'}</div>
     <div class="big">${until??this._sacks(g.stock_sacs)}</div>
     <div class="small">${[until?cap(this._sacks(g.stock_sacs)):null,g.kg_par_jour!=null?`au rythme de la saison : ${num(g.kg_par_jour)} kg par jour`:null].filter(Boolean).join(', ')}</div></div>
     ${this._sackArt(g.stock_sacs)}</div>`
    :html`<p class="note left">Le stock se lit avec l’intégration Suivi Stock Pellet : sans elle, Hestia compte seulement ce qui brûle.</p>
     ${c?html`<div class="tiles">${this._tile(num(c.kg_jour,1),'aujourd’hui','kg')}${this._tile(num(c.kg_saison,0),'cette saison','kg')}${this._tile(c.debit_kg_h?num(c.debit_kg_h,2):'—','en ce moment','kg/h')}</div>`:nothing}`}
   ${top?html`${this._bars(days,x=>`${num(x,1)} kg`,`Granulés brûlés par jour : ${this._dayList(days,x=>`${num(x,1)} kg`)}`,'Granulés brûlés, kg par jour')}
    <p class="note left">Le plus : ${DAYS[dateOf(top.jour).getDay()]}, ${num(top.valeur!,1)} kg.</p>`:nothing}`;
 }
 private _stoveMoney(v:View,c:Use|undefined,h:History|undefined){
  const PER:[string,string][]=[['jour','Aujourd’hui'],['semaine','7 jours'],['saison','Saison']],per=this._tab('periode',PER);
  const week=h?.stat?h.jours.slice(-7).reduce((a,d)=>a+(d.valeur??0),0):null;
  const kg=per==='jour'?c?.kg_jour??null:per==='semaine'?week:c?.kg_saison??null,pk=c?.prix_kg??null,pe=kwhPrice(v);
  // 1.0.0b8: with Hestia Énergie, the same heat as electricity at its price of each hour the stove burnt; the season
  // at the mean of the last 14 days. Else the price of Réglages.
  const e=h?.energie,known=e?.euros.every(x=>x.total!=null)?e:undefined;
  const elecOf=(kilos:number)=>{
   if(known&&h){
    const days=per==='jour'?known.euros.slice(-1):per==='semaine'?known.euros.slice(-7):known.euros;
    const eur14=days.reduce((a,x)=>a+(x.total??0),0);
    if(per!=='saison')return eur14;
    const kg14=h.jours.reduce((a,d)=>a+(d.valeur??0),0);
    return kg14?kilos*eur14/kg14:null;
   }
   return pe!=null?kilos*KWH_PER_KG*pe:null;
  };
  const seg=html`<div class="tabs" role="group" aria-label="Période">${PER.map(([id,l])=>html`<button class="tab" aria-pressed=${id===per?'true':'false'}
   @click=${()=>{this._tabs={...this._tabs,periode:id};}}>${l}</button>`)}</div>`;
  if(pk==null||(pe==null&&!known))return html`${seg}<p class="note left">${pk==null?'Le prix des granulés manque : donnez le prix et le poids d’un sac dans les réglages. ':''}${
   pe==null&&!known?'Le prix du kWh manque, pour comparer à l’électricité : donnez-le dans les réglages, ou installez Hestia Énergie.':''}</p>${this._toSettings()}`;
  if(kg==null)return html`${seg}<p class="note">Pas encore de compte pour cette période.</p>`;
  const stove=kg*pk,elec=elecOf(kg);
  if(elec==null)return html`${seg}<p class="note">Pas encore de compte pour cette période.</p>`;
  const top=Math.max(stove,elec)||1,saved=elec-stove;
  return html`${seg}<div class="versus">
    <span>Le poêle</span><span class="vb"><i class="pellet" style=${`width:${stove/top*100}%`}></i></span><b>${eur(stove)}</b>
    <span>À l’électricité</span><span class="vb"><i class="elec" style=${`width:${elec/top*100}%`}></i></span><b>${eur(elec)}</b></div>
   <div class="saved"><b class=${saved>=0?'good':'bad'}>${eur(Math.abs(saved))} ${saved>=0?'gagnés':'de plus'}</b>
    <span>${per==='jour'?'aujourd’hui, pour la même chaleur':per==='semaine'?'sur les 7 derniers jours':'depuis le début de la saison'}</span></div>
   <p class="note left">${num(kg,kg>=100?0:1)} kg de granulés à ${num(pk,3)} € le kg, face à la même chaleur à l’électricité, ${known?
    `aux prix de Hestia Énergie, heure par heure${per==='saison'?' (la saison au prix moyen des 14 derniers jours)':''}.`:`à ${num(pe!,4)} € le kWh${v.prix_energie?.kwh!=null?', le prix de Hestia Énergie en ce moment':''}.`}</p>`;
 }
 private _upkeep(s:Stove){
  const pot=s.conso?.brasier,C=2*Math.PI*26,part=pot?.kg!=null&&pot.seuil_kg?Math.min(1,pot.kg/pot.seuil_kg):0;
  const tone=pot?.a_nettoyer?'alert':pot?.bientot?'act':'stove',kg=pot?.kg!=null?num(pot.kg,1):'—';
  return html`${pot?html`<div class="pot"><div class="pring"><svg viewBox="0 0 64 64" role="img" aria-label=${`Brasier : ${kg} kg brûlés sur ${num(pot.seuil_kg,0)}`}>
     <circle class="bg" cx="32" cy="32" r="26"></circle><circle class=${'fg '+tone} cx="32" cy="32" r="26" style=${`stroke-dasharray:${(C*part).toFixed(1)} ${C.toFixed(1)}`}></circle></svg>
     <span>${kg}</span></div><div class="pt"><b>Brasier</b><span>${pot.texte}</span></div></div>`:nothing}
   <div class="rows">
    <div class="row"><b>Alarme</b><span>${s.alarme?`${s.alarme_texte??'Le poêle signale une alarme'}.`:'Aucune en ce moment.'}</span></div>
    ${s.prise_w!=null?html`<div class="row"><b>Prise</b><span>${watts(s.prise_w)} en ce moment.</span></div>`:nothing}
   </div>`;
 }

 /* 3 · Une pièce, longue (son horloge) ou courte (une ligne) */
 private _room(v:View){
  const r=this._roomOf(v);
  if(!r)return html`<div class="head"><h2 class="nw-title">${this._config.name||'Pièce'}</h2></div><p class="empty">Aucun thermostat trouvé.</p>`;
  const name=this._config.name||r.nom,tap=this._action('tap',v);
  const what=tap==='thermostat'?`Ouvrir le thermostat de ${r.nom}`:tap==='boost'?`Boost de ${r.nom}`:`Ouvrir la page de ${r.nom}`;
  if(this._config.court)return html`<div class="short" aria-label=${tap?what:nothing}>
    <div class="temp">${r.temperature!=null?num(r.temperature):'—'}<sup>°C</sup></div><div><b>${name}</b><span class="nw-say">${r.raison??(r.consigne!=null?`Consigne ${deg(r.consigne)}`:'')}</span></div>${this._chip(r.badge)}</div>`;
  const {d,series,span}=this._window(v),lane=v.planning.lignes.find(l=>l.id===r.id),segments=lane?.segments??[];
  const tones=[...new Set(segments.map(x=>x.ton))];
  // The thermostat's demand, one stroke an hour, only when it heated: a stove's room shows its flame on the stove's card.
  const demand=!r.poele&&(series.demande??[]).some(p=>(p[1]??0)>0);
  // Its set point over the day; a thermostat without its history keeps today's.
  const sets:Pt[]=series.consigne?.length?series.consigne:r.consigne!=null?[[0,r.consigne]]:[];
  const next=this._soon(r.prochain),stove=r.type==='poele'?v.poele:null;
  const art=stove?stoveArt(stove.en_feu?stove.flamme??0:0,stove.flamme_max||5,stove.en_feu):heaterArt(r.type,r.etat);
  const sub=next?this._next(next,v):r.consigne!=null?`consigne ${num(r.consigne)}°`:'';
  const kwh=d?.energie?.unite==='kWh'?d.energie.heures:[],price=kwhPrice(v);
  const series_={temp:series.temperature??[],heat:demand?(series.demande??[]).map(([m,x]):Pt=>[m,x==null?null:x/100]):[],sets,energy:kwh};
  const hrs=hours(span,segments,series_);
  const say=(h:Hour):Detail=>{
   const heat=demand&&h.heat!=null?`chauffe ${Math.round(h.heat*100)} %`:null;
   if(h.ahead)return this._ahead(h,heat);
   return this._past(h,[heat,h.energy!=null?`${num(h.energy,2)} kWh${price!=null?` · ${eur(h.energy*price)}`:''}`:null,
    h.set!=null?`consigne ${num(h.set)}°`:null,this._plan(h)]);
  };
  // 1.4.0b1: Intelligent Heating Pilot's start, a dot on the ring where it will start heating for the next comfort.
  const start=this._ihpStart(r),marks:Mark[]=start?[{at:isoMinute(start),cls:'ihp'}]:[];
  const clock=wheel({span,segments,hours:hrs,kind:'demand',marks,say,
   ...this._picker(),tight:!!this._config.compacte,tap:tap&&tap!=='volet'?{label:what,run:()=>this._act(tap,v)}:undefined,
   label:`Horloge du jour : ${r.nom} à ${deg(r.temperature)}${r.consigne!=null?`, consigne ${deg(r.consigne)}`:''}${next?`, ${this._next(next,v)}`:''}.`},
   this._config.compacte?bare(r.temperature,r.consigne):center(art,r.temperature!=null?`${num(r.temperature)}°`:'—',sub));
  const lead=this._vtSay(v,r).find(l=>l.cls!=='ihp');
  if(this._config.compacte)return this._compact({tone:this._roomTone(r),title:name,
   say:lead?{texte:lead.texte,ton:lead.ton}:r.raison?{texte:r.raison,ton:r.badge.ton==='alert'?'alert':''}:null,pill:html`${this._roomNote(r,true)}${this._roomArtPill(r,art,stove?25:heaterMiddle(r.type,r.etat))}`,clock,
   side:this._modeButtons(r)?this._modes(r):this._modePill(r),
   legend:this._legend(tones,r.poele?null:'demand',true),
   body:()=>html`${this._roomDrawer(v,r,true)}${this._foot('pieces/'+r.id,`Ouvrir les réglages de ${r.nom}`,'Réglages de la pièce')}`});
  // 1.4.0b5 (« Crépuscule »): what the room does, large on the top in its colour; its kind and what comes under it.
  const [kick,title]=this._roomWords(r);
  return html`<div class="top">
   ${this._crest(this._roomMood(r),name,html`${this._roomNote(r,false)}${this._modeButtons(r)||r.vt?.derogation?nothing:this._modePill(r)}`,
    kick,title,html`${this._kind(r)}${next?`${this._kind(r)?', ':''}${this._next(next,v)}`:''}${this._learnPill(r)}`)}
   ${clock}
   ${this._vtLines(v,r)}
   ${this._legend(tones,r.poele?null:'demand')}
   ${this._modes(r)}
  </div>
  ${this._roomDrawer(v,r)}
  ${this._foot('pieces/'+r.id,`Ouvrir les réglages de ${r.nom}`,'Réglages de la pièce')}`;
 }
 /** The head's line (1.4.0b1): the kind of heating, and who regulates it when it is not Versatile Thermostat's own TPI. */
 private _kind(r:Room){
  const k=TYPE_WORD[r.type??'']??'',reg=r.smartpi?'':r.vt?.regulation??'';
  return [k,reg].filter(Boolean).join(' · ');
 }
 /** SmartPI at a glance (1.4.0b2, Frank: « quand SmartPI est optimisé, le voir d'un coup d'œil », « plus discret »): a
     small mark at the end of the line under the name, « ✓ SmartPI » in green once its model is sure, else « SmartPI
     40 % » in grey. A tap opens the « Appris » tab. */
 private _learnPill(r:Room){
  const s=r.smartpi;if(!s)return nothing;
  const open=(e:Event)=>{e.stopPropagation();this._tabs={...this._tabs,piece:'appris'};this._drawers={...this._drawers,piece:true};};
  return html`${this._kind(r)?' · ':''}<button type="button" class=${'learn'+(s.sur?' ok':'')} @click=${open}
   aria-label=${s.sur?'SmartPI optimisé : voir ce que la pièce a appris':'SmartPI apprend encore : voir où il en est'} title=${s.sur?'SmartPI optimisé':'SmartPI apprend encore'}>${s.sur?html`<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>`:nothing}SmartPI${!s.sur&&s.progression!=null?` ${Math.round(s.progression)} %`:''}</button>`;
 }
 /** Intelligent Heating Pilot's start, when it will preheat for a comfort within the day. */
 private _ihpStart(r:Room){const i=r.ihp;return i&&i.actif&&i.demarrage&&Date.parse(i.demarrage)>Date.now()-3_600_000&&Date.parse(i.demarrage)-Date.now()<86_400_000?i.demarrage:null;}
 /** What Versatile Thermostat and IHP add to the room's sentence (1.4.0b1), the most pressing first. */
 private _vtSay(v:View,r:Room):{texte:string;ton:string;cls:string}[]{
  const out:{texte:string;ton:string;cls:string}[]=[],vt=r.vt;
  if(vt?.muets?.length)out.push({texte:`${vt.muets.length>1?'Des radiateurs ne répondent':'Un radiateur ne répond'} plus (${vt.muets.join(', ')}) : la pièce ne chauffe peut-être pas.`,ton:'alert',cls:'alert'});
  if(vt?.force)out.push({texte:vt.force,ton:'',cls:'act'});
  const dg=vt?.derogation;
  if(dg){
   const what=dg.mode?MODE_WORD[dg.mode]??dg.mode:`Consigne ${dg.consigne!=null?deg(dg.consigne):'changée'} à la main`;
   const back=dg.reprise?MODE_WORD[dg.reprise]?.toLowerCase()??dg.reprise:'le planning';
   out.push({texte:`${what}${dg.fin?` jusqu’à ${isoWhen(dg.fin,v.planning.jour)}`:''}, puis ${back}. Le planning attend la fin.`,ton:'',cls:'act'});
  }
  const st=this._ihpStart(r),i=r.ihp;
  if(st&&i)out.push({texte:`IHP démarre la chauffe à ${isoWhen(st,v.planning.jour)} pour ${i.cible?isoWhen(i.cible,v.planning.jour):'le confort'}${i.confiance!=null&&i.confiance<50?' (heure encore incertaine)':''}.`,ton:'',cls:'ihp'});
  if(i&&i.lit_hestia===false)out.push({texte:'IHP ne lit pas le planning Hestia : il vise une autre heure.',ton:'alert',cls:'alert'});
  return out;
 }
 private _vtLines(v:View,r:Room){
  const lines=this._vtSay(v,r);
  if(!lines.length)return nothing;
  return html`<div class="vtl">${lines.map(l=>html`<p class=${'vt '+l.cls}><i aria-hidden="true"></i>${l.texte}</p>`)}</div>`;
 }
 /** « Appris » (1.4.0b1): what SmartPI and IHP learnt of the room, read only, in words. */
 private _roomLearnt(r:Room){
  const s=r.smartpi,i=r.ihp,tiles:unknown[]=[];
  const one=(x:number)=>x.toLocaleString('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1});
  if(i?.pente!=null)tiles.push(this._tile(one(i.pente),'monte en préchauffe · IHP','°C/h'));
  if(s?.gain_h!=null)tiles.push(this._tile(one(s.gain_h),'à pleine puissance · SmartPI','°C/h'));
  if(s?.garde_h!=null)tiles.push(this._tile(`${Math.round(s.garde_h)} h`,'garde sa chaleur · SmartPI'));
  const dead=s?.reagit_min??i?.temps_mort_min;
  if(dead!=null)tiles.push(this._tile(dur(dead),`pour réagir · ${s?.reagit_min!=null?'SmartPI':'IHP'}`));
  const said=[s?(s.sur?`SmartPI est sûr de son modèle${s.mises_a_jour?` (${s.mises_a_jour} mises à jour)`:''}.`:`SmartPI apprend encore${s.attend?` : il attend ${s.attend}`:''}.`):'',
   i?(i.confiance!=null&&i.confiance>=50?`IHP prévoit ses démarrages avec ${i.confiance} % de confiance.`:'IHP n’a pas encore mesuré assez de préchauffes pour être sûr de son heure.'):''].filter(Boolean);
  return html`<div class="tiles four">${tiles}</div>
   ${said.map(t=>html`<p class="note left">${t}</p>`)}
   <div class="links">${s?html`<button class="link" @click=${()=>this._more(s.entite)}>Voir dans SmartPI</button>`:nothing}${
    i?html`<button class="link" @click=${()=>this._more(i.entite)}>Voir dans IHP</button>`:nothing}</div>`;
 }
 /* Whether the room heats now, and how much (its thermostat's demand); else what keeps it from heating. */
 private _heatPill(r:Room){
  if(r.vt?.muets?.length)return html`<span class="pill alert" role="status">radiateur muet</span>`;
  // 1.4.0b1: a dérogation says its end, once, in the pill that says the mode.
  const dg=r.vt?.derogation;
  if(dg&&!r.fenetre)return this._modePill(r);
  if(r.badge.ton==='alert'||r.badge.ton==='act'||r.etat==='arret'||r.etat==='inconnu')
   return html`<span class=${'pill '+r.badge.ton} role="status">${r.badge.texte}</span>`;
  if(r.etat==='chauffe'&&r.poele)return html`<span class="pill stove" role="status"><span class="beat">${WAVES}</span>${r.badge.texte}</span>`;
  if(r.etat==='chauffe'||r.etat==='rafraichit'){
   const cool=r.etat==='rafraichit',pct=r.demande_pct,word=cool?'Rafraîchit':'Chauffe';
   return html`<span class=${'pill '+(cool?'cold':'heat')} role="status" aria-label=${pct!=null?`${word}, demande ${pct} %`:word}>
    <span class="beat">${WAVES}</span>${word}${pct!=null?html` ${pct} %<span class="gauge"><i style=${`width:${Math.min(100,pct)}%`}></i></span>`:nothing}</span>`;
  }
  return html`<span class="pill off" role="status">${WAVES}Ne chauffe pas</span>`;
 }
 private _modePill(r:Room){
  const dg=r.vt?.derogation;
  if(dg){const m=dg.mode?MODE_WORD[dg.mode]??dg.mode:'consigne';
   return html`<span class=${'pill '+(dg.mode?MODE_TONE[dg.mode]??'act':'act')}><i class="dot"></i>${m.toLowerCase()}${dg.fin?` · jusqu’à ${isoHm(dg.fin)}`:''}</span>`;}
  const preset=r.preset&&r.preset!=='none'?r.preset:null,word=preset?MODE_WORD[preset]??preset:r.planning;
  if(!word)return nothing;
  return html`<span class=${'pill '+(preset?MODE_TONE[preset]??'heat':'calm')}><i class="dot"></i>${word.toLowerCase()}${r.planning?' · planning':''}</span>`;
 }
 /** What the room's drawer says when closed, and the compact card in its chips. */
 private _roomSay(v:View,r:Room):string[]{
  const h=this._hist?.unite==='kWh'?this._hist:undefined,price=kwhPrice(v),today=h?.stat?h.jours.at(-1)?.valeur??null:null,heat=this._heatToday(r);
  const euros=h?.energie?h.energie.euros.at(-1)?.total??null:today!=null&&price!=null?today*price:null;
  return [euros!=null?`${eur(euros)} aujourd’hui`:null,today!=null?`${num(today)} kWh`:heat?`${heat.time} de chauffe`:null,
   r.humidite!=null?`humidité ${num(r.humidite,0)} %`:null].filter((x):x is string=>!!x);
 }
 private _roomDrawer(v:View,r:Room,open=false){
  const h=this._hist?.unite==='kWh'?this._hist:undefined,price=kwhPrice(v),heat=this._heatToday(r);
  const say=this._roomSay(v,r).join(' · ');
  // 1.2.0b1: the Bilan first, once the report knows the room.
  const TABS:[string,string][]=[...(this._fig?.bilan?.pieces[r.id]?[['bilan','Bilan'] as [string,string]]:[]),
   ...(r.smartpi||r.ihp?[['appris','Appris'] as [string,string]]:[]),['argent','Argent'],['conso','Conso'],['confort','Confort']];
  const body=()=>{
   const tab=this._tab('piece',TABS);
   if(tab==='bilan')return html`${this._tabbar('piece',TABS,'Détails de la pièce')}<div role="tabpanel" class="panel">${this._roomReport(r)}</div>`;
   if(tab==='appris')return html`${this._tabbar('piece',TABS,'Détails de la pièce')}<div role="tabpanel" class="panel">${this._roomLearnt(r)}</div>`;
   return html`${this._tabbar('piece',TABS,'Détails de la pièce')}<div role="tabpanel" class="panel">${
    tab==='argent'?this._roomMoney(v,h,price):tab==='conso'?this._roomUse(h,heat):this._roomComfort(v,r)}</div>`;
  };
  // The compact card unfolded: its tabs at once, no drawer in the drawer.
  if(open)return html`<div class="dbox inline" @click=${(e:Event)=>e.stopPropagation()}><div class="dbody">${body()}</div></div>`;
  return this._drawer('piece',TABS.map(t=>t[1]).join(' · '),say,false,body);
 }
 /** The heating since midnight, from the thermostat's demand: 50 % for an hour count half an hour. */
 private _heatToday(r:Room){
  const d=this._day;
  if(!d||r.poele||!d.series.demande?.length||d.fenetre_min==null)return null;
  const end=d.fenetre_min,from=Math.max(0,end-d.maintenant_min);
  let mins=0;for(const [,x] of sample(d.series.demande,from,end-5))mins+=(x??0)/100*5;
  const m=Math.round(mins);
  return {time:m>=60?`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`:`${m} min`,duty:Math.round(mins/Math.max(5,d.maintenant_min)*100)};
 }
 private _roomMoney(v:View,h:History|undefined,price:number|null){
  if(!h)return html`<p class="note">Les derniers jours ne sont pas encore lus.</p>`;
  if(!h.stat)return html`<p class="note left">Le thermostat ne donne pas de compteur d’énergie : Hestia ne peut pas compter les kWh de cette pièce.</p>`;
  const e=h.energie;
  if(e){
   // 1.0.0b8: Hestia Énergie installed, each hour at its price (off-peak, peak, Tempo), as Énergie counts it.
   const week=e.euros.slice(-7),sum=(xs:Euros[])=>xs.some(x=>x.total==null)?null:xs.reduce((a,x)=>a+(x.total??0),0);
   const days=week.map(x=>({jour:x.jour,valeur:x.total}));
   return html`<div class="tiles">${this._tile(week.at(-1)?.total!=null?eur(week.at(-1)!.total!):'—','aujourd’hui')}
     ${this._tile(sum(week)!=null?eur(sum(week)!):'—','7 derniers jours')}${this._tile(sum(e.euros)!=null?eur(sum(e.euros)!):'—','14 derniers jours')}</div>
    ${this._bars(days,x=>eur(x).replace(' €',''),`Coût par jour : ${this._dayList(days,x=>eur(x))}`,'Euros par jour',week)}
    <p class="note left">${this._energyPrices(e)}</p>`;
  }
  if(price==null)return html`<p class="note left">Donnez le prix du kWh dans les réglages pour voir ce que coûte la pièce, ou installez Hestia Énergie : ses prix seront repris ici.</p>${this._toSettings()}`;
  const week=h.jours.slice(-7),today=week.at(-1)?.valeur;
  return html`<div class="tiles">${this._tile(today!=null?eur(today*price):'—','aujourd’hui')}
    ${this._tile(eur(week.reduce((a,d)=>a+(d.valeur??0),0)*price),'7 derniers jours')}
    ${this._tile(h.mois!=null?eur(h.mois*price):'—',MONTHS[dateOf(h.aujourdhui).getMonth()])}</div>
   ${this._bars(week.map(d=>({jour:d.jour,valeur:d.valeur!=null?d.valeur*price:null})),x=>num(x,2),`Coût par jour : ${this._dayList(week,x=>eur(x*price))}`,'Euros par jour')}
   <p class="note left">${kwhFrom(v,price)}, abonnement à part.</p>`;
 }
 /** Hestia Énergie's prices, as the note under the bars says them. */
 private _energyPrices(e:NonNullable<History['energie']>){
  const p=PERIODS.filter(k=>e.prix[k]!=null).map(k=>`${PERIOD_WORD[k]} ${num(e.prix[k],4)} €`).join(', ');
  return `Prix de Hestia Énergie, heure par heure${p?` (${p} le kWh)`:''}, abonnement à part.${
   e.couleur?` Tempo : seule la journée Tempo en cours (${e.couleur}) a un prix, Hestia Énergie ne donne pas encore la couleur des jours passés.`:''}`;
 }
 private _roomUse(h:History|undefined,heat:{time:string;duty:number}|null){
  const week=h?.stat?h.jours.slice(-7):[],today=week.at(-1)?.valeur??null;
  return html`<div class="tiles">${this._tile(today!=null?num(today):'—','aujourd’hui','kWh')}${this._tile(heat?heat.time:'—','de chauffe')}
    ${this._tile(heat?`${heat.duty} %`:'—','du temps')}</div>
   ${week.some(d=>d.valeur!=null)?this._bars(week,x=>num(x),`kWh par jour : ${this._dayList(week,x=>`${num(x)} kWh`)}`,'kWh par jour'):nothing}
   <p class="note left">${heat?'Le temps de chauffe suit la demande du thermostat : 50 % pendant une heure comptent une demi-heure. ':''}${
    h?.stat?'Les kWh viennent du compteur d’énergie du thermostat.':h?'Le thermostat ne donne pas de compteur d’énergie.':''}</p>`;
 }
 private _roomComfort(v:View,r:Room){
  const rows:[string,string][]=[];
  if(r.humidite!=null)rows.push(['Humidité',`${num(r.humidite,0)} %, ${r.humidite<40?'un peu sec':r.humidite>60?'humide : aérez quelques minutes':'bien'}.`]);
  if(r.fenetre)rows.push(['Fenêtre',`Ouverte${r.fenetre_depuis?` depuis ${hm(new Date(r.fenetre_depuis))}`:''}.`]);
  if(r.pente!=null&&Math.abs(r.pente)>=.05)rows.push(['En ce moment',`La pièce ${r.pente>0?'gagne':'perd'} ${num(Math.abs(r.pente))} °C par heure.`]);
  if(r.consigne!=null)rows.push(['Consigne',`${deg(r.consigne)}${r.planning?`, ${r.planning} au planning`:''}${r.prochain?`, puis ${this._next(r.prochain,v)}`:''}.`]);
  if(r.puissance_w)rows.push(['Puissance',`${watts(r.puissance_w)} en ce moment.`]);
  return rows.length?html`<div class="rows">${rows.map(([k,t])=>html`<div class="row"><b>${k}</b><span>${t}</span></div>`)}</div>`:
   html`<p class="note">Rien d’autre à dire sur la pièce pour l’instant.</p>`;
 }

 /* 4 · Le planning */
 private _planning(v:View){
  const p=v.planning,now=p.maintenant_min/14.4,next=p.prochains;
  const head=html`<div class="head"><h2 class="nw-title">${this._config.name||'Planning du jour'}</h2><span class="nw-chip calm">${p.jour_nom}</span>${this._info('planning','Ouvrir la page du planning')}</div>`;
  if(!p.lignes.length)return html`${head}<p class="empty">Aucun créneau pour l’instant : ils se règlent dans l’onglet Chauffage, page Planning.</p>`;
  const tones=[...new Set(p.lignes.flatMap(l=>l.segments.map(s=>s.ton)))];
  return html`${head}<div class="lanes"><div class="hours"><span></span><div>${[0,6,12,18,24].map(h=>html`<span style=${`left:${h/24*100}%`}>${h} h</span>`)}</div></div>
   ${p.lignes.map(l=>html`<div class="lane"><span class="n">${l.nom}${l.source?html`<small class=${l.bloque?'bad':''}>${l.source}${l.bloque?' · deux plannings':''}</small>`:nothing}</span><div class="track" role="img" aria-label=${l.nom}>${l.segments.map(s=>html`<i class=${'t-'+s.ton} style=${`left:${s.de/14.4}%;width:${(s.a-s.de)/14.4}%`}></i>`)}<span class="now" style=${`left:${now}%`}></span></div></div>`)}</div>
   <div class="nw-legend">${tones.map(t=>html`<span><i class=${'sw t-'+t}></i>${LANE_WORD[t]??t}</span>`)}</div>
   <div class="nw-stats"><div><span>Prochain changement</span><b>${next[0]?`${when(next[0].a)} · ${next[0].texte}`:'—'}</b></div>
    <div><span>Ensuite</span><b>${next[1]?`${when(next[1].a)} · ${next[1].texte}`:'—'}</b></div><div><span>Réglé par</span><b>${p.source??'—'}</b></div></div>
   ${p.labo||p.essai?html`<p class="note">${p.labo?'Thermostats recopiés d’une autre maison : les plannings Hestia ne leur envoient rien.':'Un planning Hestia est en pause : il montre ce qu’il ferait, sans rien envoyer.'}</p>`:nothing}`;
 }
}

if(!customElements.get('hestia-heating-card'))customElements.define('hestia-heating-card',HestiaHeatingCard);
const w=window as unknown as {customCards?:unknown[]};
w.customCards=w.customCards??[];
if(!w.customCards.some(c=>(c as {type?:string}).type==='hestia-heating-card'))
 w.customCards.push({type:'hestia-heating-card',name:'Hestia Chauffage',description:'Le chauffage de la maison : qui chauffe, chaque pièce, le poêle, le planning.',preview:true});
