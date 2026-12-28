// Home Assistant frontend#53890: wait for the final custom element registry.
while (!customElements.get('home-assistant')) {
  await customElements.whenDefined('home-assistant');
}
"use strict";(()=>{var Me=globalThis,Pe=Me.ShadowRoot&&(Me.ShadyCSS===void 0||Me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ze=Symbol(),Tt=new WeakMap,fe=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==Ze)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(Pe&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=Tt.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&Tt.set(e,r))}return r}toString(){return this.cssText}},we=i=>new fe(typeof i=="string"?i:i+"",void 0,Ze),ve=(i,...r)=>{let e=i.length===1?i[0]:r.reduce((t,n,a)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[a+1],i[0]);return new fe(e,i,Ze)},Ht=(i,r)=>{if(Pe)i.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),n=Me.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,i.appendChild(t)}},Qe=Pe?i=>i:i=>i instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return we(e)})(i):i;var{is:On,defineProperty:Fn,getOwnPropertyDescriptor:Bn,getOwnPropertyNames:Nn,getOwnPropertySymbols:Wn,getPrototypeOf:Un}=Object,Re=globalThis,Dt=Re.trustedTypes,In=Dt?Dt.emptyScript:"",Vn=Re.reactiveElementPolyfillSupport,be=(i,r)=>i,et={toAttribute(i,r){switch(r){case Boolean:i=i?In:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,r){let e=i;switch(r){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Ft=(i,r)=>!On(i,r),Ot={attribute:!0,type:String,converter:et,reflect:!1,useDefault:!1,hasChanged:Ft};Symbol.metadata??=Symbol("metadata"),Re.litPropertyMetadata??=new WeakMap;var X=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=Ot){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(r,t,e);n!==void 0&&Fn(this.prototype,r,n)}}static getPropertyDescriptor(r,e,t){let{get:n,set:a}=Bn(this.prototype,r)??{get(){return this[e]},set(s){this[e]=s}};return{get:n,set(s){let c=n?.call(this);a?.call(this,s),this.requestUpdate(r,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Ot}static _$Ei(){if(this.hasOwnProperty(be("elementProperties")))return;let r=Un(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(be("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(be("properties"))){let e=this.properties,t=[...Nn(e),...Wn(e)];for(let n of t)this.createProperty(n,e[n])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let n of t)e.unshift(Qe(n))}else r!==void 0&&e.push(Qe(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ht(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),n=this.constructor._$Eu(r,t);if(n!==void 0&&t.reflect===!0){let a=(t.converter?.toAttribute!==void 0?t.converter:et).toAttribute(e,t.type);this._$Em=r,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(r,e){let t=this.constructor,n=t._$Eh.get(r);if(n!==void 0&&this._$Em!==n){let a=t.getPropertyOptions(n),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:et;this._$Em=n;let c=s.fromAttribute(e,a.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(r,e,t,n=!1,a){if(r!==void 0){let s=this.constructor;if(n===!1&&(a=this[r]),t??=s.getPropertyOptions(r),!((t.hasChanged??Ft)(a,e)||t.useDefault&&t.reflect&&a===this._$Ej?.get(r)&&!this.hasAttribute(s._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:n,wrapped:a},s){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,s??e??this[r]),a!==!0||s!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),n===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,a]of t){let{wrapped:s}=a,c=this[n];s!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,a,c)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};X.elementStyles=[],X.shadowRootOptions={mode:"open"},X[be("elementProperties")]=new Map,X[be("finalized")]=new Map,Vn?.({ReactiveElement:X}),(Re.reactiveElementVersions??=[]).push("2.1.2");var nt=globalThis,Bt=i=>i,qe=nt.trustedTypes,Nt=qe?qe.createPolicy("lit-html",{createHTML:i=>i}):void 0,at="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,rt="?"+J,Gn=`<${rt}>`,se=document,$e=()=>se.createComment(""),_e=i=>i===null||typeof i!="object"&&typeof i!="function",it=Array.isArray,Kt=i=>it(i)||typeof i?.[Symbol.iterator]=="function",tt=`[ 	
\f\r]`,xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Wt=/-->/g,Ut=/>/g,re=RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),It=/'/g,Vt=/"/g,Yt=/^(?:script|style|textarea|title)$/i,st=i=>(r,...e)=>({_$litType$:i,strings:r,values:e}),o=st(1),j=st(2),Va=st(3),oe=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Gt=new WeakMap,ie=se.createTreeWalker(se,129);function Xt(i,r){if(!it(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Nt!==void 0?Nt.createHTML(r):r}var Jt=(i,r)=>{let e=i.length-1,t=[],n,a=r===2?"<svg>":r===3?"<math>":"",s=xe;for(let c=0;c<e;c++){let l=i[c],p,h,u=-1,g=0;for(;g<l.length&&(s.lastIndex=g,h=s.exec(l),h!==null);)g=s.lastIndex,s===xe?h[1]==="!--"?s=Wt:h[1]!==void 0?s=Ut:h[2]!==void 0?(Yt.test(h[2])&&(n=RegExp("</"+h[2],"g")),s=re):h[3]!==void 0&&(s=re):s===re?h[0]===">"?(s=n??xe,u=-1):h[1]===void 0?u=-2:(u=s.lastIndex-h[2].length,p=h[1],s=h[3]===void 0?re:h[3]==='"'?Vt:It):s===Vt||s===It?s=re:s===Wt||s===Ut?s=xe:(s=re,n=void 0);let f=s===re&&i[c+1].startsWith("/>")?" ":"";a+=s===xe?l+Gn:u>=0?(t.push(p),l.slice(0,u)+at+l.slice(u)+J+f):l+J+(u===-2?c:f)}return[Xt(i,a+(i[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},ke=class i{constructor({strings:r,_$litType$:e},t){let n;this.parts=[];let a=0,s=0,c=r.length-1,l=this.parts,[p,h]=Jt(r,e);if(this.el=i.createElement(p,t),ie.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=ie.nextNode())!==null&&l.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(at)){let g=h[s++],f=n.getAttribute(u).split(J),_=/([.?@])?(.*)/.exec(g);l.push({type:1,index:a,name:_[2],strings:f,ctor:_[1]==="."?Te:_[1]==="?"?He:_[1]==="@"?De:ce}),n.removeAttribute(u)}else u.startsWith(J)&&(l.push({type:6,index:a}),n.removeAttribute(u));if(Yt.test(n.tagName)){let u=n.textContent.split(J),g=u.length-1;if(g>0){n.textContent=qe?qe.emptyScript:"";for(let f=0;f<g;f++)n.append(u[f],$e()),ie.nextNode(),l.push({type:2,index:++a});n.append(u[g],$e())}}}else if(n.nodeType===8)if(n.data===rt)l.push({type:2,index:a});else{let u=-1;for(;(u=n.data.indexOf(J,u+1))!==-1;)l.push({type:7,index:a}),u+=J.length-1}a++}}static createElement(r,e){let t=se.createElement("template");return t.innerHTML=r,t}};function le(i,r,e=i,t){if(r===oe)return r;let n=t!==void 0?e._$Co?.[t]:e._$Cl,a=_e(r)?void 0:r._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(i),n._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(r=le(i,n._$AS(i,r.values),n,t)),r}var Le=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,n=(r?.creationScope??se).importNode(e,!0);ie.currentNode=n;let a=ie.nextNode(),s=0,c=0,l=t[0];for(;l!==void 0;){if(s===l.index){let p;l.type===2?p=new he(a,a.nextSibling,this,r):l.type===1?p=new l.ctor(a,l.name,l.strings,this,r):l.type===6&&(p=new Oe(a,this,r)),this._$AV.push(p),l=t[++c]}s!==l?.index&&(a=ie.nextNode(),s++)}return ie.currentNode=se,n}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},he=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,n){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=le(this,r,e),_e(r)?r===d||r==null||r===""?(this._$AH!==d&&this._$AR(),this._$AH=d):r!==this._$AH&&r!==oe&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):Kt(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==d&&_e(this._$AH)?this._$AA.nextSibling.data=r:this.T(se.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,n=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=ke.createElement(Xt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let a=new Le(n,this),s=a.u(this.options);a.p(e),this.T(s),this._$AH=a}}_$AC(r){let e=Gt.get(r.strings);return e===void 0&&Gt.set(r.strings,e=new ke(r)),e}k(r){it(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let a of r)n===e.length?e.push(t=new i(this.O($e()),this.O($e()),this,this.options)):t=e[n],t._$AI(a),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Bt(r).nextSibling;Bt(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},ce=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,n,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=r,this.name=e,this._$AM=n,this.options=a,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=d}_$AI(r,e=this,t,n){let a=this.strings,s=!1;if(a===void 0)r=le(this,r,e,0),s=!_e(r)||r!==this._$AH&&r!==oe,s&&(this._$AH=r);else{let c=r,l,p;for(r=a[0],l=0;l<a.length-1;l++)p=le(this,c[t+l],e,l),p===oe&&(p=this._$AH[l]),s||=!_e(p)||p!==this._$AH[l],p===d?r=d:r!==d&&(r+=(p??"")+a[l+1]),this._$AH[l]=p}s&&!n&&this.j(r)}j(r){r===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Te=class extends ce{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===d?void 0:r}},He=class extends ce{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==d)}},De=class extends ce{constructor(r,e,t,n,a){super(r,e,t,n,a),this.type=5}_$AI(r,e=this){if((r=le(this,r,e,0)??d)===oe)return;let t=this._$AH,n=r===d&&t!==d||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,a=r!==d&&(t===d||n);n&&this.element.removeEventListener(this.name,this,t),a&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Oe=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){le(this,r)}},Zt={M:at,P:J,A:rt,C:1,L:Jt,R:Le,D:Kt,V:le,I:he,H:ce,N:He,U:De,B:Te,F:Oe},Kn=nt.litHtmlPolyfillSupport;Kn?.(ke,he),(nt.litHtmlVersions??=[]).push("3.3.3");var Qt=(i,r,e)=>{let t=e?.renderBefore??r,n=t._$litPart$;if(n===void 0){let a=e?.renderBefore??null;t._$litPart$=n=new he(r.insertBefore($e(),a),a,void 0,e??{})}return n._$AI(i),n};var ot=globalThis,N=class extends X{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Qt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return oe}};N._$litElement$=!0,N.finalized=!0,ot.litElementHydrateSupport?.({LitElement:N});var Yn=ot.litElementPolyfillSupport;Yn?.({LitElement:N});(ot.litElementVersions??=[]).push("4.2.2");var en=`/* CHARTE COMMUNE HESTIA \u2014 jetons et pi\xE8ces partag\xE9s par toutes les cartes Hestia.
   Valeurs reprises de la carte Hestia Weather (card/src/ui/charter.ts), qui fait r\xE9f\xE9rence.
   Modifier ICI, puis recopier avec charte/copier.sh dans chaque carte : jamais directement dans une brique. */
:host {
  /* Couleurs du th\xE8me Home Assistant, avec replis. */
  --nw-fg: var(--primary-text-color, #212121);
  --nw-fg2: var(--secondary-text-color, #727272);
  --nw-bg: var(--ha-card-background, var(--card-background-color, #fff));
  --nw-accent: var(--primary-color, #03a9f4);
  /* Contours et arrondis : un seul arrondi pour toutes les bo\xEEtes, un pour les pastilles. */
  --nw-line: color-mix(in srgb, var(--nw-fg) 13%, transparent);
  --nw-line-soft: color-mix(in srgb, var(--nw-fg) 8%, transparent);
  --nw-radius-card: var(--ha-card-border-radius, 12px);
  --nw-radius: 14px;
  --nw-radius-pill: 999px;
  --nw-glass-strong: color-mix(in srgb, var(--nw-bg) 84%, transparent);
  --nw-blur: blur(6px) saturate(1.2);
  /* Verre d\xE9poli pos\xE9 sur le fond color\xE9 (frise de Weather, \xE9chelle de Confort) : plus clair, plus flou. */
  --nw-glass-clear: color-mix(in srgb, var(--nw-bg) 45%, transparent);
  --nw-frost: blur(14px) saturate(1.6);
  --nw-frame-line: color-mix(in srgb, var(--nw-fg) 16%, transparent);
  --nw-pad-panel: 18px 20px;
  /* Sept tailles de texte, rien d'autre (\xE9chelle C, 3 novembre) : \xE9tiquette 11 \xB7 secondaire 12 \xB7 texte et titre de case 14 \xB7
     titre de carte et de section 17 \xB7 valeur de case 21 \xB7 conseil et valeur vedette 34 \xB7 temp\xE9rature 58. */
  --nw-fs-label: 11px; --nw-fs-small: 12px; --nw-fs-text: 14px; --nw-fs-title: 17px; --nw-fs-case: 21px; --nw-fs-value: 34px; --nw-fs-temp: 58px;
  --nw-label-spacing: .6px;
  /* Couleurs de sens, palette \xAB Cr\xE9puscule \xBB (OKLCH ; choisie par Frank le 27 d\xE9cembre, elle remplace \xAB Aube \xBB). Un th\xE8me peut les remplacer. */
  --nw-rain: var(--hestia-rain-color, oklch(.8 .08 205));
  --nw-wind: var(--hestia-wind-color, oklch(.78 .085 290));
  --nw-heat: var(--hestia-heat-color, oklch(.8 .11 50));
  --nw-cold: var(--hestia-cold-color, oklch(.8 .085 248));
  --nw-calm: var(--hestia-calm-color, oklch(.84 .095 165));
  --nw-pressure: var(--hestia-pressure-color, oklch(.77 .085 325));
  /* La vigilance de M\xE9t\xE9o-France, et rien d'autre : ces trois teintes ne suivent ni la palette ni les couleurs tamis\xE9es. */
  --nw-level1: var(--hestia-level1-color, oklch(.88 .1 96));
  --nw-level2: var(--hestia-level2-color, oklch(.81 .105 64));
  --nw-level3: var(--hestia-level3-color, oklch(.74 .115 18));
  /* Couleurs d'\xE9tat, communes \xE0 toutes les cartes : elles disent s'il y a quelque chose \xE0 FAIRE, pas o\xF9 tombe une mesure.
     Bleu tout va bien \xB7 vert b\xE9n\xE9fice \xE0 saisir ou en cours \xB7 orange geste utile maintenant \xB7 rouge urgent \xB7
     ambre mesure hors de votre plage, sans geste demand\xE9 \xB7 dor\xE9 \xE7a chauffe, rien \xE0 faire \xB7 gris (texte secondaire) \xE0 v\xE9rifier.
     La vigilance m\xE9t\xE9o garde sa propre \xE9chelle jaune / orange / rouge (--nw-level1 \xE0 3). */
  --nw-ok: var(--hestia-ok-color, var(--nw-cold));
  --nw-benefit: var(--hestia-benefit-color, var(--nw-calm));
  --nw-act: var(--hestia-act-color, oklch(.8 .12 52));
  --nw-alert: var(--hestia-alert-color, oklch(.71 .15 14));
  --nw-watch: var(--hestia-watch-color, oklch(.89 .1 92));
  --nw-fire: var(--hestia-fire-color, oklch(.86 .1 82));
  /* Le rond fonc\xE9 des anneaux, des horloges et des roues, le m\xEAme en clair et en sombre, et son texte. */
  --nw-dial: oklch(.21 .03 272);
  --nw-dial-fg: #fff;
  /* Part de couleur dans un texte color\xE9 : 34 % reste lisible (contraste 4,5:1). Part de couleur dans le fond d'une pastille. */
  --nw-ink: 34%;
  --nw-chip-tint: 24%;
  --nw-ease: cubic-bezier(.2, .8, .2, 1);
  --nw-expand: .45s;
}
/* Le th\xE8me sombre : plus de couleur dans les fonds et les textes teint\xE9s, la palette inchang\xE9e. Sur un fond sombre, le bleu
   et le vert pastel se fondaient en gris (Frank, 16 novembre : \xAB les couleurs bleu et vert en mode sombre ne se
   distinguaient pas assez \xBB ; 2 % d'\xE9cart mesur\xE9 entre les deux pastilles). */
:host([theme="dark"]) { --nw-ink: 62%; --nw-chip-tint: 48%; }
/* Couleurs tamis\xE9es (Frank, 27 d\xE9cembre) : une option de l'affichage de chaque carte, les couleurs normales par d\xE9faut. La carte pose
   couleurs="tamisees" sur son \xE9l\xE9ment. Les m\xEAmes sens avec deux tiers de la couleur ; le rouge en garde plus, pour qu'une urgence se voie.
   La vigilance (--nw-level1 \xE0 3) ne change pas. */
:host([couleurs="tamisees"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.71 .05 205)); --nw-wind: var(--hestia-wind-color, oklch(.7 .055 290)); --nw-heat: var(--hestia-heat-color, oklch(.71 .07 50));
  --nw-cold: var(--hestia-cold-color, oklch(.71 .056 250)); --nw-calm: var(--hestia-calm-color, oklch(.74 .062 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.69 .055 325));
  --nw-act: var(--hestia-act-color, oklch(.72 .085 52)); --nw-alert: var(--hestia-alert-color, oklch(.66 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.79 .065 92));
  --nw-fire: var(--hestia-fire-color, oklch(.76 .066 82)); --nw-dial: oklch(.225 .018 272); --nw-dial-fg: oklch(.93 .008 270);
}
:host([couleurs="tamisees"][theme="light"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.78 .058 205)); --nw-wind: var(--hestia-wind-color, oklch(.77 .06 290)); --nw-heat: var(--hestia-heat-color, oklch(.79 .08 50));
  --nw-cold: var(--hestia-cold-color, oklch(.78 .064 250)); --nw-calm: var(--hestia-calm-color, oklch(.8 .07 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.76 .06 325));
  --nw-act: var(--hestia-act-color, oklch(.79 .092 54)); --nw-alert: var(--hestia-alert-color, oklch(.72 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.86 .075 92));
  --nw-fire: var(--hestia-fire-color, oklch(.84 .078 82)); --nw-dial: oklch(.33 .035 270);
}
button { font:inherit; color:inherit; }
button:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
/* \xC9tiquette en petites capitales, une seule taille partout (style Trait, 3 novembre). */
.nw-label { font-size:var(--nw-fs-label); line-height:14px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg2); white-space:nowrap; }
/* Texte color\xE9 toujours lisible : la couleur de sens m\xE9lang\xE9e au texte. */
.nw-ink { font-size:var(--nw-fs-small); font-weight:600; color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
/* Pastille de source : une seule r\xE8gle. */
.nw-badge { display:inline-flex; align-items:center; font-size:var(--nw-fs-small); line-height:18px; font-weight:500; white-space:nowrap; padding:3px 10px;
  border-radius:var(--nw-radius-pill); border:1px solid var(--nw-line); background:color-mix(in srgb, var(--nw-bg) 70%, transparent); color:var(--nw-fg);
  max-width:100%; overflow:hidden; text-overflow:ellipsis; box-sizing:border-box; }
/* Pastille d'info teint\xE9e. */
.nw-chip { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-small); line-height:18px; font-weight:600;
  white-space:nowrap; border:1px solid transparent; background:color-mix(in oklab, var(--c) var(--nw-chip-tint), transparent); color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
.nw-chips { display:flex; flex-wrap:wrap; gap:8px; }
/* ---------- Structure commune des cartes (style Trait, 3 novembre) : la m\xEAme dans Weather, Confort et les prochaines briques. ---------- */
/* La carte : Manrope, angles de 22 px ; la surface teint\xE9e des panneaux. */
ha-card { font-family:Manrope, var(--ha-font-family-body, Roboto), system-ui, sans-serif; line-height:1.5; border-radius:22px;
  --nw-surface:color-mix(in srgb, var(--nw-fg) 3.5%, var(--nw-bg)); }
/* Le titre de la carte (\xAB Synth\xE8se \xBB, le nom de la pi\xE8ce) et la grande temp\xE9rature fine. */
.nw-title { margin:0; font-size:var(--nw-fs-title); line-height:1.25; font-weight:700; letter-spacing:-.02em; }
/* La lecture (3 novembre) : la grande temp\xE9rature, son unit\xE9 en exposant hors du bloc des chiffres, le mini\u2013maxi align\xE9 \xE0 droite
   sur la fin des chiffres (apr\xE8s la virgule, avant \xAB \xB0C \xBB). La m\xEAme dans Weather et Confort (hestia-lecture.ts). */
.nw-reading { display:inline-grid; justify-items:end; padding-right:26px; }
.nw-reading .nw-temp { position:relative; }
.nw-reading .nw-temp sup { position:absolute; left:100%; top:.3em; margin-left:3px; font-size:var(--nw-fs-text); line-height:1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.nw-reading-tap { all:unset; cursor:pointer; border-radius:8px; }
.nw-reading-tap:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.nw-reading-more { margin-top:4px; font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; }
.nw-range { margin-top:4px; font-size:var(--nw-fs-small); font-weight:500; color:var(--nw-fg2); font-variant-numeric:tabular-nums; white-space:nowrap; }
/* 58 px au plus, plus petite dans une carte \xE9troite (15 % de sa largeur) : le titre et son \xAB i \xBB gardent leur ligne. */
.nw-temp { font-size:min(var(--nw-fs-temp), 15cqi); font-weight:300; letter-spacing:-.05em; line-height:1; font-variant-numeric:tabular-nums; }
/* Le titre d'une section (\xAB Aujourd'hui \xBB, \xAB Maintenant \xBB) : en clair, son r\xE9sum\xE9 \xE0 c\xF4t\xE9, le chevron rond \xE0 droite s'il se replie. */
.nw-section-head { display:flex; align-items:center; gap:10px; min-width:0; }
.nw-section-head h2 { margin:0; font-size:var(--nw-fs-title); line-height:1.3; font-weight:700; letter-spacing:-.2px; }
.nw-section-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-text); color:var(--nw-fg2); }
/* Le panneau : une surface teint\xE9e, sans contour, arrondie dans l'arrondi de la carte. */
.nw-panel { min-width:0; box-sizing:border-box; padding:14px 16px; border:0; border-radius:16px; background:var(--nw-surface); }
/* Son en-t\xEAte : un pictogramme au trait, le titre et son \xAB i \xBB, un mot ou des onglets \xE0 droite. */
.nw-panel-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0; }
.nw-panel-icon { display:grid; place-items:center; flex:none; color:var(--nw-fg2); }
.nw-panel-icon ha-icon { --mdc-icon-size:18px; display:flex; } .nw-panel-icon svg { width:18px; height:18px; }
.nw-panel-head h3 { display:flex; align-items:center; gap:8px; margin:0; min-width:0; font-size:var(--nw-fs-text); line-height:1.3; font-weight:650; letter-spacing:0; white-space:nowrap; }
.nw-panel-head h3 > span { overflow:hidden; text-overflow:ellipsis; }
.nw-panel-head .aside { margin-left:auto; font-size:var(--nw-fs-small); line-height:1.4; font-weight:500; color:var(--nw-fg2); }
.nw-panel-head .seg { margin-left:auto; }
/* La grande valeur fine et son unit\xE9 ; la phrase grise qui la suit. */
.nw-value { display:flex; align-items:baseline; gap:5px; }
.nw-value b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; font-variant-numeric:tabular-nums; }
.nw-value > span, .nw-value b small { font-size:var(--nw-fs-text); line-height:1.1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
/* Dans une grille de petites cases (.nw-cases), la valeur passe \xE0 21 demi-gras : la grande valeur fine reste \xE0 la case pleine largeur. */
.nw-cases .nw-value b { font-size:var(--nw-fs-case); font-weight:600; letter-spacing:-.015em; line-height:1.2; }
.nw-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
/* Les chiffres sous un panneau : leur nom en petits mots simples, jamais coup\xE9s, la valeur en gras. */
.nw-stats { display:grid; grid-template-columns:repeat(var(--n, 3), minmax(0,1fr)); gap:8px; margin-top:auto; padding-top:10px; border-top:1px solid color-mix(in srgb, var(--nw-fg) 6%, transparent); }
.nw-stats > * { display:flex; flex-direction:column; gap:2px; min-width:0; }
.nw-stats > * > :first-child { font-size:var(--nw-fs-label); line-height:1.35; font-weight:500; letter-spacing:0; text-transform:none; color:var(--nw-fg2); white-space:normal; }
.nw-stats b { font-size:var(--nw-fs-text); line-height:1.35; font-weight:650; font-variant-numeric:tabular-nums; }
/* L\xE9gende : toujours centr\xE9e sous son graphique. */
.nw-legend { display:flex; justify-content:center; flex-wrap:wrap; gap:6px 16px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-legend span { display:inline-flex; align-items:center; gap:6px; }
/* Une valeur pos\xE9e sur un graphique. */
.nw-pill { position:absolute; transform:translate(-50%, -130%); font-size:var(--nw-fs-small); font-weight:700; padding:2px 8px; border-radius:var(--nw-radius-pill);
  background:var(--nw-bg); border:1px solid var(--nw-line); box-shadow:0 2px 6px #0001; white-space:nowrap; }
/* Bouton \xAB i \xBB (3 novembre) : un petit disque gris, sans contour ; la lettre est dessin\xE9e ici, la m\xEAme dans toutes les cartes.
   Le bouton reste vide (son aria-label dit ce qu'il explique). */
.nw-info { display:inline-grid; place-items:center; width:18px; height:18px; min-height:0; margin:0; padding:0; flex:none; border-radius:50%; border:0;
  background:color-mix(in srgb, var(--nw-fg) 6%, transparent); color:var(--nw-fg2); cursor:pointer; font:700 var(--nw-fs-label)/1 Manrope, system-ui, sans-serif; }
.nw-info::before { content:'i'; }
.nw-info > * { display:none; }
.nw-info:hover { color:var(--nw-fg); background:color-mix(in srgb, var(--nw-fg) 10%, transparent); }
/* Section repliable : \xE9tiquette, r\xE9sum\xE9, chevron rond (vers le bas repli\xE9, vers le haut ouvert). */
.nw-fold-head { display:flex; align-items:center; gap:10px; width:100%; border:0; background:none; padding:0; cursor:pointer; text-align:left; }
.nw-fold-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-chevron { display:grid; place-items:center; width:30px; height:30px; flex:none; border-radius:50%; border:1px solid var(--nw-line); transition:transform var(--nw-expand) var(--nw-ease); }
.nw-fold-head[aria-expanded="true"] .nw-chevron { transform:rotate(180deg); }
/* Survol d'une section : pas de bandeau gris, c'est le chevron qui s'allume et le titre qui se renforce. */
.nw-fold-head:hover { background:none; }
.nw-chevron { transition:transform var(--nw-expand) var(--nw-ease), background .2s, border-color .2s; }
.nw-fold-head:hover .nw-chevron { background:color-mix(in srgb, var(--nw-fg) 8%, transparent); border-color:color-mix(in srgb, var(--nw-fg) 32%, transparent); }
.nw-fold-head:hover .nw-label { color:var(--nw-fg); }
@media (prefers-reduced-motion:reduce) { .nw-chevron { transition:none; } }
/* Cadre de verre d\xE9poli (le fil de Weather, le bandeau de Confort) : verre clair, liser\xE9 net, angles de 16 px, jamais d'ombre.
   Le r\xE9glage \xAB Effet de verre \xBB d\xE9coch\xE9 (:host([flat])) le rend opaque et sans flou. */
.nw-glass { background:var(--nw-glass-clear); backdrop-filter:var(--nw-frost); -webkit-backdrop-filter:var(--nw-frost);
  border:1px solid var(--nw-frame-line, color-mix(in srgb, var(--nw-fg) 16%, transparent)); border-radius:16px; box-shadow:none; }
/* Le m\xEAme cadre, plus opaque, quand il porte les chiffres cl\xE9s sur un ciel clair (\xAB En ce moment \xBB) : ils restent lisibles. */
.nw-glass.nw-glass-solid { background:color-mix(in srgb, var(--nw-bg) 68%, transparent); }
:host([flat]) { --nw-blur:none; --nw-frost:none; --nw-glass-clear:var(--nw-bg); --nw-glass-strong:var(--nw-bg); }

/* ---------- Le bandeau (5 novembre, carte \xAB Mon logement \xBB) : le geste du moment, le m\xEAme dans toutes les cartes. ----------
   Le cadre (.nw-band, pos\xE9 avec .nw-glass) prend la couleur de son \xE9tat par data-level ; dedans, une rang\xE9e (.nw-band-row) :
   la sc\xE8ne ou le pictogramme \xE0 gauche (.nw-band-pic), puis le texte (.nw-band-text) : au-dessus, la pi\xE8ce ou le moment
   (.nw-band-kicker) ; le geste en 34 (.nw-band-title), color\xE9 quand il y a un geste \xE0 faire ; pourquoi (.nw-band-line) ;
   une note grise (.nw-band-note : \xAB Puis refermez \xBB, la preuve). Plusieurs conseils : des barres en bas du cadre (.nw-band-bars). */
.nw-band { --c:var(--nw-ok); position:relative; box-sizing:border-box; min-width:0; padding:16px; }
.nw-band[data-level="benefit"] { --c:var(--nw-benefit); } .nw-band[data-level="action"] { --c:var(--nw-act); } .nw-band[data-level="urgent"] { --c:var(--nw-alert); }
.nw-band[data-level="neutral"] { --c:color-mix(in srgb, var(--nw-fg) 25%, transparent); }
.nw-band:has(.nw-band-bars) { padding-bottom:26px; }
.nw-band-row { display:flex; align-items:center; gap:16px; min-width:0; }
.nw-band-pic { display:grid; place-items:center; flex:none; order:-1; }
/* Sans sc\xE8ne (mesures en chargement, capteurs muets) : le pictogramme dans un carr\xE9 teint\xE9. */
.nw-band-pic.box { width:60px; height:72px; border-radius:10px; background:color-mix(in srgb, var(--c) 34%, transparent); color:var(--nw-fg); }
.nw-band-pic.box svg, .nw-band-pic.box ha-icon { width:34px; height:34px; --mdc-icon-size:34px; }
.nw-band-text { flex:1; min-width:0; }
.nw-band-text p { margin:0; }
.nw-band-kicker { display:flex; align-items:center; flex-wrap:wrap; gap:4px 8px; margin-bottom:4px; font-size:var(--nw-fs-label); line-height:14px; font-weight:650;
  letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg); }
.nw-band-kicker i { font-style:normal; font-weight:600; letter-spacing:0; text-transform:none; color:var(--nw-fg2); }
.nw-band-title { font-size:var(--nw-fs-value); font-weight:650; letter-spacing:-.03em; line-height:1.1; text-wrap:balance; }
/* Color\xE9 pour un geste seulement : un \xAB Rien \xE0 faire \xBB qui garde quelque chose \xAB \xE0 saisir \xBB ne s'\xE9crit jamais en vert (5 novembre). */
.nw-band:is([data-level="action"], [data-level="urgent"]) .nw-band-title { color:color-mix(in oklab, var(--c) 45%, var(--nw-fg)); }
.nw-band-line { margin-top:6px !important; font-size:var(--nw-fs-text); line-height:1.5; color:var(--nw-fg2); }
.nw-band-line b { color:var(--nw-fg); font-weight:650; }
.nw-band-note { display:flex; align-items:center; gap:6px; margin-top:6px !important; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-band-note svg, .nw-band-note ha-icon { width:13px; height:13px; flex:none; --mdc-icon-size:13px; }
.nw-band-bars { position:absolute; left:16px; right:16px; bottom:6px; display:flex; gap:6px; }
.nw-band-bars button { flex:1; min-height:0; margin:0; padding:6px 0; border:0; background:none; cursor:pointer; }
.nw-band-bars span { display:block; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.nw-band-bars button[aria-current="true"] span { background:color-mix(in oklab, var(--c) 70%, var(--nw-fg)); }

/* ---------- Le haut de carte en couleur et son anneau (27 d\xE9cembre) : l'information principale de la carte. ----------
   <div class="nw-band crest" data-c="\u2026"> : la couleur du conseil part du coin haut droit et se fond dans un bleu nuit ou un prune.
   data-c : calm rien \xE0 faire \xB7 benefit b\xE9n\xE9fice \xB7 action geste \xB7 urgent \xB7 fire \xE7a chauffe, rien \xE0 faire \xB7 neutral \xE0 v\xE9rifier.
   Dedans, .nw-band-row, .nw-band-text (.nw-band-kicker, .nw-band-title, \xAB long \xBB pour une phrase, .nw-band-line, .nw-band-note)
   et l'anneau .cadran, avec la mesure en cause, ou plein avec une coche quand tout va bien. \xAB fondu \xBB : le bas se fond dans la carte.
   La carte doit poser theme="light" ou "dark" sur son \xE9l\xE9ment : sans lui, ce sont les valeurs du th\xE8me sombre. */
[data-c] { --glow:oklch(.45 .015 270); --deep:oklch(.3 .015 272); --vif:oklch(.75 .015 270); }
[data-c="calm"] { --glow:oklch(.49 .09 256); --deep:oklch(.3 .045 272); --vif:var(--nw-ok); }
[data-c="benefit"] { --glow:oklch(.49 .085 164); --deep:oklch(.3 .042 235); --vif:var(--nw-benefit); }
[data-c="action"] { --glow:oklch(.56 .1 42); --deep:oklch(.32 .055 318); --vif:var(--nw-act); }
[data-c="urgent"] { --glow:oklch(.5 .13 12); --deep:oklch(.3 .058 325); --vif:var(--nw-alert); }
[data-c="fire"] { --glow:oklch(.55 .095 74); --deep:oklch(.3 .045 290); --vif:var(--nw-fire); }
:host([theme="light"]) [data-c] { --glow:oklch(.89 .01 270); --deep:oklch(.95 .006 270); }
:host([theme="light"]) [data-c="calm"] { --glow:oklch(.87 .055 250); --deep:oklch(.95 .02 272); }
:host([theme="light"]) [data-c="benefit"] { --glow:oklch(.89 .06 172); --deep:oklch(.95 .02 262); }
:host([theme="light"]) [data-c="action"] { --glow:oklch(.88 .075 52); --deep:oklch(.95 .025 330); }
:host([theme="light"]) [data-c="urgent"] { --glow:oklch(.85 .085 12); --deep:oklch(.945 .028 330); }
:host([theme="light"]) [data-c="fire"] { --glow:oklch(.9 .085 84); --deep:oklch(.95 .022 310); }
:host([couleurs="tamisees"]) [data-c] { --glow:oklch(.36 .01 270); --deep:oklch(.265 .012 272); --vif:oklch(.66 .012 270); }
:host([couleurs="tamisees"]) [data-c="calm"] { --glow:oklch(.38 .058 256); --deep:oklch(.265 .028 272); --vif:var(--nw-ok); }
:host([couleurs="tamisees"]) [data-c="benefit"] { --glow:oklch(.385 .064 162); --deep:oklch(.265 .026 235); --vif:var(--nw-benefit); }
:host([couleurs="tamisees"]) [data-c="action"] { --glow:oklch(.43 .066 44); --deep:oklch(.275 .034 318); --vif:var(--nw-act); }
:host([couleurs="tamisees"]) [data-c="urgent"] { --glow:oklch(.42 .1 14); --deep:oklch(.275 .045 330); --vif:var(--nw-alert); }
:host([couleurs="tamisees"]) [data-c="fire"] { --glow:oklch(.42 .06 76); --deep:oklch(.265 .028 290); --vif:var(--nw-fire); }
:host([couleurs="tamisees"][theme="light"]) [data-c] { --glow:oklch(.915 .006 270); --deep:oklch(.955 .004 270); }
:host([couleurs="tamisees"][theme="light"]) [data-c="calm"] { --glow:oklch(.9 .032 252); --deep:oklch(.955 .011 272); }
:host([couleurs="tamisees"][theme="light"]) [data-c="benefit"] { --glow:oklch(.91 .035 170); --deep:oklch(.955 .011 262); }
:host([couleurs="tamisees"][theme="light"]) [data-c="action"] { --glow:oklch(.9 .045 54); --deep:oklch(.955 .013 330); }
:host([couleurs="tamisees"][theme="light"]) [data-c="urgent"] { --glow:oklch(.88 .06 14); --deep:oklch(.95 .018 335); }
:host([couleurs="tamisees"][theme="light"]) [data-c="fire"] { --glow:oklch(.915 .048 84); --deep:oklch(.955 .012 310); }
.crest { --nw-fg:#fff; --nw-fg2:rgba(255,255,255,.85); position:relative; isolation:isolate; padding:16px 20px 18px; color:var(--nw-fg); }
:host([theme="light"]) .crest { --nw-fg:oklch(.24 .035 265); --nw-fg2:oklch(.36 .035 265); }
:host([couleurs="tamisees"]) .crest { --nw-fg:oklch(.93 .008 270); --nw-fg2:oklch(.85 .01 270); }
:host([couleurs="tamisees"][theme="light"]) .crest { --nw-fg:oklch(.33 .03 265); --nw-fg2:oklch(.43 .03 265); }
.crest::before { content:''; position:absolute; z-index:-1; inset:0; border-radius:inherit; background:radial-gradient(135% 130% at 100% 0 in oklab, var(--glow), var(--deep) 66%); }
.crest.fondu::before { -webkit-mask-image:linear-gradient(#000 50%, transparent 99%); mask-image:linear-gradient(#000 50%, transparent 99%); }
.crest .nw-band-row { align-items:center; gap:12px; }
.crest .nw-band-kicker { color:var(--nw-fg); opacity:.82; } .crest .nw-band-kicker i { color:inherit; }
.crest .nw-band-title { font-size:min(43px, 11.2cqi); font-weight:750; line-height:1.04; letter-spacing:-.035em; color:var(--nw-fg); overflow-wrap:break-word; }
.crest .nw-band-title.long { font-size:min(34px, 9cqi); line-height:1.08; }
.crest .nw-band-line { margin-top:9px !important; font-size:15px; line-height:1.4; color:var(--nw-fg); }
.crest .nw-band-note { font-size:13px; color:var(--nw-fg); opacity:.82; }
/* L'anneau, sur son rond fonc\xE9 : un <svg viewBox="0 0 120 120"> (.tour plein ; ou .fond et .arc ; ou .part et .fait en tron\xE7ons), puis <span> :
   le nombre dans <b>, son unit\xE9 ou un mot dans <small>, ou une coche (.coche au trait, .icon). Il ne bat que pour un geste ou une urgence. */
.cadran { --rond:var(--nw-dial); --nw-fg:var(--nw-dial-fg); display:grid; place-items:center; flex:none; order:2; position:relative; width:132px; height:132px; margin-right:-6px; border-radius:50%; background:var(--rond); color:var(--nw-dial-fg); }
.cadran > svg { grid-area:1/1; display:block; width:116px; height:116px; } .cadran > svg path { fill:none; stroke:var(--t, #fff); stroke-width:13; }
.cadran .part { opacity:.3; } .cadran .fait { stroke-linecap:round; } .cadran .bout { fill:var(--rond); }
.cadran .fond { fill:none; stroke:color-mix(in srgb, var(--vif) 26%, transparent); stroke-width:13; } .cadran .arc { fill:none; stroke:var(--vif); stroke-width:13; }
.cadran .tour { fill:none; stroke:var(--vif); stroke-width:13; animation:cadran 1.8s ease-in-out infinite; } @keyframes cadran { 50% { opacity:.68; } }
:is([data-c="calm"], [data-c="neutral"], [data-c="fire"]) .tour { animation:none; }
.cadran > span { grid-area:1/1; display:grid; justify-items:center; } .cadran > span b { font-size:25px; line-height:1; font-weight:750; letter-spacing:-.03em; font-variant-numeric:tabular-nums; }
.cadran > span small { margin-top:3px; font-size:12px; line-height:1.3; } .cadran > span .icon { width:52px; height:52px; }
.cadran .coche { width:44px; height:44px; fill:none; stroke:var(--nw-dial-fg); stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
@container (max-width:330px) { .cadran { zoom:.76; } .crest .nw-band-title { font-size:32px; } .crest .nw-band-title.long { font-size:26px; } .crest .nw-band-line { font-size:14px; } }
@media (prefers-reduced-motion:reduce) { .cadran .tour { animation:none; } }

/* ---------- Le petit rond de valeur (3 novembre) : la valeur sur une piste (\xE9chelles) et la bulle affich\xE9e du fil. ---------- */
.nw-dot { position:absolute; z-index:3; width:8px; height:8px; margin-left:-4px; border-radius:50%; background:var(--nw-fg); box-shadow:0 0 0 1.5px var(--nw-bg); }
.nw-dot::after { content:''; position:absolute; inset:-2px; border-radius:50%; border:1.5px solid var(--nw-fg);
  animation:nw-ripple 2.4s var(--nw-ease) infinite; animation-play-state:var(--nw-motion, running); }
@keyframes nw-ripple { from { transform:scale(.6); opacity:.9; } to { transform:scale(2.2); opacity:0; } }

/* ---------- L'\xE9chelle fa\xE7on fil (3 novembre, maquettes/planche-echelles.html) : Ressenti de Weather, temp\xE9rature de Confort. ----------
   Une piste en relief d\xE9coup\xE9e en tron\xE7ons nomm\xE9s ; la valeur dans une bulle teint\xE9e de son tron\xE7on (--tone), un trait fin jusqu'\xE0 la piste,
   le petit rond sur la piste ; les rep\xE8res dessous (ligne basse) ou dessus (ligne haute) ; le min\u2013max en fin trait ; un rep\xE8re creux (dehors). */
.nw-scale { position:relative; height:84px; margin:0 6px; }
.nw-scale-lane { position:absolute; left:0; right:0; top:44px; height:18px; display:flex; gap:3px; }
.nw-scale-part { display:grid; place-items:center; min-width:0; overflow:hidden; border-radius:6px; font-style:normal; transform-origin:left; container-type:inline-size;
  background:linear-gradient(180deg, color-mix(in oklab, var(--tone) 85%, #fff), color-mix(in oklab, var(--tone) 78%, transparent));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / .35), inset 0 -1px 0 rgb(0 0 0 / .08); animation:nw-grow .52s var(--nw-ease) both; animation-delay:calc(var(--n, 0) * 90ms); }
.nw-scale-part:first-child { border-radius:9px 6px 6px 9px; } .nw-scale-part:last-child { border-radius:6px 9px 9px 6px; } .nw-scale-part:only-child { border-radius:9px; }
.nw-scale-part span { font-size:var(--nw-fs-label); line-height:1; font-weight:700; letter-spacing:.02em; color:rgb(20 26 45 / .72); white-space:nowrap; }
@container (max-width:62px) { .nw-scale-part span { display:none; } }
.nw-scale-part.wl { place-items:center start; padding-left:10px; } .nw-scale-part.wr { place-items:center end; padding-right:10px; }
@keyframes nw-grow { from { transform:scaleX(0); } }
/* La bulle peut \xEAtre un bouton (un appui ouvre le d\xE9tail) : la r\xE8gle passe devant celles des boutons d'une brique.
   Son fond prend 40 % de la teinte au plus : le texte garde un contraste de 4,5 en th\xE8me sombre, quelle que soit la teinte. */
.nw-scale .nw-scale-pin { --tx:-50%; position:absolute; min-height:0; margin:0; font-family:inherit; top:8px; z-index:2; display:inline-flex; align-items:center; padding:3px 9px; border:0; border-radius:var(--nw-radius-pill);
  white-space:nowrap; font-size:var(--nw-fs-small); font-weight:700; line-height:18px; font-variant-numeric:tabular-nums; color:var(--nw-fg); transform:translateX(var(--tx)) translateY(-2px) scale(1.04);
  background:color-mix(in oklab, var(--tone) 40%, var(--nw-bg)); box-shadow:0 0 0 1px var(--nw-line), 0 4px 10px -4px rgb(0 0 0 / .35); animation:nw-pop .3s var(--nw-ease) .2s both; }
.nw-scale .nw-scale-pin.edge-l { --tx:-14px; } .nw-scale .nw-scale-pin.edge-r { --tx:calc(-100% + 14px); }
@keyframes nw-pop { from { opacity:0; transform:translateX(var(--tx)) translateY(6px) scale(.92); } }
.nw-scale-stem { position:absolute; top:31px; z-index:1; width:1.5px; height:13px; margin-left:-.75px; background:color-mix(in oklab, var(--tone) 70%, var(--nw-fg)); }
.nw-scale .nw-dot { top:49px; }
.nw-scale-span { position:absolute; top:37px; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 45%, transparent); }
.nw-scale-span::before, .nw-scale-span::after { content:''; position:absolute; top:-2px; width:1.5px; height:7px; border-radius:1px; background:inherit; }
.nw-scale-span::before { left:0; } .nw-scale-span::after { right:0; }
/* La temp\xE9rature r\xE9elle \xE0 c\xF4t\xE9 du ressenti (Weather) ou dehors (Confort) : un trait fin en travers de l'\xE9chelle (3 novembre, \xAB partout sur le trait \xBB). */
.nw-scale .nw-scale-mk { position:absolute; top:40px; z-index:2; width:2px; height:26px; min-height:0; margin:0 0 0 -1px; padding:0; box-sizing:border-box; border:0; border-radius:1px;
  background:color-mix(in srgb, var(--nw-fg) 85%, transparent); box-shadow:0 0 0 1px color-mix(in srgb, var(--nw-bg) 60%, transparent); }
/* Le doigt le trouve : la zone d'appui est plus large que le trait. */
button.nw-scale-mk::before { content:''; position:absolute; inset:-6px -10px; }
.nw-scale-lb { position:absolute; top:66px; translate:-50% 0; font-size:var(--nw-fs-label); line-height:16px; color:var(--nw-fg2); white-space:nowrap; font-variant-numeric:tabular-nums; }
.nw-scale-lb.up { top:22px; } .nw-scale-lb.first { translate:0 0; } .nw-scale-lb.last { translate:-100% 0; } .nw-scale-lb b { color:var(--nw-fg); font-weight:650; }
@media (prefers-reduced-motion:reduce) { .nw-scale-part, .nw-scale-pin, .nw-dot::after { animation:none; } }
/* La frise compacte (4 novembre, maquettes/planche-ressenti-condense.html, variante D) : la m\xEAme piste et ses mots, une bulle plus petite,
   sans ligne de rep\xE8res ; la plage et le dehors se disent ailleurs. Le Ressenti de la carte compl\xE8te de Confort. */
.nw-scale.compact { height:46px; margin:0 2px; }
.nw-scale.compact .nw-scale-lane { top:26px; height:16px; }
.nw-scale.compact .nw-scale-pin { top:0; padding:0 7px; font-size:var(--nw-fs-label); line-height:16px; transform:translateX(var(--tx)); box-shadow:0 0 0 1px var(--nw-line); }
.nw-scale.compact .nw-scale-stem { top:16px; height:10px; }
.nw-scale.compact .nw-dot { top:30px; }

/* ---------- Fl\xE8ches et chevrons (3 novembre, maquettes/planche-fleches.html) : un seul dessin au trait, pos\xE9 par la charte. ----------
   La tendance (.nw-trend) ne s'affiche que si la mesure monte ou baisse vraiment ; \xAB stable \xBB garde sa place sans rien montrer.
   Sa couleur : vert, elle revient vers votre plage ; orange, elle s'en \xE9loigne ; gris sinon. Elle glisse d'un cran en apparaissant, jamais en boucle.
   Le vent prend la m\xEAme fl\xE8che, tourn\xE9e vers o\xF9 il va (--r). Le chevron (.nw-chev) ouvre et replie ; il tourne d'un quart en s'ouvrant. */
.nw-trend, .nw-chev { display:inline-block; flex:none; background:currentColor; vertical-align:-1px; transform:rotate(var(--r, 0deg));
  -webkit-mask:var(--nw-glyph) center / contain no-repeat; mask:var(--nw-glyph) center / contain no-repeat; }
.nw-trend { width:12px; height:12px; color:var(--nw-fg2);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 10.5V1.8M2.4 5.2 6 1.6l3.6 3.6'/%3E%3C/svg%3E");
  animation:nw-nudge .5s var(--nw-ease) both; }
.nw-trend[data-way="down"] { --r:180deg; }
.nw-trend[data-way="stable"] { visibility:hidden; animation:none; }
/* Apr\xE8s une grande valeur, \xAB stable \xBB ne laisse pas m\xEAme de place ; dans une liste, il la garde pour l'alignement. */
.nw-value .nw-trend[data-way="stable"] { display:none; }
.nw-trend[data-tone="better"] { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.nw-trend[data-tone="worse"] { color:color-mix(in oklab, var(--nw-act) 80%, var(--nw-fg)); }
@keyframes nw-nudge { from { opacity:0; translate:0 3px; } }
.nw-trend[data-way="down"] { animation-name:nw-nudge-down; } @keyframes nw-nudge-down { from { opacity:0; translate:0 -3px; } }
.nw-chev { width:14px; height:14px; color:var(--nw-fg2); transition:transform .22s var(--nw-ease);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 6l6 6-6 6'/%3E%3C/svg%3E"); }
.nw-chev.open, [aria-expanded="true"] > .nw-chev, details[open] > summary .nw-chev { --r:90deg; }
/* Le vent : la m\xEAme fl\xE8che, tourn\xE9e vers o\xF9 il va, \xE0 sa couleur, sans entr\xE9e anim\xE9e. */
.nw-trend.wind { width:10px; height:10px; color:color-mix(in oklab, var(--nw-wind) 70%, var(--nw-fg)); animation:none; }
/* Une fl\xE8che suivie de mots ou d'un chiffre gris (\xAB +4,4 \xB0C/h \xBB, \xAB s'approchent \xBB) : sur une ligne, un petit \xE9cart. */
.nw-say:has(> .nw-trend) { display:inline-flex; align-items:center; gap:5px; }
/* Dans le bouton rond d'une section, le chevron pointe vers le bas ; c'est le bouton qui tourne en s'ouvrant. */
.nw-chevron .nw-chev { --r:90deg; }
@media (prefers-reduced-motion:reduce) { .nw-trend { animation:none; } .nw-chev { transition:none; } }


/* ---------- Le Ressenti (3 novembre, maquettes/maquette-ressenti-piece.html) : celui de Weather dehors, celui d'une pi\xE8ce de Confort. ----------
   La valeur et son mot, l'\xE9chelle, puis ce qui joue en cases d\xE9limit\xE9es : leur titre, leur effet en un mot teint\xE9, la valeur, une note.
   Quatre cases par ligne dans une carte large, ou --nw-ff-cols. */
.nw-feel-row { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 12px; }
.nw-feel-word { font-size:var(--nw-fs-text); font-weight:650; }
.nw-feel-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-ends { display:flex; justify-content:space-between; margin:2px 6px 0; font-size:var(--nw-fs-label); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.nw-feel-factors { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
@container (min-width:600px) { .nw-feel-factors { grid-template-columns:repeat(var(--nw-ff-cols, 4), minmax(0,1fr)); } }
.nw-feel-factors > * { container-type:inline-size; display:grid; gap:2px; align-content:start; padding:10px 12px; border-radius:12px; min-width:0;
  background:var(--nw-bg); border:1px solid color-mix(in srgb, var(--nw-fg) 14%, transparent); }
.nw-ff-head { display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); min-width:0; }
.nw-ff-t { display:flex; align-items:center; gap:6px; min-width:0; line-height:1.3; }
.nw-ff-t ha-icon, .nw-ff-t svg { flex:none; } .nw-ff-head ha-icon { --mdc-icon-size:15px; } .nw-ff-t svg { width:15px; height:15px; }
/* Une case \xE9troite : l'effet sous le titre, dans toutes les cases pareil. */
@container (max-width:150px) { .nw-ff-head { flex-direction:column; align-items:flex-start; gap:4px; } }
.nw-ff-eff { flex:none; padding:0 6px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-label); font-weight:700; white-space:nowrap;
  background:color-mix(in oklab, var(--c) 28%, transparent); color:color-mix(in oklab, var(--c) 40%, var(--nw-fg)); }
.nw-feel-factors b { font-size:var(--nw-fs-title); font-weight:500; letter-spacing:-.02em; font-variant-numeric:tabular-nums; }
.nw-feel-factors small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-why { padding:10px 12px; border-radius:12px; background:var(--nw-bg); border:1px solid var(--nw-line); font-size:var(--nw-fs-text); }
.nw-feel-why p { margin:4px 0; } .nw-feel-why .ex { color:var(--nw-fg2); }
`;var tn=`/* Hestia Chauffage's own pieces, on top of the shared charter (ui/hestia-charte.css): the stove's colour, the house
   band, the rooms' list, the planning's lanes (cards' mock-up of 20 Nov. 2026), and the clock cards of the room and the stove
   with their drawers (24 Nov. 2026). */
:host { display:block; --hc-stove: var(--hestia-stove-color, var(--nw-fire)); --hc-off: color-mix(in srgb, var(--nw-fg) 30%, transparent); }
ha-card { padding:18px; display:flex; flex-direction:column; gap:12px; container-type:inline-size; min-width:0; box-sizing:border-box; }
.head { display:flex; align-items:center; gap:10px; min-width:0; }
.head .nw-title { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nw-chip.stove { --c:var(--hc-stove); } .nw-chip.heat { --c:var(--nw-heat); } .nw-chip.cold { --c:var(--nw-cold); } .nw-chip.calm { --c:var(--nw-calm); }
.nw-chip.act { --c:var(--nw-act); } .nw-chip.alert { --c:var(--nw-alert); } .nw-chip.off { --c:var(--hc-off); }
/* The house's top (1.4.0b5, palette \xAB Cr\xE9puscule \xBB, the charter's .crest): the colour of what happens from the top right,
   fading into the card; the mean temperature large, the week's note in the charter's ring, what heats, what comes. */
.crest.maison { margin:-18px -18px 0; padding:18px 20px 16px; border-radius:var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px) 0 0; display:flex; flex-direction:column; gap:0; }
.crest .nom { display:flex; align-items:center; gap:10px; margin-bottom:14px; min-width:0; }
.crest .nom .nw-title { flex:1; min-width:0; margin:0; color:var(--nw-fg); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.crest .nom .night { font-size:13px; color:var(--nw-fg); opacity:.85; white-space:nowrap; }
.crest .nw-band-text { flex:1; min-width:0; }
.crest p { margin:0; }
.crest .big { color:var(--nw-fg); font-size:min(var(--nw-fs-temp), 15cqi); font-weight:750; line-height:1; letter-spacing:-.04em; font-variant-numeric:tabular-nums; }
.crest .big small { font-size:.42em; font-weight:700; letter-spacing:0; margin-left:2px; vertical-align:.95em; }
.crest .etat { margin-top:14px; font-size:18px; font-weight:700; line-height:1.3; color:var(--nw-fg); text-wrap:pretty; }
.crest .chips { margin-top:12px; }
.crest .chips span { background:color-mix(in srgb, var(--nw-fg) 12%, transparent); color:var(--nw-fg); }
.maison .cadran > span b { font-size:36px; }
.chips { display:flex; flex-wrap:wrap; gap:6px 8px; }
.chips span { padding:5px 11px; border-radius:99px; background:color-mix(in oklab, var(--nw-bg) 82%, transparent); font-size:var(--nw-fs-small); font-weight:600; color:var(--nw-fg2); }
.rooms { display:flex; flex-direction:column; }
.room { display:grid; grid-template-columns:1fr auto auto; gap:10px; align-items:center; padding:8px 2px; border-top:1px solid color-mix(in srgb, var(--nw-fg) 6%, transparent);
  background:none; border-left:0; border-right:0; border-bottom:0; text-align:left; cursor:pointer; width:100%; box-sizing:border-box; }
.room:first-child { border-top:0; }
.room .n { font-weight:600; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.room .t { font-variant-numeric:tabular-nums; font-weight:650; text-align:right; white-space:nowrap; }
.room .t small { font-weight:500; color:var(--nw-fg2); }
.room .t .slope { display:block; font-size:11.5px; font-weight:600; color:var(--nw-fg2); margin-top:1px; }
.room .t .slope.up { color:color-mix(in oklab, var(--nw-heat) 80%, var(--nw-fg)); }
.room .t .slope.down { color:color-mix(in oklab, var(--nw-cold) 80%, var(--nw-fg)); }
.room .demand { width:56px; height:6px; border-radius:3px; background:color-mix(in srgb, var(--nw-fg) 8%, transparent); overflow:hidden; }
.temp { font-size:min(var(--nw-fs-temp), 15cqi); font-weight:300; letter-spacing:-.05em; line-height:1; position:relative; padding-right:24px; width:fit-content; }
.temp sup { position:absolute; right:0; top:.3em; font-size:var(--nw-fs-text); font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.sw { width:12px; height:8px; border-radius:2px; display:inline-block; }
/* A room's card opens its thermostat on a tap (\xAB Clic sur la carte \xBB); its modes are the thermostat's presets. */
ha-card.tap { cursor:pointer; }
.short[role="button"] { border-radius:8px; }
.short[role="button"]:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.room .demand i { display:block; height:100%; border-radius:3px; background:color-mix(in oklab, var(--nw-heat) 80%, var(--nw-fg) 10%); }
.modes { display:grid; grid-template-columns:repeat(var(--n, 4), minmax(0, 1fr)); gap:8px; margin-top:4px; cursor:default; }
.mode { --c:var(--nw-heat); min-width:0; padding:10px 6px; border-radius:12px; border:1px solid var(--nw-line); background:var(--nw-surface);
  font-size:var(--nw-fs-text); font-weight:600; cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  transition:background .2s, border-color .2s; }
.mode.cold { --c:var(--nw-cold); } .mode.off { --c:var(--hc-off); } .mode.act { --c:var(--nw-act); }
.mode:hover:not(:disabled) { border-color:color-mix(in srgb, var(--nw-fg) 30%, transparent); }
.mode.on { background:color-mix(in oklab, var(--c) var(--nw-chip-tint), var(--nw-bg)); border-color:color-mix(in oklab, var(--c) 75%, var(--nw-fg) 10%);
  color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
.mode:disabled { cursor:not-allowed; opacity:.55; }
.note.bad { color:color-mix(in oklab, var(--nw-alert) 70%, var(--nw-fg)); }
.note.safety b { margin-right:4px; }
.btn.safety svg { stroke:var(--nw-alert); }
@media (prefers-reduced-motion:reduce) { .mode { transition:none; } }
.short { display:grid; grid-template-columns:auto 1fr auto; gap:14px; align-items:center; }
.short .temp { font-size:40px; padding-right:20px; }
.short b { display:block; font-size:var(--nw-fs-text); font-weight:650; }
.lanes { display:flex; flex-direction:column; gap:8px; }
.lane, .hours { display:grid; grid-template-columns:110px 1fr; gap:10px; align-items:center; }
.lane .n { font-size:var(--nw-fs-small); font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.lane .n small { display:block; font-weight:500; font-size:var(--nw-fs-label); color:var(--nw-fg2); }
.lane .n small.bad { color:color-mix(in oklab, var(--nw-alert) 70%, var(--nw-fg)); }
.hours > div { position:relative; height:14px; font-size:var(--nw-fs-label); color:var(--nw-fg2); }
.hours > div span { position:absolute; transform:translateX(-50%); white-space:nowrap; }
.hours > div span:first-child { transform:none; } .hours > div span:last-child { transform:translateX(-100%); }
.track { position:relative; height:12px; border-radius:6px; background:color-mix(in srgb, var(--nw-fg) 8%, transparent); overflow:hidden; }
.track i { position:absolute; top:0; bottom:0; }
.track .now { position:absolute; top:-2px; bottom:-2px; width:2px; background:var(--nw-fg); border-radius:1px; }
.t-poele { background:color-mix(in oklab, var(--hc-stove) 90%, transparent); } .t-confort { background:color-mix(in oklab, var(--nw-heat) 85%, transparent); }
.t-eco { background:color-mix(in oklab, var(--nw-cold) 70%, transparent); } .t-boost { background:color-mix(in oklab, var(--nw-act) 95%, transparent); } .t-hors_gel, .t-arret { background:color-mix(in srgb, var(--nw-fg) 12%, transparent); }
.note { font-size:var(--nw-fs-small); color:var(--nw-fg2); text-align:center; margin:0; }
.empty { color:var(--nw-fg2); }
@container (max-width:420px) { .lane, .hours { grid-template-columns:78px 1fr; } ha-card { padding:14px; } }

/* ---------- The clock cards (0.8): the room's and the stove's, after the mock-up validated by Frank on 24 Nov. 2026 ---------- */
:host {
  --hc-demand: var(--nw-level2);
  --hc-raised: color-mix(in srgb, var(--nw-fg) 5%, var(--nw-bg));
  --hc-raised2: color-mix(in srgb, var(--nw-fg) 9%, var(--nw-bg));
  --hc-sunk: color-mix(in srgb, #000 9%, var(--nw-bg));
  --hc-sunk2: color-mix(in srgb, #000 15%, var(--nw-bg));
  --hc-well: color-mix(in srgb, #000 26%, var(--nw-bg));
  /* The ring: the planning's levels, a little darker than their colour so that the trace stays in front. */
  --hc-r-confort: color-mix(in oklab, var(--nw-heat) 72%, var(--nw-bg));
  --hc-r-eco: color-mix(in oklab, var(--nw-cold) 66%, var(--nw-bg));
  --hc-r-poele: color-mix(in oklab, var(--hc-stove) 78%, var(--nw-bg));
  --hc-r-boost: color-mix(in oklab, var(--nw-act) 85%, var(--nw-bg));
  --hc-r-off: color-mix(in srgb, var(--nw-fg) 18%, var(--nw-bg));
  /* The trace and the set points, deeper on a light background so that they read as well as on a dark one. */
  --hc-trace: var(--nw-heat);
  --hc-set: color-mix(in oklab, var(--nw-heat) 80%, var(--nw-fg));
  /* The wheel (0.8.0b3): its disc, the hours' strokes from a little to a lot (a flame, a demand), yesterday's in grey,
     the light on the hour shown. */
  --hc-disc: color-mix(in srgb, #000 22%, var(--nw-bg));
  --hc-flame-lo: oklch(.84 .09 96); --hc-flame-hi: oklch(.74 .15 48);
  --hc-dem-lo: oklch(.78 .05 55); --hc-dem-hi: oklch(.74 .14 40);
  --hc-yday: color-mix(in srgb, var(--nw-fg) 16%, transparent);
  --hc-glow: color-mix(in srgb, var(--nw-fg) 5%, transparent);
  --hc-ease: cubic-bezier(.2, .8, .2, 1);
}
:host([theme="light"]) {
  --hc-sunk: color-mix(in srgb, #000 2.5%, var(--nw-bg));
  --hc-sunk2: color-mix(in srgb, #000 4.5%, var(--nw-bg));
  --hc-well: color-mix(in srgb, #000 8%, var(--nw-bg));
  --hc-trace: color-mix(in oklch, var(--nw-heat) 45%, oklch(.6 .15 42));
  --hc-set: color-mix(in oklch, var(--nw-heat) 30%, oklch(.55 .14 42));
  --hc-disc: color-mix(in srgb, #000 3%, var(--nw-bg));
  --hc-flame-lo: oklch(.91 .09 96); --hc-flame-hi: oklch(.7 .16 45);
  --hc-dem-lo: oklch(.9 .045 55); --hc-dem-hi: oklch(.68 .15 38);
}
ha-card.clock { padding:0; gap:0; overflow:hidden; position:relative; isolation:isolate; }
/* 1.0.0b9, as on Confort's cards: a still light at the top, in the colour of what the room or the stove does now
   (heating, \xE9co, confort, the stove burning), wide and soft from the top right. */
.glow { position:absolute; z-index:-1; pointer-events:none; left:0; right:0; top:0; height:340px;
  background:radial-gradient(75% 60% at 95% 4%, color-mix(in oklab, var(--c) 30%, transparent), transparent 72%),
    radial-gradient(60% 45% at 20% 0%, color-mix(in oklab, var(--c) 11%, transparent), transparent 72%),
    linear-gradient(180deg, color-mix(in oklab, var(--c) 7%, transparent), transparent 80%);
  -webkit-mask-image:linear-gradient(to bottom, #000 45%, transparent 100%); mask-image:linear-gradient(to bottom, #000 45%, transparent 100%); }
.top { padding:22px; display:flex; flex-direction:column; gap:16px; }
/* The head (1.0.0b8): the name and its line on the left, the pills on the right, stacked; the settings at the foot. */
.chead { display:grid; grid-template-columns:minmax(0, 1fr) auto; align-items:start; gap:10px; min-width:0; }
.ttl { min-width:0; }
.ttl .nw-title { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ttl .sub { font-size:var(--nw-fs-small); color:var(--nw-fg2); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
/* 1.0: the stove's sentence under its name, coloured by its tone (engine/stove_says.py). */
.ttl .sub .say { display:block; white-space:normal; font-weight:600; color:var(--nw-fg); }
.ttl .sub .say.alert, .ttl .sub .say.act { color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
.ttl .sub .say.alert { --c:var(--nw-alert); } .ttl .sub .say.act { --c:var(--nw-act); }
.ttl .sub .say.off { font-weight:500; color:var(--nw-fg2); }
.pills { display:flex; flex-direction:column; align-items:flex-end; gap:6px; min-width:0; }
.foot { display:flex; padding:12px 22px 16px; border-top:1px solid var(--nw-line-soft); }
.setb { gap:6px; cursor:pointer; }
.setb:hover { border-color:color-mix(in srgb, var(--nw-fg) 34%, transparent); }
.setb svg { width:14px; height:14px; flex:none; fill:none; stroke:currentColor; stroke-width:1.9; stroke-linecap:round; }
.pill { --c:var(--hc-off); display:inline-flex; align-items:center; gap:6px; height:28px; padding:0 12px; border-radius:var(--nw-radius-pill); box-sizing:border-box;
  font-size:var(--nw-fs-small); font-weight:650; white-space:nowrap; color:var(--nw-fg); background:color-mix(in oklab, var(--c) var(--nw-chip-tint), var(--nw-bg)); }
.pill.heat { --c:var(--nw-heat); } .pill.cold { --c:var(--nw-cold); } .pill.stove { --c:var(--hc-stove); } .pill.calm { --c:var(--nw-calm); }
.pill.act { --c:var(--nw-act); } .pill.alert { --c:var(--nw-alert); } .pill.off { background:var(--hc-raised2); }
.pill .dot { width:8px; height:8px; border-radius:50%; flex:none; background:color-mix(in oklab, var(--c) 85%, var(--nw-fg)); }
.pill.off .dot { background:var(--nw-fg2); }
.pill .beat { display:inline-flex; animation:hc-beat 1.6s ease-in-out infinite; }
.pill .wv { width:15px; height:15px; flex:none; fill:none; stroke:color-mix(in oklab, var(--c) 80%, var(--nw-fg)); stroke-width:1.7; stroke-linecap:round; }
.pill.heat .wv { stroke:var(--hc-demand); } .pill.off .wv { stroke:var(--nw-fg2); }
.gauge { display:block; width:36px; height:6px; border-radius:3px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.gauge i { display:block; height:100%; border-radius:3px; background:var(--hc-demand); }
@container (max-width:440px) {
  .top { padding:16px; } .dbox, .foot { padding-left:16px; padding-right:16px; }
}

/* The clock (0.8.0b3, \xAB la roue au survol \xBB): drawn in a 440 \xD7 386 box; the middle's words are sized on the wheel's
   width, so that they keep their room inside the disc on a phone. Over an hour, it grows, the others fade, and its
   figures take the middle's place. */
.wheel { position:relative; container-type:inline-size; }
/* 1.0, the compact version of the stove's and a room's cards: the clock small, beside its sentence; its hours and its
   scale left out (too small to read), its centre kept readable. */
.top.compact { gap:14px; }
/* 1.0.0b8 (Frank: \xAB trop petite, on voit rien \xBB): the wheel bigger and lighter: cut to itself, only the steps reached,
   no dotted degrees, a thicker trace. */
.pair { display:grid; grid-template-columns:minmax(170px, 56%) 1fr; gap:16px; align-items:center; }
.compact .steps .blk:not(.on) { display:none; }
.compact .wheel .grid { display:none; }
.compact .wheel .trace { stroke-width:4; }
.compact .cell path { stroke-width:13; }
.pair .side { display:flex; flex-direction:column; align-items:flex-start; gap:10px; min-width:0; }
.compact .wheel .hl, .compact .wheel .gt { display:none; }
.compact .mid { width:42cqi; }
.compact .mid .ct { font-size:max(18px, 9cqi); }
.compact .mid .art { width:max(26px, 16cqi); }
.compact .mid .cs { display:none; }
/* 1.0.0b9 (Frank: \xAB plus large que haute \xBB) : the compact card folds as Confort's does. Folded: the head, the clock
   with its sentence, its modes or buttons (the fire pot's too) and a short legend on the right, a handle. Unfolded:
   the drawers with the day's figures, and the settings' button. */
ha-card.small.folded { cursor:pointer; }
.small .top.compact { padding:18px 20px 4px; gap:12px; }
.small .pair { grid-template-columns:minmax(140px, 42%) minmax(0, 1fr); gap:20px; padding-left:2px; }
.small .pair .side { gap:12px; align-self:center; }
.small .side .say { margin:0; font-size:var(--nw-fs-body, 14px); line-height:1.35; color:var(--nw-fg); }
.small .side .say.off { color:var(--nw-fg2); }
.small .side .say.alert { color:color-mix(in oklab, var(--nw-alert) var(--nw-ink, 60%), var(--nw-fg)); }
.small .side .modes { width:100%; margin:0; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; }
@container (min-width:620px) { .small .side .modes { grid-template-columns:repeat(var(--n, 4), minmax(0, 1fr)); } }
.small .side .mode { padding:7px 4px; font-size:var(--nw-fs-small); border-radius:10px; }
.small .side .note { margin:0; text-align:left; }
.small .side .btns { width:100%; gap:6px; }
.small .side .btn { flex:1 1 120px; height:38px; font-size:var(--nw-fs-small); }
.small .side .btn.pot { flex-basis:100%; height:auto; min-height:42px; padding:6px 14px; }
.small .side .btn.pot { white-space:normal; text-align:left; }
.small .side .btn.pot .pot-say b { font-size:var(--nw-fs-small); white-space:normal; }
.legend.mini { display:grid; grid-template-columns:repeat(2, max-content); justify-content:start; gap:5px 16px; font-size:11.5px; }
.legend.mini .wide { grid-column:1 / -1; }
.handle { display:block; width:100%; height:22px; padding:0; margin:0; border:0; background:none; cursor:pointer; }
.handle i { display:block; width:34px; height:3px; border-radius:2px; margin:0 auto; background:color-mix(in oklab, var(--nw-fg) 22%, transparent); }
.handle:hover i { background:color-mix(in oklab, var(--nw-fg) 40%, transparent); }
.handle:focus-visible { outline:none; } .handle:focus-visible i { background:var(--nw-fg); }
.unfold { cursor:default; }
.dbox.inline { padding-top:16px; }
.unfold > .dbox:first-child { border-top:1px solid var(--nw-line-soft); }
@container (max-width:380px) { .small .pair { grid-template-columns:1fr; } .small .pair .wheel { max-width:220px; margin:0 auto; width:100%; } }
@container (max-width:300px) { .pair { grid-template-columns:1fr; } }
.wheel > svg { width:100%; height:auto; display:block; overflow:visible; font-family:inherit; touch-action:manipulation; }
.wheel .disc { fill:var(--hc-disc); stroke:var(--nw-line); stroke-width:1; r:64px; transition:r .28s var(--hc-ease); outline:none; }
.wheel.picking .disc { r:69px; }
.wheel .disc[role="button"]:focus-visible { stroke:var(--nw-accent); stroke-width:2; }
.wheel .lit { fill:var(--hc-glow); opacity:0; transition:opacity .2s; }
.wheel.picking .lit { opacity:1; }
/* The ring: each hour its own cell, at the planning's colour. */
.cell path { fill:none; stroke-width:10; stroke:var(--hc-r-off); transition:stroke-width .28s var(--hc-ease), opacity .28s; }
.cell .t-none { stroke:color-mix(in srgb, var(--nw-fg) 7%, transparent); }
.cell .t-confort { stroke:var(--hc-r-confort); } .cell .t-eco { stroke:var(--hc-r-eco); } .cell .t-poele { stroke:var(--hc-r-poele); }
.cell .t-boost { stroke:var(--hc-r-boost); }
.cell.on path { stroke-width:18; } .cell.near path { stroke-width:13; }
.picking .cell.far path { opacity:.42; }
/* Each hour's steps, outside the ring (1.0.0b8): small blocks, the steps it reached lit, from pale to deep orange; the
   others stay faint, so that the 24 hours always make a whole circle. */
.steps { animation:hc-fade .6s var(--hc-ease) backwards; transition:opacity .28s; }
.steps .blk { fill:color-mix(in srgb, var(--nw-fg) 4.5%, transparent); transition:fill .28s; }
.steps.flame { --lo:var(--hc-flame-lo); --hi:var(--hc-flame-hi); } .steps.demand { --lo:var(--hc-dem-lo); --hi:var(--hc-dem-hi); }
.steps .blk.on { fill:color-mix(in oklch, var(--hi) var(--p), var(--lo)); }
.steps.ahead .blk { fill:color-mix(in srgb, var(--nw-fg) 3%, transparent); }
.steps.on .blk:not(.on) { fill:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.picking .steps.far { opacity:.3; }
@keyframes hc-fade { from { opacity:0; } }
/* The trace over its dotted whole degrees, its set point in steps, the values written in the gap after the hand. */
.wheel .grid { fill:none; stroke:color-mix(in srgb, var(--nw-fg) 22%, transparent); stroke-width:1; stroke-dasharray:1.5 3.5; stroke-linecap:round; }
.wheel .gs0 { stop-color:var(--hc-trace); stop-opacity:0; } .wheel .gs1 { stop-color:var(--hc-trace); stop-opacity:.34; }
.wheel .area { stroke:none; }
.wheel .trace { fill:none; stroke:var(--hc-trace); stroke-width:3; stroke-linejoin:round; stroke-linecap:round; stroke-dasharray:1;
  animation:hc-draw 1.4s var(--hc-ease) both; }
@keyframes hc-draw { from { stroke-dashoffset:1; } to { stroke-dashoffset:0; } }
.wheel .set { fill:none; stroke:var(--hc-set); stroke-width:2.4; stroke-dasharray:7 4; stroke-linecap:round; }
.wheel .gt { font-size:10.5px; font-weight:700; fill:var(--nw-fg2); text-anchor:middle; dominant-baseline:central;
  paint-order:stroke; stroke:var(--nw-bg); stroke-width:3px; stroke-linejoin:round; }
.wheel .gt.set { fill:var(--hc-set); }
.wheel .hl { font-size:12.5px; font-weight:700; fill:color-mix(in srgb, var(--nw-fg) 75%, transparent); text-anchor:middle; dominant-baseline:central; }
.wheel .hand { stroke:var(--nw-fg); stroke-width:2; stroke-linecap:round; }
.wheel .knob { fill:var(--nw-fg); stroke:var(--nw-bg); stroke-width:3; }
.wheel .ping { fill:var(--nw-fg); transform-box:fill-box; transform-origin:center; animation:hc-ping 2.4s ease-out infinite; }
@keyframes hc-ping { 0% { transform:scale(1); opacity:.45; } 70%, 100% { transform:scale(3.2); opacity:0; } }
.wheel .now { fill:var(--hc-trace); stroke:var(--nw-bg); stroke-width:2; }
.wheel .mark { fill:var(--nw-bg); stroke-width:2.5; stroke:var(--hc-trace); }
.wheel .mark.lit { stroke:var(--hc-stove); } .wheel .mark.stop { stroke:var(--nw-cold); }
.wheel .tdot { fill:var(--hc-trace); stroke:var(--nw-bg); stroke-width:3; opacity:0; transition:opacity .2s; }
.wheel .tdot.on { opacity:1; }
.wheel .hit { fill:transparent; cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
.wheel .hit:focus-visible { fill:color-mix(in srgb, var(--hc-trace) 12%, transparent); }
/* The middle: the picture and the temperature, or the hour shown. */
.wheel .mid { position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); width:28cqi; display:grid; pointer-events:none; text-align:center; }
.mid > div { grid-area:1 / 1; display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:0;
  transition:opacity .22s, transform .28s var(--hc-ease); }
.mid .pick { opacity:0; transform:scale(.92); }
.wheel.picking .mid .rest { opacity:0; transform:scale(1.06); }
.wheel.picking .mid .pick { opacity:1; transform:none; }
.mid .art { display:block; width:12.5cqi; height:auto; overflow:visible; }
.mid .ct { font-size:5.6cqi; font-weight:300; letter-spacing:-.02em; line-height:1; margin-top:.9cqi; font-variant-numeric:tabular-nums; }
.mid .cs { font-size:max(9px, 2.15cqi); font-weight:700; color:var(--nw-fg2); margin-top:.8cqi; white-space:nowrap; max-width:28cqi;
  overflow:hidden; text-overflow:ellipsis; }
.mid .ph { font-size:max(9px, 2.1cqi); font-weight:700; color:var(--nw-fg2); letter-spacing:.02em; white-space:nowrap; }
.mid .pv { font-size:6cqi; font-weight:300; letter-spacing:-.03em; line-height:1.05; margin:.5cqi 0 .7cqi; font-variant-numeric:tabular-nums; }
.mid .pv.word { font-size:3.9cqi; font-weight:600; letter-spacing:-.01em; margin:1cqi 0 1.1cqi; }
.mid .pl { font-size:max(9px, 2.25cqi); font-weight:650; white-space:nowrap; line-height:1.35; font-variant-numeric:tabular-nums; }
.mid .pl.dim { color:var(--nw-fg2); }
.mid .ph, .mid .pl { max-width:30cqi; overflow:hidden; text-overflow:ellipsis; }
.hint { margin:-4px 0 0; text-align:center; font-size:var(--nw-fs-small); font-weight:650; color:var(--nw-fg2); }
@media (prefers-reduced-motion:reduce) {
  .steps, .wheel .trace, .wheel .ping { animation:none; } .wheel .ping { display:none; }
  .cell path, .steps, .steps .blk, .mid > div, .wheel .disc, .wheel .lit, .wheel .tdot { transition:none; }
}
/* The pictures. A stove is dark in both themes. */
.art .metal { fill:color-mix(in srgb, var(--nw-fg) 82%, var(--nw-bg)); }
.art .foot, .art .valve { fill:color-mix(in srgb, var(--nw-fg) 62%, var(--nw-bg)); }
.art .slot { fill:color-mix(in srgb, var(--nw-fg) 40%, var(--nw-bg)); }
.art .pipe { fill:none; stroke:color-mix(in srgb, var(--nw-fg) 50%, var(--nw-bg)); stroke-width:2.5; }
.art .led { fill:color-mix(in srgb, var(--nw-fg) 35%, var(--nw-bg)); }
.art .led.on { fill:var(--nw-heat); } .art .led.on.cool { fill:var(--nw-cold); }
.art .wave { fill:none; stroke:var(--nw-heat); stroke-width:2; stroke-linecap:round; } .art .wave.cool { stroke:var(--nw-cold); }
.art .s-pipe { fill:#5a616e; } .art .s-body { fill:#4a505c; } .art .s-top { fill:#626a78; } .art .s-glass { fill:#1d2027; }
.art .s-bed { fill:#e9733f; opacity:.3; } .art .s-bed.on { opacity:.9; } .art .s-f2 { fill:#f4ca84; } .art .s-f3 { fill:#fff1d0; }
.art .s-led { fill:#6b7280; } .art .s-led.on { fill:var(--nw-calm); }
.rise { transform-box:fill-box; animation:hc-rise 2.4s ease-in-out infinite; }
.blow { transform-box:fill-box; animation:hc-blow 1.8s ease-in-out infinite; }
.rise.r1, .blow.r1 { animation-delay:.8s; } .rise.r2, .blow.r2 { animation-delay:1.6s; }
.flick { transform-box:fill-box; transform-origin:50% 100%; animation:hc-flick 1.7s ease-in-out infinite alternate; }
.flick2 { transform-box:fill-box; transform-origin:50% 100%; animation:hc-flick 1.1s ease-in-out infinite alternate-reverse; }
@keyframes hc-rise { 0% { transform:translateY(3px); opacity:0; } 35% { opacity:1; } 100% { transform:translateY(-6px); opacity:0; } }
@keyframes hc-blow { 0% { transform:translateY(-3px); opacity:0; } 35% { opacity:1; } 100% { transform:translateY(6px); opacity:0; } }
@keyframes hc-flick { 0% { transform:scale(1, 1) skewX(0deg); } 35% { transform:scale(.96, 1.05) skewX(-3deg); } 70% { transform:scale(1.03, .96) skewX(2deg); }
  100% { transform:scale(.99, 1.03) skewX(-1deg); } }
@keyframes hc-beat { 0%, 100% { opacity:1; } 50% { opacity:.45; } }
@media (prefers-reduced-motion:reduce) { .rise, .blow, .flick, .flick2, .pill .beat { animation:none; } }
.legend { display:flex; justify-content:center; gap:8px 14px; flex-wrap:wrap; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.legend span { display:inline-flex; align-items:center; gap:6px; }
.legend .sw { width:14px; height:6px; border-radius:3px; background:var(--hc-r-off); }
.legend .sw.t-confort { background:var(--hc-r-confort); } .legend .sw.t-eco { background:var(--hc-r-eco); } .legend .sw.t-poele { background:var(--hc-r-poele); }
.legend .sw.t-boost { background:var(--hc-r-boost); }
.legend .sw.line { height:3px; border-radius:2px; background:var(--hc-trace); }
.legend .sw.set { height:0; border-radius:0; background:none; border-top:2px dashed color-mix(in oklab, var(--hc-set) 75%, transparent); }
.legend .sw.ramp { width:18px; background:linear-gradient(90deg, var(--hc-dem-lo), var(--hc-dem-hi)); }
.legend .sw.ramp.flame { background:linear-gradient(90deg, var(--hc-flame-lo), var(--hc-flame-hi)); }
/* A block of steps, as outside the ring: three small blocks from pale to deep. */
.legend .sw.blocks { display:inline-flex; gap:1.5px; width:auto; height:auto; background:none; border-radius:0; }
.legend .sw.blocks b { width:5px; height:9px; border-radius:1.5px; background:color-mix(in oklch, var(--hi) var(--p), var(--lo)); }
.legend .sw.blocks.flame { --lo:var(--hc-flame-lo); --hi:var(--hc-flame-hi); } .legend .sw.blocks.demand { --lo:var(--hc-dem-lo); --hi:var(--hc-dem-hi); }
.say, .why { margin:0; font-size:var(--nw-fs-text); line-height:1.45; }
.why { font-weight:600; }

/* The stove's buttons: the user's own presses. One that cannot be taken back asks again (.ask). */
.btns { display:flex; flex-wrap:wrap; gap:8px; }
.btn { flex:1 1 140px; min-width:0; height:50px; padding:0 12px; border-radius:var(--nw-radius-pill); border:1px solid var(--nw-line); background:var(--hc-raised2);
  font-size:var(--nw-fs-text); font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:8px; white-space:nowrap;
  overflow:hidden; text-overflow:ellipsis; transition:background .2s, border-color .2s; }
.btn svg { width:18px; height:18px; flex:none; fill:none; stroke:currentColor; stroke-width:1.9; stroke-linecap:round; stroke-linejoin:round; }
.btn:hover:not(:disabled) { border-color:color-mix(in srgb, var(--nw-fg) 34%, transparent); }
.btn:disabled { opacity:.55; cursor:not-allowed; }
.btn.ask, .btn.due { --c:var(--nw-act); background:color-mix(in oklab, var(--c) var(--nw-chip-tint), var(--nw-bg)); border-color:color-mix(in oklab, var(--c) 70%, transparent); }
/* The fire pot's button (1.0.0b6): filled as the pot is, its state over \xAB J\u2019ai nettoy\xE9 \xBB. */
.btn.pot { --c:var(--nw-calm); flex-basis:100%; justify-content:flex-start; padding:0 18px;
  background:linear-gradient(90deg, color-mix(in oklab, var(--c) 30%, var(--hc-raised2)) var(--fill), var(--hc-raised2) var(--fill)); }
.btn.pot.soon { --c:var(--nw-act); } .btn.pot.due { --c:var(--nw-alert); border-color:color-mix(in oklab, var(--c) 70%, transparent); }
.btn.pot.ask { background:color-mix(in oklab, var(--nw-act) var(--nw-chip-tint), var(--nw-bg)); }
.pot-say { display:flex; flex-direction:column; align-items:flex-start; min-width:0; line-height:1.2; }
.pot-say b, .pot-say small { overflow:hidden; text-overflow:ellipsis; max-width:100%; }
.pot-say small { font-size:var(--nw-fs-small, 12px); font-weight:600; color:var(--nw-fg2); }

/* The drawers, under the card's top; each one closed or open on a tap. */
/* The drawers (1.0.0b8): the charter's folding section, as Confort's \xAB D\xE9tails \xBB : its label in small capitals, its
   summary under it, the round chevron on the right; no more darker box. */
.dbox { padding:0 22px 16px; border-top:1px solid var(--nw-line-soft); }
.dbox:not(:has(.dbody)) { padding-bottom:0; }
.drawer { min-height:60px; color:inherit; }
.drawer .dt { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
.drawer .nw-sum { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.dbody, .panel { display:flex; flex-direction:column; gap:12px; }
.dbody { padding-top:4px; }
.tabs { display:flex; gap:4px; padding:4px; border-radius:14px; background:var(--hc-well); }
.tab { flex:1 1 0; min-width:0; height:40px; border-radius:11px; border:0; background:none; color:var(--nw-fg2); font-size:var(--nw-fs-small); font-weight:700; cursor:pointer;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tab[aria-selected="true"], .tab[aria-pressed="true"] { background:var(--hc-raised2); color:var(--nw-fg); }
:host([theme="light"]) .tab[aria-selected="true"], :host([theme="light"]) .tab[aria-pressed="true"] { background:var(--nw-bg); box-shadow:0 1px 2px rgb(0 0 0 / .12); }
.tiles { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; }
.tile { display:flex; flex-direction:column; gap:2px; padding:12px 14px; border-radius:16px; background:var(--hc-raised); min-width:0; }
.tile .v { font-size:var(--nw-fs-title); font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tile .u { font-size:var(--nw-fs-small); font-weight:600; color:var(--nw-fg2); margin-left:3px; }
.tile .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.bars { display:flex; flex-direction:column; gap:6px; padding:12px 12px 8px; border-radius:16px; background:var(--hc-raised); }
.bars > .cols, .bars > .vals, .bars > .days { display:grid; grid-template-columns:repeat(var(--n), minmax(0, 1fr)); gap:clamp(3px, 1.2cqi, 8px); text-align:center; font-size:var(--nw-fs-label);
  color:var(--nw-fg2); }
.bars .cols { position:relative; height:72px; align-items:end; }
.bars .cols span { display:block; border-radius:6px 6px 2px 2px; background:color-mix(in oklab, var(--hc-demand) 38%, var(--nw-bg)); }
.bars .cols span.today { background:var(--hc-demand); }
.pellets .bars .cols span { background:color-mix(in oklab, var(--hc-stove) 40%, var(--nw-bg)); } .pellets .bars .cols span.today { background:var(--hc-stove); }
.bars .vals span { white-space:nowrap; overflow:hidden; } .bars .vals span.today { color:var(--nw-fg); font-weight:700; }
.bhead { display:flex; justify-content:space-between; align-items:baseline; gap:8px; font-size:var(--nw-fs-small); color:var(--nw-fg2); margin-bottom:4px; }
.bhead b { color:var(--nw-fg); font-weight:650; }
/* 1.0.0b8: the mean of the days before today, dotted across the bars; the bars' legend under their days. */
.bars .avg { position:absolute; left:0; right:0; height:0; border-top:1.5px dashed color-mix(in srgb, var(--nw-fg) 45%, transparent); pointer-events:none; }
.bars .cols span.stack { display:flex; flex-direction:column-reverse; overflow:hidden; background:none; gap:1px; }
.bars .cols span.stack i { display:block; min-height:0; }
.bars .stack .hc, .blegend .sw.hc { background:color-mix(in oklab, var(--nw-cold) 70%, var(--nw-bg)); }
.bars .stack .hp, .blegend .sw.hp { background:color-mix(in oklab, var(--hc-demand) 70%, var(--nw-bg)); }
.bars .stack .base, .blegend .sw.base { background:color-mix(in oklab, var(--nw-calm) 70%, var(--nw-bg)); }
.bars .stack.today { outline:2px solid color-mix(in srgb, var(--nw-fg) 55%, transparent); outline-offset:1px; }
.blegend { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 14px; margin-top:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.blegend span { display:inline-flex; align-items:center; gap:6px; }
.blegend .sw { width:12px; height:8px; border-radius:2px; }
.blegend .sw.past { background:color-mix(in oklab, var(--hc-demand) 38%, var(--nw-bg)); } .blegend .sw.today { background:var(--hc-demand); }
.pellets .blegend .sw.past { background:color-mix(in oklab, var(--hc-stove) 40%, var(--nw-bg)); } .pellets .blegend .sw.today { background:var(--hc-stove); }
.blegend .sw.mean { height:0; border-radius:0; border-top:1.5px dashed color-mix(in srgb, var(--nw-fg) 45%, transparent); }
.rows { display:flex; flex-direction:column; }
.rows.boxed { padding:4px 14px; border-radius:16px; background:var(--hc-raised); }
.row { display:flex; gap:12px; align-items:flex-start; padding:10px 0; border-top:1px solid var(--nw-line-soft); font-size:var(--nw-fs-text); line-height:1.4; }
.row:first-child { border-top:0; }
.row > b { width:110px; flex:none; }
.row > span { color:color-mix(in srgb, var(--nw-fg) 84%, var(--nw-bg)); }
.row svg { width:20px; height:20px; flex:none; fill:none; stroke:var(--hc-stove); stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
.row.cold svg { stroke:var(--nw-cold); }
.chips { display:flex; flex-wrap:wrap; gap:8px; }
.chip { --c:var(--hc-off); flex:1 1 120px; min-width:0; height:44px; padding:0 10px; border-radius:14px; border:1px solid var(--nw-line); background:var(--hc-raised);
  font-size:var(--nw-fs-small); font-weight:650; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:8px; white-space:nowrap;
  overflow:hidden; text-overflow:ellipsis; }
.chip .dot { width:8px; height:8px; border-radius:50%; flex:none; background:color-mix(in srgb, var(--nw-fg) 35%, var(--nw-bg)); }
.chip.stove { --c:var(--hc-stove); } .chip.cold { --c:var(--nw-cold); } .chip.calm { --c:var(--nw-calm); }
.chip.on { background:color-mix(in oklab, var(--c) 20%, var(--nw-bg)); border-color:color-mix(in oklab, var(--c) 60%, transparent); }
.chip.on .dot { background:var(--c); }
.chip:hover:not(:disabled) { border-color:color-mix(in srgb, var(--nw-fg) 30%, transparent); }
.chip:disabled { opacity:.55; cursor:not-allowed; }
.stock { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; }
.stock .big { font-size:min(var(--nw-fs-value), 9cqi); font-weight:800; letter-spacing:-.03em; line-height:1.05; margin-top:4px; }
.stock .small { font-size:var(--nw-fs-small); color:var(--nw-fg2); margin-top:6px; }
.sacks { flex:none; width:min(140px, 34cqi); height:auto; }
.sacks .sack { stroke:var(--nw-bg); stroke-width:1.2; }
.sacks .sack:not(.part) { fill:var(--hc-stove); }
.sacks stop.full { stop-color:var(--hc-stove); } .sacks stop.empty { stop-color:color-mix(in srgb, var(--nw-fg) 16%, var(--nw-bg)); }
.versus { display:grid; grid-template-columns:auto minmax(0, 1fr) auto; gap:10px; align-items:center; font-size:var(--nw-fs-small); }
.versus > span:not(.vb) { color:var(--nw-fg2); }
.versus b { text-align:right; white-space:nowrap; }
.vb { display:block; height:14px; } .vb i { display:block; height:100%; border-radius:7px; }
.vb .pellet { background:var(--hc-stove); } .vb .elec { background:var(--nw-cold); }
.saved { display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; }
.saved b { font-size:var(--nw-fs-case); font-weight:800; letter-spacing:-.02em; }
.saved .good { color:color-mix(in oklab, var(--nw-calm) var(--nw-ink), var(--nw-fg)); } .saved .bad { color:color-mix(in oklab, var(--nw-alert) var(--nw-ink), var(--nw-fg)); }
.saved span { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.pot { display:flex; align-items:center; gap:12px; padding:14px; border-radius:18px; background:var(--hc-raised); }
.pring { position:relative; flex:none; width:60px; height:60px; }
.pring svg { display:block; width:60px; height:60px; }
.pring .bg { fill:none; stroke:color-mix(in srgb, var(--nw-fg) 14%, var(--nw-bg)); stroke-width:8; }
.pring .fg { fill:none; stroke:var(--hc-stove); stroke-width:8; stroke-linecap:round; transform:rotate(-90deg); transform-origin:32px 32px; }
.pring .fg.act { stroke:var(--nw-act); } .pring .fg.alert { stroke:var(--nw-alert); }
.pring span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:var(--nw-fs-small); font-weight:800; }
.pt { display:flex; flex-direction:column; gap:4px; min-width:0; }
.pt b { font-size:var(--nw-fs-text); } .pt span { font-size:var(--nw-fs-small); line-height:1.4; color:var(--nw-fg2); }
.note.left { text-align:left; }
.link { border:0; background:none; padding:0; width:fit-content; color:var(--nw-accent); font-size:var(--nw-fs-small); font-weight:650; cursor:pointer; }

/* The stove's settings in its drawer (1.0.0b3): the flame, the fan, the \xC9CO Stop. */
.ctl { display:flex; flex-direction:column; gap:0; margin:10px 0; padding:4px 14px; border-radius:16px; background:var(--hc-raised); }
.ctl-row { display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; padding:10px 0; border-top:1px solid var(--nw-line-soft); }
.ctl-row:first-child { border-top:0; }
.ctl-row { flex-wrap:nowrap; justify-content:space-between; }
.ctl-row:has(.ctl-say) { flex-wrap:wrap; }
.ctl-row > b { flex:none; font-size:var(--nw-fs-text); }
.segs, .steps { display:inline-flex; border:1px solid var(--nw-line); border-radius:12px; overflow:hidden; }
.seg, .step { height:36px; padding:0 12px; border:0; border-left:1px solid var(--nw-line); background:transparent; color:var(--nw-fg); font:inherit; font-size:var(--nw-fs-small); font-weight:650; cursor:pointer; }
.step { min-width:32px; padding:0 6px; }
/* 1.0.0b8: Auto (or the stove, Hestia) and the powers in one row; in Auto, the power Hestia set is outlined. */
.segs.one { flex:none; }
.segs.one .seg { height:34px; padding:0 10px; } .segs.one .step { padding:0 6px; }
.seg.cur { box-shadow:inset 0 0 0 1.5px color-mix(in srgb, var(--nw-fg) 55%, transparent); }
.seg:first-child, .step:first-child { border-left:0; }
.seg.on, .step.on { background:var(--nw-fg); color:var(--nw-bg); }
.seg:disabled, .step:disabled { opacity:.5; cursor:not-allowed; }
.ctl-say { flex-basis:100%; margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.4; }
@container (max-width:380px) { .ctl-row { flex-wrap:wrap; } }
/* 1.0.1b2 (Frank, 26 Nov.): every compact card as high as the others. The name and the state's picture on one row, the
   sentence on one line under it (where the kind of heating was), two rows of buttons of the same height, three lines of
   legend; the clock's middle keeps only the temperature and the set point it goes to. */
.small .compact .chead { grid-template-columns:minmax(0, 1fr) auto; grid-template-rows:auto auto; row-gap:2px; align-items:center; }
.small .compact .chead .nw-title { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
.small .compact .say.line { grid-column:1 / -1; margin:0; height:1.4em; line-height:1.4em; font-size:var(--nw-fs-body, 14px); font-weight:600;
  color:var(--nw-fg); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.small .compact .say.line.off { font-weight:500; color:var(--nw-fg2); }
.small .compact .say.line.alert { color:color-mix(in oklab, var(--nw-alert) var(--nw-ink, 60%), var(--nw-fg)); }
.small .compact .say.line.act { color:color-mix(in oklab, var(--nw-act) var(--nw-ink, 60%), var(--nw-fg)); }
.pill.art-pill { gap:5px; padding:0 11px 0 9px; height:32px;
  /* An outline that sets the pill off the card (1.1.0b3, Frank), drawn like the mode buttons' one. */
  border:1px solid color-mix(in oklab, var(--c) 75%, var(--nw-fg) 10%); }
.pill.art-pill.off { border-color:color-mix(in srgb, var(--nw-fg) 24%, transparent); }
.pill.art-pill .art { width:30px; height:auto; overflow:visible; display:block; }
/* The picture alone (no figure beside it): centred in its pill (1.1.0b3, Frank). */
.pill.art-pill.solo { padding:0 10px; justify-content:center; }
.pill.art-pill b { font-weight:700; font-variant-numeric:tabular-nums; }
.small .side .face { width:100%; height:calc(2 * var(--hc-row) + 6px); display:flex; flex-direction:column; justify-content:center; gap:6px; }
.small .side { --hc-row:46px; }
.small .side .face .modes { height:100%; grid-auto-rows:1fr; }
.small .side .mode { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0; padding:3px 4px; line-height:1.2; }
.small .side .mode .mt { font-size:11.5px; font-weight:600; color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.small .side .mode.on .mt { color:inherit; }
.mode .mt { margin-left:6px; font-weight:500; opacity:.75; font-variant-numeric:tabular-nums; }
.small .side .mode .mt { margin-left:0; opacity:1; }
.small .side .face .btns { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); grid-auto-rows:var(--hc-row); }
.small .side .face .btn { height:auto; }
.small .side .face .btn.pot { grid-column:1 / -1; min-height:0; padding:4px 14px; }
.small .side .face .btn.pot .pot-say small { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:block; }
.small .side .face .btns > .btn:only-child, .small .side .face .btns > .btn:not(.pot) { grid-column:1 / -1; }
.legend.mini { display:flex; flex-direction:column; gap:5px; }
.legend.mini > div { display:flex; gap:16px; height:16px; align-items:center; white-space:nowrap; overflow:hidden; }
.compact .mid .to { display:flex; flex-direction:column; align-items:center; margin-top:1.5cqi; padding-top:1.5cqi; border-top:1px solid var(--nw-line);
  line-height:1.15; min-width:50%; }
.compact .mid .to span { font-size:max(9px, 4.6cqi); font-weight:600; color:var(--nw-fg2); }
.compact .mid .to b { font-size:max(11px, 6.6cqi); font-weight:700; color:color-mix(in oklab, var(--hc-set) 80%, var(--nw-fg)); font-variant-numeric:tabular-nums; }
.compact .mid .ct { font-size:max(18px, 10.5cqi); }
.compact .mid .to { margin-top:1cqi; padding-top:1cqi; }
/* 1.0.1b3 (Frank: \xAB bien \xE9tirable \xBB): a compact card stretched wide keeps its clock and its buttons at their size, and
   the room left goes to the side; the modes stay in two rows so that every card keeps the same height. */
.small .pair { grid-template-columns:minmax(140px, min(42%, 250px)) minmax(0, 1fr); }
@container (min-width:620px) { .small .side .modes { grid-template-columns:repeat(2, minmax(0, 1fr)); } }
.small .side .face, .small .side .legend.mini { max-width:420px; }
@container (max-width:380px) { .small .pair { grid-template-columns:1fr; } }
/* 1.0.1b3: a full card stretched wide keeps its clock at a readable size, centred, instead of filling the width. */
.top:not(.compact) > .wheel { width:100%; max-width:480px; margin:0 auto; }

/* 1.1.0b1, the house card made whole (Frank, 26 Nov.: \xAB pas assez carte compl\xE8te \xBB): three figures of now, who heats,
   the rooms with their heating of the day, today's money, the day at equal cold, and two folds. */
.house-now .tile { gap:3px; }
.house-now .tile .v { font-size:var(--nw-fs-case); font-weight:650; letter-spacing:-.015em; }
.who { display:flex; flex-direction:column; gap:8px; }
.who.quiet { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.whobar { display:flex; gap:2px; height:10px; border-radius:5px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 8%, transparent); }
.whobar i { display:block; min-width:4px; }
.whobar .st, .sw.st, .mcols .st { background:var(--hc-stove); }
.whobar .el, .sw.el, .mcols .el { background:color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)); }
.wholines { display:flex; flex-wrap:wrap; gap:4px 16px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.wholines span { display:inline-flex; align-items:center; gap:6px; min-width:0; }
.wholines b { color:var(--nw-fg); font-weight:650; }
.rooms .room:has(.day) { grid-template-columns:minmax(0, 1fr) auto 72px 88px; }
.room .day { font-size:var(--nw-fs-small); color:var(--nw-fg2); font-variant-numeric:tabular-nums; text-align:right; white-space:nowrap; }
.hsec { display:flex; flex-direction:column; gap:10px; padding-top:12px; border-top:1px solid var(--nw-line-soft); }
.hsech { display:flex; align-items:baseline; justify-content:space-between; gap:10px; }
.hsech .big { font-size:var(--nw-fs-case); font-weight:700; font-variant-numeric:tabular-nums; }
.cells { display:grid; grid-template-columns:repeat(auto-fit, minmax(92px, 1fr)); gap:8px; }
.cell, .stat { display:flex; flex-direction:column; gap:2px; padding:10px 12px; border-radius:14px; background:var(--hc-raised); min-width:0; }
.cell b { font-size:var(--nw-fs-title); font-weight:700; font-variant-numeric:tabular-nums; }
.cell .k, .stat .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cell.el { box-shadow:inset 3px 0 0 color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)); }
.cell.st { box-shadow:inset 3px 0 0 var(--hc-stove); }
.cell.ok b { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.cmp { display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:6px 12px; font-size:var(--nw-fs-text); }
.cmp b { font-variant-numeric:tabular-nums; text-align:right; white-space:nowrap; }
.cmp b.good { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.cmp b.bad { color:color-mix(in oklab, var(--nw-alert) 70%, var(--nw-fg)); }
.cmp b.later { color:var(--nw-fg2); font-weight:500; }
.hsec .note, .hfold .note { margin:0; text-align:left; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.dbox.hfold { padding:0 0 4px; }
.stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:8px; }
.stat b { font-size:var(--nw-fs-title); font-weight:700; }
.stat .k:first-child { font-size:var(--nw-fs-label); font-weight:650; letter-spacing:.08em; text-transform:uppercase; }
.month { display:flex; flex-direction:column; gap:8px; }
.mcols { position:relative; display:grid; grid-template-columns:repeat(var(--n), minmax(0, 1fr)); gap:clamp(1px, .6cqi, 4px); height:120px; align-items:end;
  padding:10px 10px 6px; border-radius:14px; background:var(--hc-raised); }
.mcols > span { display:flex; flex-direction:column-reverse; gap:1px; min-height:2px; border-radius:3px 3px 1px 1px; overflow:hidden; }
.mcols > span i { display:block; min-height:0; }
.mcols > span.today { outline:1.5px solid color-mix(in srgb, var(--nw-fg) 55%, transparent); outline-offset:1px; }
.mcols .cold { position:absolute; inset:10px 10px 6px; width:calc(100% - 20px); height:calc(100% - 16px); pointer-events:none; }
.mcols .cold polyline { stroke:color-mix(in srgb, var(--nw-fg) 55%, transparent); stroke-width:1.5; stroke-dasharray:3 4; }
.mlegend { display:flex; flex-wrap:wrap; gap:4px 14px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.mlegend span { display:inline-flex; align-items:center; gap:6px; }
.sw.cold { height:0; border-top:1.5px dashed color-mix(in srgb, var(--nw-fg) 55%, transparent); background:none; }
@container (max-width:420px) {
  .tiles.house-now { grid-template-columns:repeat(2, minmax(0, 1fr)); }
  .tiles.house-now .tile:last-child { grid-column:1 / -1; }
  .rooms .room:has(.day) { grid-template-columns:minmax(0, 1fr) auto 50px 76px; gap:6px; }
  .room:has(.day) .t { font-size:var(--nw-fs-small); }
}
.rhead { display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:10px; padding:0 2px 2px; font-size:var(--nw-fs-label); color:var(--nw-fg2); white-space:nowrap; }
.rhead span:not(:first-child) { text-align:right; }


/* The announcements (1.1.0b6): Hestia Weather's bubble, under the stove's buttons, framed in the tone of the most urgent. */
.annonces { padding:12px 14px; border-radius:14px; background:color-mix(in oklab, var(--c) 10%, transparent);
  border:1px solid color-mix(in oklab, var(--c) 32%, transparent); }
.annonces.act { --c:var(--nw-act); } .annonces.alert { --c:var(--nw-alert); }
.small .compact .say.line.ticker { overflow:visible; text-overflow:clip; }
/* Hestia's question (1.1.0b8), with its buttons: on the card too, not only on the phone. */
.annonces.ask { display:grid; gap:6px; }
.annonces.ask p { margin:0; font-size:var(--nw-fs-body, 14px); line-height:1.4; }
.annonces.ask small { color:var(--nw-fg2); }
.ask-btns { display:flex; gap:8px; flex-wrap:wrap; }
.ask-btns .btn { flex:1 1 100px; height:40px; }
.ask-btns .btn.yes { border-color:var(--nw-act); background:color-mix(in oklab, var(--nw-act) 18%, var(--hc-raised2)); }
.ask.line { display:flex; align-items:center; gap:8px; min-width:0; }
.ask.line .ask-btns { flex-wrap:nowrap; }
.ask.line .ask-btns .btn { flex:0 0 auto; height:30px; padding:0 12px; }

/* The gas and the electricity found against the cold (1.1.0b7), under the \xAB who heats \xBB bar. */
.wholines.daily { margin-top:6px; }
.wholines.daily small { font-size:var(--nw-fs-label); color:var(--nw-fg2); }
.sw.gz, .mcols .gz, .wcols .wfill .gz { background:var(--hc-gaz, color-mix(in oklab, var(--nw-cold) 60%, var(--nw-act))); }

/* 1.2.0b1 \xB7 Le bilan : letters A to G (the DPE's colours, never called DPE), the house's note and tiles, the rooms,
   the tips; the room's small note on its card and its Bilan tab. */
.lt { display:inline-grid; place-items:center; flex:none; width:26px; height:26px; border-radius:8px; font-weight:800; font-size:13px; color:#1f2430; }
.lt-A { background:#1a8f4c; color:#fff; } .lt-B { background:#4caf50; } .lt-C { background:#a6c63a; } .lt-D { background:#f2dc2f; }
.lt-E { background:#f0b429; } .lt-F { background:#e9792f; color:#fff; } .lt-G { background:#d9332c; color:#fff; }
.lt.big { width:52px; height:52px; border-radius:14px; font-size:28px; }
.report .nw-label small { font-weight:500; text-transform:none; letter-spacing:0; color:var(--nw-fg2); margin-left:4px; }
.overall { display:grid; grid-template-columns:auto minmax(0, 1fr); gap:14px; align-items:center; padding:12px 14px; border-radius:14px; background:var(--hc-raised); }
.overall > div { display:flex; flex-direction:column; gap:2px; min-width:0; }
.overall .n { font-size:var(--nw-fs-title); font-weight:800; font-variant-numeric:tabular-nums; }
.overall .n small { font-size:var(--nw-fs-small); font-weight:600; color:var(--nw-fg2); }
.overall .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.overall.small { padding:8px 12px; }
.overall.small .lt.big { width:36px; height:36px; font-size:19px; border-radius:10px; }
.gtiles { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; }
@container (max-width:380px) { .gtiles { grid-template-columns:minmax(0, 1fr); } }
.gtile { display:flex; flex-direction:column; gap:2px; padding:10px 12px; border-radius:14px; background:var(--hc-raised); min-width:0; }
.gtile .gh { display:flex; justify-content:space-between; align-items:flex-start; gap:8px; }
.gtile .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.gtile .gh .k { font-weight:700; text-transform:uppercase; letter-spacing:.06em; font-size:11.5px; }
.gtile b { font-size:var(--nw-fs-text); font-weight:700; font-variant-numeric:tabular-nums; }
.grooms { display:flex; flex-direction:column; gap:2px; }
.groom { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 2fr); gap:10px; align-items:center; padding:6px 2px; border:0; background:none;
  color:inherit; font:inherit; font-size:var(--nw-fs-text); text-align:left; cursor:pointer; border-radius:8px; }
.groom:hover { background:var(--hc-raised); }
.groom .n { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.groom .mini { height:6px; border-radius:3px; background:var(--hc-well); overflow:hidden; }
.groom .mini i { display:block; height:100%; border-radius:3px; }
.groom b { text-align:right; font-variant-numeric:tabular-nums; white-space:nowrap; }
.groom .say { font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.4; }
.groom .say b.hot { color:color-mix(in oklab, var(--nw-heat) 80%, var(--nw-fg)); font-weight:700; }
.groom .say b.cold { color:color-mix(in oklab, var(--nw-cold) 80%, var(--nw-fg)); font-weight:700; }
.grooms > .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); padding:4px 2px 0; }
.grooms > .nw-label { padding:4px 2px; }
.groom .why { grid-column:1 / -1; font-size:var(--nw-fs-small); font-weight:400; color:var(--nw-fg2); margin-top:-4px; }
.gtips { display:flex; flex-direction:column; gap:8px; }
.gtip { display:grid; grid-template-columns:auto minmax(0, 1fr); gap:10px; padding:10px 12px; border-radius:12px; background:var(--hc-raised); }
.gtip .gain { font-weight:800; white-space:nowrap; font-variant-numeric:tabular-nums; color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); min-width:74px; }
.gtip p { margin:0; font-size:var(--nw-fs-small); line-height:1.45; }
.gnote { display:inline-flex; align-items:center; gap:5px; height:32px; padding:0 11px; border:0; border-radius:var(--nw-radius-pill); font:inherit; font-weight:800;
  font-size:14px; cursor:pointer; box-sizing:border-box; }
.gnote small { font-size:12px; font-weight:600; opacity:.85; }
.gnote:focus-visible { outline:2px solid var(--nw-fg); outline-offset:2px; }
.callout { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); border:1px dashed var(--nw-line-soft); border-radius:12px; padding:8px 12px; }
.compact .pills { flex-direction:row; align-items:center; }

/* 1.2.0b13 \xB7 La carte maison refaite : what it costs, what to do, the house in three sentences. */
/* Combien \xE7a co\xFBte, as charts (1.2.0b20): today's ring, then seven days of bars. */
.cnow { display:flex; align-items:center; gap:18px; }
.donut { flex:none; width:clamp(96px, 26cqi, 120px); aspect-ratio:1; border-radius:50%; display:grid; place-content:center; text-align:center; line-height:1.1;
 background:radial-gradient(closest-side, var(--nw-bg) 71%, transparent 72%), conic-gradient(var(--hc-stove) calc(var(--p) * 1%), color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)) 0); }
.donut .disc { display:flex; flex-direction:column; align-items:center; gap:2px; }
.donut b { color:var(--nw-fg); font-size:min(21px, 5.6cqi); font-weight:800; font-variant-numeric:tabular-nums; }
.donut span { font-size:11px; color:var(--nw-fg2); }
.csplit { flex:1; min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:6px; }
.csplit p { margin:0; display:flex; align-items:center; gap:8px; width:100%; font-size:var(--nw-fs-text); }
.csplit p span { flex:1; } .csplit p b { font-variant-numeric:tabular-nums; }
.csplit .sw { width:12px; height:12px; border-radius:4px; }
.csplit .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
/* 1.2.0b27: what the boiler burns now, and its share by room (a gas counter read live). */
.gnow { margin-top:14px; } .gnow p.r { box-sizing:border-box; padding-left:20px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.pill { padding:4px 10px; border-radius:99px; font-size:var(--nw-fs-small); font-weight:700; background:color-mix(in oklab, var(--nw-fg) 8%, transparent); }
.pill.good { color:color-mix(in oklab, var(--nw-calm) var(--nw-ink), var(--nw-fg)); background:color-mix(in oklab, var(--nw-calm) 22%, transparent); }
.pill.bad { color:color-mix(in oklab, var(--nw-alert) var(--nw-ink), var(--nw-fg)); background:color-mix(in oklab, var(--nw-alert) 16%, transparent); }
.week { margin-top:4px; padding:12px 12px 8px; border-radius:16px; background:color-mix(in oklab, var(--nw-fg) 4%, transparent); display:flex; flex-direction:column; gap:10px; }
.week .wh { display:flex; flex-wrap:wrap; justify-content:space-between; gap:2px 10px; font-size:var(--nw-fs-small); }
.week .wh .k { color:var(--nw-fg2); }
.wcols { display:grid; grid-template-columns:repeat(var(--n), minmax(0, 1fr)); gap:clamp(4px, 1.4cqi, 10px); }
.wcols > div { display:flex; flex-direction:column; align-items:center; gap:5px; min-width:0; }
.wcols .wv { font-size:11px; font-weight:600; color:var(--nw-fg2); white-space:nowrap; font-variant-numeric:tabular-nums; }
.wcols .wbar { position:relative; width:100%; max-width:46px; height:100px; display:flex; align-items:flex-end; }
.wcols .wfill { width:100%; display:flex; flex-direction:column-reverse; gap:1px; border-radius:7px; overflow:hidden; min-height:2px; }
.wcols .wfill i { display:block; min-height:0; }
.wcols .wfill .st { background:var(--hc-stove); } .wcols .wfill .el { background:color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)); }
.wcols > div:not(.today) .wfill { opacity:.62; }
.wcols .wd { font-size:var(--nw-fs-small); font-weight:600; color:var(--nw-fg2); }
.wcols .today .wv, .wcols .today .wd { color:var(--nw-fg); font-weight:800; }
.wcols .ymark { position:absolute; left:-4px; right:-4px; border-top:2px dashed color-mix(in srgb, var(--nw-fg) 70%, transparent); z-index:1; }
.sw.ym { height:0; background:none; border-top:2px dashed color-mix(in srgb, var(--nw-fg) 70%, transparent); }
.cost .today { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; }
.cost .today b { font-size:var(--nw-fs-title); font-weight:800; font-variant-numeric:tabular-nums; order:2; }
.cost .today .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cost .today .k:first-child { flex-basis:100%; }
.cost .today .k:last-child:not(:first-child) { order:3; }
.cost .vs { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cost .vs b { color:var(--nw-fg); }
.cost .vs b.good { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.cost .vs b.bad { color:color-mix(in oklab, var(--nw-alert) 70%, var(--nw-fg)); }
.todo .fine { margin:0; font-size:var(--nw-fs-text); color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); font-weight:650; }
.report .overall { margin:4px 0; }
.report .tabs { margin-bottom:4px; }
.house-says { display:flex; flex-direction:column; gap:8px; }
.house-says p { margin:0; color:var(--nw-fg); font-size:var(--nw-fs-small); line-height:1.5; }
.house-says .lt { width:20px; height:20px; font-size:11px; border-radius:6px; vertical-align:-4px; }

/* 1.4.0b1: what Versatile Thermostat and Intelligent Heating Pilot add (a d\xE9rogation, a forced mode, a radiator that no
   longer answers, the preheating's start) under the clock; the start's dot on the ring; the \xAB Appris \xBB tab. */
.wheel .mark.ihp { stroke:var(--nw-bg); fill:var(--hc-trace); stroke-width:2; }
.vtl { display:flex; flex-direction:column; gap:4px; margin:2px 0 0; }
.vt { margin:0; display:flex; gap:8px; align-items:baseline; font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.4; }
.vt i { flex:none; width:8px; height:8px; border-radius:50%; background:var(--nw-fg2); transform:translateY(-1px); }
.vt.ihp i { background:var(--hc-trace); }
.vt.act i { background:var(--nw-act, var(--nw-heat)); }
.vt.alert { color:color-mix(in oklab, var(--nw-alert) 75%, var(--nw-fg)); } .vt.alert i { background:var(--nw-alert); }
.tiles.four { grid-template-columns:repeat(2, minmax(0, 1fr)); }
/* 1.4.0b2: the learnt tiles say their whole label, on two lines if need be (Frank: \xAB le texte est tronqu\xE9 \xBB). */
.tiles.four .tile .k { white-space:normal; overflow:visible; text-overflow:clip; overflow-wrap:anywhere; }
.timed { display:flex; justify-content:center; margin-top:6px; }
.timed .mode { min-width:50%; }
.links { display:flex; gap:14px; flex-wrap:wrap; margin-top:6px; }

/* 1.4.0b2: SmartPI at a glance, a small mark in the line under the name that opens the \xAB Appris \xBB tab. */
.sub .learn { display:inline-flex; align-items:center; gap:2px; padding:0; border:0; background:none; font:inherit; color:inherit; cursor:pointer; vertical-align:baseline; }
.sub .learn.ok { color:color-mix(in oklab, var(--nw-calm) 70%, var(--nw-fg)); font-weight:650; }
.sub .learn .ck { width:12px; height:12px; flex:none; fill:none; stroke:currentColor; stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }

/* ---------- Palette \xAB Cr\xE9puscule \xBB (1.4.0b5, charte of 27 Dec. 2026, maquettes validated by Frank) ---------- */
/* The top of the room's and the stove's cards: the charter's .crest without its own box; its colour (.lueur) spreads
   from the top right behind the name, the sentence and the top of the clock, and fades into the card. */
.top { position:relative; isolation:isolate; }
.lueur { position:absolute; z-index:-1; pointer-events:none; left:0; right:0; top:0; height:470px;
  background:radial-gradient(135% 100% at 100% 0 in oklab, var(--glow), var(--deep) 66%);
  -webkit-mask-image:linear-gradient(#000 45%, transparent 99%); mask-image:linear-gradient(#000 45%, transparent 99%); }
.crest.haut { padding:0; }
.crest.haut::before { display:none; }
.crest.haut .chead { align-items:center; margin-bottom:12px; }
.crest.haut .nw-title { color:var(--nw-fg); }
.crest.haut .nw-band-line { margin-top:6px !important; }
.crest .pill:not(.alert):not(.act) { background:color-mix(in srgb, var(--nw-fg) 14%, transparent); color:var(--nw-fg); }
.crest .nw-band-line .learn { color:inherit; }
/* The wheel on the dark disc (--nw-dial), in the light theme as in the dark: inside it, the dark theme's own colours. */
.wheel { isolation:isolate;
  --nw-fg:var(--nw-dial-fg); --nw-fg2:color-mix(in srgb, var(--nw-dial-fg) 72%, transparent); --nw-bg:var(--nw-dial);
  --nw-line:color-mix(in srgb, var(--nw-dial-fg) 12%, transparent); color:var(--nw-dial-fg);
  --hc-demand: var(--nw-level2);
  --hc-raised: color-mix(in srgb, var(--nw-fg) 5%, var(--nw-bg));
  --hc-raised2: color-mix(in srgb, var(--nw-fg) 9%, var(--nw-bg));
  --hc-sunk: color-mix(in srgb, #000 9%, var(--nw-bg));
  --hc-sunk2: color-mix(in srgb, #000 15%, var(--nw-bg));
  --hc-well: color-mix(in srgb, #000 26%, var(--nw-bg));
  /* The ring: the planning's levels, a little darker than their colour so that the trace stays in front. */
  --hc-r-confort: color-mix(in oklab, var(--nw-heat) 72%, var(--nw-bg));
  --hc-r-eco: color-mix(in oklab, var(--nw-cold) 66%, var(--nw-bg));
  --hc-r-poele: color-mix(in oklab, var(--hc-stove) 78%, var(--nw-bg));
  --hc-r-boost: color-mix(in oklab, var(--nw-act) 85%, var(--nw-bg));
  --hc-r-off: color-mix(in srgb, var(--nw-fg) 18%, var(--nw-bg));
  /* The trace and the set points, deeper on a light background so that they read as well as on a dark one. */
  --hc-trace: var(--nw-heat);
  --hc-set: color-mix(in oklab, var(--nw-heat) 80%, var(--nw-fg));
  /* The wheel (0.8.0b3): its disc, the hours' strokes from a little to a lot (a flame, a demand), yesterday's in grey,
     the light on the hour shown. */
  --hc-disc: color-mix(in srgb, #000 22%, var(--nw-bg));
  --hc-flame-lo: oklch(.84 .09 96); --hc-flame-hi: oklch(.74 .15 48);
  --hc-dem-lo: oklch(.78 .05 55); --hc-dem-hi: oklch(.74 .14 40);
  --hc-yday: color-mix(in srgb, var(--nw-fg) 16%, transparent);
  --hc-glow: color-mix(in srgb, var(--nw-fg) 5%, transparent);
  --hc-ease: cubic-bezier(.2, .8, .2, 1);
}
.wheel .plateau { fill:var(--nw-dial); }
/* Couleurs tamis\xE9es (charte of 27 Dec.): the charter tones down its own colours; Chauffage only its flame's and its
   demand's blocks, and the demand's colour, which comes from the vigilance's orange (never toned down by the charter). */
:host([couleurs="tamisees"]) { --hc-demand:oklch(.72 .085 52);
  --hc-flame-lo:oklch(.76 .055 92); --hc-flame-hi:oklch(.68 .1 50); --hc-dem-lo:oklch(.72 .035 55); --hc-dem-hi:oklch(.67 .09 42); }
:host([couleurs="tamisees"][theme="light"]) { --hc-demand:oklch(.79 .092 54);
  --hc-flame-lo:oklch(.84 .06 96); --hc-flame-hi:oklch(.66 .1 46); --hc-dem-lo:oklch(.86 .03 55); --hc-dem-hi:oklch(.64 .09 40); }
:host([couleurs="tamisees"]) .wheel { --hc-demand:oklch(.72 .085 52);
  --hc-flame-lo:oklch(.76 .055 92); --hc-flame-hi:oklch(.68 .1 50); --hc-dem-lo:oklch(.72 .035 55); --hc-dem-hi:oklch(.67 .09 42); }
`;var Zn={volet:["volet","D\xE9plier ou replier la carte"],thermostat:["thermostat","Ouvrir la fen\xEAtre du thermostat"],page:["page","Ouvrir sa page dans l\u2019onglet Chauffage"],boost:["boost","Passer en Boost, et revenir au mode d\u2019avant"],none:["none","Rien"]},lt=(i,r)=>(i==="maison"?["page","none"]:[...r?["volet"]:[],"thermostat","page","boost","none"]).map(e=>Zn[e]),ct=(i,r,e)=>e==="hold"?"page":r?"volet":i==="piece"?"thermostat":"none",nn=[["complete","Compl\xE8te : l\u2019horloge du jour en grand, sa l\xE9gende"],["compacte","Compacte : l\u2019horloge en petit, \xE0 c\xF4t\xE9 de sa phrase"],["ligne","Une ligne : le nom, la temp\xE9rature, le mode"]],Qn=[["normales","Normales"],["tamisees","Tamis\xE9es"]],ea={piece:"Pi\xE8ce",version:"Version",name:"Titre facultatif",couleurs:"Couleurs",tap_action:"Appui court",hold_action:"Appui long"},ta={name:"Vide : le titre de la carte.",couleurs:"Tamis\xE9es : les m\xEAmes couleurs, plus douces.",version:"La compacte tient environ deux fois moins de hauteur ; les chiffres de chaque heure restent au survol.",tap_action:"Sur la carte, ailleurs que sur un bouton ou une heure de l\u2019horloge.",hold_action:"Une demi-seconde sur la carte. Au clavier : Maj + Entr\xE9e."},na=[["maison","mdi:home-thermometer-outline","La maison","qui chauffe, chaque pi\xE8ce, le froid de la nuit"],["poele","mdi:fireplace","Le po\xEAle","son horloge du jour, sa flamme, ses boutons, les granul\xE9s et l\u2019argent"],["piece","mdi:thermometer","Une pi\xE8ce","son horloge du jour, sa chauffe, ses modes, ce qu\u2019elle co\xFBte"],["planning","mdi:calendar-clock","Le planning","la journ\xE9e de chaque pi\xE8ce et du po\xEAle"]],aa=i=>{i.preventDefault(),history.pushState(null,"",i.currentTarget.getAttribute("href")??"/hestia/chauffage"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},pt=class extends N{constructor(){super(...arguments);this.rooms=[];this.changed=e=>{e.stopPropagation();let t=e.detail.value;this.set({...t.piece?{piece:t.piece}:{},name:(t.name??"").trim(),couleurs:t.couleurs,court:t.version==="ligne",compacte:t.version==="compacte",...t.tap_action?{tap_action:t.tap_action}:{},...t.hold_action?{hold_action:t.hold_action}:{}})}}static{this.properties={hass:{attribute:!1},config:{state:!0},rooms:{state:!0}}}static{this.styles=ve`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:0 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:4px 0 16px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`}setConfig(e){this.config={...e}}connectedCallback(){super.connectedCallback(),this.loadRooms()}async loadRooms(){try{let e=await this.hass?.callWS?.({type:"hestia_heating/view"});this.rooms=(e?.pieces??[]).map(t=>({id:t.id,nom:t.nom}))}catch{}}set(e){let t={...this.config,...e};t.name||delete t.name,t.couleurs!=="tamisees"&&delete t.couleurs,t.card==="maison"&&delete t.card;let n=t.card??"maison";n!=="piece"&&(delete t.piece,delete t.court),n!=="piece"&&n!=="poele"&&delete t.compacte,n==="planning"&&(delete t.tap_action,delete t.hold_action),t.court||delete t.court,(!t.compacte||t.court)&&delete t.compacte;let a=!!t.compacte;for(let[s,c]of[["tap_action","tap"],["hold_action","hold"]]){let l=t[s];l!=null&&(l===ct(n,a,c)||!lt(n,a).some(([p])=>p===l))&&delete t[s]}this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}schema(e){let t=(a,s)=>({name:a,required:!0,selector:{select:{mode:"dropdown",options:s.map(([c,l])=>({value:c,label:l}))}}}),n=this.rooms.map(a=>[a.id,a.nom]);return this.config?.piece&&!n.some(([a])=>a===this.config.piece)&&n.push([this.config.piece,this.config.piece]),[...e==="piece"&&n.length?[t("piece",n)]:[],...e==="piece"?[t("version",nn)]:e==="poele"?[t("version",nn.slice(0,2))]:[],{name:"name",selector:{text:{}}},t("couleurs",Qn),...e!=="planning"?[{type:"expandable",name:"",title:"Fonctionnalit\xE9s",icon:"mdi:tune-variant",flatten:!0,expanded:!1,schema:[t("tap_action",lt(e,!!this.config?.compacte)),t("hold_action",lt(e,!!this.config?.compacte))]}]:[]]}render(){if(!this.config)return d;let e=this.config,t=e.card??"maison",n={piece:e.piece??this.rooms[0]?.id,version:e.court?"ligne":e.compacte?"compacte":"complete",name:e.name??"",couleurs:e.couleurs==="tamisees"?"tamisees":"normales",tap_action:e.tap_action??ct(t,!!e.compacte,"tap"),hold_action:e.hold_action??ct(t,!!e.compacte,"hold")};return o`<p class="note">Choisissez ce que montre la carte. Les thermostats lus, le poêle et les extensions se règlent dans
    <a href="/hestia/chauffage" @click=${aa}>l’onglet Chauffage</a>.</p>
   <div class="formats" role="radiogroup" aria-label="Format">${na.map(([a,s,c,l])=>o`<button type="button" role="radio" aria-checked=${a===t}
     class=${a===t?"on":""} @click=${()=>{a!==t&&this.set({card:a,...a==="piece"&&!e.piece&&this.rooms[0]?{piece:this.rooms[0].id}:{}})}}><ha-icon icon=${s}></ha-icon><b>${c}</b><span>${l}</span></button>`)}</div>
   <ha-form .hass=${this.hass} .data=${n} .schema=${this.schema(t)} .computeLabel=${a=>ea[a.name]??a.name}
     .computeHelper=${a=>ta[a.name]??""} @value-changed=${this.changed}></ha-form>`}};customElements.get("hestia-heating-card-editor")||customElements.define("hestia-heating-card-editor",pt);var me=new WeakMap;function an(i,r){me.get(i)===r&&me.delete(i),clearTimeout(r.closing),r.stop?.then(e=>e()).catch(()=>{})}function rn(i,r,e,t){let n=me.get(i),a={view:r,error:e,reload:t};if(n){clearTimeout(n.closing),n.closing=void 0;let c=n.last;c&&queueMicrotask(()=>{n.listeners.has(a)&&r(c)})}else{let c={listeners:new Set};n=c,me.set(i,c),c.stop=i.subscribeMessage(l=>{if(l.reload){an(i,c);for(let h of[...c.listeners])h.reload();return}let p;if(l.changes){if(!c.last)return;p={...c.last,...l.changes};for(let h of l.removed??[])delete p[h]}else if(l.view)p=l.view;else return;c.last=p;for(let h of[...c.listeners])h.view(p)},{type:"hestia_heating/subscribe"}),c.stop.catch(l=>{me.get(i)===c&&me.delete(i);for(let p of[...c.listeners])p.error(l)})}let s=n;return s.listeners.add(a),()=>{!s.listeners.delete(a)||s.listeners.size||(clearTimeout(s.closing),s.closing=setTimeout(()=>{s.listeners.size||an(i,s)},5e3))}}var sn=i=>(...r)=>({_$litDirective$:i,values:r}),Fe=class{constructor(r){}get _$AU(){return this._$AM._$AU}_$AT(r,e,t){this._$Ct=r,this._$AM=e,this._$Ci=t}_$AS(r,e){return this.update(r,e)}update(r,e){return this.render(...e)}};var{I:ur}=Zt;var ra={},on=(i,r=ra)=>i._$AH=r;var dt=sn(class extends Fe{constructor(){super(...arguments),this.key=d}render(i,r){return this.key=i,r}update(i,[r,e]){return r!==this.key&&(on(i),this.key=r),e}});var ln=5e3,ia=40,sa=40,oa=.2,la="hc-marquee",cn=typeof HTMLElement>"u"?void 0:class extends HTMLElement{constructor(){super(...arguments);this.round=0}connectedCallback(){this.observer??=new ResizeObserver(()=>this.measure()),this.observer.observe(this);let e=this.firstElementChild;e&&this.observer.observe(e)}disconnectedCallback(){this.observer?.disconnect()}measure(){let e=this.firstElementChild;if(!e||!this.clientWidth)return;let t=this.hasAttribute("moving"),n=e.offsetWidth;if(n<=this.clientWidth+1){t&&(this.removeAttribute("moving"),this.tell(0));return}let a=n+sa,s=Math.round(a/ia/(1-oa)*10)/10;this.style.setProperty("--hc-run",`${a}px`),this.style.setProperty("--hc-run-time",`${s}s`),t||this.setAttribute("moving",""),s*1e3!==this.round&&this.tell(s*1e3)}tell(e){this.round=e,this.dispatchEvent(new CustomEvent(la,{bubbles:!0,detail:e}))}};cn&&!customElements.get("hestia-heating-marquee")&&customElements.define("hestia-heating-marquee",cn);var ca=i=>o`<hestia-heating-marquee><span class="run">${i}</span><span class="run" aria-hidden="true">${i}</span></hestia-heating-marquee>`,ut=class extends N{constructor(){super(...arguments);this.points=[];this.line=!1;this.index=0;this.leaving=!1;this.rounds=new Map;this.roundDone=!1;this.waiting=!1;this.measured=e=>{this.shown!==void 0&&(this.rounds.set(this.shown,e.detail),this.requestUpdate())};this.lap=e=>{e.animationName!=="hc-run"||e.target.previousElementSibling||(this.roundDone=!0,this.waiting&&(this.next(),this.start()))}}static{this.properties={points:{attribute:!1},line:{type:Boolean,reflect:!0},index:{state:!0},leaving:{state:!0}}}connectedCallback(){super.connectedCallback(),this.leaving=!1,this.start()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),clearTimeout(this.swap)}start(){clearInterval(this.timer),this.timer=setInterval(()=>this.next(),ln)}get reduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches}willUpdate(e){if(!e.has("points"))return;let t=this.points.findIndex(n=>n.texte===this.shown);if(t>=0){this.index=t;return}if(this.shown===void 0||this.reduced){this.index=0;return}this.leaving=!0,clearTimeout(this.swap),this.swap=setTimeout(()=>{this.index=0,this.leaving=!1},300)}next(){let e=this.getRootNode().host;if(this.points.length<2||document.hidden||e?.matches(":hover, :focus-within"))return;if((this.renderRoot.querySelector("hestia-heating-marquee")?.round??0)&&!this.roundDone){this.waiting=!0;return}this.waiting=!1;let n=()=>{this.index=(this.index+1)%this.points.length,this.leaving=!1};if(this.reduced){n();return}this.leaving=!0,this.swap=setTimeout(n,350)}render(){let e=this.points[this.index%Math.max(1,this.points.length)];if(e?.texte!==this.shown&&(this.roundDone=!1),this.shown=e?.texte,!e)return d;let t=this.index%this.points.length,n=this.points.length>1;return o`<div class=${"say "+e.ton} aria-hidden="true" @hc-marquee=${this.measured} @animationiteration=${this.lap}>
   ${dt(t,o`<div class=${"item"+(this.leaving?" out":"")}>${this.line?o`<i class="dot"></i>`:o`<span class="badge"><ha-icon icon=${e.icone}></ha-icon></span>`}
    <div class="txt">${this.line?d:o`<div class="when">${e.label}</div>`}<div class="x">${ca(e.texte)}</div></div></div>`)}
   ${n?o`<span class="progress" style=${`--step:${Math.max(ln,this.rounds.get(e.texte)??0)}ms`}>${this.points.map((a,s)=>s===t?dt(`on-${t}`,o`<i class="on"></i>`):o`<i class=${s<t?"done":""}></i>`)}</span>`:d}</div>
  <ul class="sr" role="status">${this.points.map(a=>o`<li>${a.label} : ${a.texte}</li>`)}</ul>`}static{this.styles=ve`
  :host { display:block; min-width:0; color:var(--nw-fg); }
  ha-icon { display:flex; line-height:0; }
  .say { --tone:var(--nw-act); display:flex; align-items:center; gap:12px; min-width:0; }
  .say.alert { --tone:var(--nw-alert); } .say.calm { --tone:var(--nw-fg2); }
  .item { flex:1; min-width:0; display:flex; align-items:center; gap:12px; animation:swap .28s var(--nw-ease, ease) both; transition:opacity .3s, transform .3s; }
  .item.out { opacity:0; transform:translateY(-6px); }
  @keyframes swap { from { opacity:0; transform:translateY(8px); } }
  .badge { display:grid; place-items:center; width:36px; height:36px; flex:none; border-radius:11px; background:color-mix(in oklab, var(--tone) 34%, transparent); }
  .badge ha-icon { --mdc-icon-size:18px; color:color-mix(in oklab, var(--tone) 40%, var(--nw-fg)); }
  .txt { min-width:0; flex:1; }
  .when { font-size:var(--nw-fs-label, 11px); line-height:14px; letter-spacing:.08em; text-transform:uppercase; font-weight:650; white-space:nowrap; color:var(--nw-fg2); }
  .x { font-size:var(--nw-fs-text, 14px); line-height:20px; font-weight:600; min-width:0; }
  :host([line]) .item { gap:7px; }
  :host([line]) .dot { flex:none; width:7px; height:7px; border-radius:50%; background:var(--tone); }
  :host([line]) .x { font-size:inherit; line-height:inherit; color:color-mix(in oklab, var(--tone) var(--nw-ink, 60%), var(--nw-fg)); }
  :host([line]) .progress { align-self:center; margin-top:0; }
  .progress { display:flex; gap:4px; flex:0 1 auto; min-width:0; align-self:flex-start; margin-top:6px; }
  .progress i { position:relative; flex:0 1 16px; min-width:6px; height:3px; border-radius:2px; background:var(--nw-line); overflow:hidden; }
  .progress i.done { background:color-mix(in srgb, var(--nw-fg2) 60%, transparent); }
  .progress i.on::after { content:''; position:absolute; inset:0; background:var(--nw-fg2); transform-origin:left; animation:fill var(--step) linear forwards; animation-play-state:var(--nw-motion, running); }
  @keyframes fill { from { transform:scaleX(0); } }
  hestia-heating-marquee { display:block; position:relative; min-width:0; overflow:hidden; white-space:nowrap; }
  hestia-heating-marquee .run { display:inline-block; }
  hestia-heating-marquee .run + .run { display:none; }
  hestia-heating-marquee[moving] { mask-image:linear-gradient(90deg, transparent, #000 6px, #000 calc(100% - 18px), transparent); }
  hestia-heating-marquee[moving] .run { animation:hc-run var(--hc-run-time, 12s) linear infinite; animation-play-state:var(--nw-motion, running); }
  hestia-heating-marquee[moving] .run + .run { display:inline-block; position:absolute; left:var(--hc-run, 0px); }
  @media (hover:hover) { :hover > hestia-heating-marquee[moving] .run { animation-play-state:paused; } }
  @keyframes hc-run { 0%, 20% { transform:translateX(0); } 100% { transform:translateX(calc(-1 * var(--hc-run, 0px))); } }
  @media (prefers-reduced-motion:reduce) {
   .item { animation:none; transition:none; } .progress i.on::after { animation:none; }
   hestia-heating-marquee, hestia-heating-marquee[moving] { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; white-space:normal; mask-image:none; }
   hestia-heating-marquee .run, hestia-heating-marquee[moving] .run { display:inline; position:static; animation:none; }
   hestia-heating-marquee .run + .run, hestia-heating-marquee[moving] .run + .run { display:none; } }
  .sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; margin:0; padding:0; }
 `}};typeof customElements<"u"&&!customElements.get("hestia-heating-ticker")&&customElements.define("hestia-heating-ticker",ut);var pa=440,da=386,U=220,I=193,ye=64,pn=76,ht=40,Be=128,ft=142,wt=28,ze=184,ua=190,mn=1200,Ae=ft+wt+4,ha=ze+15,ma=5,z=i=>i.toFixed(1),Ne=i=>(i%1440+1440)%1440;function D(i,r){let e=Ne(r)/1440*2*Math.PI-Math.PI/2;return[U+i*Math.cos(e),I+i*Math.sin(e)]}function dn(i,r,e){let[t,n]=D(i,r),[a,s]=D(i,e);return`M${z(t)} ${z(n)}A${i} ${i} 0 ${e-r>720?1:0} 1 ${z(a)} ${z(s)}`}function mt(i,r,e,t){let[n,a]=D(i,e),[s,c]=D(r,e),[l,p]=D(r,t),[h,u]=D(i,t);return`M${z(n)} ${z(a)}L${z(s)} ${z(c)}A${r} ${r} 0 0 1 ${z(l)} ${z(p)}L${z(h)} ${z(u)}A${i} ${i} 0 0 0 ${z(n)} ${z(a)}Z`}function ee(i,r,e,t=ma){let n=[],a=0,s=null;for(let c=r;c<=e;c+=t){for(;a<i.length&&i[a][0]<=c;)s=i[a][1],a++;n.push([c,s])}return n}function ga(i){let r=[],e=null;for(let[t,n]of i){if(n==null){e=null;continue}e||(e=[],r.push(e)),e.push([t,n])}return r}var vt=i=>i.map(r=>r[1]).filter(r=>r!=null),gt=i=>i.length?i.reduce((r,e)=>r+e,0)/i.length:null;function bt(i,r,e){let t=i.length-Ne(i.start+i.length);return Array.from({length:24},(n,a)=>{let s=Ne(a*60-i.start),c=Math.min(s+60,i.length),l=f=>f&&s<c?vt(ee(f,s,Math.max(s,c-1))):[],p=e.level?l(e.level):[],h=p.filter(f=>f>0),u=l(e.sets),g=a*60+30;return{k:a,from:s,to:c,current:s<i.length&&s+60>i.length,yesterday:s<t,ahead:s<i.length-mn,ton:r.find(f=>f.de<=g&&g<f.a)?.ton??null,temp:gt(l(e.temp)),heat:gt(l(e.heat)),burn:p.length?h.length/p.length:null,level:gt(h),set:u.length?u[u.length-1]:null,energy:e.energy.find(([f])=>Math.abs(f-s)<=1)?.[1]??null}})}var fa=3,wa=5,un=1.6,hn=i=>`${i.toLocaleString("fr-FR",{maximumFractionDigits:1})}\xB0`,va=i=>6*i.length+4,ba=11;function xt(i,r){let{span:e,series:t}=i,n=e.length,a=Math.max(0,n-mn),s=m=>e.start+m,c=ee(t.temp,a,n),l=vt(c),p=l.length?Math.min(...l)-fa:-1/0,h=ee(t.sets,a,n).map(([m,y])=>[m,y!=null&&y>=p?Math.round(y*2)/2:null]),u=[...new Set(vt(h))].sort((m,y)=>y-m).slice(0,3),g=[...l,...u],f=g.length?Math.floor(Math.min(...g)-.5):16,_=g.length?Math.ceil(Math.max(...g)+.5):22;if(_-f<3){let m=(_+f)/2;f=Math.floor(m-1.5),_=f+3}let k=m=>pn+Math.max(0,Math.min(1,(m-f)/(_-f)))*ht,w=ga(c).filter(m=>m.length>1),A=m=>m.map(([y,E],L)=>{let[ne,ae]=D(k(E),s(y));return`${L?"L":"M"}${z(ne)} ${z(ae)}`}).join(""),C=w.map(m=>A(m)+m.slice().reverse().map(([y])=>{let[E,L]=D(ye+2,s(y));return`L${z(E)} ${z(L)}`}).join("")+"Z").join(""),v="",b=null;for(let[m,y]of h){if(y==null||!u.includes(y)){b=null;continue}let[E,L]=D(k(y),s(m));if(b==null)v+=`M${z(E)} ${z(L)}`;else{if(y!==b){let[ne,ae]=D(k(b),s(m));v+=`L${z(ne)} ${z(ae)}`}v+=`L${z(E)} ${z(L)}`}b=y}let $=e.start+(n+a+1440)/2,q=_-f,T=[1,2,5,10].find(m=>m*ht/q>=12)??10,P=[];if(w.length)for(let m=Math.ceil(f/T)*T;m<=_;m+=T)u.some(y=>Math.abs(y-m)<=T/2)||P.push(m);let V=[...u.map(m=>({t:m,set:!0})),...P.map(m=>({t:m,set:!1}))].sort((m,y)=>m.t-y.t),Z=(m,y)=>Math.abs(m.x-y.x)<(m.w+y.w)/2+2&&Math.abs(m.y-y.y)<ba,Y=(m,y)=>m.map((E,L)=>{let[ne,ae]=D(k(E.t),$+(L-(m.length-1)/2)*y);return{...E,x:ne,y:ae,w:va(hn(E.t))}}),pe=m=>m.every((y,E)=>m.slice(E+1).every(L=>!Z(y,L))),de=[];for(let m of[V,V.filter((y,E)=>y.set||E%2===0),V.filter(y=>y.set)]){let y=[0,12,-12,24,-24,36,-36].find(E=>(m.length-1)/2*Math.abs(E)<=80&&pe(Y(m,E)));if(y!=null){de=Y(m,y);break}}let M=w.length?w[w.length-1][w[w.length-1].length-1]:null,[G,Q]=M?D(k(M[1]),s(M[0])):[0,0],[Je,Ee]=D(ye+4,e.now),[S,O]=D(Be,e.now),K=i.pick,W=i.hours[K??i.last??-1],Pt=m=>{let y=Math.abs(m-K);return Math.min(y,24-y)},Rt=m=>K==null?"":Pt(m)===0?" on":Pt(m)===1?" near":" far",Pn=i.hours.find(m=>m.current)?.k??Math.floor(Ne(e.now)/60),Rn=i.pin??K??Pn,Ce=null;if(W&&!W.ahead){let m=Math.min(W.from+30,W.to-1),y=ee(t.temp,m,m)[0]?.[1];y!=null&&m>=a&&(Ce=D(k(y),s(m)))}let ue=W?i.say(W):null,qn=Math.max(2,i.max??5),Ln=m=>["confort","eco","poele","boost"].includes(m)?m:"off",Tn=(m,y)=>{let E=L=>{m.preventDefault(),m.currentTarget.parentNode?.querySelector(`.hit[data-k="${L}"]`)?.focus()};m.key==="Enter"||m.key===" "?(m.preventDefault(),m.stopPropagation(),i.onPin(i.pin===y?void 0:y)):m.key==="Escape"?i.pin!=null&&(m.stopPropagation(),i.onPin(void 0)):m.key==="ArrowRight"||m.key==="ArrowDown"?E((y+1)%24):(m.key==="ArrowLeft"||m.key==="ArrowUp")&&E((y+23)%24)},Hn=m=>{i.tap&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),i.tap.run(m))},Dn=m=>{i.pin!=null&&(m.stopPropagation(),i.onPin(void 0))};return o`<div class=${"wheel"+(K!=null?" picking":"")}><svg viewBox=${i.tight?`${U-Ae} ${I-Ae} ${2*Ae} ${2*Ae}`:`0 0 ${pa} ${da}`} role="group" aria-label=${i.label}
   @pointerleave=${()=>i.onHover(void 0)}>
  <defs><radialGradient id="hcArea" cx=${U} cy=${I} r=${pn+ht} gradientUnits="userSpaceOnUse">
   <stop class="gs0" offset=".52"></stop><stop class="gs1" offset="1"></stop></radialGradient></defs>
  <circle class="plateau" cx=${U} cy=${I} r=${i.tight?Ae:ha}></circle>
  <path class="lit" d=${W?mt(ye+2,ft+wt+18,W.k*60+1,W.k*60+59):""}></path>
  ${i.hours.map(m=>{let y=m.k*60+3,E=m.k*60+57;return j`<g class=${"cell"+Rt(m.k)}><path class="t-none" d=${dn(Be,y,E)}></path>${i.segments.filter(L=>L.a>y&&L.de<E).map(L=>j`<path class=${"t-"+Ln(L.ton)} d=${dn(Be,Math.max(y,L.de),Math.min(E,L.a))}></path>`)}</g>`})}
  ${P.map(m=>j`<circle class="grid" cx=${U} cy=${I} r=${z(k(m))}></circle>`)}
  ${C?j`<path class="area" fill="url(#hcArea)" d=${C}></path>`:d}
  ${w.length?j`<path class="trace" pathLength="1" d=${w.map(A).join("")}></path>`:d}
  ${v?j`<path class="set" d=${v}></path>`:d}
  ${i.hours.map(m=>{let y=i.kind==="flame",E=y?qn:wa,L=m.ahead?0:y?m.burn!=null&&m.burn>0&&m.level!=null?Math.max(1,Math.min(E,Math.round(m.level))):0:m.heat==null||m.heat<.02?0:Math.max(1,Math.min(E,Math.ceil(m.heat*E-.001))),ne=m.k*60+6,ae=m.k*60+54,qt=(wt-(E-1)*un)/E;return j`<g class=${"steps "+i.kind+(m.ahead?" ahead":"")+Rt(m.k)} style=${`animation-delay:${m.k*22}ms`}>${Array.from({length:E},(Ba,je)=>{let Lt=ft+je*(qt+un);return j`<path class=${je<L?"blk on":"blk"} style=${je<L?`--p:${E>1?Math.round(je/(E-1)*100):100}%`:d} d=${mt(Lt,Lt+qt,ne,ae)}></path>`})}</g>`})}
  ${de.map(m=>j`<text class=${m.set?"gt set":"gt"} x=${z(m.x)} y=${z(m.y)}>${hn(m.t)}</text>`)}
  <line class="hand" x1=${z(Je)} y1=${z(Ee)} x2=${z(S)} y2=${z(O)}></line>
  ${M?j`<circle class="now" cx=${z(G)} cy=${z(Q)} r="4.5"></circle>`:d}
  <circle class=${"tdot"+(Ce&&K!=null?" on":"")} cx=${z(Ce?.[0]??U)} cy=${z(Ce?.[1]??I)} r="5.5"></circle>
  ${i.marks.map(m=>{let[y,E]=D(Be,m.at);return j`<circle class=${"mark "+m.cls} cx=${z(y)} cy=${z(E)} r="5.5"></circle>`})}
  <circle class="ping" cx=${z(S)} cy=${z(O)} r="4"></circle><circle class="knob" cx=${z(S)} cy=${z(O)} r="7"></circle>
  <circle class="disc" cx=${U} cy=${I} r=${ye} role=${i.tap?"button":d} tabindex=${i.tap?0:d}
   aria-label=${i.tap?.label??d} @keydown=${Hn} @click=${Dn}></circle>
  <text class="hl" x=${U} y=${I-ze}>0 h</text><text class="hl" x=${U+ze} y=${I}>6 h</text>
  <text class="hl" x=${U} y=${I+ze}>12 h</text><text class="hl" x=${U-ze} y=${I}>18 h</text>
  ${i.hours.map(m=>{let y=i.say(m);return j`<path class="hit" data-k=${m.k} role="button" tabindex=${m.k===Rn?0:-1} aria-pressed=${i.pin===m.k?"true":"false"}
    aria-label=${`${y.range} : ${y.value}, ${y.lines.filter(Boolean).join(", ")}`} d=${mt(ye,ua,m.k*60,m.k*60+60)}
    @pointerenter=${()=>i.onHover(m.k)} @focus=${()=>i.onHover(m.k)} @blur=${()=>i.onHover(void 0)}
    @click=${E=>{E.stopPropagation(),i.onPin(i.pin===m.k?void 0:m.k)}} @keydown=${E=>Tn(E,m.k)}></path>`})}
 </svg><div class="mid"><div class="rest">${r}</div>
  <div class="pick">${ue?o`<div class="ph">${ue.range}</div><div class=${"pv"+(ue.word?" word":"")}>${ue.value}</div>
   <div class="pl">${ue.lines[0]}</div><div class="pl dim">${ue.lines[1]}</div>`:d}</div></div></div>`}var H=(i,r,e,t,n)=>`M${i+n} ${r}h${e-2*n}a${n} ${n} 0 0 1 ${n} ${n}v${t-2*n}a${n} ${n} 0 0 1 ${-n} ${n}h${-(e-2*n)}a${n} ${n} 0 0 1 ${-n} ${-n}v${-(t-2*n)}a${n} ${n} 0 0 1 ${n} ${-n}z`,$t=(i,r,e)=>`M${i-e} ${r}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0`,gn=(i,r,e="")=>i.map((t,n)=>j`<path class=${`wave rise r${n} ${e}`} d=${`M${t} ${r}c-3-3 3-5 0-8c-3-3 3-5 0-8`}></path>`);function xa(i){return j`${[0,1,2,3,4,5].map(r=>j`<path class="metal" d=${H(6+r*8.8,18,7,24,3)}></path>`)}
  <path class="foot" d=${H(4,39,56,3,1.5)+H(9,42,4,5,1)+H(51,42,4,5,1)}></path>
  <path class=${"led"+(i?" on":"")} d=${$t(57.5,23,1.8)}></path>${i?gn([17,32,47],16):d}`}function $a(i){return j`<path class="pipe" d="M8 44H14V40M50 40V44H58M12 21.5H7"></path>
  ${[0,1,2,3,4].map(r=>j`<path class="metal" d=${H(13+r*8,17,6.5,26,3.25)}></path>`)}
  <path class="foot" d=${H(12,20,42,3,1.5)+H(12,37,42,3,1.5)}></path><path class="valve" d=${H(1,16,7,11,3)}></path>
  <path class=${"led"+(i?" on":"")} d=${H(2.5,18,4,1.6,.8)+H(2.5,21,4,1.6,.8)}></path>${i?gn([22,33,44],16):d}`}function _a(i){return j`<path class="metal" d=${H(6,10,52,20,6)}></path><path class="foot" d=${H(6,23,52,7,3)}></path>
  <path class="slot" d=${H(12,25,40,2.5,1.25)}></path><path class=${"led"+(i?" on "+i:"")} d=${$t(50,16,1.8)}></path>
  ${i?[18,32,46].map((r,e)=>j`<path class=${`wave blow r${e} ${i}`} d=${`M${r} 33c3 3-3 5 0 8c3 3-3 5 0 8`}></path>`):d}`}var ka="M50 140C15 140 4 110 10 86C16 62 34 52 38 28C40 16 46 6 50 0C56 18 72 30 80 52C88 72 96 92 90 112C84 130 70 140 50 140Z",ya="M50 140C28 140 20 118 24 100C28 84 40 76 44 58C50 70 62 80 68 96C74 112 72 140 50 140Z",Aa="M50 140C38 140 34 128 36 118C38 108 46 102 48 92C54 102 62 110 62 122C62 134 58 140 50 140Z";function We(i,r,e){let t=i>0?.035+.1*Math.min(1,i/Math.max(1,r)):0,n=`translate(${(32-50*t).toFixed(2)} ${(37-140*t).toFixed(2)}) scale(${t.toFixed(3)})`;return j`<defs><linearGradient id="hcFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9733f"></stop>
  <stop offset=".6" stop-color="#f1a066"></stop><stop offset="1" stop-color="#f4ca84" stop-opacity=".75"></stop></linearGradient></defs>
  <path class="s-pipe" d=${H(37,2,6,10,1)}></path><path class="s-body" d=${H(15,13,34,32,4)}></path>
  <path class="s-top" d=${H(13,10,38,5,2)}></path><path class="s-glass" d=${H(20,18,24,21,3)}></path>
  <path class=${"s-bed"+(e?" on":"")} d=${H(23,35,18,3,1.5)}></path>
  ${t?j`<g transform=${n}><path class="flick" fill="url(#hcFlame)" d=${ka}></path><path class="flick2 s-f2" d=${ya}></path>
   <path class="flick s-f3" d=${Aa}></path></g>`:d}
  <path class="s-pipe" d=${H(18,45,5,5,1)+H(41,45,5,5,1)}></path><path class=${"s-led"+(e?" on":"")} d=${$t(45,12.5,1.6)}></path>`}function fn(i,r){let e=r==="chauffe";return i==="vanne"?$a(e):i==="clim"||i==="pac"?_a(e?"heat":r==="rafraichit"?"cool":null):xa(e)}function wn(i,r){let e=r==="chauffe";return i==="vanne"?e?24:30:i==="clim"||i==="pac"?e||r==="rafraichit"?29.5:20:e?23.5:32.5}function _t(i,r,e){return o`<svg class="art" viewBox="0 0 64 52" aria-hidden="true">${i}</svg><div class="ct">${r}</div>${e?o`<div class="cs">${e}</div>`:d}`}function kt(i,r){let e=t=>t.toLocaleString("fr-FR",{maximumFractionDigits:1}).replace("-","\u2212");return o`<div class="ct">${i!=null?`${e(i)}\xB0`:"\u2014"}</div>${r!=null?o`<div class="to"><span>consigne</span><b>${e(r)}°</b></div>`:d}`}var za={reservoir:["R\xE9servoir vide ?","mdi:grain"],indisponible:["Ne r\xE9pond plus","mdi:lan-disconnect"],ventilation:["Ventilation","mdi:fan-alert"],sonde:["Sonde de la pi\xE8ce","mdi:thermometer-alert"],enregistrement:["Recorder","mdi:database-alert"],briques:["Briques Hestia-FB","mdi:link-variant-off"]},vn=i=>i.pilote?.mode==="flamme"||i.pilote?.mode==="entier"&&!i.pilote.flamme_manuelle,bn=["maison","poele","piece","planning"],xn=["volet","thermostat","page","boost","none"],Sa=500,x=(i,r=1)=>i.toLocaleString("fr-FR",{maximumFractionDigits:r}).replace("-","\u2212"),F=i=>i==null?"\u2014":`${x(i)} \xB0C`,$n=i=>i==null?"\u2014":i>=500?`${x(i/1e3)} kW`:`${x(i,0)} W`,R=i=>i>=100?`${x(i,0)} \u20AC`:`${i.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})} \u20AC`,Se=i=>i&&i[0].toUpperCase()+i.slice(1),B=i=>{let r=Math.round(i);return r<60?`${r} min`:`${Math.floor(r/60)} h${r%60?` ${String(r%60).padStart(2,"0")}`:""}`},ge=i=>i.getMinutes()?`${i.getHours()} h ${String(i.getMinutes()).padStart(2,"0")}`:`${i.getHours()} h`,Ct=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],_n=["di","lu","ma","me","je","ve","sa"];function kn(i){let r=i.every(a=>(a.kwh==null||a.eur_elec!=null)&&(a.kg==null||a.eur_gran!=null)&&(a.gaz_kwh==null||a.eur_gaz!=null)),e=a=>(r?a.eur_elec:a.kwh)??0,t=a=>(r?a.eur_gaz:a.chaleur_gaz_kwh)??0,n=a=>r?a.eur_gran??0:Math.max(0,(a.chaleur_kwh??0)-(a.kwh??0)-(a.chaleur_gaz_kwh??0));return{euros:r,el:e,gr:n,gz:t,all:a=>e(a)+n(a)+t(a),fmt:a=>r?R(a):`${x(a,0)} kWh`}}var yn=i=>i.replace(/ ([:;?!])/g,"\xA0$1"),Ea={A:"var(--nw-benefit)",B:"var(--nw-benefit)",C:"var(--nw-watch)",D:"var(--nw-watch)",E:"var(--nw-act)",F:"var(--nw-act)",G:"var(--nw-alert)"},An=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"];function yt(i){let r=new Date(i),e=new Date,t=new Date(e);return t.setDate(t.getDate()+1),r.toDateString()===e.toDateString()?ge(r):r.toDateString()===t.toDateString()?`demain ${ge(r)}`:`${Ct[r.getDay()]} ${ge(r)}`}var Mn=i=>+i.slice(11,13)*60+ +i.slice(14,16),Ye=i=>{let r=Mn(i);return r%60?`${Math.floor(r/60)} h ${String(r%60).padStart(2,"0")}`:`${r/60} h`},Ue=(i,r)=>!r||i.slice(0,10)===r?Ye(i):`demain ${Ye(i)}`,Ie=i=>{let[r,e,t]=i.split("-").map(Number);return new Date(r,e-1,t)},At={eteint:"\xE9teint",allumage:"allumage",chauffe:"chauffe",nettoyage:"nettoyage",extinction:"extinction",alarme:"alarme",inconnu:"inconnu"},Ve={poele:"po\xEAle en chauffe",confort:"confort",eco:"\xE9co",hors_gel:"hors gel",boost:"boost",arret:"arr\xEAt"},Ca={poele:"En chauffe",confort:"Confort",eco:"\xC9co",hors_gel:"Hors gel",boost:"Boost",arret:"Arr\xEAt"},ja={radiateur:"Radiateur \xE9lectrique",vanne:"Radiateur \xE0 eau",clim:"Climatisation",pac:"Pompe \xE0 chaleur",poele:"Po\xEAle",autre:"Chauffage"},te={frost:"Hors gel",eco:"\xC9co",comfort:"Confort",boost:"Boost",away:"Absent",sleep:"Nuit",home:"Pr\xE9sent",activity:"Activit\xE9"},zt={frost:"off",eco:"cold",comfort:"heat",boost:"act",away:"off",sleep:"cold",home:"heat",activity:"act"},zn=Object.keys(te),Sn=i=>{let r=zn.indexOf(i);return r<0?zn.length:r},St=1e4,Ma=5e3,Pa=15e4,Ra=4.176,En=6e5,Ge=i=>i.prix_energie?.kwh??i.prix_kwh??null,qa=(i,r)=>i.prix_energie?.kwh!=null?`Prix de Hestia \xC9nergie en ce moment${i.prix_energie.periode?` (${jt[i.prix_energie.periode]??i.prix_energie.periode})`:""} : ${x(r,4)} \u20AC le kWh, en attendant ses prix heure par heure`:`Prix des r\xE9glages : ${x(r,4)} \u20AC le kWh`,Cn=["hc","hp","base"],Ke=[["jour","Hier"],["semaine","7 jours"],["mois","30 jours"]],jn={jour:"hier",semaine:"sur 7 jours",mois:"sur 30 jours"},jt={hc:"heures creuses",hp:"heures pleines",base:"tarif unique"},La=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="16" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg>`,Et=j`<svg class="wv" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M8 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M12 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2"></path></svg>`,Ta=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M6.3 6.3a8 8 0 1 0 11.4 0"></path></svg>`,Ha=j`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`,Da=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6M17 7l-6 6M5 21l4.5-1.5 4-4-3-3-4 4z"></path></svg>`,Oa=j`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>`,Fa=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7v10M8 7v10M12 7v10M16 7v10M20 7v10M2 19h20M2 5h20"></path></svg>`,Mt=class extends N{constructor(){super();this._before={};this._config={type:"custom:hestia-heating-card",card:"maison"};this._dayAt=0;this._dayFor="";this._histAt=0;this._histFor="";this._figAt=0;this._drawers={},this._tabs={bilan:"semaine",bilanp:"semaine"}}static{this.styles=[we(en),we(tn)]}static{this.properties={_view:{state:!0},_day:{state:!0},_hist:{state:!0},_error:{state:!0},_pending:{state:!0},_refused:{state:!0},_drawers:{state:!0},_tabs:{state:!0},_fig:{state:!0},_confirm:{state:!0},_busy:{state:!0},_sent:{state:!0},_hover:{state:!0},_pin:{state:!0}}}static getStubConfig(){return{card:"maison"}}static getConfigElement(){return document.createElement("hestia-heating-card-editor")}setConfig(e){let t=e.card??"maison";if(!bn.includes(t))throw new Error(`card: ${t} ? (${bn.join(", ")})`);for(let n of["tap_action","hold_action"])if(e[n]!=null&&!xn.includes(e[n]))throw new Error(`${n}: ${e[n]} ? (${xn.join(", ")})`);this._config={...e,card:t},e.couleurs==="tamisees"?this.setAttribute("couleurs","tamisees"):this.removeAttribute("couleurs")}getCardSize(){let e=this._config.card,t=!!this._config.compacte;return e==="piece"&&this._config.court?2:e==="piece"?t?6:11:e==="poele"?t?7:13:e==="planning"?6:5}getGridOptions(){return this._config.card==="planning"?{columns:"full",rows:"auto"}:{columns:12,rows:"auto",min_columns:6}}set hass(e){let t=this._hass?.connection!==e.connection;this._hass=e,this.setAttribute("theme",e.themes?.darkMode===!1?"light":"dark"),(t||!this._stop)&&this._follow()}connectedCallback(){super.connectedCallback(),this._follow()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow()}_unfollow(){this._stop?.(),this._stop=void 0,window.clearTimeout(this._again)}_follow(){this._unfollow(),!(!this._hass||!this.isConnected)&&(this._stop=rn(this._hass.connection,e=>{this._view=e,this._error=void 0,this._maybeDay()},e=>{this._stop=void 0,this._error=e.message??"Hestia Chauffage ne r\xE9pond pas.",this._again=window.setTimeout(()=>this._follow(),3e4)},()=>{this._stop=void 0,this._again=window.setTimeout(()=>this._follow(),2e3)}))}_maybeDay(){let e=this._config,t=this._view,n=e.card==="piece"&&!e.court&&t?this._roomOf(t):void 0;(e.card==="maison"||n)&&this._hass&&Date.now()-this._figAt>=(n?En:12e4)&&(this._figAt=Date.now(),this._hass.callWS({type:"hestia_heating/maison"}).then(c=>{this._fig=c}).catch(()=>{}));let a=e.card==="poele"?"poele":n?`piece/${n.id}`:"";if(!a||!this._hass)return;a!==this._dayFor&&(this._day=void 0,this._hover=this._pin=void 0),a!==this._histFor&&(this._hist=void 0),(a!==this._dayFor||Date.now()-this._dayAt>=12e4)&&(this._dayFor=a,this._dayAt=Date.now(),this._hass.callWS({type:"hestia_heating/day",cible:a,heures:24}).then(c=>{this._day=c}).catch(()=>{}));let s=!!t?.prix_energie&&!!this._hist?.stat&&!this._hist.energie&&Date.now()-this._histAt>=6e4;(a!==this._histFor||s||Date.now()-this._histAt>=En)&&(this._histFor=a,this._histAt=Date.now(),this._hass.callWS({type:"hestia_heating/historique",cible:a}).then(c=>{this._hist=c}).catch(()=>{}))}_open(e){history.pushState(null,"","/hestia/chauffage"+(e?"/"+e:"")),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))}_info(e,t){return o`<button class="nw-info" aria-label=${t} @click=${()=>this._open(e)}></button>`}_chip(e){return o`<span class=${"nw-chip "+e.ton}>${e.texte}</span>`}_more(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}render(){let e=this._view;if(this._error)return o`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">${this._error}</p></ha-card>`;if(!e||!e.pret)return o`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">Lecture des thermostats…</p></ha-card>`;let t=this._config.card;if(t==="piece"){let n=this._roomOf(e),a=n&&this._action("tap",e),s=n&&!this._config.court;return s&&this._config.compacte?this._pressable(o`${this._room(e)}`,"clock small "+(this._unfolded()?"open":"folded"),e):this._pressable(o`${this._room(e)}`,(a?"tap ":"")+(s?"clock":""),e)}return t==="poele"&&e.poele&&this._config.compacte?this._pressable(o`${this._stove(e)}`,"clock small "+(this._unfolded()?"open":"folded"),e):t==="poele"?this._pressable(o`${this._stove(e)}`,e.poele?"clock":"",e):t==="planning"?o`<ha-card>${this._planning(e)}</ha-card>`:this._pressable(o`${this._house(e)}`,this._action("tap",e)?"tap":"",e)}_head(e,t,n){return o`<div class="chead"><div class="ttl"><h2 class="nw-title">${e}</h2>${t?o`<div class="sub">${t}</div>`:d}</div>
   <div class="pills">${n}</div></div>`}_foot(e,t,n){return o`<div class="foot" @click=${a=>a.stopPropagation()}><button class="nw-badge setb" aria-label=${t} @click=${()=>this._open(e)}>${La}${n}</button></div>`}_unfolded(){return!!this._drawers.carte}_fold(){this._drawers={...this._drawers,carte:!this._unfolded()}}_compact(e){let t=this._unfolded();return o`<div class="glow" style=${`--c:var(${e.tone})`} aria-hidden="true"></div>
   <div class="top compact"><div class="chead"><h2 class="nw-title">${e.title}</h2><div class="pills">${e.pill}</div>
     ${e.ticker?o`<div class="say line ticker">${e.ticker}</div>`:o`<p class=${"say line "+(e.say?.ton??"")} title=${e.say?.texte??""}>${e.say?.texte??""}</p>`}</div>
    <div class="pair">${e.clock}<div class="side"><div class="face">${e.side}</div>${e.legend}</div></div>
   </div>
   ${t?o`<div class="unfold">${e.body()}</div>`:d}
   <button class="handle" aria-expanded=${t?"true":"false"} aria-label=${t?"Replier la carte":"D\xE9plier la carte"}
    @click=${n=>{n.stopPropagation(),this._fold()}}><i></i></button>`}_artPill(e,t,n,a,s=25){return o`<span class=${"pill art-pill "+t+(a?"":" solo")} role="img" aria-label=${n} title=${n}><svg class="art" viewBox=${`0 ${s-27} 64 54`} aria-hidden="true">${e}</svg>${a?o`<b>${a}</b>`:d}</span>`}_roomArtPill(e,t,n){if(e.badge.ton==="alert"||e.badge.ton==="act"||e.etat==="arret"||e.etat==="inconnu")return this._artPill(t,e.badge.ton==="alert"||e.badge.ton==="act"?e.badge.ton:"off",e.badge.texte,e.badge.texte,n);if(e.etat==="chauffe"&&e.poele)return this._artPill(t,"stove","Chauffe par le po\xEAle","",n);if(e.etat==="chauffe"||e.etat==="rafraichit"){let s=e.etat==="rafraichit",c=e.demande_pct,l=s?"Rafra\xEEchit":"Chauffe";return this._artPill(t,s?"cold":"heat",c!=null?`${l}, demande ${c} %`:l,c!=null?`${c} %`:"",n)}return this._artPill(t,"off","Ne chauffe pas","",n)}_roomTone(e){return e.badge.ton==="alert"?"--nw-alert":e.etat==="chauffe"?"--nw-fire":"--nw-cold"}_stoveTone(e){return e.etat==="alarme"?"--nw-alert":e.en_feu?"--nw-fire":"--nw-cold"}_crest(e,t,n,a,s,c){return o`<div class="lueur" data-c=${e} aria-hidden="true"></div><div class="nw-band crest haut" data-c=${e}>
   <div class="chead"><div class="ttl"><h2 class="nw-title">${t}</h2></div><div class="pills">${n}</div></div>
   <p class="nw-band-kicker">${a}</p><p class=${"nw-band-title"+(s.length>22?" long":"")}>${yn(s)}</p>
   ${c&&c!==d?o`<p class="nw-band-line">${c}</p>`:d}</div>`}_roomMood(e){return e.badge.ton==="alert"?"urgent":e.badge.ton==="act"?"action":e.etat==="chauffe"?"fire":"calm"}_stoveMood(e){return e.etat==="alarme"||e.alarme||e.phrase?.ton==="alert"?"urgent":e.conso?.brasier?.a_nettoyer||e.pilote?.mode==="entier"&&e.pilote.conduite?.question?"action":e.en_feu?"fire":e.phrase?.ton==="act"?"neutral":"calm"}_roomWords(e){let t=e.temperature,n=e.consigne;return e.badge.ton==="alert"||e.badge.ton==="act"?["\xC0 voir",e.raison??Se(e.badge.texte)]:e.etat==="inconnu"?["Maintenant","Le thermostat ne r\xE9pond pas"]:e.etat==="arret"?["Maintenant","Thermostat \xE0 l\u2019arr\xEAt"]:e.etat==="chauffe"?[e.poele?"Chauffe par le po\xEAle":e.demande_pct!=null?`Chauffe \xE0 ${e.demande_pct} %`:"En chauffe",n==null?"En chauffe":t!=null&&t>=n?`Tient ${F(n)}`:`Monte vers ${F(n)}`]:e.etat==="rafraichit"?["Rafra\xEEchit",n!=null?`Descend vers ${F(n)}`:"Rafra\xEEchit"]:t!=null&&n!=null&&t<n-.5?["Maintenant",`Consigne ${F(n)}`]:["Maintenant","\xC0 temp\xE9rature"]}_drawer(e,t,n,a,s,c=""){let l=this._drawers[e]??a;return o`<div class=${"dbox "+c} @click=${p=>p.stopPropagation()}>
   <button class="nw-fold-head drawer" aria-expanded=${l?"true":"false"} @click=${()=>{this._drawers={...this._drawers,[e]:!l}}}>
    <span class="dt"><span class="nw-label">${t}</span>${n?o`<span class="nw-sum">${n}</span>`:d}</span><span class="nw-chevron"><i class="nw-chev"></i></span></button>
   ${l?o`<div class="dbody">${s()}</div>`:d}</div>`}_tabbar(e,t,n){let a=this._tab(e,t);return o`<div class="tabs" role="tablist" aria-label=${n}>${t.map(([s,c])=>o`<button class="tab" role="tab"
   aria-selected=${s===a?"true":"false"} @click=${()=>{this._tabs={...this._tabs,[e]:s}}}>${c}</button>`)}</div>`}_tab(e,t){let n=this._tabs[e];return t.some(a=>a[0]===n)?n:t[0][0]}async _press(e,t,n=!1){if(n&&this._confirm!==e){this._confirm=e,window.setTimeout(()=>{this._confirm===e&&(this._confirm=void 0)},Ma);return}this._confirm=void 0,this._busy=e,this._refused=void 0;try{await t()}catch(a){this._refused=`Ce n\u2019est pas pass\xE9 : ${a.message??"pas de r\xE9ponse"}.`}finally{this._busy=void 0}}_service(e){let[t,n]=e.service.split(".");return this._hass.callService(t,n,{...e.donnees??{},entity_id:e.entity_id})}async _power(e,t,n){let a;try{a=await this._hass.callWS({type:"hestia_heating/poele_bouton",geste:t?"eteindre":"allumer"})}catch(c){if(c.code!=="unknown_command")throw c;await this._service(n),a={ok:!0}}if(!a.ok)throw this._sent=void 0,new Error(a.erreur??"pas de r\xE9ponse");let s={lit:t,at:Date.now()};this._sent=s,window.setTimeout(()=>{this._sent===s&&this._stoveLit()===t&&(this._sent={...s,late:!0})},Pa)}_stoveLit(){let e=this._view?.poele;return e?!!(e.allume??(e.en_feu||e.etat==="allumage")):void 0}_powerNote(e){let t=this._sent;return t&&t.lit!==e?this._refused??null:t?.late?`Le po\xEAle n\u2019a pas pris l\u2019ordre \xAB ${t.lit?"\xC9teindre":"Allumer"} \xBB : il n\u2019a pas chang\xE9 d\u2019\xE9tat. Son cloud ne r\xE9pond peut-\xEAtre pas : r\xE9essayez, ou essayez depuis son application.`:this._refused??null}_toSettings(){return o`<button class="link" @click=${()=>this._open("reglages")}>Ouvrir les réglages</button>`}_roomOf(e){return e.pieces.find(t=>t.id===this._config.piece)??e.pieces[0]}_pressRoom(e){let t=this._config.card;return t==="piece"?this._roomOf(e):t==="poele"?e.pieces.find(n=>n.poele):void 0}_action(e,t){let n=this._config.card,a=!!this._config.compacte&&!this._config.court&&(n==="piece"||n==="poele"),c=(e==="tap"?this._config.tap_action:this._config.hold_action)??(e==="hold"?"page":a?"volet":n==="piece"?"thermostat":"none"),l=this._pressRoom(t);return c==="volet"&&!a&&(c="none"),c==="thermostat"&&!l?.principal&&(c=n==="piece"?"page":"none"),c==="boost"&&(!l?.principal||l.recopie||!(l.modes??[]).includes("boost"))&&(c="none"),c==="none"?"":c}_act(e,t){let n=this._config.card,a=this._pressRoom(t);e==="volet"?this._fold():e==="thermostat"&&a?.principal?this._more(a.principal):e==="page"?this._open(n==="piece"&&a?"pieces/"+a.id:n==="poele"?"poele":""):e==="boost"&&a&&this._boost(a)}_boost(e){if(e.principal)if(e.preset==="boost"){let t=this._before[e.principal]??((e.modes??[]).includes("comfort")?"comfort":(e.modes??[]).find(n=>n!=="boost"&&n!=="none"));t&&this._setMode(e,t)}else e.preset&&(this._before[e.principal]=e.preset),this._setMode(e,"boost")}_own(e){return e.composedPath().some(t=>t instanceof Element&&t!==e.currentTarget&&(["BUTTON","A","INPUT","SELECT","TEXTAREA"].includes(t.tagName)||t.classList.contains("unfold")||t.classList.contains("hit")||t.getAttribute("role")==="tab"))}_pressable(e,t,n){let a=this._action("tap",n),s=this._action("hold",n),c=g=>{!s||g.button!==0||this._own(g)||(window.clearTimeout(this._hold?.timer),this._hold={x:g.clientX,y:g.clientY,held:!1,timer:window.setTimeout(()=>{this._hold&&(this._hold.held=!0,this._act(s,n))},Sa)})},l=g=>{this._hold&&!this._hold.held&&Math.hypot(g.clientX-this._hold.x,g.clientY-this._hold.y)>10&&(window.clearTimeout(this._hold.timer),this._hold=void 0)},p=()=>{this._hold&&!this._hold.held&&(window.clearTimeout(this._hold.timer),this._hold=void 0)};return o`<ha-card class=${t} tabindex=${a||s?0:d} @pointerdown=${c} @pointermove=${l} @pointerup=${p} @pointercancel=${p} @pointerleave=${p}
   @click=${g=>{if(this._hold?.held){this._hold=void 0;return}if(this._own(g))return;let _=g.composedPath().some(k=>k instanceof Element&&k.classList.contains("wheel"))&&a==="volet"?this._config.card==="piece"&&this._pressRoom(n)?.principal?"thermostat":"":a;_&&this._act(_,n)}} @keydown=${g=>{if(g.key!=="Enter"&&g.key!==" "||this._own(g)||g.target!==g.currentTarget)return;g.preventDefault();let f=g.shiftKey?s:a;f&&this._act(f,n)}} @contextmenu=${g=>{this._hold?.held&&g.preventDefault()}}>${e}</ha-card>`}_modeButtons(e){return!!e.principal&&(e.modes??[]).some(t=>t!=="none")}_modes(e){let t=[...e.modes??[]].filter(p=>p!=="none").sort((p,h)=>Sn(p)-Sn(h));if(!t.length||!e.principal)return d;let n=this._pending,a=n&&n.id===e.principal&&Date.now()-n.at<St&&e.preset!==n.mode?n.mode:null,s=a??e.preset,c=!!e.recopie,l=p=>e.consignes?.[p]??(p===e.preset&&!a?e.consigne:null);return o`<div class="modes" role="group" aria-label="Mode du thermostat" style=${`--n:${Math.min(t.length,4)}`} @click=${p=>p.stopPropagation()}>
   ${t.map(p=>o`<button type="button" class=${"mode "+(zt[p]??"heat")+(p===s?" on":"")} aria-pressed=${p===s} ?disabled=${c}
     title=${c?"Thermostat recopi\xE9 d\u2019une autre maison : rien ne lui est envoy\xE9.":""} @click=${()=>this._setMode(e,p)}><span class="mw">${te[p]??p}</span>${l(p)!=null?o`<span class="mt">${x(l(p))}°</span>`:d}</button>`)}</div>
   ${e.vt?.temporise&&t.includes("boost")&&!c&&!this._config.compacte?o`<div class="timed" @click=${p=>p.stopPropagation()}>${e.vt.derogation?.mode?o`<button type="button" class="link" @click=${()=>this._timed(e,null)}>Arrêter le ${(te[e.vt.derogation.mode]??e.vt.derogation.mode).toLowerCase()} et reprendre le planning</button>`:o`<button type="button" class="mode act" @click=${()=>this._timed(e,60)}><span class="mw">Boost 1 h</span><span class="mt">puis le planning</span></button>`}</div>`:d}
   ${c?o`<p class="note">Thermostat recopié d’une autre maison : les modes se choisissent là-bas.</p>`:this._refused?o`<p class="note bad">${this._refused}</p>`:d}`}async _timed(e,t){if(!(!this._hass||!e.principal||e.recopie)){this._refused=void 0;try{await this._hass.callService("versatile_thermostat",t?"set_timed_preset":"cancel_timed_preset",t?{entity_id:e.principal,preset:"boost",duration_minutes:t}:{entity_id:e.principal})}catch(n){this._refused=`Le thermostat n\u2019a pas pris le boost : ${n.message??"pas de r\xE9ponse"}.`}}}async _setMode(e,t){if(!(!this._hass||!e.principal||e.recopie||t===e.preset)){this._pending={id:e.principal,mode:t,at:Date.now()},this._refused=void 0,window.setTimeout(()=>{this._pending?.at&&Date.now()-this._pending.at>=St&&(this._pending=void 0)},St+50);try{await this._hass.callService("climate","set_preset_mode",{entity_id:e.principal,preset_mode:t})}catch(n){this._pending=void 0,this._refused=`Le thermostat n\u2019a pas pris \xAB ${te[t]??t} \xBB : ${n.message??"pas de r\xE9ponse"}.`}}}_house(e){let t=e.maison,n=e.dehors,a=e.planning.prochains,s=new Date,c=this._fig,l=e.pieces.map(v=>v.pente).filter(v=>v!=null&&Number.isFinite(v)),p=l.length?l.reduce((v,b)=>v+b,0)/l.length:null,h=p!=null&&Math.abs(p)<.05,u=c?.bilan?.maison?.semaine?.note??null,g=[...a.slice(0,2).map(v=>`${yt(v.a)} \xB7 ${v.texte}`)].filter(Boolean),f=e.poele,_=!!f&&(f.etat==="alarme"||!!f.alarme),k=!!f?.conso?.brasier?.a_nettoyer,w=_?"urgent":k?"action":t.etat==="chauffe"?"fire":"calm",A=_?`Le po\xEAle est en alarme${f?.alarme_texte?` : ${f.alarme_texte}`:""}.`:k?"Le brasier est \xE0 nettoyer.":t.titre,C=n?.nuit_min!=null?`${F(n.nuit_min)} cette nuit`:"";return o`<div class="nw-band crest fondu maison" data-c=${w}>
    <div class="nom"><h2 class="nw-title">${this._config.name||"Chauffage"}</h2>${C?o`<span class="night">${C}</span>`:d}${this._info("","Ouvrir l\u2019onglet Chauffage")}</div>
    <div class="nw-band-row"><div class="nw-band-text"><p class="nw-band-kicker">Dans la maison <i>${ge(s)}</i></p>
      <p class="big">${t.temperature!=null?o`${x(t.temperature)}<small>°C</small>`:"\u2014"}</p>
      ${p!=null?o`<p class="nw-band-line">${h?"stable":`${p>0?"monte":"baisse"} de ${x(Math.abs(p),1)} \xB0C par heure`}</p>`:d}</div>
     ${u?this._noteRing(u):d}</div>
    <p class="etat">${yn(A)}</p>
    ${g.length?o`<div class="chips">${g.map(v=>o`<span>${Se(v)}</span>`)}</div>`:d}</div>
   <div class="rhead" aria-hidden="true"><span>Pièce et mode</span><span>temp. / consigne</span></div>
   <div class="rooms" role="list">${e.pieces.map(v=>this._houseRoom(v))}</div>
   ${c?o`${this._cost(e,c)}${this._todo(c)}${this._monthFold(c)}${this._report(e,c)}${this._houseFold(e,c)}`:d}`}_noteRing(e){let t=Ea[e.lettre]??"var(--nw-ok)";return o`<span class="nw-band-pic cadran" role="img" aria-label=${`Note de la semaine : ${e.lettre}, ${e.note} sur 100, ${e.mot}`} title=${`Note de la semaine : ${e.note}/100, ${e.mot}`}>
   <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="fond" cx="60" cy="60" r="50" style=${`stroke:color-mix(in srgb, ${t} 26%, transparent)`}></circle>
    <circle class="arc" cx="60" cy="60" r="50" pathLength="100" stroke-linecap="round" style=${`stroke:${t}`} stroke-dasharray=${`${Math.max(0,Math.min(100,e.note))} 100`} transform="rotate(-90 60 60)"></circle></svg>
   <span aria-hidden="true"><b>${e.lettre}</b><small>${e.note}/100</small></span></span>`}_cost(e,t){let n=t.aujourdhui,a=n.argent??{},s=!!e.poele&&(a.granules??0)>0,c=t.energies?.gaz?.etat==="pret",l=c&&!!n.gaz_direct&&n.gaz_kwh!=null,p=(a.electrique!=null||a.granules!=null||l)&&!(l&&a.gaz==null),h=(a.electrique??0)+(e.poele?a.granules??0:0)+(l?a.gaz??0:0),u=c&&!l&&!h&&!n.kwh,g=u||l&&!a.electrique&&!n.kwh,f=u?"\u2014":p?R(h):n.kwh!=null||l?`${x((n.kwh??0)+(l?n.gaz_kwh??0:0))} kWh`:"\u2014",_=p&&h>0&&s?Math.round((a.granules??0)/h*1e3)/10:p&&h>0?0:null,k=t.froid_egal,w=k?.vs_hier,A=k?.dehors_vs_hier!=null&&Math.abs(k.dehors_vs_hier)>=.3?`il fait ${x(Math.abs(k.dehors_vs_hier))} \xB0C de ${k.dehors_vs_hier>0?"plus":"moins"} qu\u2019hier`:"",C=w==null?d:o`<span class=${"pill "+(w===0?"":w<0?"good":"bad")}>${w===0?"comme hier \xE0 froid \xE9gal":`${w<0?"\u2212":"+"}${Math.abs(w)} % qu\u2019hier \xE0 froid \xE9gal`}</span>`;return o`<section class="hsec cost"><span class="nw-label">Combien ça coûte</span>
   <div class="cnow"><div class="donut" style=${`--p:${_??0}`} role="img" aria-label=${`Aujourd\u2019hui ${f}`}>
     <div class="disc"><b>${f}</b><span>jusqu’à ${n.jusqua.replace(/^0/,"").replace(":"," h ")}</span></div></div>
    <div class="csplit">${p?o`${e.poele?o`<p><i class="sw st"></i><span>Poêle</span><b>${R(a.granules??0)}</b></p>`:d}
      ${g?d:o`<p><i class="sw el"></i><span>Électrique</span><b>${R(a.electrique??0)}</b></p>`}`:u||l?d:o`<p class="k">prix du kWh à donner dans Réglages</p>`}
     ${c?o`<p><i class="sw gz"></i><span>Gaz</span>${l?o`<b>${a.gaz!=null?R(a.gaz):`${x(n.gaz_kwh??0)} kWh`}</b>`:o`<b class="k">une fois la journée finie</b>`}</p>`:d}
     ${C}${A?o`<span class="k">${A}</span>`:d}</div></div>
   ${c?this._gasNow(t):d}${this._week(t)}${this._dailyEnergies(t)}</section>`}_gasNow(e){let t=e.maintenant.gaz_kw,n=e.maintenant.gaz_pieces??[];return t==null?d:o`<div class="csplit gnow"><p><i class="sw gz"></i><span>Gaz en ce moment</span><b>${t>0?`${x(t)} kW`:"chaudi\xE8re \xE0 l\u2019arr\xEAt"}</b></p>
   ${n.map(a=>o`<p class="r"><span>${a.nom}</span><b>${x(a.kw)} kW</b></p>`)}
   ${t>0?o`<span class="k">${n.length?"Partag\xE9 entre les pi\xE8ces qui chauffent, selon leurs radiateurs : une estimation.":"Aucune pi\xE8ce ne chauffe : l\u2019eau chaude, ou la chaudi\xE8re seule."}</span>`:d}</div>`}_week(e){let t=e.jours.slice(-7);if(t.length<2)return d;let{euros:n,el:a,gr:s,gz:c,all:l,fmt:p}=kn(t),h=e.hier_meme_heure,u=h&&h.base==="eur"===n?h.valeur:null,g=Math.max(.01,u??0,...t.map(l)),f=t.length,_=t.reduce((v,b)=>v+l(b),0),k=t.slice(0,-1).filter(v=>!v.gaz_inconnu),w=k.length?k.reduce((v,b)=>v+l(b),0)/k.length:null,A=t.some(v=>c(v)>0),C=(v,b)=>b===f-1?"auj.":_n[new Date(v+"T12:00").getDay()];return o`<div class="week" role="img" aria-label=${`${f} jours : ${p(_)}`}>
   <div class="wh"><b>${f} derniers jours · ${p(_)}</b>${w!=null?o`<span class="k">moyenne ${p(w)} par jour</span>`:d}</div>
   <div class="wcols" style=${`--n:${f}`}>${t.map((v,b)=>{let $=l(v),q=b===f-1;return o`<div class=${q?"today":""}><span class="wv">${v.gaz_inconnu&&!$?"\u2014":p($)}</span>
     <span class="wbar">${q&&u!=null?o`<i class="ymark" style=${`bottom:${(u/g*100).toFixed(1)}%`} title=${`Hier \xE0 la m\xEAme heure : ${p(u)}`}></i>`:d}
      <span class="wfill" style=${`height:${Math.max(2,Math.round($/g*100))}%`}>${c(v)>0?o`<i class="gz" style=${`flex:${c(v)}`}></i>`:d}${s(v)>0?o`<i class="st" style=${`flex:${s(v)}`}></i>`:d}${a(v)>0?o`<i class="el" style=${`flex:${a(v)}`}></i>`:d}</span></span>
     <span class="wd">${C(v.jour,b)}</span></div>`})}</div>
   <div class="mlegend">${A?o`<span><i class="sw gz"></i>gaz</span>`:d}${t.some(v=>s(v)>0)?o`<span><i class="sw st"></i>granulés</span>`:d}${!A||t.some(v=>a(v)>0)?o`<span><i class="sw el"></i>électrique</span>`:d}
    ${u!=null?o`<span><i class="sw ym"></i>hier à la même heure (${p(u)})</span>`:d}</div></div>`}_todo(e){let t=e.bilan;if(!t)return d;let n=(t.conseils.semaine??[]).slice(0,2);return o`<section class="hsec todo"><span class="nw-label">Quelque chose à faire ?</span>
   ${n.length?n.map(a=>o`<div class="gtip"><span class="gain">${a.gain_mois!=null?`\u2248 ${R(a.gain_mois)}/mois`:"confort"}</span>
    <p><b>${a.titre}.</b> ${a.texte}</p></div>`):o`<p class="fine">Rien à faire, tout va bien.</p>`}</section>`}_dailyEnergies(e){let t=e?.energies;if(!t)return d;let n=(c,l,p)=>(c.etat==="pret"||c.etat==="prise")&&c.semaine&&c.semaine.jours?o`<span><i class=${"sw "+l}></i><b>${p}</b> · environ ${x(c.semaine.kwh/c.semaine.jours,0)} kWh par jour pour chauffer (${c.etat==="prise"?"mesur\xE9":"estim\xE9"})</span>`:d,a=n(t.gaz,"gz","Gaz"),s=n(t.electricite,"el",t.electricite.etat==="prise"?"\xC9lectricit\xE9 du chauffage":"\xC9lectricit\xE9 due au froid");return a===d&&s===d?d:o`<div class="wholines daily">${a}${s}</div>`}_houseRoom(e){return o`<button class="room" role="listitem" @click=${()=>this._open("pieces/"+e.id)}><span class="n">${e.nom}</span>
   ${this._chip(e.badge)}
   <span class="t">${e.temperature!=null?x(e.temperature):"\u2014"}${e.consigne!=null?o` <small>/ ${x(e.consigne)}</small>`:d}${this._slope(e)}</span></button>`}_slope(e){let t=e.pente;if(t==null||!Number.isFinite(t))return d;let n=Math.abs(t)<.05,a=n?"":t>0?"up":"down";return o`<span class=${"slope "+a} title="Pente du thermostat : ce que la pièce gagne ou perd en une heure">${n?"\u2192 stable":`${t>0?"\u2197 +":"\u2198 \u2212"}${x(Math.abs(t),1)} \xB0C/h`}</span>`}_report(e,t){let n=t.bilan;if(!n)return d;let a=this._tab("bilan",Ke),s=n.maison[a];if(!s)return d;let c=s.tuiles,l=s.note,p=s.qui,h=c.cout,u=c.confort,g=c.reglages,f=T=>(T??[]).slice(0,3).map(P=>`${P.nom} ${B(P.h*60)}`).join(", "),_=(T,P,V,Z)=>o`<div class="gtile"><div class="gh"><span class="k">${T}</span>${P?.lettre?o`<span class=${"lt lt-"+P.lettre}>${P.lettre}</span>`:d}</div>
    <b>${V}</b><span class="k">${Z}</span></div>`,k={jour:"la veille",semaine:"la semaine d\u2019avant",mois:"les 30 jours d\u2019avant"}[a]??"avant",w=h.vs_avant,A=u.froid_h??0,C=g.trop_h??0,v=g.fenetre_min??0,b=p?.poele_h,$=p?.radiateurs_h??0,q=[l?`${l.lettre} \xB7 ${l.note}/100`:"",jn[a],h.eur!=null?R(h.eur):"",A?"":"aucune pi\xE8ce trop froide"].filter(Boolean).join(" \xB7 ");return this._drawer("bilan","Bilan",q,!1,()=>o`${this._tabbar("bilan",Ke,"P\xE9riode du bilan")}
   ${l?o`<div class="overall"><span class=${"lt big lt-"+l.lettre}>${l.lettre}</span><b class="n">${l.note}<small> / 100 · ${l.mot}</small></b></div>`:o`<p class="note">${n.jours<7?`La note vient apr\xE8s une semaine de chauffe (${n.jours} jour${n.jours>1?"s":""} connu${n.jours>1?"s":""}).`:"Pas encore assez de chiffres pour noter la maison."}</p>`}
   <div class="gtiles">
    ${_("Ce que \xE7a a co\xFBt\xE9",h,h.eur!=null?R(h.eur):"pas encore",w!=null?w===0?`comme ${k}, \xE0 froid \xE9gal.`:`${Math.abs(w)} % de ${w<0?"moins":"plus"} que ${k}, \xE0 froid \xE9gal.`:h.eur!=null?"":"prix du kWh \xE0 donner dans R\xE9glages.")}
    ${p?_("Qui a chauff\xE9",null,b!=null?`po\xEAle ${B(b*60)}`:`${B($*60)}`,b!=null?`radiateurs ${B($*60)}, pi\xE8ces additionn\xE9es.`:f(p.pieces)||"aucun radiateur."):d}
    ${_("Trop froid",u,u.valeur==null?"pas encore":A?B(A*60):"jamais",A?f(u.pieces):"aucune pi\xE8ce \xE0 plus de 0,5 \xB0C sous sa consigne.")}
    ${_(e.poele?"Radiateurs pour rien":"Chauff\xE9 pour rien",g,g.valeur==null?"pas encore":C?B(C*60):"jamais",[C?`${f(g.pieces)}, d\xE9j\xE0 \xE0 1 \xB0C de trop`:"",v?`${B(v)} fen\xEAtre ouverte`:""].filter(Boolean).join(" ; ")||"aucune pi\xE8ce chauff\xE9e au-dessus de sa consigne.")}
   </div>`,"hfold report")}_roomNote(e,t){let n=this._fig?.bilan?.pieces[e.id]?.semaine,a=n?.note;return a?o`<button class=${"gnote lt-"+a.lettre} aria-label=${`Note de la pi\xE8ce : ${a.lettre}, ${a.note} sur 100. Ouvrir son bilan`} title=${`${a.mot} : ${a.note} / 100 sur 7 jours`}
   @click=${s=>{s.stopPropagation(),this._tabs={...this._tabs,piece:"bilan"},this._drawers=t?{...this._drawers,carte:!0}:{...this._drawers,piece:!0}}}>${a.lettre}<small>${a.note}</small></button>`:d}_roomReport(e){let t=this._fig?.bilan,n=t?.pieces[e.id];if(!n)return o`<p class="note">Le bilan de la pièce arrive après une semaine de chauffe.</p>`;let a=this._tab("bilanp",Ke),s=n[a],c=s.tuiles,l=s.note,p=(k,w,A,C)=>{let v=c[k];return o`<div class="gtile"><div class="gh"><span class="k">${w}</span>${v?.lettre?o`<span class=${"lt lt-"+v.lettre}>${v.lettre}</span>`:d}</div>
    <b>${A??"pas encore"}</b><span class="k">${C}</span></div>`},h=c.confort,u=c.montee,g=c.reglages,f=c.cout,_=(t.conseils.semaine??[]).filter(k=>k.piece===e.id).length;return o`${this._tabbar("bilanp",Ke,"P\xE9riode du bilan de la pi\xE8ce")}
   ${l?o`<div class="overall small"><span class=${"lt big lt-"+l.lettre}>${l.lettre}</span><b class="n">${l.note}<small> / 100 · ${l.mot} · ${jn[a]}</small></b></div>`:d}
   <div class="gtiles">
    ${p("confort","Consigne tenue",h.valeur!=null?`${h.valeur} %`:null,h.froid?`sous la consigne surtout ${h.froid}.`:"du temps \xE0 0,5 \xB0C pr\xE8s.")}
    ${p("montee","Mise en chauffe",u.valeur!=null?`${B(u.valeur)} pour +1 \xB0C`:null,u.source==="ihp"?"appris par Intelligent Heating Pilot.":u.source==="pente"?"d\u2019apr\xE8s la pente du thermostat, sur 14 jours.":"en pleine chauffe, sur 14 jours.")}
    ${p("reglages","Chauffe pour rien",g.valeur!=null?`${g.valeur} / 100`:null,g.valeur!=null?[g.trop_min!=null?`${B(g.trop_min)} de chauffe au-dessus de la consigne`:g.trop_h?`${g.trop_h} h au-dessus de la consigne`:"",g.fenetre_min?`${B(g.fenetre_min)} fen\xEAtre ouverte`:""].filter(Boolean).join(", ")||"rien de chauff\xE9 pour rien.":"trop chaud, fen\xEAtre ouverte.")}
    ${p("cout","Co\xFBt",f.eur!=null?R(f.eur):null,f.eur_dj!=null?`${x(f.eur_dj,2)} \u20AC par degr\xE9-jour, estim\xE9 d\u2019apr\xE8s son temps de chauffe.`:"sa part du chauffage, avec les prix.")}
   </div>
   ${s.pourquoi?o`<p class="note left"><b>Ce qui coûte des points :</b> ${s.pourquoi}</p>`:d}
   ${_?o`<p class="callout">${_} conseil${_>1?"s":""} pour cette pièce sur la carte maison.</p>`:d}`}_houseFold(e,t){let n=t.maison,a=n.saison,s=t.bilan?.maison.semaine?.tuiles,c=s?.isolation,l=s?.inertie,p=l?.valeur!=null?l.valeur:n.inertie&&n.inertie.a_15>0?1/n.inertie.a_15:null,h=p==null?null:o`<p>${p>=6?"Elle garde bien sa chaleur.":p>=3?"Elle garde sa chaleur moyennement.":"Elle perd vite sa chaleur."}
   Sans chauffage, elle perd 1 °C en <b>${B(p*60)}</b>.${p>=3?" Couper 2 ou 3 heures en journ\xE9e ne se sent presque pas.":""}</p>`,u=!!a?.gaz_kwh&&!a?.poele_kwh,g=!a||!e.poele&&!u?null:o`<p>${u?"Le gaz":"Le po\xEAle"} fait <b>${u?a.pct_gaz:a.pct_poele} %</b> de la chaleur depuis le début de la saison, ${u?"l\u2019\xE9lectricit\xE9":"les radiateurs"} le reste.</p>`,f=c?.w_par_degre,_=f==null?null:o`<p>Ses murs et fenêtres${c?.lettre?o` : <span class=${"lt lt-"+c.lettre}>${c.lettre}</span>`:""}. Elle perd <b>${x(f,0)} W</b> par degré d’écart avec dehors.</p>`,k=t.fiche,w=k?.isolation,A=k?.inertie,C=k?.chauffage?.principal,v=w?o`<p>Pour ${w.logement}, on attend environ <b>${x(w.w_m2,1)} W</b> par m² et par degré ; la vôtre perd <b>${x(w.mesure,1)}</b>,
   ${w.verdict==="mieux"?"mieux que la moyenne":w.verdict==="moins bien"?"plus que la moyenne":"dans la moyenne"}. <span class="k">Repère approximatif, tiré de la fiche Ma maison.</span></p>`:null,b=A&&p!=null?o`<p>Avec des murs ${A.murs==="lourds"?"lourds":"l\xE9gers"}, on attend environ <b>${B(A.repere_h*60)}</b> pour perdre 1 °C ;
   la vôtre en met ${B(p*60)}.</p>`:null,$=k?.dpe,q=$?o`<p>Votre DPE dit <span class=${"lt lt-"+$.dpe}>${$.dpe}</span> ; pour le chauffage seul, ce que Hestia mesure ${$.verdict==="comme"?"dit la m\xEAme chose":o`ressemble plutôt à <span class=${"lt lt-"+$.mesure}>${$.mesure}</span>`}.
   <span class="k">${$.verdict==="mieux"?"Un DPE compte aussi l\u2019eau chaude et se calcule sur une maison type : il est souvent plus s\xE9v\xE8re.":$.verdict==="moins bien"?"La maison consomme plus que son DPE ne le pr\xE9voit : r\xE9glages, ventilation ou travaux \xE0 revoir.":""}</span></p>`:null,T=C?o`<p>D’après la fiche Ma maison, elle est surtout chauffée par <b>${C.texte}</b>, que Hestia ne mesure pas.</p>`:null,P=[h,b,g,_,v,q,T].filter(Boolean);return this._drawer("maison","Votre maison","ce qui ne change pas d\u2019un jour \xE0 l\u2019autre",!1,()=>P.length?o`<div class="house-says">${P}</div>`:o`<p class="note">${t.apprend?"Hestia relit les jours pass\xE9s de la maison\u2026":"Il faut encore quelques jours de chauffe pour la conna\xEEtre."}</p>`,"hfold")}_monthFold(e){let t=e.jours;if(!t.length)return d;let{euros:n,el:a,gr:s,gz:c,all:l,fmt:p}=kn(t),h=t.reduce((b,$)=>b+a($),0),u=t.reduce((b,$)=>b+s($),0),g=t.reduce((b,$)=>b+c($),0),f=Math.max(.01,...t.map(l)),_=g?`${p(h+u+g)}${h||u?` \xB7 ${p(g)} gaz${h?` \xB7 ${p(h)} \xE9lectrique`:""}${u?` \xB7 ${p(u)} granul\xE9s`:""}`:""}`:`${p(h+u)}${u?` \xB7 ${p(h)} \xE9lectrique \xB7 ${p(u)} granul\xE9s`:""}`,k=t.map(b=>b.dj),w=Math.max(1,...k.map(b=>b??0)),A=t.length,v=k.map((b,$)=>b==null?null:`${(($+.5)/A*100).toFixed(2)},${(100-b/w*92).toFixed(2)}`).filter(Boolean).join(" ");return this._drawer("mois",`${A} dernier${A>1?"s":""} jour${A>1?"s":""}`,_,!1,()=>o`<div class="month" role="img" aria-label=${`${A} jours : ${_}`}>
   <div class="mcols" style=${`--n:${A}`}>${t.map((b,$)=>o`<span class=${$===A-1?"today":""} title=${`${b.jour.slice(8)}/${b.jour.slice(5,7)} : ${b.gaz_inconnu&&!l(b)?"gaz pas encore compt\xE9":p(l(b))}${b.dehors!=null?`, ${x(b.dehors)} \xB0C dehors`:""}`}
     style=${`height:${Math.round(l(b)/f*100)}%`}>${c(b)>0?o`<i class="gz" style=${`flex:${c(b)}`}></i>`:d}${s(b)>0?o`<i class="st" style=${`flex:${s(b)}`}></i>`:d}${a(b)>0?o`<i class="el" style=${`flex:${a(b)}`}></i>`:d}</span>`)}
    ${v?j`<svg class="cold" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=${v} fill="none" vector-effect="non-scaling-stroke"></polyline></svg>`:d}</div>
   <div class="mlegend">${g?o`<span><i class="sw gz"></i>gaz</span>`:d}${u?o`<span><i class="sw st"></i>granulés</span>`:d}${!g||h?o`<span><i class="sw el"></i>électrique</span>`:d}<span><i class="sw cold"></i>froid dehors</span></div>
   ${n?d:o`<p class="note">En kWh de chaleur : sans le prix de chaque jour, les euros ne sont pas comptés.</p>`}</div>`,"hfold")}_window(e){let t=this._day,n=e.planning.maintenant_min;return{d:t,series:t?.series??{},span:{start:t?.debut_min??n,length:t?.fenetre_min??1440,now:n}}}_picker(){return{pick:this._pin??this._hover,pin:this._pin,last:this._last,onHover:e=>{e!=null&&(this._last=e),this._hover=e},onPin:e=>{e!=null&&(this._last=e),this._pin=e}}}_range(e){let t=n=>`${n%24} h`;return e.current?`${t(e.k)} \u2013 maintenant`:e.ahead?`${t(e.k)} \u2013 ${t(e.k+1)} \xB7 \xE0 venir`:`${e.yesterday?"hier, ":""}${t(e.k)} \u2013 ${t(e.k+1)}`}_ahead(e,t){return{range:this._range(e),value:e.ton?Ca[e.ton]??Se(e.ton):"Rien de pr\xE9vu",word:!0,lines:[`hier : ${e.temp!=null?`${x(e.temp)}\xB0`:"\u2014"}`,t??""]}}_past(e,t){let n=t.filter(a=>!!a);return{range:this._range(e),value:e.temp!=null?`${x(e.temp)}\xB0`:"\u2014",lines:[n[0]??"",n[1]??""]}}_plan(e){return e.ton?`${Ve[e.ton]??e.ton} au planning`:null}_next(e,t){let n=Ue(e.a,t.planning.jour);return`${e.texte} ${n.startsWith("demain")?n:"\xE0 "+n}`}_soon(e){return e&&Date.parse(e.a)-Date.now()<864e5?e:null}_tile(e,t,n=""){return o`<div class="tile"><b class="v">${e}${n?o`<small class="u">${n}</small>`:d}</b><span class="k">${t}</span></div>`}_bars(e,t,n,a,s){let c=Math.max(0,...e.map(w=>w.valeur??0)),l=e.length-1,p=72,h=e.slice(0,-1).map(w=>w.valeur).filter(w=>w!=null),u=h.length>1?h.reduce((w,A)=>w+A,0)/h.length:null,g=!!s?.some(w=>w&&w.total!=null&&((w.hc??0)>0||(w.base??0)>0)),f=Cn.filter(w=>s?.some(A=>(A?.[w]??0)>0)),_=(w,A)=>{let C=c&&w.valeur?Math.max(4,Math.round(w.valeur/c*p)):0,v=s?.[A];return!g||!v||v.total==null||!v.total?o`<span class=${A===l?"today":""} style=${`height:${C}px`}></span>`:o`<span class=${"stack"+(A===l?" today":"")} style=${`height:${C}px`}>${f.map(b=>o`<i class=${b} style=${`flex:${v[b]??0}`}></i>`)}</span>`},k=g?f.map(w=>[w,jt[w]]):[["past","jours pass\xE9s"],["today","aujourd\u2019hui, jusqu\u2019\xE0 maintenant"]];return o`<div class="bars" role="img" aria-label=${n} style=${`--n:${e.length}`}>
   <div class="bhead"><b>${a}</b>${u!=null?o`<span>moyenne ${t(u)}</span>`:d}</div>
   <div class="cols">${e.map(_)}${u!=null&&c?o`<em class="avg" style=${`bottom:${Math.round(u/c*p)}px`}></em>`:d}</div>
   ${e.length<=7?o`<div class="vals">${e.map((w,A)=>o`<span class=${A===l?"today":""}>${w.valeur!=null?t(w.valeur):"\u2014"}</span>`)}</div>`:d}
   <div class="days">${e.map((w,A)=>o`<span>${A===l?"auj.":_n[Ie(w.jour).getDay()]}</span>`)}</div>
   <div class="blegend">${k.map(([w,A])=>o`<span><i class=${"sw "+w}></i>${A}</span>`)}${u!=null?o`<span><i class="sw mean"></i>moyenne</span>`:d}</div></div>`}_dayList(e,t){return e.map(n=>`${Ct[Ie(n.jour).getDay()]} ${n.valeur!=null?t(n.valeur):"\u2014"}`).join(", ")}_stove(e){let t=e.poele;if(!t)return o`<div class="head"><h2 class="nw-title">${this._config.name||"Po\xEAle"}</h2></div><p class="empty">Aucun poêle trouvé.</p>`;let n=e.pieces.find(S=>S.poele),{d:a,series:s,span:c}=this._window(e),l=vn(t),p=t.flamme_max||5,h=t.en_feu?t.flamme??0:0,u=e.planning.lignes.find(S=>S.id==="poele"),g=u?.segments??[],f=[...new Set(g.map(S=>S.ton))],_=s.flamme??[],k=this._soon(n?.prochain),w=t.en_feu&&k&&(k.ton==="hors_gel"||k.ton==="arret")?k:null,A=[],C=n?.temperature??null,v=n?n.nom:"la pi\xE8ce",b=t.etat==="alarme"?"alarme":t.en_feu&&h?`flamme ${h} sur ${p}`:At[t.etat]??t.etat,$=t.etat==="alarme"?"en alarme":t.en_feu?t.consigne!=null?`consigne ${x(t.consigne)}\xB0`:`flamme ${h}`:t.etat==="eteint"?"po\xEAle \xE9teint":At[t.etat]??"",q=ee(_,0,c.length),T=ee(s.consigne??[],0,c.length),P=new Map;T.forEach(([,S],O)=>{S!=null&&(q[O][1]??0)>0&&P.set(S,(P.get(S)??0)+1)});let V=T.map(([S,O],K)=>[S,O!=null&&((q[K][1]??0)>0||(P.get(O)??0)>=3)?O:null]),Z=a?.energie?.unite==="kg"?a.energie.heures:[],Y=t.conso?.prix_kg??null,pe={temp:s.temperature??[],heat:_.map(([S,O])=>[S,O==null?null:O/p]),level:_,sets:V,energy:Z},de=bt(c,g,pe),G=xt({span:c,segments:g,series:pe,hours:de,kind:"flame",max:p,marks:A,say:S=>{let O=S.burn==null||S.burn<.05;if(S.ahead)return this._ahead(S,S.burn==null?null:O?"po\xEAle \xE9teint":`flamme ${x(S.level??0,0)}`);let K=S.energy!=null?`${x(S.energy,2)} kg${Y!=null?` \xB7 ${R(S.energy*Y)}`:""}`:null;if(O)return this._past(S,["po\xEAle \xE9teint",this._plan(S)]);let W=Math.round((S.burn??0)*(S.to-S.from)/5)*5;return this._past(S,[`flamme ${x(S.level??0,0)}${(S.burn??0)<.95?` \xB7 ${W} min`:` sur ${p}`}`,K,S.set!=null?`consigne ${x(S.set)}\xB0`:null,this._plan(S)])},...this._picker(),tight:!!this._config.compacte,label:`Horloge du jour : ${v} \xE0 ${F(C)}, po\xEAle ${b}${w?`, arr\xEAt pr\xE9vu \xE0 ${Ye(w.a)}`:""}.`},this._config.compacte?kt(C,t.en_feu?t.consigne??null:null):_t(We(h,p,t.en_feu),C!=null?`${x(C)}\xB0`:"\u2014",$)),Q=this._why(t,n,l,h);if(this._config.compacte)return this._compact({tone:this._stoveTone(t),title:this._config.name||t.nom,say:t.phrase??(Q?{texte:Q}:null),ticker:this._ask(t,!0)??this._ticker(t,!0),pill:this._artPill(We(h,p,t.en_feu),t.etat==="alarme"?"alert":t.en_feu?"stove":"off",`Po\xEAle : ${b}`,t.etat==="alarme"?"alarme":t.en_feu&&h?`${h}/${p}`:""),clock:G,side:this._stoveButtons(t,!0),legend:this._legend(f,"temp\xE9rature",!0,"flame",p,!0),body:()=>o`${this._fireDrawer(e,t,n)}${this._pelletDrawer(e,t)}${this._foot("poele","Ouvrir les r\xE9glages du po\xEAle","R\xE9glages du po\xEAle")}`});let Je=this._stoveMood(t),Ee=t.phrase?.texte??(Q||(At[t.etat]??""));return o`<div class="top">
   ${this._crest(Je,this._config.name||t.nom,o`<span class=${"pill "+(t.etat==="alarme"?"alert":t.en_feu?"stove":"off")}>${b}</span>`,t.etat==="alarme"||t.alarme?"Po\xEAle en alarme":t.conso?.brasier?.a_nettoyer?"Brasier":t.en_feu?"Le po\xEAle chauffe":`Po\xEAle \xE0 granul\xE9s${t.modele?` \xB7 ${t.modele}`:""}`,Ee,t.phrase&&Q&&Q!==Ee?Q:"")}
   ${G}
   ${this._legend(f,(s.temperature??[]).length?`temp\xE9rature du ${v.toLowerCase()}`:null,V.some(S=>S[1]!=null),"flame",p)}
   ${this._stoveButtons(t)}
   ${this._ask(t)}
   ${this._ticker(t)}
  </div>
  ${this._fireDrawer(e,t,n)}
  ${this._pelletDrawer(e,t)}
  ${this._foot("poele","Ouvrir les r\xE9glages du po\xEAle","R\xE9glages du po\xEAle")}`}_legend(e,t,n,a,s=5,c=!1){let l=()=>o`<i class=${"sw blocks "+a}>${Array.from({length:3},(p,h)=>o`<b style=${`--p:${Math.round(h/2*100)}%`}></b>`)}</i>`;return c?o`<div class="legend mini"><div>${e.map(p=>o`<span><i class=${"sw t-"+p}></i>${Ve[p]??p}</span>`)}</div>
   <div>${t?o`<span><i class="sw line"></i>${t}</span>`:d}${n?o`<span><i class="sw set"></i>consigne</span>`:d}</div>
   <div>${a?o`<span>${l()}${a==="flame"?"un pav\xE9 par palier":"un pav\xE9 : 20 % de chauffe"}</span>`:d}</div></div>`:o`<div class="legend">${e.map(p=>o`<span><i class=${"sw t-"+p}></i>${Ve[p]??p}</span>`)}
   ${t?o`<span><i class="sw line"></i>${t}</span>`:d}${n?o`<span><i class="sw set"></i>consigne</span>`:d}
   ${a?o`<span>${l()}${a==="flame"?`flamme : un pav\xE9 par palier, ${s} au plus`:"temps de chauffe : un pav\xE9 par 20 % de l\u2019heure"}</span>`:d}</div>`}_announces(e){let t=[];(e.etat==="alarme"||e.alarme)&&t.push({cle:"alarme",label:"Alarme du po\xEAle",icone:"mdi:alert-octagon",ton:"alert",texte:e.alarme_texte?`Le po\xEAle est en alarme : ${e.alarme_texte}.`:"Le po\xEAle est en alarme."});for(let a of e.soucis??[]){let[s,c]=za[a.sujet]??["Souci","mdi:alert-circle-outline"];t.push({cle:a.sujet,label:s,icone:c,ton:"act",texte:a.texte})}return e.conso?.brasier?.a_nettoyer&&t.push({cle:"brasier",label:"Brasier",icone:"mdi:broom",ton:"act",texte:"Brasier \xE0 nettoyer : appuyez sur \xAB J\u2019ai nettoy\xE9 \xBB une fois fait."}),t}_ask(e,t=!1){let n=e.pilote?.mode==="entier"?e.pilote.conduite?.question:null;if(!n||n.sujet!=="saison"&&n.sujet!=="flamme1")return null;let a=n.sujet==="flamme1",s=a?"Passer en flamme 1 ?":"Allumer le po\xEAle ?",c=this._busy==="oui"||this._busy==="non",l=!!e.copie,p=u=>()=>void this._press(u,()=>this._hass.callWS({type:"hestia_heating/repondre",reponse:u})),h=o`<span class="ask-btns" @click=${u=>u.stopPropagation()}>
   <button class="btn yes" ?disabled=${c||l} @click=${p("oui")}>${t?"Oui":a?"Oui, flamme 1":"Oui, allumer"}</button>
   <button class="btn" ?disabled=${c||l} @click=${p("non")}>Non</button></span>`;return t?o`<span class="ask line"><b>${s}</b>${h}</span>`:o`<div class="annonces act ask"><b>${s} Hestia vous demande</b>
   <p>${a?e.pilote?.texte??"":n.texte}</p>
   ${n.reste_min!=null?o`<small>${a?`Sans r\xE9ponse dans ${n.reste_min} min, le po\xEAle reste en flamme 2.`:`Sans r\xE9ponse dans ${n.reste_min} min, Hestia garde le boost et surveille la pi\xE8ce.`}</small>`:d}
   ${h}</div>`}_ticker(e,t=!1){let n=this._announces(e);return n.length?t?o`<hestia-heating-ticker line .points=${n}></hestia-heating-ticker>`:o`<div class=${"annonces "+(n.some(a=>a.ton==="alert")?"alert":"act")}><hestia-heating-ticker .points=${n}></hestia-heating-ticker></div>`:null}_why(e,t,n,a){if(e.etat==="alarme")return e.phrase?"":`Le po\xEAle est en alarme${e.alarme_texte?` : ${e.alarme_texte}`:""}.`;if(n&&e.pilote?.texte)return e.pilote.texte;let s=e.depuis?` depuis ${ge(new Date(e.depuis))}`:"",c=e.en_feu&&a?`Flamme ${a}.${t&&t.temperature!=null?` ${t.nom} : ${F(t.temperature)}${e.consigne!=null?`, consigne ${F(e.consigne)}`:""}.`:""}`:`${{eteint:"Po\xEAle \xE9teint",allumage:"Le po\xEAle s\u2019allume",chauffe:"En chauffe",nettoyage:"Le po\xEAle se nettoie",extinction:"Le po\xEAle s\u2019\xE9teint"}[e.etat]??"Le po\xEAle ne dit pas son \xE9tat"}${s}.`;return(e.pilote&&!n?"Flamme \xE0 la main : Hestia ne la change pas. ":"")+c}_stoveButtons(e,t=!1){let n=e.allume??(e.en_feu||e.etat==="allumage"),a=e.boutons?.[n?"eteindre":"allumer"],s=e.conso?.brasier,c=!n&&!!s?.a_nettoyer,l=this._confirm,p=n?null:e.securite,h=!!p?.alarme,u=!!e.copie||c||h,g=e.copie?"Po\xEAle recopi\xE9 d\u2019une autre maison : rien ne lui est envoy\xE9.":c?"Brasier \xE0 nettoyer : appuyez d\u2019abord sur \xAB J\u2019ai nettoy\xE9 \xBB.":h?"Le po\xEAle est encore en alarme : acquittez-la sur le po\xEAle.":"",f=n?"\xC9teindre":c?"Nettoyer avant d\u2019allumer":h?t?"Alarme \xE0 acquitter":"Acquitter l\u2019alarme sur le po\xEAle":p?t?"Lever la s\xE9curit\xE9":"Lever la s\xE9curit\xE9 et allumer":"Allumer";return o`<div class="btns" @click=${_=>_.stopPropagation()}>
   ${a?o`<button class=${"btn"+(l==="power"?" ask":"")+(p&&!c?" safety":"")} ?disabled=${u||this._busy==="power"} title=${g||(p?.texte??"")}
     @click=${()=>this._press("power",()=>this._power(e,n,a),!0)}>${p&&!c?Ha:Ta}${l==="power"?n?"Vraiment \xE9teindre ?":p?"Vraiment lever ?":"Vraiment allumer ?":f}</button>`:d}
   ${s?o`<button class=${"btn pot"+(s.a_nettoyer?" due":s.bientot?" soon":"")+(l==="clean"?" ask":"")} ?disabled=${this._busy==="clean"}
     style=${`--fill:${this._potFill(s)}%`} aria-label=${`${this._potWord(s)}. J\u2019ai nettoy\xE9 le brasier`} title=${s.texte}
     @click=${()=>this._press("clean",()=>this._hass.callWS({type:"hestia_heating/brasier_nettoye"}),!0)}>${Da}<span class="pot-say"><b>${t?this._potWord(s,!1):this._potWord(s)}</b>
     <small>${l==="clean"?"Remettre \xE0 z\xE9ro ?":t&&this._potWhen(s)?`J\u2019ai nettoy\xE9 \xB7 ${this._potWhen(s).replace("nettoyage ","")}`:"J\u2019ai nettoy\xE9"}</small></span></button>`:d}
  </div>
  ${p&&!t?o`<p class="note bad safety"><b>Sécurité de Hestia</b> ${p.texte}</p>`:d}
  ${this._powerNote(n)?o`<p class="note bad">${this._powerNote(n)}</p>`:d}`}_potFill(e){return e.a_nettoyer?100:e.kg!=null&&e.seuil_kg?Math.max(0,Math.min(100,Math.round(e.kg/e.seuil_kg*100))):0}_potWord(e,t=!0){if(e.a_nettoyer)return"Brasier \xE0 nettoyer";if(e.kg==null)return"Brasier pas encore compt\xE9";let n=this._potFill(e),a=this._potWhen(e);return`${n<5?"Brasier propre":`Brasier rempli \xE0 ${n} %`}${a&&t?` \xB7 ${a}`:""}`}_potWhen(e){return e.jours==null?"":e.jours<1?"nettoyage aujourd\u2019hui":e.jours<1.5?"nettoyage demain":`nettoyage dans ${x(e.jours,0)} jours`}_fireDrawer(e,t,n){let a=t.conso,s=t.en_feu&&a?.debit_kg_h?a.debit_kg_h:null,c=s&&a?.cout_heure!=null?`${R(a.cout_heure)} de l\u2019heure`:null,l=[t.fumees!=null?`fum\xE9es ${x(t.fumees,0)} \xB0C`:null,s?`${x(s,2)} kg/h`:t.en_feu?null:"\xE0 l\u2019arr\xEAt",c].filter(Boolean).join(" \xB7 ");return this._drawer("feu","Le feu et les r\xE9glages",l,!this._config.compacte,()=>{let p=!!t.copie,h=t.flamme_basse,u=t.prise_switch,g=this._soon(n?.prochain),f=[h?o`<button class=${"chip"+(h.on?" on stove":"")} aria-pressed=${h.on?"true":"false"} ?disabled=${p||this._busy==="low"} title=${h.nom}
      @click=${()=>this._press("low",()=>this._hass.callService(h.entity_id.split(".")[0],h.on?"turn_off":"turn_on",{entity_id:h.entity_id}))}><i class="dot"></i>Flamme réduite</button>`:null,u?o`<button class=${"chip"+(u.on?" on calm":"")} ?disabled=${p} title="Ouvrir la prise"
      @click=${()=>this._more(u.entity_id)}><i class="dot"></i>${u.on?"Prise allum\xE9e":u.on===!1?"Prise coup\xE9e":"Prise"}</button>`:null].filter(Boolean),_=[g?o`<div class="row">${Oa}<span><b>Planning.</b> ${n?.planning?`${Se(n.planning)} maintenant, puis `:"Ensuite : "}${this._next(g,e)}.</span></div>`:null,n?.appoint!=null?o`<div class="row cold">${Fa}<span><b>Radiateur d’appoint.</b> Réglé à ${F(n.appoint)} : il prend le relais si le poêle ne suffit pas.</span></div>`:null].filter(Boolean);return o`<div class="tiles">${this._tile(n?.temperature!=null?x(n.temperature):"\u2014",`${n?n.nom.toLowerCase():"pi\xE8ce"}, \xB0C`,t.consigne!=null?`\u2192 ${x(t.consigne)}`:"")}
     ${this._tile(t.fumees!=null?x(t.fumees,0):"\u2014","fum\xE9es","\xB0C")}${this._tile(s?x(s,2):"\u2014",c??"granul\xE9s","kg/h")}</div>
    ${this._controls(t)}
    ${f.length?o`<div class="chips">${f}</div>`:d}${_.length?o`<div class="rows boxed">${_}</div>`:d}`},"fire")}_controls(e){let t=!!e.copie,n=e.entites??{},a=vn(e),s=!!this._busy,c=e.flamme_min??1,l=e.flamme_max||5,p=e.flamme_reglee,h=$=>this._hass.callWS({type:"hestia_heating/set_settings",reglages:$}),u=$=>this._press("flame",async()=>{a&&await this._hass.callWS({type:"hestia_heating/gestion_auto",actif:!1}),await this._hass.callService("number","set_value",{entity_id:n.flamme,value:$})}),g=e.ventilation_niveaux??[],f=e.ventilation_choix??"auto",_=e.ventilation,k=()=>this._press("fan",async()=>{if(await h({pilote_ventilation:"auto"}),_&&_.toLowerCase()!=="auto"){let $=this._hass.states?.[n.ventilation]?.attributes.fan_modes;await this._hass.callService("climate","set_fan_mode",{entity_id:n.ventilation,fan_mode:($??[]).find(q=>String(q).toLowerCase()==="auto")??"AUTO"})}}),w=$=>this._press("fan",async()=>{f!=="manuel"&&await h({pilote_ventilation:"manuel"}),await this._hass.callService("climate","set_fan_mode",{entity_id:n.ventilation,fan_mode:$})}),A=e.eco_stop,C=e.eco_stop_delai??5,v=A?`Le po\xEAle s\u2019\xE9teint seul si sa sonde reste ${x(C,0)} min au-dessus de ${e.consigne_poele!=null?`${x(e.consigne_poele)} \xB0C`:"sa consigne"}${e.air!=null?` (elle lit ${x(e.air)} \xB0C)`:""}, m\xEAme sans Home Assistant.`:"Le po\xEAle ne s\u2019\xE9teint jamais seul : il descend \xE0 la flamme 1 et continue de br\xFBler.",b=($,q,T,P=!1)=>o`<button class=${"seg"+($?" on":"")} aria-pressed=${$?"true":"false"} ?disabled=${t||s||P} @click=${T}>${q}</button>`;return o`<div class="ctl" @click=${$=>$.stopPropagation()}>
   ${n.flamme?o`<div class="ctl-row"><b>Flamme</b><span class="segs one">${b(a,"Auto",()=>void this._press("auto",()=>this._hass.callWS({type:"hestia_heating/gestion_auto",actif:!0})),!!e.copie)}${Array.from({length:l-c+1},($,q)=>q+c).map($=>o`<button class=${"seg step"+(!a&&p===$?" on":a&&p===$?" cur":"")} aria-pressed=${!a&&p===$?"true":"false"}
     aria-label=${`Puissance ${$}, \xE0 la main`} title=${a&&p===$?"La flamme que Hestia a r\xE9gl\xE9e":""} ?disabled=${t||s} @click=${()=>void u($)}>${$}</button>`)}</span></div>`:d}
   ${n.ventilation&&g.length?o`<div class="ctl-row"><b>Ventilation</b><span class="segs one">${b(f==="auto","Po\xEAle",()=>void k())}${b(f==="flamme","Hestia",()=>void this._press("fan",()=>h({pilote_ventilation:"flamme"})))}${g.map($=>o`<button class=${"seg step"+(f==="manuel"&&_===$?" on":f!=="manuel"&&_===$?" cur":"")} aria-pressed=${f==="manuel"&&_===$?"true":"false"}
     aria-label=${`Vitesse ${$}, \xE0 la main`} ?disabled=${t||s} @click=${()=>void w($)}>${$}</button>`)}</span></div>`:d}
   ${n.eco_stop&&A!=null?o`<div class="ctl-row"><b>ÉCO Stop</b><span class="segs">${b(A,"Activ\xE9",()=>void this._press("eco",async()=>{await this._hass.callService("switch","turn_on",{entity_id:n.eco_stop}),await h({poele_eco_stop:!0})}))}${b(!A,"Coup\xE9",()=>void this._press("eco",async()=>{await this._hass.callService("switch","turn_off",{entity_id:n.eco_stop}),await h({poele_eco_stop:!1})}))}</span>
    <p class="ctl-say">${v}</p></div>`:d}
  </div>`}_pelletSay(e,t){let n=e.granules,a=t.conso,s=a?.brasier,c=n?.jours!=null?this._dayIn(n.jours):null,l=s?.kg!=null&&s.seuil_kg?Math.round(s.kg/s.seuil_kg*100):null;return[c?`granul\xE9s jusqu\u2019au ${c}`:null,a?.cout_jour!=null?`${R(a.cout_jour)} aujourd\u2019hui`:a?`${x(a.kg_jour,1)} kg aujourd\u2019hui`:null,s?.a_nettoyer?"brasier \xE0 nettoyer":s?.jours!=null?`brasier : ${this._potWhen(s)}`:l!=null?`brasier rempli \xE0 ${l} %`:s?"brasier pas encore compt\xE9":null].filter(p=>!!p)}_pelletDrawer(e,t){let n=e.granules,a=t.conso,s=a?.brasier,c=this._hist?.unite==="kg"?this._hist:void 0,l=n?.jours!=null?this._dayIn(n.jours):null,p=this._pelletSay(e,t).join(" \xB7 "),h=[["granules","Granul\xE9s"],["argent","Argent"],["entretien","Entretien"]];return this._drawer("granules","Granul\xE9s \xB7 Argent \xB7 Entretien",p,!1,()=>{let u=this._tab("poele",h);return o`${this._tabbar("poele",h,"D\xE9tails du po\xEAle")}<div role="tabpanel" class="panel">${u==="granules"?this._pellets(n,a,c,l):u==="argent"?this._stoveMoney(e,a,c):this._upkeep(t)}</div>`},"pellets")}_dayIn(e){let t=new Date;return t.setDate(t.getDate()+e),`${t.getDate()===1?"1er":t.getDate()} ${An[t.getMonth()]}`}_sacks(e){let t=Math.floor(e+.05),n=e-t>.05;return t?`${t} sac${t>1?"s":""}${n?" et un entam\xE9":""}`:n?"un sac entam\xE9":"plus aucun sac"}_sackArt(e){let t=Math.floor(e+.05),n=e-t>.05?e-t:0,a=Math.min(12,t+(n?1:0)),s="M7 2h12l-1.5 4c3 2 4.5 5.5 4.5 10v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4c0-4.5 1.5-8 4.5-10z";return o`<svg class="sacks" viewBox="0 0 150 90" role="img" aria-label=${this._sacks(e)}><defs><linearGradient id="hcSack" x1="0" y1="1" x2="0" y2="0">
   <stop offset="0" class="full"></stop><stop offset=${n.toFixed(2)} class="full"></stop><stop offset=${n.toFixed(2)} class="empty"></stop><stop offset="1" class="empty"></stop></linearGradient></defs>
   ${Array.from({length:a},(c,l)=>j`<path class=${"sack"+(n&&t<12&&l===a-1?" part":"")} fill=${n&&t<12&&l===a-1?"url(#hcSack)":d} transform=${`translate(${l%6*24+(l>=6?12:0)} ${l<6?58:30})`} d=${s}></path>`)}</svg>`}_pellets(e,t,n,a){let s=n?.stat?n.jours:[],c=s.reduce((l,p)=>p.valeur!=null&&(l==null||p.valeur>(l.valeur??0))?p:l,null);return o`${e?.stock_sacs!=null?o`<div class="stock"><div><div class="nw-label">${a?"Il en reste jusqu\u2019au":"Il en reste"}</div>
     <div class="big">${a??this._sacks(e.stock_sacs)}</div>
     <div class="small">${[a?Se(this._sacks(e.stock_sacs)):null,e.kg_par_jour!=null?`au rythme de la saison : ${x(e.kg_par_jour)} kg par jour`:null].filter(Boolean).join(", ")}</div></div>
     ${this._sackArt(e.stock_sacs)}</div>`:o`<p class="note left">Le stock se lit avec l’intégration Suivi Stock Pellet : sans elle, Hestia compte seulement ce qui brûle.</p>
     ${t?o`<div class="tiles">${this._tile(x(t.kg_jour,1),"aujourd\u2019hui","kg")}${this._tile(x(t.kg_saison,0),"cette saison","kg")}${this._tile(t.debit_kg_h?x(t.debit_kg_h,2):"\u2014","en ce moment","kg/h")}</div>`:d}`}
   ${c?o`${this._bars(s,l=>`${x(l,1)} kg`,`Granul\xE9s br\xFBl\xE9s par jour : ${this._dayList(s,l=>`${x(l,1)} kg`)}`,"Granul\xE9s br\xFBl\xE9s, kg par jour")}
    <p class="note left">Le plus : ${Ct[Ie(c.jour).getDay()]}, ${x(c.valeur,1)} kg.</p>`:d}`}_stoveMoney(e,t,n){let a=[["jour","Aujourd\u2019hui"],["semaine","7 jours"],["saison","Saison"]],s=this._tab("periode",a),c=n?.stat?n.jours.slice(-7).reduce((v,b)=>v+(b.valeur??0),0):null,l=s==="jour"?t?.kg_jour??null:s==="semaine"?c:t?.kg_saison??null,p=t?.prix_kg??null,h=Ge(e),u=n?.energie,g=u?.euros.every(v=>v.total!=null)?u:void 0,f=v=>{if(g&&n){let $=(s==="jour"?g.euros.slice(-1):s==="semaine"?g.euros.slice(-7):g.euros).reduce((T,P)=>T+(P.total??0),0);if(s!=="saison")return $;let q=n.jours.reduce((T,P)=>T+(P.valeur??0),0);return q?v*$/q:null}return h!=null?v*Ra*h:null},_=o`<div class="tabs" role="group" aria-label="Période">${a.map(([v,b])=>o`<button class="tab" aria-pressed=${v===s?"true":"false"}
   @click=${()=>{this._tabs={...this._tabs,periode:v}}}>${b}</button>`)}</div>`;if(p==null||h==null&&!g)return o`${_}<p class="note left">${p==null?"Le prix des granul\xE9s manque : donnez le prix et le poids d\u2019un sac dans les r\xE9glages. ":""}${h==null&&!g?"Le prix du kWh manque, pour comparer \xE0 l\u2019\xE9lectricit\xE9 : donnez-le dans les r\xE9glages, ou installez Hestia \xC9nergie.":""}</p>${this._toSettings()}`;if(l==null)return o`${_}<p class="note">Pas encore de compte pour cette période.</p>`;let k=l*p,w=f(l);if(w==null)return o`${_}<p class="note">Pas encore de compte pour cette période.</p>`;let A=Math.max(k,w)||1,C=w-k;return o`${_}<div class="versus">
    <span>Le poêle</span><span class="vb"><i class="pellet" style=${`width:${k/A*100}%`}></i></span><b>${R(k)}</b>
    <span>À l’électricité</span><span class="vb"><i class="elec" style=${`width:${w/A*100}%`}></i></span><b>${R(w)}</b></div>
   <div class="saved"><b class=${C>=0?"good":"bad"}>${R(Math.abs(C))} ${C>=0?"gagn\xE9s":"de plus"}</b>
    <span>${s==="jour"?"aujourd\u2019hui, pour la m\xEAme chaleur":s==="semaine"?"sur les 7 derniers jours":"depuis le d\xE9but de la saison"}</span></div>
   <p class="note left">${x(l,l>=100?0:1)} kg de granulés à ${x(p,3)} € le kg, face à la même chaleur à l’électricité, ${g?`aux prix de Hestia \xC9nergie, heure par heure${s==="saison"?" (la saison au prix moyen des 14 derniers jours)":""}.`:`\xE0 ${x(h,4)} \u20AC le kWh${e.prix_energie?.kwh!=null?", le prix de Hestia \xC9nergie en ce moment":""}.`}</p>`}_upkeep(e){let t=e.conso?.brasier,n=2*Math.PI*26,a=t?.kg!=null&&t.seuil_kg?Math.min(1,t.kg/t.seuil_kg):0,s=t?.a_nettoyer?"alert":t?.bientot?"act":"stove",c=t?.kg!=null?x(t.kg,1):"\u2014";return o`${t?o`<div class="pot"><div class="pring"><svg viewBox="0 0 64 64" role="img" aria-label=${`Brasier : ${c} kg br\xFBl\xE9s sur ${x(t.seuil_kg,0)}`}>
     <circle class="bg" cx="32" cy="32" r="26"></circle><circle class=${"fg "+s} cx="32" cy="32" r="26" style=${`stroke-dasharray:${(n*a).toFixed(1)} ${n.toFixed(1)}`}></circle></svg>
     <span>${c}</span></div><div class="pt"><b>Brasier</b><span>${t.texte}</span></div></div>`:d}
   <div class="rows">
    <div class="row"><b>Alarme</b><span>${e.alarme?`${e.alarme_texte??"Le po\xEAle signale une alarme"}.`:"Aucune en ce moment."}</span></div>
    ${e.prise_w!=null?o`<div class="row"><b>Prise</b><span>${$n(e.prise_w)} en ce moment.</span></div>`:d}
   </div>`}_room(e){let t=this._roomOf(e);if(!t)return o`<div class="head"><h2 class="nw-title">${this._config.name||"Pi\xE8ce"}</h2></div><p class="empty">Aucun thermostat trouvé.</p>`;let n=this._config.name||t.nom,a=this._action("tap",e),s=a==="thermostat"?`Ouvrir le thermostat de ${t.nom}`:a==="boost"?`Boost de ${t.nom}`:`Ouvrir la page de ${t.nom}`;if(this._config.court)return o`<div class="short" aria-label=${a?s:d}>
    <div class="temp">${t.temperature!=null?x(t.temperature):"\u2014"}<sup>°C</sup></div><div><b>${n}</b><span class="nw-say">${t.raison??(t.consigne!=null?`Consigne ${F(t.consigne)}`:"")}</span></div>${this._chip(t.badge)}</div>`;let{d:c,series:l,span:p}=this._window(e),h=e.planning.lignes.find(M=>M.id===t.id),u=h?.segments??[],g=[...new Set(u.map(M=>M.ton))],f=!t.poele&&(l.demande??[]).some(M=>(M[1]??0)>0),_=l.consigne?.length?l.consigne:t.consigne!=null?[[0,t.consigne]]:[],k=this._soon(t.prochain),w=t.type==="poele"?e.poele:null,A=w?We(w.en_feu?w.flamme??0:0,w.flamme_max||5,w.en_feu):fn(t.type,t.etat),C=k?this._next(k,e):t.consigne!=null?`consigne ${x(t.consigne)}\xB0`:"",v=c?.energie?.unite==="kWh"?c.energie.heures:[],b=Ge(e),$={temp:l.temperature??[],heat:f?(l.demande??[]).map(([M,G])=>[M,G==null?null:G/100]):[],sets:_,energy:v},q=bt(p,u,$),T=M=>{let G=f&&M.heat!=null?`chauffe ${Math.round(M.heat*100)} %`:null;return M.ahead?this._ahead(M,G):this._past(M,[G,M.energy!=null?`${x(M.energy,2)} kWh${b!=null?` \xB7 ${R(M.energy*b)}`:""}`:null,M.set!=null?`consigne ${x(M.set)}\xB0`:null,this._plan(M)])},P=this._ihpStart(t),V=P?[{at:Mn(P),cls:"ihp"}]:[],Z=xt({span:p,segments:u,series:$,hours:q,kind:"demand",marks:V,say:T,...this._picker(),tight:!!this._config.compacte,tap:a&&a!=="volet"?{label:s,run:()=>this._act(a,e)}:void 0,label:`Horloge du jour : ${t.nom} \xE0 ${F(t.temperature)}${t.consigne!=null?`, consigne ${F(t.consigne)}`:""}${k?`, ${this._next(k,e)}`:""}.`},this._config.compacte?kt(t.temperature,t.consigne):_t(A,t.temperature!=null?`${x(t.temperature)}\xB0`:"\u2014",C)),Y=this._vtSay(e,t).find(M=>M.cls!=="ihp");if(this._config.compacte)return this._compact({tone:this._roomTone(t),title:n,say:Y?{texte:Y.texte,ton:Y.ton}:t.raison?{texte:t.raison,ton:t.badge.ton==="alert"?"alert":""}:null,pill:o`${this._roomNote(t,!0)}${this._roomArtPill(t,A,w?25:wn(t.type,t.etat))}`,clock:Z,side:this._modeButtons(t)?this._modes(t):this._modePill(t),legend:this._legend(g,"temp\xE9rature",!0,t.poele?null:"demand",5,!0),body:()=>o`${this._roomDrawer(e,t,!0)}${this._foot("pieces/"+t.id,`Ouvrir les r\xE9glages de ${t.nom}`,"R\xE9glages de la pi\xE8ce")}`});let[pe,de]=this._roomWords(t);return o`<div class="top">
   ${this._crest(this._roomMood(t),n,o`${this._roomNote(t,!1)}${this._modeButtons(t)||t.vt?.derogation?d:this._modePill(t)}`,pe,de,o`${this._kind(t)}${k?`${this._kind(t)?", ":""}${this._next(k,e)}`:""}${this._learnPill(t)}`)}
   ${Z}
   ${this._vtLines(e,t)}
   ${this._legend(g,(l.temperature??[]).length?"temp\xE9rature":null,_.some(M=>M[1]!=null),t.poele?null:"demand")}
   ${this._modes(t)}
  </div>
  ${this._roomDrawer(e,t)}
  ${this._foot("pieces/"+t.id,`Ouvrir les r\xE9glages de ${t.nom}`,"R\xE9glages de la pi\xE8ce")}`}_kind(e){let t=ja[e.type??""]??"",n=e.smartpi?"":e.vt?.regulation??"";return[t,n].filter(Boolean).join(" \xB7 ")}_learnPill(e){let t=e.smartpi;if(!t)return d;let n=a=>{a.stopPropagation(),this._tabs={...this._tabs,piece:"appris"},this._drawers={...this._drawers,piece:!0}};return o`${this._kind(e)?" \xB7 ":""}<button type="button" class=${"learn"+(t.sur?" ok":"")} @click=${n}
   aria-label=${t.sur?"SmartPI optimis\xE9 : voir ce que la pi\xE8ce a appris":"SmartPI apprend encore : voir o\xF9 il en est"} title=${t.sur?"SmartPI optimis\xE9":"SmartPI apprend encore"}>${t.sur?o`<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>`:d}SmartPI${!t.sur&&t.progression!=null?` ${Math.round(t.progression)} %`:""}</button>`}_ihpStart(e){let t=e.ihp;return t&&t.actif&&t.demarrage&&Date.parse(t.demarrage)>Date.now()-36e5&&Date.parse(t.demarrage)-Date.now()<864e5?t.demarrage:null}_vtSay(e,t){let n=[],a=t.vt;a?.muets?.length&&n.push({texte:`${a.muets.length>1?"Des radiateurs ne r\xE9pondent":"Un radiateur ne r\xE9pond"} plus (${a.muets.join(", ")}) : la pi\xE8ce ne chauffe peut-\xEAtre pas.`,ton:"alert",cls:"alert"}),a?.force&&n.push({texte:a.force,ton:"",cls:"act"});let s=a?.derogation;if(s){let p=s.mode?te[s.mode]??s.mode:`Consigne ${s.consigne!=null?F(s.consigne):"chang\xE9e"} \xE0 la main`,h=s.reprise?te[s.reprise]?.toLowerCase()??s.reprise:"le planning";n.push({texte:`${p}${s.fin?` jusqu\u2019\xE0 ${Ue(s.fin,e.planning.jour)}`:""}, puis ${h}. Le planning attend la fin.`,ton:"",cls:"act"})}let c=this._ihpStart(t),l=t.ihp;return c&&l&&n.push({texte:`IHP d\xE9marre la chauffe \xE0 ${Ue(c,e.planning.jour)} pour ${l.cible?Ue(l.cible,e.planning.jour):"le confort"}${l.confiance!=null&&l.confiance<50?" (heure encore incertaine)":""}.`,ton:"",cls:"ihp"}),l&&l.lit_hestia===!1&&n.push({texte:"IHP ne lit pas le planning Hestia : il vise une autre heure.",ton:"alert",cls:"alert"}),n}_vtLines(e,t){let n=this._vtSay(e,t);return n.length?o`<div class="vtl">${n.map(a=>o`<p class=${"vt "+a.cls}><i aria-hidden="true"></i>${a.texte}</p>`)}</div>`:d}_roomLearnt(e){let t=e.smartpi,n=e.ihp,a=[],s=p=>p.toLocaleString("fr-FR",{minimumFractionDigits:1,maximumFractionDigits:1});n?.pente!=null&&a.push(this._tile(s(n.pente),"monte en pr\xE9chauffe \xB7 IHP","\xB0C/h")),t?.gain_h!=null&&a.push(this._tile(s(t.gain_h),"\xE0 pleine puissance \xB7 SmartPI","\xB0C/h")),t?.garde_h!=null&&a.push(this._tile(`${Math.round(t.garde_h)} h`,"garde sa chaleur \xB7 SmartPI"));let c=t?.reagit_min??n?.temps_mort_min;c!=null&&a.push(this._tile(B(c),`pour r\xE9agir \xB7 ${t?.reagit_min!=null?"SmartPI":"IHP"}`));let l=[t?t.sur?`SmartPI est s\xFBr de son mod\xE8le${t.mises_a_jour?` (${t.mises_a_jour} mises \xE0 jour)`:""}.`:`SmartPI apprend encore${t.attend?` : il attend ${t.attend}`:""}.`:"",n?n.confiance!=null&&n.confiance>=50?`IHP pr\xE9voit ses d\xE9marrages avec ${n.confiance} % de confiance.`:"IHP n\u2019a pas encore mesur\xE9 assez de pr\xE9chauffes pour \xEAtre s\xFBr de son heure.":""].filter(Boolean);return o`<div class="tiles four">${a}</div>
   ${l.map(p=>o`<p class="note left">${p}</p>`)}
   <div class="links">${t?o`<button class="link" @click=${()=>this._more(t.entite)}>Voir dans SmartPI</button>`:d}${n?o`<button class="link" @click=${()=>this._more(n.entite)}>Voir dans IHP</button>`:d}</div>`}_heatPill(e){if(e.vt?.muets?.length)return o`<span class="pill alert" role="status">radiateur muet</span>`;if(e.vt?.derogation&&!e.fenetre)return this._modePill(e);if(e.badge.ton==="alert"||e.badge.ton==="act"||e.etat==="arret"||e.etat==="inconnu")return o`<span class=${"pill "+e.badge.ton} role="status">${e.badge.texte}</span>`;if(e.etat==="chauffe"&&e.poele)return o`<span class="pill stove" role="status"><span class="beat">${Et}</span>${e.badge.texte}</span>`;if(e.etat==="chauffe"||e.etat==="rafraichit"){let n=e.etat==="rafraichit",a=e.demande_pct,s=n?"Rafra\xEEchit":"Chauffe";return o`<span class=${"pill "+(n?"cold":"heat")} role="status" aria-label=${a!=null?`${s}, demande ${a} %`:s}>
    <span class="beat">${Et}</span>${s}${a!=null?o` ${a} %<span class="gauge"><i style=${`width:${Math.min(100,a)}%`}></i></span>`:d}</span>`}return o`<span class="pill off" role="status">${Et}Ne chauffe pas</span>`}_modePill(e){let t=e.vt?.derogation;if(t){let s=t.mode?te[t.mode]??t.mode:"consigne";return o`<span class=${"pill "+(t.mode?zt[t.mode]??"act":"act")}><i class="dot"></i>${s.toLowerCase()}${t.fin?` \xB7 jusqu\u2019\xE0 ${Ye(t.fin)}`:""}</span>`}let n=e.preset&&e.preset!=="none"?e.preset:null,a=n?te[n]??n:e.planning;return a?o`<span class=${"pill "+(n?zt[n]??"heat":"calm")}><i class="dot"></i>${a.toLowerCase()}${e.planning?" \xB7 planning":""}</span>`:d}_roomSay(e,t){let n=this._hist?.unite==="kWh"?this._hist:void 0,a=Ge(e),s=n?.stat?n.jours.at(-1)?.valeur??null:null,c=this._heatToday(t),l=n?.energie?n.energie.euros.at(-1)?.total??null:s!=null&&a!=null?s*a:null;return[l!=null?`${R(l)} aujourd\u2019hui`:null,s!=null?`${x(s)} kWh`:c?`${c.time} de chauffe`:null,t.humidite!=null?`humidit\xE9 ${x(t.humidite,0)} %`:null].filter(p=>!!p)}_roomDrawer(e,t,n=!1){let a=this._hist?.unite==="kWh"?this._hist:void 0,s=Ge(e),c=this._heatToday(t),l=this._roomSay(e,t).join(" \xB7 "),p=[...this._fig?.bilan?.pieces[t.id]?[["bilan","Bilan"]]:[],...t.smartpi||t.ihp?[["appris","Appris"]]:[],["argent","Argent"],["conso","Conso"],["confort","Confort"]],h=()=>{let u=this._tab("piece",p);return u==="bilan"?o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${this._roomReport(t)}</div>`:u==="appris"?o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${this._roomLearnt(t)}</div>`:o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${u==="argent"?this._roomMoney(e,a,s):u==="conso"?this._roomUse(a,c):this._roomComfort(e,t)}</div>`};return n?o`<div class="dbox inline" @click=${u=>u.stopPropagation()}><div class="dbody">${h()}</div></div>`:this._drawer("piece",p.map(u=>u[1]).join(" \xB7 "),l,!1,h)}_heatToday(e){let t=this._day;if(!t||e.poele||!t.series.demande?.length||t.fenetre_min==null)return null;let n=t.fenetre_min,a=Math.max(0,n-t.maintenant_min),s=0;for(let[,l]of ee(t.series.demande,a,n-5))s+=(l??0)/100*5;let c=Math.round(s);return{time:c>=60?`${Math.floor(c/60)} h ${String(c%60).padStart(2,"0")}`:`${c} min`,duty:Math.round(s/Math.max(5,t.maintenant_min)*100)}}_roomMoney(e,t,n){if(!t)return o`<p class="note">Les derniers jours ne sont pas encore lus.</p>`;if(!t.stat)return o`<p class="note left">Le thermostat ne donne pas de compteur d’énergie : Hestia ne peut pas compter les kWh de cette pièce.</p>`;let a=t.energie;if(a){let l=a.euros.slice(-7),p=u=>u.some(g=>g.total==null)?null:u.reduce((g,f)=>g+(f.total??0),0),h=l.map(u=>({jour:u.jour,valeur:u.total}));return o`<div class="tiles">${this._tile(l.at(-1)?.total!=null?R(l.at(-1).total):"\u2014","aujourd\u2019hui")}
     ${this._tile(p(l)!=null?R(p(l)):"\u2014","7 derniers jours")}${this._tile(p(a.euros)!=null?R(p(a.euros)):"\u2014","14 derniers jours")}</div>
    ${this._bars(h,u=>R(u).replace(" \u20AC",""),`Co\xFBt par jour : ${this._dayList(h,u=>R(u))}`,"Euros par jour",l)}
    <p class="note left">${this._energyPrices(a)}</p>`}if(n==null)return o`<p class="note left">Donnez le prix du kWh dans les réglages pour voir ce que coûte la pièce, ou installez Hestia Énergie : ses prix seront repris ici.</p>${this._toSettings()}`;let s=t.jours.slice(-7),c=s.at(-1)?.valeur;return o`<div class="tiles">${this._tile(c!=null?R(c*n):"\u2014","aujourd\u2019hui")}
    ${this._tile(R(s.reduce((l,p)=>l+(p.valeur??0),0)*n),"7 derniers jours")}
    ${this._tile(t.mois!=null?R(t.mois*n):"\u2014",An[Ie(t.aujourdhui).getMonth()])}</div>
   ${this._bars(s.map(l=>({jour:l.jour,valeur:l.valeur!=null?l.valeur*n:null})),l=>x(l,2),`Co\xFBt par jour : ${this._dayList(s,l=>R(l*n))}`,"Euros par jour")}
   <p class="note left">${qa(e,n)}, abonnement à part.</p>`}_energyPrices(e){let t=Cn.filter(n=>e.prix[n]!=null).map(n=>`${jt[n]} ${x(e.prix[n],4)} \u20AC`).join(", ");return`Prix de Hestia \xC9nergie, heure par heure${t?` (${t} le kWh)`:""}, abonnement \xE0 part.${e.couleur?` Tempo : seule la journ\xE9e Tempo en cours (${e.couleur}) a un prix, Hestia \xC9nergie ne donne pas encore la couleur des jours pass\xE9s.`:""}`}_roomUse(e,t){let n=e?.stat?e.jours.slice(-7):[],a=n.at(-1)?.valeur??null;return o`<div class="tiles">${this._tile(a!=null?x(a):"\u2014","aujourd\u2019hui","kWh")}${this._tile(t?t.time:"\u2014","de chauffe")}
    ${this._tile(t?`${t.duty} %`:"\u2014","du temps")}</div>
   ${n.some(s=>s.valeur!=null)?this._bars(n,s=>x(s),`kWh par jour : ${this._dayList(n,s=>`${x(s)} kWh`)}`,"kWh par jour"):d}
   <p class="note left">${t?"Le temps de chauffe suit la demande du thermostat : 50 % pendant une heure comptent une demi-heure. ":""}${e?.stat?"Les kWh viennent du compteur d\u2019\xE9nergie du thermostat.":e?"Le thermostat ne donne pas de compteur d\u2019\xE9nergie.":""}</p>`}_roomComfort(e,t){let n=[];return t.humidite!=null&&n.push(["Humidit\xE9",`${x(t.humidite,0)} %, ${t.humidite<40?"un peu sec":t.humidite>60?"humide : a\xE9rez quelques minutes":"bien"}.`]),t.fenetre&&n.push(["Fen\xEAtre",`Ouverte${t.fenetre_depuis?` depuis ${ge(new Date(t.fenetre_depuis))}`:""}.`]),t.pente!=null&&Math.abs(t.pente)>=.05&&n.push(["En ce moment",`La pi\xE8ce ${t.pente>0?"gagne":"perd"} ${x(Math.abs(t.pente))} \xB0C par heure.`]),t.consigne!=null&&n.push(["Consigne",`${F(t.consigne)}${t.planning?`, ${t.planning} au planning`:""}${t.prochain?`, puis ${this._next(t.prochain,e)}`:""}.`]),t.puissance_w&&n.push(["Puissance",`${$n(t.puissance_w)} en ce moment.`]),n.length?o`<div class="rows">${n.map(([a,s])=>o`<div class="row"><b>${a}</b><span>${s}</span></div>`)}</div>`:o`<p class="note">Rien d’autre à dire sur la pièce pour l’instant.</p>`}_planning(e){let t=e.planning,n=t.maintenant_min/14.4,a=t.prochains,s=o`<div class="head"><h2 class="nw-title">${this._config.name||"Planning du jour"}</h2><span class="nw-chip calm">${t.jour_nom}</span>${this._info("planning","Ouvrir la page du planning")}</div>`;if(!t.lignes.length)return o`${s}<p class="empty">Aucun créneau pour l’instant : ils se règlent dans l’onglet Chauffage, page Planning.</p>`;let c=[...new Set(t.lignes.flatMap(l=>l.segments.map(p=>p.ton)))];return o`${s}<div class="lanes"><div class="hours"><span></span><div>${[0,6,12,18,24].map(l=>o`<span style=${`left:${l/24*100}%`}>${l} h</span>`)}</div></div>
   ${t.lignes.map(l=>o`<div class="lane"><span class="n">${l.nom}${l.source?o`<small class=${l.bloque?"bad":""}>${l.source}${l.bloque?" \xB7 deux plannings":""}</small>`:d}</span><div class="track" role="img" aria-label=${l.nom}>${l.segments.map(p=>o`<i class=${"t-"+p.ton} style=${`left:${p.de/14.4}%;width:${(p.a-p.de)/14.4}%`}></i>`)}<span class="now" style=${`left:${n}%`}></span></div></div>`)}</div>
   <div class="nw-legend">${c.map(l=>o`<span><i class=${"sw t-"+l}></i>${Ve[l]??l}</span>`)}</div>
   <div class="nw-stats"><div><span>Prochain changement</span><b>${a[0]?`${yt(a[0].a)} \xB7 ${a[0].texte}`:"\u2014"}</b></div>
    <div><span>Ensuite</span><b>${a[1]?`${yt(a[1].a)} \xB7 ${a[1].texte}`:"\u2014"}</b></div><div><span>Réglé par</span><b>${t.source??"\u2014"}</b></div></div>
   ${t.labo||t.essai?o`<p class="note">${t.labo?"Thermostats recopi\xE9s d\u2019une autre maison : les plannings Hestia ne leur envoient rien.":"Un planning Hestia est en pause : il montre ce qu\u2019il ferait, sans rien envoyer."}</p>`:d}`}};customElements.get("hestia-heating-card")||customElements.define("hestia-heating-card",Mt);var Xe=window;Xe.customCards=Xe.customCards??[];Xe.customCards.some(i=>i.type==="hestia-heating-card")||Xe.customCards.push({type:"hestia-heating-card",name:"Hestia Chauffage",description:"Le chauffage de la maison : qui chauffe, chaque pi\xE8ce, le po\xEAle, le planning.",preview:!0});})();
