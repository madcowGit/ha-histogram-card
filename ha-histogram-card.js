function t(t,e,s,i){var r,o=arguments.length,n=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(n=(o<3?r(n):o>3?r(e,s,n):r(e,s))||n);return o>3&&n&&Object.defineProperty(e,s,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},a=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:h,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,g=m.trustedTypes,y=g?g.emptyScript:"",f=m.reactiveElementPolyfillSupport,$=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},_=(t,e)=>!h(t,e),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),r=e.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??_)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[$("elementProperties")]=new Map,x[$("finalized")]=new Map,f?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A=globalThis,w=t=>t,E=A.trustedTypes,S=E?E.createPolicy("lit-html",{createHTML:t=>t}):void 0,T="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,H="?"+C,P=`<${H}>`,N=document,M=()=>N.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,k=Array.isArray,R="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,j=/>/g,D=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),q=/'/g,z=/"/g,L=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),V=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),F=new WeakMap,K=N.createTreeWalker(N,129);function J(t,e){if(!k(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const G=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=U;for(let e=0;e<s;e++){const s=t[e];let a,h,l=-1,c=0;for(;c<s.length&&(n.lastIndex=c,h=n.exec(s),null!==h);)c=n.lastIndex,n===U?"!--"===h[1]?n=I:void 0!==h[1]?n=j:void 0!==h[2]?(L.test(h[2])&&(r=RegExp("</"+h[2],"g")),n=D):void 0!==h[3]&&(n=D):n===D?">"===h[0]?(n=r??U,l=-1):void 0===h[1]?l=-2:(l=n.lastIndex-h[2].length,a=h[1],n=void 0===h[3]?D:'"'===h[3]?z:q):n===z||n===q?n=D:n===I||n===j?n=U:(n=D,r=void 0);const d=n===D&&t[e+1].startsWith("/>")?" ":"";o+=n===U?s+P:l>=0?(i.push(a),s.slice(0,l)+T+s.slice(l)+C+d):s+C+(-2===l?e:d)}return[J(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Y{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[h,l]=G(t,e);if(this.el=Y.createElement(h,s),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=K.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(T)){const e=l[o++],s=i.getAttribute(t).split(C),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:s,ctor:"."===n[1]?et:"?"===n[1]?st:"@"===n[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:r}),i.removeAttribute(t));if(L.test(i.tagName)){const t=i.textContent.split(C),e=t.length-1;if(e>0){i.textContent=E?E.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],M()),K.nextNode(),a.push({type:2,index:++r});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===H)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(C,t+1));)a.push({type:7,index:r}),t+=C.length-1}r++}}static createElement(t,e){const s=N.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===V)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=O(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??N).importNode(e,!0);K.currentNode=i;let r=K.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new rt(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=K.nextNode(),o++)}return K.currentNode=N,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),O(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==V&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>k(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Y.createElement(J(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Q(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){k(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new X(this.O(M()),this.O(M()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!O(t)||t!==this._$AH&&t!==V,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=Z(this,i[s+n],e,n),a===V&&(a=this._$AH[n]),o||=!O(a)||a!==this._$AH[n],a===W?t=W:t!==W&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class it extends tt{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??W)===V)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=A.litHtmlPolyfillSupport;ot?.(Y,X),(A.litHtmlVersions??=[]).push("3.3.2");const nt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class at extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new X(e.insertBefore(M(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}}at._$litElement$=!0,at.finalized=!0,nt.litElementHydrateSupport?.({LitElement:at});const ht=nt.litElementPolyfillSupport;ht?.({LitElement:at}),(nt.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lt=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ct={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:_},dt=(t=ct,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const r=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,r,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];e.call(this,s),this.requestUpdate(i,r,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return(e,s)=>"object"==typeof s?dt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return pt({...t,state:!0,attribute:!1})}const mt=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"],gt=800,yt=360,ft=64,$t=20,vt=24,_t=58;let bt=class extends at{static async getConfigElement(){return await Promise.resolve().then(function(){return Tt}),document.createElement("histogram-card-editor")}static getStubConfig(){return{type:"custom:histogram-card",series:[{entity:""}]}}hass;config;samples={};historyRange;loading=!1;historyError="";historyTimeout;emptyHistoryTimer;retryTimer;unsubscribeHistory;requestId=0;historyKey="";setConfig(t){if(!t)throw new Error("Invalid time-history card configuration.");this.config={...t,series:t.series??[],period_days:t.period_days??1}}connectedCallback(){super.connectedCallback(),this.hass&&this.config&&this.loadHistory()}updated(t){(t.has("config")||t.has("hass"))&&this.loadHistory()}disconnectedCallback(){super.disconnectedCallback(),this.requestId+=1,this.historyKey="",this.stopHistoryStream(),void 0!==this.retryTimer&&window.clearTimeout(this.retryTimer),this.retryTimer=void 0}stopHistoryStream(){void 0!==this.historyTimeout&&window.clearTimeout(this.historyTimeout),void 0!==this.emptyHistoryTimer&&window.clearTimeout(this.emptyHistoryTimer),this.historyTimeout=void 0,this.emptyHistoryTimer=void 0,this.unsubscribeHistory?.(),this.unsubscribeHistory=void 0}loadHistory(t=!1){if(!this.hass||!this.config)return;const e=[...new Set(this.config.series.map(t=>t.entity).filter(Boolean))],s=Math.max(.01,this.config.period_days??1),i=`${e.join(",")}|${s}`;if(!t&&i===this.historyKey)return;this.historyKey=i;const r=++this.requestId;if(this.stopHistoryStream(),void 0!==this.retryTimer&&window.clearTimeout(this.retryTimer),this.retryTimer=void 0,0===e.length)return this.samples={},this.historyError="",void(this.loading=!1);const o=new Date,n=new Date(o.getTime()-864e5*s),a={type:"history/stream",start_time:n.toISOString(),entity_ids:e,include_start_time_state:!0,significant_changes_only:!1,minimal_response:!1,no_attributes:!0};this.historyRange={start:n.getTime(),end:o.getTime()},this.samples={},this.loading=!0,this.historyError="";let h,l=!1,c="subscribe to history/stream";const d=this.hass.connection;this.historyTimeout=window.setTimeout(()=>{r!==this.requestId||l||this.failHistoryRequest(r,c,a,h,new Error("No history stream message received within 30 seconds."))},3e4);try{d.subscribeMessage(t=>{if(r===this.requestId){l=!0,h=t,void 0!==this.historyTimeout&&window.clearTimeout(this.historyTimeout),this.historyTimeout=void 0;try{c="normalize history stream message";const i=Date.now(),o=i-864e5*s;this.historyRange={start:o,end:i};const n=this.normalizeHistory(t,e,o,i);this.samples=this.mergeHistory(this.samples,n,o),this.historyError="",this.loading=!1,void 0===this.emptyHistoryTimer&&(this.emptyHistoryTimer=window.setTimeout(()=>{this.emptyHistoryTimer=void 0;const t=Object.values(this.samples).reduce((t,e)=>t+e.length,0);r===this.requestId&&0===t&&console.warn("[histogram-card] History stream contained no timestamped numeric points.",{stage:"validate normalized history stream",request:a,retrievedData:h})},500))}catch(e){this.failHistoryRequest(r,c,a,t,e)}}},a).then(t=>{r===this.requestId?this.unsubscribeHistory=t:t()}).catch(t=>{this.failHistoryRequest(r,c,a,h,t)})}catch(t){this.failHistoryRequest(r,c,a,h,t)}}normalizeHistory(t,e,s,i){return Object.fromEntries(e.map(e=>{const r=(t.states[e]??[]).map(t=>{const e=this.parseNumericState(t.s??t.state),r=this.parseTimestamp(t.lu??t.last_updated??t.lc??t.last_changed);if(Number.isFinite(e)&&void 0!==r&&!(r>i))return{timestamp:Math.max(s,r),value:e}}).filter(t=>void 0!==t).sort((t,e)=>t.timestamp-e.timestamp);return[e,r]}))}mergeHistory(t,e,s){return Object.fromEntries(Object.entries(e).map(([e,i])=>{const r=new Map,o=t[e]??[],n=o.filter(t=>t.timestamp<s).pop(),a=[...o,...i].filter(t=>t.timestamp>=s);return n&&!a.some(t=>t.timestamp===s)&&a.unshift({timestamp:s,value:n.value}),a.forEach(t=>r.set(`${t.timestamp}:${t.value}`,t)),[e,[...r.values()].sort((t,e)=>t.timestamp-e.timestamp)]}))}failHistoryRequest(t,e,s,i,r){t===this.requestId&&(this.historyError=`${e}: ${this.errorMessage(r)}`,this.loading=!1,this.requestId+=1,this.stopHistoryStream(),this.retryTimer=window.setTimeout(()=>{this.retryTimer=void 0,this.loadHistory(!0)},3e4),console.error("[histogram-card] Time-history pipeline failed.",{stage:e,request:s,retrievedData:i,error:r}))}parseNumericState(t){if("number"==typeof t)return t;if("string"!=typeof t||""===t.trim())return Number.NaN;const e=t.trim(),s=e.lastIndexOf("."),i=e.lastIndexOf(",");let r=e;return s>=0&&i>=0?r=i>s?e.replace(/\./g,"").replace(",","."):e.replace(/,/g,""):i>=0&&(r=e.replace(",",".")),Number(r)}parseTimestamp(t){if("number"==typeof t)return t<1e12?1e3*t:t;if("string"!=typeof t||""===t.trim())return;const e=Number(t);if(Number.isFinite(e))return e<1e12?1e3*e:e;const s=Date.parse(t);return Number.isFinite(s)?s:void 0}errorMessage(t){if(t instanceof Error)return`${t.name}: ${t.message}`;if("string"==typeof t)return t;try{return JSON.stringify(t)??String(t)}catch{return String(t)}}render(){if(!this.config)return B``;if(!this.hass)return B`<ha-card><div class="message">Waiting for Home Assistant…</div></ha-card>`;const t=this.config.series.filter(t=>t.entity);if(0===t.length)return B`<ha-card><div class="message">Select at least one sensor.</div></ha-card>`;const e=t.find(t=>!this.hass.states[t.entity]);if(e)return B`<ha-card><div class="message error">Entity not found: ${e.entity}</div></ha-card>`;if(this.historyError)return B`<ha-card><div class="message error">History error: ${this.historyError}</div></ha-card>`;const s=t.map((t,e)=>({entity:t.entity,label:t.name||this.hass.states[t.entity]?.attributes.friendly_name||t.entity,color:t.color||mt[e%mt.length],points:this.samples[t.entity]??[]})),i=s.flatMap(t=>t.points),r=this.config.title||"Sensor history",o=this.config.x_axis_label||"Time",n=this.hass.states[t[0].entity]?.attributes.unit_of_measurement??t[0].entity,a=this.config.y_axis_label||String(n),h=gt-ft-$t,l=yt-vt-_t,c=this.getTimeRange(i),{valueMin:d,valueMax:p}=i.reduce((t,e)=>({valueMin:Math.min(t.valueMin,e.value),valueMax:Math.max(t.valueMax,e.value)}),{valueMin:Number.POSITIVE_INFINITY,valueMax:Number.NEGATIVE_INFINITY}),u=Number.isFinite(d)?d:0,m=Number.isFinite(p)?p:1,g=m===u?.05*Math.abs(u)||1:.05*(m-u),y=u-g,f=m+g,$=t=>ft+(t-c.start)/(c.end-c.start||1)*h,v=t=>vt+(f-t)/(f-y||1)*l,_=Array.from({length:5},(t,e)=>y+(f-y)*e/4),b=Array.from({length:5},(t,e)=>c.start+(c.end-c.start)*e/4),x=(this.config.period_days??1)>1?{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"};return B`
      <ha-card .header=${r}>
        <div class="chart-wrap">
          ${this.loading?B`<div class="loading">Loading history…</div>`:""}
          ${i.length>0?B`
                <svg viewBox="0 0 ${gt} ${yt}" role="img" aria-label="${r}: ${o}">
                  ${_.map(t=>{const e=v(t);return B`
                      <line class="grid" x1=${ft} x2=${gt-$t} y1=${e} y2=${e}></line>
                      <text class="tick" x=${ft-8} y=${e+4} text-anchor="end">
                        ${this.formatNumber(t)}
                      </text>
                    `})}
                  ${b.map(t=>{const e=$(t);return B`
                      <line class="grid vertical" x1=${e} x2=${e} y1=${vt} y2=${yt-_t}></line>
                      <text class="tick" x=${e} y=${yt-_t+18} text-anchor="middle">
                        ${new Date(t).toLocaleString(this.hass.language||void 0,x)}
                      </text>
                    `})}
                  ${s.map(t=>{const e=t.points.map((t,e)=>`${0===e?"M":"L"} ${$(t.timestamp)} ${v(t.value)}`).join(" ");return B`
                      <path class="series-line" d=${e} stroke=${t.color}>
                        <title>${t.label}</title>
                      </path>
                    `})}
                  <line
                    class="axis"
                    x1=${ft}
                    x2=${gt-$t}
                    y1=${yt-_t}
                    y2=${yt-_t}
                  ></line>
                  <text class="axis-label" x=${ft+h/2} y=${352} text-anchor="middle">
                    ${o}
                  </text>
                  <text
                    class="axis-label"
                    x="16"
                    y=${vt+l/2}
                    text-anchor="middle"
                    transform="rotate(-90 16 ${vt+l/2})"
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
  `};t([pt({attribute:!1})],bt.prototype,"hass",void 0),t([ut()],bt.prototype,"config",void 0),t([ut()],bt.prototype,"samples",void 0),t([ut()],bt.prototype,"historyRange",void 0),t([ut()],bt.prototype,"loading",void 0),t([ut()],bt.prototype,"historyError",void 0),bt=t([lt("histogram-card")],bt);const xt=window;var At,wt;xt.customCards=xt.customCards||[],xt.customCards.push({type:"histogram-card",name:"Time History Card",description:"Plot numeric sensor history over time."}),function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(At||(At={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(wt||(wt={}));const Et=["#03a9f4","#ff9800","#4caf50","#e91e63","#9c27b0","#00bcd4"];let St=class extends at{hass;config;setConfig(t){this.config=structuredClone(t),this.requestUpdate()}render(){return this.config&&this.hass?B`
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
            .value=${t.color??Et[e%Et.length]}
            @change=${t=>this.updateSeries(e,"color",t.currentTarget.value)}
          />
        </label>
      </div>
    `}updateConfig(t,e){if(!this.config)return;const s={...this.config};""===e?delete s[t]:s[t]=e,this.commit(s)}updateSeries(t,e,s){if(!this.config)return;const i=[...this.config.series],r={...i[t]};""===s?delete r[e]:r[e]=s,i[t]=r,this.commit({...this.config,series:i})}addSeries(){this.config&&this.commit({...this.config,series:[...this.config.series,{entity:"",color:Et[this.config.series.length%Et.length]}]})}removeSeries(t){this.config&&this.commit({...this.config,series:this.config.series.filter((e,s)=>s!==t)})}commit(t){this.config=t,((t,e,s,i)=>{i=i||{},s=null==s?{}:s;const r=new Event(e,{bubbles:void 0===i.bubbles||i.bubbles,cancelable:Boolean(i.cancelable),composed:void 0===i.composed||i.composed});r.detail=s,t.dispatchEvent(r)})(this,"config-changed",{config:t}),this.requestUpdate()}static styles=n`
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
  `};t([pt({attribute:!1})],St.prototype,"hass",void 0),t([ut()],St.prototype,"config",void 0),St=t([lt("histogram-card-editor")],St);var Tt=Object.freeze({__proto__:null,get HistogramCardEditor(){return St}});export{bt as HistogramCard};
