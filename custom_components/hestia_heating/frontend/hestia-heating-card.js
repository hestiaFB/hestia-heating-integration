// Home Assistant frontend#53890: wait for the final custom element registry.
while (!customElements.get('home-assistant')) {
  await customElements.whenDefined('home-assistant');
}
"use strict";(()=>{var ve=globalThis,be=ve.ShadowRoot&&(ve.ShadyCSS===void 0||ve.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,We=Symbol(),$t=new WeakMap,oe=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==We)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(be&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=$t.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&$t.set(e,i))}return i}toString(){return this.cssText}},le=s=>new oe(typeof s=="string"?s:s+"",void 0,We),ce=(s,...i)=>{let e=s.length===1?s[0]:i.reduce((t,n,a)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[a+1],s[0]);return new oe(e,s,We)},_t=(s,i)=>{if(be)s.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),n=ve.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,s.appendChild(t)}},Ne=be?s=>s:s=>s instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return le(e)})(s):s;var{is:mn,defineProperty:gn,getOwnPropertyDescriptor:fn,getOwnPropertyNames:wn,getOwnPropertySymbols:vn,getPrototypeOf:bn}=Object,xe=globalThis,kt=xe.trustedTypes,xn=kt?kt.emptyScript:"",$n=xe.reactiveElementPolyfillSupport,pe=(s,i)=>s,Ue={toAttribute(s,i){switch(i){case Boolean:s=s?xn:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,i){let e=s;switch(i){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},zt=(s,i)=>!mn(s,i),yt={attribute:!0,type:String,converter:Ue,reflect:!1,useDefault:!1,hasChanged:zt};Symbol.metadata??=Symbol("metadata"),xe.litPropertyMetadata??=new WeakMap;var I=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(i,t,e);n!==void 0&&gn(this.prototype,i,n)}}static getPropertyDescriptor(i,e,t){let{get:n,set:a}=fn(this.prototype,i)??{get(){return this[e]},set(r){this[e]=r}};return{get:n,set(r){let c=n?.call(this);a?.call(this,r),this.requestUpdate(i,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??yt}static _$Ei(){if(this.hasOwnProperty(pe("elementProperties")))return;let i=bn(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(pe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pe("properties"))){let e=this.properties,t=[...wn(e),...vn(e)];for(let n of t)this.createProperty(n,e[n])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let n of t)e.unshift(Ne(n))}else i!==void 0&&e.push(Ne(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),n=this.constructor._$Eu(i,t);if(n!==void 0&&t.reflect===!0){let a=(t.converter?.toAttribute!==void 0?t.converter:Ue).toAttribute(e,t.type);this._$Em=i,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(i,e){let t=this.constructor,n=t._$Eh.get(i);if(n!==void 0&&this._$Em!==n){let a=t.getPropertyOptions(n),r=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Ue;this._$Em=n;let c=r.fromAttribute(e,a.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(i,e,t,n=!1,a){if(i!==void 0){let r=this.constructor;if(n===!1&&(a=this[i]),t??=r.getPropertyOptions(i),!((t.hasChanged??zt)(a,e)||t.useDefault&&t.reflect&&a===this._$Ej?.get(i)&&!this.hasAttribute(r._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:n,wrapped:a},r){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,r??e??this[i]),a!==!0||r!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),n===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,a]of this._$Ep)this[n]=a;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,a]of t){let{wrapped:r}=a,c=this[n];r!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,a,c)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};I.elementStyles=[],I.shadowRootOptions={mode:"open"},I[pe("elementProperties")]=new Map,I[pe("finalized")]=new Map,$n?.({ReactiveElement:I}),(xe.reactiveElementVersions??=[]).push("2.1.2");var Ve=globalThis,At=s=>s,$e=Ve.trustedTypes,St=$e?$e.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ge="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,Ke="?"+V,_n=`<${Ke}>`,Q=document,ue=()=>Q.createComment(""),he=s=>s===null||typeof s!="object"&&typeof s!="function",Ye=Array.isArray,Rt=s=>Ye(s)||typeof s?.[Symbol.iterator]=="function",Ie=`[ 	
\f\r]`,de=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Et=/-->/g,jt=/>/g,J=RegExp(`>|${Ie}(?:([^\\s"'>=/]+)(${Ie}*=${Ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ct=/'/g,Mt=/"/g,Lt=/^(?:script|style|textarea|title)$/i,Xe=s=>(i,...e)=>({_$litType$:s,strings:i,values:e}),o=Xe(1),j=Xe(2),xa=Xe(3),ee=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Pt=new WeakMap,Z=Q.createTreeWalker(Q,129);function qt(s,i){if(!Ye(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return St!==void 0?St.createHTML(i):i}var Tt=(s,i)=>{let e=s.length-1,t=[],n,a=i===2?"<svg>":i===3?"<math>":"",r=de;for(let c=0;c<e;c++){let l=s[c],p,g,u=-1,m=0;for(;m<l.length&&(r.lastIndex=m,g=r.exec(l),g!==null);)m=r.lastIndex,r===de?g[1]==="!--"?r=Et:g[1]!==void 0?r=jt:g[2]!==void 0?(Lt.test(g[2])&&(n=RegExp("</"+g[2],"g")),r=J):g[3]!==void 0&&(r=J):r===J?g[0]===">"?(r=n??de,u=-1):g[1]===void 0?u=-2:(u=r.lastIndex-g[2].length,p=g[1],r=g[3]===void 0?J:g[3]==='"'?Mt:Ct):r===Mt||r===Ct?r=J:r===Et||r===jt?r=de:(r=J,n=void 0);let w=r===J&&s[c+1].startsWith("/>")?" ":"";a+=r===de?l+_n:u>=0?(t.push(p),l.slice(0,u)+Ge+l.slice(u)+V+w):l+V+(u===-2?c:w)}return[qt(s,a+(s[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},me=class s{constructor({strings:i,_$litType$:e},t){let n;this.parts=[];let a=0,r=0,c=i.length-1,l=this.parts,[p,g]=Tt(i,e);if(this.el=s.createElement(p,t),Z.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=Z.nextNode())!==null&&l.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(Ge)){let m=g[r++],w=n.getAttribute(u).split(V),b=/([.?@])?(.*)/.exec(m);l.push({type:1,index:a,name:b[2],strings:w,ctor:b[1]==="."?ke:b[1]==="?"?ye:b[1]==="@"?ze:ne}),n.removeAttribute(u)}else u.startsWith(V)&&(l.push({type:6,index:a}),n.removeAttribute(u));if(Lt.test(n.tagName)){let u=n.textContent.split(V),m=u.length-1;if(m>0){n.textContent=$e?$e.emptyScript:"";for(let w=0;w<m;w++)n.append(u[w],ue()),Z.nextNode(),l.push({type:2,index:++a});n.append(u[m],ue())}}}else if(n.nodeType===8)if(n.data===Ke)l.push({type:2,index:a});else{let u=-1;for(;(u=n.data.indexOf(V,u+1))!==-1;)l.push({type:7,index:a}),u+=V.length-1}a++}}static createElement(i,e){let t=Q.createElement("template");return t.innerHTML=i,t}};function te(s,i,e=s,t){if(i===ee)return i;let n=t!==void 0?e._$Co?.[t]:e._$Cl,a=he(i)?void 0:i._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),a===void 0?n=void 0:(n=new a(s),n._$AT(s,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(i=te(s,n._$AS(s,i.values),n,t)),i}var _e=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,n=(i?.creationScope??Q).importNode(e,!0);Z.currentNode=n;let a=Z.nextNode(),r=0,c=0,l=t[0];for(;l!==void 0;){if(r===l.index){let p;l.type===2?p=new ae(a,a.nextSibling,this,i):l.type===1?p=new l.ctor(a,l.name,l.strings,this,i):l.type===6&&(p=new Ae(a,this,i)),this._$AV.push(p),l=t[++c]}r!==l?.index&&(a=Z.nextNode(),r++)}return Z.currentNode=Q,n}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},ae=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,n){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=te(this,i,e),he(i)?i===d||i==null||i===""?(this._$AH!==d&&this._$AR(),this._$AH=d):i!==this._$AH&&i!==ee&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):Rt(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==d&&he(this._$AH)?this._$AA.nextSibling.data=i:this.T(Q.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,n=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=me.createElement(qt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let a=new _e(n,this),r=a.u(this.options);a.p(e),this.T(r),this._$AH=a}}_$AC(i){let e=Pt.get(i.strings);return e===void 0&&Pt.set(i.strings,e=new me(i)),e}k(i){Ye(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let a of i)n===e.length?e.push(t=new s(this.O(ue()),this.O(ue()),this,this.options)):t=e[n],t._$AI(a),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=At(i).nextSibling;At(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},ne=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,n,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=i,this.name=e,this._$AM=n,this.options=a,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=d}_$AI(i,e=this,t,n){let a=this.strings,r=!1;if(a===void 0)i=te(this,i,e,0),r=!he(i)||i!==this._$AH&&i!==ee,r&&(this._$AH=i);else{let c=i,l,p;for(i=a[0],l=0;l<a.length-1;l++)p=te(this,c[t+l],e,l),p===ee&&(p=this._$AH[l]),r||=!he(p)||p!==this._$AH[l],p===d?i=d:i!==d&&(i+=(p??"")+a[l+1]),this._$AH[l]=p}r&&!n&&this.j(i)}j(i){i===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},ke=class extends ne{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===d?void 0:i}},ye=class extends ne{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==d)}},ze=class extends ne{constructor(i,e,t,n,a){super(i,e,t,n,a),this.type=5}_$AI(i,e=this){if((i=te(this,i,e,0)??d)===ee)return;let t=this._$AH,n=i===d&&t!==d||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,a=i!==d&&(t===d||n);n&&this.element.removeEventListener(this.name,this,t),a&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},Ae=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){te(this,i)}},Ht={M:Ge,P:V,A:Ke,C:1,L:Tt,R:_e,D:Rt,V:te,I:ae,H:ne,N:ye,U:ze,B:ke,F:Ae},kn=Ve.litHtmlPolyfillSupport;kn?.(me,ae),(Ve.litHtmlVersions??=[]).push("3.3.3");var Dt=(s,i,e)=>{let t=e?.renderBefore??i,n=t._$litPart$;if(n===void 0){let a=e?.renderBefore??null;t._$litPart$=n=new ae(i.insertBefore(ue(),a),a,void 0,e??{})}return n._$AI(s),n};var Je=globalThis,W=class extends I{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Dt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ee}};W._$litElement$=!0,W.finalized=!0,Je.litElementHydrateSupport?.({LitElement:W});var yn=Je.litElementPolyfillSupport;yn?.({LitElement:W});(Je.litElementVersions??=[]).push("4.2.2");var Ot=`/* CHARTE COMMUNE HESTIA \u2014 jetons et pi\xE8ces partag\xE9s par toutes les cartes Hestia.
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
`;var Bt=`/* Hestia Chauffage's own pieces, on top of the shared charter (ui/hestia-charte.css): the stove's colour, the house
   band, the rooms' list, the planning's lanes (cards' mock-up of 20 Nov. 2026), and the clock cards of the room and the stove
   with their drawers (24 Nov. 2026). */
:host { display:block; --hc-stove: var(--hestia-stove-color, var(--nw-fire)); --hc-off: color-mix(in srgb, var(--nw-fg) 30%, transparent);
  /* 1.6.0: the gas in violet; its former grey read as \xAB hier \xBB on the house's circle. */
  --hc-gaz: var(--hestia-gas-color, oklch(.74 .1 305)); }
ha-card { padding:18px; display:flex; flex-direction:column; gap:12px; container-type:inline-size; min-width:0; box-sizing:border-box; }
.head { display:flex; align-items:center; gap:10px; min-width:0; }
.head .nw-title { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.nw-chip.stove { --c:var(--hc-stove); } .nw-chip.heat { --c:var(--nw-heat); } .nw-chip.cold { --c:var(--nw-cold); } .nw-chip.calm { --c:var(--nw-calm); }
.nw-chip.act { --c:var(--nw-act); } .nw-chip.alert { --c:var(--nw-alert); } .nw-chip.off { --c:var(--hc-off); }
.crest .nw-band-text { flex:1; min-width:0; }
.crest p { margin:0; }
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
.btn.sent:disabled { opacity:1; cursor:progress; }
.btn.sent svg { animation:hh-pulse 1.4s ease-in-out infinite; }
@keyframes hh-pulse { 50% { opacity:.35; } }
@media (prefers-reduced-motion:reduce) { .btn.sent svg { animation:none; } }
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
  /* The clock (1.5.0, \xAB le grand anneau \xBB): the planning's levels on the ring, the orange line where it heated, from a
     little to a lot, and the preheating's start. They lie on the card itself. */
  --hc-r-confort: color-mix(in oklab, var(--nw-heat) 88%, var(--nw-bg));
  --hc-r-eco: color-mix(in oklab, var(--nw-cold) 78%, var(--nw-bg));
  --hc-r-poele: color-mix(in oklab, var(--hc-stove) 88%, var(--nw-bg));
  --hc-r-boost: var(--nw-act);
  --hc-r-off: color-mix(in srgb, var(--nw-fg) 20%, transparent);
  --hc-warm-lo: var(--nw-fire); --hc-warm-hi: oklch(.74 .16 45);
  --hc-trace: var(--nw-heat);
  --hc-ease: cubic-bezier(.2, .8, .2, 1);
}
:host([theme="light"]) {
  --hc-sunk: color-mix(in srgb, #000 2.5%, var(--nw-bg));
  --hc-sunk2: color-mix(in srgb, #000 4.5%, var(--nw-bg));
  --hc-well: color-mix(in srgb, #000 8%, var(--nw-bg));
  --hc-trace: color-mix(in oklch, var(--nw-heat) 45%, oklch(.6 .15 42));
  --hc-r-confort: var(--hestia-heat-color, oklch(.76 .12 50)); --hc-r-eco: var(--hestia-cold-color, oklch(.74 .09 248));
  --hc-r-poele: var(--hestia-stove-color, var(--hestia-fire-color, oklch(.8 .12 82))); --hc-r-boost: var(--hestia-act-color, oklch(.7 .15 48));
  --hc-warm-lo: oklch(.8 .13 78); --hc-warm-hi: oklch(.66 .18 40);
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

/* The clock (1.5.0, \xAB le grand anneau \xBB): drawn in a 440 \xD7 386 box; the middle's words are sized on the wheel's width, so
   that they keep their room inside the ring on a phone. Over an hour, its figures take the middle's place. */
.wheel { position:relative; container-type:inline-size; }
/* 1.0, the compact version of the stove's and a room's cards: the clock small, beside its sentence; its hours and its
   scale left out (too small to read), its centre kept readable. */
.top.compact { gap:14px; }
/* 1.0.0b8 (Frank: \xAB trop petite, on voit rien \xBB): the wheel cut to itself. */
.pair { display:grid; grid-template-columns:minmax(170px, 56%) 1fr; gap:16px; align-items:center; }
.pair .side { display:flex; flex-direction:column; align-items:flex-start; gap:10px; min-width:0; }
.compact .wheel .hl { display:none; }
.compact .mid { width:58cqi; }
.compact .mid .ct { font-size:18cqi; }
.compact .mid .ph, .compact .mid .pl { font-size:12px; }
.compact .mid .pv { font-size:13cqi; }
.compact .mid .pv.word { font-size:max(14px, 9cqi); }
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
/* The ring: the planning, its past faded; now is a dot on it. */
.wheel .plan, .wheel .track, .wheel .sel { fill:none; stroke-width:34; }
.wheel .track { stroke:color-mix(in srgb, var(--nw-fg) 7%, transparent); }
.wheel .plan { stroke:var(--hc-r-off); }
.wheel .t-confort { stroke:var(--hc-r-confort); } .wheel .t-eco { stroke:var(--hc-r-eco); } .wheel .t-poele { stroke:var(--hc-r-poele); }
.wheel .t-boost { stroke:var(--hc-r-boost); }
.wheel .plan.gone { opacity:.38; }
.wheel .warm { fill:none; stroke-width:11; stroke-linecap:round; stroke:color-mix(in oklab, var(--hc-warm-hi) var(--p), var(--hc-warm-lo)); }
.wheel .sel { stroke:var(--nw-fg); opacity:0; transition:opacity .2s; } .wheel .sel.on { opacity:.5; }
.wheel .hl { font-size:12.5px; font-weight:700; fill:color-mix(in srgb, var(--nw-fg) 75%, transparent); text-anchor:middle; dominant-baseline:central; }
.wheel .knob { fill:var(--nw-fg); stroke:var(--nw-bg); stroke-width:5; }
.wheel .mark { fill:var(--hc-trace); stroke:var(--nw-bg); stroke-width:4; }
.wheel .disc { fill:transparent; outline:none; }
.wheel .disc[role="button"]:focus-visible { stroke:var(--nw-accent); stroke-width:3; }
.wheel .hit { fill:transparent; cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
.wheel .hit:focus-visible { fill:color-mix(in srgb, var(--nw-accent) 22%, transparent); }
/* The middle: the picture and the temperature, or the hour shown. */
.wheel .mid { position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); width:46cqi; display:grid; pointer-events:none; text-align:center; }
.mid > div { grid-area:1 / 1; display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:0;
  transition:opacity .22s, transform .28s var(--hc-ease); }
.mid .pick { opacity:0; transform:scale(.92); }
.wheel.picking .mid .rest { opacity:0; transform:scale(1.06); }
.wheel.picking .mid .pick { opacity:1; transform:none; }
.mid .art { display:block; width:15cqi; height:auto; overflow:visible; }
.mid .ct { font-size:14cqi; font-weight:600; letter-spacing:-.03em; line-height:1.08; margin-top:.9cqi; font-variant-numeric:tabular-nums; }
.mid .cs, .mid .ph, .mid .pl { font-size:clamp(12px, 3.4cqi, 15px); white-space:nowrap; }
.mid .cs { font-weight:700; color:var(--nw-fg2); margin-top:.8cqi; }
.mid .ph { font-weight:700; color:var(--nw-fg2); }
.mid .pv { font-size:12cqi; font-weight:600; letter-spacing:-.03em; line-height:1.1; font-variant-numeric:tabular-nums; }
.mid .pv.word { font-size:8cqi; letter-spacing:-.01em; margin:.6cqi 0; }
.mid .pl { font-weight:650; line-height:1.35; font-variant-numeric:tabular-nums; }
.mid .pl.dim { color:var(--nw-fg2); }
@media (prefers-reduced-motion:reduce) { .mid > div, .wheel .sel { transition:none; } }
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
.legend .sw.warm { height:3px; border-radius:2px; background:color-mix(in oklab, var(--hc-warm-hi) 75%, var(--hc-warm-lo)); }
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
   sentence on one line under it (where the kind of heating was), two rows of buttons of the same height, two lines of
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
.legend.mini { display:flex; flex-direction:column; gap:5px; font-size:12px; }
.legend.mini > div { display:flex; gap:16px; height:16px; align-items:center; white-space:nowrap; overflow:hidden; }
.compact .mid .to { display:flex; flex-direction:column; align-items:center; margin-top:1cqi; padding-top:1cqi; border-top:1px solid var(--nw-line);
  line-height:1.15; min-width:50%; }
.compact .mid .to span { font-size:12px; font-weight:600; color:var(--nw-fg2); }
.compact .mid .to b { font-size:13px; font-weight:700; color:var(--nw-fg); font-variant-numeric:tabular-nums; }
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
.whobar { display:flex; gap:2px; height:10px; border-radius:5px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 8%, transparent); }
.whobar i { display:block; min-width:4px; }
.whobar .st, .sw.st, .mcols .st { background:var(--hc-stove); }
.whobar .el, .sw.el, .mcols .el { background:color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)); }
.wholines { display:flex; flex-wrap:wrap; gap:4px 16px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.wholines span { display:inline-flex; align-items:center; gap:6px; min-width:0; }
.wholines b { color:var(--nw-fg); font-weight:650; }
.rooms .room:has(.day) { grid-template-columns:minmax(0, 1fr) auto 72px 88px; }
.room .day { font-size:var(--nw-fs-small); color:var(--nw-fg2); font-variant-numeric:tabular-nums; text-align:right; white-space:nowrap; }
.cells { display:grid; grid-template-columns:repeat(auto-fit, minmax(92px, 1fr)); gap:8px; }
.cell, .stat { display:flex; flex-direction:column; gap:2px; padding:10px 12px; border-radius:14px; background:var(--hc-raised); min-width:0; }
.cell b { font-size:var(--nw-fs-title); font-weight:700; font-variant-numeric:tabular-nums; }
.cell .k, .stat .k { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cell.el { box-shadow:inset 3px 0 0 color-mix(in oklab, var(--nw-heat) 78%, var(--nw-bg)); }
.cell.st { box-shadow:inset 3px 0 0 var(--hc-stove); }
.cell.ok b { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.hfold .note { margin:0; text-align:left; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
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
.sw.gz, .mcols .gz, .wcols .wfill .gz { background:var(--hc-gaz); }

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
.gnote { display:inline-flex; align-items:center; gap:5px; height:32px; padding:0 11px; border:0; border-radius:var(--nw-radius-pill); font:inherit; font-weight:800;
  font-size:14px; cursor:pointer; box-sizing:border-box; }
.gnote small { font-size:12px; font-weight:600; opacity:.85; }
.gnote:focus-visible { outline:2px solid var(--nw-fg); outline-offset:2px; }
.callout { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); border:1px dashed var(--nw-line-soft); border-radius:12px; padding:8px 12px; }
.compact .pills { flex-direction:row; align-items:center; }

/* 1.2.0b13 \xB7 La carte maison refaite : what it costs, what to do, the house in three sentences. */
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
.report .overall { margin:4px 0; }
.report .tabs { margin-bottom:4px; }
.house-says { display:flex; flex-direction:column; gap:8px; }
.house-says p { margin:0; color:var(--nw-fg); font-size:var(--nw-fs-small); line-height:1.5; }
.house-says .lt { width:20px; height:20px; font-size:11px; border-radius:6px; vertical-align:-4px; }

/* 1.4.0b1: what Versatile Thermostat and Intelligent Heating Pilot add (a d\xE9rogation, a forced mode, a radiator that no
   longer answers, the preheating's start) under the clock; the \xAB Appris \xBB tab. */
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
/* Couleurs tamis\xE9es (charte of 27 Dec.): the charter tones down its own colours; Chauffage only the demand's colour,
   which comes from the vigilance's orange (never toned down by the charter), and the clock's own ones. */
:host([couleurs="tamisees"]) { --hc-demand:oklch(.72 .085 52); --hc-warm-hi:oklch(.68 .1 46); }
:host([couleurs="tamisees"][theme="light"]) { --hc-demand:oklch(.79 .092 54);
  --hc-r-confort: var(--hestia-heat-color, oklch(.76 .08 50)); --hc-r-eco: var(--hestia-cold-color, oklch(.74 .06 248));
  --hc-r-poele: var(--hestia-stove-color, var(--hestia-fire-color, oklch(.8 .08 82))); --hc-r-boost: var(--hestia-act-color, oklch(.71 .1 48));
  --hc-warm-lo:oklch(.8 .08 78); --hc-warm-hi:oklch(.67 .11 42); }

/* ---------- La carte maison, dispos\xE9e comme \xC9nergie (1.6.0, mock-up \xAB Heures de chauffe \xBB chosen by Frank, 29 Dec. 2026) ----------
   The day's circle on the glow of the card's colour, what there is to do beside it, then the day's figures; the rooms,
   today's money and the last seven days in panels. Phone: one column; from 680 px the circle on the left; from 1150 px the
   figures in a third column. */
/* The colour is cut by the card itself, as in the room's cards: its round is the charter's, not the theme's (Frank, 30 Dec.). */
ha-card:has(> .crest.house) { padding:18px 20px 20px; gap:16px; overflow:hidden; }
.crest.house { --tone:var(--vif); display:block; margin:-18px -20px -2px; padding:16px 20px 22px; }
ha-card > .crest.house::before { background:radial-gradient(circle 640px at 170px 175px in oklab, color-mix(in oklab, var(--glow) 92%, transparent), color-mix(in oklab, var(--glow) 40%, transparent) 45%, transparent);
  -webkit-mask-image:linear-gradient(#000 58%, transparent 98%); mask-image:linear-gradient(#000 58%, transparent 98%); }
.house .cr-top { display:flex; align-items:center; gap:10px; min-width:0; margin-bottom:10px; }
.house .cr-top .nw-title { flex:1; min-width:0; margin:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--nw-fg); }
.house .cr-r { display:flex; white-space:nowrap; font-size:var(--nw-fs-small); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.house .cr-r span + span::before { content:'\xB7'; margin:0 6px; }
.house .face { display:grid; grid-template-columns:minmax(0, 1fr); justify-items:center; gap:16px; }
.house .face > .nw-band-text { width:100%; }
.house .stake { margin-top:14px; max-width:420px; } .house .stake p { margin:0 0 7px; font-size:15px; }
.house .stake div { height:9px; border-radius:5px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.house .stake i { display:block; height:100%; border-radius:5px; background:var(--tone); }
.house .gestes { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
.house .gestes button { box-sizing:border-box; min-height:44px; padding:10px 20px; border:0; border-radius:var(--nw-radius-pill); font:inherit; font-size:15px; font-weight:700; cursor:pointer;
  color:var(--nw-fg); background:color-mix(in srgb, var(--nw-fg) 13%, transparent); }
.house .gestes .go { background:var(--nw-fg); color:color-mix(in oklab, var(--deep) 80%, #000); } :host([theme="light"]) .house .gestes .go { color:#fff; }
.house .gestes button:focus-visible { outline:2px solid var(--nw-fg); outline-offset:2px; } .house .gestes button:disabled { opacity:.5; cursor:default; }
.house .more { margin-top:12px; font-size:14px; line-height:1.45; color:var(--nw-fg2); } .house .more b { margin-right:4px; font-weight:700; color:var(--nw-fg); } .house .more + .more { margin-top:4px; }
.dial { display:block; width:100%; max-width:300px; height:auto; overflow:visible; }
.dial .ring { fill:none; stroke:color-mix(in srgb, var(--nw-fg) 14%, transparent); stroke-width:1; }
.dial .bars24 path { fill:none; stroke-width:9; stroke-linecap:round; transition:stroke-width .2s, opacity .2s; }
.dial .st { stroke:var(--hc-stove); } .dial .el { stroke:var(--hc-demand); } .dial .gz { stroke:var(--hc-gaz); } .dial .next { stroke:color-mix(in srgb, var(--nw-fg) 15%, transparent); }
:host([theme="light"]) .dial .st { stroke:color-mix(in oklab, var(--hc-stove) 72%, #b98500); } :host([theme="light"]) .dial .el { stroke:color-mix(in oklab, var(--hc-demand) 74%, #c2540a); }
.dial .on path { stroke-width:14; } .dial .far path { opacity:.35; } .dial .on .next { stroke:color-mix(in srgb, var(--nw-fg) 34%, transparent); }
.dial .now { fill:none; stroke:var(--nw-fg); stroke-width:2; stroke-linecap:round; } .dial .dot { fill:var(--nw-fg); }
.dial text { fill:var(--nw-fg2); font-size:12px; font-weight:600; } .dial .cl { text-anchor:middle; }
.dial .cv { fill:var(--nw-fg); font-size:34px; font-weight:300; letter-spacing:-.03em; text-anchor:middle; font-variant-numeric:tabular-nums; } .dial .cv.pk { font-size:27px; }
.dial .spoke { fill:none; stroke:transparent; stroke-width:28; pointer-events:stroke; cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
.dial .spoke:focus-visible { stroke:color-mix(in srgb, var(--nw-fg) 14%, transparent); }
@media (prefers-reduced-motion:reduce) { .dial .bars24 path { transition:none; } }
.house .ct { display:flex; flex-direction:column; gap:10px; width:100%; min-width:0; }
.cday { font-size:var(--nw-fs-small); font-weight:650; color:var(--nw-fg2); }
.cstats { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; } .cstat:last-child:nth-child(odd) { grid-column:1 / -1; }
.cstat { display:flex; flex-direction:column; gap:2px; min-width:0; padding:12px 14px; border-radius:var(--nw-radius); background:color-mix(in oklab, var(--nw-fg) 6%, transparent); }
:host([theme="light"]) .cstat { background:color-mix(in oklab, var(--nw-fg) 4%, transparent); }
.cstat > span { font-size:var(--nw-fs-small); font-weight:600; color:var(--nw-fg2); } .cstat > span i { display:inline-block; width:9px; height:9px; margin-right:7px; border-radius:3px; background:var(--c); }
.cstat b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; white-space:nowrap; font-variant-numeric:tabular-nums; color:color-mix(in oklab, var(--c) 55%, var(--nw-fg)); }
.cstat b .u { font-size:.55em; letter-spacing:0; color:inherit; } .cstat small { font-size:var(--nw-fs-small); color:var(--nw-fg2); } .cstat small strong { font-weight:650; color:var(--nw-fg); }
.cbar { display:flex; height:6px; margin-top:8px; border-radius:3px; overflow:hidden; background:var(--nw-line); } .cbar i { display:block; height:100%; }
.cbk { display:flex; flex-wrap:wrap; gap:2px 10px; margin-top:5px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cbk span { display:inline-flex; align-items:center; gap:5px; } .cbk i { width:8px; height:8px; border-radius:2px; }
.house .nw-legend { justify-content:flex-start; } .house .nw-legend i { width:10px; height:10px; border-radius:3px; background:var(--c); } .house .hint { font-style:italic; opacity:.8; }
.panels { display:flex; flex-direction:column; gap:16px; }
.panels .sec { display:flex; flex-direction:column; gap:12px; min-width:0; padding-top:16px; border-top:1px solid var(--nw-line-soft); }
.panels h3 { margin:0; } .panels h3 small { margin-left:6px; font-size:var(--nw-fs-small); font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.hero { display:flex; flex-wrap:wrap; align-items:center; gap:4px 12px; margin:0; color:var(--nw-fg2); } .hero b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; color:var(--nw-fg); }
.panels .k { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.duo { display:grid; grid-template-columns:34px minmax(0, 1fr) 56px; gap:10px; align-items:center; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.duo div { display:flex; gap:2px; height:14px; } .duo i { min-width:3px; border-radius:4px; } .duo:not(.now) div { opacity:.5; } .duo.now b, .duo.now span { color:var(--nw-fg); } .duo b { text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }
.duo .st, .who .st { background:var(--hc-stove); } .duo .el, .who .el { background:var(--hc-demand); } .duo .gz { background:var(--hc-gaz); }
.who { display:grid; gap:6px; margin-top:auto; } .who p { display:grid; grid-template-columns:96px minmax(0, 1fr) 62px; gap:10px; align-items:center; margin:0; font-size:var(--nw-fs-small); }
.who p span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .who i { height:6px; border-radius:3px; background:var(--nw-line-soft); } .who u { display:block; height:100%; border-radius:3px; }
.who b { font-weight:600; text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }
.panels .wcols { flex:1; align-items:end; } .panels .wcols .wbar { max-width:none; } .panels .wcols .wfill .el { background:var(--hc-demand); }
.folds { display:flex; flex-direction:column; gap:4px; }
@container (max-width:679px) { .house .date { display:none; } }
@container (min-width:680px) {
 .house .face { grid-template-columns:300px minmax(0, 1fr); gap:18px 32px; justify-items:stretch; }
 .house .face > .dial { grid-column:1; grid-row:1 / 3; align-self:start; }
 .house .face > .nw-band-text { grid-column:2; grid-row:1; align-self:end; } .house .face > .ct { grid-column:2; grid-row:2; }
 .house .face:not(:has(> .ct)) > .nw-band-text { grid-row:1 / 3; align-self:center; }
 .panels { display:grid; gap:12px; } .panels:is(.n2, .n3) { grid-template-columns:1fr 1fr; }
 .panels .sec { padding:16px 18px; border-top:0; border-radius:16px; background:var(--nw-surface); }
 .panels .wcols { align-items:stretch; } .panels .wcols .wbar { flex:1; height:auto; min-height:150px; } .panels .wcols .wfill { position:absolute; left:0; bottom:0; }
}
@container (min-width:680px) and (max-width:959px) { .panels.n3 .sec:first-child { grid-column:1 / -1; } }
@container (min-width:960px) {
 .panels.n3 { grid-template-columns:1.25fr 1fr 1fr; }
 .cstats { grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); } .cstat:last-child:nth-child(odd) { grid-column:auto; }
}
@container (min-width:1150px) {
 .house .face:has(> .ct) { grid-template-columns:300px minmax(300px, 5fr) minmax(0, 8fr); column-gap:40px; }
 .house .face:has(> .ct) > * { grid-row:1; align-self:center; } .house .face > .ct { grid-column:3; }
}
/* On a light card the bar of the figure at stake is a deeper shade of the card's colour. */
[data-c="calm"] { --vive:#1f6fc8; } [data-c="benefit"] { --vive:#00865c; } [data-c="action"] { --vive:#d65400; } [data-c="urgent"] { --vive:#c8002f; } [data-c="fire"] { --vive:#b47600; }
:host([theme="light"]) .house > * { --tone:color-mix(in oklab, var(--vif) 68%, var(--vive, #55606e)); }
:host([theme="light"][couleurs="tamisees"]) .house > * { --tone:color-mix(in oklab, var(--vif) 82%, var(--vive, #55606e)); }
`;var Sn={volet:["volet","D\xE9plier ou replier la carte"],thermostat:["thermostat","Ouvrir la fen\xEAtre du thermostat"],page:["page","Ouvrir sa page dans l\u2019onglet Chauffage"],boost:["boost","Passer en Boost, et revenir au mode d\u2019avant"],none:["none","Rien"]},Ze=(s,i)=>(s==="maison"?["page","none"]:[...i?["volet"]:[],"thermostat","page","boost","none"]).map(e=>Sn[e]),Qe=(s,i,e)=>e==="hold"?"page":i?"volet":s==="piece"?"thermostat":"none",Ft=[["complete","Compl\xE8te : l\u2019horloge du jour en grand, sa l\xE9gende"],["compacte","Compacte : l\u2019horloge en petit, \xE0 c\xF4t\xE9 de sa phrase"],["ligne","Une ligne : le nom, la temp\xE9rature, le mode"]],En=[["normales","Normales"],["tamisees","Tamis\xE9es"]],jn={piece:"Pi\xE8ce",version:"Version",name:"Titre facultatif",couleurs:"Couleurs",tap_action:"Appui court",hold_action:"Appui long"},Cn={name:"Vide : le titre de la carte.",couleurs:"Tamis\xE9es : les m\xEAmes couleurs, plus douces.",version:"La compacte tient environ deux fois moins de hauteur ; les chiffres de chaque heure restent au survol.",tap_action:"Sur la carte, ailleurs que sur un bouton ou une heure de l\u2019horloge.",hold_action:"Une demi-seconde sur la carte. Au clavier : Maj + Entr\xE9e."},Mn=[["maison","mdi:home-thermometer-outline","La maison","qui chauffe, chaque pi\xE8ce, le froid de la nuit"],["poele","mdi:fireplace","Le po\xEAle","son horloge du jour, sa flamme, ses boutons, les granul\xE9s et l\u2019argent"],["piece","mdi:thermometer","Une pi\xE8ce","son horloge du jour, sa chauffe, ses modes, ce qu\u2019elle co\xFBte"],["planning","mdi:calendar-clock","Le planning","la journ\xE9e de chaque pi\xE8ce et du po\xEAle"]],Pn=s=>{s.preventDefault(),history.pushState(null,"",s.currentTarget.getAttribute("href")??"/hestia/chauffage"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},et=class extends W{constructor(){super(...arguments);this.rooms=[];this.changed=e=>{e.stopPropagation();let t=e.detail.value;this.set({...t.piece?{piece:t.piece}:{},name:(t.name??"").trim(),couleurs:t.couleurs,court:t.version==="ligne",compacte:t.version==="compacte",...t.tap_action?{tap_action:t.tap_action}:{},...t.hold_action?{hold_action:t.hold_action}:{}})}}static{this.properties={hass:{attribute:!1},config:{state:!0},rooms:{state:!0}}}static{this.styles=ce`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:0 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:4px 0 16px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`}setConfig(e){this.config={...e}}connectedCallback(){super.connectedCallback(),this.loadRooms()}async loadRooms(){try{let e=await this.hass?.callWS?.({type:"hestia_heating/view"});this.rooms=(e?.pieces??[]).map(t=>({id:t.id,nom:t.nom}))}catch{}}set(e){let t={...this.config,...e};t.name||delete t.name,t.couleurs!=="tamisees"&&delete t.couleurs,t.card==="maison"&&delete t.card;let n=t.card??"maison";n!=="piece"&&(delete t.piece,delete t.court),n!=="piece"&&n!=="poele"&&delete t.compacte,n==="planning"&&(delete t.tap_action,delete t.hold_action),t.court||delete t.court,(!t.compacte||t.court)&&delete t.compacte;let a=!!t.compacte;for(let[r,c]of[["tap_action","tap"],["hold_action","hold"]]){let l=t[r];l!=null&&(l===Qe(n,a,c)||!Ze(n,a).some(([p])=>p===l))&&delete t[r]}this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}schema(e){let t=(a,r)=>({name:a,required:!0,selector:{select:{mode:"dropdown",options:r.map(([c,l])=>({value:c,label:l}))}}}),n=this.rooms.map(a=>[a.id,a.nom]);return this.config?.piece&&!n.some(([a])=>a===this.config.piece)&&n.push([this.config.piece,this.config.piece]),[...e==="piece"&&n.length?[t("piece",n)]:[],...e==="piece"?[t("version",Ft)]:e==="poele"?[t("version",Ft.slice(0,2))]:[],{name:"name",selector:{text:{}}},t("couleurs",En),...e!=="planning"?[{type:"expandable",name:"",title:"Fonctionnalit\xE9s",icon:"mdi:tune-variant",flatten:!0,expanded:!1,schema:[t("tap_action",Ze(e,!!this.config?.compacte)),t("hold_action",Ze(e,!!this.config?.compacte))]}]:[]]}render(){if(!this.config)return d;let e=this.config,t=e.card??"maison",n={piece:e.piece??this.rooms[0]?.id,version:e.court?"ligne":e.compacte?"compacte":"complete",name:e.name??"",couleurs:e.couleurs==="tamisees"?"tamisees":"normales",tap_action:e.tap_action??Qe(t,!!e.compacte,"tap"),hold_action:e.hold_action??Qe(t,!!e.compacte,"hold")};return o`<p class="note">Choisissez ce que montre la carte. Les thermostats lus, le poêle et les extensions se règlent dans
    <a href="/hestia/chauffage" @click=${Pn}>l’onglet Chauffage</a>.</p>
   <div class="formats" role="radiogroup" aria-label="Format">${Mn.map(([a,r,c,l])=>o`<button type="button" role="radio" aria-checked=${a===t}
     class=${a===t?"on":""} @click=${()=>{a!==t&&this.set({card:a,...a==="piece"&&!e.piece&&this.rooms[0]?{piece:this.rooms[0].id}:{}})}}><ha-icon icon=${r}></ha-icon><b>${c}</b><span>${l}</span></button>`)}</div>
   <ha-form .hass=${this.hass} .data=${n} .schema=${this.schema(t)} .computeLabel=${a=>jn[a.name]??a.name}
     .computeHelper=${a=>Cn[a.name]??""} @value-changed=${this.changed}></ha-form>`}};customElements.get("hestia-heating-card-editor")||customElements.define("hestia-heating-card-editor",et);var ie=new WeakMap;function Wt(s,i){ie.get(s)===i&&ie.delete(s),clearTimeout(i.closing),i.stop?.then(e=>e()).catch(()=>{})}function Nt(s,i,e,t){let n=ie.get(s),a={view:i,error:e,reload:t};if(n){clearTimeout(n.closing),n.closing=void 0;let c=n.last;c&&queueMicrotask(()=>{n.listeners.has(a)&&i(c)})}else{let c={listeners:new Set};n=c,ie.set(s,c),c.stop=s.subscribeMessage(l=>{if(l.reload){Wt(s,c);for(let g of[...c.listeners])g.reload();return}let p;if(l.changes){if(!c.last)return;p={...c.last,...l.changes};for(let g of l.removed??[])delete p[g]}else if(l.view)p=l.view;else return;c.last=p;for(let g of[...c.listeners])g.view(p)},{type:"hestia_heating/subscribe"}),c.stop.catch(l=>{ie.get(s)===c&&ie.delete(s);for(let p of[...c.listeners])p.error(l)})}let r=n;return r.listeners.add(a),()=>{!r.listeners.delete(a)||r.listeners.size||(clearTimeout(r.closing),r.closing=setTimeout(()=>{r.listeners.size||Wt(s,r)},5e3))}}var Ut=s=>(...i)=>({_$litDirective$:s,values:i}),Se=class{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}};var{I:Ba}=Ht;var Rn={},It=(s,i=Rn)=>s._$AH=i;var tt=Ut(class extends Se{constructor(){super(...arguments),this.key=d}render(s,i){return this.key=s,i}update(s,[i,e]){return i!==this.key&&(It(s),this.key=i),e}});var Vt=5e3,Ln=40,qn=40,Tn=.2,Hn="hc-marquee",Gt=typeof HTMLElement>"u"?void 0:class extends HTMLElement{constructor(){super(...arguments);this.round=0}connectedCallback(){this.observer??=new ResizeObserver(()=>this.measure()),this.observer.observe(this);let e=this.firstElementChild;e&&this.observer.observe(e)}disconnectedCallback(){this.observer?.disconnect()}measure(){let e=this.firstElementChild;if(!e||!this.clientWidth)return;let t=this.hasAttribute("moving"),n=e.offsetWidth;if(n<=this.clientWidth+1){t&&(this.removeAttribute("moving"),this.tell(0));return}let a=n+qn,r=Math.round(a/Ln/(1-Tn)*10)/10;this.style.setProperty("--hc-run",`${a}px`),this.style.setProperty("--hc-run-time",`${r}s`),t||this.setAttribute("moving",""),r*1e3!==this.round&&this.tell(r*1e3)}tell(e){this.round=e,this.dispatchEvent(new CustomEvent(Hn,{bubbles:!0,detail:e}))}};Gt&&!customElements.get("hestia-heating-marquee")&&customElements.define("hestia-heating-marquee",Gt);var Dn=s=>o`<hestia-heating-marquee><span class="run">${s}</span><span class="run" aria-hidden="true">${s}</span></hestia-heating-marquee>`,nt=class extends W{constructor(){super(...arguments);this.points=[];this.line=!1;this.index=0;this.leaving=!1;this.rounds=new Map;this.roundDone=!1;this.waiting=!1;this.measured=e=>{this.shown!==void 0&&(this.rounds.set(this.shown,e.detail),this.requestUpdate())};this.lap=e=>{e.animationName!=="hc-run"||e.target.previousElementSibling||(this.roundDone=!0,this.waiting&&(this.next(),this.start()))}}static{this.properties={points:{attribute:!1},line:{type:Boolean,reflect:!0},index:{state:!0},leaving:{state:!0}}}connectedCallback(){super.connectedCallback(),this.leaving=!1,this.start()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.timer),clearTimeout(this.swap)}start(){clearInterval(this.timer),this.timer=setInterval(()=>this.next(),Vt)}get reduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches}willUpdate(e){if(!e.has("points"))return;let t=this.points.findIndex(n=>n.texte===this.shown);if(t>=0){this.index=t;return}if(this.shown===void 0||this.reduced){this.index=0;return}this.leaving=!0,clearTimeout(this.swap),this.swap=setTimeout(()=>{this.index=0,this.leaving=!1},300)}next(){let e=this.getRootNode().host;if(this.points.length<2||document.hidden||e?.matches(":hover, :focus-within"))return;if((this.renderRoot.querySelector("hestia-heating-marquee")?.round??0)&&!this.roundDone){this.waiting=!0;return}this.waiting=!1;let n=()=>{this.index=(this.index+1)%this.points.length,this.leaving=!1};if(this.reduced){n();return}this.leaving=!0,this.swap=setTimeout(n,350)}render(){let e=this.points[this.index%Math.max(1,this.points.length)];if(e?.texte!==this.shown&&(this.roundDone=!1),this.shown=e?.texte,!e)return d;let t=this.index%this.points.length,n=this.points.length>1;return o`<div class=${"say "+e.ton} aria-hidden="true" @hc-marquee=${this.measured} @animationiteration=${this.lap}>
   ${tt(t,o`<div class=${"item"+(this.leaving?" out":"")}>${this.line?o`<i class="dot"></i>`:o`<span class="badge"><ha-icon icon=${e.icone}></ha-icon></span>`}
    <div class="txt">${this.line?d:o`<div class="when">${e.label}</div>`}<div class="x">${Dn(e.texte)}</div></div></div>`)}
   ${n?o`<span class="progress" style=${`--step:${Math.max(Vt,this.rounds.get(e.texte)??0)}ms`}>${this.points.map((a,r)=>r===t?tt(`on-${t}`,o`<i class="on"></i>`):o`<i class=${r<t?"done":""}></i>`)}</span>`:d}</div>
  <ul class="sr" role="status">${this.points.map(a=>o`<li>${a.label} : ${a.texte}</li>`)}</ul>`}static{this.styles=ce`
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
 `}};typeof customElements<"u"&&!customElements.get("hestia-heating-ticker")&&customElements.define("hestia-heating-ticker",nt);var On=440,Bn=386,G=220,K=193,re=148,Fn=118,Ee=184,Wn=190,Kt=104,je=174,Nn=5,H=s=>s.toFixed(1),Me=s=>(s%1440+1440)%1440;function Y(s,i){let e=Me(i)/1440*2*Math.PI-Math.PI/2;return[G+s*Math.cos(e),K+s*Math.sin(e)]}function Ce(s,i,e){let[t,n]=Y(s,i),[a,r]=Y(s,e);return`M${H(t)} ${H(n)}A${s} ${s} 0 ${e-i>720?1:0} 1 ${H(a)} ${H(r)}`}function Un(s,i,e,t){let[n,a]=Y(s,e),[r,c]=Y(i,e),[l,p]=Y(i,t),[g,u]=Y(s,t);return`M${H(n)} ${H(a)}L${H(r)} ${H(c)}A${i} ${i} 0 0 1 ${H(l)} ${H(p)}L${H(g)} ${H(u)}A${s} ${s} 0 0 0 ${H(n)} ${H(a)}Z`}function ge(s,i,e,t=Nn){let n=[],a=0,r=null;for(let c=i;c<=e;c+=t){for(;a<s.length&&s[a][0]<=c;)r=s[a][1],a++;n.push([c,r])}return n}var In=s=>s.map(i=>i[1]).filter(i=>i!=null),at=s=>s.length?s.reduce((i,e)=>i+e,0)/s.length:null;function it(s,i,e){let t=s.length-Me(s.start+s.length);return Array.from({length:24},(n,a)=>{let r=Me(a*60-s.start),c=Math.min(r+60,s.length),l=w=>w&&r<c?In(ge(w,r,Math.max(r,c-1))):[],p=e.level?l(e.level):[],g=p.filter(w=>w>0),u=l(e.sets),m=a*60+30;return{k:a,from:r,to:c,current:r<s.length&&r+60>s.length,ahead:r<t,ton:i.find(w=>w.de<=m&&m<w.a)?.ton??null,temp:at(l(e.temp)),heat:at(l(e.heat)),burn:p.length?g.length/p.length:null,level:at(g),set:u.length?u[u.length-1]:null,energy:e.energy.find(([w])=>Math.abs(w-r)<=1)?.[1]??null}})}function Yt(s,i,e){return i==="flame"?s.burn!=null&&s.burn>0&&s.level!=null?Math.min(1,s.level/e):0:s.heat==null||s.heat<.02?0:Math.min(1,s.heat)}var Vn=s=>["confort","eco","poele","boost"].includes(s)?s:"off";function rt(s,i){let e=Math.max(2,s.max??5),t=Me(s.span.now),n=s.pick,a=s.hours[n??s.last??-1],r=a?s.say(a):null,c=s.hours.find(h=>h.current)?.k??Math.floor(t/60),l=s.pin??n??c,p=(h,k)=>{let y=x=>{h.preventDefault(),h.currentTarget.parentNode?.querySelector(`.hit[data-k="${x}"]`)?.focus()};h.key==="Enter"||h.key===" "?(h.preventDefault(),h.stopPropagation(),s.onPin(s.pin===k?void 0:k)):h.key==="Escape"?s.pin!=null&&(h.stopPropagation(),s.onPin(void 0)):h.key==="ArrowRight"||h.key==="ArrowDown"?y((k+1)%24):(h.key==="ArrowLeft"||h.key==="ArrowUp")&&y((k+23)%24)},g=h=>{s.tap&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),s.tap.run(h))},u=h=>{s.pin!=null&&(h.stopPropagation(),s.onPin(void 0))},m=s.segments.flatMap(h=>{let k=Math.min(5,(h.a-h.de)/4),y=h.de+k,x=h.a-k,$="plan t-"+Vn(h.ton);return[y<t?j`<path class=${$+" gone"} d=${Ce(re,y,Math.min(x,t))}></path>`:d,x>t?j`<path class=${$} d=${Ce(re,Math.max(y,t),x)}></path>`:d]}),w=s.segments.reduce((h,k)=>h+k.a-k.de,0)>=1439,b=s.hours.filter(h=>!h.ahead&&Yt(h,s.kind,e)>0),[_,f]=Y(re,t);return o`<div class=${"wheel"+(n!=null?" picking":"")}><svg viewBox=${s.tight?`${G-je} ${K-je} ${2*je} ${2*je}`:`0 0 ${On} ${Bn}`} role="group" aria-label=${s.label}
   @pointerleave=${()=>s.onHover(void 0)}>
  ${w?d:j`<circle class="track" cx=${G} cy=${K} r=${re}></circle>`}${m}
  ${b.map(h=>j`<path class="warm" style=${`--p:${Math.round(Yt(h,s.kind,e)*100)}%`}
   d=${Ce(Fn,h.k*60+4,h.current?Math.max(h.k*60+10,Math.min(h.k*60+56,t)):h.k*60+56)}></path>`)}
  <path class=${"sel"+(n!=null?" on":"")} d=${a?Ce(re,a.k*60+3,a.k*60+57):""}></path>
  ${s.marks.map(h=>{let[k,y]=Y(re,h.at);return j`<circle class=${"mark "+h.cls} cx=${H(k)} cy=${H(y)} r="8"></circle>`})}
  <circle class="knob" cx=${H(_)} cy=${H(f)} r="11"></circle>
  <circle class="disc" cx=${G} cy=${K} r=${Kt} role=${s.tap?"button":d} tabindex=${s.tap?0:d}
   aria-label=${s.tap?.label??d} @keydown=${g} @click=${u}></circle>
  <text class="hl" x=${G} y=${K-Ee}>0 h</text><text class="hl" x=${G+Ee} y=${K}>6 h</text>
  <text class="hl" x=${G} y=${K+Ee}>12 h</text><text class="hl" x=${G-Ee} y=${K}>18 h</text>
  ${s.hours.map(h=>{let k=s.say(h);return j`<path class="hit" data-k=${h.k} role="button" tabindex=${h.k===l?0:-1} aria-pressed=${s.pin===h.k?"true":"false"}
    aria-label=${`${k.range} : ${k.value}, ${k.lines.filter(Boolean).join(", ")}`} d=${Un(Kt,Wn,h.k*60,h.k*60+60)}
    @pointerenter=${()=>s.onHover(h.k)} @focus=${()=>s.onHover(h.k)} @blur=${()=>s.onHover(void 0)}
    @click=${y=>{y.stopPropagation(),s.onPin(s.pin===h.k?void 0:h.k)}} @keydown=${y=>p(y,h.k)}></path>`})}
 </svg><div class="mid"><div class="rest">${i}</div>
  <div class="pick">${r?o`<div class="ph">${r.range}</div><div class=${"pv"+(r.word?" word":"")}>${r.value}</div>
   <div class="pl">${r.lines[0]}</div><div class="pl dim">${r.lines[1]}</div>`:d}</div></div></div>`}var T=(s,i,e,t,n)=>`M${s+n} ${i}h${e-2*n}a${n} ${n} 0 0 1 ${n} ${n}v${t-2*n}a${n} ${n} 0 0 1 ${-n} ${n}h${-(e-2*n)}a${n} ${n} 0 0 1 ${-n} ${-n}v${-(t-2*n)}a${n} ${n} 0 0 1 ${n} ${-n}z`,st=(s,i,e)=>`M${s-e} ${i}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0`,Xt=(s,i,e="")=>s.map((t,n)=>j`<path class=${`wave rise r${n} ${e}`} d=${`M${t} ${i}c-3-3 3-5 0-8c-3-3 3-5 0-8`}></path>`);function Gn(s){return j`${[0,1,2,3,4,5].map(i=>j`<path class="metal" d=${T(6+i*8.8,18,7,24,3)}></path>`)}
  <path class="foot" d=${T(4,39,56,3,1.5)+T(9,42,4,5,1)+T(51,42,4,5,1)}></path>
  <path class=${"led"+(s?" on":"")} d=${st(57.5,23,1.8)}></path>${s?Xt([17,32,47],16):d}`}function Kn(s){return j`<path class="pipe" d="M8 44H14V40M50 40V44H58M12 21.5H7"></path>
  ${[0,1,2,3,4].map(i=>j`<path class="metal" d=${T(13+i*8,17,6.5,26,3.25)}></path>`)}
  <path class="foot" d=${T(12,20,42,3,1.5)+T(12,37,42,3,1.5)}></path><path class="valve" d=${T(1,16,7,11,3)}></path>
  <path class=${"led"+(s?" on":"")} d=${T(2.5,18,4,1.6,.8)+T(2.5,21,4,1.6,.8)}></path>${s?Xt([22,33,44],16):d}`}function Yn(s){return j`<path class="metal" d=${T(6,10,52,20,6)}></path><path class="foot" d=${T(6,23,52,7,3)}></path>
  <path class="slot" d=${T(12,25,40,2.5,1.25)}></path><path class=${"led"+(s?" on "+s:"")} d=${st(50,16,1.8)}></path>
  ${s?[18,32,46].map((i,e)=>j`<path class=${`wave blow r${e} ${s}`} d=${`M${i} 33c3 3-3 5 0 8c3 3-3 5 0 8`}></path>`):d}`}var Xn="M50 140C15 140 4 110 10 86C16 62 34 52 38 28C40 16 46 6 50 0C56 18 72 30 80 52C88 72 96 92 90 112C84 130 70 140 50 140Z",Jn="M50 140C28 140 20 118 24 100C28 84 40 76 44 58C50 70 62 80 68 96C74 112 72 140 50 140Z",Zn="M50 140C38 140 34 128 36 118C38 108 46 102 48 92C54 102 62 110 62 122C62 134 58 140 50 140Z";function Pe(s,i,e){let t=s>0?.035+.1*Math.min(1,s/Math.max(1,i)):0,n=`translate(${(32-50*t).toFixed(2)} ${(37-140*t).toFixed(2)}) scale(${t.toFixed(3)})`;return j`<defs><linearGradient id="hcFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9733f"></stop>
  <stop offset=".6" stop-color="#f1a066"></stop><stop offset="1" stop-color="#f4ca84" stop-opacity=".75"></stop></linearGradient></defs>
  <path class="s-pipe" d=${T(37,2,6,10,1)}></path><path class="s-body" d=${T(15,13,34,32,4)}></path>
  <path class="s-top" d=${T(13,10,38,5,2)}></path><path class="s-glass" d=${T(20,18,24,21,3)}></path>
  <path class=${"s-bed"+(e?" on":"")} d=${T(23,35,18,3,1.5)}></path>
  ${t?j`<g transform=${n}><path class="flick" fill="url(#hcFlame)" d=${Xn}></path><path class="flick2 s-f2" d=${Jn}></path>
   <path class="flick s-f3" d=${Zn}></path></g>`:d}
  <path class="s-pipe" d=${T(18,45,5,5,1)+T(41,45,5,5,1)}></path><path class=${"s-led"+(e?" on":"")} d=${st(45,12.5,1.6)}></path>`}function Jt(s,i){let e=i==="chauffe";return s==="vanne"?Kn(e):s==="clim"||s==="pac"?Yn(e?"heat":i==="rafraichit"?"cool":null):Gn(e)}function Zt(s,i){let e=i==="chauffe";return s==="vanne"?e?24:30:s==="clim"||s==="pac"?e||i==="rafraichit"?29.5:20:e?23.5:32.5}function ot(s,i,e){return o`<svg class="art" viewBox="0 0 64 52" aria-hidden="true">${s}</svg><div class="ct">${i}</div>${e?o`<div class="cs">${e}</div>`:d}`}function lt(s,i){let e=t=>t.toLocaleString("fr-FR",{maximumFractionDigits:1}).replace("-","\u2212");return o`<div class="ct">${s!=null?`${e(s)}\xB0`:"\u2014"}</div>${i!=null?o`<div class="to"><span>consigne</span><b>${e(i)}°</b></div>`:d}`}var Qn={reservoir:["R\xE9servoir vide ?","mdi:grain"],indisponible:["Ne r\xE9pond plus","mdi:lan-disconnect"],ventilation:["Ventilation","mdi:fan-alert"],sonde:["Sonde de la pi\xE8ce","mdi:thermometer-alert"],enregistrement:["Recorder","mdi:database-alert"],briques:["Briques Hestia-FB","mdi:link-variant-off"]},ea={reservoir:"R\xE9servoir du po\xEAle vide ?",ventilation:"La ventilation du po\xEAle ne suit pas",sonde:"La sonde du po\xEAle semble fig\xE9e",enregistrement:"Des capteurs ne sont pas enregistr\xE9s",briques:"Une brique Hestia ne r\xE9pond plus",radiateurs:"Un radiateur ne r\xE9pond plus"},ta=s=>s.sujet==="indisponible"?/ne répondent plus/.test(s.texte)?"Des capteurs du po\xEAle ne r\xE9pondent plus":"Un capteur du po\xEAle ne r\xE9pond plus":ea[s.sujet]??"Un souci \xE0 v\xE9rifier",Qt=s=>s.pilote?.mode==="flamme"||s.pilote?.mode==="entier"&&!s.pilote.flamme_manuelle,en=["maison","poele","piece","planning"],tn=["volet","thermostat","page","boost","none"],na=500,v=(s,i=1)=>s.toLocaleString("fr-FR",{maximumFractionDigits:i}).replace("-","\u2212"),O=s=>s==null?"\u2014":`${v(s)} \xB0C`,nn=s=>s==null?"\u2014":s>=500?`${v(s/1e3)} kW`:`${v(s,0)} W`,P=s=>s>=100?`${v(s,0)} \u20AC`:`${s.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})} \u20AC`,fe=s=>s&&s[0].toUpperCase()+s.slice(1),B=s=>{let i=Math.round(s);return i<60?`${i} min`:`${Math.floor(i/60)} h${i%60?` ${String(i%60).padStart(2,"0")}`:""}`},we=s=>s.getMinutes()?`${s.getHours()} h ${String(s.getMinutes()).padStart(2,"0")}`:`${s.getHours()} h`,De=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],an=["di","lu","ma","me","je","ve","sa"];function rn(s){let i=s.every(a=>(a.kwh==null||a.eur_elec!=null)&&(a.kg==null||a.eur_gran!=null)&&(a.gaz_kwh==null||a.eur_gaz!=null)),e=a=>(i?a.eur_elec:a.kwh)??0,t=a=>(i?a.eur_gaz:a.chaleur_gaz_kwh)??0,n=a=>i?a.eur_gran??0:Math.max(0,(a.chaleur_kwh??0)-(a.kwh??0)-(a.chaleur_gaz_kwh??0));return{euros:i,el:e,gr:n,gz:t,all:a=>e(a)+n(a)+t(a),fmt:a=>i?P(a):`${v(a,0)} kWh`}}var ct=s=>s.replace(/ ([:;?!])/g,"\xA0$1"),aa={A:"var(--nw-benefit)",B:"var(--nw-benefit)",C:"var(--nw-watch)",D:"var(--nw-watch)",E:"var(--nw-act)",F:"var(--nw-act)",G:"var(--nw-alert)"},wt=(s,i)=>{let e=s/12*Math.PI-Math.PI/2;return[170+Math.cos(e)*i,170+Math.sin(e)*i]},Re=(s,i)=>wt(s,i).map(e=>e.toFixed(1)).join(" "),ia=s=>v(s,s<1?2:1),pt=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"];function dt(s){let i=new Date(s),e=new Date,t=new Date(e);return t.setDate(t.getDate()+1),i.toDateString()===e.toDateString()?we(i):i.toDateString()===t.toDateString()?`demain ${we(i)}`:`${De[i.getDay()]} ${we(i)}`}var un=s=>+s.slice(11,13)*60+ +s.slice(14,16),Oe=s=>{let i=un(s);return i%60?`${Math.floor(i/60)} h ${String(i%60).padStart(2,"0")}`:`${i/60} h`},Le=(s,i)=>!i||s.slice(0,10)===i?Oe(s):`demain ${Oe(s)}`,qe=s=>{let[i,e,t]=s.split("-").map(Number);return new Date(i,e-1,t)},ut={eteint:"\xE9teint",allumage:"allumage",chauffe:"chauffe",nettoyage:"nettoyage",extinction:"extinction",alarme:"alarme",inconnu:"inconnu"},ht={poele:"po\xEAle en chauffe",confort:"confort",eco:"\xE9co",hors_gel:"hors gel",boost:"boost",arret:"arr\xEAt"},ra={poele:"En chauffe",confort:"Confort",eco:"\xC9co",hors_gel:"Hors gel",boost:"Boost",arret:"Arr\xEAt"},sa={radiateur:"Radiateur \xE9lectrique",vanne:"Radiateur \xE0 eau",clim:"Climatisation",pac:"Pompe \xE0 chaleur",poele:"Po\xEAle",autre:"Chauffage"},X={frost:"Hors gel",eco:"\xC9co",comfort:"Confort",boost:"Boost",away:"Absent",sleep:"Nuit",home:"Pr\xE9sent",activity:"Activit\xE9"},mt={frost:"off",eco:"cold",comfort:"heat",boost:"act",away:"off",sleep:"cold",home:"heat",activity:"act"},sn=Object.keys(X),on=s=>{let i=sn.indexOf(s);return i<0?sn.length:i},gt=1e4,oa=5e3,ln=15e4,la=4.176,cn=6e5,Te=s=>s.prix_energie?.kwh??s.prix_kwh??null,ca=(s,i)=>s.prix_energie?.kwh!=null?`Prix de Hestia \xC9nergie en ce moment${s.prix_energie.periode?` (${vt[s.prix_energie.periode]??s.prix_energie.periode})`:""} : ${v(i,4)} \u20AC le kWh, en attendant ses prix heure par heure`:`Prix des r\xE9glages : ${v(i,4)} \u20AC le kWh`,pn=["hc","hp","base"],He=[["jour","Hier"],["semaine","7 jours"],["mois","30 jours"]],dn={jour:"hier",semaine:"sur 7 jours",mois:"sur 30 jours"},vt={hc:"heures creuses",hp:"heures pleines",base:"tarif unique"},pa=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="16" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg>`,ft=j`<svg class="wv" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M8 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2M12 14c-1.6-1.6 1.6-2.6 0-4.2s1.6-2.6 0-4.2"></path></svg>`,da=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M6.3 6.3a8 8 0 1 0 11.4 0"></path></svg>`,ua=j`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`,ha=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6M17 7l-6 6M5 21l4.5-1.5 4-4-3-3-4 4z"></path></svg>`,ma=j`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>`,ga=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7v10M8 7v10M12 7v10M16 7v10M20 7v10M2 19h20M2 5h20"></path></svg>`,bt=class extends W{constructor(){super();this._before={};this._config={type:"custom:hestia-heating-card",card:"maison"};this._dayAt=0;this._dayFor="";this._histAt=0;this._histFor="";this._figAt=0;this._drawers={},this._tabs={bilan:"semaine",bilanp:"semaine"}}static{this.styles=[le(Ot),le(Bt)]}static{this.properties={_view:{state:!0},_day:{state:!0},_hist:{state:!0},_error:{state:!0},_pending:{state:!0},_refused:{state:!0},_drawers:{state:!0},_tabs:{state:!0},_fig:{state:!0},_confirm:{state:!0},_busy:{state:!0},_sent:{state:!0},_hover:{state:!0},_pin:{state:!0}}}static getStubConfig(){return{card:"maison"}}static getConfigElement(){return document.createElement("hestia-heating-card-editor")}setConfig(e){let t=e.card??"maison";if(!en.includes(t))throw new Error(`card: ${t} ? (${en.join(", ")})`);for(let n of["tap_action","hold_action"])if(e[n]!=null&&!tn.includes(e[n]))throw new Error(`${n}: ${e[n]} ? (${tn.join(", ")})`);this._config={...e,card:t},e.couleurs==="tamisees"?this.setAttribute("couleurs","tamisees"):this.removeAttribute("couleurs")}getCardSize(){let e=this._config.card,t=!!this._config.compacte;return e==="piece"&&this._config.court?2:e==="piece"?t?6:11:e==="poele"?t?7:13:e==="planning"?6:5}getGridOptions(){let e=this._config.card;return e==="planning"?{columns:"full",rows:"auto"}:e==="maison"?{columns:"full",rows:"auto",min_columns:6}:{columns:12,rows:"auto",min_columns:6}}set hass(e){let t=this._hass?.connection!==e.connection;this._hass=e,this.setAttribute("theme",e.themes?.darkMode===!1?"light":"dark"),(t||!this._stop)&&this._follow()}connectedCallback(){super.connectedCallback(),this._follow()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow()}_unfollow(){this._stop?.(),this._stop=void 0,window.clearTimeout(this._again)}_follow(){this._unfollow(),!(!this._hass||!this.isConnected)&&(this._stop=Nt(this._hass.connection,e=>{this._view=e,this._error=void 0,this._maybeDay()},e=>{this._stop=void 0,this._error=e.message??"Hestia Chauffage ne r\xE9pond pas.",this._again=window.setTimeout(()=>this._follow(),3e4)},()=>{this._stop=void 0,this._again=window.setTimeout(()=>this._follow(),2e3)}))}_maybeDay(){let e=this._config,t=this._view,n=e.card==="piece"&&!e.court&&t?this._roomOf(t):void 0;(e.card==="maison"||n)&&this._hass&&Date.now()-this._figAt>=(n?cn:12e4)&&(this._figAt=Date.now(),this._hass.callWS({type:"hestia_heating/maison"}).then(c=>{this._fig=c}).catch(()=>{}));let a=e.card==="poele"?"poele":n?`piece/${n.id}`:"";if(!a||!this._hass)return;a!==this._dayFor&&(this._day=void 0,this._hover=this._pin=void 0),a!==this._histFor&&(this._hist=void 0),(a!==this._dayFor||Date.now()-this._dayAt>=12e4)&&(this._dayFor=a,this._dayAt=Date.now(),this._hass.callWS({type:"hestia_heating/day",cible:a,heures:24}).then(c=>{this._day=c}).catch(()=>{}));let r=!!t?.prix_energie&&!!this._hist?.stat&&!this._hist.energie&&Date.now()-this._histAt>=6e4;(a!==this._histFor||r||Date.now()-this._histAt>=cn)&&(this._histFor=a,this._histAt=Date.now(),this._hass.callWS({type:"hestia_heating/historique",cible:a}).then(c=>{this._hist=c}).catch(()=>{}))}_open(e){history.pushState(null,"","/hestia/chauffage"+(e?"/"+e:"")),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))}_info(e,t){return o`<button class="nw-info" aria-label=${t} @click=${()=>this._open(e)}></button>`}_chip(e){return o`<span class=${"nw-chip "+e.ton}>${e.texte}</span>`}_more(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}render(){let e=this._view;if(this._error)return o`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">${this._error}</p></ha-card>`;if(!e||!e.pret)return o`<ha-card><div class="head"><h2 class="nw-title">Chauffage</h2></div><p class="empty">Lecture des thermostats…</p></ha-card>`;let t=this._config.card;if(t==="piece"){let n=this._roomOf(e),a=n&&this._action("tap",e),r=n&&!this._config.court;return r&&this._config.compacte?this._pressable(o`${this._room(e)}`,"clock small "+(this._unfolded()?"open":"folded"),e):this._pressable(o`${this._room(e)}`,(a?"tap ":"")+(r?"clock":""),e)}return t==="poele"&&e.poele&&this._config.compacte?this._pressable(o`${this._stove(e)}`,"clock small "+(this._unfolded()?"open":"folded"),e):t==="poele"?this._pressable(o`${this._stove(e)}`,e.poele?"clock":"",e):t==="planning"?o`<ha-card>${this._planning(e)}</ha-card>`:this._pressable(o`${this._house(e)}`,this._action("tap",e)?"tap":"",e)}_head(e,t,n){return o`<div class="chead"><div class="ttl"><h2 class="nw-title">${e}</h2>${t?o`<div class="sub">${t}</div>`:d}</div>
   <div class="pills">${n}</div></div>`}_foot(e,t,n){return o`<div class="foot" @click=${a=>a.stopPropagation()}><button class="nw-badge setb" aria-label=${t} @click=${()=>this._open(e)}>${pa}${n}</button></div>`}_unfolded(){return!!this._drawers.carte}_fold(){this._drawers={...this._drawers,carte:!this._unfolded()}}_compact(e){let t=this._unfolded();return o`<div class="glow" style=${`--c:var(${e.tone})`} aria-hidden="true"></div>
   <div class="top compact"><div class="chead"><h2 class="nw-title">${e.title}</h2><div class="pills">${e.pill}</div>
     ${e.ticker?o`<div class="say line ticker">${e.ticker}</div>`:o`<p class=${"say line "+(e.say?.ton??"")} title=${e.say?.texte??""}>${e.say?.texte??""}</p>`}</div>
    <div class="pair">${e.clock}<div class="side"><div class="face">${e.side}</div>${e.legend}</div></div>
   </div>
   ${t?o`<div class="unfold">${e.body()}</div>`:d}
   <button class="handle" aria-expanded=${t?"true":"false"} aria-label=${t?"Replier la carte":"D\xE9plier la carte"}
    @click=${n=>{n.stopPropagation(),this._fold()}}><i></i></button>`}_artPill(e,t,n,a,r=25){return o`<span class=${"pill art-pill "+t+(a?"":" solo")} role="img" aria-label=${n} title=${n}><svg class="art" viewBox=${`0 ${r-27} 64 54`} aria-hidden="true">${e}</svg>${a?o`<b>${a}</b>`:d}</span>`}_roomArtPill(e,t,n){if(e.badge.ton==="alert"||e.badge.ton==="act"||e.etat==="arret"||e.etat==="inconnu")return this._artPill(t,e.badge.ton==="alert"||e.badge.ton==="act"?e.badge.ton:"off",e.badge.texte,e.badge.texte,n);if(e.etat==="chauffe"&&e.poele)return this._artPill(t,"stove","Chauffe par le po\xEAle","",n);if(e.etat==="chauffe"||e.etat==="rafraichit"){let r=e.etat==="rafraichit",c=e.demande_pct,l=r?"Rafra\xEEchit":"Chauffe";return this._artPill(t,r?"cold":"heat",c!=null?`${l}, demande ${c} %`:l,c!=null?`${c} %`:"",n)}return this._artPill(t,"off","Ne chauffe pas","",n)}_roomTone(e){return e.badge.ton==="alert"?"--nw-alert":e.etat==="chauffe"?"--nw-fire":"--nw-cold"}_stoveTone(e){return e.etat==="alarme"?"--nw-alert":e.en_feu?"--nw-fire":"--nw-cold"}_crest(e,t,n,a,r,c){return o`<div class="lueur" data-c=${e} aria-hidden="true"></div><div class="nw-band crest haut" data-c=${e}>
   <div class="chead"><div class="ttl"><h2 class="nw-title">${t}</h2></div><div class="pills">${n}</div></div>
   <p class="nw-band-kicker">${a}</p><p class=${"nw-band-title"+(r.length>22?" long":"")}>${ct(r)}</p>
   ${c&&c!==d?o`<p class="nw-band-line">${c}</p>`:d}</div>`}_roomMood(e){return e.badge.ton==="alert"?"urgent":e.badge.ton==="act"?"action":e.etat==="chauffe"?"fire":"calm"}_stoveMood(e){return e.etat==="alarme"||e.alarme||e.phrase?.ton==="alert"?"urgent":e.conso?.brasier?.a_nettoyer||e.pilote?.mode==="entier"&&e.pilote.conduite?.question?"action":e.en_feu?"fire":e.phrase?.ton==="act"?"neutral":"calm"}_roomWords(e){let t=e.temperature,n=e.consigne;return e.badge.ton==="alert"||e.badge.ton==="act"?["\xC0 voir",e.raison??fe(e.badge.texte)]:e.etat==="inconnu"?["Maintenant","Le thermostat ne r\xE9pond pas"]:e.etat==="arret"?["Maintenant","Thermostat \xE0 l\u2019arr\xEAt"]:e.etat==="chauffe"?[e.poele?"Chauffe par le po\xEAle":e.demande_pct!=null?`Chauffe \xE0 ${e.demande_pct} %`:"En chauffe",n==null?"En chauffe":t!=null&&t>=n?`Tient ${O(n)}`:`Monte vers ${O(n)}`]:e.etat==="rafraichit"?["Rafra\xEEchit",n!=null?`Descend vers ${O(n)}`:"Rafra\xEEchit"]:t!=null&&n!=null&&t<n-.5?["Maintenant",`Consigne ${O(n)}`]:["Maintenant","\xC0 temp\xE9rature"]}_drawer(e,t,n,a,r,c=""){let l=this._drawers[e]??a;return o`<div class=${"dbox "+c} @click=${p=>p.stopPropagation()}>
   <button class="nw-fold-head drawer" aria-expanded=${l?"true":"false"} @click=${()=>{this._drawers={...this._drawers,[e]:!l}}}>
    <span class="dt"><span class="nw-label">${t}</span>${n?o`<span class="nw-sum">${n}</span>`:d}</span><span class="nw-chevron"><i class="nw-chev"></i></span></button>
   ${l?o`<div class="dbody">${r()}</div>`:d}</div>`}_tabbar(e,t,n){let a=this._tab(e,t);return o`<div class="tabs" role="tablist" aria-label=${n}>${t.map(([r,c])=>o`<button class="tab" role="tab"
   aria-selected=${r===a?"true":"false"} @click=${()=>{this._tabs={...this._tabs,[e]:r}}}>${c}</button>`)}</div>`}_tab(e,t){let n=this._tabs[e];return t.some(a=>a[0]===n)?n:t[0][0]}async _press(e,t,n=!1){if(n&&this._confirm!==e){this._confirm=e,window.setTimeout(()=>{this._confirm===e&&(this._confirm=void 0)},oa);return}this._confirm=void 0,this._busy=e,this._refused=void 0;try{await t()}catch(a){this._refused=`Ce n\u2019est pas pass\xE9 : ${a.message??"pas de r\xE9ponse"}.`}finally{this._busy=void 0}}_service(e){let[t,n]=e.service.split(".");return this._hass.callService(t,n,{...e.donnees??{},entity_id:e.entity_id})}async _power(e,t,n){let a;try{a=await this._hass.callWS({type:"hestia_heating/poele_bouton",geste:t?"eteindre":"allumer"})}catch(c){if(c.code!=="unknown_command")throw c;await this._service(n),a={ok:!0}}if(!a.ok)throw this._sent=void 0,new Error(a.erreur??"pas de r\xE9ponse");let r={lit:t,at:Date.now()};this._sent=r,window.setTimeout(()=>{this._sent===r&&this._stoveLit()===t&&(this._sent={...r,late:!0})},ln)}_stoveLit(){let e=this._view?.poele;return e?!!(e.allume??(e.en_feu||e.etat==="allumage")):void 0}_powerNote(e){let t=this._sent;return t&&t.lit!==e?this._refused??null:t?.late?`Le po\xEAle n\u2019a pas pris l\u2019ordre \xAB ${t.lit?"\xC9teindre":"Allumer"} \xBB : il n\u2019a pas chang\xE9 d\u2019\xE9tat. Sa liaison (cloud ou Bluetooth) ne r\xE9pond peut-\xEAtre pas : r\xE9essayez, ou essayez depuis son application.`:this._refused??null}_toSettings(){return o`<button class="link" @click=${()=>this._open("reglages")}>Ouvrir les réglages</button>`}_roomOf(e){return e.pieces.find(t=>t.id===this._config.piece)??e.pieces[0]}_pressRoom(e){let t=this._config.card;return t==="piece"?this._roomOf(e):t==="poele"?e.pieces.find(n=>n.poele):void 0}_action(e,t){let n=this._config.card,a=!!this._config.compacte&&!this._config.court&&(n==="piece"||n==="poele"),c=(e==="tap"?this._config.tap_action:this._config.hold_action)??(e==="hold"?"page":a?"volet":n==="piece"?"thermostat":"none"),l=this._pressRoom(t);return c==="volet"&&!a&&(c="none"),c==="thermostat"&&!l?.principal&&(c=n==="piece"?"page":"none"),c==="boost"&&(!l?.principal||l.recopie||!(l.modes??[]).includes("boost"))&&(c="none"),c==="none"?"":c}_act(e,t){let n=this._config.card,a=this._pressRoom(t);e==="volet"?this._fold():e==="thermostat"&&a?.principal?this._more(a.principal):e==="page"?this._open(n==="piece"&&a?"pieces/"+a.id:n==="poele"?"poele":""):e==="boost"&&a&&this._boost(a)}_boost(e){if(e.principal)if(e.preset==="boost"){let t=this._before[e.principal]??((e.modes??[]).includes("comfort")?"comfort":(e.modes??[]).find(n=>n!=="boost"&&n!=="none"));t&&this._setMode(e,t)}else e.preset&&(this._before[e.principal]=e.preset),this._setMode(e,"boost")}_own(e){return e.composedPath().some(t=>t instanceof Element&&t!==e.currentTarget&&(["BUTTON","A","INPUT","SELECT","TEXTAREA"].includes(t.tagName)||t.classList.contains("unfold")||t.classList.contains("hit")||t.getAttribute("role")==="tab"))}_pressable(e,t,n){let a=this._action("tap",n),r=this._action("hold",n),c=m=>{!r||m.button!==0||this._own(m)||(window.clearTimeout(this._hold?.timer),this._hold={x:m.clientX,y:m.clientY,held:!1,timer:window.setTimeout(()=>{this._hold&&(this._hold.held=!0,this._act(r,n))},na)})},l=m=>{this._hold&&!this._hold.held&&Math.hypot(m.clientX-this._hold.x,m.clientY-this._hold.y)>10&&(window.clearTimeout(this._hold.timer),this._hold=void 0)},p=()=>{this._hold&&!this._hold.held&&(window.clearTimeout(this._hold.timer),this._hold=void 0)};return o`<ha-card class=${t} tabindex=${a||r?0:d} @pointerdown=${c} @pointermove=${l} @pointerup=${p} @pointercancel=${p} @pointerleave=${p}
   @click=${m=>{if(this._hold?.held){this._hold=void 0;return}if(this._own(m))return;let b=m.composedPath().some(_=>_ instanceof Element&&_.classList.contains("wheel"))&&a==="volet"?this._config.card==="piece"&&this._pressRoom(n)?.principal?"thermostat":"":a;b&&this._act(b,n)}} @keydown=${m=>{if(m.key!=="Enter"&&m.key!==" "||this._own(m)||m.target!==m.currentTarget)return;m.preventDefault();let w=m.shiftKey?r:a;w&&this._act(w,n)}} @contextmenu=${m=>{this._hold?.held&&m.preventDefault()}}>${e}</ha-card>`}_modeButtons(e){return!!e.principal&&(e.modes??[]).some(t=>t!=="none")}_modes(e){let t=[...e.modes??[]].filter(p=>p!=="none").sort((p,g)=>on(p)-on(g));if(!t.length||!e.principal)return d;let n=this._pending,a=n&&n.id===e.principal&&Date.now()-n.at<gt&&e.preset!==n.mode?n.mode:null,r=a??e.preset,c=!!e.recopie,l=p=>e.consignes?.[p]??(p===e.preset&&!a?e.consigne:null);return o`<div class="modes" role="group" aria-label="Mode du thermostat" style=${`--n:${Math.min(t.length,4)}`} @click=${p=>p.stopPropagation()}>
   ${t.map(p=>o`<button type="button" class=${"mode "+(mt[p]??"heat")+(p===r?" on":"")} aria-pressed=${p===r} ?disabled=${c}
     title=${c?"Thermostat recopi\xE9 d\u2019une autre maison : rien ne lui est envoy\xE9.":""} @click=${()=>this._setMode(e,p)}><span class="mw">${X[p]??p}</span>${l(p)!=null?o`<span class="mt">${v(l(p))}°</span>`:d}</button>`)}</div>
   ${e.vt?.temporise&&t.includes("boost")&&!c&&!this._config.compacte?o`<div class="timed" @click=${p=>p.stopPropagation()}>${e.vt.derogation?.mode?o`<button type="button" class="link" @click=${()=>this._timed(e,null)}>Arrêter le ${(X[e.vt.derogation.mode]??e.vt.derogation.mode).toLowerCase()} et reprendre le planning</button>`:o`<button type="button" class="mode act" @click=${()=>this._timed(e,60)}><span class="mw">Boost 1 h</span><span class="mt">puis le planning</span></button>`}</div>`:d}
   ${c?o`<p class="note">Thermostat recopié d’une autre maison : les modes se choisissent là-bas.</p>`:this._refused?o`<p class="note bad">${this._refused}</p>`:d}`}async _timed(e,t){if(!(!this._hass||!e.principal||e.recopie)){this._refused=void 0;try{await this._hass.callService("versatile_thermostat",t?"set_timed_preset":"cancel_timed_preset",t?{entity_id:e.principal,preset:"boost",duration_minutes:t}:{entity_id:e.principal})}catch(n){this._refused=`Le thermostat n\u2019a pas pris le boost : ${n.message??"pas de r\xE9ponse"}.`}}}async _setMode(e,t){if(!(!this._hass||!e.principal||e.recopie||t===e.preset)){this._pending={id:e.principal,mode:t,at:Date.now()},this._refused=void 0,window.setTimeout(()=>{this._pending?.at&&Date.now()-this._pending.at>=gt&&(this._pending=void 0)},gt+50);try{await this._hass.callService("climate","set_preset_mode",{entity_id:e.principal,preset_mode:t})}catch(n){this._pending=void 0,this._refused=`Le thermostat n\u2019a pas pris \xAB ${X[t]??t} \xBB : ${n.message??"pas de r\xE9ponse"}.`}}}_house(e){let t=this._fig,n=e.dehors,a=this._advice(e,t),r=e.planning.maintenant_min,c=e.planning.prochains[0],l=`${Math.floor(r/60)} h ${String(r%60).padStart(2,"0")}`,p=e.planning.jour?new Date(e.planning.jour+"T12:00"):new Date,g=`${De[p.getDay()]} ${p.getDate()} ${pt[p.getMonth()]}`,u=n?.nuit_min!=null?`${O(n.nuit_min)} cette nuit`:"",m=b=>b.stopPropagation(),w=[o`<section class="sec"><h3 class="nw-title">Les pièces <small>température / consigne</small></h3>
    <div class="rooms" role="list">${e.pieces.map(b=>this._houseRoom(b))}</div></section>`,t?this._cost(e,t):null,t?this._week(t):null].filter(b=>b&&b!==d);return o`<div class="nw-band crest house" data-c=${a.c}>
    <div class="cr-top"><h2 class="nw-title">${this._config.name||"Chauffage"}</h2><span class="cr-r">${u?o`<span>${u}</span>`:d}<span class="date">${g}</span><span>${l}</span></span>${this._info("","Ouvrir l\u2019onglet Chauffage")}</div>
    <div class="face"><div class="nw-band-text"><p class="nw-band-kicker">${a.kicker}</p>
      <p class=${`nw-band-title${a.title.length>24?" long":""}`}>${ct(a.title)}</p>${a.line?o`<p class="nw-band-line">${ct(a.line)}</p>`:d}
      ${a.stake?o`<div class="stake"><p><b>${a.stake.n}</b> ${a.stake.rest}</p>${a.stake.part!=null?o`<div aria-hidden="true"><i style=${`width:${(Math.max(0,Math.min(1,a.stake.part))*100).toFixed(1)}%`}></i></div>`:d}</div>`:d}
      ${a.buttons?o`<div class="gestes" @click=${m}>${a.buttons}</div>`:d}
      ${this._refused?o`<p class="more" role="alert">${this._refused}</p>`:d}
      ${a.note?o`<p class="more">${a.note}</p>`:d}
      ${a.also?o`<p class="more"><b>Aussi</b> ${a.also}</p>`:d}
      ${c?o`<p class="more"><b>Ensuite</b> ${dt(c.a)}, ${c.texte}</p>`:d}</div>
     ${this._circle(e,t)}${t?this._figures(e,t):d}</div></div>
   <div class=${`panels n${w.length}`}>${w}</div>
   ${t?o`<div class="folds">${this._monthFold(t)}${this._report(e,t)}${this._houseFold(e,t)}</div>`:d}`}_advice(e,t){let n=e.poele,a=o`<button class="go" @click=${()=>this._open("poele")}>Voir le poêle</button>`;if(n&&(n.etat==="alarme"||n.alarme)){let u=n.alarme_texte??"";return{c:"urgent",kicker:"Le po\xEAle est en alarme",title:/granul|pellet|réservoir/i.test(u)||!!n.soucis?.some(w=>w.sujet==="reservoir")?"Remettez des granul\xE9s":"Regardez le po\xEAle",line:u?`Il affiche \xAB ${u} \xBB. Une fois r\xE9gl\xE9, acquittez l\u2019alarme sur le po\xEAle.`:"Une fois r\xE9gl\xE9, acquittez l\u2019alarme sur le po\xEAle.",buttons:a}}let r=n?.pilote?.mode==="entier"?n.pilote.conduite?.question:null;if(n&&r&&(r.sujet==="saison"||r.sujet==="flamme1")){let u=r.sujet==="flamme1",m=this._busy==="oui"||this._busy==="non"||!!n.copie,w=b=>()=>void this._press(b,()=>this._hass.callWS({type:"hestia_heating/repondre",reponse:b}));return{c:"action",kicker:"Hestia vous demande",title:u?"Passer en flamme 1 ?":"Allumer le po\xEAle ?",line:u?n.pilote?.texte??"":r.texte,buttons:o`<button class="go" ?disabled=${m} @click=${w("oui")}>${u?"Oui, flamme 1":"Oui, allumer"}</button><button ?disabled=${m} @click=${w("non")}>Non</button>`,note:r.reste_min!=null?u?`Sans r\xE9ponse dans ${r.reste_min} min, le po\xEAle reste en flamme 2.`:`Sans r\xE9ponse dans ${r.reste_min} min, Hestia garde le boost et surveille la pi\xE8ce.`:void 0}}let c=n?.conso?.brasier;if(n&&c?.a_nettoyer)return{c:"action",kicker:"\xC0 faire",title:"Nettoyez le brasier",line:n.en_feu?"Le po\xEAle br\xFBle : attendez qu\u2019il soit \xE9teint et froid.":"Le po\xEAle est \xE9teint : d\xE8s qu\u2019il est froid, c\u2019est le bon moment.",stake:c.kg!=null?{n:`${v(c.kg)} kg br\xFBl\xE9s`,rest:`depuis le dernier nettoyage, pour ${v(c.seuil_kg)} kg pr\xE9vus`,part:c.kg/Math.max(1,c.seuil_kg)}:void 0,buttons:o`<button class="go" ?disabled=${this._busy==="clean"} @click=${()=>this._press("clean",()=>this._hass.callWS({type:"hestia_heating/brasier_nettoye"}),!0)}>${this._confirm==="clean"?"Remettre \xE0 z\xE9ro ?":"J\u2019ai nettoy\xE9"}</button>`};if(n?.securite&&n.securite.raison!=="eteint")return{c:"action",kicker:"S\xE9curit\xE9 de Hestia",title:"Le po\xEAle ne d\xE9marre plus",line:n.securite.texte,buttons:a};if(n?.phrase?.ton==="alert"){let[u,...m]=n.phrase.texte.split(" : ");return{c:"urgent",kicker:"Le po\xEAle",title:u,line:m.length?`${fe(m.join(" : "))}.`:"",buttons:a}}let l=n?.soucis?.[0];if(l)return{c:"neutral",kicker:"\xC0 v\xE9rifier",title:ta(l),line:l.texte,buttons:a};let[p,g]=t?.bilan?.conseils.semaine??[];if(p){let u=t.bilan.maison.mois,m=u&&u.jours>=20?u.tuiles.cout?.eur:null;return{c:"benefit",kicker:p.gain_mois!=null?"Pour d\xE9penser moins":"Pour plus de confort",title:p.court??p.titre,line:p.ligne??p.texte,stake:p.gain_mois==null?void 0:{n:`Environ ${v(p.gain_mois,p.gain_mois<10?1:0)} \u20AC par mois`,rest:m?`\xE0 gagner, sur ${v(m,0)} \u20AC de chauffage`:"\xE0 gagner",part:m?p.gain_mois/m:void 0},also:g?.titre}}return{c:e.maison.etat==="chauffe"?"fire":"calm",kicker:"En ce moment",title:"Rien \xE0 faire",line:e.maison.titre}}_elec(e){return e.pieces.some(t=>!t.poele&&["clim","pac","plancher"].includes(t.type??""))?"\xC9lectrique":"Radiateurs"}_circle(e,t){let n=t?.heures?.aujourdhui??{},a=t?.heures?.hier??{},r=e.planning.maintenant_min/60,c=Math.floor(r),l=98,p=(A,z,q,D,S)=>{let F=Array.from({length:24},(N,se)=>(se>c?a[A]?.[se]:n[A]?.[se])??null);return n[A]||a[A]?{rows:F,cls:z,unit:q,of:D,top:Math.max(S,...(n[A]??[]).map(N=>N??0),...(a[A]??[]).map(N=>N??0))}:null},g=p("kwh","el","kWh",this._elec(e)==="Radiateurs"?"de radiateurs":"d\u2019\xE9lectricit\xE9",.3),u=(e.poele?p("kg","st","kg","de granul\xE9s",.5):null)??p("gaz","gz","kWh","de gaz",.5),m=u??g,w=u?g:null,b=this._pin??this._hover,_=A=>{let z=Math.abs(A-(b??A));return Math.min(z,24-z)},f=(A,z,q)=>`M${Re(A+.5,z)}L${Re(A+.5,q)}`,h=Array.from({length:24},(A,z)=>{let q=m?.rows[z]??0,D=w?.rows[z]??0,S=b==null?0:_(z)===0?8:_(z)===1?3:0;return j`<g class=${b==null?"":_(z)===0?"on":_(z)===1?"near":"far"}>${q>0?j`<path class=${z>c?"next":m.cls} d=${f(z,l+1,l+4+q/m.top*40+S)}></path>`:d}
    ${D>0?j`<path class=${z>c?"next":w.cls} d=${f(z,l-13,l-15-D/w.top*24)}></path>`:d}</g>`}),k=A=>{let z=[m,w].filter(S=>!!S&&(S.rows[A]??0)>0),q=S=>`${ia(S.rows[A])} ${S.unit}`,D=`${A} h \u2013 ${A===c?"maintenant":`${A+1} h`}${A>c?" \xB7 hier":""}`;return z.length?[q(z[0]),D,z[1]?`et ${q(z[1])}`:z[0].of]:["\u2014",D,"rien n\u2019a chauff\xE9"]},y=e.pieces.map(A=>A.pente).filter(A=>A!=null&&Number.isFinite(A)),x=y.length?y.reduce((A,z)=>A+z,0)/y.length:null,$=b!=null?k(b):[e.maison.temperature!=null?`${v(e.maison.temperature)}\xB0`:"\u2014","dans la maison",x==null?"":Math.abs(x)<.05?"stable":`${x>0?"+":"\u2212"}${v(Math.abs(x))} \xB0C par heure`],[R,L]=wt(r,l+50),C=(A,z)=>{A.stopPropagation(),this._pin=this._pin===z?void 0:z},M=(A,z)=>{A.key==="Enter"||A.key===" "?(A.preventDefault(),C(A,z)):A.key==="Escape"&&(this._pin=void 0)};return o`<svg class="dial" viewBox="0 0 340 340" role="group" aria-label=${`La maison est \xE0 ${O(e.maison.temperature)}. Le chauffage d\u2019aujourd\u2019hui, heure par heure`} @pointerleave=${()=>{this._hover=void 0}}>
   <circle class="ring" cx="170" cy="170" r=${l-6}></circle><g class="bars24">${h}</g>
   ${[[0,"middle",0],[6,"start",4],[12,"middle",8],[18,"end",4]].map(([A,z,q])=>{let[D,S]=wt(A,l+58);return j`<text x=${D} y=${S+q} text-anchor=${z}>${A} h</text>`})}
   <path class="now" d=${`M${Re(r,l-10)}L${Re(r,l+50)}`}></path><circle class="dot" cx=${R} cy=${L} r="4.5"></circle>
   <text class=${`cv${b!=null?" pk":""}`} x="170" y="168">${$[0]}</text><text class="cl" x="170" y="188">${$[1]}</text><text class="cl" x="170" y="204">${$[2]}</text>
   ${m?Array.from({length:24},(A,z)=>j`<path class="spoke" data-k=${z} d=${f(z,60,164)} tabindex="0" role="button" aria-pressed=${this._pin===z?"true":"false"} aria-label=${k(z).join(", ")}
    @pointerenter=${()=>{this._hover=z}} @focus=${()=>{this._hover=z}} @blur=${()=>{this._hover=void 0}} @click=${q=>C(q,z)} @keydown=${q=>M(q,z)}></path>`):d}</svg>`}_figures(e,t){let n=t.aujourdhui,a=n.argent??{},r=t.energies?.gaz?.etat==="pret",c=t.bilan?.maison?.semaine?.note,l=this._elec(e),p=t.heures,g=(h,k,y,x,$,R=d)=>o`<div class="cstat" style=${`--c:${h}`}><span><i></i>${k}</span><b>${y}${x?o`<small class="u"> ${x}</small>`:d}</b><small>${$}</small>${R}</div>`,u=a.kwh_hc??0,m=Math.max(0,(a.kwh_periode??0)-u),w=[e.poele&&n.kg!=null?g("var(--hc-stove)","Po\xEAle",v(n.kg),"kg",a.granules!=null?o`<strong>${P(a.granules)}</strong> de granulés`:"de granul\xE9s"):null,n.kwh!=null&&(n.kwh>0||!r)?g("var(--hc-demand)",l,v(n.kwh),"kWh",a.electrique!=null?o`<strong>${P(a.electrique)}</strong> d’électricité`:"prix du kWh \xE0 donner dans R\xE9glages",u+m>0?o`<div class="cbar"><i style=${`flex:${m};background:var(--hc-demand)`}></i><i style=${`flex:${u};background:var(--nw-cold)`}></i></div>
     <div class="cbk"><span><i style="background:var(--hc-demand)"></i>${v(m)} pleines</span><span><i style="background:var(--nw-cold)"></i>${v(u)} creuses</span></div>`:d):null,r?n.gaz_direct&&n.gaz_kwh!=null?g("var(--hc-gaz)","Gaz",v(n.gaz_kwh),"kWh",a.gaz!=null?o`<strong>${P(a.gaz)}</strong> pour chauffer`:"pour chauffer"):g("var(--hc-gaz)","Gaz","\u2014","","une fois la journ\xE9e finie"):null,c?g(aa[c.lettre]??"var(--nw-ok)","Note de la semaine",c.lettre,`${c.note}/100`,c.mot,o`<div class="cbar"><i style=${`flex:${c.note};background:var(--c)`}></i><i style=${`flex:${100-c.note}`}></i></div>`):null].filter(Boolean),b=h=>!!(p?.aujourdhui?.[h]||p?.hier?.[h]),_=(h,k)=>o`<span><i style=${`--c:${h}`}></i>${k}</span>`,f=b("kg")||b("kwh")||b("gaz");return!w.length&&!f?d:o`<div class="ct">${w.length?o`<p class="cday">Aujourd’hui</p><div class="cstats">${w}</div>`:d}
   ${f?o`<div class="nw-legend">${e.poele&&b("kg")?_("var(--hc-stove)","po\xEAle"):b("gaz")?_("var(--hc-gaz)","gaz"):d}${b("kwh")?_("var(--hc-demand)",l.toLowerCase()):d}
    ${p?.hier?_("color-mix(in srgb, var(--nw-fg) 22%, transparent)","hier, \xE0 la m\xEAme heure"):d}<span class="hint">touchez une heure pour ses chiffres</span></div>`:d}</div>`}_cost(e,t){let n=t.aujourdhui,a=n.argent??{},r=t.energies?.gaz?.etat==="pret",c=r&&!!n.gaz_direct&&n.gaz_kwh!=null,l=(a.electrique!=null||a.granules!=null||c)&&!(c&&a.gaz==null),[p,g,u]=l?[e.poele?a.granules??0:0,a.electrique??0,c?a.gaz??0:0]:[0,n.kwh??0,c?n.gaz_kwh??0:0],m=p+g+u,w=r&&!c&&!m&&!n.kwh,b=M=>l?P(M):`${v(M)} kWh`,_=w||!l&&n.kwh==null&&!c?"\u2014":b(m),f=t.hier_meme_heure,h=f&&f.base==="eur"===l&&(l||!e.poele&&!r)?f:null,k=Math.max(.01,m,h?.valeur??0),y=t.froid_egal,x=y?.vs_hier,$=y?.dehors_vs_hier,R=(M,A,z,q,D)=>o`<div class=${`duo ${A}`}><span>${M}</span><div>${[["st",z],["gz",D],["el",q]].filter(([,S])=>S>0).map(([S,F])=>o`<i class=${S} style=${`width:${(F/k*100).toFixed(1)}%`}></i>`)}</div><b>${b(z+q+D)}</b></div>`,L=e.pieces.map(M=>({nom:M.nom,poele:M.poele,min:n.pieces?.[M.id]??0})).filter(M=>M.min>=5).sort((M,A)=>A.min-M.min).slice(0,5),C=L[0]?.min??1;return o`<section class="sec"><h3 class="nw-title">Aujourd’hui <small>jusqu’à maintenant</small></h3>
   <p class="hero"><b>${_}</b>${x==null?d:o`<span class=${"pill "+(x===0?"":x<0?"good":"bad")} title="Face à hier, à froid égal">${x===0?"comme hier \xE0 froid \xE9gal":`${x<0?"\u2212":"+"}${Math.abs(x)} % \xE0 froid \xE9gal`}</span>`}</p>
   ${h&&!w?o`${R("auj.","now",p,g,u)}${R("hier","",h.granules,h.electrique,h.gaz??0)}`:d}
   <p class="k">${[w?"Le gaz se compte une fois la journ\xE9e finie.":h?"Hier, \xE0 la m\xEAme heure.":"",$!=null&&Math.abs($)>=.3?`Il fait ${v(Math.abs($))} \xB0C de ${$>0?"plus":"moins"} qu\u2019hier.`:""].filter(Boolean).join(" ")}</p>
   ${r?this._gasNow(t):d}
   ${L.length?o`<div class="who"><span class="k">Temps de chauffe</span>${L.map(M=>o`<p><span>${M.nom}</span><i><u class=${M.poele?"st":"el"} style=${`width:${Math.round(M.min/C*100)}%`}></u></i><b>${B(M.min)}</b></p>`)}</div>`:d}
   ${this._dailyEnergies(t)}</section>`}_week(e){let t=e.jours.slice(-7);if(t.length<2)return d;let{euros:n,el:a,gr:r,gz:c,all:l,fmt:p}=rn(t),g=Math.max(.01,...t.map(l)),u=t.length,m=t.reduce((f,h)=>f+l(h),0),w=t.slice(0,-1).filter(f=>!f.gaz_inconnu),b=w.length?w.reduce((f,h)=>f+l(h),0)/w.length:null,_=(f,h)=>h===u-1?"auj.":an[new Date(f+"T12:00").getDay()];return o`<section class="sec"><h3 class="nw-title">${u} derniers jours</h3>
   <p class="hero"><b>${p(m)}</b>${b!=null?o`<span>${p(b)} par jour</span>`:d}</p>
   <div class="wcols" role="img" aria-label=${t.map((f,h)=>`${_(f.jour,h)} ${f.gaz_inconnu&&!l(f)?"pas encore compt\xE9":p(l(f))}`).join(", ")} style=${`--n:${u}`}>${t.map((f,h)=>{let k=l(f);return o`<div class=${h===u-1?"today":""}><span class="wv">${f.gaz_inconnu&&!k?"\u2014":v(k,n?1:0)}</span>
     <span class="wbar"><span class="wfill" style=${`height:${Math.max(2,Math.round(k/g*100))}%`}>${c(f)>0?o`<i class="gz" style=${`flex:${c(f)}`}></i>`:d}${r(f)>0?o`<i class="st" style=${`flex:${r(f)}`}></i>`:d}${a(f)>0?o`<i class="el" style=${`flex:${a(f)}`}></i>`:d}</span></span>
     <span class="wd">${_(f.jour,h)}</span></div>`})}</div></section>`}_gasNow(e){let t=e.maintenant.gaz_kw,n=e.maintenant.gaz_pieces??[];return t==null?d:o`<div class="csplit gnow"><p><i class="sw gz"></i><span>Gaz en ce moment</span><b>${t>0?`${v(t)} kW`:"chaudi\xE8re \xE0 l\u2019arr\xEAt"}</b></p>
   ${n.map(a=>o`<p class="r"><span>${a.nom}</span><b>${v(a.kw)} kW</b></p>`)}
   ${t>0?o`<span class="k">${n.length?"Partag\xE9 entre les pi\xE8ces qui chauffent, selon leurs radiateurs : une estimation.":"Aucune pi\xE8ce ne chauffe : l\u2019eau chaude, ou la chaudi\xE8re seule."}</span>`:d}</div>`}_dailyEnergies(e){let t=e?.energies;if(!t)return d;let n=(c,l,p)=>(c.etat==="pret"||c.etat==="prise")&&c.semaine&&c.semaine.jours?o`<span><i class=${"sw "+l}></i><b>${p}</b> · environ ${v(c.semaine.kwh/c.semaine.jours,0)} kWh par jour pour chauffer (${c.etat==="prise"?"mesur\xE9":"estim\xE9"})</span>`:d,a=n(t.gaz,"gz","Gaz"),r=n(t.electricite,"el",t.electricite.etat==="prise"?"\xC9lectricit\xE9 du chauffage":"\xC9lectricit\xE9 due au froid");return a===d&&r===d?d:o`<div class="wholines daily">${a}${r}</div>`}_houseRoom(e){return o`<button class="room" role="listitem" @click=${()=>this._open("pieces/"+e.id)}><span class="n">${e.nom}</span>
   ${this._chip(e.badge)}
   <span class="t">${e.temperature!=null?v(e.temperature):"\u2014"}${e.consigne!=null?o` <small>/ ${v(e.consigne)}</small>`:d}${this._slope(e)}</span></button>`}_slope(e){let t=e.pente;if(t==null||!Number.isFinite(t))return d;let n=Math.abs(t)<.05,a=n?"":t>0?"up":"down";return o`<span class=${"slope "+a} title="Pente du thermostat : ce que la pièce gagne ou perd en une heure">${n?"\u2192 stable":`${t>0?"\u2197 +":"\u2198 \u2212"}${v(Math.abs(t),1)} \xB0C/h`}</span>`}_report(e,t){let n=t.bilan;if(!n)return d;let a=this._tab("bilan",He),r=n.maison[a];if(!r)return d;let c=r.tuiles,l=r.note,p=r.qui,g=c.cout,u=c.confort,m=c.reglages,w=L=>(L??[]).slice(0,3).map(C=>`${C.nom} ${B(C.h*60)}`).join(", "),b=(L,C,M,A)=>o`<div class="gtile"><div class="gh"><span class="k">${L}</span>${C?.lettre?o`<span class=${"lt lt-"+C.lettre}>${C.lettre}</span>`:d}</div>
    <b>${M}</b><span class="k">${A}</span></div>`,_={jour:"la veille",semaine:"la semaine d\u2019avant",mois:"les 30 jours d\u2019avant"}[a]??"avant",f=g.vs_avant,h=u.froid_h??0,k=m.trop_h??0,y=m.fenetre_min??0,x=p?.poele_h,$=p?.radiateurs_h??0,R=[l?`${l.lettre} \xB7 ${l.note}/100`:"",dn[a],g.eur!=null?P(g.eur):"",h?"":"aucune pi\xE8ce trop froide"].filter(Boolean).join(" \xB7 ");return this._drawer("bilan","Bilan",R,!1,()=>o`${this._tabbar("bilan",He,"P\xE9riode du bilan")}
   ${l?o`<div class="overall"><span class=${"lt big lt-"+l.lettre}>${l.lettre}</span><b class="n">${l.note}<small> / 100 · ${l.mot}</small></b></div>`:o`<p class="note">${n.jours<7?`La note vient apr\xE8s une semaine de chauffe (${n.jours} jour${n.jours>1?"s":""} connu${n.jours>1?"s":""}).`:"Pas encore assez de chiffres pour noter la maison."}</p>`}
   <div class="gtiles">
    ${b("Ce que \xE7a a co\xFBt\xE9",g,g.eur!=null?P(g.eur):"pas encore",f!=null?f===0?`comme ${_}, \xE0 froid \xE9gal.`:`${Math.abs(f)} % de ${f<0?"moins":"plus"} que ${_}, \xE0 froid \xE9gal.`:g.eur!=null?"":"prix du kWh \xE0 donner dans R\xE9glages.")}
    ${p?b("Qui a chauff\xE9",null,x!=null?`po\xEAle ${B(x*60)}`:`${B($*60)}`,x!=null?`radiateurs ${B($*60)}, pi\xE8ces additionn\xE9es.`:w(p.pieces)||"aucun radiateur."):d}
    ${b("Trop froid",u,u.valeur==null?"pas encore":h?B(h*60):"jamais",h?w(u.pieces):"aucune pi\xE8ce \xE0 plus de 0,5 \xB0C sous sa consigne.")}
    ${b(e.poele?"Radiateurs pour rien":"Chauff\xE9 pour rien",m,m.valeur==null?"pas encore":k?B(k*60):"jamais",[k?`${w(m.pieces)}, d\xE9j\xE0 \xE0 1 \xB0C de trop`:"",y?`${B(y)} fen\xEAtre ouverte`:""].filter(Boolean).join(" ; ")||"aucune pi\xE8ce chauff\xE9e au-dessus de sa consigne.")}
   </div>`,"hfold report")}_roomNote(e,t){let n=this._fig?.bilan?.pieces[e.id]?.semaine,a=n?.note;return a?o`<button class=${"gnote lt-"+a.lettre} aria-label=${`Note de la pi\xE8ce : ${a.lettre}, ${a.note} sur 100. Ouvrir son bilan`} title=${`${a.mot} : ${a.note} / 100 sur 7 jours`}
   @click=${r=>{r.stopPropagation(),this._tabs={...this._tabs,piece:"bilan"},this._drawers=t?{...this._drawers,carte:!0}:{...this._drawers,piece:!0}}}>${a.lettre}<small>${a.note}</small></button>`:d}_roomReport(e){let t=this._fig?.bilan,n=t?.pieces[e.id];if(!n)return o`<p class="note">Le bilan de la pièce arrive après une semaine de chauffe.</p>`;let a=this._tab("bilanp",He),r=n[a],c=r.tuiles,l=r.note,p=(_,f,h,k)=>{let y=c[_];return o`<div class="gtile"><div class="gh"><span class="k">${f}</span>${y?.lettre?o`<span class=${"lt lt-"+y.lettre}>${y.lettre}</span>`:d}</div>
    <b>${h??"pas encore"}</b><span class="k">${k}</span></div>`},g=c.confort,u=c.montee,m=c.reglages,w=c.cout,b=(t.conseils.semaine??[]).filter(_=>_.piece===e.id).length;return o`${this._tabbar("bilanp",He,"P\xE9riode du bilan de la pi\xE8ce")}
   ${l?o`<div class="overall small"><span class=${"lt big lt-"+l.lettre}>${l.lettre}</span><b class="n">${l.note}<small> / 100 · ${l.mot} · ${dn[a]}</small></b></div>`:d}
   <div class="gtiles">
    ${p("confort","Consigne tenue",g.valeur!=null?`${g.valeur} %`:null,g.froid?`sous la consigne surtout ${g.froid}.`:"du temps \xE0 0,5 \xB0C pr\xE8s.")}
    ${p("montee","Mise en chauffe",u.valeur!=null?`${B(u.valeur)} pour +1 \xB0C`:null,u.source==="ihp"?"appris par Intelligent Heating Pilot.":u.source==="pente"?"d\u2019apr\xE8s la pente du thermostat, sur 14 jours.":"en pleine chauffe, sur 14 jours.")}
    ${p("reglages","Chauffe pour rien",m.valeur!=null?`${m.valeur} / 100`:null,m.valeur!=null?[m.trop_min!=null?`${B(m.trop_min)} de chauffe au-dessus de la consigne`:m.trop_h?`${m.trop_h} h au-dessus de la consigne`:"",m.fenetre_min?`${B(m.fenetre_min)} fen\xEAtre ouverte`:""].filter(Boolean).join(", ")||"rien de chauff\xE9 pour rien.":"trop chaud, fen\xEAtre ouverte.")}
    ${p("cout","Co\xFBt",w.eur!=null?P(w.eur):null,w.eur_dj!=null?`${v(w.eur_dj,2)} \u20AC par degr\xE9-jour, estim\xE9 d\u2019apr\xE8s son temps de chauffe.`:"sa part du chauffage, avec les prix.")}
   </div>
   ${r.pourquoi?o`<p class="note left"><b>Ce qui coûte des points :</b> ${r.pourquoi}</p>`:d}
   ${b?o`<p class="callout">${b} conseil${b>1?"s":""} pour cette pièce sur la carte maison.</p>`:d}`}_houseFold(e,t){let n=t.maison,a=n.saison,r=t.bilan?.maison.semaine?.tuiles,c=r?.isolation,l=r?.inertie,p=l?.valeur!=null?l.valeur:n.inertie&&n.inertie.a_15>0?1/n.inertie.a_15:null,g=p==null?null:o`<p>${p>=6?"Elle garde bien sa chaleur.":p>=3?"Elle garde sa chaleur moyennement.":"Elle perd vite sa chaleur."}
   Sans chauffage, elle perd 1 °C en <b>${B(p*60)}</b>.${p>=3?" Couper 2 ou 3 heures en journ\xE9e ne se sent presque pas.":""}</p>`,u=!!a?.gaz_kwh&&!a?.poele_kwh,m=!a||!e.poele&&!u?null:o`<p>${u?"Le gaz":"Le po\xEAle"} fait <b>${u?a.pct_gaz:a.pct_poele} %</b> de la chaleur depuis le début de la saison, ${u?"l\u2019\xE9lectricit\xE9":"les radiateurs"} le reste.</p>`,w=c?.w_par_degre,b=w==null?null:o`<p>Ses murs et fenêtres${c?.lettre?o` : <span class=${"lt lt-"+c.lettre}>${c.lettre}</span>`:""}. Elle perd <b>${v(w,0)} W</b> par degré d’écart avec dehors.</p>`,_=t.fiche,f=_?.isolation,h=_?.inertie,k=_?.chauffage?.principal,y=f?o`<p>Pour ${f.logement}, on attend environ <b>${v(f.w_m2,1)} W</b> par m² et par degré ; la vôtre perd <b>${v(f.mesure,1)}</b>,
   ${f.verdict==="mieux"?"mieux que la moyenne":f.verdict==="moins bien"?"plus que la moyenne":"dans la moyenne"}. <span class="k">Repère approximatif, tiré de la fiche Ma maison.</span></p>`:null,x=h&&p!=null?o`<p>Avec des murs ${h.murs==="lourds"?"lourds":"l\xE9gers"}, on attend environ <b>${B(h.repere_h*60)}</b> pour perdre 1 °C ;
   la vôtre en met ${B(p*60)}.</p>`:null,$=_?.dpe,R=$?o`<p>Votre DPE dit <span class=${"lt lt-"+$.dpe}>${$.dpe}</span> ; pour le chauffage seul, ce que Hestia mesure ${$.verdict==="comme"?"dit la m\xEAme chose":o`ressemble plutôt à <span class=${"lt lt-"+$.mesure}>${$.mesure}</span>`}.
   <span class="k">${$.verdict==="mieux"?"Un DPE compte aussi l\u2019eau chaude et se calcule sur une maison type : il est souvent plus s\xE9v\xE8re.":$.verdict==="moins bien"?"La maison consomme plus que son DPE ne le pr\xE9voit : r\xE9glages, ventilation ou travaux \xE0 revoir.":""}</span></p>`:null,L=k?o`<p>D’après la fiche Ma maison, elle est surtout chauffée par <b>${k.texte}</b>, que Hestia ne mesure pas.</p>`:null,C=[g,x,m,b,y,R,L].filter(Boolean);return this._drawer("maison","Votre maison","ce qui ne change pas d\u2019un jour \xE0 l\u2019autre",!1,()=>C.length?o`<div class="house-says">${C}</div>`:o`<p class="note">${t.apprend?"Hestia relit les jours pass\xE9s de la maison\u2026":"Il faut encore quelques jours de chauffe pour la conna\xEEtre."}</p>`,"hfold")}_monthFold(e){let t=e.jours;if(!t.length)return d;let{euros:n,el:a,gr:r,gz:c,all:l,fmt:p}=rn(t),g=t.reduce((x,$)=>x+a($),0),u=t.reduce((x,$)=>x+r($),0),m=t.reduce((x,$)=>x+c($),0),w=Math.max(.01,...t.map(l)),b=m?`${p(g+u+m)}${g||u?` \xB7 ${p(m)} gaz${g?` \xB7 ${p(g)} \xE9lectrique`:""}${u?` \xB7 ${p(u)} granul\xE9s`:""}`:""}`:`${p(g+u)}${u?` \xB7 ${p(g)} \xE9lectrique \xB7 ${p(u)} granul\xE9s`:""}`,_=t.map(x=>x.dj),f=Math.max(1,..._.map(x=>x??0)),h=t.length,y=_.map((x,$)=>x==null?null:`${(($+.5)/h*100).toFixed(2)},${(100-x/f*92).toFixed(2)}`).filter(Boolean).join(" ");return this._drawer("mois",`${h} dernier${h>1?"s":""} jour${h>1?"s":""}`,b,!1,()=>o`<div class="month" role="img" aria-label=${`${h} jours : ${b}`}>
   <div class="mcols" style=${`--n:${h}`}>${t.map((x,$)=>o`<span class=${$===h-1?"today":""} title=${`${x.jour.slice(8)}/${x.jour.slice(5,7)} : ${x.gaz_inconnu&&!l(x)?"gaz pas encore compt\xE9":p(l(x))}${x.dehors!=null?`, ${v(x.dehors)} \xB0C dehors`:""}`}
     style=${`height:${Math.round(l(x)/w*100)}%`}>${c(x)>0?o`<i class="gz" style=${`flex:${c(x)}`}></i>`:d}${r(x)>0?o`<i class="st" style=${`flex:${r(x)}`}></i>`:d}${a(x)>0?o`<i class="el" style=${`flex:${a(x)}`}></i>`:d}</span>`)}
    ${y?j`<svg class="cold" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=${y} fill="none" vector-effect="non-scaling-stroke"></polyline></svg>`:d}</div>
   <div class="mlegend">${m?o`<span><i class="sw gz"></i>gaz</span>`:d}${u?o`<span><i class="sw st"></i>granulés</span>`:d}${!m||g?o`<span><i class="sw el"></i>électrique</span>`:d}<span><i class="sw cold"></i>froid dehors</span></div>
   ${n?d:o`<p class="note">En kWh de chaleur : sans le prix de chaque jour, les euros ne sont pas comptés.</p>`}</div>`,"hfold")}_window(e){let t=this._day,n=e.planning.maintenant_min;return{d:t,series:t?.series??{},span:{start:t?.debut_min??n,length:t?.fenetre_min??1440,now:n}}}_picker(){return{pick:this._pin??this._hover,pin:this._pin,last:this._last,onHover:e=>{e!=null&&(this._last=e),this._hover=e},onPin:e=>{e!=null&&(this._last=e),this._pin=e}}}_range(e){let t=n=>`${n%24} h`;return e.current?`${t(e.k)} \u2013 maintenant`:`${t(e.k)} \u2013 ${t(e.k+1)}${e.ahead?", \xE0 venir":""}`}_ahead(e,t){return{range:this._range(e),value:e.ton?ra[e.ton]??fe(e.ton):"Rien de pr\xE9vu",word:!0,lines:[`hier : ${e.temp!=null?`${v(e.temp)}\xB0`:"\u2014"}`,t??""]}}_past(e,t){let n=t.filter(a=>!!a);return{range:this._range(e),value:e.temp!=null?`${v(e.temp)}\xB0`:"\u2014",lines:[n[0]??"",n[1]??""]}}_plan(e){return e.ton?`${ht[e.ton]??e.ton} au planning`:null}_next(e,t){let n=Le(e.a,t.planning.jour);return`${e.texte} ${n.startsWith("demain")?n:"\xE0 "+n}`}_soon(e){return e&&Date.parse(e.a)-Date.now()<864e5?e:null}_tile(e,t,n=""){return o`<div class="tile"><b class="v">${e}${n?o`<small class="u">${n}</small>`:d}</b><span class="k">${t}</span></div>`}_bars(e,t,n,a,r){let c=Math.max(0,...e.map(f=>f.valeur??0)),l=e.length-1,p=72,g=e.slice(0,-1).map(f=>f.valeur).filter(f=>f!=null),u=g.length>1?g.reduce((f,h)=>f+h,0)/g.length:null,m=!!r?.some(f=>f&&f.total!=null&&((f.hc??0)>0||(f.base??0)>0)),w=pn.filter(f=>r?.some(h=>(h?.[f]??0)>0)),b=(f,h)=>{let k=c&&f.valeur?Math.max(4,Math.round(f.valeur/c*p)):0,y=r?.[h];return!m||!y||y.total==null||!y.total?o`<span class=${h===l?"today":""} style=${`height:${k}px`}></span>`:o`<span class=${"stack"+(h===l?" today":"")} style=${`height:${k}px`}>${w.map(x=>o`<i class=${x} style=${`flex:${y[x]??0}`}></i>`)}</span>`},_=m?w.map(f=>[f,vt[f]]):[["past","jours pass\xE9s"],["today","aujourd\u2019hui, jusqu\u2019\xE0 maintenant"]];return o`<div class="bars" role="img" aria-label=${n} style=${`--n:${e.length}`}>
   <div class="bhead"><b>${a}</b>${u!=null?o`<span>moyenne ${t(u)}</span>`:d}</div>
   <div class="cols">${e.map(b)}${u!=null&&c?o`<em class="avg" style=${`bottom:${Math.round(u/c*p)}px`}></em>`:d}</div>
   ${e.length<=7?o`<div class="vals">${e.map((f,h)=>o`<span class=${h===l?"today":""}>${f.valeur!=null?t(f.valeur):"\u2014"}</span>`)}</div>`:d}
   <div class="days">${e.map((f,h)=>o`<span>${h===l?"auj.":an[qe(f.jour).getDay()]}</span>`)}</div>
   <div class="blegend">${_.map(([f,h])=>o`<span><i class=${"sw "+f}></i>${h}</span>`)}${u!=null?o`<span><i class="sw mean"></i>moyenne</span>`:d}</div></div>`}_dayList(e,t){return e.map(n=>`${De[qe(n.jour).getDay()]} ${n.valeur!=null?t(n.valeur):"\u2014"}`).join(", ")}_stove(e){let t=e.poele;if(!t)return o`<div class="head"><h2 class="nw-title">${this._config.name||"Po\xEAle"}</h2></div><p class="empty">Aucun poêle trouvé.</p>`;let n=e.pieces.find(E=>E.poele),{d:a,series:r,span:c}=this._window(e),l=Qt(t),p=t.flamme_max||5,g=t.en_feu?t.flamme??0:0,u=e.planning.lignes.find(E=>E.id==="poele"),m=u?.segments??[],w=[...new Set(m.map(E=>E.ton))],b=r.flamme??[],_=this._soon(n?.prochain),f=t.en_feu&&_&&(_.ton==="hors_gel"||_.ton==="arret")?_:null,h=[],k=n?.temperature??null,y=n?n.nom:"la pi\xE8ce",x=t.etat==="alarme"?"alarme":t.en_feu&&g?`flamme ${g} sur ${p}`:ut[t.etat]??t.etat,$=t.etat==="alarme"?"en alarme":t.en_feu?t.consigne!=null?`consigne ${v(t.consigne)}\xB0`:`flamme ${g}`:t.etat==="eteint"?"po\xEAle \xE9teint":ut[t.etat]??"",R=ge(b,0,c.length),L=ge(r.consigne??[],0,c.length),C=new Map;L.forEach(([,E],U)=>{E!=null&&(R[U][1]??0)>0&&C.set(E,(C.get(E)??0)+1)});let M=L.map(([E,U],Fe)=>[E,U!=null&&((R[Fe][1]??0)>0||(C.get(U)??0)>=3)?U:null]),A=a?.energie?.unite==="kg"?a.energie.heures:[],z=t.conso?.prix_kg??null,q={temp:r.temperature??[],heat:b.map(([E,U])=>[E,U==null?null:U/p]),level:b,sets:M,energy:A},D=it(c,m,q),F=rt({span:c,segments:m,hours:D,kind:"flame",max:p,marks:h,say:E=>{let U=E.burn==null||E.burn<.05;if(E.ahead)return this._ahead(E,E.burn==null?null:U?"po\xEAle \xE9teint":`flamme ${v(E.level??0,0)}`);let Fe=E.energy!=null?`${v(E.energy,2)} kg${z!=null?` \xB7 ${P(E.energy*z)}`:""}`:null;if(U)return this._past(E,["po\xEAle \xE9teint",this._plan(E)]);let hn=Math.round((E.burn??0)*(E.to-E.from)/5)*5;return this._past(E,[`flamme ${v(E.level??0,0)}${(E.burn??0)<.95?` \xB7 ${hn} min`:` sur ${p}`}`,Fe,E.set!=null?`consigne ${v(E.set)}\xB0`:null,this._plan(E)])},...this._picker(),tight:!!this._config.compacte,label:`Horloge du jour : ${y} \xE0 ${O(k)}, po\xEAle ${x}${f?`, arr\xEAt pr\xE9vu \xE0 ${Oe(f.a)}`:""}.`},this._config.compacte?lt(k,t.en_feu?t.consigne??null:null):ot(Pe(g,p,t.en_feu),k!=null?`${v(k)}\xB0`:"\u2014",$)),N=this._why(t,n,l,g);if(this._config.compacte)return this._compact({tone:this._stoveTone(t),title:this._config.name||t.nom,say:t.phrase??(N?{texte:N}:null),ticker:this._ask(t,!0)??this._ticker(t,!0),pill:this._artPill(Pe(g,p,t.en_feu),t.etat==="alarme"?"alert":t.en_feu?"stove":"off",`Po\xEAle : ${x}`,t.etat==="alarme"?"alarme":t.en_feu&&g?`${g}/${p}`:""),clock:F,side:this._stoveButtons(t,!0),legend:this._legend(w,"flame",!0),body:()=>o`${this._fireDrawer(e,t,n)}${this._pelletDrawer(e,t)}${this._foot("poele","Ouvrir les r\xE9glages du po\xEAle","R\xE9glages du po\xEAle")}`});let se=this._stoveMood(t),xt=t.phrase?.texte??(N||(ut[t.etat]??""));return o`<div class="top">
   ${this._crest(se,this._config.name||t.nom,o`<span class=${"pill "+(t.etat==="alarme"?"alert":t.en_feu?"stove":"off")}>${x}</span>`,t.etat==="alarme"||t.alarme?"Po\xEAle en alarme":t.conso?.brasier?.a_nettoyer?"Brasier":t.en_feu?"Le po\xEAle chauffe":`Po\xEAle \xE0 granul\xE9s${t.modele?` \xB7 ${t.modele}`:""}`,xt,t.phrase&&N&&N!==xt?N:"")}
   ${F}
   ${this._legend(w,"flame")}
   ${this._stoveButtons(t)}
   ${this._ask(t)}
   ${this._ticker(t)}
  </div>
  ${this._fireDrawer(e,t,n)}
  ${this._pelletDrawer(e,t)}
  ${this._foot("poele","Ouvrir les r\xE9glages du po\xEAle","R\xE9glages du po\xEAle")}`}_legend(e,t,n=!1){let a=e.map(c=>o`<span><i class=${"sw t-"+c}></i>${ht[c]??c}</span>`),r=t?o`<span><i class="sw warm"></i>${t==="flame"?"le po\xEAle a br\xFBl\xE9":"a chauff\xE9"}</span>`:d;return n?o`<div class="legend mini"><div>${a}</div><div>${r}</div></div>`:o`<div class="legend">${a}${r}</div>`}_announces(e){let t=[];(e.etat==="alarme"||e.alarme)&&t.push({cle:"alarme",label:"Alarme du po\xEAle",icone:"mdi:alert-octagon",ton:"alert",texte:e.alarme_texte?`Le po\xEAle est en alarme : ${e.alarme_texte}.`:"Le po\xEAle est en alarme."});for(let a of e.soucis??[]){let[r,c]=Qn[a.sujet]??["Souci","mdi:alert-circle-outline"];t.push({cle:a.sujet,label:r,icone:c,ton:"act",texte:a.texte})}return e.conso?.brasier?.a_nettoyer&&t.push({cle:"brasier",label:"Brasier",icone:"mdi:broom",ton:"act",texte:"Brasier \xE0 nettoyer : appuyez sur \xAB J\u2019ai nettoy\xE9 \xBB une fois fait."}),t}_ask(e,t=!1){let n=e.pilote?.mode==="entier"?e.pilote.conduite?.question:null;if(!n||n.sujet!=="saison"&&n.sujet!=="flamme1")return null;let a=n.sujet==="flamme1",r=a?"Passer en flamme 1 ?":"Allumer le po\xEAle ?",c=this._busy==="oui"||this._busy==="non",l=!!e.copie,p=u=>()=>void this._press(u,()=>this._hass.callWS({type:"hestia_heating/repondre",reponse:u})),g=o`<span class="ask-btns" @click=${u=>u.stopPropagation()}>
   <button class="btn yes" ?disabled=${c||l} @click=${p("oui")}>${t?"Oui":a?"Oui, flamme 1":"Oui, allumer"}</button>
   <button class="btn" ?disabled=${c||l} @click=${p("non")}>Non</button></span>`;return t?o`<span class="ask line"><b>${r}</b>${g}</span>`:o`<div class="annonces act ask"><b>${r} Hestia vous demande</b>
   <p>${a?e.pilote?.texte??"":n.texte}</p>
   ${n.reste_min!=null?o`<small>${a?`Sans r\xE9ponse dans ${n.reste_min} min, le po\xEAle reste en flamme 2.`:`Sans r\xE9ponse dans ${n.reste_min} min, Hestia garde le boost et surveille la pi\xE8ce.`}</small>`:d}
   ${g}</div>`}_ticker(e,t=!1){let n=this._announces(e);return n.length?t?o`<hestia-heating-ticker line .points=${n}></hestia-heating-ticker>`:o`<div class=${"annonces "+(n.some(a=>a.ton==="alert")?"alert":"act")}><hestia-heating-ticker .points=${n}></hestia-heating-ticker></div>`:null}_why(e,t,n,a){if(e.etat==="alarme")return e.phrase?"":`Le po\xEAle est en alarme${e.alarme_texte?` : ${e.alarme_texte}`:""}.`;if(n&&e.pilote?.texte)return e.pilote.texte;let r=e.depuis?` depuis ${we(new Date(e.depuis))}`:"",c=e.en_feu&&a?`Flamme ${a}.${t&&t.temperature!=null?` ${t.nom} : ${O(t.temperature)}${e.consigne!=null?`, consigne ${O(e.consigne)}`:""}.`:""}`:`${{eteint:"Po\xEAle \xE9teint",allumage:"Le po\xEAle s\u2019allume",chauffe:"En chauffe",nettoyage:"Le po\xEAle se nettoie",extinction:"Le po\xEAle s\u2019\xE9teint"}[e.etat]??"Le po\xEAle ne dit pas son \xE9tat"}${r}.`;return(e.pilote&&!n?"Flamme \xE0 la main : Hestia ne la change pas. ":"")+c}_stoveButtons(e,t=!1){let n=e.allume??(e.en_feu||e.etat==="allumage"),a=e.boutons?.[n?"eteindre":"allumer"],r=e.conso?.brasier,c=!n&&!!r?.a_nettoyer,l=this._confirm,p=n?null:e.securite,g=!!p?.alarme,u=this._busy==="power",m=this._sent;m&&m.lit!==n&&(m.pris=!0);let w=!!m&&!m.late&&!m.pris&&m.lit===n&&Date.now()-m.at<ln,b=!!e.copie||c||g||w,_=e.copie?"Po\xEAle recopi\xE9 d\u2019une autre maison : rien ne lui est envoy\xE9.":c?"Brasier \xE0 nettoyer : appuyez d\u2019abord sur \xAB J\u2019ai nettoy\xE9 \xBB.":g?"Le po\xEAle est encore en alarme : acquittez-la sur le po\xEAle.":"",f=u?"Envoi\u2026":w?n?"Arr\xEAt envoy\xE9\u2026":"Allumage envoy\xE9\u2026":n?"\xC9teindre":c?"Nettoyer avant d\u2019allumer":g?t?"Alarme \xE0 acquitter":"Acquitter l\u2019alarme sur le po\xEAle":p?t?"Lever la s\xE9curit\xE9":"Lever la s\xE9curit\xE9 et allumer":"Allumer";return o`<div class="btns" @click=${h=>h.stopPropagation()}>
   ${a?o`<button class=${"btn"+(l==="power"?" ask":"")+(p&&!c?" safety":"")+(u||w?" sent":"")} ?disabled=${b||u} aria-busy=${u||w?"true":"false"}
     title=${w?"Ordre envoy\xE9 : le po\xEAle r\xE9pond en 20 \xE0 30 secondes.":_||(p?.texte??"")}
     @click=${()=>this._press("power",()=>this._power(e,n,a),!0)}>${p&&!c?ua:da}${l==="power"?n?"Vraiment \xE9teindre ?":p?"Vraiment lever ?":"Vraiment allumer ?":f}</button>`:d}
   ${r?o`<button class=${"btn pot"+(r.a_nettoyer?" due":r.bientot?" soon":"")+(l==="clean"?" ask":"")} ?disabled=${this._busy==="clean"}
     style=${`--fill:${this._potFill(r)}%`} aria-label=${`${this._potWord(r)}. J\u2019ai nettoy\xE9 le brasier`} title=${r.texte}
     @click=${()=>this._press("clean",()=>this._hass.callWS({type:"hestia_heating/brasier_nettoye"}),!0)}>${ha}<span class="pot-say"><b>${t?this._potWord(r,!1):this._potWord(r)}</b>
     <small>${l==="clean"?"Remettre \xE0 z\xE9ro ?":t&&this._potWhen(r)?`J\u2019ai nettoy\xE9 \xB7 ${this._potWhen(r).replace("nettoyage ","")}`:"J\u2019ai nettoy\xE9"}</small></span></button>`:d}
  </div>
  ${p&&!t?o`<p class="note bad safety"><b>Sécurité de Hestia</b> ${p.texte}</p>`:d}
  ${w&&!t?o`<p class="note">Ordre parti à ${new Date(m.at).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})} : le poêle répond en 20 à 30 secondes.</p>`:d}
  ${this._powerNote(n)?o`<p class="note bad">${this._powerNote(n)}</p>`:d}`}_potFill(e){return e.a_nettoyer?100:e.kg!=null&&e.seuil_kg?Math.max(0,Math.min(100,Math.round(e.kg/e.seuil_kg*100))):0}_potWord(e,t=!0){if(e.a_nettoyer)return"Brasier \xE0 nettoyer";if(e.kg==null)return"Brasier pas encore compt\xE9";let n=this._potFill(e),a=this._potWhen(e);return`${n<5?"Brasier propre":`Brasier rempli \xE0 ${n} %`}${a&&t?` \xB7 ${a}`:""}`}_potWhen(e){return e.jours==null?"":e.jours<1?"nettoyage aujourd\u2019hui":e.jours<1.5?"nettoyage demain":`nettoyage dans ${v(e.jours,0)} jours`}_fireDrawer(e,t,n){let a=t.conso,r=t.en_feu&&a?.debit_kg_h?a.debit_kg_h:null,c=r&&a?.cout_heure!=null?`${P(a.cout_heure)} de l\u2019heure`:null,l=[t.fumees!=null?`fum\xE9es ${v(t.fumees,0)} \xB0C`:null,r?`${v(r,2)} kg/h`:t.en_feu?null:"\xE0 l\u2019arr\xEAt",c].filter(Boolean).join(" \xB7 ");return this._drawer("feu","Le feu et les r\xE9glages",l,!this._config.compacte,()=>{let p=!!t.copie,g=t.flamme_basse,u=t.prise_switch,m=this._soon(n?.prochain),w=[g?o`<button class=${"chip"+(g.on?" on stove":"")} aria-pressed=${g.on?"true":"false"} ?disabled=${p||this._busy==="low"} title=${g.nom}
      @click=${()=>this._press("low",()=>this._hass.callService(g.entity_id.split(".")[0],g.on?"turn_off":"turn_on",{entity_id:g.entity_id}))}><i class="dot"></i>Flamme réduite</button>`:null,u?o`<button class=${"chip"+(u.on?" on calm":"")} ?disabled=${p} title="Ouvrir la prise"
      @click=${()=>this._more(u.entity_id)}><i class="dot"></i>${u.on?"Prise allum\xE9e":u.on===!1?"Prise coup\xE9e":"Prise"}</button>`:null].filter(Boolean),b=[m?o`<div class="row">${ma}<span><b>Planning.</b> ${n?.planning?`${fe(n.planning)} maintenant, puis `:"Ensuite : "}${this._next(m,e)}.</span></div>`:null,n?.appoint!=null?o`<div class="row cold">${ga}<span><b>Radiateur d’appoint.</b> Réglé à ${O(n.appoint)} : il prend le relais si le poêle ne suffit pas.</span></div>`:null].filter(Boolean);return o`<div class="tiles">${this._tile(n?.temperature!=null?v(n.temperature):"\u2014",`${n?n.nom.toLowerCase():"pi\xE8ce"}, \xB0C`,t.consigne!=null?`\u2192 ${v(t.consigne)}`:"")}
     ${this._tile(t.fumees!=null?v(t.fumees,0):"\u2014","fum\xE9es","\xB0C")}${this._tile(r?v(r,2):"\u2014",c??"granul\xE9s","kg/h")}</div>
    ${this._controls(t)}
    ${w.length?o`<div class="chips">${w}</div>`:d}${b.length?o`<div class="rows boxed">${b}</div>`:d}`},"fire")}_controls(e){let t=!!e.copie,n=e.entites??{},a=Qt(e),r=!!this._busy,c=e.flamme_min??1,l=e.flamme_max||5,p=e.flamme_reglee,g=$=>this._hass.callWS({type:"hestia_heating/set_settings",reglages:$}),u=$=>this._press("flame",async()=>{a&&await this._hass.callWS({type:"hestia_heating/gestion_auto",actif:!1}),await this._hass.callService("number","set_value",{entity_id:n.flamme,value:$})}),m=e.ventilation_niveaux??[],w=e.ventilation_choix??"auto",b=e.ventilation,_=()=>this._press("fan",async()=>{if(await g({pilote_ventilation:"auto"}),b&&b.toLowerCase()!=="auto"){let $=this._hass.states?.[n.ventilation]?.attributes.fan_modes;await this._hass.callService("climate","set_fan_mode",{entity_id:n.ventilation,fan_mode:($??[]).find(R=>String(R).toLowerCase()==="auto")??"AUTO"})}}),f=$=>this._press("fan",async()=>{w!=="manuel"&&await g({pilote_ventilation:"manuel"}),await this._hass.callService("climate","set_fan_mode",{entity_id:n.ventilation,fan_mode:$})}),h=e.eco_stop,k=e.eco_stop_delai??5,y=h?`Le po\xEAle s\u2019\xE9teint seul si sa sonde reste ${v(k,0)} min au-dessus de ${e.consigne_poele!=null?`${v(e.consigne_poele)} \xB0C`:"sa consigne"}${e.air!=null?` (elle lit ${v(e.air)} \xB0C)`:""}, m\xEAme sans Home Assistant.`:"Le po\xEAle ne s\u2019\xE9teint jamais seul : il descend \xE0 la flamme 1 et continue de br\xFBler.",x=($,R,L,C=!1)=>o`<button class=${"seg"+($?" on":"")} aria-pressed=${$?"true":"false"} ?disabled=${t||r||C} @click=${L}>${R}</button>`;return o`<div class="ctl" @click=${$=>$.stopPropagation()}>
   ${n.flamme?o`<div class="ctl-row"><b>Flamme</b><span class="segs one">${x(a,"Auto",()=>void this._press("auto",()=>this._hass.callWS({type:"hestia_heating/gestion_auto",actif:!0})),!!e.copie)}${Array.from({length:l-c+1},($,R)=>R+c).map($=>o`<button class=${"seg step"+(!a&&p===$?" on":a&&p===$?" cur":"")} aria-pressed=${!a&&p===$?"true":"false"}
     aria-label=${`Puissance ${$}, \xE0 la main`} title=${a&&p===$?"La flamme que Hestia a r\xE9gl\xE9e":""} ?disabled=${t||r} @click=${()=>void u($)}>${$}</button>`)}</span></div>`:d}
   ${n.ventilation&&m.length?o`<div class="ctl-row"><b>Ventilation</b><span class="segs one">${x(w==="auto","Po\xEAle",()=>void _())}${x(w==="flamme","Hestia",()=>void this._press("fan",()=>g({pilote_ventilation:"flamme"})))}${m.map($=>o`<button class=${"seg step"+(w==="manuel"&&b===$?" on":w!=="manuel"&&b===$?" cur":"")} aria-pressed=${w==="manuel"&&b===$?"true":"false"}
     aria-label=${`Vitesse ${$}, \xE0 la main`} ?disabled=${t||r} @click=${()=>void f($)}>${$}</button>`)}</span></div>`:d}
   ${n.eco_stop&&h!=null?o`<div class="ctl-row"><b>ÉCO Stop</b><span class="segs">${x(h,"Activ\xE9",()=>void this._press("eco",async()=>{await this._hass.callService("switch","turn_on",{entity_id:n.eco_stop}),await g({poele_eco_stop:!0})}))}${x(!h,"Coup\xE9",()=>void this._press("eco",async()=>{await this._hass.callService("switch","turn_off",{entity_id:n.eco_stop}),await g({poele_eco_stop:!1})}))}</span>
    <p class="ctl-say">${y}</p></div>`:d}
  </div>`}_pelletSay(e,t){let n=e.granules,a=t.conso,r=a?.brasier,c=n?.jours!=null?this._dayIn(n.jours):null,l=r?.kg!=null&&r.seuil_kg?Math.round(r.kg/r.seuil_kg*100):null;return[c?`granul\xE9s jusqu\u2019au ${c}`:null,a?.cout_jour!=null?`${P(a.cout_jour)} aujourd\u2019hui`:a?`${v(a.kg_jour,1)} kg aujourd\u2019hui`:null,r?.a_nettoyer?"brasier \xE0 nettoyer":r?.jours!=null?`brasier : ${this._potWhen(r)}`:l!=null?`brasier rempli \xE0 ${l} %`:r?"brasier pas encore compt\xE9":null].filter(p=>!!p)}_pelletDrawer(e,t){let n=e.granules,a=t.conso,r=a?.brasier,c=this._hist?.unite==="kg"?this._hist:void 0,l=n?.jours!=null?this._dayIn(n.jours):null,p=this._pelletSay(e,t).join(" \xB7 "),g=[["granules","Granul\xE9s"],["argent","Argent"],["entretien","Entretien"]];return this._drawer("granules","Granul\xE9s \xB7 Argent \xB7 Entretien",p,!1,()=>{let u=this._tab("poele",g);return o`${this._tabbar("poele",g,"D\xE9tails du po\xEAle")}<div role="tabpanel" class="panel">${u==="granules"?this._pellets(n,a,c,l):u==="argent"?this._stoveMoney(e,a,c):this._upkeep(t)}</div>`},"pellets")}_dayIn(e){let t=new Date;return t.setDate(t.getDate()+e),`${t.getDate()===1?"1er":t.getDate()} ${pt[t.getMonth()]}`}_sacks(e){let t=Math.floor(e+.05),n=e-t>.05;return t?`${t} sac${t>1?"s":""}${n?" et un entam\xE9":""}`:n?"un sac entam\xE9":"plus aucun sac"}_sackArt(e){let t=Math.floor(e+.05),n=e-t>.05?e-t:0,a=Math.min(12,t+(n?1:0)),r="M7 2h12l-1.5 4c3 2 4.5 5.5 4.5 10v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4c0-4.5 1.5-8 4.5-10z";return o`<svg class="sacks" viewBox="0 0 150 90" role="img" aria-label=${this._sacks(e)}><defs><linearGradient id="hcSack" x1="0" y1="1" x2="0" y2="0">
   <stop offset="0" class="full"></stop><stop offset=${n.toFixed(2)} class="full"></stop><stop offset=${n.toFixed(2)} class="empty"></stop><stop offset="1" class="empty"></stop></linearGradient></defs>
   ${Array.from({length:a},(c,l)=>j`<path class=${"sack"+(n&&t<12&&l===a-1?" part":"")} fill=${n&&t<12&&l===a-1?"url(#hcSack)":d} transform=${`translate(${l%6*24+(l>=6?12:0)} ${l<6?58:30})`} d=${r}></path>`)}</svg>`}_pellets(e,t,n,a){let r=n?.stat?n.jours:[],c=r.reduce((l,p)=>p.valeur!=null&&(l==null||p.valeur>(l.valeur??0))?p:l,null);return o`${e?.stock_sacs!=null?o`<div class="stock"><div><div class="nw-label">${a?"Il en reste jusqu\u2019au":"Il en reste"}</div>
     <div class="big">${a??this._sacks(e.stock_sacs)}</div>
     <div class="small">${[a?fe(this._sacks(e.stock_sacs)):null,e.kg_par_jour!=null?`au rythme de la saison : ${v(e.kg_par_jour)} kg par jour`:null].filter(Boolean).join(", ")}</div></div>
     ${this._sackArt(e.stock_sacs)}</div>`:o`<p class="note left">Le stock se lit avec l’intégration Suivi Stock Pellet : sans elle, Hestia compte seulement ce qui brûle.</p>
     ${t?o`<div class="tiles">${this._tile(v(t.kg_jour,1),"aujourd\u2019hui","kg")}${this._tile(v(t.kg_saison,0),"cette saison","kg")}${this._tile(t.debit_kg_h?v(t.debit_kg_h,2):"\u2014","en ce moment","kg/h")}</div>`:d}`}
   ${c?o`${this._bars(r,l=>`${v(l,1)} kg`,`Granul\xE9s br\xFBl\xE9s par jour : ${this._dayList(r,l=>`${v(l,1)} kg`)}`,"Granul\xE9s br\xFBl\xE9s, kg par jour")}
    <p class="note left">Le plus : ${De[qe(c.jour).getDay()]}, ${v(c.valeur,1)} kg.</p>`:d}`}_stoveMoney(e,t,n){let a=[["jour","Aujourd\u2019hui"],["semaine","7 jours"],["saison","Saison"]],r=this._tab("periode",a),c=n?.stat?n.jours.slice(-7).reduce((y,x)=>y+(x.valeur??0),0):null,l=r==="jour"?t?.kg_jour??null:r==="semaine"?c:t?.kg_saison??null,p=t?.prix_kg??null,g=Te(e),u=n?.energie,m=u?.euros.every(y=>y.total!=null)?u:void 0,w=y=>{if(m&&n){let $=(r==="jour"?m.euros.slice(-1):r==="semaine"?m.euros.slice(-7):m.euros).reduce((L,C)=>L+(C.total??0),0);if(r!=="saison")return $;let R=n.jours.reduce((L,C)=>L+(C.valeur??0),0);return R?y*$/R:null}return g!=null?y*la*g:null},b=o`<div class="tabs" role="group" aria-label="Période">${a.map(([y,x])=>o`<button class="tab" aria-pressed=${y===r?"true":"false"}
   @click=${()=>{this._tabs={...this._tabs,periode:y}}}>${x}</button>`)}</div>`;if(p==null||g==null&&!m)return o`${b}<p class="note left">${p==null?"Le prix des granul\xE9s manque : donnez le prix et le poids d\u2019un sac dans les r\xE9glages. ":""}${g==null&&!m?"Le prix du kWh manque, pour comparer \xE0 l\u2019\xE9lectricit\xE9 : donnez-le dans les r\xE9glages, ou installez Hestia \xC9nergie.":""}</p>${this._toSettings()}`;if(l==null)return o`${b}<p class="note">Pas encore de compte pour cette période.</p>`;let _=l*p,f=w(l);if(f==null)return o`${b}<p class="note">Pas encore de compte pour cette période.</p>`;let h=Math.max(_,f)||1,k=f-_;return o`${b}<div class="versus">
    <span>Le poêle</span><span class="vb"><i class="pellet" style=${`width:${_/h*100}%`}></i></span><b>${P(_)}</b>
    <span>À l’électricité</span><span class="vb"><i class="elec" style=${`width:${f/h*100}%`}></i></span><b>${P(f)}</b></div>
   <div class="saved"><b class=${k>=0?"good":"bad"}>${P(Math.abs(k))} ${k>=0?"gagn\xE9s":"de plus"}</b>
    <span>${r==="jour"?"aujourd\u2019hui, pour la m\xEAme chaleur":r==="semaine"?"sur les 7 derniers jours":"depuis le d\xE9but de la saison"}</span></div>
   <p class="note left">${v(l,l>=100?0:1)} kg de granulés à ${v(p,3)} € le kg, face à la même chaleur à l’électricité, ${m?`aux prix de Hestia \xC9nergie, heure par heure${r==="saison"?" (la saison au prix moyen des 14 derniers jours)":""}.`:`\xE0 ${v(g,4)} \u20AC le kWh${e.prix_energie?.kwh!=null?", le prix de Hestia \xC9nergie en ce moment":""}.`}</p>`}_upkeep(e){let t=e.conso?.brasier,n=2*Math.PI*26,a=t?.kg!=null&&t.seuil_kg?Math.min(1,t.kg/t.seuil_kg):0,r=t?.a_nettoyer?"alert":t?.bientot?"act":"stove",c=t?.kg!=null?v(t.kg,1):"\u2014";return o`${t?o`<div class="pot"><div class="pring"><svg viewBox="0 0 64 64" role="img" aria-label=${`Brasier : ${c} kg br\xFBl\xE9s sur ${v(t.seuil_kg,0)}`}>
     <circle class="bg" cx="32" cy="32" r="26"></circle><circle class=${"fg "+r} cx="32" cy="32" r="26" style=${`stroke-dasharray:${(n*a).toFixed(1)} ${n.toFixed(1)}`}></circle></svg>
     <span>${c}</span></div><div class="pt"><b>Brasier</b><span>${t.texte}</span></div></div>`:d}
   <div class="rows">
    <div class="row"><b>Alarme</b><span>${e.alarme?`${e.alarme_texte??"Le po\xEAle signale une alarme"}.`:"Aucune en ce moment."}</span></div>
    ${e.prise_w!=null?o`<div class="row"><b>Prise</b><span>${nn(e.prise_w)} en ce moment.</span></div>`:d}
   </div>`}_room(e){let t=this._roomOf(e);if(!t)return o`<div class="head"><h2 class="nw-title">${this._config.name||"Pi\xE8ce"}</h2></div><p class="empty">Aucun thermostat trouvé.</p>`;let n=this._config.name||t.nom,a=this._action("tap",e),r=a==="thermostat"?`Ouvrir le thermostat de ${t.nom}`:a==="boost"?`Boost de ${t.nom}`:`Ouvrir la page de ${t.nom}`;if(this._config.court)return o`<div class="short" aria-label=${a?r:d}>
    <div class="temp">${t.temperature!=null?v(t.temperature):"\u2014"}<sup>°C</sup></div><div><b>${n}</b><span class="nw-say">${t.raison??(t.consigne!=null?`Consigne ${O(t.consigne)}`:"")}</span></div>${this._chip(t.badge)}</div>`;let{d:c,series:l,span:p}=this._window(e),g=e.planning.lignes.find(S=>S.id===t.id),u=g?.segments??[],m=[...new Set(u.map(S=>S.ton))],w=!t.poele&&(l.demande??[]).some(S=>(S[1]??0)>0),b=l.consigne?.length?l.consigne:t.consigne!=null?[[0,t.consigne]]:[],_=this._soon(t.prochain),f=t.type==="poele"?e.poele:null,h=f?Pe(f.en_feu?f.flamme??0:0,f.flamme_max||5,f.en_feu):Jt(t.type,t.etat),k=_?this._next(_,e):t.consigne!=null?`consigne ${v(t.consigne)}\xB0`:"",y=c?.energie?.unite==="kWh"?c.energie.heures:[],x=Te(e),$={temp:l.temperature??[],heat:w?(l.demande??[]).map(([S,F])=>[S,F==null?null:F/100]):[],sets:b,energy:y},R=it(p,u,$),L=S=>{let F=w&&S.heat!=null?`chauffe ${Math.round(S.heat*100)} %`:null;return S.ahead?this._ahead(S,F):this._past(S,[F,S.energy!=null?`${v(S.energy,2)} kWh${x!=null?` \xB7 ${P(S.energy*x)}`:""}`:null,S.set!=null?`consigne ${v(S.set)}\xB0`:null,this._plan(S)])},C=this._ihpStart(t),M=C?[{at:un(C),cls:"ihp"}]:[],A=rt({span:p,segments:u,hours:R,kind:"demand",marks:M,say:L,...this._picker(),tight:!!this._config.compacte,tap:a&&a!=="volet"?{label:r,run:()=>this._act(a,e)}:void 0,label:`Horloge du jour : ${t.nom} \xE0 ${O(t.temperature)}${t.consigne!=null?`, consigne ${O(t.consigne)}`:""}${_?`, ${this._next(_,e)}`:""}.`},this._config.compacte?lt(t.temperature,t.consigne):ot(h,t.temperature!=null?`${v(t.temperature)}\xB0`:"\u2014",k)),z=this._vtSay(e,t).find(S=>S.cls!=="ihp");if(this._config.compacte)return this._compact({tone:this._roomTone(t),title:n,say:z?{texte:z.texte,ton:z.ton}:t.raison?{texte:t.raison,ton:t.badge.ton==="alert"?"alert":""}:null,pill:o`${this._roomNote(t,!0)}${this._roomArtPill(t,h,f?25:Zt(t.type,t.etat))}`,clock:A,side:this._modeButtons(t)?this._modes(t):this._modePill(t),legend:this._legend(m,t.poele?null:"demand",!0),body:()=>o`${this._roomDrawer(e,t,!0)}${this._foot("pieces/"+t.id,`Ouvrir les r\xE9glages de ${t.nom}`,"R\xE9glages de la pi\xE8ce")}`});let[q,D]=this._roomWords(t);return o`<div class="top">
   ${this._crest(this._roomMood(t),n,o`${this._roomNote(t,!1)}${this._modeButtons(t)||t.vt?.derogation?d:this._modePill(t)}`,q,D,o`${this._kind(t)}${_?`${this._kind(t)?", ":""}${this._next(_,e)}`:""}${this._learnPill(t)}`)}
   ${A}
   ${this._vtLines(e,t)}
   ${this._legend(m,t.poele?null:"demand")}
   ${this._modes(t)}
  </div>
  ${this._roomDrawer(e,t)}
  ${this._foot("pieces/"+t.id,`Ouvrir les r\xE9glages de ${t.nom}`,"R\xE9glages de la pi\xE8ce")}`}_kind(e){let t=sa[e.type??""]??"",n=e.smartpi?"":e.vt?.regulation??"";return[t,n].filter(Boolean).join(" \xB7 ")}_learnPill(e){let t=e.smartpi;if(!t)return d;let n=a=>{a.stopPropagation(),this._tabs={...this._tabs,piece:"appris"},this._drawers={...this._drawers,piece:!0}};return o`${this._kind(e)?" \xB7 ":""}<button type="button" class=${"learn"+(t.sur?" ok":"")} @click=${n}
   aria-label=${t.sur?"SmartPI optimis\xE9 : voir ce que la pi\xE8ce a appris":"SmartPI apprend encore : voir o\xF9 il en est"} title=${t.sur?"SmartPI optimis\xE9":"SmartPI apprend encore"}>${t.sur?o`<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>`:d}SmartPI${!t.sur&&t.progression!=null?` ${Math.round(t.progression)} %`:""}</button>`}_ihpStart(e){let t=e.ihp;return t&&t.actif&&t.demarrage&&Date.parse(t.demarrage)>Date.now()-36e5&&Date.parse(t.demarrage)-Date.now()<864e5?t.demarrage:null}_vtSay(e,t){let n=[],a=t.vt;a?.muets?.length&&n.push({texte:`${a.muets.length>1?"Des radiateurs ne r\xE9pondent":"Un radiateur ne r\xE9pond"} plus (${a.muets.join(", ")}) : la pi\xE8ce ne chauffe peut-\xEAtre pas.`,ton:"alert",cls:"alert"}),a?.force&&n.push({texte:a.force,ton:"",cls:"act"});let r=a?.derogation;if(r){let p=r.mode?X[r.mode]??r.mode:`Consigne ${r.consigne!=null?O(r.consigne):"chang\xE9e"} \xE0 la main`,g=r.reprise?X[r.reprise]?.toLowerCase()??r.reprise:"le planning";n.push({texte:`${p}${r.fin?` jusqu\u2019\xE0 ${Le(r.fin,e.planning.jour)}`:""}, puis ${g}. Le planning attend la fin.`,ton:"",cls:"act"})}let c=this._ihpStart(t),l=t.ihp;return c&&l&&n.push({texte:`IHP d\xE9marre la chauffe \xE0 ${Le(c,e.planning.jour)} pour ${l.cible?Le(l.cible,e.planning.jour):"le confort"}${l.confiance!=null&&l.confiance<50?" (heure encore incertaine)":""}.`,ton:"",cls:"ihp"}),l&&l.lit_hestia===!1&&n.push({texte:"IHP ne lit pas le planning Hestia : il vise une autre heure.",ton:"alert",cls:"alert"}),n}_vtLines(e,t){let n=this._vtSay(e,t);return n.length?o`<div class="vtl">${n.map(a=>o`<p class=${"vt "+a.cls}><i aria-hidden="true"></i>${a.texte}</p>`)}</div>`:d}_roomLearnt(e){let t=e.smartpi,n=e.ihp,a=[],r=p=>p.toLocaleString("fr-FR",{minimumFractionDigits:1,maximumFractionDigits:1});n?.pente!=null&&a.push(this._tile(r(n.pente),"monte en pr\xE9chauffe \xB7 IHP","\xB0C/h")),t?.gain_h!=null&&a.push(this._tile(r(t.gain_h),"\xE0 pleine puissance \xB7 SmartPI","\xB0C/h")),t?.garde_h!=null&&a.push(this._tile(`${Math.round(t.garde_h)} h`,"garde sa chaleur \xB7 SmartPI"));let c=t?.reagit_min??n?.temps_mort_min;c!=null&&a.push(this._tile(B(c),`pour r\xE9agir \xB7 ${t?.reagit_min!=null?"SmartPI":"IHP"}`));let l=[t?t.sur?`SmartPI est s\xFBr de son mod\xE8le${t.mises_a_jour?` (${t.mises_a_jour} mises \xE0 jour)`:""}.`:`SmartPI apprend encore${t.attend?` : il attend ${t.attend}`:""}.`:"",n?n.confiance!=null&&n.confiance>=50?`IHP pr\xE9voit ses d\xE9marrages avec ${n.confiance} % de confiance.`:"IHP n\u2019a pas encore mesur\xE9 assez de pr\xE9chauffes pour \xEAtre s\xFBr de son heure.":""].filter(Boolean);return o`<div class="tiles four">${a}</div>
   ${l.map(p=>o`<p class="note left">${p}</p>`)}
   <div class="links">${t?o`<button class="link" @click=${()=>this._more(t.entite)}>Voir dans SmartPI</button>`:d}${n?o`<button class="link" @click=${()=>this._more(n.entite)}>Voir dans IHP</button>`:d}</div>`}_heatPill(e){if(e.vt?.muets?.length)return o`<span class="pill alert" role="status">radiateur muet</span>`;if(e.vt?.derogation&&!e.fenetre)return this._modePill(e);if(e.badge.ton==="alert"||e.badge.ton==="act"||e.etat==="arret"||e.etat==="inconnu")return o`<span class=${"pill "+e.badge.ton} role="status">${e.badge.texte}</span>`;if(e.etat==="chauffe"&&e.poele)return o`<span class="pill stove" role="status"><span class="beat">${ft}</span>${e.badge.texte}</span>`;if(e.etat==="chauffe"||e.etat==="rafraichit"){let n=e.etat==="rafraichit",a=e.demande_pct,r=n?"Rafra\xEEchit":"Chauffe";return o`<span class=${"pill "+(n?"cold":"heat")} role="status" aria-label=${a!=null?`${r}, demande ${a} %`:r}>
    <span class="beat">${ft}</span>${r}${a!=null?o` ${a} %<span class="gauge"><i style=${`width:${Math.min(100,a)}%`}></i></span>`:d}</span>`}return o`<span class="pill off" role="status">${ft}Ne chauffe pas</span>`}_modePill(e){let t=e.vt?.derogation;if(t){let r=t.mode?X[t.mode]??t.mode:"consigne";return o`<span class=${"pill "+(t.mode?mt[t.mode]??"act":"act")}><i class="dot"></i>${r.toLowerCase()}${t.fin?` \xB7 jusqu\u2019\xE0 ${Oe(t.fin)}`:""}</span>`}let n=e.preset&&e.preset!=="none"?e.preset:null,a=n?X[n]??n:e.planning;return a?o`<span class=${"pill "+(n?mt[n]??"heat":"calm")}><i class="dot"></i>${a.toLowerCase()}${e.planning?" \xB7 planning":""}</span>`:d}_roomSay(e,t){let n=this._hist?.unite==="kWh"?this._hist:void 0,a=Te(e),r=n?.stat?n.jours.at(-1)?.valeur??null:null,c=this._heatToday(t),l=n?.energie?n.energie.euros.at(-1)?.total??null:r!=null&&a!=null?r*a:null;return[l!=null?`${P(l)} aujourd\u2019hui`:null,r!=null?`${v(r)} kWh`:c?`${c.time} de chauffe`:null,t.humidite!=null?`humidit\xE9 ${v(t.humidite,0)} %`:null].filter(p=>!!p)}_roomDrawer(e,t,n=!1){let a=this._hist?.unite==="kWh"?this._hist:void 0,r=Te(e),c=this._heatToday(t),l=this._roomSay(e,t).join(" \xB7 "),p=[...this._fig?.bilan?.pieces[t.id]?[["bilan","Bilan"]]:[],...t.smartpi||t.ihp?[["appris","Appris"]]:[],["argent","Argent"],["conso","Conso"],["confort","Confort"]],g=()=>{let u=this._tab("piece",p);return u==="bilan"?o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${this._roomReport(t)}</div>`:u==="appris"?o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${this._roomLearnt(t)}</div>`:o`${this._tabbar("piece",p,"D\xE9tails de la pi\xE8ce")}<div role="tabpanel" class="panel">${u==="argent"?this._roomMoney(e,a,r):u==="conso"?this._roomUse(a,c):this._roomComfort(e,t)}</div>`};return n?o`<div class="dbox inline" @click=${u=>u.stopPropagation()}><div class="dbody">${g()}</div></div>`:this._drawer("piece",p.map(u=>u[1]).join(" \xB7 "),l,!1,g)}_heatToday(e){let t=this._day;if(!t||e.poele||!t.series.demande?.length||t.fenetre_min==null)return null;let n=t.fenetre_min,a=Math.max(0,n-t.maintenant_min),r=0;for(let[,l]of ge(t.series.demande,a,n-5))r+=(l??0)/100*5;let c=Math.round(r);return{time:c>=60?`${Math.floor(c/60)} h ${String(c%60).padStart(2,"0")}`:`${c} min`,duty:Math.round(r/Math.max(5,t.maintenant_min)*100)}}_roomMoney(e,t,n){if(!t)return o`<p class="note">Les derniers jours ne sont pas encore lus.</p>`;if(!t.stat)return o`<p class="note left">Le thermostat ne donne pas de compteur d’énergie : Hestia ne peut pas compter les kWh de cette pièce.</p>`;let a=t.energie;if(a){let l=a.euros.slice(-7),p=u=>u.some(m=>m.total==null)?null:u.reduce((m,w)=>m+(w.total??0),0),g=l.map(u=>({jour:u.jour,valeur:u.total}));return o`<div class="tiles">${this._tile(l.at(-1)?.total!=null?P(l.at(-1).total):"\u2014","aujourd\u2019hui")}
     ${this._tile(p(l)!=null?P(p(l)):"\u2014","7 derniers jours")}${this._tile(p(a.euros)!=null?P(p(a.euros)):"\u2014","14 derniers jours")}</div>
    ${this._bars(g,u=>P(u).replace(" \u20AC",""),`Co\xFBt par jour : ${this._dayList(g,u=>P(u))}`,"Euros par jour",l)}
    <p class="note left">${this._energyPrices(a)}</p>`}if(n==null)return o`<p class="note left">Donnez le prix du kWh dans les réglages pour voir ce que coûte la pièce, ou installez Hestia Énergie : ses prix seront repris ici.</p>${this._toSettings()}`;let r=t.jours.slice(-7),c=r.at(-1)?.valeur;return o`<div class="tiles">${this._tile(c!=null?P(c*n):"\u2014","aujourd\u2019hui")}
    ${this._tile(P(r.reduce((l,p)=>l+(p.valeur??0),0)*n),"7 derniers jours")}
    ${this._tile(t.mois!=null?P(t.mois*n):"\u2014",pt[qe(t.aujourdhui).getMonth()])}</div>
   ${this._bars(r.map(l=>({jour:l.jour,valeur:l.valeur!=null?l.valeur*n:null})),l=>v(l,2),`Co\xFBt par jour : ${this._dayList(r,l=>P(l*n))}`,"Euros par jour")}
   <p class="note left">${ca(e,n)}, abonnement à part.</p>`}_energyPrices(e){let t=pn.filter(n=>e.prix[n]!=null).map(n=>`${vt[n]} ${v(e.prix[n],4)} \u20AC`).join(", ");return`Prix de Hestia \xC9nergie, heure par heure${t?` (${t} le kWh)`:""}, abonnement \xE0 part.${e.couleur?` Tempo : seule la journ\xE9e Tempo en cours (${e.couleur}) a un prix, Hestia \xC9nergie ne donne pas encore la couleur des jours pass\xE9s.`:""}`}_roomUse(e,t){let n=e?.stat?e.jours.slice(-7):[],a=n.at(-1)?.valeur??null;return o`<div class="tiles">${this._tile(a!=null?v(a):"\u2014","aujourd\u2019hui","kWh")}${this._tile(t?t.time:"\u2014","de chauffe")}
    ${this._tile(t?`${t.duty} %`:"\u2014","du temps")}</div>
   ${n.some(r=>r.valeur!=null)?this._bars(n,r=>v(r),`kWh par jour : ${this._dayList(n,r=>`${v(r)} kWh`)}`,"kWh par jour"):d}
   <p class="note left">${t?"Le temps de chauffe suit la demande du thermostat : 50 % pendant une heure comptent une demi-heure. ":""}${e?.stat?"Les kWh viennent du compteur d\u2019\xE9nergie du thermostat.":e?"Le thermostat ne donne pas de compteur d\u2019\xE9nergie.":""}</p>`}_roomComfort(e,t){let n=[];return t.humidite!=null&&n.push(["Humidit\xE9",`${v(t.humidite,0)} %, ${t.humidite<40?"un peu sec":t.humidite>60?"humide : a\xE9rez quelques minutes":"bien"}.`]),t.fenetre&&n.push(["Fen\xEAtre",`Ouverte${t.fenetre_depuis?` depuis ${we(new Date(t.fenetre_depuis))}`:""}.`]),t.pente!=null&&Math.abs(t.pente)>=.05&&n.push(["En ce moment",`La pi\xE8ce ${t.pente>0?"gagne":"perd"} ${v(Math.abs(t.pente))} \xB0C par heure.`]),t.consigne!=null&&n.push(["Consigne",`${O(t.consigne)}${t.planning?`, ${t.planning} au planning`:""}${t.prochain?`, puis ${this._next(t.prochain,e)}`:""}.`]),t.puissance_w&&n.push(["Puissance",`${nn(t.puissance_w)} en ce moment.`]),n.length?o`<div class="rows">${n.map(([a,r])=>o`<div class="row"><b>${a}</b><span>${r}</span></div>`)}</div>`:o`<p class="note">Rien d’autre à dire sur la pièce pour l’instant.</p>`}_planning(e){let t=e.planning,n=t.maintenant_min/14.4,a=t.prochains,r=o`<div class="head"><h2 class="nw-title">${this._config.name||"Planning du jour"}</h2><span class="nw-chip calm">${t.jour_nom}</span>${this._info("planning","Ouvrir la page du planning")}</div>`;if(!t.lignes.length)return o`${r}<p class="empty">Aucun créneau pour l’instant : ils se règlent dans l’onglet Chauffage, page Planning.</p>`;let c=[...new Set(t.lignes.flatMap(l=>l.segments.map(p=>p.ton)))];return o`${r}<div class="lanes"><div class="hours"><span></span><div>${[0,6,12,18,24].map(l=>o`<span style=${`left:${l/24*100}%`}>${l} h</span>`)}</div></div>
   ${t.lignes.map(l=>o`<div class="lane"><span class="n">${l.nom}${l.source?o`<small class=${l.bloque?"bad":""}>${l.source}${l.bloque?" \xB7 deux plannings":""}</small>`:d}</span><div class="track" role="img" aria-label=${l.nom}>${l.segments.map(p=>o`<i class=${"t-"+p.ton} style=${`left:${p.de/14.4}%;width:${(p.a-p.de)/14.4}%`}></i>`)}<span class="now" style=${`left:${n}%`}></span></div></div>`)}</div>
   <div class="nw-legend">${c.map(l=>o`<span><i class=${"sw t-"+l}></i>${ht[l]??l}</span>`)}</div>
   <div class="nw-stats"><div><span>Prochain changement</span><b>${a[0]?`${dt(a[0].a)} \xB7 ${a[0].texte}`:"\u2014"}</b></div>
    <div><span>Ensuite</span><b>${a[1]?`${dt(a[1].a)} \xB7 ${a[1].texte}`:"\u2014"}</b></div><div><span>Réglé par</span><b>${t.source??"\u2014"}</b></div></div>
   ${t.labo||t.essai?o`<p class="note">${t.labo?"Thermostats recopi\xE9s d\u2019une autre maison : les plannings Hestia ne leur envoient rien.":"Un planning Hestia est en pause : il montre ce qu\u2019il ferait, sans rien envoyer."}</p>`:d}`}};customElements.get("hestia-heating-card")||customElements.define("hestia-heating-card",bt);var Be=window;Be.customCards=Be.customCards??[];Be.customCards.some(s=>s.type==="hestia-heating-card")||Be.customCards.push({type:"hestia-heating-card",name:"Hestia Chauffage",description:"Le chauffage de la maison : qui chauffe, chaque pi\xE8ce, le po\xEAle, le planning.",preview:!0});})();
