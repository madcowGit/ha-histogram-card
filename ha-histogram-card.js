function t(t,e,s,i){var r,o=arguments.length,a=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,s,i);else for(var n=t.length-1;n>=0;n--)(r=t[n])&&(a=(o<3?r(a):o>3?r(e,s,a):r(e,s))||a);return o>3&&a&&Object.defineProperty(e,s,a),a}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},n=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:l,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,f=g?g.emptyScript:"",$=m.reactiveElementPolyfillSupport,y=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},_=(t,e)=>!l(t,e),v={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&h(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),r=e.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:b).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??_)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=new Map,x[y("finalized")]=new Map,$?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A=globalThis,w=t=>t,E=A.trustedTypes,S=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+N,P=`<${M}>`,T=document,k=()=>T.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,H="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,D=/>/g,j=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,B=/"/g,q=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),W=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),V=new WeakMap,K=T.createTreeWalker(T,129);function Y(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const G=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",a=I;for(let e=0;e<s;e++){const s=t[e];let n,l,h=-1,c=0;for(;c<s.length&&(a.lastIndex=c,l=a.exec(s),null!==l);)c=a.lastIndex,a===I?"!--"===l[1]?a=R:void 0!==l[1]?a=D:void 0!==l[2]?(q.test(l[2])&&(r=RegExp("</"+l[2],"g")),a=j):void 0!==l[3]&&(a=j):a===j?">"===l[0]?(a=r??I,h=-1):void 0===l[1]?h=-2:(h=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?j:'"'===l[3]?B:z):a===B||a===z?a=j:a===R||a===D?a=I:(a=j,r=void 0);const d=a===j&&t[e+1].startsWith("/>")?" ":"";o+=a===I?s+P:h>=0?(i.push(n),s.slice(0,h)+C+s.slice(h)+N+d):s+N+(-2===h?e:d)}return[Y(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const a=t.length-1,n=this.parts,[l,h]=G(t,e);if(this.el=J.createElement(l,s),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=K.nextNode())&&n.length<a;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(C)){const e=h[o++],s=i.getAttribute(t).split(N),a=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:a[2],strings:s,ctor:"."===a[1]?et:"?"===a[1]?st:"@"===a[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(N)&&(n.push({type:6,index:r}),i.removeAttribute(t));if(q.test(i.tagName)){const t=i.textContent.split(N),e=t.length-1;if(e>0){i.textContent=E?E.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],k()),K.nextNode(),n.push({type:2,index:++r});i.append(t[e],k())}}}else if(8===i.nodeType)if(i.data===M)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(N,t+1));)n.push({type:7,index:r}),t+=N.length-1}r++}}static createElement(t,e){const s=T.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===W)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=O(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??T).importNode(e,!0);K.currentNode=i;let r=K.nextNode(),o=0,a=0,n=s[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new Q(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new rt(r,this,t)),this._$AV.push(e),n=s[++a]}o!==n?.index&&(r=K.nextNode(),o++)}return K.currentNode=T,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),O(t)?t===F||null==t||""===t?(this._$AH!==F&&this._$AR(),this._$AH=F):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==F&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(Y(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new X(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new J(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new Q(this.O(k()),this.O(k()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=F,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=F}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!O(t)||t!==this._$AH&&t!==W,o&&(this._$AH=t);else{const i=t;let a,n;for(t=r[0],a=0;a<r.length-1;a++)n=Z(this,i[s+a],e,a),n===W&&(n=this._$AH[a]),o||=!O(n)||n!==this._$AH[a],n===F?t=F:t!==F&&(t+=(n??"")+r[a+1]),this._$AH[a]=n}o&&!i&&this.j(t)}j(t){t===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===F?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==F)}}class it extends tt{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??F)===W)return;const s=this._$AH,i=t===F&&s!==F||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==F&&(s===F||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=A.litHtmlPolyfillSupport;ot?.(J,Q),(A.litHtmlVersions??=[]).push("3.3.2");const at=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new Q(e.insertBefore(k(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}nt._$litElement$=!0,nt.finalized=!0,at.litElementHydrateSupport?.({LitElement:nt});const lt=at.litElementPolyfillSupport;lt?.({LitElement:nt}),(at.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ht=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ct={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:_},dt=(t=ct,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const r=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,r,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];e.call(this,s),this.requestUpdate(i,r,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return(e,s)=>"object"==typeof s?dt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return pt({...t,state:!0,attribute:!1})}const mt=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"],gt=800,ft=360,$t=64,yt=20,bt=24,_t=56;let vt=class extends nt{static async getConfigElement(){return await Promise.resolve().then(function(){return Ct}),document.createElement("histogram-card-editor")}static getStubConfig(){return{type:"custom:histogram-card",series:[{entity:""}]}}hass;config;samples={};loading=!1;historyError="";historyDiagnostic="";historyData="";historyStatus="Waiting for card setup.";refreshTimer;requestId=0;historyKey="";setConfig(t){if(!t)throw new Error("Invalid histogram card configuration.");this.config={...t,series:t.series??[],period_days:t.period_days??10,y_axis:t.y_axis??"count",bar_width:t.bar_width??100,gap_width:t.gap_width??2,show_data_labels:t.show_data_labels??!1,label_position:t.label_position??"top"}}connectedCallback(){super.connectedCallback(),this.startRefreshTimer(),this.hass&&this.config&&this.loadHistory()}updated(t){(t.has("config")||t.has("hass"))&&(this.loadHistory(),this.startRefreshTimer())}disconnectedCallback(){super.disconnectedCallback(),void 0!==this.refreshTimer&&window.clearInterval(this.refreshTimer),this.refreshTimer=void 0,this.requestId+=1,this.historyKey=""}startRefreshTimer(){void 0===this.refreshTimer&&(this.refreshTimer=window.setInterval(()=>this.loadHistory(!0),3e5))}async loadHistory(t=!1){if(!this.hass||!this.config)return;const e=[...new Set(this.config.series.map(t=>t.entity).filter(Boolean))],s=`${e.join(",")}|${this.config.period_days??10}`;if(!t&&s===this.historyKey)return void(this.historyData||this.loading||(this.historyStatus="Request skipped: history configuration unchanged."));this.historyKey=s;const i=++this.requestId;if(0===e.length)return this.samples={},this.loading=!1,this.historyError="",this.historyDiagnostic="",this.historyData="",void(this.historyStatus="No entities configured.");const r=new Date,o=new Date(r.getTime()-864e5*Math.max(.01,this.config.period_days??10));this.loading=!0,this.historyError="",this.historyDiagnostic="",this.historyData="",this.historyStatus="Requesting history over WebSocket.";try{const t=await this.hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),end_time:r.toISOString(),entity_ids:e,include_start_time_state:!0,minimal_response:!0,no_attributes:!0});if(i!==this.requestId)return;this.historyData=JSON.stringify(t,null,2),this.historyStatus=`WebSocket response received (${Array.isArray(t)?t.length:Object.keys(t).length} groups).`;const s={},a=[],n={};if(Array.isArray(t)){t.flatMap(t=>Array.isArray(t)?t:[t]).forEach(t=>{const s=t.entity_id??(1===e.length?e[0]:void 0);s&&(n[s]??=[]).push(t)})}else e.forEach(e=>{n[e]=t[e]??[]});e.forEach(e=>{const i=n[e]??[];s[e]=i.map(t=>this.parseNumericState(t.s??t.state)).filter(Number.isFinite);const r=i[0],o=r&&"object"==typeof r&&!Array.isArray(r)?Object.keys(r).slice(0,8).join(", "):"";a.push(`${e}: ${i.length} records, ${s[e].length} numeric; ${o||`response groups: ${t.length}`}`)}),this.samples=s,this.historyDiagnostic=a.join(" | ")}catch(t){if(i!==this.requestId)return;this.historyError=t instanceof Error?t.message:"Unable to load entity history.",this.historyStatus=`Request failed: ${this.historyError}`}finally{i===this.requestId&&(this.loading=!1)}}render(){if(!this.config)return L``;if(!this.hass)return L`<ha-card><div class="message">Waiting for Home Assistant…</div></ha-card>`;const t=this.config.series.filter(t=>t.entity);if(0===t.length)return L`<ha-card><div class="message">Select at least one sensor in the card editor.</div></ha-card>`;const e=t.find(t=>!this.hass.states[t.entity]);if(e)return L`<ha-card><div class="message error">Entity not found: ${e.entity}</div></ha-card>`;if(this.historyError)return L`<ha-card><div class="message error">Could not load history: ${this.historyError}</div></ha-card>`;const s=this.buildChart(t),i=this.config.title||"Histogram",r=t.map(t=>t.name||this.hass.states[t.entity]?.attributes.friendly_name||t.entity),o=this.config.x_axis_label||r.join(", "),a=this.config.y_axis_label||("percentage"===this.config.y_axis?"Percentage":"Count"),n=Math.max(1,...s.series.flatMap(t=>t.bins.map(t=>t.value))),l=gt-$t-yt,h=ft-bt-_t,c=s.min,d=s.max-s.min||1,p=this.historyData||(this.loading?"Waiting for history response…":"No history response captured."),u=t=>bt+h*(1-t/n),m=t=>$t+(t-c)/d*l,g=Math.min(100,Math.max(1,this.config.bar_width??100))/100,f=Math.max(0,Math.min(40,this.config.gap_width??2)),$=this.config.label_position??"top";return L`
      <ha-card .header=${i}>
        <div class="chart-wrap">
          ${this.loading?L`<div class="loading">Updating history…</div>`:""}
          ${s.hasData?L`
                <svg viewBox="0 0 ${gt} ${ft}" role="img" aria-label="${i}: ${o}">
                  ${[0,.25,.5,.75,1].map(t=>{const e=n*t,s=u(e);return L`
                      <line class="grid" x1=${$t} x2=${gt-yt} y1=${s} y2=${s}></line>
                      <text class="tick" x=${$t-8} y=${s+4} text-anchor="end">
                        ${this.formatNumber(e)}
                      </text>
                    `})}
                  ${s.series.map(t=>t.bins.map(e=>{const s=Math.max(1,m(e.end)-m(e.start)),i=Math.max(1,s*g-f),r=m(e.start)+(s-i)/2,o=Math.max(0,bt+h-u(e.value)),a=bt+h-o,n="top"===$?Math.max(bt+10,a-4):"middle"===$?a+o/2+4:a+o-4;return L`
                        <rect class="bar" x=${r} y=${a} width=${i} height=${o} fill=${t.color}>
                          <title>${t.label}: ${e.label}, ${this.formatNumber(e.value)}</title>
                        </rect>
                        ${this.config?.show_data_labels&&e.count>0?L`
                              <text
                                class="data-label ${$}"
                                x=${r+i/2}
                                y=${n}
                                text-anchor="middle"
                              >
                                ${this.formatNumber(e.value)}
                              </text>
                            `:""}
                      `}))}
                  <line
                    class="axis"
                    x1=${$t}
                    x2=${gt-yt}
                    y1=${bt+h}
                    y2=${bt+h}
                  ></line>
                  ${s.ticks.map(t=>L`
                      <text
                        class="tick x-tick"
                        x=${m(t)}
                        y=${ft-_t+18}
                        text-anchor="middle"
                      >
                        ${this.formatNumber(t)}
                      </text>
                    `)}
                  <text class="axis-label" x=${$t+l/2} y=${352} text-anchor="middle">
                    ${o}
                  </text>
                  <text
                    class="axis-label"
                    x="16"
                    y=${bt+h/2}
                    text-anchor="middle"
                    transform="rotate(-90 16 ${bt+h/2})"
                  >
                    ${a}${"percentage"===this.config.y_axis?" (%)":""}
                  </text>
                </svg>
                ${s.series.length>1?L`
                      <div class="legend">
                        ${s.series.map(t=>L`
                            <span class="legend-item">
                              <span class="swatch" style="background:${t.color}"></span>${t.label}
                            </span>
                          `)}
                      </div>
                    `:""}
              `:L`
                <div class="message">
                  ${Object.values(this.samples).some(t=>t.length>0)?"No history values fall within the configured bin limits.":"No numeric history found for this time period."}
                </div>
                <div class="message">${this.historyDiagnostic}</div>
              `}
          <div class="message">Raw history response (debug)</div>
          <div class="message">${this.historyStatus}</div>
          <pre class="history-data">${p}</pre>
          <div class="period">Last ${this.formatNumber(this.config.period_days??10)} days</div>
        </div>
      </ha-card>
    `}buildChart(t){const e=t.map((t,e)=>{const s=this.samples[t.entity]??[],i=this.getBinLimits(s,t),r=i.slice(0,-1).map((t,e)=>{const r=i[e+1];return s.filter(s=>e===i.length-2?s>=t&&s<=r:s>=t&&s<r).length}),o=r.reduce((t,e)=>t+e,0),a=r.map((t,e)=>({start:i[e],end:i[e+1],count:t,value:"percentage"===this.config?.y_axis&&o>0?t/o*100:t,label:`${this.formatNumber(i[e])}–${this.formatNumber(i[e+1])}`}));return{label:t.name||this.hass.states[t.entity]?.attributes.friendly_name||t.entity,color:t.color||mt[e%mt.length],bins:a}}),s=e.flatMap(t=>t.bins.flatMap(t=>[t.start,t.end])),{min:i,max:r}=s.reduce((t,e)=>({min:Math.min(t.min,e),max:Math.max(t.max,e)}),{min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY}),o=Number.isFinite(i)?i:0,a=Number.isFinite(r)?r:1,n=Array.from({length:5},(t,e)=>o+(a-o)*e/4);return{series:e,min:o,max:a,ticks:n,hasData:e.some(t=>t.bins.some(t=>t.count>0))}}getBinLimits(t,e){const s=e.bin_mode??"count";if("custom"===s){const t=e.bin_limits??[];if(t.length>=2&&t.every(Number.isFinite)&&t.every((e,s)=>0===s||e>t[s-1]))return t}if(0===t.length)return[0,1];const{min:i,max:r}=t.reduce((t,e)=>({min:Math.min(t.min,e),max:Math.max(t.max,e)}),{min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY});if("size"===s&&Number.isFinite(e.bin_size)&&(e.bin_size??0)>0){const t=e.bin_size,s=Math.floor(i/t)*t,o=Math.min(100,Math.max(1,Math.ceil((r-s)/t)));return Array.from({length:o+1},(e,i)=>s+i*t)}const o=Math.min(100,Math.max(1,Math.floor(e.bin_count??10))),a=r-i||.1*Math.abs(i)||1,n=r===i?i-a/2:i,l=r===i?r+a/2:r;return Array.from({length:o+1},(t,e)=>n+(l-n)*e/o)}formatNumber(t){return Number(t.toPrecision(4)).toLocaleString("en-GB")}parseNumericState(t){if("number"==typeof t)return t;if("string"!=typeof t)return Number.NaN;const e=t.trim();if(""===e)return Number.NaN;const s=e.lastIndexOf("."),i=e.lastIndexOf(",");let r=e;return s>=0&&i>=0?r=i>s?e.replace(/\./g,"").replace(",","."):e.replace(/,/g,""):i>=0&&(r=e.replace(",",".")),Number(r)}static styles=a`
    :host {
      display: block;
    }
    .chart-wrap {
      position: relative;
      padding: 12px 12px 8px;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .grid {
      stroke: var(--divider-color, #888);
      stroke-opacity: 0.35;
      stroke-dasharray: 3 4;
    }
    .axis {
      stroke: var(--primary-text-color);
      stroke-opacity: 0.65;
    }
    .tick {
      fill: var(--secondary-text-color);
      font: 11px sans-serif;
    }
    .axis-label {
      fill: var(--primary-text-color);
      font: 12px sans-serif;
    }
    .bar {
      fill-opacity: 0.72;
      stroke: var(--card-background-color, white);
      stroke-width: 0.5;
    }
    .data-label {
      fill: var(--primary-text-color);
      font: 10px sans-serif;
      paint-order: stroke;
      stroke: var(--card-background-color);
      stroke-width: 2px;
      stroke-linejoin: round;
    }
    .data-label.middle,
    .data-label.bottom {
      fill: var(--text-primary-color, white);
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 16px;
      padding: 4px 8px 10px;
      font-size: 12px;
    }
    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      display: inline-block;
      width: 12px;
      height: 12px;
      border-radius: 2px;
    }
    .period {
      color: var(--secondary-text-color);
      font-size: 11px;
      text-align: right;
      padding: 0 8px 4px;
    }
    .history-data {
      max-height: 320px;
      overflow: auto;
      margin: 8px;
      padding: 8px;
      color: var(--secondary-text-color);
      background: var(--secondary-background-color);
      font-size: 10px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .message {
      color: var(--secondary-text-color);
      padding: 24px 16px;
      text-align: center;
    }
    .error {
      color: var(--error-color, #db4437);
    }
    .loading {
      position: absolute;
      right: 16px;
      top: 6px;
      color: var(--secondary-text-color);
      font-size: 11px;
    }
  `};t([pt({attribute:!1})],vt.prototype,"hass",void 0),t([ut()],vt.prototype,"config",void 0),t([ut()],vt.prototype,"samples",void 0),t([ut()],vt.prototype,"loading",void 0),t([ut()],vt.prototype,"historyError",void 0),t([ut()],vt.prototype,"historyDiagnostic",void 0),t([ut()],vt.prototype,"historyData",void 0),t([ut()],vt.prototype,"historyStatus",void 0),vt=t([ht("histogram-card")],vt);const xt=window;var At,wt;xt.customCards=xt.customCards||[],xt.customCards.push({type:"histogram-card",name:"Histogram Card",description:"Plot sensor history as one or more configurable histograms."}),function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(At||(At={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(wt||(wt={}));const Et=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"];let St=class extends nt{hass;config;limitsText={};limitsError={};setConfig(t){this.config=structuredClone(t),this.limitsText={},this.limitsError={},this.requestUpdate()}render(){return this.config&&this.hass?L`
      <section>
        <h3>Histogram</h3>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this.config.title??""}
          label="Card title (optional)"
          @value-changed=${t=>this.updateConfig("title",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{number:{min:.01,max:3650,step:.5,mode:"box"}}}
          .value=${this.config.period_days??10}
          label="History period (days)"
          @value-changed=${t=>this.updateConfig("period_days",Number(t.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{select:{mode:"dropdown",options:[{value:"count",label:"Count"},{value:"percentage",label:"Percentage"}]}}}
          .value=${this.config.y_axis??"count"}
          label="Y-axis values"
          @value-changed=${t=>this.updateConfig("y_axis",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this.config.x_axis_label??""}
          label="X-axis label (defaults to sensor name)"
          @value-changed=${t=>this.updateConfig("x_axis_label",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this.config.y_axis_label??""}
          label="Y-axis label (defaults to selected measure)"
          @value-changed=${t=>this.updateConfig("y_axis_label",t.detail.value)}
        ></ha-selector>
      </section>

      <section>
        <div class="section-heading">
          <h3>Data series</h3>
          <button type="button" @click=${this.addSeries}>Add series</button>
        </div>
        ${this.config.series.map((t,e)=>this.renderSeries(t,e))}
        ${0===this.config.series.length?L`<p>Add a series and select a numeric sensor.</p>`:""}
      </section>

      <section>
        <h3>Graph</h3>
        <ha-selector
          .hass=${this.hass}
          .selector=${{number:{min:1,max:100,step:1,mode:"slider"}}}
          .value=${this.config.bar_width??100}
          label="Bar width (%)"
          @value-changed=${t=>this.updateConfig("bar_width",Number(t.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{number:{min:0,max:40,step:1,mode:"slider"}}}
          .value=${this.config.gap_width??2}
          label="Gap width (pixels)"
          @value-changed=${t=>this.updateConfig("gap_width",Number(t.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{boolean:{}}}
          .value=${this.config.show_data_labels??!1}
          label="Show data labels"
          @value-changed=${t=>this.updateConfig("show_data_labels",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{select:{mode:"dropdown",options:[{value:"top",label:"Top"},{value:"middle",label:"Middle"},{value:"bottom",label:"Bottom"}]}}}
          .value=${this.config.label_position??"top"}
          label="Data label position"
          @value-changed=${t=>this.updateConfig("label_position",t.detail.value)}
        ></ha-selector>
      </section>
    `:L``}renderSeries(t,e){const s=t.bin_mode??"count",i=this.limitsText[e]??(t.bin_limits??[]).join(", ");return L`
      <div class="series">
        <div class="section-heading">
          <strong>Series ${e+1}</strong>
          <button class="remove" type="button" @click=${()=>this.removeSeries(e)}>Remove</button>
        </div>
        <ha-selector
          .hass=${this.hass}
          .selector=${{entity:{domain:"sensor"}}}
          .value=${t.entity}
          label="Sensor"
          @value-changed=${t=>this.updateSeries(e,"entity",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${t.name??""}
          label="Series name (optional)"
          @value-changed=${t=>this.updateSeries(e,"name",t.detail.value)}
        ></ha-selector>
        <label class="color-row">
          <span>Bar color</span>
          <input
            type="color"
            .value=${t.color??Et[e%Et.length]}
            @change=${t=>this.updateSeries(e,"color",t.currentTarget.value)}
          />
        </label>
        <ha-selector
          .hass=${this.hass}
          .selector=${{select:{mode:"dropdown",options:[{value:"count",label:"Number of bins"},{value:"size",label:"Fixed bin size"},{value:"custom",label:"Custom bin limits"}]}}}
          .value=${s}
          label="Bin definition"
          @value-changed=${t=>this.updateSeries(e,"bin_mode",t.detail.value)}
        ></ha-selector>
        ${"count"===s?L`
              <ha-selector
                .hass=${this.hass}
                .selector=${{number:{min:1,max:100,step:1,mode:"box"}}}
                .value=${t.bin_count??10}
                label="Number of bins"
                @value-changed=${t=>this.updateSeries(e,"bin_count",Number(t.detail.value))}
              ></ha-selector>
            `:""}
        ${"size"===s?L`
              <ha-selector
                .hass=${this.hass}
                .selector=${{number:{min:1e-6,step:.1,mode:"box"}}}
                .value=${t.bin_size??1}
                label="Bin size"
                @value-changed=${t=>this.updateSeries(e,"bin_size",Number(t.detail.value))}
              ></ha-selector>
            `:""}
        ${"custom"===s?L`
              <ha-selector
                .hass=${this.hass}
                .selector=${{text:{}}}
                .value=${i}
                label="Bin limits (comma-separated, ascending)"
                @value-changed=${t=>this.updateLimits(e,String(t.detail.value??""))}
              ></ha-selector>
              ${this.limitsError[e]?L`<div class="error">${this.limitsError[e]}</div>`:""}
            `:""}
      </div>
    `}updateConfig(t,e){if(!this.config)return;const s={...this.config};""===e?delete s[t]:s[t]=e,this.commit(s)}updateSeries(t,e,s){if(!this.config)return;const i=[...this.config.series],r={...i[t]};""===s?delete r[e]:r[e]=s,i[t]=r,this.commit({...this.config,series:i})}updateLimits(t,e){this.limitsText={...this.limitsText,[t]:e};const s=e.split(",").map(t=>Number(t.trim())),i=s.length>=2&&s.every(Number.isFinite)&&s.every((t,e)=>0===e||t>s[e-1]);this.limitsError={...this.limitsError,[t]:i?"":"Enter at least two unique, ascending numbers separated by commas."},i&&this.updateSeries(t,"bin_limits",s),this.requestUpdate()}addSeries(){this.config&&this.commit({...this.config,series:[...this.config.series,{entity:"",bin_mode:"count",bin_count:10,color:Et[this.config.series.length%Et.length]}]})}removeSeries(t){this.config&&this.commit({...this.config,series:this.config.series.filter((e,s)=>s!==t)})}commit(t){this.config=t,((t,e,s,i)=>{i=i||{},s=null==s?{}:s;const r=new Event(e,{bubbles:void 0===i.bubbles||i.bubbles,cancelable:Boolean(i.cancelable),composed:void 0===i.composed||i.composed});r.detail=s,t.dispatchEvent(r)})(this,"config-changed",{config:t}),this.requestUpdate()}static styles=a`
    :host {
      display: block;
    }
    section {
      border-bottom: 1px solid var(--divider-color);
      padding: 8px 0 16px;
    }
    h3 {
      font-size: 15px;
      margin: 8px 0 14px;
    }
    ha-selector {
      display: block;
      margin: 0 0 14px;
    }
    .section-heading {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin: 8px 0;
    }
    button {
      background: var(--primary-color);
      border: 0;
      border-radius: 4px;
      color: var(--text-primary-color, white);
      cursor: pointer;
      padding: 7px 12px;
    }
    button.remove {
      background: transparent;
      color: var(--error-color, #db4437);
    }
    .series {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      margin: 12px 0;
      padding: 10px 12px 2px;
    }
    .color-row {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .color-row input {
      height: 34px;
      width: 52px;
    }
    .error {
      color: var(--error-color, #db4437);
      font-size: 12px;
      margin: -8px 0 14px;
    }
  `};t([pt({attribute:!1})],St.prototype,"hass",void 0),t([ut()],St.prototype,"config",void 0),t([ut()],St.prototype,"limitsText",void 0),t([ut()],St.prototype,"limitsError",void 0),St=t([ht("histogram-card-editor")],St);var Ct=Object.freeze({__proto__:null,get HistogramCardEditor(){return St}});export{vt as HistogramCard};
