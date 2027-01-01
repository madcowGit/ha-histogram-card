function t(t,e,i,s){var o,r=arguments.length,n=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(n=(r<3?o(n):r>3?o(e,i,n):o(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(i,t,s)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,_=globalThis,g=_.trustedTypes,f=g?g.emptyScript:"",m=_.reactiveElementPolyfillSupport,b=(t,e)=>t,$={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!l(t,e),v={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:$).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$;this._$Em=s;const r=o.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const r=this.constructor;if(!1===s&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??y)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,m?.({ReactiveElement:x}),(_.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,w=t=>t,S=A.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+P,O=`<${M}>`,N=document,U=()=>N.createComment(""),k=t=>null===t||"object"!=typeof t&&"function"!=typeof t,H=Array.isArray,T="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,B=/>/g,D=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,I=/"/g,L=/^(?:script|style|textarea|title)$/i,F=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),V=new WeakMap,G=N.createTreeWalker(N,129);function J(t,e){if(!H(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,s=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=R;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,h=0;for(;h<i.length&&(n.lastIndex=h,l=n.exec(i),null!==l);)h=n.lastIndex,n===R?"!--"===l[1]?n=z:void 0!==l[1]?n=B:void 0!==l[2]?(L.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=D):void 0!==l[3]&&(n=D):n===D?">"===l[0]?(n=o??R,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?D:'"'===l[3]?I:j):n===I||n===j?n=D:n===z||n===B?n=R:(n=D,o=void 0);const d=n===D&&t[e+1].startsWith("/>")?" ":"";r+=n===R?i+O:c>=0?(s.push(a),i.slice(0,c)+C+i.slice(c)+P+d):i+P+(-2===c?e:d)}return[J(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[l,c]=Y(t,e);if(this.el=K.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(C)){const e=c[r++],i=s.getAttribute(t).split(P),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?et:"?"===n[1]?it:"@"===n[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(P)&&(a.push({type:6,index:o}),s.removeAttribute(t));if(L.test(s.tagName)){const t=s.textContent.split(P),e=t.length-1;if(e>0){s.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],U()),G.nextNode(),a.push({type:2,index:++o});s.append(t[e],U())}}}else if(8===s.nodeType)if(s.data===M)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(P,t+1));)a.push({type:7,index:o}),t+=P.length-1}o++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===W)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=k(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,s)),e}class X{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??N).importNode(e,!0);G.currentNode=s;let o=G.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Q(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new ot(o,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(o=G.nextNode(),r++)}return G.currentNode=N,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),k(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>H(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&k(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new X(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new K(t)),e}k(t){H(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new Q(this.O(U()),this.O(U()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const o=this.strings;let r=!1;if(void 0===o)t=Z(this,t,e,0),r=!k(t)||t!==this._$AH&&t!==W,r&&(this._$AH=t);else{const s=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Z(this,s[i+n],e,n),a===W&&(a=this._$AH[n]),r||=!k(a)||a!==this._$AH[n],a===q?t=q:t!==q&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends tt{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??q)===W)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=A.litHtmlPolyfillSupport;rt?.(K,Q),(A.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class at extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new Q(e.insertBefore(U(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}at._$litElement$=!0,at.finalized=!0,nt.litElementHydrateSupport?.({LitElement:at});const lt=nt.litElementPolyfillSupport;lt?.({LitElement:at}),(nt.litElementVersions??=[]).push("4.2.2");const ct=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ht={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:y},dt=(t=ht,e,i)=>{const{kind:s,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,o,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];e.call(this,i),this.requestUpdate(s,o,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function pt(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ut(t){return pt({...t,state:!0,attribute:!1})}const _t=["#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"];async function gt(t,e,i,s=!1){const o=new Date,r=new Date(o.getTime()-24*i*60*60*1e3);if(s)try{const s=await t.callWS({type:"recorder/statistics_during_period",start_time:r.toISOString(),end_time:o.toISOString(),statistic_ids:[e],period:i>14?"day":"hour",types:["mean","state"]});return(s?.[e]||[]).map(t=>void 0!==t.mean&&null!==t.mean?Number(t.mean):Number(t.state)).filter(t=>Number.isFinite(t))}catch{}const n=encodeURIComponent(e),a=`history/period/${encodeURIComponent(r.toISOString())}?filter_entity_id=${n}&end_time=${encodeURIComponent(o.toISOString())}&minimal_response&no_attributes`,l=await t.callApi("GET",a);return Array.isArray(l)&&0!==l.length&&Array.isArray(l[0])?l[0].map(t=>parseFloat(t.state)).filter(t=>Number.isFinite(t)):[]}function ft(t){return Number.isInteger(t)?t.toString():t.toFixed(1)}function mt(t,e,i){if(!t.length)return[];const s=Math.min(...t),o=Math.max(...t);let r=[];if("custom"===e.bin_mode&&Array.isArray(e.bin_limits)&&e.bin_limits.length>=2)r=[...e.bin_limits].map(Number).filter(t=>Number.isFinite(t)).sort((t,e)=>t-e);else if("size"===e.bin_mode&&e.bin_size&&e.bin_size>0){const t=e.bin_size,i=Math.floor(s/t)*t,n=Math.ceil(o/t)*t;if(i===n)r=[i,i+t];else for(let e=i;e<n+.001*t;e+=t)r.push(Number(e.toFixed(6)))}else{const t=Math.max(1,Math.round(e.bin_count||10));if(s===o)r=[s-.5,s+.5];else{const e=(o-s)/t;for(let i=0;i<=t;i++)r.push(s+i*e)}}if(r.length<2)return[];const n=new Array(r.length-1).fill(0);for(const e of t)for(let t=0;t<r.length-1;t++){const i=t===r.length-2;if(e>=r[t]&&(i?e<=r[t+1]:e<r[t+1])){n[t]+=1;break}}const a=t.length;return n.map((t,e)=>{const s=r[e],o=r[e+1],n=a>0?t/a*100:0;return{x0:s,x1:o,label:`${ft(s)}–${ft(o)}`,count:t,percentage:n,value:"percentage"===i?n:t}})}const bt={en:{common:{no_entity:"Please configure at least one sensor entity.",loading:"Loading sensor history...",no_data:"No numeric measurements found in the selected time period."},editor:{title:"Card Title",y_axis_mode:"Y-Axis Mode",time_period_days:"Time Period (days)",x_axis_label:"X-Axis Label (blank = sensor name)",y_axis_label:"Y-Axis Label (blank = default)",bar_width:"Bar Width (%)",gap_width:"Gap Width (px)",show_data_labels:"Show Data Labels",data_label_position:"Data Label Position",add_series:"Add Series"}}};function $t(t,e="en"){const i=t.split(".");let s=bt[e]||bt.en;for(const e of i){if(!s||!Object.prototype.hasOwnProperty.call(s,e))return t;s=s[e]}return"string"==typeof s?s:t}var yt,vt;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(yt||(yt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(vt||(vt={}));let xt=class extends at{setConfig(t){this._config={...t,y_axis_mode:t.y_axis_mode??"count",time_period_days:t.time_period_days??10,bar_width:t.bar_width??80,gap_width:t.gap_width??4,show_data_labels:t.show_data_labels??!0,data_label_position:t.data_label_position??"top",series:t.series??[]}}shouldUpdate(t){return!!t.has("_config")||!(!t.has("hass")||t.get("hass"))}_updateConfig(t){this._config={...this._config,...t},function(t,e,i,s){s=s||{},i=null==i?{}:i;var o=new Event(e,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});o.detail=i,t.dispatchEvent(o)}(this,"config-changed",{config:this._config})}_updateSeries(t,e){const i=[...this._config.series||[]];i[t]={...i[t],...e},this._updateConfig({series:i})}_addSeries(){const t=[...this._config.series||[]];t.push({entity:"",color:_t[t.length%_t.length],bin_mode:"count",bin_count:10,bin_size:1,bin_limits:[0,10,20,30]}),this._updateConfig({series:t})}_removeSeries(t){const e=(this._config.series||[]).filter((e,i)=>i!==t);this._updateConfig({series:e})}_parseBinLimits(t){return t.split(",").map(t=>parseFloat(t.trim())).filter(t=>Number.isFinite(t))}render(){return this.hass&&this._config?F`
      <div class="editor-container">
        <div class="section-title">General</div>
        <div class="grid">
          <label>
            ${$t("editor.title")}
            <input
              type="text"
              .value=${this._config.title||""}
              @input=${t=>this._updateConfig({title:t.target.value})}
            />
          </label>
          <label>
            ${$t("editor.time_period_days")}
            <input
              type="number"
              min="1"
              .value=${String(this._config.time_period_days??10)}
              @input=${t=>this._updateConfig({time_period_days:Number(t.target.value)||10})}
            />
          </label>
          <label>
            ${$t("editor.y_axis_mode")}
            <select
              .value=${this._config.y_axis_mode||"count"}
              @change=${t=>this._updateConfig({y_axis_mode:t.target.value})}
            >
              <option value="count">Count</option>
              <option value="percentage">Percentage (%)</option>
            </select>
          </label>
          <label>
            ${$t("editor.x_axis_label")}
            <input
              type="text"
              placeholder="Auto (sensor name)"
              .value=${this._config.x_axis_label||""}
              @input=${t=>this._updateConfig({x_axis_label:t.target.value})}
            />
          </label>
          <label>
            ${$t("editor.y_axis_label")}
            <input
              type="text"
              placeholder="Auto (count / %)"
              .value=${this._config.y_axis_label||""}
              @input=${t=>this._updateConfig({y_axis_label:t.target.value})}
            />
          </label>
        </div>

        <div class="section-title">Graph Appearance</div>
        <div class="grid">
          <label>
            ${$t("editor.bar_width")}
            <input
              type="number"
              min="10"
              max="100"
              .value=${String(this._config.bar_width??80)}
              @input=${t=>this._updateConfig({bar_width:Number(t.target.value)})}
            />
          </label>
          <label>
            ${$t("editor.gap_width")}
            <input
              type="number"
              min="0"
              max="24"
              .value=${String(this._config.gap_width??4)}
              @input=${t=>this._updateConfig({gap_width:Number(t.target.value)})}
            />
          </label>
          <label class="checkbox-row">
            <input
              type="checkbox"
              .checked=${Boolean(this._config.show_data_labels)}
              @change=${t=>this._updateConfig({show_data_labels:t.target.checked})}
            />
            ${$t("editor.show_data_labels")}
          </label>
          <label>
            ${$t("editor.data_label_position")}
            <select
              .disabled=${!this._config.show_data_labels}
              .value=${this._config.data_label_position||"top"}
              @change=${t=>this._updateConfig({data_label_position:t.target.value})}
            >
              <option value="top">Top</option>
              <option value="middle">Middle</option>
              <option value="bottom">Bottom</option>
            </select>
          </label>
        </div>

        <div class="section-title">Series</div>
        ${(this._config.series||[]).map((t,e)=>F`
            <div class="series-box">
              <div class="series-header">
                <strong>Series ${e+1}</strong>
                <button class="remove-btn" @click=${()=>this._removeSeries(e)}>Remove</button>
              </div>
              <div class="grid">
                <label>
                  Entity
                  <input
                    type="text"
                    placeholder="sensor.temperature"
                    .value=${t.entity||""}
                    @change=${t=>this._updateSeries(e,{entity:t.target.value.trim()})}
                  />
                </label>
                <label>
                  Custom Name
                  <input
                    type="text"
                    placeholder="Auto"
                    .value=${t.name||""}
                    @input=${t=>this._updateSeries(e,{name:t.target.value})}
                  />
                </label>
                <label>
                  Color
                  <input
                    type="color"
                    .value=${t.color||_t[e%_t.length]}
                    @input=${t=>this._updateSeries(e,{color:t.target.value})}
                  />
                </label>
                <label>
                  Bin Mode
                  <select
                    .value=${t.bin_mode||"count"}
                    @change=${t=>this._updateSeries(e,{bin_mode:t.target.value})}
                  >
                    <option value="count">Number of Bins</option>
                    <option value="size">Fixed Bin Size</option>
                    <option value="custom">Custom Bin Limits</option>
                  </select>
                </label>
                ${"size"===t.bin_mode?F`
                      <label>
                        Bin Size
                        <input
                          type="number"
                          step="any"
                          min="0.01"
                          .value=${String(t.bin_size??1)}
                          @input=${t=>this._updateSeries(e,{bin_size:Number(t.target.value)})}
                        />
                      </label>
                    `:"custom"===t.bin_mode?F`
                      <label>
                        Bin Limits (comma separated)
                        <input
                          type="text"
                          .value=${(t.bin_limits||[]).join(", ")}
                          @change=${t=>this._updateSeries(e,{bin_limits:this._parseBinLimits(t.target.value)})}
                        />
                      </label>
                    `:F`
                      <label>
                        Number of Bins
                        <input
                          type="number"
                          min="1"
                          max="100"
                          .value=${String(t.bin_count??10)}
                          @input=${t=>this._updateSeries(e,{bin_count:Number(t.target.value)})}
                        />
                      </label>
                    `}
              </div>
              <label class="checkbox-row" style="margin-top:8px;">
                <input
                  type="checkbox"
                  .checked=${Boolean(t.use_statistics)}
                  @change=${t=>this._updateSeries(e,{use_statistics:t.target.checked})}
                />
                Use Recorder Statistics API (if available)
              </label>
            </div>
          `)}
        <button class="add-btn" @click=${()=>this._addSeries()}>+ ${$t("editor.add_series")}</button>
      </div>
    `:F``}};xt.styles=n`
    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-family: var(--paper-font-body1_-_font-family);
    }
    .section-title {
      font-weight: 600;
      font-size: 14px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 4px;
      margin-top: 6px;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }
    label {
      display: flex;
      flex-direction: column;
      font-size: 12px;
      gap: 4px;
    }
    .checkbox-row {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      margin-top: 16px;
    }
    input[type='text'],
    input[type='number'],
    select {
      padding: 6px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #000);
    }
    .series-box {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 10px;
      background: var(--secondary-background-color, #f8f9fa);
    }
    .series-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    .add-btn,
    .remove-btn {
      padding: 6px 10px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .add-btn {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      font-weight: 500;
    }
    .remove-btn {
      background: #ef4444;
      color: #fff;
      font-size: 11px;
    }
  `,t([pt({attribute:!1})],xt.prototype,"hass",void 0),t([ut()],xt.prototype,"_config",void 0),xt=t([ct("ha-histogram-card-editor")],xt),console.info("%c HA-HISTOGRAM-CARD %c v1.0.0 ","color: white; background: #3b82f6; font-weight: 700;","color: #3b82f6; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:"ha-histogram-card",name:"Histogram Card",description:"Displays historical sensor measurements as a customizable histogram with overlaid series.",preview:!1});let At=class extends at{constructor(){super(...arguments),this._results=[],this._loading=!1,this._lastFetch=0,this._configSignature=""}static async getConfigElement(){return document.createElement("ha-histogram-card-editor")}static getStubConfig(){return{type:"custom:ha-histogram-card",title:"Sensor Histogram",y_axis_mode:"count",time_period_days:10,bar_width:80,gap_width:4,show_data_labels:!0,data_label_position:"top",series:[]}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e={...t,y_axis_mode:t.y_axis_mode??"count",time_period_days:t.time_period_days??10,bar_width:t.bar_width??80,gap_width:t.gap_width??4,show_data_labels:t.show_data_labels??!0,data_label_position:t.data_label_position??"top",series:t.series??[]},i=JSON.stringify(e);this._config=e,i!==this._configSignature&&(this._configSignature=i,this._lastFetch=0)}getCardSize(){return 4}updated(t){if(super.updated(t),!this.hass||!this._config)return;const e=this._config.series.some(t=>Boolean(t.entity));if(!e)return;const i=Date.now();!this._loading&&(0===this._lastFetch||i-this._lastFetch>6e4)&&this._fetchData()}async _fetchData(){if(this._config.series&&0!==this._config.series.length){this._loading=!0,this._error=void 0,this._lastFetch=Date.now();try{this._results=await async function(t,e,i,s){const o=[];for(let r=0;r<e.length;r++){const n=e[r];if(!n.entity)continue;const a=t.states[n.entity],l=n.name||a?.attributes?.friendly_name||n.entity,c=n.color||_t[r%_t.length],h=await gt(t,n.entity,i,n.use_statistics),d=mt(h,n,s);o.push({config:n,label:l,color:c,total:h.length,bins:d})}return o}(this.hass,this._config.series,this._config.time_period_days??10,this._config.y_axis_mode||"count")}catch(t){this._error=t?.message||"Failed to fetch sensor history."}finally{this._loading=!1}}else this._results=[]}render(){if(!this._config)return F``;if(!this._config.series||0===this._config.series.length)return F`
        <ha-card .header=${this._config.title||"Histogram Card"}>
          <div class="card-content muted">${$t("common.no_entity")}</div>
        </ha-card>
      `;if(this._loading&&0===this._results.length)return F`
        <ha-card .header=${this._config.title||"Histogram Card"}>
          <div class="card-content muted">${$t("common.loading")}</div>
        </ha-card>
      `;if(this._error)return F`
        <ha-card .header=${this._config.title||"Histogram Card"}>
          <div class="card-content error">${this._error}</div>
        </ha-card>
      `;const t=Math.max(...this._results.map(t=>t.bins.length),0),e=Math.max(...this._results.flatMap(t=>t.bins.map(t=>t.value)),1),i=this._config.y_axis_mode||"count",s=this._config.y_axis_label||("percentage"===i?"Percentage (%)":"Count"),o=this._config.x_axis_label||this._results[0]?.label||"Sensor Value",r=Math.min(100,Math.max(10,this._config.bar_width??80)),n=Math.max(0,this._config.gap_width??4),a=Boolean(this._config.show_data_labels),l=this._config.data_label_position||"top";return F`
      <ha-card .header=${this._config.title||""}>
        <div class="card-content">
          <div class="legend">
            ${this._results.map(t=>F`
                <div class="legend-item">
                  <span class="swatch" style="background:${t.color}"></span>
                  <span>${t.label} (n=${t.total})</span>
                </div>
              `)}
          </div>

          <div class="chart-wrapper">
            <div class="y-axis-label">${s}</div>
            <div class="bars-area" style="gap:${n}px">
              ${Array.from({length:t}).map((t,s)=>{const o=this._results[0]?.bins[s];return F`
                  <div class="bin-slot">
                    <div class="bar-overlay-container">
                      ${this._results.map(t=>{const o=t.bins[s];if(!o)return F``;const n=o.value/e*100,c="percentage"===i?`${o.percentage.toFixed(1)}%`:`${o.count}`;return F`
                          <div
                            class="bar"
                            title="${t.label} [${o.label}]: ${c}"
                            style="height:${n}%;width:${r}%;background:${t.color};opacity:${this._results.length>1?.65:1};"
                          >
                            ${a&&o.value>0?F`<span class="data-label pos-${l}">${c}</span>`:F``}
                          </div>
                        `})}
                    </div>
                    <div class="bin-label">${o?.label||""}</div>
                  </div>
                `})}
            </div>
          </div>

          <div class="x-axis-label">${o}</div>
        </div>
      </ha-card>
    `}};At.styles=n`
    .card-content {
      padding: 16px;
    }
    .muted {
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #ef4444);
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 12px;
      font-size: 12px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .chart-wrapper {
      display: flex;
      align-items: stretch;
      height: 220px;
    }
    .y-axis-label {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      text-align: center;
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-right: 8px;
    }
    .bars-area {
      flex: 1;
      display: flex;
      align-items: flex-end;
      border-left: 1px solid var(--divider-color, #ccc);
      border-bottom: 1px solid var(--divider-color, #ccc);
      padding: 12px 4px 0 4px;
    }
    .bin-slot {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;
    }
    .bar-overlay-container {
      position: relative;
      flex: 1;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    .bar {
      position: absolute;
      bottom: 0;
      border-radius: 3px 3px 0 0;
      transition: height 0.25s ease;
      display: flex;
      justify-content: center;
    }
    .data-label {
      position: absolute;
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
    .pos-top {
      top: -16px;
      color: var(--primary-text-color);
    }
    .pos-middle {
      top: 50%;
      transform: translateY(-50%);
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
    .pos-bottom {
      bottom: 2px;
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
    .bin-label {
      font-size: 10px;
      color: var(--secondary-text-color);
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .x-axis-label {
      text-align: center;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 8px;
    }
  `,t([pt({attribute:!1})],At.prototype,"hass",void 0),t([ut()],At.prototype,"_config",void 0),t([ut()],At.prototype,"_results",void 0),t([ut()],At.prototype,"_loading",void 0),t([ut()],At.prototype,"_error",void 0),At=t([ct("ha-histogram-card")],At);export{At as HistogramCard};
//# sourceMappingURL=ha-histogram-card.js.map
