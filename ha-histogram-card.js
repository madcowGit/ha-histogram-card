function t(t,e,s,i){var r,o=arguments.length,n=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(n=(o<3?r(n):o>3?r(e,s,n):r(e,s))||n);return o>3&&n&&Object.defineProperty(e,s,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},a=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:h,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,f=g?g.emptyScript:"",$=m.reactiveElementPolyfillSupport,y=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},v=(t,e)=>!h(t,e),b={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:v};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),r=e.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:_).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??v)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=new Map,x[y("finalized")]=new Map,$?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A=globalThis,E=t=>t,S=A.trustedTypes,w=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+T,N=`<${P}>`,M=document,O=()=>M.createComment(""),k=t=>null===t||"object"!=typeof t&&"function"!=typeof t,H=Array.isArray,U="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,j=/>/g,D=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,q=/"/g,L=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),W=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),F=new WeakMap,K=M.createTreeWalker(M,129);function J(t,e){if(!H(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==w?w.createHTML(e):e}const G=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=R;for(let e=0;e<s;e++){const s=t[e];let a,h,l=-1,c=0;for(;c<s.length&&(n.lastIndex=c,h=n.exec(s),null!==h);)c=n.lastIndex,n===R?"!--"===h[1]?n=I:void 0!==h[1]?n=j:void 0!==h[2]?(L.test(h[2])&&(r=RegExp("</"+h[2],"g")),n=D):void 0!==h[3]&&(n=D):n===D?">"===h[0]?(n=r??R,l=-1):void 0===h[1]?l=-2:(l=n.lastIndex-h[2].length,a=h[1],n=void 0===h[3]?D:'"'===h[3]?q:z):n===q||n===z?n=D:n===I||n===j?n=R:(n=D,r=void 0);const d=n===D&&t[e+1].startsWith("/>")?" ":"";o+=n===R?s+N:l>=0?(i.push(a),s.slice(0,l)+C+s.slice(l)+T+d):s+T+(-2===l?e:d)}return[J(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Y{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[h,l]=G(t,e);if(this.el=Y.createElement(h,s),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=K.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(C)){const e=l[o++],s=i.getAttribute(t).split(T),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:s,ctor:"."===n[1]?et:"?"===n[1]?st:"@"===n[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(T)&&(a.push({type:6,index:r}),i.removeAttribute(t));if(L.test(i.tagName)){const t=i.textContent.split(T),e=t.length-1;if(e>0){i.textContent=S?S.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],O()),K.nextNode(),a.push({type:2,index:++r});i.append(t[e],O())}}}else if(8===i.nodeType)if(i.data===P)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(T,t+1));)a.push({type:7,index:r}),t+=T.length-1}r++}}static createElement(t,e){const s=M.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===W)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=k(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??M).importNode(e,!0);K.currentNode=i;let r=K.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new rt(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=K.nextNode(),o++)}return K.currentNode=M,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),k(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>H(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&k(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Y.createElement(J(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Q(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){H(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new X(this.O(O()),this.O(O()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=E(t).nextSibling;E(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=V}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!k(t)||t!==this._$AH&&t!==W,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=Z(this,i[s+n],e,n),a===W&&(a=this._$AH[n]),o||=!k(a)||a!==this._$AH[n],a===V?t=V:t!==V&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends tt{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??V)===W)return;const s=this._$AH,i=t===V&&s!==V||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==V&&(s===V||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=A.litHtmlPolyfillSupport;ot?.(Y,X),(A.litHtmlVersions??=[]).push("3.3.2");const nt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class at extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new X(e.insertBefore(O(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}at._$litElement$=!0,at.finalized=!0,nt.litElementHydrateSupport?.({LitElement:at});const ht=nt.litElementPolyfillSupport;ht?.({LitElement:at}),(nt.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lt=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ct={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:v},dt=(t=ct,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const r=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,r,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];e.call(this,s),this.requestUpdate(i,r,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return(e,s)=>"object"==typeof s?dt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return pt({...t,state:!0,attribute:!1})}const mt=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"],gt=800,ft=360,$t=64,yt=20,_t=24,vt=58;let bt=class extends at{static async getConfigElement(){return await Promise.resolve().then(function(){return Ct}),document.createElement("histogram-card-editor")}static getStubConfig(){return{type:"custom:histogram-card",series:[{entity:""}]}}hass;config;samples={};historyRange;loading=!1;historyError="";refreshTimer;requestId=0;historyKey="";setConfig(t){if(!t)throw new Error("Invalid time-history card configuration.");this.config={...t,series:t.series??[],period_days:t.period_days??1}}connectedCallback(){super.connectedCallback(),this.startRefreshTimer(),this.hass&&this.config&&this.loadHistory()}updated(t){(t.has("config")||t.has("hass"))&&(this.loadHistory(),this.startRefreshTimer())}disconnectedCallback(){super.disconnectedCallback(),void 0!==this.refreshTimer&&window.clearInterval(this.refreshTimer),this.refreshTimer=void 0,this.requestId+=1,this.historyKey=""}startRefreshTimer(){void 0===this.refreshTimer&&(this.refreshTimer=window.setInterval(()=>this.loadHistory(!0),3e5))}async loadHistory(t=!1){if(!this.hass||!this.config)return;const e=[...new Set(this.config.series.map(t=>t.entity).filter(Boolean))],s=Math.max(.01,this.config.period_days??1),i=`${e.join(",")}|${s}`;if(!t&&i===this.historyKey)return;if(this.historyKey=i,0===e.length)return this.samples={},this.historyError="",void(this.loading=!1);const r=new Date,o=new Date(r.getTime()-864e5*s),n={type:"history/history_during_period",start_time:o.toISOString(),end_time:r.toISOString(),entity_ids:e,include_start_time_state:!0,minimal_response:!0,no_attributes:!0},a=++this.requestId;let h,l,c="prepare request";this.historyRange={start:o.getTime(),end:r.getTime()},this.samples={},this.loading=!0,this.historyError="";try{c="request history over WebSocket";const t=new Promise((t,e)=>{l=window.setTimeout(()=>e(new Error("WebSocket history request timed out after 30 seconds.")),3e4)}),s=await Promise.race([this.hass.callWS(n),t]);if(a!==this.requestId)return;h=s,c="normalize history response";const i=this.normalizeHistory(s,e,o.getTime(),r.getTime());this.samples=i;0===Object.values(i).reduce((t,e)=>t+e.length,0)&&(c="validate normalized history",console.warn("[histogram-card] History response contained no timestamped numeric points.",{stage:c,request:n,retrievedData:h}))}catch(t){if(a!==this.requestId)return;const e=this.errorMessage(t);this.historyError=`${c}: ${e}`,console.error("[histogram-card] Time-history pipeline failed.",{stage:c,request:n,retrievedData:h,error:t})}finally{void 0!==l&&window.clearTimeout(l),a===this.requestId&&(this.loading=!1)}}normalizeHistory(t,e,s,i){const r={},o=(t,e)=>{r[t]=e};return Array.isArray(t)?t.length>0&&Array.isArray(t[0])?t.forEach((t,s)=>{const i=t.find(t=>t.entity_id)?.entity_id??e[s];i&&o(i,t)}):t.forEach(t=>{const s=t.entity_id??(1===e.length?e[0]:void 0);s&&(r[s]??=[]).push(t)}):e.forEach(e=>o(e,t[e]??[])),Object.fromEntries(e.map(t=>{const e=(r[t]??[]).map(t=>{const e=this.parseNumericState(t.s??t.state),r=this.parseTimestamp(t.lu??t.last_updated??t.lc??t.last_changed);if(Number.isFinite(e)&&void 0!==r&&!(r>i))return{timestamp:Math.max(s,r),value:e}}).filter(t=>void 0!==t).sort((t,e)=>t.timestamp-e.timestamp);return[t,e]}))}parseNumericState(t){if("number"==typeof t)return t;if("string"!=typeof t||""===t.trim())return Number.NaN;const e=t.trim(),s=e.lastIndexOf("."),i=e.lastIndexOf(",");let r=e;return s>=0&&i>=0?r=i>s?e.replace(/\./g,"").replace(",","."):e.replace(/,/g,""):i>=0&&(r=e.replace(",",".")),Number(r)}parseTimestamp(t){if("number"==typeof t)return t<1e12?1e3*t:t;if("string"!=typeof t||""===t.trim())return;const e=Number(t);if(Number.isFinite(e))return e<1e12?1e3*e:e;const s=Date.parse(t);return Number.isFinite(s)?s:void 0}errorMessage(t){if(t instanceof Error)return`${t.name}: ${t.message}`;if("string"==typeof t)return t;try{return JSON.stringify(t)??String(t)}catch{return String(t)}}render(){if(!this.config)return B``;if(!this.hass)return B`<ha-card><div class="message">Waiting for Home Assistant…</div></ha-card>`;const t=this.config.series.filter(t=>t.entity);if(0===t.length)return B`<ha-card><div class="message">Select at least one sensor.</div></ha-card>`;const e=t.find(t=>!this.hass.states[t.entity]);if(e)return B`<ha-card><div class="message error">Entity not found: ${e.entity}</div></ha-card>`;if(this.historyError)return B`<ha-card><div class="message error">History error: ${this.historyError}</div></ha-card>`;const s=t.map((t,e)=>({entity:t.entity,label:t.name||this.hass.states[t.entity]?.attributes.friendly_name||t.entity,color:t.color||mt[e%mt.length],points:this.samples[t.entity]??[]})),i=s.flatMap(t=>t.points),r=this.config.title||"Sensor history",o=this.config.x_axis_label||"Time",n=this.hass.states[t[0].entity]?.attributes.unit_of_measurement??t[0].entity,a=this.config.y_axis_label||String(n),h=gt-$t-yt,l=ft-_t-vt,c=this.getTimeRange(i),{valueMin:d,valueMax:p}=i.reduce((t,e)=>({valueMin:Math.min(t.valueMin,e.value),valueMax:Math.max(t.valueMax,e.value)}),{valueMin:Number.POSITIVE_INFINITY,valueMax:Number.NEGATIVE_INFINITY}),u=Number.isFinite(d)?d:0,m=Number.isFinite(p)?p:1,g=m===u?.05*Math.abs(u)||1:.05*(m-u),f=u-g,$=m+g,y=t=>$t+(t-c.start)/(c.end-c.start||1)*h,_=t=>_t+($-t)/($-f||1)*l,v=Array.from({length:5},(t,e)=>f+($-f)*e/4),b=Array.from({length:5},(t,e)=>c.start+(c.end-c.start)*e/4),x=(this.config.period_days??1)>1?{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"};return B`
      <ha-card .header=${r}>
        <div class="chart-wrap">
          ${this.loading?B`<div class="loading">Loading history…</div>`:""}
          ${i.length>0?B`
                <svg viewBox="0 0 ${gt} ${ft}" role="img" aria-label="${r}: ${o}">
                  ${v.map(t=>{const e=_(t);return B`
                      <line class="grid" x1=${$t} x2=${gt-yt} y1=${e} y2=${e}></line>
                      <text class="tick" x=${$t-8} y=${e+4} text-anchor="end">
                        ${this.formatNumber(t)}
                      </text>
                    `})}
                  ${b.map(t=>{const e=y(t);return B`
                      <line class="grid vertical" x1=${e} x2=${e} y1=${_t} y2=${ft-vt}></line>
                      <text class="tick" x=${e} y=${ft-vt+18} text-anchor="middle">
                        ${new Date(t).toLocaleString(this.hass.language||void 0,x)}
                      </text>
                    `})}
                  ${s.map(t=>{const e=t.points.map((t,e)=>`${0===e?"M":"L"} ${y(t.timestamp)} ${_(t.value)}`).join(" ");return B`
                      <path class="series-line" d=${e} stroke=${t.color}>
                        <title>${t.label}</title>
                      </path>
                    `})}
                  <line
                    class="axis"
                    x1=${$t}
                    x2=${gt-yt}
                    y1=${ft-vt}
                    y2=${ft-vt}
                  ></line>
                  <text class="axis-label" x=${$t+h/2} y=${352} text-anchor="middle">
                    ${o}
                  </text>
                  <text
                    class="axis-label"
                    x="16"
                    y=${_t+l/2}
                    text-anchor="middle"
                    transform="rotate(-90 16 ${_t+l/2})"
                  >
                    ${a}
                  </text>
                </svg>
                <div class="legend">
                  ${s.map(t=>B`
                      <span class="legend-item">
                        <span class="swatch" style="background:${t.color}"></span>${t.label}
                      </span>
                    `)}
                </div>
              `:B`
                <div class="message">
                  ${this.loading?"Waiting for timestamped numeric history…":"No timestamped numeric history was returned. Check the browser console for the history response and processing stage."}
                </div>
              `}
          <div class="period">Last ${this.formatNumber(this.config.period_days??1)} days</div>
        </div>
      </ha-card>
    `}getTimeRange(t){if(this.historyRange)return this.historyRange;if(0===t.length){const t=Date.now();return{start:t-864e5,end:t}}return{start:t[0].timestamp,end:t[t.length-1].timestamp}}formatNumber(t){return Number(t.toPrecision(4)).toLocaleString("en-GB")}static styles=n`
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
    .vertical {
      stroke-dasharray: 2 6;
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
    .series-line {
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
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
      height: 3px;
      border-radius: 2px;
    }
    .period {
      color: var(--secondary-text-color);
      font-size: 11px;
      text-align: right;
      padding: 0 8px 4px;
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
  `};t([pt({attribute:!1})],bt.prototype,"hass",void 0),t([ut()],bt.prototype,"config",void 0),t([ut()],bt.prototype,"samples",void 0),t([ut()],bt.prototype,"historyRange",void 0),t([ut()],bt.prototype,"loading",void 0),t([ut()],bt.prototype,"historyError",void 0),bt=t([lt("histogram-card")],bt);const xt=window;var At,Et;xt.customCards=xt.customCards||[],xt.customCards.push({type:"histogram-card",name:"Time History Card",description:"Plot numeric sensor history over time."}),function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(At||(At={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(Et||(Et={}));const St=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"];let wt=class extends at{hass;config;setConfig(t){this.config=structuredClone(t),this.requestUpdate()}render(){return this.config&&this.hass?B`
      <section>
        <h3>Time history</h3>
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
          .value=${this.config.period_days??1}
          label="History period (days)"
          @value-changed=${t=>this.updateConfig("period_days",Number(t.detail.value))}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this.config.x_axis_label??""}
          label="Horizontal axis label (optional)"
          @value-changed=${t=>this.updateConfig("x_axis_label",t.detail.value)}
        ></ha-selector>
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this.config.y_axis_label??""}
          label="Vertical axis label (defaults to sensor unit)"
          @value-changed=${t=>this.updateConfig("y_axis_label",t.detail.value)}
        ></ha-selector>
      </section>

      <section>
        <div class="section-heading">
          <h3>Data series</h3>
          <button type="button" @click=${this.addSeries}>Add series</button>
        </div>
        ${this.config.series.map((t,e)=>this.renderSeries(t,e))}
        ${0===this.config.series.length?B`<p>Add a series and select a numeric sensor.</p>`:""}
      </section>
    `:B``}renderSeries(t,e){return B`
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
          <span>Line color</span>
          <input
            type="color"
            .value=${t.color??St[e%St.length]}
            @change=${t=>this.updateSeries(e,"color",t.currentTarget.value)}
          />
        </label>
      </div>
    `}updateConfig(t,e){if(!this.config)return;const s={...this.config};""===e?delete s[t]:s[t]=e,this.commit(s)}updateSeries(t,e,s){if(!this.config)return;const i=[...this.config.series],r={...i[t]};""===s?delete r[e]:r[e]=s,i[t]=r,this.commit({...this.config,series:i})}addSeries(){this.config&&this.commit({...this.config,series:[...this.config.series,{entity:"",color:St[this.config.series.length%St.length]}]})}removeSeries(t){this.config&&this.commit({...this.config,series:this.config.series.filter((e,s)=>s!==t)})}commit(t){this.config=t,((t,e,s,i)=>{i=i||{},s=null==s?{}:s;const r=new Event(e,{bubbles:void 0===i.bubbles||i.bubbles,cancelable:Boolean(i.cancelable),composed:void 0===i.composed||i.composed});r.detail=s,t.dispatchEvent(r)})(this,"config-changed",{config:t}),this.requestUpdate()}static styles=n`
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
    .series {
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      margin: 12px 0;
      padding: 8px;
    }
    button {
      background: var(--primary-color);
      border: 0;
      border-radius: 4px;
      color: var(--text-primary-color, white);
      cursor: pointer;
      padding: 7px 12px;
    }
    .remove {
      background: transparent;
      color: var(--error-color, #db4437);
    }
    .color-row {
      align-items: center;
      display: flex;
      justify-content: space-between;
      margin: 8px 0;
    }
    input[type='color'] {
      border: 0;
      height: 32px;
      width: 48px;
    }
  `};t([pt({attribute:!1})],wt.prototype,"hass",void 0),t([ut()],wt.prototype,"config",void 0),wt=t([lt("histogram-card-editor")],wt);var Ct=Object.freeze({__proto__:null,get HistogramCardEditor(){return wt}});export{bt as HistogramCard};
