import {svg,html,nothing,type TemplateResult} from 'lit';

/* The cards' clock, for every kind of heating: a 24-hour wheel, midnight at the top (0.8). Since 1.5.0 « le grand
   anneau », chosen by Frank on 28 Dec. 2026 among four mock-ups (the clock had become hard to read: a near-black disc,
   too many thin strokes). It lies on the card itself:
   - One wide ring: the day's planning. What is gone fades, what is left of the day stands out, a dot at now.
   - Inside the ring, an orange line over today's hours that heated, the deeper the more (a stove's flame step, a
     thermostat's demand).
   - In the middle: the temperature, large, in HTML over the drawing so that it stays sharp (with the heating's picture
     in the full cards). Over an hour (a mouse, a finger, the keyboard), its figures come to the middle. */
export const VIEW_W=440,VIEW_H=386;
const CX=220,CY=193,RING=148,WARM=118,LAB=184,HIT_OUT=190;
/** The middle, a button on a room's card: all the room inside the orange line. */
const DISC=104;
/** The half-size of a compact card's drawing: the ring, its dot, and a little more. */
const TIGHT=174;
const STEP=5;

/** [minutes since the window's start, value]: the integration's day view (hestia_heating/day, `heures`). */
export type Pt=[number,number|null];
export type Seg={de:number;a:number;ton:string};
/** A dot on the ring: `at` is a minute of the day. */
export type Mark={at:number;cls:string};
/** The clock's window: its first minute as a minute of the day, its length, and now (a minute of the day). */
export type Span={start:number;length:number;now:number};
/** The window's series: the temperature, the heating from 0 to 1, a stove's flame (its level), the set point (null
    where there is none to say), and each hour's kWh or kilos ([the minute its hour starts, value]). */
export type Series={temp:Pt[];heat:Pt[];level?:Pt[];sets:Pt[];energy:[number,number][]};
/** One hour of the dial, at its latest time: today when it has begun, else it is still to come (`ahead`) and its
    figures are yesterday's. `from` and `to` are minutes of the window; `burn` the share of it the stove burnt, `level`
    its mean flame while it burnt. */
export type Hour={k:number;from:number;to:number;current:boolean;ahead:boolean;ton:string|null;
 temp:number|null;heat:number|null;burn:number|null;level:number|null;set:number|null;energy:number|null};
/** What the middle says of an hour: its time, a value (a word for an hour to come), two lines. */
export type Detail={range:string;value:string;word?:boolean;lines:[string,string]};
export type Wheel={
 span:Span;segments:Seg[];hours:Hour[];
 /** What heats: a stove's flame or a thermostat's demand; a flame's maximum. */
 kind:'flame'|'demand';max?:number;
 marks:Mark[];label:string;
 /** The hour shown (hovered or pinned), the one pinned, the last one shown (so that the middle fades out on it). */
 pick?:number;pin?:number;last?:number;
 say:(h:Hour)=>Detail;onHover:(k?:number)=>void;onPin:(k?:number)=>void;
 /** A tap on the middle (a room's card opens its thermostat): its words for a screen reader, and the press. */
 tap?:{label:string;run:(e:Event)=>void};
 /** The compact cards (1.0.0b8): the drawing cut to the wheel itself, without the room left for the hours' words. */
 tight?:boolean;
};

const f=(n:number)=>n.toFixed(1);
const mod=(m:number)=>((m%1440)+1440)%1440;
function at(r:number,minute:number):[number,number]{
 const t=mod(minute)/1440*2*Math.PI-Math.PI/2;
 return [CX+r*Math.cos(t),CY+r*Math.sin(t)];
}
function arc(r:number,a1:number,a2:number){
 const [x1,y1]=at(r,a1),[x2,y2]=at(r,a2);
 return `M${f(x1)} ${f(y1)}A${r} ${r} 0 ${a2-a1>720?1:0} 1 ${f(x2)} ${f(y2)}`;
}
function wedge(r1:number,r2:number,a:number,b:number){
 const [x1,y1]=at(r1,a),[x2,y2]=at(r2,a),[x3,y3]=at(r2,b),[x4,y4]=at(r1,b);
 return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r2} ${r2} 0 0 1 ${f(x3)} ${f(y3)}L${f(x4)} ${f(y4)}A${r1} ${r1} 0 0 0 ${f(x1)} ${f(y1)}Z`;
}
/** The values every STEP minutes from `from` to `to`, each one held until the next (a state's history), null before
    the first one and across a gap. */
export function sample(points:Pt[],from:number,to:number,step=STEP):Pt[]{
 const out:Pt[]=[];let i=0,cur:number|null=null;
 for(let m=from;m<=to;m+=step){
  while(i<points.length&&points[i][0]<=m){cur=points[i][1];i++;}
  out.push([m,cur]);
 }
 return out;
}
const known=(pts:Pt[])=>pts.map(p=>p[1]).filter((x):x is number=>x!=null);
const mean=(xs:number[])=>xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:null;

/** The 24 hours of the dial. */
export function hours(w:Span,segments:Seg[],s:Series):Hour[]{
 const midnight=w.length-mod(w.start+w.length);
 return Array.from({length:24},(_,k):Hour=>{
  const from=mod(k*60-w.start),to=Math.min(from+60,w.length);
  const take=(pts:Pt[]|undefined)=>pts&&from<to?known(sample(pts,from,Math.max(from,to-1))):[];
  const levels=s.level?take(s.level):[],lit=levels.filter(x=>x>0),sets=take(s.sets);
  const half=k*60+30;
  return {k,from,to,current:from<w.length&&from+60>w.length,ahead:from<midnight,
   ton:segments.find(g=>g.de<=half&&half<g.a)?.ton??null,temp:mean(take(s.temp)),heat:mean(take(s.heat)),
   burn:levels.length?lit.length/levels.length:null,level:mean(lit),set:sets.length?sets[sets.length-1]:null,
   energy:s.energy.find(([m])=>Math.abs(m-from)<=1)?.[1]??null};
 });
}

/** How much an hour heated, from 0 to 1: a flame's step while it burnt, a thermostat's demand. */
function force(h:Hour,kind:Wheel['kind'],max:number){
 if(kind==='flame')return h.burn!=null&&h.burn>0&&h.level!=null?Math.min(1,h.level/max):0;
 return h.heat==null||h.heat<.02?0:Math.min(1,h.heat);
}
const tone=(t:string)=>['confort','eco','poele','boost'].includes(t)?t:'off';

export function wheel(w:Wheel,rest:TemplateResult):TemplateResult{
 const max=Math.max(2,w.max??5),clock=mod(w.span.now);
 // The hour shown: the one hovered or pinned; the middle keeps the last one while it fades out.
 const pick=w.pick,shown=w.hours[pick??w.last??-1],detail=shown?w.say(shown):null;
 // One hour takes the keyboard's Tab (the one pinned, shown, or now); the arrows go round from it.
 const now=w.hours.find(h=>h.current)?.k??Math.floor(clock/60),focus=w.pin??pick??now;
 const key=(e:KeyboardEvent,k:number)=>{
  const go=(n:number)=>{e.preventDefault();((e.currentTarget as Element).parentNode?.querySelector(`.hit[data-k="${n}"]`) as SVGElement|null)?.focus();};
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();w.onPin(w.pin===k?undefined:k);}
  else if(e.key==='Escape'){if(w.pin!=null){e.stopPropagation();w.onPin(undefined);}}
  else if(e.key==='ArrowRight'||e.key==='ArrowDown')go((k+1)%24);
  else if(e.key==='ArrowLeft'||e.key==='ArrowUp')go((k+23)%24);
 };
 const discKey=(e:KeyboardEvent)=>{if(w.tap&&(e.key==='Enter'||e.key===' ')){e.preventDefault();w.tap.run(e);}};
 // A tap on the middle lets go of the hour pinned; else it is the card's (a room's card opens its thermostat).
 const discClick=(e:Event)=>{if(w.pin!=null){e.stopPropagation();w.onPin(undefined);}};
 // The planning, cut at now: the part gone, then what is left. A small gap parts two modes.
 const ring=w.segments.flatMap(g=>{
  const gap=Math.min(5,(g.a-g.de)/4),a=g.de+gap,b=g.a-gap,cls='plan t-'+tone(g.ton);
  return [a<clock?svg`<path class=${cls+' gone'} d=${arc(RING,a,Math.min(b,clock))}></path>`:nothing,
   b>clock?svg`<path class=${cls} d=${arc(RING,Math.max(a,clock),b)}></path>`:nothing];
 });
 // A pale ring under a planning that does not cover the day (none, or not read yet).
 const whole=w.segments.reduce((n,g)=>n+g.a-g.de,0)>=1439;
 const warm=w.hours.filter(h=>!h.ahead&&force(h,w.kind,max)>0);
 const [kx,ky]=at(RING,clock);
 return html`<div class=${'wheel'+(pick!=null?' picking':'')}><svg viewBox=${w.tight?`${CX-TIGHT} ${CY-TIGHT} ${2*TIGHT} ${2*TIGHT}`:`0 0 ${VIEW_W} ${VIEW_H}`} role="group" aria-label=${w.label}
   @pointerleave=${()=>w.onHover(undefined)}>
  ${whole?nothing:svg`<circle class="track" cx=${CX} cy=${CY} r=${RING}></circle>`}${ring}
  ${warm.map(h=>svg`<path class="warm" style=${`--p:${Math.round(force(h,w.kind,max)*100)}%`}
   d=${arc(WARM,h.k*60+4,h.current?Math.max(h.k*60+10,Math.min(h.k*60+56,clock)):h.k*60+56)}></path>`)}
  <path class=${'sel'+(pick!=null?' on':'')} d=${shown?arc(RING,shown.k*60+3,shown.k*60+57):''}></path>
  ${w.marks.map(k=>{const [x,y]=at(RING,k.at);return svg`<circle class=${'mark '+k.cls} cx=${f(x)} cy=${f(y)} r="8"></circle>`;})}
  <circle class="knob" cx=${f(kx)} cy=${f(ky)} r="11"></circle>
  <circle class="disc" cx=${CX} cy=${CY} r=${DISC} role=${w.tap?'button':nothing} tabindex=${w.tap?0:nothing}
   aria-label=${w.tap?.label??nothing} @keydown=${discKey} @click=${discClick}></circle>
  <text class="hl" x=${CX} y=${CY-LAB}>0 h</text><text class="hl" x=${CX+LAB} y=${CY}>6 h</text>
  <text class="hl" x=${CX} y=${CY+LAB}>12 h</text><text class="hl" x=${CX-LAB} y=${CY}>18 h</text>
  ${w.hours.map(h=>{const d=w.say(h);
   return svg`<path class="hit" data-k=${h.k} role="button" tabindex=${h.k===focus?0:-1} aria-pressed=${w.pin===h.k?'true':'false'}
    aria-label=${`${d.range} : ${d.value}, ${d.lines.filter(Boolean).join(', ')}`} d=${wedge(DISC,HIT_OUT,h.k*60,h.k*60+60)}
    @pointerenter=${()=>w.onHover(h.k)} @focus=${()=>w.onHover(h.k)} @blur=${()=>w.onHover(undefined)}
    @click=${(e:Event)=>{e.stopPropagation();w.onPin(w.pin===h.k?undefined:h.k);}} @keydown=${(e:KeyboardEvent)=>key(e,h.k)}></path>`;})}
 </svg><div class="mid"><div class="rest">${rest}</div>
  <div class="pick">${detail?html`<div class="ph">${detail.range}</div><div class=${'pv'+(detail.word?' word':'')}>${detail.value}</div>
   <div class="pl">${detail.lines[0]}</div><div class="pl dim">${detail.lines[1]}</div>`:nothing}</div></div></div>`;
}

/* The heating's pictures, each in the same 64 × 52 box. The waves rise and the flame flickers while it heats (never
   with « reduce motion »). */
const rect=(x:number,y:number,w:number,h:number,r:number)=>
 `M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const dot=(x:number,y:number,r:number)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const waves=(xs:number[],y:number,cls='')=>xs.map((x,i)=>svg`<path class=${`wave rise r${i} ${cls}`} d=${`M${x} ${y}c-3-3 3-5 0-8c-3-3 3-5 0-8`}></path>`);

function electric(on:boolean){
 return svg`${[0,1,2,3,4,5].map(i=>svg`<path class="metal" d=${rect(6+i*8.8,18,7,24,3)}></path>`)}
  <path class="foot" d=${rect(4,39,56,3,1.5)+rect(9,42,4,5,1)+rect(51,42,4,5,1)}></path>
  <path class=${'led'+(on?' on':'')} d=${dot(57.5,23,1.8)}></path>${on?waves([17,32,47],16):nothing}`;
}
function water(on:boolean){
 return svg`<path class="pipe" d="M8 44H14V40M50 40V44H58M12 21.5H7"></path>
  ${[0,1,2,3,4].map(i=>svg`<path class="metal" d=${rect(13+i*8,17,6.5,26,3.25)}></path>`)}
  <path class="foot" d=${rect(12,20,42,3,1.5)+rect(12,37,42,3,1.5)}></path><path class="valve" d=${rect(1,16,7,11,3)}></path>
  <path class=${'led'+(on?' on':'')} d=${rect(2.5,18,4,1.6,.8)+rect(2.5,21,4,1.6,.8)}></path>${on?waves([22,33,44],16):nothing}`;
}
function split(air:'heat'|'cool'|null){
 return svg`<path class="metal" d=${rect(6,10,52,20,6)}></path><path class="foot" d=${rect(6,23,52,7,3)}></path>
  <path class="slot" d=${rect(12,25,40,2.5,1.25)}></path><path class=${'led'+(air?' on '+air:'')} d=${dot(50,16,1.8)}></path>
  ${air?[18,32,46].map((x,i)=>svg`<path class=${`wave blow r${i} ${air}`} d=${`M${x} 33c3 3-3 5 0 8c3 3-3 5 0 8`}></path>`):nothing}`;
}
const FLAME='M50 140C15 140 4 110 10 86C16 62 34 52 38 28C40 16 46 6 50 0C56 18 72 30 80 52C88 72 96 92 90 112C84 130 70 140 50 140Z';
const FLAME2='M50 140C28 140 20 118 24 100C28 84 40 76 44 58C50 70 62 80 68 96C74 112 72 140 50 140Z';
const FLAME3='M50 140C38 140 34 128 36 118C38 108 46 102 48 92C54 102 62 110 62 122C62 134 58 140 50 140Z';
/** The stove: its flame grows with its level (1 to its maximum). */
export function stoveArt(level:number,max:number,on:boolean){
 const s=level>0?.035+.1*Math.min(1,level/Math.max(1,max)):0;
 const tf=`translate(${(32-50*s).toFixed(2)} ${(37-140*s).toFixed(2)}) scale(${s.toFixed(3)})`;
 return svg`<defs><linearGradient id="hcFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9733f"></stop>
  <stop offset=".6" stop-color="#f1a066"></stop><stop offset="1" stop-color="#f4ca84" stop-opacity=".75"></stop></linearGradient></defs>
  <path class="s-pipe" d=${rect(37,2,6,10,1)}></path><path class="s-body" d=${rect(15,13,34,32,4)}></path>
  <path class="s-top" d=${rect(13,10,38,5,2)}></path><path class="s-glass" d=${rect(20,18,24,21,3)}></path>
  <path class=${'s-bed'+(on?' on':'')} d=${rect(23,35,18,3,1.5)}></path>
  ${s?svg`<g transform=${tf}><path class="flick" fill="url(#hcFlame)" d=${FLAME}></path><path class="flick2 s-f2" d=${FLAME2}></path>
   <path class="flick s-f3" d=${FLAME3}></path></g>`:nothing}
  <path class="s-pipe" d=${rect(18,45,5,5,1)+rect(41,45,5,5,1)}></path><path class=${'s-led'+(on?' on':'')} d=${dot(45,12.5,1.6)}></path>`;
}
/** A room's heating, by its thermostat's kind (sources.kind): electric, water (a valve), or a split unit. */
export function heaterArt(type:string|null,state:string){
 const on=state==='chauffe';
 if(type==='vanne')return water(on);
 if(type==='clim'||type==='pac')return split(on?'heat':state==='rafraichit'?'cool':null);
 return electric(on);
}
/** The middle (height) of what heaterArt draws: without its waves, a radiator sits low in its picture, so the
    compact cards' pill centres it on this (1.1.0b3, Frank). */
export function heaterMiddle(type:string|null,state:string){
 const on=state==='chauffe';
 if(type==='vanne')return on?24:30;
 if(type==='clim'||type==='pac')return on||state==='rafraichit'?29.5:20;
 return on?23.5:32.5;
}
export function center(art:TemplateResult,temp:string,sub:string){
 return html`<svg class="art" viewBox="0 0 64 52" aria-hidden="true">${art}</svg><div class="ct">${temp}</div>${sub?html`<div class="cs">${sub}</div>`:nothing}`;
}
/** The compact cards' middle (1.0.1b2, Frank: « alléger le cercle »): the temperature, and under it the set point it
    goes to; the picture moved to the pill at the top. */
export function bare(temp:number|null,target:number|null){
 const n=(v:number)=>v.toLocaleString('fr-FR',{maximumFractionDigits:1}).replace('-','−');
 return html`<div class="ct">${temp!=null?`${n(temp)}°`:'—'}</div>${target!=null?html`<div class="to"><span>consigne</span><b>${n(target)}°</b></div>`:nothing}`;
}
