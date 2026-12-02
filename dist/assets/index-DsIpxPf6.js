(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:ee,getPrototypeOf:te}=Object,ne=globalThis,re=ne.trustedTypes,ie=re?re.emptyScript:``,ae=ne.reactiveElementPolyfillSupport,oe=(e,t)=>e,se={toAttribute(e,t){switch(t){case Boolean:e=e?ie:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ce=(e,t)=>!l(e,t),le={attribute:!0,type:String,converter:se,reflect:!1,useDefault:!1,hasChanged:ce};Symbol.metadata??=Symbol(`metadata`),ne.litPropertyMetadata??=new WeakMap;var ue=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=le){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??le}static _$Ei(){if(this.hasOwnProperty(oe(`elementProperties`)))return;let e=te(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(oe(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(oe(`properties`))){let e=this.properties,t=[...f(e),...ee(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?se:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?se:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ce)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};ue.elementStyles=[],ue.shadowRootOptions={mode:`open`},ue[oe(`elementProperties`)]=new Map,ue[oe(`finalized`)]=new Map,ae?.({ReactiveElement:ue}),(ne.reactiveElementVersions??=[]).push(`2.1.2`);var de=globalThis,fe=e=>e,pe=de.trustedTypes,me=pe?pe.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,he=`$lit$`,p=`lit$${Math.random().toFixed(9).slice(2)}$`,ge=`?`+p,_e=`<${ge}>`,ve=document,ye=()=>ve.createComment(``),be=e=>e===null||typeof e!=`object`&&typeof e!=`function`,xe=Array.isArray,Se=e=>xe(e)||typeof e?.[Symbol.iterator]==`function`,Ce=`[ 	
\f\r]`,we=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Te=/-->/g,Ee=/>/g,De=RegExp(`>|${Ce}(?:([^\\s"'>=/]+)(${Ce}*=${Ce}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Oe=/'/g,ke=/"/g,Ae=/^(?:script|style|textarea|title)$/i,m=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),h=Symbol.for(`lit-noChange`),g=Symbol.for(`lit-nothing`),je=new WeakMap,Me=ve.createTreeWalker(ve,129);function Ne(e,t){if(!xe(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return me===void 0?t:me.createHTML(t)}var Pe=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=we;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===we?c[1]===`!--`?o=Te:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=De):(Ae.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=De):o=Ee:o===De?c[0]===`>`?(o=i??we,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?De:c[3]===`"`?ke:Oe):o===ke||o===Oe?o=De:o===Te||o===Ee?o=we:(o=De,i=void 0);let d=o===De&&e[t+1].startsWith(`/>`)?` `:``;a+=o===we?n+_e:l>=0?(r.push(s),n.slice(0,l)+he+n.slice(l)+p+d):n+p+(l===-2?t:d)}return[Ne(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Fe=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Pe(t,n);if(this.el=e.createElement(l,r),Me.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Me.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(he)){let t=u[o++],n=i.getAttribute(e).split(p),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Be:r[1]===`?`?Ve:r[1]===`@`?He:ze}),i.removeAttribute(e)}else e.startsWith(p)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Ae.test(i.tagName)){let e=i.textContent.split(p),t=e.length-1;if(t>0){i.textContent=pe?pe.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],ye()),Me.nextNode(),c.push({type:2,index:++a});i.append(e[t],ye())}}}else if(i.nodeType===8){if(i.data===ge)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(p,e+1))!==-1;)c.push({type:7,index:a}),e+=p.length-1}}a++}}static createElement(e,t){let n=ve.createElement(`template`);return n.innerHTML=e,n}};function Ie(e,t,n=e,r){if(t===h)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=be(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Ie(e,i._$AS(e,t.values),i,r)),t}var Le=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ve).importNode(t,!0);Me.currentNode=r;let i=Me.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Re(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ue(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Me.nextNode(),a++)}return Me.currentNode=ve,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Re=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ie(this,e,t),be(e)?e===g||e==null||e===``?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==h&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Se(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&be(this._$AH)?this._$AA.nextSibling.data=e:this.T(ve.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Fe.createElement(Ne(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Le(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=je.get(e.strings);return t===void 0&&je.set(e.strings,t=new Fe(e)),t}k(t){xe(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(ye()),this.O(ye()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=fe(e).nextSibling;fe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ze=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=g}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Ie(this,e,t,0),a=!be(e)||e!==this._$AH&&e!==h,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Ie(this,r[n+o],t,o),s===h&&(s=this._$AH[o]),a||=!be(s)||s!==this._$AH[o],s===g?e=g:e!==g&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Be=class extends ze{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},Ve=class extends ze{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},He=class extends ze{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Ie(this,e,t,0)??g)===h)return;let n=this._$AH,r=e===g&&n!==g||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==g&&(n===g||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ue=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ie(this,e)}},We={M:he,P:p,A:ge,C:1,L:Pe,R:Le,D:Se,V:Ie,I:Re,H:ze,N:Ve,U:He,B:Be,F:Ue};(0,de.litHtmlPolyfillSupport)?.(Fe,Re),(de.litHtmlVersions??=[]).push(`3.3.3`);var Ge=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Re(t.insertBefore(ye(),e),e,void 0,n??{})}return i._$AI(e),i},Ke=globalThis,_=class extends ue{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ge(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return h}};_._$litElement$=!0,_.finalized=!0,Ke.litElementHydrateSupport?.({LitElement:_}),(0,Ke.litElementPolyfillSupport)?.({LitElement:_}),(Ke.litElementVersions??=[]).push(`4.2.2`);var v=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},qe={attribute:!0,type:String,converter:se,reflect:!1,hasChanged:ce},Je=(e=qe,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function y(e){return(t,n)=>typeof n==`object`?Je(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function b(e){return y({...e,state:!0,attribute:!1})}var Ye=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function x(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Ye(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Ye(n,r,{get(){return a(this)}})}}var Xe;function Ze(e){return(t,n)=>Ye(t,n,{get(){return(this.renderRoot??(Xe??=document.createDocumentFragment())).querySelectorAll(e)}})}function Qe(e){return(t,n)=>{let{slot:r,selector:i}=e??{},a=`slot`+(r?`[name=${r}]`:`:not([name])`);return Ye(t,n,{get(){let t=(this.renderRoot?.querySelector(a))?.assignedElements(e)??[];return i===void 0?t:t.filter(e=>e.matches(i))}})}}function S(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var $e=Symbol(`attachableController`),et=new MutationObserver(e=>{for(let t of e)t.target[$e]?.hostConnected()}),tt=class{get htmlFor(){return this.host.getAttribute(`for`)}set htmlFor(e){e===null?this.host.removeAttribute(`for`):this.host.setAttribute(`for`,e)}get control(){return this.host.hasAttribute(`for`)?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(e){e?this.attach(e):this.detach()}constructor(e,t){this.host=e,this.onControlChange=t,this.currentControl=null,e.addController(this),e[$e]=this,et?.observe(e,{attributeFilter:[`for`]})}attach(e){e!==this.currentControl&&(this.setCurrentControl(e),this.host.removeAttribute(`for`))}detach(){this.setCurrentControl(null),this.host.setAttribute(`for`,``)}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(e){this.onControlChange(this.currentControl,e),this.currentControl=e}},nt=[`focusin`,`focusout`,`pointerdown`],rt=class extends _{constructor(){super(...arguments),this.visible=!1,this.inward=!1,this.attachableController=new tt(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-hidden`,`true`)}handleEvent(e){if(!e[it]){switch(e.type){default:return;case`focusin`:this.visible=this.control?.matches(`:focus-visible`)??!1;break;case`focusout`:case`pointerdown`:this.visible=!1}e[it]=!0}}onControlChange(e,t){for(let n of nt)e?.removeEventListener(n,this),t?.addEventListener(n,this)}update(e){e.has(`visible`)&&this.dispatchEvent(new Event(`visibility-changed`)),super.update(e)}};S([y({type:Boolean,reflect:!0})],rt.prototype,`visible`,void 0),S([y({type:Boolean,reflect:!0})],rt.prototype,`inward`,void 0);var it=Symbol(`handledByFocusRing`),at=o`:host{animation-delay:0s,calc(var(--md-focus-ring-duration, 600ms)*.25);animation-duration:calc(var(--md-focus-ring-duration, 600ms)*.25),calc(var(--md-focus-ring-duration, 600ms)*.75);animation-timing-function:cubic-bezier(0.2, 0, 0, 1);box-sizing:border-box;color:var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));display:none;pointer-events:none;position:absolute}:host([visible]){display:flex}:host(:not([inward])){animation-name:outward-grow,outward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) + var(--md-focus-ring-outward-offset, 2px));inset:calc(-1*var(--md-focus-ring-outward-offset, 2px));outline:var(--md-focus-ring-width, 3px) solid currentColor}:host([inward]){animation-name:inward-grow,inward-shrink;border-end-end-radius:calc(var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-end-start-radius:calc(var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-end-radius:calc(var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border-start-start-radius:calc(var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(--md-focus-ring-inward-offset, 0px));border:var(--md-focus-ring-width, 3px) solid currentColor;inset:var(--md-focus-ring-inward-offset, 0px)}@keyframes outward-grow{from{outline-width:0}to{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes outward-shrink{from{outline-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-grow{from{border-width:0}to{border-width:var(--md-focus-ring-active-width, 8px)}}@keyframes inward-shrink{from{border-width:var(--md-focus-ring-active-width, 8px)}}@media(prefers-reduced-motion){:host{animation:none}}
`;at.styleSheet;var ot=class extends rt{};ot.styles=[at],ot=S([v(`md-focus-ring`)],ot);var st={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ct=e=>(...t)=>({_$litDirective$:e,values:t}),lt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},C=ct(class extends lt{constructor(e){if(super(e),e.type!==st.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return h}}),ut={STANDARD:`cubic-bezier(0.2, 0, 0, 1)`,STANDARD_ACCELERATE:`cubic-bezier(.3,0,1,1)`,STANDARD_DECELERATE:`cubic-bezier(0,0,0,1)`,EMPHASIZED:`cubic-bezier(.3,0,0,1)`,EMPHASIZED_ACCELERATE:`cubic-bezier(.3,0,.8,.15)`,EMPHASIZED_DECELERATE:`cubic-bezier(.05,.7,.1,1)`},dt=450,ft=225,pt=.2,mt=10,ht=75,gt=.35,_t=`::after`,vt=`forwards`,w;(function(e){e[e.INACTIVE=0]=`INACTIVE`,e[e.TOUCH_DELAY=1]=`TOUCH_DELAY`,e[e.HOLDING=2]=`HOLDING`,e[e.WAITING_FOR_CLICK=3]=`WAITING_FOR_CLICK`})(w||={});var yt=[`click`,`contextmenu`,`pointercancel`,`pointerdown`,`pointerenter`,`pointerleave`,`pointerup`],bt=150,xt=window.matchMedia(`(forced-colors: active)`),St=class extends _{constructor(){super(...arguments),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize=``,this.rippleScale=``,this.initialSize=0,this.state=w.INACTIVE,this.attachableController=new tt(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-hidden`,`true`)}render(){return m`<div class="surface ${C({hovered:this.hovered,pressed:this.pressed})}"></div>`}update(e){e.has(`disabled`)&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(e)}handlePointerenter(e){this.shouldReactToEvent(e)&&(this.hovered=!0)}handlePointerleave(e){this.shouldReactToEvent(e)&&(this.hovered=!1,this.state!==w.INACTIVE&&this.endPressAnimation())}handlePointerup(e){this.shouldReactToEvent(e)&&(this.state===w.HOLDING?this.state=w.WAITING_FOR_CLICK:this.state===w.TOUCH_DELAY&&(this.state=w.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent)))}async handlePointerdown(e){this.shouldReactToEvent(e)&&(this.rippleStartEvent=e,this.isTouch(e)?(this.state=w.TOUCH_DELAY,await new Promise(e=>{setTimeout(e,bt)}),this.state===w.TOUCH_DELAY&&(this.state=w.HOLDING,this.startPressAnimation(e))):(this.state=w.WAITING_FOR_CLICK,this.startPressAnimation(e)))}handleClick(){this.disabled||(this.state===w.WAITING_FOR_CLICK?this.endPressAnimation():this.state===w.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation()))}handlePointercancel(e){this.shouldReactToEvent(e)&&this.endPressAnimation()}handleContextmenu(){this.disabled||this.endPressAnimation()}determineRippleSize(){let{height:e,width:t}=this.getBoundingClientRect(),n=Math.max(e,t),r=Math.max(gt*n,ht),i=this.currentCSSZoom??1,a=Math.floor(n*pt/i),o=Math.sqrt(t**2+e**2)+mt;this.initialSize=a;let s=(o+r)/a;this.rippleScale=`${s/i}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(e){let{scrollX:t,scrollY:n}=window,{left:r,top:i}=this.getBoundingClientRect(),a=t+r,o=n+i,{pageX:s,pageY:c}=e,l=this.currentCSSZoom??1;return{x:(s-a)/l,y:(c-o)/l}}getTranslationCoordinates(e){let{height:t,width:n}=this.getBoundingClientRect(),r=this.currentCSSZoom??1,i={x:(n/r-this.initialSize)/2,y:(t/r-this.initialSize)/2},a;return a=e instanceof PointerEvent?this.getNormalizedPointerEventCoords(e):{x:n/r/2,y:t/r/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:i}}startPressAnimation(e){if(!this.mdRoot)return;this.pressed=!0,this.growAnimation?.cancel(),this.determineRippleSize();let{startPoint:t,endPoint:n}=this.getTranslationCoordinates(e),r=`${t.x}px, ${t.y}px`,i=`${n.x}px, ${n.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${r}) scale(1)`,`translate(${i}) scale(${this.rippleScale})`]},{pseudoElement:_t,duration:dt,easing:ut.STANDARD,fill:vt})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=w.INACTIVE;let e=this.growAnimation,t=1/0;typeof e?.currentTime==`number`?t=e.currentTime:e?.currentTime&&(t=e.currentTime.to(`ms`).value),t>=ft?this.pressed=!1:(await new Promise(e=>{setTimeout(e,ft-t)}),this.growAnimation===e&&(this.pressed=!1))}shouldReactToEvent(e){if(this.disabled||!e.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==e.pointerId)return!1;if(e.type===`pointerenter`||e.type===`pointerleave`)return!this.isTouch(e);let t=e.buttons===1;return this.isTouch(e)||t}isTouch({pointerType:e}){return e===`touch`}async handleEvent(e){if(!xt?.matches)switch(e.type){case`click`:this.handleClick();break;case`contextmenu`:this.handleContextmenu();break;case`pointercancel`:this.handlePointercancel(e);break;case`pointerdown`:await this.handlePointerdown(e);break;case`pointerenter`:this.handlePointerenter(e);break;case`pointerleave`:this.handlePointerleave(e);break;case`pointerup`:this.handlePointerup(e)}}onControlChange(e,t){for(let n of yt)e?.removeEventListener(n,this),t?.addEventListener(n,this)}};S([y({type:Boolean,reflect:!0})],St.prototype,`disabled`,void 0),S([b()],St.prototype,`hovered`,void 0),S([b()],St.prototype,`pressed`,void 0),S([x(`.surface`)],St.prototype,`mdRoot`,void 0);var Ct=o`:host{display:flex;margin:auto;pointer-events:none}:host([disabled]){display:none}@media(forced-colors: active){:host{display:none}}:host,.surface{border-radius:inherit;position:absolute;inset:0;overflow:hidden}.surface{-webkit-tap-highlight-color:rgba(0,0,0,0)}.surface::before,.surface::after{content:"";opacity:0;position:absolute}.surface::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));inset:0;transition:opacity 15ms linear,background-color 15ms linear}.surface::after{background:radial-gradient(closest-side, var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%), transparent 100%);transform-origin:center center;transition:opacity 375ms linear}.hovered::before{background-color:var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-ripple-hover-opacity, 0.08)}.pressed::after{opacity:var(--md-ripple-pressed-opacity, 0.12);transition-duration:105ms}
`;Ct.styleSheet;var wt=class extends St{};wt.styles=[Ct],wt=S([v(`md-ripple`)],wt);var Tt=Symbol.for(``),Et=e=>{if(e?.r===Tt)return e?._$litStatic$},Dt=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but\n            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Tt}),Ot=new Map,kt=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Et(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Ot.get(e))===void 0&&(o.raw=o,Ot.set(e,t=o)),n=s}return e(t,...n)})(m),At=`role.ariaAtomic.ariaAutoComplete.ariaBusy.ariaChecked.ariaColCount.ariaColIndex.ariaColSpan.ariaCurrent.ariaDisabled.ariaExpanded.ariaHasPopup.ariaHidden.ariaInvalid.ariaKeyShortcuts.ariaLabel.ariaLevel.ariaLive.ariaModal.ariaMultiLine.ariaMultiSelectable.ariaOrientation.ariaPlaceholder.ariaPosInSet.ariaPressed.ariaReadOnly.ariaRequired.ariaRoleDescription.ariaRowCount.ariaRowIndex.ariaRowSpan.ariaSelected.ariaSetSize.ariaSort.ariaValueMax.ariaValueMin.ariaValueNow.ariaValueText`.split(`.`),jt=At.map(Nt);function Mt(e){return jt.includes(e)}function Nt(e){return e.replace(`aria`,`aria-`).replace(/Elements?/g,``).toLowerCase()}var Pt=Symbol(`privateIgnoreAttributeChangesFor`);function Ft(e){var t;class n extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(e,t,n){if(!Mt(e)){super.attributeChangedCallback(e,t,n);return}if(this[Pt].has(e))return;this[Pt].add(e),this.removeAttribute(e),this[Pt].delete(e);let r=Rt(e);n===null?delete this.dataset[r]:this.dataset[r]=n,this.requestUpdate(Rt(e),t)}getAttribute(e){return Mt(e)?super.getAttribute(Lt(e)):super.getAttribute(e)}removeAttribute(e){super.removeAttribute(e),Mt(e)&&(super.removeAttribute(Lt(e)),this.requestUpdate())}}return t=Pt,It(n),n}function It(e){for(let t of At){let n=Nt(t),r=Lt(n),i=Rt(n);e.createProperty(t,{attribute:n,noAccessor:!0}),e.createProperty(Symbol(r),{attribute:r,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[i]??null},set(e){let n=this.dataset[i]??null;e!==n&&(e===null?delete this.dataset[i]:this.dataset[i]=e,this.requestUpdate(t,n))}})}}function Lt(e){return`data-${e}`}function Rt(e){return e.replace(/-\w/,e=>e[1].toUpperCase())}function zt(e,t=!0){return t&&getComputedStyle(e).getPropertyValue(`direction`).trim()===`rtl`}var Bt=Symbol(`dispatchHooks`);function Vt(e,t){let n=e[Bt];if(!n)throw Error(`'${e.type}' event needs setupDispatchHooks().`);n.addEventListener(`after`,t,{once:!0})}var Ht=new WeakMap;function Ut(e,...t){let n=Ht.get(e);n||(n=new Set,Ht.set(e,n));for(let r of t)n.has(r)||(e.addEventListener(r,e=>{let t=new EventTarget;e[Bt]=t;let n=new AbortController,i=()=>{n.abort(),t.dispatchEvent(new Event(`after`))},a=e=>function(){e.call(this),i()};e.stopPropagation=a(e.stopPropagation),e.stopImmediatePropagation=a(e.stopImmediatePropagation);let o=e.composedPath(),s;s=e.composed&&e.bubbles?o[o.length-1]:e.bubbles?o[0].getRootNode():o[0],s.addEventListener(r,()=>{i()},{once:!0,signal:n.signal})},{capture:!0}),n.add(r))}var T=Symbol(`internals`),Wt=Symbol(`privateInternals`);function Gt(e){class t extends e{get[T](){return this[Wt]||(this[Wt]=this.attachInternals()),this[Wt]}}return t}var Kt=Symbol(`getFormValue`),qt=Symbol(`getFormState`);function Jt(e){class t extends e{get form(){return this[T].form}get labels(){return this[T].labels}get name(){return this.getAttribute(`name`)??``}set name(e){this.setAttribute(`name`,e)}get disabled(){return this.hasAttribute(`disabled`)}set disabled(e){this.toggleAttribute(`disabled`,!!e)}attributeChangedCallback(e,t,n){if(e===`name`||e===`disabled`){let n=e===`disabled`?t!==null:t;this.requestUpdate(e,n)}else super.attributeChangedCallback(e,t,n)}requestUpdate(e,t,n){super.requestUpdate(e,t,n),this[T].setFormValue(this[Kt](),this[qt]())}[Kt](){return this.getAttribute(`value`)}[qt](){return this[Kt]()}formDisabledCallback(e){this.disabled=e}}return t.formAssociated=!0,S([y({noAccessor:!0})],t.prototype,`name`,null),S([y({type:Boolean,noAccessor:!0})],t.prototype,`disabled`,null),t}function Yt(e){class t extends e{get name(){return this.getAttribute(`name`)??``}set name(e){this.setAttribute(`name`,e)}constructor(...e){super(...e),this.type=`submit`,this.value=``,Ut(this,`click`),this.addEventListener(`click`,async e=>{let t=this.type===`reset`,n=this.type===`submit`,r=this[T],{form:i}=r;i&&(n||t)&&Vt(e,()=>{e.defaultPrevented||(t?i.reset():(i.addEventListener(`submit`,e=>{Object.defineProperty(e,"submitter",{configurable:!0,enumerable:!0,get:()=>this})},{capture:!0,once:!0}),r.setFormValue(this.value),i.requestSubmit()))})})}}return S([y()],t.prototype,`type`,void 0),S([y({reflect:!0})],t.prototype,`value`,void 0),t}var Xt=Ft(Yt(Jt(Gt(_)))),E=class extends Xt{constructor(){super(),this.softDisabled=!1,this.flipIconInRtl=!1,this.href=``,this.download=``,this.target=``,this.ariaLabelSelected=``,this.toggle=!1,this.selected=!1,this.flipIcon=zt(this,this.flipIconInRtl),Ut(this,`click`),this.addEventListener(`click`,e=>{if(this.softDisabled||this.disabled&&this.href){e.stopImmediatePropagation(),e.preventDefault();return}let t=this.selected;Vt(e,()=>{!this.toggle||this.disabled||e.defaultPrevented||(this.selected=!t,this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0})))})})}willUpdate(){this.href&&(this.disabled=!1,this.softDisabled=!1)}render(){let e=this.href?Dt`div`:Dt`button`,{ariaLabel:t,ariaHasPopup:n,ariaExpanded:r}=this,i=t&&this.ariaLabelSelected,a=this.toggle?this.selected:g,o=g;return this.href||(o=i&&this.selected?this.ariaLabelSelected:t),kt`<${e}
        class="icon-button ${C(this.getRenderClasses())}"
        id="button"
        aria-label="${o||g}"
        aria-haspopup="${!this.href&&n||g}"
        aria-expanded="${!this.href&&r||g}"
        aria-pressed="${a}"
        aria-disabled=${!this.href&&this.softDisabled||g}
        ?disabled="${!this.href&&this.disabled}">
        ${this.renderFocusRing()}
        ${this.renderRipple()}
        ${this.selected?g:this.renderIcon()}
        ${this.selected?this.renderSelectedIcon():g}
        ${this.href?this.renderLink():this.renderTouchTarget()}
  </${e}>`}renderLink(){let{ariaLabel:e}=this;return m`
      <a
        class="link"
        id="link"
        href="${this.href}"
        download="${this.download||g}"
        target="${this.target||g}"
        aria-label="${e||g}">
        ${this.renderTouchTarget()}
      </a>
    `}getRenderClasses(){return{"flip-icon":this.flipIcon,selected:this.toggle&&this.selected}}renderIcon(){return m`<span class="icon"><slot></slot></span>`}renderSelectedIcon(){return m`<span class="icon icon--selected"
      ><slot name="selected"><slot></slot></slot
    ></span>`}renderTouchTarget(){return m`<span class="touch"></span>`}renderFocusRing(){return m`<md-focus-ring
      part="focus-ring"
      for=${this.href?`link`:`button`}></md-focus-ring>`}renderRipple(){let e=!this.href&&(this.disabled||this.softDisabled);return m`<md-ripple
      for=${this.href?`link`:g}
      ?disabled="${e}"></md-ripple>`}connectedCallback(){this.flipIcon=zt(this,this.flipIconInRtl),super.connectedCallback()}};E.shadowRootOptions={mode:`open`,delegatesFocus:!0},S([y({type:Boolean,attribute:`soft-disabled`,reflect:!0})],E.prototype,`softDisabled`,void 0),S([y({type:Boolean,attribute:`flip-icon-in-rtl`})],E.prototype,`flipIconInRtl`,void 0),S([y()],E.prototype,`href`,void 0),S([y()],E.prototype,`download`,void 0),S([y()],E.prototype,`target`,void 0),S([y({attribute:`aria-label-selected`})],E.prototype,`ariaLabelSelected`,void 0),S([y({type:Boolean})],E.prototype,`toggle`,void 0),S([y({type:Boolean,reflect:!0})],E.prototype,`selected`,void 0),S([b()],E.prototype,`flipIcon`,void 0);var Zt=o`:host{display:inline-flex;outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);height:var(--_container-height);width:var(--_container-width);justify-content:center}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) max(0px,(48px - var(--_container-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){pointer-events:none}.icon-button{place-items:center;background:none;border:none;box-sizing:border-box;cursor:pointer;display:flex;place-content:center;outline:none;padding:0;position:relative;text-decoration:none;user-select:none;z-index:0;flex:1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.icon ::slotted(*){font-size:var(--_icon-size);height:var(--_icon-size);width:var(--_icon-size);font-weight:inherit}md-ripple{z-index:-1;border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}.flip-icon .icon{transform:scaleX(-1)}.icon{display:inline-flex}.link{display:grid;height:100%;outline:none;place-items:center;position:absolute;width:100%}.touch{position:absolute;height:max(48px,100%);width:max(48px,100%)}:host([touch-target=none]) .touch{display:none}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1}}
`;Zt.styleSheet;var Qt=o`:host{--_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);--_icon-size: var(--md-icon-button-icon-size, 24px);--_selected-focus-icon-color: var(--md-icon-button-selected-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-icon-color: var(--md-icon-button-selected-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-color: var(--md-icon-button-selected-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-hover-state-layer-opacity: var(--md-icon-button-selected-hover-state-layer-opacity, 0.08);--_selected-icon-color: var(--md-icon-button-selected-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-icon-color: var(--md-icon-button-selected-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-color: var(--md-icon-button-selected-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_selected-pressed-state-layer-opacity: var(--md-icon-button-selected-pressed-state-layer-opacity, 0.12);--_state-layer-height: var(--md-icon-button-state-layer-height, 40px);--_state-layer-shape: var(--md-icon-button-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));--_state-layer-width: var(--md-icon-button-state-layer-width, 40px);--_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-color: var(--md-icon-button-hover-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);--_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-color: var(--md-icon-button-pressed-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);--_container-shape-start-start: 0;--_container-shape-start-end: 0;--_container-shape-end-end: 0;--_container-shape-end-start: 0;--_container-height: 0;--_container-width: 0;height:var(--_state-layer-height);width:var(--_state-layer-width)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_state-layer-height))/2) max(0px,(48px - var(--_state-layer-width))/2)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_state-layer-shape);--md-focus-ring-shape-start-end: var(--_state-layer-shape);--md-focus-ring-shape-end-end: var(--_state-layer-shape);--md-focus-ring-shape-end-start: var(--_state-layer-shape)}.standard{background-color:rgba(0,0,0,0);color:var(--_icon-color);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}.standard:hover{color:var(--_hover-icon-color)}.standard:focus{color:var(--_focus-icon-color)}.standard:active{color:var(--_pressed-icon-color)}.standard:is(:disabled,[aria-disabled=true]){color:var(--_disabled-icon-color)}md-ripple{border-radius:var(--_state-layer-shape)}.standard:is(:disabled,[aria-disabled=true]){opacity:var(--_disabled-icon-opacity)}.selected:not(:disabled,[aria-disabled=true]){color:var(--_selected-icon-color)}.selected:not(:disabled,[aria-disabled=true]):hover{color:var(--_selected-hover-icon-color)}.selected:not(:disabled,[aria-disabled=true]):focus{color:var(--_selected-focus-icon-color)}.selected:not(:disabled,[aria-disabled=true]):active{color:var(--_selected-pressed-icon-color)}.selected{--md-ripple-hover-color: var(--_selected-hover-state-layer-color);--md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity)}
`;Qt.styleSheet;var $t=class extends E{getRenderClasses(){return{...super.getRenderClasses(),standard:!0}}};$t.styles=[Zt,Qt],$t=S([v(`md-icon-button`)],$t);var D={name:`Zeno Gallery Studio`,studio:`ZenoGallery Photography`,tagline:`Event & Fine Art Photography`,badgeLabel:``,bio:`Capturing unforgettable events and timeless memories.`,phone:``,email:``,city:``,avatarKey:``,avatarUrl:``,instagram:``,website:``},en={defaultViewMode:`grid`,sortBy:`newest`,confirmDelete:!0,libraryName:`Zeno Gallery`,logoKey:``,logoUrl:``,publicGalleryUrl:`https://sync.zenogallery.in`},tn=`site2_zeno_vault_db`,nn=3,rn=`items`,an=`albums`,on=`multiAlbums`,sn=`linkGalleries`,cn=`settings`,O=`photos`;function ln(e){return`item:${e}`}function un(e){return`album:${e}`}function dn(e,t){return`event:${e}:${t}`}var fn=null;function pn(){return fn||(fn=new Promise((e,t)=>{let n=indexedDB.open(tn,nn);n.onupgradeneeded=()=>{let e=n.result;if(!e.objectStoreNames.contains(rn)){let t=e.createObjectStore(rn,{keyPath:`id`});t.createIndex(`kind`,`kind`,{unique:!1}),t.createIndex(`createdAt`,`createdAt`,{unique:!1})}e.objectStoreNames.contains(an)||e.createObjectStore(an,{keyPath:`id`}),e.objectStoreNames.contains(on)||e.createObjectStore(on,{keyPath:`id`}),e.objectStoreNames.contains(sn)||e.createObjectStore(sn,{keyPath:`id`}),e.objectStoreNames.contains(cn)||e.createObjectStore(cn,{keyPath:`key`}),e.objectStoreNames.contains(O)||e.createObjectStore(O,{keyPath:`id`}).createIndex(`ownerKey`,`ownerKey`,{unique:!1})},n.onsuccess=()=>{let t=n.result;t.onversionchange=()=>{t.close(),fn=null},t.onclose=()=>{fn=null},e(t)},n.onerror=()=>{fn=null,t(n.error??Error(`Failed to open IndexedDB`))}}),fn)}function k(e,t,n){return pn().then(r=>new Promise((i,a)=>{let o=r.transaction(e,t),s=n(o.objectStore(e)),c;s.onsuccess=()=>{c=s.result},o.oncomplete=()=>i(c),o.onerror=()=>a(o.error??Error(`IndexedDB transaction failed on ${e}`)),o.onabort=()=>a(o.error??Error(`IndexedDB transaction aborted on ${e}`))}))}function mn(e,t,n){let r=n.get(e);if(!t||t.length===0)return r?[...r]:[];if(!r||r.length===0)return[...t];let i=new Set(r.map(e=>e.id)),a=[...r];for(let e of t)i.has(e.id)||a.push(e);return a.sort((e,t)=>e.createdAt-t.createdAt)}function hn(e){if(!e.photos||e.photos.length===0)return e;let{photos:t,...n}=e;return n}function gn(e){if(!e.photos||e.photos.length===0)return e;let{photos:t,...n}=e;return n}function _n(e){return e.events?.some(e=>e.photos&&e.photos.length>0)?{...e,events:e.events.map(({photos:e,...t})=>t)}:e}async function vn(){let e=await pn();return new Promise((t,n)=>{let r=e.transaction([rn,an,on,O,cn],`readonly`),i=r.objectStore(rn).getAll(),a=r.objectStore(an).getAll(),o=r.objectStore(on).getAll(),s=r.objectStore(O).getAll(),c=r.objectStore(cn).get(`app`);r.oncomplete=()=>{let e=new Map,n=s.result??[];for(let t of n){let{ownerKey:n,...r}=t,i=e.get(n);i?i.push(r):e.set(n,[r])}for(let t of e.values())t.sort((e,t)=>e.createdAt-t.createdAt);let r=(i.result??[]).map(t=>({...t,photos:mn(ln(t.id),t.photos,e)})).sort((e,t)=>t.createdAt-e.createdAt),l=(a.result??[]).map(t=>({...t,photos:mn(un(t.id),t.photos,e)})).sort((e,t)=>t.updatedAt-e.updatedAt),u=(o.result??[]).map(t=>({...t,events:(t.events??[]).map(n=>({...n,photos:mn(dn(t.id,n.id),n.photos,e)}))})).sort((e,t)=>t.updatedAt-e.updatedAt),d=c.result;t({items:r,albums:l,multiAlbums:u,settings:d?{...en,...d.value}:{...en}})},r.onerror=()=>n(r.error??Error(`Failed to load vault data`)),r.onabort=()=>n(r.error??Error(`Load transaction aborted`))})}async function yn(e){await k(rn,`readwrite`,t=>t.put(hn(e)))}async function bn(e){await Promise.all([k(rn,`readwrite`,t=>t.delete(e)),On(ln(e))])}async function xn(e){await k(an,`readwrite`,t=>t.put(gn(e)))}async function Sn(e){await Promise.all([k(an,`readwrite`,t=>t.delete(e)),On(un(e))])}async function Cn(e){await k(on,`readwrite`,t=>t.put(_n(e)))}async function wn(e,t=[]){await Promise.all([k(on,`readwrite`,t=>t.delete(e)),...t.map(t=>On(dn(e,t)))])}async function Tn(e,t,n){if(t.length===0)return;let r=await pn(),i=0;for(let a=0;a<t.length;a+=20){let o=t.slice(a,a+20);await new Promise((t,n)=>{let i=r.transaction(O,`readwrite`),a=i.objectStore(O);for(let t of o){let n={...t,ownerKey:e};a.put(n)}i.oncomplete=()=>t(),i.onerror=()=>n(i.error??Error(`Failed to save photo batch`)),i.onabort=()=>n(i.error??Error(`Photo batch aborted`))}),i+=o.length,n?.(i),a+20<t.length&&await new Promise(e=>setTimeout(e,0))}}async function En(e){if(e.length===0)return;let t=await pn();await new Promise((n,r)=>{let i=t.transaction(O,`readwrite`),a=i.objectStore(O);for(let{id:t,thumbBlob:n}of e){let e=a.get(t);e.onsuccess=()=>{let t=e.result;t&&a.put({...t,thumbBlob:n})}}i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`Failed to update thumbnails`)),i.onabort=()=>r(i.error??Error(`Thumbnail update aborted`))})}async function Dn(e){await k(O,`readwrite`,t=>t.delete(e))}async function On(e){let t=await pn();await new Promise((n,r)=>{let i=t.transaction(O,`readwrite`),a=i.objectStore(O).index(`ownerKey`).openKeyCursor(IDBKeyRange.only(e));a.onsuccess=()=>{let e=a.result;e&&(i.objectStore(O).delete(e.primaryKey),e.continue())},i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`Failed to delete owner photos`)),i.onabort=()=>r(i.error??Error(`Delete owner photos aborted`))})}async function kn(){return(await k(sn,`readonly`,e=>e.getAll())??[]).sort((e,t)=>t.updatedAt-e.updatedAt)}async function An(e){await k(sn,`readwrite`,t=>t.put(e))}async function jn(e){await k(sn,`readwrite`,t=>t.delete(e))}async function Mn(){let e=await k(cn,`readonly`,e=>e.get(`about`));return e?{...D,...e.value}:{...D}}async function Nn(e){await k(cn,`readwrite`,t=>t.put({key:`about`,value:e}))}async function Pn(e){await k(cn,`readwrite`,t=>t.put({key:`app`,value:e}))}async function Fn(){let e=await pn();await new Promise((t,n)=>{let r=e.transaction([rn,an,on,sn,O],`readwrite`);r.objectStore(rn).clear(),r.objectStore(an).clear(),r.objectStore(on).clear(),r.objectStore(sn).clear(),r.objectStore(O).clear(),r.oncomplete=()=>t(),r.onerror=()=>n(r.error??Error(`Failed to clear data`))})}function In(e,t,n){let r=e.reduce((e,t)=>e+(t.blob?.size??t.fileSize??0)+(t.photos??[]).reduce((e,t)=>e+t.size,0),0),i=t.reduce((e,t)=>e+(t.posterBlob?.size??0)+(t.photos??[]).reduce((e,t)=>e+t.size,0),0),a=n.reduce((e,t)=>e+(t.posterBlob?.size??0)+(t.events??[]).reduce((e,t)=>e+(t.posterBlob?.size??0)+(t.photos??[]).reduce((e,t)=>e+t.size,0),0),0),o=r+i+a,s=e.filter(e=>e.favorite).length+t.filter(e=>e.favorite).length+n.filter(e=>e.favorite).length+n.reduce((e,t)=>e+(t.events??[]).filter(e=>e.favorite).length,0);return{itemCount:e.length,albumCount:t.length,multiAlbumCount:n.length,favoriteCount:s,totalBytes:o}}function Ln(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result??``)),r.onerror=()=>n(r.error??Error(`Failed to encode file`)),r.readAsDataURL(e)})}function Rn(e,t){let[n,r]=e.split(`,`),i=n?.match(/data:([^;]+)/)?.[1]||t||`application/octet-stream`,a=atob(r??``),o=a.length,s=new Uint8Array(o);for(let e=0;e<o;e++)s[e]=a.charCodeAt(e);return new Blob([s],{type:i})}async function zn(e){if(e&&e.length!==0)return Promise.all(e.map(async({blob:e,thumbBlob:t,...n})=>({...n,blobDataUrl:e?await Ln(e):n.url||``})))}function Bn(e){if(e&&e.length!==0)return e.map(({blobDataUrl:e,...t})=>({...t,blob:Rn(e,t.mimeType||`image/jpeg`)}))}async function Vn(e,t,n,r){let i=await Promise.all(e.map(async({blob:e,photos:t,...n})=>({...n,blobDataUrl:e?await Ln(e):void 0,photos:await zn(t)}))),a=await Promise.all(t.map(async({posterBlob:e,photos:t,...n})=>({...n,posterDataUrl:e?await Ln(e):void 0,photos:await zn(t)}))),o=await Promise.all(n.map(async({posterBlob:e,events:t,...n})=>{let r=e?await Ln(e):void 0,i=t?await Promise.all(t.map(async({posterBlob:e,photos:t,...n})=>({...n,posterDataUrl:e?await Ln(e):void 0,photos:await zn(t)}))):void 0;return{...n,posterDataUrl:r,events:i}}));return JSON.stringify({version:1,exportedAt:Date.now(),items:i,albums:a,multiAlbums:o,settings:r},null,2)}async function Hn(e){let t=JSON.parse(e);if(!t||t.version!==1||!Array.isArray(t.items))throw Error(`Invalid backup file format.`);let n=Array.isArray(t.albums)?t.albums:[],r=Array.isArray(t.multiAlbums)?t.multiAlbums:[];for(let e of t.items){let{blobDataUrl:t,photos:n,...r}=e,i=Bn(n)??[],a={...r,blob:t?Rn(t,r.mimeType):void 0};await yn(a),i.length>0&&await Tn(ln(a.id),i)}for(let e of n){let{posterDataUrl:t,photos:n,...r}=e,i=Bn(n)??[],a={...r,posterBlob:t?Rn(t,r.posterMimeType||`image/jpeg`):void 0};await xn(a),i.length>0&&await Tn(un(a.id),i)}for(let e of r){let{posterDataUrl:t,events:n,...r}=e,i=n?n.map(({posterDataUrl:e,photos:t,...n})=>({...n,posterBlob:e?Rn(e,n.posterMimeType||`image/jpeg`):void 0})):void 0,a={...r,posterBlob:t?Rn(t,r.posterMimeType||`image/jpeg`):void 0,events:i};if(await Cn(a),n)for(let e of n){let t=Bn(e.photos)??[];t.length>0&&await Tn(dn(a.id,e.id),t)}}return t.settings&&await Pn({...en,...t.settings}),{items:t.items.length,albums:n.length,multiAlbums:r.length}}function A(e){return typeof crypto<`u`&&typeof crypto.randomUUID==`function`?`${e}_${crypto.randomUUID()}`:`${e}_${Date.now()}_${Math.random().toString(36).slice(2,9)}`}function Un(e){if(!e||e<=0)return`0 B`;let t=[`B`,`KB`,`MB`,`GB`],n=e,r=0;for(;n>=1024&&r<t.length-1;)n/=1024,r++;return`${n<10&&r>0?n.toFixed(1):Math.round(n)} ${t[r]}`}var j={gallery:{label:`Gallery`,plural:`Gallery`,icon:`photo_library`},photo:{label:`Photo`,plural:`Photos`,icon:`photo_camera`},audio:{label:`Voice note`,plural:`Audio`,icon:`mic`},file:{label:`Attachment`,plural:`Files`,icon:`attach_file`},event:{label:`Event`,plural:`Events`,icon:`calendar_month`},note:{label:`Note`,plural:`Notes`,icon:`edit_note`}},M=new class{constructor(){this.map=new Map}getUrl(e,t){if(!t)return;let n=this.map.get(e);if(n&&n.blob===t)return n.url;n&&URL.revokeObjectURL(n.url);let r=URL.createObjectURL(t);return this.map.set(e,{blob:t,url:r}),r}revokeAll(){for(let e of this.map.values())URL.revokeObjectURL(e.url);this.map.clear()}};function Wn(e,t,n){let r=t.trim().toLowerCase();if(!r)return!0;let i=e.albumIds.map(e=>n.find(t=>t.id===e)?.name??``).join(` `);return[e.title,e.description,e.fileName??``,e.kind,j[e.kind].label,e.location??``,e.eventDate??``,e.tags.join(` `),i].join(` `).toLowerCase().includes(r)}function Gn(e,t){let n=t.trim().toLowerCase();return!n||`${e.name} ${e.description} ${e.location??``} ${e.eventDate??``}`.toLowerCase().includes(n)}function Kn(e,t,n){let r=t.trim().toLowerCase();if(!r)return!0;let i=e.albumIds.map(e=>n.find(t=>t.id===e)?.name??``).join(` `),a=(e.events??[]).map(e=>`${e.name} ${e.description} ${e.location??``} ${e.eventDate??``}`).join(` `);return`${e.name} ${e.description} ${e.location??``} ${e.eventDate??``} ${i} ${a}`.toLowerCase().includes(r)}function qn(e,t){let n=[...e];switch(t){case`oldest`:return n.sort((e,t)=>e.createdAt-t.createdAt);case`title`:return n.sort((e,t)=>e.title.localeCompare(t.title));default:return n.sort((e,t)=>t.createdAt-e.createdAt)}}function Jn(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function N(e){let t=new URL(window.location.origin+window.location.pathname);if(e)for(let[n,r]of Object.entries(e))r&&t.searchParams.set(n,r);return t.toString()}function Yn(e){try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}async function Xn(e,t,n){if(typeof navigator<`u`&&typeof navigator.share==`function`)try{return await navigator.share({title:e,text:t,url:n}),`shared`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)throw e}let r=t?`${e}\n${t}\n${n}`:n;if(typeof navigator<`u`&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(n),`copied`}catch{}if(Yn(n)||Yn(r))return`copied`;throw Error(`Clipboard unavailable`)}async function Zn(e,t,n){let r=[];for(let e of n)e.blob&&e.fileName&&r.push(new File([e.blob],e.fileName,{type:e.mimeType||e.blob.type}));if(typeof navigator<`u`&&typeof navigator.share==`function`)try{return r.length>0&&navigator.canShare&&navigator.canShare({files:r})?(await navigator.share({title:e,text:t,files:r}),`shared`):(await navigator.share({title:e,text:t}),`shared`)}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)throw e}return typeof navigator<`u`&&navigator.clipboard?.writeText?(await navigator.clipboard.writeText(`${e}\n\n${t}`),`copied`):(Jn(new Blob([`${e}\n\n${t}`],{type:`text/plain;charset=utf-8`}),`${e.toLowerCase().replace(/[^a-z0-9]+/g,`-`)||`share`}.txt`),`downloaded`)}function Qn(e,t,n){return new Promise(r=>{e.toBlob(t=>{t?r(t):e.toBlob(e=>r(e??void 0),`image/jpeg`,n)},t,n)})}async function $n(e,t=1600,n=.84){let r=e.type||`image/jpeg`;if(e.type===`image/svg+xml`)return{blob:e,mimeType:`image/svg+xml`};let i=await er(e,t,n);return i?{blob:i,mimeType:i.type||`image/webp`}:{blob:e,mimeType:r}}async function er(e,t=360,n=.72){if(typeof createImageBitmap!=`function`)return;let r;try{r=await createImageBitmap(e,{resizeWidth:t,resizeQuality:`medium`,imageOrientation:`from-image`})}catch{try{r=await createImageBitmap(e)}catch{return}}try{let e=r.width||t,i=r.height||t,a=Math.min(1,t/Math.max(e,i)),o=Math.max(1,Math.round(e*a)),s=Math.max(1,Math.round(i*a));if(typeof OffscreenCanvas<`u`){let e=new OffscreenCanvas(o,s),t=e.getContext(`2d`);if(t){t.drawImage(r,0,0,o,s);try{return await e.convertToBlob({type:`image/webp`,quality:n})}catch{return await e.convertToBlob({type:`image/jpeg`,quality:Math.min(.9,n+.02)})}}}let c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);return l?(l.drawImage(r,0,0,o,s),await Qn(c,`image/webp`,n)):void 0}catch{return}finally{r.close()}}async function tr(e,t,n=4){if(e.length===0)return;let r=0,i=[],a=async()=>{if(i.length===0)return;let e=i;i=[],await t(e)},o=async()=>{for(;r<e.length;){let t=r++,n=e[t];if(!n||n.thumbBlob||!n.blob)continue;let o=await er(n.blob);o&&(i.push({id:n.id,thumbBlob:o}),i.length>=8&&await a()),t%4==3&&await new Promise(e=>setTimeout(e,0))}},s=Math.min(n,e.length);await Promise.all(Array.from({length:s},()=>o())),await a()}function P(){if(typeof window>`u`)return!1;let e=navigator.userAgent||``;if(/Android.*Mobile|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(e))return!0;let t=window.matchMedia(`(pointer: coarse)`).matches&&window.matchMedia(`(hover: none)`).matches,n=Math.min(window.screen?.width||window.innerWidth,window.screen?.height||window.innerHeight);return t&&n<768}var nr=`site2_zeno_sync_channel`,rr=`https://sync.zenogallery.in`,ir=``;function ar(e){ir=(e??``).trim()}function or(e){try{let t=new URL(e).hostname.toLowerCase();return t===`zenogallery.in`||t===`www.zenogallery.in`}catch{return!0}}function sr(e){let t=[e?.trim()||``,ir,``];for(let e of t){if(!e)continue;let t=e.replace(/\/+$/,``);if(!or(t))return t}return rr}function cr(e,t){let n=new URL(`${sr(t)}/`);if(e)for(let[t,r]of Object.entries(e))r&&n.searchParams.set(t,r);return n.toString()}function lr(e,t,n){let r=t?gr(t,e)?.id??e:e;return`${sr(n)}/#album-${encodeURIComponent(r)}`}function ur(e,t){return`${sr(t)}/#share-${encodeURIComponent(e)}`}function dr(e){return`/api/images?key=${e.replace(/^\/+/,``)}`}function fr(){let e=(typeof window<`u`?window.location.origin:``).replace(/\/+$/,``);if(e&&or(e))throw Error(`Blocked legacy zenogallery.in API access from site2 workspace`);return e}var pr=null,mr=!1;async function F(){return pr||(pr=(async()=>{try{let e=await fetch(`${fr()}/api/health`,{method:`GET`,cache:`no-store`});if(!e.ok||!(e.headers.get(`content-type`)||``).includes(`application/json`))return!1;let t=await e.json();return mr=!!(t.ok&&t.worker===`zeno-gallery-site2`),mr}catch{return mr=!1,!1}})(),pr)}function I(e){if(typeof BroadcastChannel<`u`)try{let t=new BroadcastChannel(nr);t.postMessage({source:`site2`,reason:e,at:Date.now()}),t.close()}catch{}}function hr(e){if(typeof BroadcastChannel>`u`)return()=>{};try{let t=new BroadcastChannel(nr);return t.onmessage=t=>{let n=t.data;n?.source===`site2`&&e(n.reason||`sync`)},()=>t.close()}catch{return()=>{}}}async function L(e,t){let n=await fetch(`${fr()}${e}`,{...t,cache:`no-store`,headers:{"Content-Type":`application/json`,...t?.headers??{}}});if(!n.ok)throw Error(`API error ${n.status} on ${e}`);return await n.json()}function gr(e,t){if(!t)return;let n=t.trim();return e.find(e=>e.id===n)||e.find(e=>(e.aliasIds??[]).some(e=>e.trim().toLowerCase()===n.toLowerCase()))}async function _r(){if(!await F()){let[e,t,n]=await Promise.all([vn(),kn(),Mn()]);return ar(e.settings.publicGalleryUrl),{usingWorker:!1,items:e.items.map(e=>({...e,showOnMainSite:e.showOnMainSite!==!1,realPhotoCount:e.photos?.length??e.realPhotoCount??0,photosLoaded:!0})),albums:e.albums,multiAlbums:e.multiAlbums,linkGalleries:t,about:n,settings:e.settings}}let[e,t,n,r,i,a]=await Promise.all([L(`/api/db/events`),L(`/api/db/albums`),L(`/api/db/link-galleries`),L(`/api/db/about`),L(`/api/db/settings`),L(`/api/db/site-content?key=multi_albums`)]),o={...en,...i};return ar(o.publicGalleryUrl),{usingWorker:!0,items:e.map(e=>({...e,tags:Array.isArray(e.tags)?e.tags:[],albumIds:e.albumId?[e.albumId]:[],showOnMainSite:e.showOnMainSite!==!1,photos:[],photosLoaded:!1})),albums:t.map(e=>({...e,photos:[],photosLoaded:!1,realPhotoCount:e.realPhotoCount??0})),multiAlbums:(Array.isArray(a)?a:[]).map(e=>({...e,events:(e.events??[]).map(e=>({...e,photos:[],photosLoaded:!1,realPhotoCount:e.realPhotoCount??0}))})),linkGalleries:n,about:{...D,...r},settings:o}}async function vr(){if(!await F())return 0;try{let e=await L(`/api/db/sync-version`);return Number(e.version??0)}catch{return 0}}async function yr(e){return!e||!await F()?[]:L(`/api/db/photos?eventId=${encodeURIComponent(e)}`)}async function br(){if(await F())return L(`/api/db/photos/counts`);let e=(await vn()).items.map(e=>({id:e.id,title:e.title,albumId:e.albumId??e.albumIds[0]??``,showOnMainSite:e.showOnMainSite!==!1,realPhotoCount:e.photos?.length??e.realPhotoCount??0}));return{totalCount:e.reduce((e,t)=>e+t.realPhotoCount,0),events:e}}async function xr(e,t,n=1600){let{blob:r,mimeType:i}=await $n(e,n,.84);if(!await F())return{optimizedBlob:r,mimeType:i};let a=new FormData;a.append(`folder`,`covers`),a.append(`fileName`,t),a.append(`file`,r,t);let o=await fetch(`${fr()}/api/upload`,{method:`POST`,body:a,cache:`no-store`});if(!o.ok)throw Error(`Cover upload failed (${o.status})`);let s=await o.json();return{optimizedBlob:r,mimeType:i,key:s.key,url:s.key?dr(s.key):s.url}}async function Sr(e,t,n){let r=new FormData;r.append(`folder`,t),r.append(`fileName`,n),r.append(`file`,e,n);let i=await fetch(`${fr()}/api/upload`,{method:`POST`,body:r,cache:`no-store`});if(!i.ok)throw Error(`Upload failed (${i.status})`);let a=await i.json();return{key:a.key,url:a.key?dr(a.key):a.url}}async function Cr(e,t,n,r){if(!await F()||n.length===0)return n;let i=0,a=0,o=Array(n.length),s=async()=>{for(;i<n.length;){let s=i++,c=n[s];if(!c?.blob)continue;let l=c.thumbBlob??await er(c.blob,360,.72),[u,d]=await Promise.all([Sr(c.blob,`gallery`,c.fileName||`photo_${s}.jpg`),l?Sr(l,`gallery`,`thumb_${c.fileName||s}.webp`):Promise.resolve(void 0)]);o[s]={...c,thumbBlob:l,eventId:e,albumId:t,r2Key:u.key,url:u.url,thumbKey:d?.key??``,thumbUrl:d?.url??``},a+=1,r?.(a,n.length)}};await Promise.all(Array.from({length:Math.min(6,n.length)},()=>s()));let c=o.filter(Boolean).map(({blob:e,thumbBlob:t,...n})=>n);return c.length>0&&await L(`/api/db/photos/batch`,{method:`POST`,body:JSON.stringify({photos:c})}),I(`photos`),o.filter(Boolean)}async function wr(e){await F()?(await L(`/api/db/events`,{method:`POST`,body:JSON.stringify({id:e.id,title:e.title,description:e.description,kind:e.kind,albumId:e.albumId??e.albumIds[0]??``,multiAlbumId:e.multiAlbumId??``,showOnMainSite:e.showOnMainSite!==!1,coverKey:e.coverKey??``,coverUrl:e.coverUrl??``,eventDate:e.eventDate??``,location:e.location??``,tags:e.tags??[],favorite:e.favorite,createdAt:e.createdAt,updatedAt:e.updatedAt})}),I(`events`)):(await yn(e),I(`events`))}async function Tr(e){await F()?(await L(`/api/db/events/${encodeURIComponent(e)}`,{method:`DELETE`}),I(`events`)):(await bn(e),I(`events`))}async function Er(e){await F()?(await L(`/api/db/photos/${encodeURIComponent(e)}`,{method:`DELETE`}),I(`photos`)):(await Dn(e),I(`photos`))}async function Dr(e){await F()?(await L(`/api/db/albums`,{method:`POST`,body:JSON.stringify({id:e.id,name:e.name,description:e.description,aliasIds:e.aliasIds??[],coverKey:e.coverKey??``,coverUrl:e.coverUrl??``,heroKey:e.heroKey??``,heroUrl:e.heroUrl??``,eventDate:e.eventDate??``,location:e.location??``,favorite:e.favorite,isDefault:!!e.isDefault,createdAt:e.createdAt,updatedAt:e.updatedAt})}),I(`albums`)):(await xn(e),I(`albums`))}async function Or(e){await F()?(await L(`/api/db/albums/${encodeURIComponent(e)}`,{method:`DELETE`}),I(`albums`)):(await Sn(e),I(`albums`))}async function kr(e){await F()?(await L(`/api/db/link-galleries`,{method:`POST`,body:JSON.stringify(e)}),I(`link-galleries`)):(await An(e),I(`link-galleries`))}async function Ar(e){await F()?(await L(`/api/db/link-galleries/${encodeURIComponent(e)}`,{method:`DELETE`}),I(`link-galleries`)):(await jn(e),I(`link-galleries`))}async function jr(e,t){if(!await F()){await Cn(e),I(`multi`);return}let n=t.map(({posterBlob:e,events:t,...n})=>({...n,events:(t??[]).map(({posterBlob:e,photos:t,...n})=>n)}));await L(`/api/db/site-content`,{method:`POST`,body:JSON.stringify({key:`multi_albums`,value:n})}),I(`multi`)}async function Mr(e,t){if(!await F()){await wn(e.id,(e.events??[]).map(e=>e.id)),I(`multi`);return}let n=t.map(({posterBlob:e,events:t,...n})=>({...n,events:(t??[]).map(({posterBlob:e,photos:t,...n})=>n)}));await L(`/api/db/site-content`,{method:`POST`,body:JSON.stringify({key:`multi_albums`,value:n})}),I(`multi`)}async function Nr(e){await F()?(await L(`/api/db/site-content`,{method:`POST`,body:JSON.stringify({key:`about`,value:e})}),I(`about`)):(await Nn(e),I(`about`))}async function Pr(e){await F()?(await L(`/api/db/site-content`,{method:`POST`,body:JSON.stringify({key:`settings`,value:e})}),I(`settings`)):(await Pn(e),I(`settings`))}async function Fr(e,t,n){await F()?(await Promise.all([...e.map(e=>Tr(e.id)),...t.map(e=>Or(e.id)),...n.map(e=>Ar(e.id))]),I(`clear`)):(await Fn(),I(`clear`))}function R(e){return e.thumbBlob?M.getUrl(`th_${e.id}`,e.thumbBlob)??``:e.thumbUrl?e.thumbUrl:e.blob?M.getUrl(`up_${e.id}`,e.blob)??``:e.url||``}function z(e){return e.blob?M.getUrl(`up_${e.id}`,e.blob)??``:e.url||e.thumbUrl||``}function Ir(e){if(e.r2Key){let t=document.createElement(`a`);t.href=`/api/download?key=${encodeURIComponent(e.r2Key)}&name=${encodeURIComponent(e.fileName||`photo.jpg`)}`,t.download=e.fileName||`photo.jpg`,document.body.appendChild(t),t.click(),t.remove()}else e.blob?Jn(e.blob,e.fileName||`photo.jpg`):e.url&&window.open(e.url,`_blank`,`noopener`)}var B=o`
  :host {
    box-sizing: border-box;
    font-family: var(--md-ref-typeface-plain);
    color: var(--md-sys-color-on-surface);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .m3-icon {
    font-family: 'Material Symbols Rounded';
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    font-variation-settings: 'FILL' 0, 'wght' 450, 'GRAD' 0, 'opsz' 24;
  }

  .m3-icon.filled {
    font-variation-settings: 'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24;
  }

  /* M3 Typography utilities */
  .title-large {
    font-family: var(--md-sys-typescale-title-large-font);
    font-size: var(--md-sys-typescale-title-large-size);
    line-height: var(--md-sys-typescale-title-large-line-height);
    font-weight: var(--md-sys-typescale-title-large-weight);
  }

  .title-medium {
    font-family: var(--md-sys-typescale-title-medium-font);
    font-size: var(--md-sys-typescale-title-medium-size);
    line-height: var(--md-sys-typescale-title-medium-line-height);
    font-weight: var(--md-sys-typescale-title-medium-weight);
  }

  .title-small {
    font-family: var(--md-sys-typescale-title-small-font);
    font-size: var(--md-sys-typescale-title-small-size);
    line-height: var(--md-sys-typescale-title-small-line-height);
    font-weight: var(--md-sys-typescale-title-small-weight);
  }

  .body-large {
    font-family: var(--md-sys-typescale-body-large-font);
    font-size: var(--md-sys-typescale-body-large-size);
    line-height: var(--md-sys-typescale-body-large-line-height);
    font-weight: var(--md-sys-typescale-body-large-weight);
  }

  .body-medium {
    font-family: var(--md-sys-typescale-body-medium-font);
    font-size: var(--md-sys-typescale-body-medium-size);
    line-height: var(--md-sys-typescale-body-medium-line-height);
    font-weight: var(--md-sys-typescale-body-medium-weight);
  }

  .body-small {
    font-family: var(--md-sys-typescale-body-small-font);
    font-size: var(--md-sys-typescale-body-small-size);
    line-height: var(--md-sys-typescale-body-small-line-height);
    font-weight: var(--md-sys-typescale-body-small-weight);
  }

  .label-large {
    font-family: var(--md-sys-typescale-label-large-font);
    font-size: var(--md-sys-typescale-label-large-size);
    line-height: var(--md-sys-typescale-label-large-line-height);
    font-weight: var(--md-sys-typescale-label-large-weight);
  }

  .label-medium {
    font-family: var(--md-sys-typescale-label-medium-font);
    font-size: var(--md-sys-typescale-label-medium-size);
    line-height: var(--md-sys-typescale-label-medium-line-height);
    font-weight: var(--md-sys-typescale-label-medium-weight);
  }

  /* Tappable press-scale — MotionScheme.standard() smooth, no bounce */
  .tappable {
    position: relative;
    transition:
      transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      background-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      border-radius var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
    cursor: pointer;
  }

  .tappable:active {
    transform: scale(0.975);
  }

  /* Neumorphic Stacked List */
  .expressive-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 0;
    margin: 0;
  }

  .expressive-list-item-wrap {
    position: relative;
    background: var(--neu-bg);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    overflow: hidden;
    box-shadow: var(--neu-shadow-sm);
    transition:
      transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
  }

  .expressive-list-item-wrap:active {
    transform: scale(0.985);
    box-shadow: var(--neu-shadow-inset);
  }

  .expressive-list-item-wrap md-list-item {
    --md-list-item-one-line-container-height: 72px;
    --md-list-item-two-line-container-height: 72px;
    --md-list-item-label-text-color: var(--md-sys-color-on-surface);
    --md-list-item-label-text-font: var(--md-sys-typescale-body-large-font);
    --md-list-item-label-text-size: var(--md-sys-typescale-body-large-size);
    --md-list-item-label-text-line-height: var(--md-sys-typescale-body-large-line-height);
    --md-list-item-label-text-weight: var(--md-sys-typescale-body-large-weight);
    --md-list-item-supporting-text-color: var(--md-sys-color-on-surface-variant);
    --md-list-item-supporting-text-font: var(--md-sys-typescale-body-medium-font);
    --md-list-item-supporting-text-size: var(--md-sys-typescale-body-medium-size);
    --md-list-item-supporting-text-line-height: var(--md-sys-typescale-body-medium-line-height);
    --md-list-item-trailing-icon-color: var(--md-sys-color-on-surface-variant);
    --md-list-item-leading-space: 16px;
    --md-list-item-trailing-space: 16px;
    --md-list-item-top-space: 12px;
    --md-list-item-bottom-space: 12px;
    background: transparent;
    width: 100%;
  }

  .leading-circle {
    width: 44px;
    height: 44px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--neu-bg);
    border: var(--neu-border);
    box-shadow: var(--neu-shadow-sm);
    color: var(--md-sys-color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
  }

  .leading-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .leading-circle.secondary {
    color: var(--md-sys-color-secondary);
  }

  .leading-circle.tertiary {
    color: var(--md-sys-color-tertiary);
  }

  /* Neumorphic Soft Card */
  .expressive-card {
    background: var(--neu-bg);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    padding: 16px;
    box-shadow: var(--neu-shadow-raised);
    color: var(--md-sys-color-on-surface);
  }

  .expressive-card.outlined {
    background: var(--neu-bg-flat);
    border: var(--neu-border);
    box-shadow: var(--neu-shadow-inset);
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 26px 20px;
    gap: 10px;
    background: var(--neu-bg-flat);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    box-shadow: var(--neu-shadow-inset);
  }

  .empty-state .empty-icon {
    width: 54px;
    height: 54px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--neu-bg);
    border: var(--neu-border);
    box-shadow: var(--neu-shadow-sm);
    color: var(--md-sys-color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 0;
  }

  .chip-row {
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    padding: 2px 0;
    scrollbar-width: none;
  }

  .chip-row::-webkit-scrollbar {
    display: none;
  }

  /* Recessed Inset Neumorphic Search Well */
  .m3-search-bar {
    position: relative;
    height: 54px;
    border-radius: var(--md-sys-shape-corner-full);
    background-color: var(--neu-bg-flat);
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: var(--neu-shadow-inset);
    display: flex;
    align-items: center;
    padding: 0 8px 0 18px;
    gap: 8px;
    color: var(--md-sys-color-on-surface);
    transition:
      box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      border-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
  }

  .m3-search-bar:focus-within {
    border-color: rgba(94, 67, 214, 0.35);
    box-shadow:
      inset -5px -5px 11px rgba(255, 255, 255, 0.94),
      inset 5px 5px 12px rgba(164, 156, 196, 0.54);
  }

  .m3-search-bar input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: var(--md-sys-color-on-surface);
    font-family: var(--md-sys-typescale-body-large-font);
    font-size: var(--md-sys-typescale-body-large-size);
    line-height: var(--md-sys-typescale-body-large-line-height);
  }

  .m3-search-bar input::placeholder {
    color: var(--md-sys-color-on-surface-variant);
  }

  .m3-search-bar .search-leading {
    color: var(--md-sys-color-on-surface-variant);
    flex-shrink: 0;
  }

  .m3-search-bar md-icon-button {
    --md-icon-button-icon-color: var(--md-sys-color-on-surface-variant);
    flex-shrink: 0;
  }

  .m3-search-bar md-icon-button.listening {
    --md-icon-button-icon-color: var(--md-sys-color-primary);
    background-color: var(--md-sys-color-primary-container);
    border-radius: var(--md-sys-shape-corner-full);
  }

  /* Medium size pill buttons (56dp tall) */
  md-filled-button.medium-btn {
    --md-filled-button-container-height: 56px;
    --md-filled-button-container-shape: 28px;
    --md-filled-button-leading-space: 24px;
    --md-filled-button-trailing-space: 24px;
    --md-filled-button-label-text-size: 16px;
    --md-filled-button-icon-size: 24px;
  }

  md-filled-tonal-button.medium-btn {
    --md-filled-tonal-button-container-height: 56px;
    --md-filled-tonal-button-container-shape: 28px;
    --md-filled-tonal-button-leading-space: 24px;
    --md-filled-tonal-button-trailing-space: 24px;
    --md-filled-tonal-button-label-text-size: 16px;
    --md-filled-tonal-button-icon-size: 24px;
  }
`,Lr=class extends _{connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-hidden`,`true`)}render(){return m`<span class="shadow"></span>`}},Rr=o`:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_level: var(--md-elevation-level, 0);--_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000))}.shadow::before{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 3,1) + 2*clamp(0,var(--_level) - 4,1))) calc(1px*(2*clamp(0,var(--_level),1) + clamp(0,var(--_level) - 2,1) + clamp(0,var(--_level) - 4,1))) 0px var(--_shadow-color);opacity:.3}.shadow::after{box-shadow:0px calc(1px*(clamp(0,var(--_level),1) + clamp(0,var(--_level) - 1,1) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(3*clamp(0,var(--_level),2) + 2*clamp(0,var(--_level) - 2,3))) calc(1px*(clamp(0,var(--_level),4) + 2*clamp(0,var(--_level) - 4,1))) var(--_shadow-color);opacity:.15}
`;Rr.styleSheet;var zr=class extends Lr{};zr.styles=[Rr],zr=S([v(`md-elevation`)],zr);var Br=Ft(_),Vr=class extends Br{constructor(){super(...arguments),this.size=`medium`,this.label=``,this.lowered=!1}render(){let{ariaLabel:e}=this;return m`
      <button
        class="fab ${C(this.getRenderClasses())}"
        aria-label=${e||g}>
        <md-elevation part="elevation"></md-elevation>
        <md-focus-ring part="focus-ring"></md-focus-ring>
        <md-ripple class="ripple"></md-ripple>
        ${this.renderTouchTarget()} ${this.renderIcon()} ${this.renderLabel()}
      </button>
    `}getRenderClasses(){let e=!!this.label;return{lowered:this.lowered,small:this.size===`small`&&!e,large:this.size===`large`&&!e,extended:e}}renderTouchTarget(){return m`<div class="touch-target"></div>`}renderLabel(){return this.label?m`<span class="label">${this.label}</span>`:``}renderIcon(){let{ariaLabel:e}=this;return m`<span class="icon">
      <slot
        name="icon"
        aria-hidden=${e||this.label?`true`:g}>
        <span></span>
      </slot>
    </span>`}};Vr.shadowRootOptions={mode:`open`,delegatesFocus:!0},S([y({reflect:!0})],Vr.prototype,`size`,void 0),S([y()],Vr.prototype,`label`,void 0),S([y({type:Boolean})],Vr.prototype,`lowered`,void 0);var Hr=class extends Vr{constructor(){super(...arguments),this.variant=`surface`}getRenderClasses(){return{...super.getRenderClasses(),primary:this.variant===`primary`,secondary:this.variant===`secondary`,tertiary:this.variant===`tertiary`}}};S([y()],Hr.prototype,`variant`,void 0);var Ur=o`:host{--_container-color: var(--md-fab-container-color, var(--md-sys-color-surface-container-high, #ece6f0));--_container-elevation: var(--md-fab-container-elevation, 3);--_container-height: var(--md-fab-container-height, 56px);--_container-shadow-color: var(--md-fab-container-shadow-color, var(--md-sys-color-shadow, #000));--_container-width: var(--md-fab-container-width, 56px);--_focus-container-elevation: var(--md-fab-focus-container-elevation, 3);--_focus-icon-color: var(--md-fab-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-container-elevation: var(--md-fab-hover-container-elevation, 4);--_hover-icon-color: var(--md-fab-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-fab-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-fab-hover-state-layer-opacity, 0.08);--_icon-color: var(--md-fab-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-fab-icon-size, 24px);--_lowered-container-color: var(--md-fab-lowered-container-color, var(--md-sys-color-surface-container-low, #f7f2fa));--_lowered-container-elevation: var(--md-fab-lowered-container-elevation, 1);--_lowered-focus-container-elevation: var(--md-fab-lowered-focus-container-elevation, 1);--_lowered-hover-container-elevation: var(--md-fab-lowered-hover-container-elevation, 2);--_lowered-pressed-container-elevation: var(--md-fab-lowered-pressed-container-elevation, 1);--_pressed-container-elevation: var(--md-fab-pressed-container-elevation, 3);--_pressed-icon-color: var(--md-fab-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-color: var(--md-fab-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-fab-pressed-state-layer-opacity, 0.12);--_focus-label-text-color: var(--md-fab-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-fab-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-color: var(--md-fab-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-fab-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-fab-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-fab-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-fab-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_large-container-height: var(--md-fab-large-container-height, 96px);--_large-container-width: var(--md-fab-large-container-width, 96px);--_large-icon-size: var(--md-fab-large-icon-size, 36px);--_pressed-label-text-color: var(--md-fab-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_primary-container-color: var(--md-fab-primary-container-color, var(--md-sys-color-primary-container, #eaddff));--_primary-focus-icon-color: var(--md-fab-primary-focus-icon-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-focus-label-text-color: var(--md-fab-primary-focus-label-text-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-hover-icon-color: var(--md-fab-primary-hover-icon-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-hover-label-text-color: var(--md-fab-primary-hover-label-text-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-hover-state-layer-color: var(--md-fab-primary-hover-state-layer-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-icon-color: var(--md-fab-primary-icon-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-label-text-color: var(--md-fab-primary-label-text-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-pressed-icon-color: var(--md-fab-primary-pressed-icon-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-pressed-label-text-color: var(--md-fab-primary-pressed-label-text-color, var(--md-sys-color-on-primary-container, #21005d));--_primary-pressed-state-layer-color: var(--md-fab-primary-pressed-state-layer-color, var(--md-sys-color-on-primary-container, #21005d));--_secondary-container-color: var(--md-fab-secondary-container-color, var(--md-sys-color-secondary-container, #e8def8));--_secondary-focus-icon-color: var(--md-fab-secondary-focus-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-focus-label-text-color: var(--md-fab-secondary-focus-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-hover-icon-color: var(--md-fab-secondary-hover-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-hover-label-text-color: var(--md-fab-secondary-hover-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-hover-state-layer-color: var(--md-fab-secondary-hover-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-icon-color: var(--md-fab-secondary-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-label-text-color: var(--md-fab-secondary-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-pressed-icon-color: var(--md-fab-secondary-pressed-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-pressed-label-text-color: var(--md-fab-secondary-pressed-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_secondary-pressed-state-layer-color: var(--md-fab-secondary-pressed-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_small-container-height: var(--md-fab-small-container-height, 40px);--_small-container-width: var(--md-fab-small-container-width, 40px);--_small-icon-size: var(--md-fab-small-icon-size, 24px);--_tertiary-container-color: var(--md-fab-tertiary-container-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_tertiary-focus-icon-color: var(--md-fab-tertiary-focus-icon-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-focus-label-text-color: var(--md-fab-tertiary-focus-label-text-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-hover-icon-color: var(--md-fab-tertiary-hover-icon-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-hover-label-text-color: var(--md-fab-tertiary-hover-label-text-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-hover-state-layer-color: var(--md-fab-tertiary-hover-state-layer-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-icon-color: var(--md-fab-tertiary-icon-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-label-text-color: var(--md-fab-tertiary-label-text-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-pressed-icon-color: var(--md-fab-tertiary-pressed-icon-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-pressed-label-text-color: var(--md-fab-tertiary-pressed-label-text-color, var(--md-sys-color-on-tertiary-container, #31111d));--_tertiary-pressed-state-layer-color: var(--md-fab-tertiary-pressed-state-layer-color, var(--md-sys-color-on-tertiary-container, #31111d));--_container-shape-start-start: var(--md-fab-container-shape-start-start, var(--md-fab-container-shape, var(--md-sys-shape-corner-large, 16px)));--_container-shape-start-end: var(--md-fab-container-shape-start-end, var(--md-fab-container-shape, var(--md-sys-shape-corner-large, 16px)));--_container-shape-end-end: var(--md-fab-container-shape-end-end, var(--md-fab-container-shape, var(--md-sys-shape-corner-large, 16px)));--_container-shape-end-start: var(--md-fab-container-shape-end-start, var(--md-fab-container-shape, var(--md-sys-shape-corner-large, 16px)));--_large-container-shape-start-start: var(--md-fab-large-container-shape-start-start, var(--md-fab-large-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));--_large-container-shape-start-end: var(--md-fab-large-container-shape-start-end, var(--md-fab-large-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));--_large-container-shape-end-end: var(--md-fab-large-container-shape-end-end, var(--md-fab-large-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));--_large-container-shape-end-start: var(--md-fab-large-container-shape-end-start, var(--md-fab-large-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));--_small-container-shape-start-start: var(--md-fab-small-container-shape-start-start, var(--md-fab-small-container-shape, var(--md-sys-shape-corner-medium, 12px)));--_small-container-shape-start-end: var(--md-fab-small-container-shape-start-end, var(--md-fab-small-container-shape, var(--md-sys-shape-corner-medium, 12px)));--_small-container-shape-end-end: var(--md-fab-small-container-shape-end-end, var(--md-fab-small-container-shape, var(--md-sys-shape-corner-medium, 12px)));--_small-container-shape-end-start: var(--md-fab-small-container-shape-end-start, var(--md-fab-small-container-shape, var(--md-sys-shape-corner-medium, 12px)));cursor:pointer}:host([size=small][touch-target=wrapper]){margin:max(0px,48px - var(--_small-container-height))}.fab .icon ::slotted(*){color:var(--_icon-color)}.fab:focus{color:var(--_focus-icon-color)}.fab:hover{color:var(--_hover-icon-color)}.fab:active{color:var(--_pressed-icon-color)}.fab{cursor:inherit}.fab.primary{background-color:var(--_primary-container-color);--md-ripple-hover-color: var(--_primary-hover-state-layer-color);--md-ripple-pressed-color: var(--_primary-pressed-state-layer-color)}.fab.primary .icon ::slotted(*){color:var(--_primary-icon-color)}.fab.primary:focus{color:var(--_primary-focus-icon-color)}.fab.primary:hover{color:var(--_primary-hover-icon-color)}.fab.primary:active{color:var(--_primary-pressed-icon-color)}.fab.primary .label{color:var(--_primary-label-text-color)}.fab:hover .fab.primary .label{color:var(--_primary-hover-label-text-color)}.fab:focus .fab.primary .label{color:var(--_primary-focus-label-text-color)}.fab:active .fab.primary .label{color:var(--_primary-pressed-label-text-color)}.fab.secondary{background-color:var(--_secondary-container-color);--md-ripple-hover-color: var(--_secondary-hover-state-layer-color);--md-ripple-pressed-color: var(--_secondary-pressed-state-layer-color)}.fab.secondary .icon ::slotted(*){color:var(--_secondary-icon-color)}.fab.secondary:focus{color:var(--_secondary-focus-icon-color)}.fab.secondary:hover{color:var(--_secondary-hover-icon-color)}.fab.secondary:active{color:var(--_secondary-pressed-icon-color)}.fab.secondary .label{color:var(--_secondary-label-text-color)}.fab:hover .fab.secondary .label{color:var(--_secondary-hover-label-text-color)}.fab:focus .fab.secondary .label{color:var(--_secondary-focus-label-text-color)}.fab:active .fab.secondary .label{color:var(--_secondary-pressed-label-text-color)}.fab.tertiary{background-color:var(--_tertiary-container-color);--md-ripple-hover-color: var(--_tertiary-hover-state-layer-color);--md-ripple-pressed-color: var(--_tertiary-pressed-state-layer-color)}.fab.tertiary .icon ::slotted(*){color:var(--_tertiary-icon-color)}.fab.tertiary:focus{color:var(--_tertiary-focus-icon-color)}.fab.tertiary:hover{color:var(--_tertiary-hover-icon-color)}.fab.tertiary:active{color:var(--_tertiary-pressed-icon-color)}.fab.tertiary .label{color:var(--_tertiary-label-text-color)}.fab:hover .fab.tertiary .label{color:var(--_tertiary-hover-label-text-color)}.fab:focus .fab.tertiary .label{color:var(--_tertiary-focus-label-text-color)}.fab:active .fab.tertiary .label{color:var(--_tertiary-pressed-label-text-color)}.fab.extended slot span{padding-inline-start:4px}.fab.small{width:var(--_small-container-width);height:var(--_small-container-height)}.fab.small .icon ::slotted(*){width:var(--_small-icon-size);height:var(--_small-icon-size);font-size:var(--_small-icon-size)}.fab.small,.fab.small .ripple{border-start-start-radius:var(--_small-container-shape-start-start);border-start-end-radius:var(--_small-container-shape-start-end);border-end-start-radius:var(--_small-container-shape-end-start);border-end-end-radius:var(--_small-container-shape-end-end)}.fab.small md-focus-ring{--md-focus-ring-shape-start-start: var(--_small-container-shape-start-start);--md-focus-ring-shape-start-end: var(--_small-container-shape-start-end);--md-focus-ring-shape-end-end: var(--_small-container-shape-end-end);--md-focus-ring-shape-end-start: var(--_small-container-shape-end-start)}
`;Ur.styleSheet;var Wr=o`@media(forced-colors: active){.fab{border:1px solid ButtonText}.fab.extended{padding-inline-start:15px;padding-inline-end:19px}md-focus-ring{--md-focus-ring-outward-offset: 3px}}
`;Wr.styleSheet;var Gr=o`:host{--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);display:inline-flex;-webkit-tap-highlight-color:rgba(0,0,0,0)}:host([size=medium][touch-target=wrapper]){margin:max(0px,48px - var(--_container-height))}:host([size=large][touch-target=wrapper]){margin:max(0px,48px - var(--_large-container-height))}.fab,.icon,.icon ::slotted(*){display:flex}.fab{align-items:center;justify-content:center;vertical-align:middle;padding:0;position:relative;height:var(--_container-height);transition-property:background-color;border-width:0px;outline:none;z-index:0;text-transform:inherit}.fab.extended{width:inherit;box-sizing:border-box;padding-inline-start:16px;padding-inline-end:20px}.fab:not(.extended){width:var(--_container-width)}.fab.large{width:var(--_large-container-width);height:var(--_large-container-height)}.fab.large .icon ::slotted(*){width:var(--_large-icon-size);height:var(--_large-icon-size);font-size:var(--_large-icon-size)}.fab.large,.fab.large .ripple{border-start-start-radius:var(--_large-container-shape-start-start);border-start-end-radius:var(--_large-container-shape-start-end);border-end-start-radius:var(--_large-container-shape-end-start);border-end-end-radius:var(--_large-container-shape-end-end)}.fab.large md-focus-ring{--md-focus-ring-shape-start-start: var(--_large-container-shape-start-start);--md-focus-ring-shape-start-end: var(--_large-container-shape-start-end);--md-focus-ring-shape-end-end: var(--_large-container-shape-end-end);--md-focus-ring-shape-end-start: var(--_large-container-shape-end-start)}.fab{--md-elevation-level: var(--_container-elevation);--md-elevation-shadow-color: var(--_container-shadow-color)}.fab:focus{--md-elevation-level: var(--_focus-container-elevation)}.fab:hover{--md-elevation-level: var(--_hover-container-elevation)}.fab:active{--md-elevation-level: var(--_pressed-container-elevation)}.fab.lowered{background-color:var(--_lowered-container-color);--md-elevation-level: var(--_lowered-container-elevation)}.fab.lowered:focus{--md-elevation-level: var(--_lowered-focus-container-elevation)}.fab.lowered:hover{--md-elevation-level: var(--_lowered-hover-container-elevation)}.fab.lowered:active{--md-elevation-level: var(--_lowered-pressed-container-elevation)}.fab{background-color:var(--_container-color);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color)}.fab .label{color:var(--_label-text-color)}.fab:hover .fab .label{color:var(--_hover-label-text-color)}.fab:focus .fab .label{color:var(--_focus-label-text-color)}.fab:active .fab .label{color:var(--_pressed-label-text-color)}.label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight)}.fab.extended .icon ::slotted(*){margin-inline-end:12px}.ripple{overflow:hidden}.ripple,md-elevation{z-index:-1}.touch-target{position:absolute;top:50%;height:48px;left:50%;width:48px;transform:translate(-50%, -50%)}:host([touch-target=none]) .touch-target{display:none}md-elevation,.fab{transition-duration:280ms;transition-timing-function:cubic-bezier(0.2, 0, 0, 1)}.fab,.ripple{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}.icon ::slotted(*){width:var(--_icon-size);height:var(--_icon-size);font-size:var(--_icon-size)}
`;Gr.styleSheet;var Kr=class extends Hr{};Kr.styles=[Gr,Ur,Wr],Kr=S([v(`md-fab`)],Kr);function V(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var qr=[{action:`gallery`,icon:`photo_library`,label:`Gallery`},{action:`album`,icon:`photo_album`,label:`Album`},{action:`multi-album`,icon:`layers`,label:`Multiple`}],Jr=class extends _{constructor(...e){super(...e),this.open=!1,this.expandable=!0,this.fabIcon=`edit`,this.fabLabel=`Create new item`}static{this.styles=[B,o`
      :host {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 25;
      }

      .scrim {
        position: absolute;
        inset: 0;
        background-color: rgba(29, 27, 32, 0.24);
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .scrim.open {
        opacity: 1;
        pointer-events: auto;
      }

      .fab-anchor {
        position: absolute;
        right: 16px;
        bottom: 16px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        pointer-events: none;
      }

      .menu-items {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        pointer-events: none;
        visibility: hidden;
      }

      .menu-items.open {
        pointer-events: auto;
        visibility: visible;
      }

      .menu-pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        height: 48px;
        padding: 0 20px 0 16px;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-raised);
        cursor: pointer;
        opacity: 0;
        transform: translateY(12px) scale(0.94);
        transition:
          opacity var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          transform var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard);
        pointer-events: none;
        font-family: var(--md-sys-typescale-label-large-font);
        font-size: var(--md-sys-typescale-label-large-size);
        font-weight: var(--md-sys-typescale-label-large-weight);
      }

      .menu-items.open .menu-pill {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .menu-items.open .menu-pill:nth-child(5) {
        transition-delay: 20ms;
      }
      .menu-items.open .menu-pill:nth-child(4) {
        transition-delay: 40ms;
      }
      .menu-items.open .menu-pill:nth-child(3) {
        transition-delay: 60ms;
      }
      .menu-items.open .menu-pill:nth-child(2) {
        transition-delay: 80ms;
      }
      .menu-items.open .menu-pill:nth-child(1) {
        transition-delay: 100ms;
      }

      .menu-pill:active {
        transform: scale(0.96);
      }

      .fab-wrap {
        pointer-events: auto;
        transition: transform var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard);
      }

      .fab-wrap:active {
        transform: scale(0.95);
      }

      md-fab {
        --md-fab-container-color: var(--md-sys-color-surface);
        --md-fab-icon-color: var(--md-sys-color-primary);
        --md-fab-hover-icon-color: var(--md-sys-color-primary);
        --md-fab-focus-icon-color: var(--md-sys-color-primary);
        --md-fab-pressed-icon-color: var(--md-sys-color-primary);
        --md-fab-container-shape: 18px;
        --md-fab-container-width: 58px;
        --md-fab-container-height: 58px;
        --md-fab-container-elevation: 0;
        border-radius: 18px;
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
      }

      md-fab.menu-open {
        --md-fab-container-color: var(--md-sys-color-primary);
        --md-fab-icon-color: var(--md-sys-color-on-primary);
        --md-fab-hover-icon-color: var(--md-sys-color-on-primary);
        --md-fab-focus-icon-color: var(--md-sys-color-on-primary);
        --md-fab-pressed-icon-color: var(--md-sys-color-on-primary);
        --md-fab-container-shape: 29px;
        border-radius: 29px;
      }

      .fab-icon {
        transition: transform var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .fab-icon.rotated {
        transform: rotate(90deg);
      }
    `]}handleFabClick(){this.expandable?this.dispatchEvent(new CustomEvent(`toggle-menu`,{detail:{open:!this.open},bubbles:!0,composed:!0})):this.dispatchEvent(new CustomEvent(`direct-click`,{bubbles:!0,composed:!0}))}close(){this.open&&this.dispatchEvent(new CustomEvent(`toggle-menu`,{detail:{open:!1},bubbles:!0,composed:!0}))}selectAction(e){this.dispatchEvent(new CustomEvent(`select-action`,{detail:{action:e},bubbles:!0,composed:!0}))}render(){let e=this.expandable&&this.open;return m`
      <div class="scrim ${e?`open`:``}" @click=${this.close}></div>
      <div class="fab-anchor">
        ${this.expandable?m`
              <div class="menu-items ${e?`open`:``}" role="menu" aria-hidden=${!e}>
                ${qr.map(t=>m`
                    <button
                      type="button"
                      class="menu-pill"
                      role="menuitem"
                      tabindex=${e?`0`:`-1`}
                      @click=${()=>this.selectAction(t.action)}
                    >
                      <md-ripple></md-ripple>
                      <span class="m3-icon">${t.icon}</span>
                      <span>${t.label}</span>
                    </button>
                  `)}
              </div>
            `:g}
        <div class="fab-wrap">
          <md-fab
            variant="primary"
            class=${e?`menu-open`:``}
            aria-label=${e?`Close create menu`:this.fabLabel}
            aria-expanded=${this.expandable?e:g}
            @click=${this.handleFabClick}
          >
            <span
              slot="icon"
              class="m3-icon fab-icon ${e?`rotated`:``}"
            >${e?`close`:this.fabIcon}</span>
          </md-fab>
        </div>
      </div>
    `}};V([y({type:Boolean})],Jr.prototype,`open`,void 0),V([y({type:Boolean})],Jr.prototype,`expandable`,void 0),V([y({type:String})],Jr.prototype,`fabIcon`,void 0),V([y({type:String})],Jr.prototype,`fabLabel`,void 0),Jr=V([v(`vault-fab-menu`)],Jr);var Yr=class extends _{constructor(){super(...arguments),this.inset=!1,this.insetStart=!1,this.insetEnd=!1}};S([y({type:Boolean,reflect:!0})],Yr.prototype,`inset`,void 0),S([y({type:Boolean,reflect:!0,attribute:`inset-start`})],Yr.prototype,`insetStart`,void 0),S([y({type:Boolean,reflect:!0,attribute:`inset-end`})],Yr.prototype,`insetEnd`,void 0);var Xr=o`:host{box-sizing:border-box;color:var(--md-divider-color, var(--md-sys-color-outline-variant, #cac4d0));display:flex;height:var(--md-divider-thickness, 1px);width:100%}:host([inset]),:host([inset-start]){padding-inline-start:16px}:host([inset]),:host([inset-end]){padding-inline-end:16px}:host::before{background:currentColor;content:"";height:100%;width:100%}@media(forced-colors: active){:host::before{background:CanvasText}}
`;Xr.styleSheet;var Zr=class extends Yr{};Zr.styles=[Xr],Zr=S([v(`md-divider`)],Zr);var Qr=class extends _{constructor(...e){super(...e),this.variant=`topbar`}static{this.styles=o`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }

    :host([variant='banner']) {
      width: 100%;
    }

    img {
      display: block;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      filter: drop-shadow(0 1px 1px rgba(24, 22, 34, 0.28));
    }

    img.topbar {
      height: 50px;
      max-width: 230px;
    }

    img.drawer {
      height: 62px;
      max-width: 224px;
    }

    img.banner {
      height: 92px;
      max-width: 100%;
    }
  `}render(){return m`
      <img
        class=${this.variant}
        src="/icons/zeno-logo.png"
        alt="ZenoGallery Photography — Capturing Moments"
      />
    `}};V([y({type:String})],Qr.prototype,`variant`,void 0),Qr=V([v(`zeno-logo`)],Qr);var $r=class extends _{constructor(...e){super(...e),this.open=!1,this.currentRoute={screen:`home`},this.stats={itemCount:0,albumCount:0,multiAlbumCount:0,favoriteCount:0,totalBytes:0},this.libraryName=`Title`,this.isStandalone=!1,this.canPromptInstall=!1}static{this.styles=[B,o`
      :host {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 50;
      }

      .backdrop {
        position: absolute;
        inset: 0;
        background-color: rgba(29, 27, 32, 0.36);
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .backdrop.open {
        opacity: 1;
        pointer-events: auto;
      }

      aside.drawer {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        width: 312px;
        max-width: 85%;
        background-color: var(--md-sys-color-surface);
        border-top-right-radius: var(--md-sys-shape-corner-extra-large);
        border-bottom-right-radius: var(--md-sys-shape-corner-extra-large);
        box-shadow: var(--md-sys-elevation-level3);
        padding: 16px 14px 24px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transform: translateX(-104%);
        transition: transform var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
        pointer-events: auto;
        overflow-y: auto;
      }

      aside.drawer.open {
        transform: translateX(0);
      }

      .drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 4px 8px 16px;
      }

      .drawer-title {
        color: var(--md-sys-color-on-surface);
      }

      .drawer-sub {
        color: var(--md-sys-color-on-surface-variant);
        padding: 0 16px 8px;
      }

      .nav-item {
        position: relative;
        width: 100%;
        height: 56px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 24px 0 16px;
        cursor: pointer;
        text-align: left;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          background-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .nav-item:active {
        transform: scale(0.98);
      }

      .nav-item.active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .nav-item .label {
        flex: 1;
      }

      .nav-item .badge {
        color: inherit;
        opacity: 0.85;
      }
    `]}close(){this.dispatchEvent(new CustomEvent(`close-drawer`,{bubbles:!0,composed:!0}))}go(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0})),this.close()}render(){let e=this.currentRoute.screen;return m`
      <div class="backdrop ${this.open?`open`:``}" @click=${this.close}></div>
      <aside class="drawer ${this.open?`open`:``}" aria-label="Navigation drawer">
        <div class="drawer-header">
          <zeno-logo variant="drawer"></zeno-logo>
          <md-icon-button aria-label="Close menu" @click=${this.close}>
            <span class="m3-icon">close</span>
          </md-icon-button>
        </div>
        <div class="body-medium drawer-sub">Personal media & albums</div>

        <button
          type="button"
          class="nav-item ${e===`home`?`active`:``}"
          @click=${()=>this.go({screen:`home`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`home`?`filled`:``}">home</span>
          <span class="label label-large">Home</span>
        </button>

        <button
          type="button"
          class="nav-item ${e===`gallery`?`active`:``}"
          @click=${()=>this.go({screen:`gallery`,filterKind:`all`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`gallery`?`filled`:``}">photo_library</span>
          <span class="label label-large">Gallery</span>
          <span class="badge label-medium">${this.stats.itemCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${e===`albums`||e===`album-detail`?`active`:``}"
          @click=${()=>this.go({screen:`albums`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`albums`||e===`album-detail`?`filled`:``}">
            photo_album
          </span>
          <span class="label label-large">Albums</span>
          <span class="badge label-medium">${this.stats.albumCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${e===`multi-albums`||e===`multi-album-detail`||e===`multi-event-detail`?`active`:``}"
          @click=${()=>this.go({screen:`multi-albums`})}
        >
          <md-ripple></md-ripple>
          <span
            class="m3-icon ${e===`multi-albums`||e===`multi-album-detail`||e===`multi-event-detail`?`filled`:``}"
          >
            layers
          </span>
          <span class="label label-large">Multiple albums</span>
          <span class="badge label-medium">${this.stats.multiAlbumCount}</span>
        </button>

        <md-divider style="margin: 8px 12px;"></md-divider>

        <button
          type="button"
          class="nav-item ${e===`search`?`active`:``}"
          @click=${()=>this.go({screen:`search`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`search`?`filled`:``}">search</span>
          <span class="label label-large">Search</span>
        </button>

        <button
          type="button"
          class="nav-item ${e===`saved`?`active`:``}"
          @click=${()=>this.go({screen:`saved`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`saved`?`filled`:``}">favorite</span>
          <span class="label label-large">Saved</span>
          <span class="badge label-medium">${this.stats.favoriteCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${e===`settings`?`active`:``}"
          @click=${()=>this.go({screen:`settings`})}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${e===`settings`?`filled`:``}">settings</span>
          <span class="label label-large">Settings</span>
        </button>

        ${this.isStandalone?g:m`
              <md-divider style="margin: 8px 12px;"></md-divider>
              <button
                type="button"
                class="nav-item"
                @click=${()=>{this.dispatchEvent(new CustomEvent(`install-app`,{bubbles:!0,composed:!0})),this.close()}}
              >
                <md-ripple></md-ripple>
                <span class="m3-icon">install_mobile</span>
                <span class="label label-large">Install as app</span>
              </button>
            `}
      </aside>
    `}};V([y({type:Boolean})],$r.prototype,`open`,void 0),V([y({type:Object})],$r.prototype,`currentRoute`,void 0),V([y({type:Object})],$r.prototype,`stats`,void 0),V([y({type:String})],$r.prototype,`libraryName`,void 0),V([y({type:Boolean})],$r.prototype,`isStandalone`,void 0),V([y({type:Boolean})],$r.prototype,`canPromptInstall`,void 0),$r=V([v(`vault-nav-drawer`)],$r);function ei(e,t){t.bubbles&&(!e.shadowRoot||t.composed)&&t.stopPropagation();let n=Reflect.construct(t.constructor,[t.type,t]),r=e.dispatchEvent(n);return r||t.preventDefault(),r}var ti={dialog:[[[{transform:`translateY(-50px)`},{transform:`translateY(0)`}],{duration:500,easing:ut.EMPHASIZED}]],scrim:[[[{opacity:0},{opacity:.32}],{duration:500,easing:`linear`}]],container:[[[{opacity:0},{opacity:1}],{duration:50,easing:`linear`,pseudoElement:`::before`}],[[{height:`35%`},{height:`100%`}],{duration:500,easing:ut.EMPHASIZED,pseudoElement:`::before`}]],headline:[[[{opacity:0},{opacity:0,offset:.2},{opacity:1}],{duration:250,easing:`linear`,fill:`forwards`}]],content:[[[{opacity:0},{opacity:0,offset:.2},{opacity:1}],{duration:250,easing:`linear`,fill:`forwards`}]],actions:[[[{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:300,easing:`linear`,fill:`forwards`}]]},ni={dialog:[[[{transform:`translateY(0)`},{transform:`translateY(-50px)`}],{duration:150,easing:ut.EMPHASIZED_ACCELERATE}]],scrim:[[[{opacity:.32},{opacity:0}],{duration:150,easing:`linear`}]],container:[[[{height:`100%`},{height:`35%`}],{duration:150,easing:ut.EMPHASIZED_ACCELERATE,pseudoElement:`::before`}],[[{opacity:`1`},{opacity:`0`}],{delay:100,duration:50,easing:`linear`,pseudoElement:`::before`}]],headline:[[[{opacity:1},{opacity:0}],{duration:100,easing:`linear`,fill:`forwards`}]],content:[[[{opacity:1},{opacity:0}],{duration:100,easing:`linear`,fill:`forwards`}]],actions:[[[{opacity:1},{opacity:0}],{duration:100,easing:`linear`,fill:`forwards`}]]},ri=Ft(_),H=class extends ri{get open(){return this.isOpen}set open(e){e!==this.isOpen&&(this.isOpen=e,e?(this.setAttribute(`open`,``),this.show()):(this.removeAttribute(`open`),this.close()))}constructor(){super(),this.quick=!1,this.returnValue=``,this.noFocusTrap=!1,this.getOpenAnimation=()=>ti,this.getCloseAnimation=()=>ni,this.isOpen=!1,this.isOpening=!1,this.isConnectedPromise=this.getIsConnectedPromise(),this.isAtScrollTop=!1,this.isAtScrollBottom=!1,this.nextClickIsFromContent=!1,this.hasHeadline=!1,this.hasActions=!1,this.hasIcon=!1,this.escapePressedWithoutCancel=!1,this.treewalker=document.createTreeWalker(this,NodeFilter.SHOW_ELEMENT),this.addEventListener(`submit`,this.handleSubmit)}async show(){this.isOpening=!0,await this.isConnectedPromise,await this.updateComplete;let e=this.dialog;e.open||!this.isOpening?this.isOpening=!1:this.dispatchEvent(new Event(`open`,{cancelable:!0}))?(e.showModal(),this.open=!0,this.scroller&&(this.scroller.scrollTop=0),this.querySelector(`[autofocus]`)?.focus(),await this.animateDialog(this.getOpenAnimation()),this.dispatchEvent(new Event(`opened`)),this.isOpening=!1):(this.open=!1,this.isOpening=!1)}async close(e=this.returnValue){if(this.isOpening=!1,!this.isConnected){this.open=!1;return}await this.updateComplete;let t=this.dialog;if(!t.open||this.isOpening){this.open=!1;return}let n=this.returnValue;this.returnValue=e,this.dispatchEvent(new Event(`close`,{cancelable:!0}))?(await this.animateDialog(this.getCloseAnimation()),t.close(e),this.open=!1,this.dispatchEvent(new Event(`closed`))):this.returnValue=n}connectedCallback(){super.connectedCallback(),this.isConnectedPromiseResolve()}disconnectedCallback(){super.disconnectedCallback(),this.isConnectedPromise=this.getIsConnectedPromise()}render(){let e=this.open&&!(this.isAtScrollTop&&this.isAtScrollBottom),t={"has-headline":this.hasHeadline,"has-actions":this.hasActions,"has-icon":this.hasIcon,scrollable:e,"show-top-divider":e&&!this.isAtScrollTop,"show-bottom-divider":e&&!this.isAtScrollBottom},n=this.open&&!this.noFocusTrap,r=m`
      <div
        class="focus-trap"
        tabindex="0"
        aria-hidden="true"
        @focus=${this.handleFocusTrapFocus}></div>
    `,{ariaLabel:i}=this;return m`
      <div class="scrim"></div>
      <dialog
        class=${C(t)}
        aria-label=${i||g}
        aria-labelledby=${this.hasHeadline?`headline`:g}
        role=${this.type===`alert`?`alertdialog`:g}
        @cancel=${this.handleCancel}
        @click=${this.handleDialogClick}
        @close=${this.handleClose}
        @keydown=${this.handleKeydown}
        .returnValue=${this.returnValue||g}>
        ${n?r:g}
        <div class="container" @click=${this.handleContentClick}>
          <div class="headline">
            <div class="icon" aria-hidden="true">
              <slot name="icon" @slotchange=${this.handleIconChange}></slot>
            </div>
            <h2 id="headline" aria-hidden=${!this.hasHeadline||g}>
              <slot
                name="headline"
                @slotchange=${this.handleHeadlineChange}></slot>
            </h2>
            <md-divider></md-divider>
          </div>
          <div class="scroller">
            <div class="content">
              <div class="top anchor"></div>
              <slot name="content"></slot>
              <div class="bottom anchor"></div>
            </div>
          </div>
          <div class="actions">
            <md-divider></md-divider>
            <slot name="actions" @slotchange=${this.handleActionsChange}></slot>
          </div>
        </div>
        ${n?r:g}
      </dialog>
    `}firstUpdated(){this.intersectionObserver=new IntersectionObserver(e=>{for(let t of e)this.handleAnchorIntersection(t)},{root:this.scroller}),this.intersectionObserver.observe(this.topAnchor),this.intersectionObserver.observe(this.bottomAnchor)}handleDialogClick(){this.nextClickIsFromContent?this.nextClickIsFromContent=!1:this.dispatchEvent(new Event(`cancel`,{cancelable:!0}))&&this.close()}handleContentClick(){this.nextClickIsFromContent=!0}handleSubmit(e){let t=e.target,{submitter:n}=e;t.getAttribute(`method`)===`dialog`&&n&&this.close(n.getAttribute(`value`)??this.returnValue)}handleCancel(e){if(e.target!==this.dialog)return;this.escapePressedWithoutCancel=!1;let t=!ei(this,e);e.preventDefault(),t||this.close()}handleClose(){this.escapePressedWithoutCancel&&(this.escapePressedWithoutCancel=!1,this.dialog?.dispatchEvent(new Event(`cancel`,{cancelable:!0})))}handleKeydown(e){e.key===`Escape`&&(this.escapePressedWithoutCancel=!0,setTimeout(()=>{this.escapePressedWithoutCancel=!1}))}async animateDialog(e){if(this.cancelAnimations?.abort(),this.cancelAnimations=new AbortController,this.quick)return;let{dialog:t,scrim:n,container:r,headline:i,content:a,actions:o}=this;if(!t||!n||!r||!i||!a||!o)return;let{container:s,dialog:c,scrim:l,headline:u,content:d,actions:f}=e,ee=[[t,c??[]],[n,l??[]],[r,s??[]],[i,u??[]],[a,d??[]],[o,f??[]]],te=[];for(let[e,t]of ee)for(let n of t){let t=e.animate(...n);this.cancelAnimations.signal.addEventListener(`abort`,()=>{t.cancel()}),te.push(t)}await Promise.all(te.map(e=>e.finished.catch(()=>{})))}handleHeadlineChange(e){let t=e.target;this.hasHeadline=t.assignedElements().length>0}handleActionsChange(e){let t=e.target;this.hasActions=t.assignedElements().length>0}handleIconChange(e){let t=e.target;this.hasIcon=t.assignedElements().length>0}handleAnchorIntersection(e){let{target:t,isIntersecting:n}=e;t===this.topAnchor&&(this.isAtScrollTop=n),t===this.bottomAnchor&&(this.isAtScrollBottom=n)}getIsConnectedPromise(){return new Promise(e=>{this.isConnectedPromiseResolve=e})}handleFocusTrapFocus(e){let[t,n]=this.getFirstAndLastFocusableChildren();if(!t||!n){this.dialog?.focus();return}let r=e.target===this.firstFocusTrap,i=!r,a=e.relatedTarget===t,o=e.relatedTarget===n,s=!a&&!o;i&&o||r&&s?t.focus():(r&&a||i&&s)&&n.focus()}getFirstAndLastFocusableChildren(){if(!this.treewalker)return[null,null];let e=null,t=null;for(this.treewalker.currentNode=this.treewalker.root;this.treewalker.nextNode();){let n=this.treewalker.currentNode;ii(n)&&(e||=n,t=n)}return[e,t]}};S([y({type:Boolean})],H.prototype,`open`,null),S([y({type:Boolean})],H.prototype,`quick`,void 0),S([y({attribute:!1})],H.prototype,`returnValue`,void 0),S([y()],H.prototype,`type`,void 0),S([y({type:Boolean,attribute:`no-focus-trap`})],H.prototype,`noFocusTrap`,void 0),S([x(`dialog`)],H.prototype,`dialog`,void 0),S([x(`.scrim`)],H.prototype,`scrim`,void 0),S([x(`.container`)],H.prototype,`container`,void 0),S([x(`.headline`)],H.prototype,`headline`,void 0),S([x(`.content`)],H.prototype,`content`,void 0),S([x(`.actions`)],H.prototype,`actions`,void 0),S([b()],H.prototype,`isAtScrollTop`,void 0),S([b()],H.prototype,`isAtScrollBottom`,void 0),S([x(`.scroller`)],H.prototype,`scroller`,void 0),S([x(`.top.anchor`)],H.prototype,`topAnchor`,void 0),S([x(`.bottom.anchor`)],H.prototype,`bottomAnchor`,void 0),S([x(`.focus-trap`)],H.prototype,`firstFocusTrap`,void 0),S([b()],H.prototype,`hasHeadline`,void 0),S([b()],H.prototype,`hasActions`,void 0),S([b()],H.prototype,`hasIcon`,void 0);function ii(e){let t=`:not(:disabled,[disabled])`;return e.matches(`:is(button,input,select,textarea,object,:is(a,area)[href],[tabindex],[contenteditable=true])`+t+`:not([tabindex^="-"])`)?!0:!e.localName.includes(`-`)||!e.matches(t)?!1:e.shadowRoot?.delegatesFocus??!1}var ai=o`:host{border-start-start-radius:var(--md-dialog-container-shape-start-start, var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));border-start-end-radius:var(--md-dialog-container-shape-start-end, var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));border-end-end-radius:var(--md-dialog-container-shape-end-end, var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));border-end-start-radius:var(--md-dialog-container-shape-end-start, var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px)));display:contents;margin:auto;max-height:min(560px,100% - 48px);max-width:min(560px,100% - 48px);min-height:140px;min-width:280px;position:fixed;height:fit-content;width:fit-content}dialog{background:rgba(0,0,0,0);border:none;border-radius:inherit;flex-direction:column;height:inherit;margin:inherit;max-height:inherit;max-width:inherit;min-height:inherit;min-width:inherit;outline:none;overflow:visible;padding:0;width:inherit}dialog[open]{display:flex}::backdrop{background:none}.scrim{background:var(--md-sys-color-scrim, #000);display:none;inset:0;opacity:32%;pointer-events:none;position:fixed;z-index:1}:host([open]) .scrim{display:flex}h2{all:unset;align-self:stretch}.headline{align-items:center;color:var(--md-dialog-headline-color, var(--md-sys-color-on-surface, #1d1b20));display:flex;flex-direction:column;font-family:var(--md-dialog-headline-font, var(--md-sys-typescale-headline-small-font, var(--md-ref-typeface-brand, Roboto)));font-size:var(--md-dialog-headline-size, var(--md-sys-typescale-headline-small-size, 1.5rem));line-height:var(--md-dialog-headline-line-height, var(--md-sys-typescale-headline-small-line-height, 2rem));font-weight:var(--md-dialog-headline-weight, var(--md-sys-typescale-headline-small-weight, var(--md-ref-typeface-weight-regular, 400)));position:relative}slot[name=headline]::slotted(*){align-items:center;align-self:stretch;box-sizing:border-box;display:flex;gap:8px;padding:24px 24px 0}.icon{display:flex}slot[name=icon]::slotted(*){color:var(--md-dialog-icon-color, var(--md-sys-color-secondary, #625b71));fill:currentColor;font-size:var(--md-dialog-icon-size, 24px);margin-top:24px;height:var(--md-dialog-icon-size, 24px);width:var(--md-dialog-icon-size, 24px)}.has-icon slot[name=headline]::slotted(*){justify-content:center;padding-top:16px}.scrollable slot[name=headline]::slotted(*){padding-bottom:16px}.scrollable.has-headline slot[name=content]::slotted(*){padding-top:8px}.container{border-radius:inherit;display:flex;flex-direction:column;flex-grow:1;overflow:hidden;position:relative;transform-origin:top}.container::before{background:var(--md-dialog-container-color, var(--md-sys-color-surface-container-high, #ece6f0));border-radius:inherit;content:"";inset:0;position:absolute}.scroller{display:flex;flex:1;flex-direction:column;overflow:hidden;z-index:1}.scrollable .scroller{overflow-y:scroll}.content{color:var(--md-dialog-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));font-family:var(--md-dialog-supporting-text-font, var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto)));font-size:var(--md-dialog-supporting-text-size, var(--md-sys-typescale-body-medium-size, 0.875rem));line-height:var(--md-dialog-supporting-text-line-height, var(--md-sys-typescale-body-medium-line-height, 1.25rem));flex:1;font-weight:var(--md-dialog-supporting-text-weight, var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400)));height:min-content;position:relative}slot[name=content]::slotted(*){box-sizing:border-box;padding:24px}.anchor{position:absolute}.top.anchor{top:0}.bottom.anchor{bottom:0}.actions{position:relative}slot[name=actions]::slotted(*){box-sizing:border-box;display:flex;gap:8px;justify-content:flex-end;padding:16px 24px 24px}.has-actions slot[name=content]::slotted(*){padding-bottom:8px}md-divider{display:none;position:absolute}.has-headline.show-top-divider .headline md-divider,.has-actions.show-bottom-divider .actions md-divider{display:flex}.headline md-divider{bottom:0}.actions md-divider{top:0}@media(forced-colors: active){dialog{outline:2px solid WindowText}}
`;ai.styleSheet;var oi=class extends H{};oi.styles=[ai],oi=S([v(`md-dialog`)],oi);function si(e){let t=new MouseEvent(`click`,{bubbles:!0});return e.dispatchEvent(t),t}function ci(e){return e.currentTarget!==e.target||e.composedPath()[0]!==e.target||e.target.disabled?!1:!li(e)}function li(e){let t=ui;return t&&(e.preventDefault(),e.stopImmediatePropagation()),di(),t}var ui=!1;async function di(){ui=!0,await null,ui=!1}var fi=Ft(Yt(Jt(Gt(_)))),U=class extends fi{constructor(){super(),this.softDisabled=!1,this.href=``,this.download=``,this.target=``,this.trailingIcon=!1,this.hasIcon=!1,this.addEventListener(`click`,this.handleClick.bind(this))}focus(){this.buttonElement?.focus()}blur(){this.buttonElement?.blur()}render(){let e=this.disabled||this.softDisabled,t=this.href?this.renderLink():this.renderButton(),n=this.href?`link`:`button`;return m`
      ${this.renderElevationOrOutline?.()}
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${n}></md-focus-ring>
      <md-ripple
        part="ripple"
        for=${n}
        ?disabled="${e}"></md-ripple>
      ${t}
    `}renderButton(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:n}=this;return m`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-disabled=${this.softDisabled||g}
      aria-label="${e||g}"
      aria-haspopup="${t||g}"
      aria-expanded="${n||g}">
      ${this.renderContent()}
    </button>`}renderLink(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:n}=this;return m`<a
      id="link"
      class="button"
      aria-label="${e||g}"
      aria-haspopup="${t||g}"
      aria-expanded="${n||g}"
      aria-disabled=${this.disabled||this.softDisabled||g}
      tabindex="${this.disabled&&!this.softDisabled?-1:g}"
      href=${this.href}
      download=${this.download||g}
      target=${this.target||g}
      >${this.renderContent()}
    </a>`}renderContent(){let e=m`<slot
      name="icon"
      @slotchange="${this.handleSlotChange}"></slot>`;return m`
      <span class="touch"></span>
      ${this.trailingIcon?g:e}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?e:g}
    `}handleClick(e){this.softDisabled||this.disabled&&this.href?(e.stopImmediatePropagation(),e.preventDefault()):ci(e)&&this.buttonElement&&(this.focus(),si(this.buttonElement))}handleSlotChange(){this.hasIcon=this.assignedIcons.length>0}};U.shadowRootOptions={mode:`open`,delegatesFocus:!0},S([y({type:Boolean,attribute:`soft-disabled`,reflect:!0})],U.prototype,`softDisabled`,void 0),S([y()],U.prototype,`href`,void 0),S([y()],U.prototype,`download`,void 0),S([y()],U.prototype,`target`,void 0),S([y({type:Boolean,attribute:`trailing-icon`,reflect:!0})],U.prototype,`trailingIcon`,void 0),S([y({type:Boolean,attribute:`has-icon`,reflect:!0})],U.prototype,`hasIcon`,void 0),S([x(`.button`)],U.prototype,`buttonElement`,void 0),S([Qe({slot:`icon`,flatten:!0})],U.prototype,`assignedIcons`,void 0);var pi=class extends U{renderElevationOrOutline(){return m`<md-elevation part="elevation"></md-elevation>`}},mi=o`:host{--_container-color: var(--md-filled-button-container-color, var(--md-sys-color-primary, #6750a4));--_container-elevation: var(--md-filled-button-container-elevation, 0);--_container-height: var(--md-filled-button-container-height, 40px);--_container-shadow-color: var(--md-filled-button-container-shadow-color, var(--md-sys-color-shadow, #000));--_disabled-container-color: var(--md-filled-button-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-container-elevation: var(--md-filled-button-disabled-container-elevation, 0);--_disabled-container-opacity: var(--md-filled-button-disabled-container-opacity, 0.12);--_disabled-label-text-color: var(--md-filled-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-filled-button-disabled-label-text-opacity, 0.38);--_focus-container-elevation: var(--md-filled-button-focus-container-elevation, 0);--_focus-label-text-color: var(--md-filled-button-focus-label-text-color, var(--md-sys-color-on-primary, #fff));--_hover-container-elevation: var(--md-filled-button-hover-container-elevation, 1);--_hover-label-text-color: var(--md-filled-button-hover-label-text-color, var(--md-sys-color-on-primary, #fff));--_hover-state-layer-color: var(--md-filled-button-hover-state-layer-color, var(--md-sys-color-on-primary, #fff));--_hover-state-layer-opacity: var(--md-filled-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-filled-button-label-text-color, var(--md-sys-color-on-primary, #fff));--_label-text-font: var(--md-filled-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-filled-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-filled-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-filled-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-container-elevation: var(--md-filled-button-pressed-container-elevation, 0);--_pressed-label-text-color: var(--md-filled-button-pressed-label-text-color, var(--md-sys-color-on-primary, #fff));--_pressed-state-layer-color: var(--md-filled-button-pressed-state-layer-color, var(--md-sys-color-on-primary, #fff));--_pressed-state-layer-opacity: var(--md-filled-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-filled-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-filled-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-filled-button-focus-icon-color, var(--md-sys-color-on-primary, #fff));--_hover-icon-color: var(--md-filled-button-hover-icon-color, var(--md-sys-color-on-primary, #fff));--_icon-color: var(--md-filled-button-icon-color, var(--md-sys-color-on-primary, #fff));--_icon-size: var(--md-filled-button-icon-size, 18px);--_pressed-icon-color: var(--md-filled-button-pressed-icon-color, var(--md-sys-color-on-primary, #fff));--_container-shape-start-start: var(--md-filled-button-container-shape-start-start, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-filled-button-container-shape-start-end, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-filled-button-container-shape-end-end, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-filled-button-container-shape-end-start, var(--md-filled-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-filled-button-leading-space, 24px);--_trailing-space: var(--md-filled-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-filled-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-filled-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-filled-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-filled-button-with-trailing-icon-trailing-space, 16px)}
`;mi.styleSheet;var hi=o`md-elevation{transition-duration:280ms}:host(:is([disabled],[soft-disabled])) md-elevation{transition:none}md-elevation{--md-elevation-level: var(--_container-elevation);--md-elevation-shadow-color: var(--_container-shadow-color)}:host(:focus-within) md-elevation{--md-elevation-level: var(--_focus-container-elevation)}:host(:hover) md-elevation{--md-elevation-level: var(--_hover-container-elevation)}:host(:active) md-elevation{--md-elevation-level: var(--_pressed-container-elevation)}:host(:is([disabled],[soft-disabled])) md-elevation{--md-elevation-level: var(--_disabled-container-elevation)}
`;hi.styleSheet;var gi=o`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);box-sizing:border-box;cursor:pointer;display:inline-flex;gap:8px;min-height:var(--_container-height);outline:none;padding-block:calc((var(--_container-height) - max(var(--_label-text-line-height),var(--_icon-size)))/2);padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space);place-content:center;place-items:center;position:relative;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);text-overflow:ellipsis;text-wrap:nowrap;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0);vertical-align:top;--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}:host(:is([disabled],[soft-disabled])){cursor:default;pointer-events:none}.button{border-radius:inherit;cursor:inherit;display:inline-flex;align-items:center;justify-content:center;border:none;outline:none;-webkit-appearance:none;vertical-align:middle;background:rgba(0,0,0,0);text-decoration:none;min-width:calc(64px - var(--_leading-space) - var(--_trailing-space));width:100%;z-index:0;height:100%;font:inherit;color:var(--_label-text-color);padding:0;gap:inherit;text-transform:inherit}.button::-moz-focus-inner{padding:0;border:0}:host(:hover) .button{color:var(--_hover-label-text-color)}:host(:focus-within) .button{color:var(--_focus-label-text-color)}:host(:active) .button{color:var(--_pressed-label-text-color)}.background{background:var(--_container-color);border-radius:inherit;inset:0;position:absolute}.label{overflow:hidden}:is(.button,.label,.label slot),.label ::slotted(*){text-overflow:inherit}:host(:is([disabled],[soft-disabled])) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}:host(:is([disabled],[soft-disabled])) .background{background:var(--_disabled-container-color);opacity:var(--_disabled-container-opacity)}@media(forced-colors: active){.background{border:1px solid CanvasText}:host(:is([disabled],[soft-disabled])){--_disabled-icon-color: GrayText;--_disabled-icon-opacity: 1;--_disabled-container-opacity: 1;--_disabled-label-text-color: GrayText;--_disabled-label-text-opacity: 1}}:host([has-icon]:not([trailing-icon])){padding-inline-start:var(--_with-leading-icon-leading-space);padding-inline-end:var(--_with-leading-icon-trailing-space)}:host([has-icon][trailing-icon]){padding-inline-start:var(--_with-trailing-icon-leading-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}::slotted([slot=icon]){display:inline-flex;position:relative;writing-mode:horizontal-tb;fill:currentColor;flex-shrink:0;color:var(--_icon-color);font-size:var(--_icon-size);inline-size:var(--_icon-size);block-size:var(--_icon-size)}:host(:hover) ::slotted([slot=icon]){color:var(--_hover-icon-color)}:host(:focus-within) ::slotted([slot=icon]){color:var(--_focus-icon-color)}:host(:active) ::slotted([slot=icon]){color:var(--_pressed-icon-color)}:host(:is([disabled],[soft-disabled])) ::slotted([slot=icon]){color:var(--_disabled-icon-color);opacity:var(--_disabled-icon-opacity)}.touch{position:absolute;top:50%;height:max(48px,100%);left:0;right:0;transform:translateY(-50%)}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}:host([touch-target=none]) .touch{display:none}
`;gi.styleSheet;var _i=class extends pi{};_i.styles=[gi,hi,mi],_i=S([v(`md-filled-button`)],_i);var vi=class extends U{renderElevationOrOutline(){return m`<md-elevation part="elevation"></md-elevation>`}},yi=o`:host{--_container-color: var(--md-filled-tonal-button-container-color, var(--md-sys-color-secondary-container, #e8def8));--_container-elevation: var(--md-filled-tonal-button-container-elevation, 0);--_container-height: var(--md-filled-tonal-button-container-height, 40px);--_container-shadow-color: var(--md-filled-tonal-button-container-shadow-color, var(--md-sys-color-shadow, #000));--_disabled-container-color: var(--md-filled-tonal-button-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-container-elevation: var(--md-filled-tonal-button-disabled-container-elevation, 0);--_disabled-container-opacity: var(--md-filled-tonal-button-disabled-container-opacity, 0.12);--_disabled-label-text-color: var(--md-filled-tonal-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-filled-tonal-button-disabled-label-text-opacity, 0.38);--_focus-container-elevation: var(--md-filled-tonal-button-focus-container-elevation, 0);--_focus-label-text-color: var(--md-filled-tonal-button-focus-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-container-elevation: var(--md-filled-tonal-button-hover-container-elevation, 1);--_hover-label-text-color: var(--md-filled-tonal-button-hover-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-state-layer-color: var(--md-filled-tonal-button-hover-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-state-layer-opacity: var(--md-filled-tonal-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-filled-tonal-button-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_label-text-font: var(--md-filled-tonal-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-filled-tonal-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-filled-tonal-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-filled-tonal-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-container-elevation: var(--md-filled-tonal-button-pressed-container-elevation, 0);--_pressed-label-text-color: var(--md-filled-tonal-button-pressed-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_pressed-state-layer-color: var(--md-filled-tonal-button-pressed-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_pressed-state-layer-opacity: var(--md-filled-tonal-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-filled-tonal-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-filled-tonal-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-filled-tonal-button-focus-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_hover-icon-color: var(--md-filled-tonal-button-hover-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_icon-color: var(--md-filled-tonal-button-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_icon-size: var(--md-filled-tonal-button-icon-size, 18px);--_pressed-icon-color: var(--md-filled-tonal-button-pressed-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_container-shape-start-start: var(--md-filled-tonal-button-container-shape-start-start, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-filled-tonal-button-container-shape-start-end, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-filled-tonal-button-container-shape-end-end, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-filled-tonal-button-container-shape-end-start, var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-filled-tonal-button-leading-space, 24px);--_trailing-space: var(--md-filled-tonal-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-filled-tonal-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-filled-tonal-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-filled-tonal-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-filled-tonal-button-with-trailing-icon-trailing-space, 16px)}
`;yi.styleSheet;var bi=class extends vi{};bi.styles=[gi,hi,yi],bi=S([v(`md-filled-tonal-button`)],bi);var xi=class extends U{renderElevationOrOutline(){return m`<div class="outline"></div>`}},Si=o`:host{--_container-height: var(--md-outlined-button-container-height, 40px);--_disabled-label-text-color: var(--md-outlined-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);--_focus-label-text-color: var(--md-outlined-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-outlined-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-outlined-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-outlined-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-outlined-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-outlined-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-outlined-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-button-outline-width, 1px);--_pressed-label-text-color: var(--md-outlined-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));--_pressed-state-layer-color: var(--md-outlined-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-outlined-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-outlined-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-outlined-button-icon-size, 18px);--_pressed-icon-color: var(--md-outlined-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-outlined-button-container-shape-start-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-outlined-button-container-shape-start-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-outlined-button-container-shape-end-end, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-outlined-button-container-shape-end-start, var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-outlined-button-leading-space, 24px);--_trailing-space: var(--md-outlined-button-trailing-space, 24px);--_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);--_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);--_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);--_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}.outline{inset:0;border-style:solid;position:absolute;box-sizing:border-box;border-color:var(--_outline-color);border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end)}:host(:active) .outline{border-color:var(--_pressed-outline-color)}:host(:is([disabled],[soft-disabled])) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}@media(forced-colors: active){:host(:is([disabled],[soft-disabled])) .background{border-color:GrayText}:host(:is([disabled],[soft-disabled])) .outline{opacity:1}}.outline,md-ripple{border-width:var(--_outline-width)}md-ripple{inline-size:calc(100% - 2*var(--_outline-width));block-size:calc(100% - 2*var(--_outline-width));border-style:solid;border-color:rgba(0,0,0,0)}
`;Si.styleSheet;var Ci=class extends xi{};Ci.styles=[gi,Si],Ci=S([v(`md-outlined-button`)],Ci);var wi=class extends U{},Ti=o`:host{--_container-height: var(--md-text-button-container-height, 40px);--_disabled-label-text-color: var(--md-text-button-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-text-button-disabled-label-text-opacity, 0.38);--_focus-label-text-color: var(--md-text-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-label-text-color: var(--md-text-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-color: var(--md-text-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--_hover-state-layer-opacity: var(--md-text-button-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-text-button-label-text-color, var(--md-sys-color-primary, #6750a4));--_label-text-font: var(--md-text-button-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-text-button-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-text-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-text-button-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_pressed-label-text-color: var(--md-text-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-color: var(--md-text-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--_pressed-state-layer-opacity: var(--md-text-button-pressed-state-layer-opacity, 0.12);--_disabled-icon-color: var(--md-text-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-icon-opacity: var(--md-text-button-disabled-icon-opacity, 0.38);--_focus-icon-color: var(--md-text-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-icon-color: var(--md-text-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-color: var(--md-text-button-icon-color, var(--md-sys-color-primary, #6750a4));--_icon-size: var(--md-text-button-icon-size, 18px);--_pressed-icon-color: var(--md-text-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));--_container-shape-start-start: var(--md-text-button-container-shape-start-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-start-end: var(--md-text-button-container-shape-start-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-end: var(--md-text-button-container-shape-end-end, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_container-shape-end-start: var(--md-text-button-container-shape-end-start, var(--md-text-button-container-shape, var(--md-sys-shape-corner-full, 9999px)));--_leading-space: var(--md-text-button-leading-space, 12px);--_trailing-space: var(--md-text-button-trailing-space, 12px);--_with-leading-icon-leading-space: var(--md-text-button-with-leading-icon-leading-space, 12px);--_with-leading-icon-trailing-space: var(--md-text-button-with-leading-icon-trailing-space, 16px);--_with-trailing-icon-leading-space: var(--md-text-button-with-trailing-icon-leading-space, 16px);--_with-trailing-icon-trailing-space: var(--md-text-button-with-trailing-icon-trailing-space, 12px);--_container-color: none;--_disabled-container-color: none;--_disabled-container-opacity: 0}
`;Ti.styleSheet;var Ei=class extends wi{};Ei.styles=[gi,Ti],Ei=S([v(`md-text-button`)],Ei);var W=class extends _{constructor(){super(...arguments),this.disabled=!1,this.error=!1,this.focused=!1,this.label=``,this.noAsterisk=!1,this.populated=!1,this.required=!1,this.resizable=!1,this.supportingText=``,this.errorText=``,this.count=-1,this.max=-1,this.hasStart=!1,this.hasEnd=!1,this.isAnimating=!1,this.refreshErrorAlert=!1,this.disableTransitions=!1}get counterText(){let e=this.count??-1,t=this.max??-1;return e<0||t<=0?``:`${e} / ${t}`}get supportingOrErrorText(){return this.error&&this.errorText?this.errorText:this.supportingText}reannounceError(){this.refreshErrorAlert=!0}update(e){e.has(`disabled`)&&e.get(`disabled`)!==void 0&&(this.disableTransitions=!0),this.disabled&&this.focused&&(e.set(`focused`,!0),this.focused=!1),this.animateLabelIfNeeded({wasFocused:e.get(`focused`),wasPopulated:e.get(`populated`)}),super.update(e)}render(){let e=this.renderLabel(!0),t=this.renderLabel(!1),n=this.renderOutline?.(e);return m`
      <div class="field ${C({disabled:this.disabled,"disable-transitions":this.disableTransitions,error:this.error&&!this.disabled,focused:this.focused,"with-start":this.hasStart,"with-end":this.hasEnd,populated:this.populated,resizable:this.resizable,required:this.required,"no-label":!this.label})}">
        <div class="container-overflow">
          ${this.renderBackground?.()}
          <slot name="container"></slot>
          ${this.renderStateLayer?.()} ${this.renderIndicator?.()} ${n}
          <div class="container">
            <div class="start">
              <slot name="start"></slot>
            </div>
            <div class="middle">
              <div class="label-wrapper">
                ${t} ${n?g:e}
              </div>
              <div class="content">
                <slot></slot>
              </div>
            </div>
            <div class="end">
              <slot name="end"></slot>
            </div>
          </div>
        </div>
        ${this.renderSupportingText()}
      </div>
    `}updated(e){(e.has(`supportingText`)||e.has(`errorText`)||e.has(`count`)||e.has(`max`))&&this.updateSlottedAriaDescribedBy(),this.refreshErrorAlert&&requestAnimationFrame(()=>{this.refreshErrorAlert=!1}),this.disableTransitions&&requestAnimationFrame(()=>{this.disableTransitions=!1})}renderSupportingText(){let{supportingOrErrorText:e,counterText:t}=this;if(!e&&!t)return g;let n=m`<span>${e}</span>`,r=t?m`<span class="counter">${t}</span>`:g;return m`
      <div class="supporting-text" role=${this.error&&this.errorText&&!this.refreshErrorAlert?`alert`:g}>${n}${r}</div>
      <slot
        name="aria-describedby"
        @slotchange=${this.updateSlottedAriaDescribedBy}></slot>
    `}updateSlottedAriaDescribedBy(){for(let e of this.slottedAriaDescribedBy)Ge(m`${this.supportingOrErrorText} ${this.counterText}`,e),e.setAttribute(`hidden`,``)}renderLabel(e){if(!this.label)return g;let t;t=e?this.focused||this.populated||this.isAnimating:!this.focused&&!this.populated&&!this.isAnimating;let n={hidden:!t,floating:e,resting:!e},r=`${this.label}${this.required&&!this.noAsterisk?`*`:``}`;return m`
      <span class="label ${C(n)}" aria-hidden=${!t}
        >${r}</span
      >
    `}animateLabelIfNeeded({wasFocused:e,wasPopulated:t}){if(!this.label||(e??=this.focused,t??=this.populated,(e||t)===(this.focused||this.populated)))return;let n=this.getLabelKeyframes();n.length&&(this.isAnimating=!0,this.labelAnimation?.cancel(),this.labelAnimation=this.floatingLabelEl?.animate(n,{duration:150,easing:ut.STANDARD}),this.labelAnimation?.addEventListener(`finish`,()=>{this.isAnimating=!1}))}getLabelKeyframes(){let{floatingLabelEl:e,restingLabelEl:t}=this;if(!e||!t)return[];let{x:n,y:r,height:i}=e.getBoundingClientRect(),{x:a,y:o,height:s}=t.getBoundingClientRect(),c=e.scrollWidth,l=t.scrollWidth;if(c===0||l===0)return[];let u=l/c,d=`translateX(${a-n}px) translateY(${o-r+Math.round((s-i*u)/2)}px) scale(${u})`,f=`translateX(0) translateY(0) scale(1)`,ee=t.clientWidth,te=l>ee?`${ee/u}px`:``;return this.focused||this.populated?[{transform:d,width:te},{transform:f,width:te}]:[{transform:f,width:te},{transform:d,width:te}]}getSurfacePositionClientRect(){return this.containerEl.getBoundingClientRect()}};S([y({type:Boolean})],W.prototype,`disabled`,void 0),S([y({type:Boolean})],W.prototype,`error`,void 0),S([y({type:Boolean})],W.prototype,`focused`,void 0),S([y()],W.prototype,`label`,void 0),S([y({type:Boolean,attribute:`no-asterisk`})],W.prototype,`noAsterisk`,void 0),S([y({type:Boolean})],W.prototype,`populated`,void 0),S([y({type:Boolean})],W.prototype,`required`,void 0),S([y({type:Boolean})],W.prototype,`resizable`,void 0),S([y({attribute:`supporting-text`})],W.prototype,`supportingText`,void 0),S([y({attribute:`error-text`})],W.prototype,`errorText`,void 0),S([y({type:Number})],W.prototype,`count`,void 0),S([y({type:Number})],W.prototype,`max`,void 0),S([y({type:Boolean,attribute:`has-start`})],W.prototype,`hasStart`,void 0),S([y({type:Boolean,attribute:`has-end`})],W.prototype,`hasEnd`,void 0),S([Qe({slot:`aria-describedby`})],W.prototype,`slottedAriaDescribedBy`,void 0),S([b()],W.prototype,`isAnimating`,void 0),S([b()],W.prototype,`refreshErrorAlert`,void 0),S([b()],W.prototype,`disableTransitions`,void 0),S([x(`.label.floating`)],W.prototype,`floatingLabelEl`,void 0),S([x(`.label.resting`)],W.prototype,`restingLabelEl`,void 0),S([x(`.container`)],W.prototype,`containerEl`,void 0);var Di=class extends W{renderOutline(e){return m`
      <div class="outline">
        <div class="outline-start"></div>
        <div class="outline-notch">
          <div class="outline-panel-inactive"></div>
          <div class="outline-panel-active"></div>
          <div class="outline-label">${e}</div>
        </div>
        <div class="outline-end"></div>
      </div>
    `}},Oi=o`@layer styles{:host{--_bottom-space: var(--md-outlined-field-bottom-space, 16px);--_content-color: var(--md-outlined-field-content-color, var(--md-sys-color-on-surface, #1d1b20));--_content-font: var(--md-outlined-field-content-font, var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto)));--_content-line-height: var(--md-outlined-field-content-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));--_content-size: var(--md-outlined-field-content-size, var(--md-sys-typescale-body-large-size, 1rem));--_content-space: var(--md-outlined-field-content-space, 16px);--_content-weight: var(--md-outlined-field-content-weight, var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)));--_disabled-content-color: var(--md-outlined-field-disabled-content-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-content-opacity: var(--md-outlined-field-disabled-content-opacity, 0.38);--_disabled-label-text-color: var(--md-outlined-field-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-field-disabled-label-text-opacity, 0.38);--_disabled-leading-content-color: var(--md-outlined-field-disabled-leading-content-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-leading-content-opacity: var(--md-outlined-field-disabled-leading-content-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-field-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-field-disabled-outline-opacity, 0.12);--_disabled-outline-width: var(--md-outlined-field-disabled-outline-width, 1px);--_disabled-supporting-text-color: var(--md-outlined-field-disabled-supporting-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-supporting-text-opacity: var(--md-outlined-field-disabled-supporting-text-opacity, 0.38);--_disabled-trailing-content-color: var(--md-outlined-field-disabled-trailing-content-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-trailing-content-opacity: var(--md-outlined-field-disabled-trailing-content-opacity, 0.38);--_error-content-color: var(--md-outlined-field-error-content-color, var(--md-sys-color-on-surface, #1d1b20));--_error-focus-content-color: var(--md-outlined-field-error-focus-content-color, var(--md-sys-color-on-surface, #1d1b20));--_error-focus-label-text-color: var(--md-outlined-field-error-focus-label-text-color, var(--md-sys-color-error, #b3261e));--_error-focus-leading-content-color: var(--md-outlined-field-error-focus-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-focus-outline-color: var(--md-outlined-field-error-focus-outline-color, var(--md-sys-color-error, #b3261e));--_error-focus-supporting-text-color: var(--md-outlined-field-error-focus-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-focus-trailing-content-color: var(--md-outlined-field-error-focus-trailing-content-color, var(--md-sys-color-error, #b3261e));--_error-hover-content-color: var(--md-outlined-field-error-hover-content-color, var(--md-sys-color-on-surface, #1d1b20));--_error-hover-label-text-color: var(--md-outlined-field-error-hover-label-text-color, var(--md-sys-color-on-error-container, #410e0b));--_error-hover-leading-content-color: var(--md-outlined-field-error-hover-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-hover-outline-color: var(--md-outlined-field-error-hover-outline-color, var(--md-sys-color-on-error-container, #410e0b));--_error-hover-supporting-text-color: var(--md-outlined-field-error-hover-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-hover-trailing-content-color: var(--md-outlined-field-error-hover-trailing-content-color, var(--md-sys-color-on-error-container, #410e0b));--_error-label-text-color: var(--md-outlined-field-error-label-text-color, var(--md-sys-color-error, #b3261e));--_error-leading-content-color: var(--md-outlined-field-error-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-outline-color: var(--md-outlined-field-error-outline-color, var(--md-sys-color-error, #b3261e));--_error-supporting-text-color: var(--md-outlined-field-error-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-trailing-content-color: var(--md-outlined-field-error-trailing-content-color, var(--md-sys-color-error, #b3261e));--_focus-content-color: var(--md-outlined-field-focus-content-color, var(--md-sys-color-on-surface, #1d1b20));--_focus-label-text-color: var(--md-outlined-field-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_focus-leading-content-color: var(--md-outlined-field-focus-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_focus-outline-color: var(--md-outlined-field-focus-outline-color, var(--md-sys-color-primary, #6750a4));--_focus-outline-width: var(--md-outlined-field-focus-outline-width, 3px);--_focus-supporting-text-color: var(--md-outlined-field-focus-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_focus-trailing-content-color: var(--md-outlined-field-focus-trailing-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-content-color: var(--md-outlined-field-hover-content-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-label-text-color: var(--md-outlined-field-hover-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-leading-content-color: var(--md-outlined-field-hover-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-outline-color: var(--md-outlined-field-hover-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-outline-width: var(--md-outlined-field-hover-outline-width, 1px);--_hover-supporting-text-color: var(--md-outlined-field-hover-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-trailing-content-color: var(--md-outlined-field-hover-trailing-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_label-text-color: var(--md-outlined-field-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_label-text-font: var(--md-outlined-field-label-text-font, var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-field-label-text-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));--_label-text-padding-bottom: var(--md-outlined-field-label-text-padding-bottom, 8px);--_label-text-populated-line-height: var(--md-outlined-field-label-text-populated-line-height, var(--md-sys-typescale-body-small-line-height, 1rem));--_label-text-populated-size: var(--md-outlined-field-label-text-populated-size, var(--md-sys-typescale-body-small-size, 0.75rem));--_label-text-size: var(--md-outlined-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));--_label-text-weight: var(--md-outlined-field-label-text-weight, var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)));--_leading-content-color: var(--md-outlined-field-leading-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_leading-space: var(--md-outlined-field-leading-space, 16px);--_outline-color: var(--md-outlined-field-outline-color, var(--md-sys-color-outline, #79747e));--_outline-label-padding: var(--md-outlined-field-outline-label-padding, 4px);--_outline-width: var(--md-outlined-field-outline-width, 1px);--_supporting-text-color: var(--md-outlined-field-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_supporting-text-font: var(--md-outlined-field-supporting-text-font, var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto)));--_supporting-text-leading-space: var(--md-outlined-field-supporting-text-leading-space, 16px);--_supporting-text-line-height: var(--md-outlined-field-supporting-text-line-height, var(--md-sys-typescale-body-small-line-height, 1rem));--_supporting-text-size: var(--md-outlined-field-supporting-text-size, var(--md-sys-typescale-body-small-size, 0.75rem));--_supporting-text-top-space: var(--md-outlined-field-supporting-text-top-space, 4px);--_supporting-text-trailing-space: var(--md-outlined-field-supporting-text-trailing-space, 16px);--_supporting-text-weight: var(--md-outlined-field-supporting-text-weight, var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400)));--_top-space: var(--md-outlined-field-top-space, 16px);--_trailing-content-color: var(--md-outlined-field-trailing-content-color, var(--md-sys-color-on-surface-variant, #49454f));--_trailing-space: var(--md-outlined-field-trailing-space, 16px);--_with-leading-content-leading-space: var(--md-outlined-field-with-leading-content-leading-space, 12px);--_with-trailing-content-trailing-space: var(--md-outlined-field-with-trailing-content-trailing-space, 12px);--_container-shape-start-start: var(--md-outlined-field-container-shape-start-start, var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-start-end: var(--md-outlined-field-container-shape-start-end, var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-end-end: var(--md-outlined-field-container-shape-end-end, var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-end-start: var(--md-outlined-field-container-shape-end-start, var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)))}.outline{border-color:var(--_outline-color);border-radius:inherit;display:flex;pointer-events:none;height:100%;position:absolute;width:100%;z-index:1}.outline-start::before,.outline-start::after,.outline-panel-inactive::before,.outline-panel-inactive::after,.outline-panel-active::before,.outline-panel-active::after,.outline-end::before,.outline-end::after{border:inherit;content:"";inset:0;position:absolute}.outline-start,.outline-end{border:inherit;border-radius:inherit;box-sizing:border-box;position:relative}.outline-start::before,.outline-start::after,.outline-end::before,.outline-end::after{border-bottom-style:solid;border-top-style:solid}.outline-start::after,.outline-end::after{opacity:0;transition:opacity 150ms cubic-bezier(0.2, 0, 0, 1)}.focused .outline-start::after,.focused .outline-end::after{opacity:1}.outline-start::before,.outline-start::after{border-inline-start-style:solid;border-inline-end-style:none;border-start-start-radius:inherit;border-start-end-radius:0;border-end-start-radius:inherit;border-end-end-radius:0;margin-inline-end:var(--_outline-label-padding)}.outline-end{flex-grow:1;margin-inline-start:calc(-1*var(--_outline-label-padding))}.outline-end::before,.outline-end::after{border-inline-start-style:none;border-inline-end-style:solid;border-start-start-radius:0;border-start-end-radius:inherit;border-end-start-radius:0;border-end-end-radius:inherit}.outline-notch{align-items:flex-start;border:inherit;display:flex;margin-inline-start:calc(-1*var(--_outline-label-padding));margin-inline-end:var(--_outline-label-padding);max-width:calc(100% - var(--_leading-space) - var(--_trailing-space));padding:0 var(--_outline-label-padding);position:relative}.no-label .outline-notch{display:none}.outline-panel-inactive,.outline-panel-active{border:inherit;border-bottom-style:solid;inset:0;position:absolute}.outline-panel-inactive::before,.outline-panel-inactive::after,.outline-panel-active::before,.outline-panel-active::after{border-top-style:solid;border-bottom:none;bottom:auto;transform:scaleX(1);transition:transform 150ms cubic-bezier(0.2, 0, 0, 1)}.outline-panel-inactive::before,.outline-panel-active::before{right:50%;transform-origin:top left}.outline-panel-inactive::after,.outline-panel-active::after{left:50%;transform-origin:top right}.populated .outline-panel-inactive::before,.populated .outline-panel-inactive::after,.populated .outline-panel-active::before,.populated .outline-panel-active::after,.focused .outline-panel-inactive::before,.focused .outline-panel-inactive::after,.focused .outline-panel-active::before,.focused .outline-panel-active::after{transform:scaleX(0)}.outline-panel-active{opacity:0;transition:opacity 150ms cubic-bezier(0.2, 0, 0, 1)}.focused .outline-panel-active{opacity:1}.outline-label{display:flex;max-width:100%;transform:translateY(calc(-100% + var(--_label-text-padding-bottom)))}.outline-start,.field:not(.with-start) .content ::slotted(*){padding-inline-start:max(var(--_leading-space),max(var(--_container-shape-start-start),var(--_container-shape-end-start)) + var(--_outline-label-padding))}.field:not(.with-start) .label-wrapper{margin-inline-start:max(var(--_leading-space),max(var(--_container-shape-start-start),var(--_container-shape-end-start)) + var(--_outline-label-padding))}.field:not(.with-end) .content ::slotted(*){padding-inline-end:max(var(--_trailing-space),max(var(--_container-shape-start-end),var(--_container-shape-end-end)))}.field:not(.with-end) .label-wrapper{margin-inline-end:max(var(--_trailing-space),max(var(--_container-shape-start-end),var(--_container-shape-end-end)))}.outline-start::before,.outline-end::before,.outline-panel-inactive,.outline-panel-inactive::before,.outline-panel-inactive::after{border-width:var(--_outline-width)}:hover .outline{border-color:var(--_hover-outline-color);color:var(--_hover-outline-color)}:hover .outline-start::before,:hover .outline-end::before,:hover .outline-panel-inactive,:hover .outline-panel-inactive::before,:hover .outline-panel-inactive::after{border-width:var(--_hover-outline-width)}.focused .outline{border-color:var(--_focus-outline-color);color:var(--_focus-outline-color)}.outline-start::after,.outline-end::after,.outline-panel-active,.outline-panel-active::before,.outline-panel-active::after{border-width:var(--_focus-outline-width)}.disabled .outline{border-color:var(--_disabled-outline-color);color:var(--_disabled-outline-color)}.disabled .outline-start,.disabled .outline-end,.disabled .outline-panel-inactive{opacity:var(--_disabled-outline-opacity)}.disabled .outline-start::before,.disabled .outline-end::before,.disabled .outline-panel-inactive,.disabled .outline-panel-inactive::before,.disabled .outline-panel-inactive::after{border-width:var(--_disabled-outline-width)}.error .outline{border-color:var(--_error-outline-color);color:var(--_error-outline-color)}.error:hover .outline{border-color:var(--_error-hover-outline-color);color:var(--_error-hover-outline-color)}.error.focused .outline{border-color:var(--_error-focus-outline-color);color:var(--_error-focus-outline-color)}.resizable .container{bottom:var(--_focus-outline-width);inset-inline-end:var(--_focus-outline-width);clip-path:inset(var(--_focus-outline-width) 0 0 var(--_focus-outline-width))}.resizable .container>*{top:var(--_focus-outline-width);inset-inline-start:var(--_focus-outline-width)}.resizable .container:dir(rtl){clip-path:inset(var(--_focus-outline-width) var(--_focus-outline-width) 0 0)}}@layer hcm{@media(forced-colors: active){.disabled .outline{border-color:GrayText;color:GrayText}.disabled :is(.outline-start,.outline-end,.outline-panel-inactive){opacity:1}}}
`;Oi.styleSheet;var ki=o`:host{display:inline-flex;resize:both}.field{display:flex;flex:1;flex-direction:column;writing-mode:horizontal-tb;max-width:100%}.container-overflow{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-end-radius:var(--_container-shape-end-end);border-end-start-radius:var(--_container-shape-end-start);display:flex;height:100%;position:relative}.container{align-items:center;border-radius:inherit;display:flex;flex:1;max-height:100%;min-height:100%;min-width:min-content;position:relative}.field,.container-overflow{resize:inherit}.resizable:not(.disabled) .container{resize:inherit;overflow:hidden}.disabled{pointer-events:none}slot[name=container]{border-radius:inherit}slot[name=container]::slotted(*){border-radius:inherit;inset:0;pointer-events:none;position:absolute}@layer styles{.start,.middle,.end{display:flex;box-sizing:border-box;height:100%;position:relative}.start{color:var(--_leading-content-color)}.end{color:var(--_trailing-content-color)}.start,.end{align-items:center;justify-content:center}.with-start .start{margin-inline:var(--_with-leading-content-leading-space) var(--_content-space)}.with-end .end{margin-inline:var(--_content-space) var(--_with-trailing-content-trailing-space)}.middle{align-items:stretch;align-self:baseline;flex:1}.content{color:var(--_content-color);display:flex;flex:1;opacity:0;transition:opacity 83ms cubic-bezier(0.2, 0, 0, 1)}.no-label .content,.focused .content,.populated .content{opacity:1;transition-delay:67ms}:is(.disabled,.disable-transitions) .content{transition:none}.content ::slotted(*){all:unset;color:currentColor;font-family:var(--_content-font);font-size:var(--_content-size);line-height:var(--_content-line-height);font-weight:var(--_content-weight);width:100%;overflow-wrap:revert;white-space:revert}.content ::slotted(:not(textarea)){padding-top:var(--_top-space);padding-bottom:var(--_bottom-space)}.content ::slotted(textarea){margin-top:var(--_top-space);margin-bottom:var(--_bottom-space)}:hover .content{color:var(--_hover-content-color)}:hover .start{color:var(--_hover-leading-content-color)}:hover .end{color:var(--_hover-trailing-content-color)}.focused .content{color:var(--_focus-content-color)}.focused .start{color:var(--_focus-leading-content-color)}.focused .end{color:var(--_focus-trailing-content-color)}.disabled .content{color:var(--_disabled-content-color)}.disabled.no-label .content,.disabled.focused .content,.disabled.populated .content{opacity:var(--_disabled-content-opacity)}.disabled .start{color:var(--_disabled-leading-content-color);opacity:var(--_disabled-leading-content-opacity)}.disabled .end{color:var(--_disabled-trailing-content-color);opacity:var(--_disabled-trailing-content-opacity)}.error .content{color:var(--_error-content-color)}.error .start{color:var(--_error-leading-content-color)}.error .end{color:var(--_error-trailing-content-color)}.error:hover .content{color:var(--_error-hover-content-color)}.error:hover .start{color:var(--_error-hover-leading-content-color)}.error:hover .end{color:var(--_error-hover-trailing-content-color)}.error.focused .content{color:var(--_error-focus-content-color)}.error.focused .start{color:var(--_error-focus-leading-content-color)}.error.focused .end{color:var(--_error-focus-trailing-content-color)}}@layer hcm{@media(forced-colors: active){.disabled :is(.start,.content,.end){color:GrayText;opacity:1}}}@layer styles{.label{box-sizing:border-box;color:var(--_label-text-color);overflow:hidden;max-width:100%;text-overflow:ellipsis;white-space:nowrap;z-index:1;font-family:var(--_label-text-font);font-size:var(--_label-text-size);line-height:var(--_label-text-line-height);font-weight:var(--_label-text-weight);width:min-content}.label-wrapper{inset:0;pointer-events:none;position:absolute}.label.resting{position:absolute;top:var(--_top-space)}.label.floating{font-size:var(--_label-text-populated-size);line-height:var(--_label-text-populated-line-height);transform-origin:top left}.label.hidden{opacity:0}.no-label .label{display:none}.label-wrapper{inset:0;position:absolute;text-align:initial}:hover .label{color:var(--_hover-label-text-color)}.focused .label{color:var(--_focus-label-text-color)}.disabled .label{color:var(--_disabled-label-text-color)}.disabled .label:not(.hidden){opacity:var(--_disabled-label-text-opacity)}.error .label{color:var(--_error-label-text-color)}.error:hover .label{color:var(--_error-hover-label-text-color)}.error.focused .label{color:var(--_error-focus-label-text-color)}}@layer hcm{@media(forced-colors: active){.disabled .label:not(.hidden){color:GrayText;opacity:1}}}@layer styles{.supporting-text{color:var(--_supporting-text-color);display:flex;font-family:var(--_supporting-text-font);font-size:var(--_supporting-text-size);line-height:var(--_supporting-text-line-height);font-weight:var(--_supporting-text-weight);gap:16px;justify-content:space-between;padding-inline-start:var(--_supporting-text-leading-space);padding-inline-end:var(--_supporting-text-trailing-space);padding-top:var(--_supporting-text-top-space)}.supporting-text :nth-child(2){flex-shrink:0}:hover .supporting-text{color:var(--_hover-supporting-text-color)}.focus .supporting-text{color:var(--_focus-supporting-text-color)}.disabled .supporting-text{color:var(--_disabled-supporting-text-color);opacity:var(--_disabled-supporting-text-opacity)}.error .supporting-text{color:var(--_error-supporting-text-color)}.error:hover .supporting-text{color:var(--_error-hover-supporting-text-color)}.error.focus .supporting-text{color:var(--_error-focus-supporting-text-color)}}@layer hcm{@media(forced-colors: active){.disabled .supporting-text{color:GrayText;opacity:1}}}
`;ki.styleSheet;var Ai=class extends Di{};Ai.styles=[ki,Oi],Ai=S([v(`md-outlined-field`)],Ai);var ji=o`:host{--_caret-color: var(--md-outlined-text-field-caret-color, var(--md-sys-color-primary, #6750a4));--_disabled-input-text-color: var(--md-outlined-text-field-disabled-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-input-text-opacity: var(--md-outlined-text-field-disabled-input-text-opacity, 0.38);--_disabled-label-text-color: var(--md-outlined-text-field-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-outlined-text-field-disabled-label-text-opacity, 0.38);--_disabled-leading-icon-color: var(--md-outlined-text-field-disabled-leading-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-leading-icon-opacity: var(--md-outlined-text-field-disabled-leading-icon-opacity, 0.38);--_disabled-outline-color: var(--md-outlined-text-field-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-outlined-text-field-disabled-outline-opacity, 0.12);--_disabled-outline-width: var(--md-outlined-text-field-disabled-outline-width, 1px);--_disabled-supporting-text-color: var(--md-outlined-text-field-disabled-supporting-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-supporting-text-opacity: var(--md-outlined-text-field-disabled-supporting-text-opacity, 0.38);--_disabled-trailing-icon-color: var(--md-outlined-text-field-disabled-trailing-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-trailing-icon-opacity: var(--md-outlined-text-field-disabled-trailing-icon-opacity, 0.38);--_error-focus-caret-color: var(--md-outlined-text-field-error-focus-caret-color, var(--md-sys-color-error, #b3261e));--_error-focus-input-text-color: var(--md-outlined-text-field-error-focus-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_error-focus-label-text-color: var(--md-outlined-text-field-error-focus-label-text-color, var(--md-sys-color-error, #b3261e));--_error-focus-leading-icon-color: var(--md-outlined-text-field-error-focus-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-focus-outline-color: var(--md-outlined-text-field-error-focus-outline-color, var(--md-sys-color-error, #b3261e));--_error-focus-supporting-text-color: var(--md-outlined-text-field-error-focus-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-focus-trailing-icon-color: var(--md-outlined-text-field-error-focus-trailing-icon-color, var(--md-sys-color-error, #b3261e));--_error-hover-input-text-color: var(--md-outlined-text-field-error-hover-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_error-hover-label-text-color: var(--md-outlined-text-field-error-hover-label-text-color, var(--md-sys-color-on-error-container, #410e0b));--_error-hover-leading-icon-color: var(--md-outlined-text-field-error-hover-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-hover-outline-color: var(--md-outlined-text-field-error-hover-outline-color, var(--md-sys-color-on-error-container, #410e0b));--_error-hover-supporting-text-color: var(--md-outlined-text-field-error-hover-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-hover-trailing-icon-color: var(--md-outlined-text-field-error-hover-trailing-icon-color, var(--md-sys-color-on-error-container, #410e0b));--_error-input-text-color: var(--md-outlined-text-field-error-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_error-label-text-color: var(--md-outlined-text-field-error-label-text-color, var(--md-sys-color-error, #b3261e));--_error-leading-icon-color: var(--md-outlined-text-field-error-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_error-outline-color: var(--md-outlined-text-field-error-outline-color, var(--md-sys-color-error, #b3261e));--_error-supporting-text-color: var(--md-outlined-text-field-error-supporting-text-color, var(--md-sys-color-error, #b3261e));--_error-trailing-icon-color: var(--md-outlined-text-field-error-trailing-icon-color, var(--md-sys-color-error, #b3261e));--_focus-input-text-color: var(--md-outlined-text-field-focus-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_focus-label-text-color: var(--md-outlined-text-field-focus-label-text-color, var(--md-sys-color-primary, #6750a4));--_focus-leading-icon-color: var(--md-outlined-text-field-focus-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_focus-outline-color: var(--md-outlined-text-field-focus-outline-color, var(--md-sys-color-primary, #6750a4));--_focus-outline-width: var(--md-outlined-text-field-focus-outline-width, 3px);--_focus-supporting-text-color: var(--md-outlined-text-field-focus-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_focus-trailing-icon-color: var(--md-outlined-text-field-focus-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-input-text-color: var(--md-outlined-text-field-hover-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-label-text-color: var(--md-outlined-text-field-hover-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-leading-icon-color: var(--md-outlined-text-field-hover-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-outline-color: var(--md-outlined-text-field-hover-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_hover-outline-width: var(--md-outlined-text-field-hover-outline-width, 1px);--_hover-supporting-text-color: var(--md-outlined-text-field-hover-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-trailing-icon-color: var(--md-outlined-text-field-hover-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_input-text-color: var(--md-outlined-text-field-input-text-color, var(--md-sys-color-on-surface, #1d1b20));--_input-text-font: var(--md-outlined-text-field-input-text-font, var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto)));--_input-text-line-height: var(--md-outlined-text-field-input-text-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));--_input-text-placeholder-color: var(--md-outlined-text-field-input-text-placeholder-color, var(--md-sys-color-on-surface-variant, #49454f));--_input-text-prefix-color: var(--md-outlined-text-field-input-text-prefix-color, var(--md-sys-color-on-surface-variant, #49454f));--_input-text-size: var(--md-outlined-text-field-input-text-size, var(--md-sys-typescale-body-large-size, 1rem));--_input-text-suffix-color: var(--md-outlined-text-field-input-text-suffix-color, var(--md-sys-color-on-surface-variant, #49454f));--_input-text-weight: var(--md-outlined-text-field-input-text-weight, var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)));--_label-text-color: var(--md-outlined-text-field-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_label-text-font: var(--md-outlined-text-field-label-text-font, var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-outlined-text-field-label-text-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));--_label-text-populated-line-height: var(--md-outlined-text-field-label-text-populated-line-height, var(--md-sys-typescale-body-small-line-height, 1rem));--_label-text-populated-size: var(--md-outlined-text-field-label-text-populated-size, var(--md-sys-typescale-body-small-size, 0.75rem));--_label-text-size: var(--md-outlined-text-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));--_label-text-weight: var(--md-outlined-text-field-label-text-weight, var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)));--_leading-icon-color: var(--md-outlined-text-field-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_leading-icon-size: var(--md-outlined-text-field-leading-icon-size, 24px);--_outline-color: var(--md-outlined-text-field-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-outlined-text-field-outline-width, 1px);--_supporting-text-color: var(--md-outlined-text-field-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_supporting-text-font: var(--md-outlined-text-field-supporting-text-font, var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto)));--_supporting-text-line-height: var(--md-outlined-text-field-supporting-text-line-height, var(--md-sys-typescale-body-small-line-height, 1rem));--_supporting-text-size: var(--md-outlined-text-field-supporting-text-size, var(--md-sys-typescale-body-small-size, 0.75rem));--_supporting-text-weight: var(--md-outlined-text-field-supporting-text-weight, var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400)));--_trailing-icon-color: var(--md-outlined-text-field-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_trailing-icon-size: var(--md-outlined-text-field-trailing-icon-size, 24px);--_container-shape-start-start: var(--md-outlined-text-field-container-shape-start-start, var(--md-outlined-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-start-end: var(--md-outlined-text-field-container-shape-start-end, var(--md-outlined-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-end-end: var(--md-outlined-text-field-container-shape-end-end, var(--md-outlined-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_container-shape-end-start: var(--md-outlined-text-field-container-shape-end-start, var(--md-outlined-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px)));--_icon-input-space: var(--md-outlined-text-field-icon-input-space, 16px);--_leading-space: var(--md-outlined-text-field-leading-space, 16px);--_trailing-space: var(--md-outlined-text-field-trailing-space, 16px);--_top-space: var(--md-outlined-text-field-top-space, 16px);--_bottom-space: var(--md-outlined-text-field-bottom-space, 16px);--_input-text-prefix-trailing-space: var(--md-outlined-text-field-input-text-prefix-trailing-space, 2px);--_input-text-suffix-leading-space: var(--md-outlined-text-field-input-text-suffix-leading-space, 2px);--_focus-caret-color: var(--md-outlined-text-field-focus-caret-color, var(--md-sys-color-primary, #6750a4));--_with-leading-icon-leading-space: var(--md-outlined-text-field-with-leading-icon-leading-space, 12px);--_with-trailing-icon-trailing-space: var(--md-outlined-text-field-with-trailing-icon-trailing-space, 12px);--md-outlined-field-bottom-space: var(--_bottom-space);--md-outlined-field-container-shape-end-end: var(--_container-shape-end-end);--md-outlined-field-container-shape-end-start: var(--_container-shape-end-start);--md-outlined-field-container-shape-start-end: var(--_container-shape-start-end);--md-outlined-field-container-shape-start-start: var(--_container-shape-start-start);--md-outlined-field-content-color: var(--_input-text-color);--md-outlined-field-content-font: var(--_input-text-font);--md-outlined-field-content-line-height: var(--_input-text-line-height);--md-outlined-field-content-size: var(--_input-text-size);--md-outlined-field-content-space: var(--_icon-input-space);--md-outlined-field-content-weight: var(--_input-text-weight);--md-outlined-field-disabled-content-color: var(--_disabled-input-text-color);--md-outlined-field-disabled-content-opacity: var(--_disabled-input-text-opacity);--md-outlined-field-disabled-label-text-color: var(--_disabled-label-text-color);--md-outlined-field-disabled-label-text-opacity: var(--_disabled-label-text-opacity);--md-outlined-field-disabled-leading-content-color: var(--_disabled-leading-icon-color);--md-outlined-field-disabled-leading-content-opacity: var(--_disabled-leading-icon-opacity);--md-outlined-field-disabled-outline-color: var(--_disabled-outline-color);--md-outlined-field-disabled-outline-opacity: var(--_disabled-outline-opacity);--md-outlined-field-disabled-outline-width: var(--_disabled-outline-width);--md-outlined-field-disabled-supporting-text-color: var(--_disabled-supporting-text-color);--md-outlined-field-disabled-supporting-text-opacity: var(--_disabled-supporting-text-opacity);--md-outlined-field-disabled-trailing-content-color: var(--_disabled-trailing-icon-color);--md-outlined-field-disabled-trailing-content-opacity: var(--_disabled-trailing-icon-opacity);--md-outlined-field-error-content-color: var(--_error-input-text-color);--md-outlined-field-error-focus-content-color: var(--_error-focus-input-text-color);--md-outlined-field-error-focus-label-text-color: var(--_error-focus-label-text-color);--md-outlined-field-error-focus-leading-content-color: var(--_error-focus-leading-icon-color);--md-outlined-field-error-focus-outline-color: var(--_error-focus-outline-color);--md-outlined-field-error-focus-supporting-text-color: var(--_error-focus-supporting-text-color);--md-outlined-field-error-focus-trailing-content-color: var(--_error-focus-trailing-icon-color);--md-outlined-field-error-hover-content-color: var(--_error-hover-input-text-color);--md-outlined-field-error-hover-label-text-color: var(--_error-hover-label-text-color);--md-outlined-field-error-hover-leading-content-color: var(--_error-hover-leading-icon-color);--md-outlined-field-error-hover-outline-color: var(--_error-hover-outline-color);--md-outlined-field-error-hover-supporting-text-color: var(--_error-hover-supporting-text-color);--md-outlined-field-error-hover-trailing-content-color: var(--_error-hover-trailing-icon-color);--md-outlined-field-error-label-text-color: var(--_error-label-text-color);--md-outlined-field-error-leading-content-color: var(--_error-leading-icon-color);--md-outlined-field-error-outline-color: var(--_error-outline-color);--md-outlined-field-error-supporting-text-color: var(--_error-supporting-text-color);--md-outlined-field-error-trailing-content-color: var(--_error-trailing-icon-color);--md-outlined-field-focus-content-color: var(--_focus-input-text-color);--md-outlined-field-focus-label-text-color: var(--_focus-label-text-color);--md-outlined-field-focus-leading-content-color: var(--_focus-leading-icon-color);--md-outlined-field-focus-outline-color: var(--_focus-outline-color);--md-outlined-field-focus-outline-width: var(--_focus-outline-width);--md-outlined-field-focus-supporting-text-color: var(--_focus-supporting-text-color);--md-outlined-field-focus-trailing-content-color: var(--_focus-trailing-icon-color);--md-outlined-field-hover-content-color: var(--_hover-input-text-color);--md-outlined-field-hover-label-text-color: var(--_hover-label-text-color);--md-outlined-field-hover-leading-content-color: var(--_hover-leading-icon-color);--md-outlined-field-hover-outline-color: var(--_hover-outline-color);--md-outlined-field-hover-outline-width: var(--_hover-outline-width);--md-outlined-field-hover-supporting-text-color: var(--_hover-supporting-text-color);--md-outlined-field-hover-trailing-content-color: var(--_hover-trailing-icon-color);--md-outlined-field-label-text-color: var(--_label-text-color);--md-outlined-field-label-text-font: var(--_label-text-font);--md-outlined-field-label-text-line-height: var(--_label-text-line-height);--md-outlined-field-label-text-populated-line-height: var(--_label-text-populated-line-height);--md-outlined-field-label-text-populated-size: var(--_label-text-populated-size);--md-outlined-field-label-text-size: var(--_label-text-size);--md-outlined-field-label-text-weight: var(--_label-text-weight);--md-outlined-field-leading-content-color: var(--_leading-icon-color);--md-outlined-field-leading-space: var(--_leading-space);--md-outlined-field-outline-color: var(--_outline-color);--md-outlined-field-outline-width: var(--_outline-width);--md-outlined-field-supporting-text-color: var(--_supporting-text-color);--md-outlined-field-supporting-text-font: var(--_supporting-text-font);--md-outlined-field-supporting-text-line-height: var(--_supporting-text-line-height);--md-outlined-field-supporting-text-size: var(--_supporting-text-size);--md-outlined-field-supporting-text-weight: var(--_supporting-text-weight);--md-outlined-field-top-space: var(--_top-space);--md-outlined-field-trailing-content-color: var(--_trailing-icon-color);--md-outlined-field-trailing-space: var(--_trailing-space);--md-outlined-field-with-leading-content-leading-space: var(--_with-leading-icon-leading-space);--md-outlined-field-with-trailing-content-trailing-space: var(--_with-trailing-icon-trailing-space)}
`;ji.styleSheet;var{I:Mi}=We,Ni=e=>e.strings===void 0,Pi={},Fi=(e,t=Pi)=>e._$AH=t,Ii=ct(class extends lt{constructor(e){if(super(e),e.type!==st.PROPERTY&&e.type!==st.ATTRIBUTE&&e.type!==st.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ni(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===h||t===g)return t;let n=e.element,r=e.name;if(e.type===st.PROPERTY){if(t===n[r])return h}else if(e.type===st.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return h}else if(e.type===st.ATTRIBUTE&&n.getAttribute(r)===t+``)return h;return Fi(e),t}}),Li=`important`,Ri=` !`+Li,zi=ct(class extends lt{constructor(e){if(super(e),e.type!==st.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Ri);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?Li:``):n[e]=r}}return h}}),Bi={fromAttribute(e){return e??``},toAttribute(e){return e||null}},Vi=Symbol(`createValidator`),Hi=Symbol(`getValidityAnchor`),Ui=Symbol(`privateValidator`),G=Symbol(`privateSyncValidity`),Wi=Symbol(`privateCustomValidationMessage`);function Gi(e){var t;class n extends e{constructor(){super(...arguments),this[t]=``}get validity(){return this[G](),this[T].validity}get validationMessage(){return this[G](),this[T].validationMessage}get willValidate(){return this[G](),this[T].willValidate}checkValidity(){return this[G](),this[T].checkValidity()}reportValidity(){return this[G](),this[T].reportValidity()}setCustomValidity(e){this[Wi]=e,this[G]()}requestUpdate(e,t,n){super.requestUpdate(e,t,n),this[G]()}firstUpdated(e){super.firstUpdated(e),this[G]()}[(t=Wi,G)](){this[Ui]||(this[Ui]=this[Vi]());let{validity:e,validationMessage:t}=this[Ui].getValidity(),n=!!this[Wi],r=this[Wi]||t;this[T].setValidity({...e,customError:n},r,this[Hi]()??void 0)}[Vi](){throw Error(`Implement [createValidator]`)}[Hi](){throw Error(`Implement [getValidityAnchor]`)}}return n}var Ki=Symbol(`onReportValidity`),qi=Symbol(`privateCleanupFormListeners`),Ji=Symbol(`privateDoNotReportInvalid`),Yi=Symbol(`privateIsSelfReportingValidity`),Xi=Symbol(`privateCallOnReportValidity`);function Zi(e){var t,n,r;class i extends e{constructor(...e){super(...e),this[t]=new AbortController,this[n]=!1,this[r]=!1,this.addEventListener(`invalid`,e=>{!this[Ji]&&e.isTrusted&&this.addEventListener(`invalid`,()=>{this[Xi](e)},{once:!0})},{capture:!0})}checkValidity(){this[Ji]=!0;let e=super.checkValidity();return this[Ji]=!1,e}reportValidity(){this[Yi]=!0;let e=super.reportValidity();return e&&this[Xi](null),this[Yi]=!1,e}[(t=qi,n=Ji,r=Yi,Xi)](e){let t=e?.defaultPrevented;t||(this[Ki](e),!t&&e?.defaultPrevented&&(this[Yi]||ta(this[T].form,this))&&this.focus())}[Ki](e){throw Error(`Implement [onReportValidity]`)}formAssociatedCallback(e){super.formAssociatedCallback&&super.formAssociatedCallback(e),this[qi].abort(),e&&(this[qi]=new AbortController,Qi(this,e,()=>{this[Xi](null)},this[qi].signal))}}return i}function Qi(e,t,n,r){let i=ea(t),a=!1,o,s=!1;i.addEventListener(`before`,()=>{s=!0,o=new AbortController,a=!1,e.addEventListener(`invalid`,()=>{a=!0},{signal:o.signal})},{signal:r}),i.addEventListener(`after`,()=>{s=!1,o?.abort(),a||n()},{signal:r}),t.addEventListener(`submit`,()=>{s||n()},{signal:r})}var $i=new WeakMap;function ea(e){if(!$i.has(e)){let t=new EventTarget;$i.set(e,t);for(let n of[`reportValidity`,`requestSubmit`]){let r=e[n];e[n]=function(){t.dispatchEvent(new Event(`before`));let e=Reflect.apply(r,this,arguments);return t.dispatchEvent(new Event(`after`)),e}}}return $i.get(e)}function ta(e,t){if(!e)return!0;let n;for(let t of e.elements)if(t.matches(`:invalid`)){n=t;break}return n===t}var na=class{constructor(e){this.getCurrentState=e,this.currentValidity={validity:{},validationMessage:``}}getValidity(){let e=this.getCurrentState();if(this.prevState&&this.equals(this.prevState,e))return this.currentValidity;let{validity:t,validationMessage:n}=this.computeValidity(e);return this.prevState=this.copy(e),this.currentValidity={validationMessage:n,validity:{badInput:t.badInput,customError:t.customError,patternMismatch:t.patternMismatch,rangeOverflow:t.rangeOverflow,rangeUnderflow:t.rangeUnderflow,stepMismatch:t.stepMismatch,tooLong:t.tooLong,tooShort:t.tooShort,typeMismatch:t.typeMismatch,valueMissing:t.valueMissing}},this.currentValidity}},ra=class extends na{computeValidity({state:e,renderedControl:t}){let n=t;ia(e)&&!n?(n=this.inputControl||document.createElement(`input`),this.inputControl=n):n||(n=this.textAreaControl||document.createElement(`textarea`),this.textAreaControl=n);let r=ia(e)?n:null;if(r&&(r.type=e.type),n.value!==e.value&&(n.value=e.value),n.required=e.required,r){let t=e;t.pattern?r.pattern=t.pattern:r.removeAttribute(`pattern`),t.min?r.min=t.min:r.removeAttribute(`min`),t.max?r.max=t.max:r.removeAttribute(`max`),t.step?r.step=t.step:r.removeAttribute(`step`)}return(e.minLength??-1)>-1?n.setAttribute(`minlength`,String(e.minLength)):n.removeAttribute(`minlength`),(e.maxLength??-1)>-1?n.setAttribute(`maxlength`,String(e.maxLength)):n.removeAttribute(`maxlength`),{validity:n.validity,validationMessage:n.validationMessage}}equals({state:e},{state:t}){let n=e.type===t.type&&e.value===t.value&&e.required===t.required&&e.minLength===t.minLength&&e.maxLength===t.maxLength;return!ia(e)||!ia(t)?n:n&&e.pattern===t.pattern&&e.min===t.min&&e.max===t.max&&e.step===t.step}copy({state:e}){return{state:ia(e)?this.copyInput(e):this.copyTextArea(e),renderedControl:null}}copyInput(e){let{type:t,pattern:n,min:r,max:i,step:a}=e;return{...this.copySharedState(e),type:t,pattern:n,min:r,max:i,step:a}}copyTextArea(e){return{...this.copySharedState(e),type:e.type}}copySharedState({value:e,required:t,minLength:n,maxLength:r}){return{value:e,required:t,minLength:n,maxLength:r}}};function ia(e){return e.type!==`textarea`}var aa=Ft(Zi(Gi(Jt(Gt(_))))),K=class extends aa{constructor(){super(...arguments),this.error=!1,this.errorText=``,this.label=``,this.noAsterisk=!1,this.required=!1,this.value=``,this.prefixText=``,this.suffixText=``,this.hasLeadingIcon=!1,this.hasTrailingIcon=!1,this.supportingText=``,this.textDirection=``,this.rows=2,this.cols=20,this.inputMode=``,this.max=``,this.maxLength=-1,this.min=``,this.minLength=-1,this.noSpinner=!1,this.pattern=``,this.placeholder=``,this.readOnly=!1,this.multiple=!1,this.step=``,this.type=`text`,this.autocomplete=``,this.dirty=!1,this.focused=!1,this.nativeError=!1,this.nativeErrorText=``}get selectionDirection(){return this.getInputOrTextarea().selectionDirection}set selectionDirection(e){this.getInputOrTextarea().selectionDirection=e}get selectionEnd(){return this.getInputOrTextarea().selectionEnd}set selectionEnd(e){this.getInputOrTextarea().selectionEnd=e}get selectionStart(){return this.getInputOrTextarea().selectionStart}set selectionStart(e){this.getInputOrTextarea().selectionStart=e}get valueAsNumber(){let e=this.getInput();return e?e.valueAsNumber:NaN}set valueAsNumber(e){let t=this.getInput();t&&(t.valueAsNumber=e,this.value=t.value)}get valueAsDate(){let e=this.getInput();return e?e.valueAsDate:null}set valueAsDate(e){let t=this.getInput();t&&(t.valueAsDate=e,this.value=t.value)}get hasError(){return this.error||this.nativeError}select(){this.getInputOrTextarea().select()}setRangeText(...e){this.getInputOrTextarea().setRangeText(...e),this.value=this.getInputOrTextarea().value}setSelectionRange(e,t,n){this.getInputOrTextarea().setSelectionRange(e,t,n)}showPicker(){let e=this.getInput();e&&e.showPicker()}stepDown(e){let t=this.getInput();t&&(t.stepDown(e),this.value=t.value)}stepUp(e){let t=this.getInput();t&&(t.stepUp(e),this.value=t.value)}reset(){this.dirty=!1,this.value=this.getAttribute(`value`)??``,this.nativeError=!1,this.nativeErrorText=``}attributeChangedCallback(e,t,n){e===`value`&&this.dirty||super.attributeChangedCallback(e,t,n)}render(){return m`
      <span class="text-field ${C({disabled:this.disabled,error:!this.disabled&&this.hasError,textarea:this.type===`textarea`,"no-spinner":this.noSpinner})}">
        ${this.renderField()}
      </span>
    `}updated(e){let t=this.getInputOrTextarea().value;this.value!==t&&(this.value=t)}renderField(){return kt`<${this.fieldTag}
      class="field"
      count=${this.value.length}
      ?disabled=${this.disabled}
      ?error=${this.hasError}
      error-text=${this.getErrorText()}
      ?focused=${this.focused}
      ?has-end=${this.hasTrailingIcon}
      ?has-start=${this.hasLeadingIcon}
      label=${this.label}
      ?no-asterisk=${this.noAsterisk}
      max=${this.maxLength}
      ?populated=${!!this.value}
      ?required=${this.required}
      ?resizable=${this.type===`textarea`}
      supporting-text=${this.supportingText}
    >
      ${this.renderLeadingIcon()}
      ${this.renderInputOrTextarea()}
      ${this.renderTrailingIcon()}
      <div id="description" slot="aria-describedby"></div>
      <slot name="container" slot="container"></slot>
    </${this.fieldTag}>`}renderLeadingIcon(){return m`
      <span class="icon leading" slot="start">
        <slot name="leading-icon" @slotchange=${this.handleIconChange}></slot>
      </span>
    `}renderTrailingIcon(){return m`
      <span class="icon trailing" slot="end">
        <slot name="trailing-icon" @slotchange=${this.handleIconChange}></slot>
      </span>
    `}renderInputOrTextarea(){let e={direction:this.textDirection},t=this.ariaLabel||this.label||g,n=this.autocomplete,r=(this.maxLength??-1)>-1,i=(this.minLength??-1)>-1;if(this.type===`textarea`)return m`
        <textarea
          class="input"
          style=${zi(e)}
          aria-describedby="description"
          aria-invalid=${this.hasError}
          aria-label=${t}
          autocomplete=${n||g}
          name=${this.name||g}
          ?disabled=${this.disabled}
          maxlength=${r?this.maxLength:g}
          minlength=${i?this.minLength:g}
          placeholder=${this.placeholder||g}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          rows=${this.rows}
          cols=${this.cols}
          .value=${Ii(this.value)}
          @change=${this.redispatchEvent}
          @focus=${this.handleFocusChange}
          @blur=${this.handleFocusChange}
          @input=${this.handleInput}
          @select=${this.redispatchEvent}></textarea>
      `;let a=this.renderPrefix(),o=this.renderSuffix(),s=this.inputMode;return m`
      <div class="input-wrapper">
        ${a}
        <input
          class="input"
          style=${zi(e)}
          aria-describedby="description"
          aria-invalid=${this.hasError}
          aria-label=${t}
          autocomplete=${n||g}
          name=${this.name||g}
          ?disabled=${this.disabled}
          inputmode=${s||g}
          max=${this.max||g}
          maxlength=${r?this.maxLength:g}
          min=${this.min||g}
          minlength=${i?this.minLength:g}
          pattern=${this.pattern||g}
          placeholder=${this.placeholder||g}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          ?multiple=${this.multiple}
          step=${this.step||g}
          type=${this.type}
          .value=${Ii(this.value)}
          @change=${this.redispatchEvent}
          @focus=${this.handleFocusChange}
          @blur=${this.handleFocusChange}
          @input=${this.handleInput}
          @select=${this.redispatchEvent} />
        ${o}
      </div>
    `}renderPrefix(){return this.renderAffix(this.prefixText,!1)}renderSuffix(){return this.renderAffix(this.suffixText,!0)}renderAffix(e,t){return e?m`<span class="${C({suffix:t,prefix:!t})}">${e}</span>`:g}getErrorText(){return this.error?this.errorText:this.nativeErrorText}handleFocusChange(){this.focused=this.inputOrTextarea?.matches(`:focus`)??!1}handleInput(e){this.dirty=!0,this.value=e.target.value}redispatchEvent(e){ei(this,e)}getInputOrTextarea(){return this.inputOrTextarea||(this.connectedCallback(),this.scheduleUpdate()),this.isUpdatePending&&this.scheduleUpdate(),this.inputOrTextarea}getInput(){return this.type===`textarea`?null:this.getInputOrTextarea()}handleIconChange(){this.hasLeadingIcon=this.leadingIcons.length>0,this.hasTrailingIcon=this.trailingIcons.length>0}[Kt](){return this.value}formResetCallback(){this.reset()}formStateRestoreCallback(e){this.value=e}focus(){this.getInputOrTextarea().focus()}[Vi](){return new ra(()=>({state:this,renderedControl:this.inputOrTextarea}))}[Hi](){return this.inputOrTextarea}[Ki](e){e?.preventDefault();let t=this.getErrorText();this.nativeError=!!e,this.nativeErrorText=this.validationMessage,t===this.getErrorText()&&this.field?.reannounceError()}};K.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},S([y({type:Boolean,reflect:!0})],K.prototype,`error`,void 0),S([y({attribute:`error-text`})],K.prototype,`errorText`,void 0),S([y()],K.prototype,`label`,void 0),S([y({type:Boolean,attribute:`no-asterisk`})],K.prototype,`noAsterisk`,void 0),S([y({type:Boolean,reflect:!0})],K.prototype,`required`,void 0),S([y()],K.prototype,`value`,void 0),S([y({attribute:`prefix-text`})],K.prototype,`prefixText`,void 0),S([y({attribute:`suffix-text`})],K.prototype,`suffixText`,void 0),S([y({type:Boolean,attribute:`has-leading-icon`})],K.prototype,`hasLeadingIcon`,void 0),S([y({type:Boolean,attribute:`has-trailing-icon`})],K.prototype,`hasTrailingIcon`,void 0),S([y({attribute:`supporting-text`})],K.prototype,`supportingText`,void 0),S([y({attribute:`text-direction`})],K.prototype,`textDirection`,void 0),S([y({type:Number})],K.prototype,`rows`,void 0),S([y({type:Number})],K.prototype,`cols`,void 0),S([y({reflect:!0})],K.prototype,`inputMode`,void 0),S([y()],K.prototype,`max`,void 0),S([y({type:Number})],K.prototype,`maxLength`,void 0),S([y()],K.prototype,`min`,void 0),S([y({type:Number})],K.prototype,`minLength`,void 0),S([y({type:Boolean,attribute:`no-spinner`})],K.prototype,`noSpinner`,void 0),S([y()],K.prototype,`pattern`,void 0),S([y({reflect:!0,converter:Bi})],K.prototype,`placeholder`,void 0),S([y({type:Boolean,reflect:!0})],K.prototype,`readOnly`,void 0),S([y({type:Boolean,reflect:!0})],K.prototype,`multiple`,void 0),S([y()],K.prototype,`step`,void 0),S([y({reflect:!0})],K.prototype,`type`,void 0),S([y({reflect:!0})],K.prototype,`autocomplete`,void 0),S([b()],K.prototype,`dirty`,void 0),S([b()],K.prototype,`focused`,void 0),S([b()],K.prototype,`nativeError`,void 0),S([b()],K.prototype,`nativeErrorText`,void 0),S([x(`.input`)],K.prototype,`inputOrTextarea`,void 0),S([x(`.field`)],K.prototype,`field`,void 0),S([Qe({slot:`leading-icon`})],K.prototype,`leadingIcons`,void 0),S([Qe({slot:`trailing-icon`})],K.prototype,`trailingIcons`,void 0);var oa=class extends K{constructor(){super(...arguments),this.fieldTag=Dt`md-outlined-field`}},sa=o`:host{display:inline-flex;outline:none;resize:both;text-align:start;-webkit-tap-highlight-color:rgba(0,0,0,0)}.text-field,.field{width:100%}.text-field{display:inline-flex}.field{cursor:text}.disabled .field{cursor:default}.text-field,.textarea .field{resize:inherit}slot[name=container]{border-radius:inherit}.icon{color:currentColor;display:flex;align-items:center;justify-content:center;fill:currentColor;position:relative}.icon ::slotted(*){display:flex;position:absolute}[has-start] .icon.leading{font-size:var(--_leading-icon-size);height:var(--_leading-icon-size);width:var(--_leading-icon-size)}[has-end] .icon.trailing{font-size:var(--_trailing-icon-size);height:var(--_trailing-icon-size);width:var(--_trailing-icon-size)}.input-wrapper{display:flex}.input-wrapper>*{all:inherit;padding:0}.input{caret-color:var(--_caret-color);overflow-x:hidden;text-align:inherit}.input::placeholder{color:currentColor;opacity:1}.input::-webkit-calendar-picker-indicator{display:none}.input::-webkit-search-decoration,.input::-webkit-search-cancel-button{display:none}@media(forced-colors: active){.input{background:none}}.no-spinner .input::-webkit-inner-spin-button,.no-spinner .input::-webkit-outer-spin-button{display:none}.no-spinner .input[type=number]{-moz-appearance:textfield}:focus-within .input{caret-color:var(--_focus-caret-color)}.error:focus-within .input{caret-color:var(--_error-focus-caret-color)}.text-field:not(.disabled) .prefix{color:var(--_input-text-prefix-color)}.text-field:not(.disabled) .suffix{color:var(--_input-text-suffix-color)}.text-field:not(.disabled) .input::placeholder{color:var(--_input-text-placeholder-color)}.prefix,.suffix{text-wrap:nowrap;width:min-content}.prefix{padding-inline-end:var(--_input-text-prefix-trailing-space)}.suffix{padding-inline-start:var(--_input-text-suffix-leading-space)}
`;sa.styleSheet;var ca=class extends oa{constructor(){super(...arguments),this.fieldTag=Dt`md-outlined-field`}};ca.styles=[sa,ji],ca=S([v(`md-outlined-text-field`)],ca);var la=o`.elevated{--md-elevation-level: var(--_elevated-container-elevation);--md-elevation-shadow-color: var(--_elevated-container-shadow-color)}.elevated::before{background:var(--_elevated-container-color)}.elevated:hover{--md-elevation-level: var(--_elevated-hover-container-elevation)}.elevated:focus-within{--md-elevation-level: var(--_elevated-focus-container-elevation)}.elevated:active{--md-elevation-level: var(--_elevated-pressed-container-elevation)}.elevated.disabled{--md-elevation-level: var(--_elevated-disabled-container-elevation)}.elevated.disabled::before{background:var(--_elevated-disabled-container-color);opacity:var(--_elevated-disabled-container-opacity)}@media(forced-colors: active){.elevated md-elevation{border:1px solid CanvasText}.elevated.disabled md-elevation{border-color:GrayText}}
`;la.styleSheet;var ua=Ft(_),da=class extends ua{get rippleDisabled(){return this.disabled||this.softDisabled}constructor(){super(),this.disabled=!1,this.softDisabled=!1,this.alwaysFocusable=!1,this.label=``,this.hasIcon=!1,this.addEventListener(`click`,this.handleClick.bind(this))}focus(e){(!this.disabled||this.alwaysFocusable)&&super.focus(e)}render(){return m`
      <div class="container ${C(this.getContainerClasses())}">
        ${this.renderContainerContent()}
      </div>
    `}updated(e){e.has(`disabled`)&&e.get(`disabled`)!==void 0&&this.dispatchEvent(new Event(`update-focus`,{bubbles:!0}))}getContainerClasses(){return{disabled:this.disabled||this.softDisabled,"has-icon":this.hasIcon}}renderContainerContent(){return m`
      ${this.renderOutline()}
      <md-focus-ring part="focus-ring" for=${this.primaryId}></md-focus-ring>
      <md-ripple
        for=${this.primaryId}
        ?disabled=${this.rippleDisabled}></md-ripple>
      ${this.renderPrimaryAction(this.renderPrimaryContent())}
    `}renderOutline(){return m`<span class="outline"></span>`}renderLeadingIcon(){return m`<slot name="icon" @slotchange=${this.handleIconChange}></slot>`}renderPrimaryContent(){return m`
      <span class="leading icon" aria-hidden="true">
        ${this.renderLeadingIcon()}
      </span>
      <span class="label">
        <span class="label-text" id="label">
          ${this.label?this.label:m`<slot></slot>`}
        </span>
      </span>
      <span class="touch"></span>
    `}handleIconChange(e){let t=e.target;this.hasIcon=t.assignedElements({flatten:!0}).length>0}handleClick(e){(this.softDisabled||this.disabled&&this.alwaysFocusable)&&(e.stopImmediatePropagation(),e.preventDefault())}};da.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},S([y({type:Boolean,reflect:!0})],da.prototype,`disabled`,void 0),S([y({type:Boolean,attribute:`soft-disabled`,reflect:!0})],da.prototype,`softDisabled`,void 0),S([y({type:Boolean,attribute:`always-focusable`})],da.prototype,`alwaysFocusable`,void 0),S([y()],da.prototype,`label`,void 0),S([y({type:Boolean,reflect:!0,attribute:`has-icon`})],da.prototype,`hasIcon`,void 0);var fa=`aria-label-remove`,pa=class extends da{get ariaLabelRemove(){if(this.hasAttribute(fa))return this.getAttribute(fa);let{ariaLabel:e}=this;return e||this.label?`Remove ${e||this.label}`:null}set ariaLabelRemove(e){e!==this.ariaLabelRemove&&(e===null?this.removeAttribute(fa):this.setAttribute(fa,e),this.requestUpdate())}constructor(){super(),this.handleTrailingActionFocus=this.handleTrailingActionFocus.bind(this),this.addEventListener(`keydown`,this.handleKeyDown.bind(this))}focus(e){(this.alwaysFocusable||!this.disabled)&&e?.trailing&&this.trailingAction?this.trailingAction.focus(e):super.focus(e)}renderContainerContent(){return m`
      ${super.renderContainerContent()}
      ${this.renderTrailingAction(this.handleTrailingActionFocus)}
    `}handleKeyDown(e){let t=e.key===`ArrowLeft`,n=e.key===`ArrowRight`;if(!t&&!n||!this.primaryAction||!this.trailingAction)return;let r=getComputedStyle(this).direction===`rtl`?t:n,i=this.primaryAction?.matches(`:focus-within`),a=this.trailingAction?.matches(`:focus-within`);r&&a||!r&&i||(e.preventDefault(),e.stopPropagation(),(r?this.trailingAction:this.primaryAction).focus())}handleTrailingActionFocus(){let{primaryAction:e,trailingAction:t}=this;e&&t&&(e.tabIndex=-1,t.addEventListener(`focusout`,()=>{e.tabIndex=0},{once:!0}))}};function ma({ariaLabel:e,disabled:t,focusListener:n,tabbable:r=!1}){return m`
    <span id="remove-label" hidden aria-hidden="true">Remove</span>
    <button
      class="trailing action"
      aria-label=${e||g}
      aria-labelledby=${e?g:`remove-label label`}
      tabindex=${r?g:-1}
      @click=${ha}
      @focus=${n}>
      <md-focus-ring part="trailing-focus-ring"></md-focus-ring>
      <md-ripple ?disabled=${t}></md-ripple>
      <span class="trailing icon" aria-hidden="true">
        <slot name="remove-trailing-icon">
          <svg viewBox="0 96 960 960">
            <path
              d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" />
          </svg>
        </slot>
      </span>
      <span class="touch"></span>
    </button>
  `}function ha(e){this.disabled||this.softDisabled||(e.stopPropagation(),this.dispatchEvent(new Event(`remove`,{cancelable:!0}))&&this.remove())}var ga=class extends pa{constructor(){super(...arguments),this.elevated=!1,this.removable=!1,this.selected=!1,this.hasSelectedIcon=!1}get primaryId(){return`button`}getContainerClasses(){return{...super.getContainerClasses(),elevated:this.elevated,selected:this.selected,"has-trailing":this.removable,"has-icon":this.hasIcon||this.selected}}renderPrimaryAction(e){let{ariaLabel:t}=this;return m`
      <button
        class="primary action"
        id="button"
        aria-label=${t||g}
        aria-pressed=${this.selected}
        aria-disabled=${this.softDisabled||g}
        ?disabled=${this.disabled&&!this.alwaysFocusable}
        @click=${this.handleClickOnChild}
        >${e}</button
      >
    `}renderLeadingIcon(){return this.selected?m`
      <slot name="selected-icon">
        <svg class="checkmark" viewBox="0 0 18 18" aria-hidden="true">
          <path
            d="M6.75012 12.1274L3.62262 8.99988L2.55762 10.0574L6.75012 14.2499L15.7501 5.24988L14.6926 4.19238L6.75012 12.1274Z" />
        </svg>
      </slot>
    `:super.renderLeadingIcon()}renderTrailingAction(e){return this.removable?ma({focusListener:e,ariaLabel:this.ariaLabelRemove,disabled:this.disabled||this.softDisabled}):g}renderOutline(){return this.elevated?m`<md-elevation part="elevation"></md-elevation>`:super.renderOutline()}handleClickOnChild(e){if(this.disabled||this.softDisabled)return;let t=this.selected;this.selected=!this.selected,ei(this,e)||(this.selected=t)}};S([y({type:Boolean})],ga.prototype,`elevated`,void 0),S([y({type:Boolean})],ga.prototype,`removable`,void 0),S([y({type:Boolean,reflect:!0})],ga.prototype,`selected`,void 0),S([y({type:Boolean,reflect:!0,attribute:`has-selected-icon`})],ga.prototype,`hasSelectedIcon`,void 0),S([x(`.primary.action`)],ga.prototype,`primaryAction`,void 0),S([x(`.trailing.action`)],ga.prototype,`trailingAction`,void 0);var _a=o`:host{--_container-height: var(--md-filter-chip-container-height, 32px);--_disabled-label-text-color: var(--md-filter-chip-disabled-label-text-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-label-text-opacity: var(--md-filter-chip-disabled-label-text-opacity, 0.38);--_elevated-container-elevation: var(--md-filter-chip-elevated-container-elevation, 1);--_elevated-container-shadow-color: var(--md-filter-chip-elevated-container-shadow-color, var(--md-sys-color-shadow, #000));--_elevated-disabled-container-color: var(--md-filter-chip-elevated-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));--_elevated-disabled-container-elevation: var(--md-filter-chip-elevated-disabled-container-elevation, 0);--_elevated-disabled-container-opacity: var(--md-filter-chip-elevated-disabled-container-opacity, 0.12);--_elevated-focus-container-elevation: var(--md-filter-chip-elevated-focus-container-elevation, 1);--_elevated-hover-container-elevation: var(--md-filter-chip-elevated-hover-container-elevation, 2);--_elevated-pressed-container-elevation: var(--md-filter-chip-elevated-pressed-container-elevation, 1);--_elevated-selected-container-color: var(--md-filter-chip-elevated-selected-container-color, var(--md-sys-color-secondary-container, #e8def8));--_label-text-font: var(--md-filter-chip-label-text-font, var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto)));--_label-text-line-height: var(--md-filter-chip-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));--_label-text-size: var(--md-filter-chip-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));--_label-text-weight: var(--md-filter-chip-label-text-weight, var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)));--_selected-focus-label-text-color: var(--md-filter-chip-selected-focus-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-hover-label-text-color: var(--md-filter-chip-selected-hover-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-hover-state-layer-color: var(--md-filter-chip-selected-hover-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-hover-state-layer-opacity: var(--md-filter-chip-selected-hover-state-layer-opacity, 0.08);--_selected-label-text-color: var(--md-filter-chip-selected-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-pressed-label-text-color: var(--md-filter-chip-selected-pressed-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-pressed-state-layer-color: var(--md-filter-chip-selected-pressed-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_selected-pressed-state-layer-opacity: var(--md-filter-chip-selected-pressed-state-layer-opacity, 0.12);--_elevated-container-color: var(--md-filter-chip-elevated-container-color, var(--md-sys-color-surface-container-low, #f7f2fa));--_disabled-outline-color: var(--md-filter-chip-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-outline-opacity: var(--md-filter-chip-disabled-outline-opacity, 0.12);--_disabled-selected-container-color: var(--md-filter-chip-disabled-selected-container-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-selected-container-opacity: var(--md-filter-chip-disabled-selected-container-opacity, 0.12);--_focus-outline-color: var(--md-filter-chip-focus-outline-color, var(--md-sys-color-on-surface-variant, #49454f));--_outline-color: var(--md-filter-chip-outline-color, var(--md-sys-color-outline, #79747e));--_outline-width: var(--md-filter-chip-outline-width, 1px);--_selected-container-color: var(--md-filter-chip-selected-container-color, var(--md-sys-color-secondary-container, #e8def8));--_selected-outline-width: var(--md-filter-chip-selected-outline-width, 0px);--_focus-label-text-color: var(--md-filter-chip-focus-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-label-text-color: var(--md-filter-chip-hover-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-color: var(--md-filter-chip-hover-state-layer-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-state-layer-opacity: var(--md-filter-chip-hover-state-layer-opacity, 0.08);--_label-text-color: var(--md-filter-chip-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-label-text-color: var(--md-filter-chip-pressed-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-state-layer-color: var(--md-filter-chip-pressed-state-layer-color, var(--md-sys-color-on-secondary-container, #1d192b));--_pressed-state-layer-opacity: var(--md-filter-chip-pressed-state-layer-opacity, 0.12);--_icon-size: var(--md-filter-chip-icon-size, 18px);--_disabled-leading-icon-color: var(--md-filter-chip-disabled-leading-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-leading-icon-opacity: var(--md-filter-chip-disabled-leading-icon-opacity, 0.38);--_selected-focus-leading-icon-color: var(--md-filter-chip-selected-focus-leading-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-hover-leading-icon-color: var(--md-filter-chip-selected-hover-leading-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-leading-icon-color: var(--md-filter-chip-selected-leading-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-pressed-leading-icon-color: var(--md-filter-chip-selected-pressed-leading-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_focus-leading-icon-color: var(--md-filter-chip-focus-leading-icon-color, var(--md-sys-color-primary, #6750a4));--_hover-leading-icon-color: var(--md-filter-chip-hover-leading-icon-color, var(--md-sys-color-primary, #6750a4));--_leading-icon-color: var(--md-filter-chip-leading-icon-color, var(--md-sys-color-primary, #6750a4));--_pressed-leading-icon-color: var(--md-filter-chip-pressed-leading-icon-color, var(--md-sys-color-primary, #6750a4));--_disabled-trailing-icon-color: var(--md-filter-chip-disabled-trailing-icon-color, var(--md-sys-color-on-surface, #1d1b20));--_disabled-trailing-icon-opacity: var(--md-filter-chip-disabled-trailing-icon-opacity, 0.38);--_selected-focus-trailing-icon-color: var(--md-filter-chip-selected-focus-trailing-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-hover-trailing-icon-color: var(--md-filter-chip-selected-hover-trailing-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-pressed-trailing-icon-color: var(--md-filter-chip-selected-pressed-trailing-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_selected-trailing-icon-color: var(--md-filter-chip-selected-trailing-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));--_focus-trailing-icon-color: var(--md-filter-chip-focus-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_hover-trailing-icon-color: var(--md-filter-chip-hover-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_pressed-trailing-icon-color: var(--md-filter-chip-pressed-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_trailing-icon-color: var(--md-filter-chip-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));--_container-shape-start-start: var(--md-filter-chip-container-shape-start-start, var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px)));--_container-shape-start-end: var(--md-filter-chip-container-shape-start-end, var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px)));--_container-shape-end-end: var(--md-filter-chip-container-shape-end-end, var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px)));--_container-shape-end-start: var(--md-filter-chip-container-shape-end-start, var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px)));--_leading-space: var(--md-filter-chip-leading-space, 16px);--_trailing-space: var(--md-filter-chip-trailing-space, 16px);--_icon-label-space: var(--md-filter-chip-icon-label-space, 8px);--_with-leading-icon-leading-space: var(--md-filter-chip-with-leading-icon-leading-space, 8px);--_with-trailing-icon-trailing-space: var(--md-filter-chip-with-trailing-icon-trailing-space, 8px)}.selected.elevated::before{background:var(--_elevated-selected-container-color)}.checkmark{height:var(--_icon-size);width:var(--_icon-size)}.disabled .checkmark{opacity:var(--_disabled-leading-icon-opacity)}@media(forced-colors: active){.disabled .checkmark{opacity:1}}
`;_a.styleSheet;var va=o`.selected{--md-ripple-hover-color: var(--_selected-hover-state-layer-color);--md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);--md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity)}:where(.selected)::before{background:var(--_selected-container-color)}:where(.selected) .outline{border-width:var(--_selected-outline-width)}:where(.selected.disabled)::before{background:var(--_disabled-selected-container-color);opacity:var(--_disabled-selected-container-opacity)}:where(.selected) .label{color:var(--_selected-label-text-color)}:where(.selected:hover) .label{color:var(--_selected-hover-label-text-color)}:where(.selected:focus) .label{color:var(--_selected-focus-label-text-color)}:where(.selected:active) .label{color:var(--_selected-pressed-label-text-color)}:where(.selected) .leading.icon{color:var(--_selected-leading-icon-color)}:where(.selected:hover) .leading.icon{color:var(--_selected-hover-leading-icon-color)}:where(.selected:focus) .leading.icon{color:var(--_selected-focus-leading-icon-color)}:where(.selected:active) .leading.icon{color:var(--_selected-pressed-leading-icon-color)}@media(forced-colors: active){:where(.selected:not(.elevated))::before{border:1px solid CanvasText}:where(.selected) .outline{border-width:1px}}
`;va.styleSheet;var ya=o`:host{border-start-start-radius:var(--_container-shape-start-start);border-start-end-radius:var(--_container-shape-start-end);border-end-start-radius:var(--_container-shape-end-start);border-end-end-radius:var(--_container-shape-end-end);display:inline-flex;height:var(--_container-height);cursor:pointer;-webkit-tap-highlight-color:rgba(0,0,0,0);--md-ripple-hover-color: var(--_hover-state-layer-color);--md-ripple-hover-opacity: var(--_hover-state-layer-opacity);--md-ripple-pressed-color: var(--_pressed-state-layer-color);--md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity)}:host(:is([disabled],[soft-disabled])){pointer-events:none}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--_container-height))/2) 0}md-focus-ring{--md-focus-ring-shape-start-start: var(--_container-shape-start-start);--md-focus-ring-shape-start-end: var(--_container-shape-start-end);--md-focus-ring-shape-end-end: var(--_container-shape-end-end);--md-focus-ring-shape-end-start: var(--_container-shape-end-start)}.container{border-radius:inherit;box-sizing:border-box;display:flex;height:100%;position:relative;width:100%}.container::before{border-radius:inherit;content:"";inset:0;pointer-events:none;position:absolute}.container:not(.disabled){cursor:pointer}.container.disabled{pointer-events:none}.cell{display:flex}.action{align-items:baseline;appearance:none;background:none;border:none;border-radius:inherit;display:flex;outline:none;padding:0;position:relative;text-decoration:none}.primary.action{min-width:0;padding-inline-start:var(--_leading-space);padding-inline-end:var(--_trailing-space)}.has-icon .primary.action{padding-inline-start:var(--_with-leading-icon-leading-space)}.touch{height:48px;inset:50% 0 0;position:absolute;transform:translateY(-50%);width:100%}:host([touch-target=none]) .touch{display:none}.outline{border:var(--_outline-width) solid var(--_outline-color);border-radius:inherit;inset:0;pointer-events:none;position:absolute}:where(:focus) .outline{border-color:var(--_focus-outline-color)}:where(.disabled) .outline{border-color:var(--_disabled-outline-color);opacity:var(--_disabled-outline-opacity)}md-ripple{border-radius:inherit}.label,.icon,.touch{z-index:1}.label{align-items:center;color:var(--_label-text-color);display:flex;font-family:var(--_label-text-font);font-size:var(--_label-text-size);font-weight:var(--_label-text-weight);height:100%;line-height:var(--_label-text-line-height);overflow:hidden;user-select:none}.label-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:where(:hover) .label{color:var(--_hover-label-text-color)}:where(:focus) .label{color:var(--_focus-label-text-color)}:where(:active) .label{color:var(--_pressed-label-text-color)}:where(.disabled) .label{color:var(--_disabled-label-text-color);opacity:var(--_disabled-label-text-opacity)}.icon{align-self:center;display:flex;fill:currentColor;position:relative}.icon ::slotted(:first-child){font-size:var(--_icon-size);height:var(--_icon-size);width:var(--_icon-size)}.leading.icon{color:var(--_leading-icon-color)}.leading.icon ::slotted(*),.leading.icon svg{margin-inline-end:var(--_icon-label-space)}:where(:hover) .leading.icon{color:var(--_hover-leading-icon-color)}:where(:focus) .leading.icon{color:var(--_focus-leading-icon-color)}:where(:active) .leading.icon{color:var(--_pressed-leading-icon-color)}:where(.disabled) .leading.icon{color:var(--_disabled-leading-icon-color);opacity:var(--_disabled-leading-icon-opacity)}@media(forced-colors: active){:where(.disabled) :is(.label,.outline,.leading.icon){color:GrayText;opacity:1}}a,button{text-transform:inherit}a,button:not(:disabled,[aria-disabled=true]){cursor:inherit}
`;ya.styleSheet;var ba=o`.trailing.action{align-items:center;justify-content:center;padding-inline-start:var(--_icon-label-space);padding-inline-end:var(--_with-trailing-icon-trailing-space)}.trailing.action :is(md-ripple,md-focus-ring){border-radius:50%;height:calc(1.3333333333*var(--_icon-size));width:calc(1.3333333333*var(--_icon-size))}.trailing.action md-focus-ring{inset:unset}.has-trailing .primary.action{padding-inline-end:0}.trailing.icon{color:var(--_trailing-icon-color);height:var(--_icon-size);width:var(--_icon-size)}:where(:hover) .trailing.icon{color:var(--_hover-trailing-icon-color)}:where(:focus) .trailing.icon{color:var(--_focus-trailing-icon-color)}:where(:active) .trailing.icon{color:var(--_pressed-trailing-icon-color)}:where(.disabled) .trailing.icon{color:var(--_disabled-trailing-icon-color);opacity:var(--_disabled-trailing-icon-opacity)}:where(.selected) .trailing.icon{color:var(--_selected-trailing-icon-color)}:where(.selected:hover) .trailing.icon{color:var(--_selected-hover-trailing-icon-color)}:where(.selected:focus) .trailing.icon{color:var(--_selected-focus-trailing-icon-color)}:where(.selected:active) .trailing.icon{color:var(--_selected-pressed-trailing-icon-color)}@media(forced-colors: active){.trailing.icon{color:ButtonText}:where(.disabled) .trailing.icon{color:GrayText;opacity:1}}
`;ba.styleSheet;var xa=class extends ga{};xa.styles=[ya,la,ba,va,_a],xa=S([v(`md-filter-chip`)],xa);var q=class extends _{constructor(...e){super(...e),this.mode={type:`closed`},this.albums=[],this.items=[],this.nameVal=``,this.dateVal=``,this.locationVal=``,this.descVal=``,this.selectedAlbumIds=[],this.selectedMultiAlbumIds=[],this.selectedShareItemIds=[],this.errorText=``,this.posterName=``,this.posterMime=``,this.previewUrl=``,this.clearExistingPoster=!1,this.cameraActive=!1}static{this.styles=[B,o`
      md-dialog {
        --md-dialog-container-color: var(--md-sys-color-surface-container-high);
        --md-dialog-container-shape: 28px;
        max-width: 380px;
        width: calc(100% - 32px);
      }

      .dialog-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-top: 4px;
      }

      md-outlined-text-field {
        width: 100%;
      }

      .capture-box {
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset);
        padding: 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        text-align: center;
      }

      .capture-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }

      .preview-img {
        width: 100%;
        max-height: 170px;
        object-fit: cover;
        border-radius: var(--md-sys-shape-corner-large);
      }

      video.camera-feed {
        width: 100%;
        max-height: 190px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--md-sys-color-inverse-surface);
        object-fit: cover;
      }

      .section-label {
        color: var(--md-sys-color-on-surface-variant);
        margin-bottom: 6px;
      }

      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .inline-album-row {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .inline-album-row md-outlined-text-field {
        flex: 1;
        min-width: 0;
      }

      .inline-album-row md-filled-tonal-button {
        flex-shrink: 0;
      }

      .error-banner {
        padding: 10px 12px;
        border-radius: var(--md-sys-shape-corner-medium);
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      .share-pick-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 220px;
        overflow-y: auto;
      }

      .share-pick-row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        cursor: pointer;
        width: 100%;
        text-align: left;
      }

      .share-pick-row.selected {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .danger-btn {
        --md-filled-button-container-color: var(--md-sys-color-error);
        --md-filled-button-label-text-color: var(--md-sys-color-on-error);
      }
    `]}updated(e){e.has(`mode`)&&(this.cleanupMedia(),this.errorText=``,this.mode.type===`closed`?this.dialogEl?.close():(this.initFormForMode(),requestAnimationFrame(()=>{this.dialogEl?.show()})))}disconnectedCallback(){super.disconnectedCallback(),this.cleanupMedia()}cleanupMedia(){this.previewUrl&&=(URL.revokeObjectURL(this.previewUrl),``),this.stopCamera()}setExistingPreview(e,t,n){e&&(this.posterBlob=e,this.posterName=t??`poster.jpg`,this.posterMime=n??e.type??`image/jpeg`,this.previewUrl=URL.createObjectURL(e))}initFormForMode(){this.posterBlob=void 0,this.posterName=``,this.posterMime=``,this.clearExistingPoster=!1;let e=this.mode;e.type===`create-item`?(this.nameVal=``,this.dateVal=``,this.locationVal=``,this.descVal=``,this.selectedAlbumIds=e.presetAlbumId?[e.presetAlbumId]:[],this.selectedMultiAlbumIds=[]):e.type===`edit-item`?(this.nameVal=e.item.title,this.dateVal=e.item.eventDate??``,this.locationVal=e.item.location??``,this.descVal=e.item.description,this.selectedAlbumIds=[...e.item.albumIds],this.setExistingPreview(e.item.blob,e.item.fileName,e.item.mimeType)):e.type===`create-album`?(this.nameVal=``,this.dateVal=``,this.locationVal=``,this.descVal=``):e.type===`edit-album`?(this.nameVal=e.album.name,this.dateVal=e.album.eventDate??``,this.locationVal=e.album.location??``,this.descVal=e.album.description,this.setExistingPreview(e.album.posterBlob,e.album.posterName,e.album.posterMimeType)):e.type===`create-multi-album`?(this.nameVal=``,this.dateVal=``,this.locationVal=``,this.descVal=``,this.selectedMultiAlbumIds=[]):e.type===`edit-multi-album`?(this.nameVal=e.multiAlbum.name,this.dateVal=e.multiAlbum.eventDate??``,this.locationVal=e.multiAlbum.location??``,this.descVal=e.multiAlbum.description,this.selectedMultiAlbumIds=[...e.multiAlbum.albumIds],this.setExistingPreview(e.multiAlbum.posterBlob,e.multiAlbum.posterName,e.multiAlbum.posterMimeType)):e.type===`create-multi-event`?(this.nameVal=``,this.dateVal=``,this.locationVal=``,this.descVal=``):e.type===`edit-multi-event`?(this.nameVal=e.event.name,this.dateVal=e.event.eventDate??``,this.locationVal=e.event.location??``,this.descVal=e.event.description,this.setExistingPreview(e.event.posterBlob,e.event.posterName,e.event.posterMimeType)):e.type===`share`&&(this.selectedShareItemIds=e.items.map(e=>e.id))}closeDialog(){this.cleanupMedia(),this.dispatchEvent(new CustomEvent(`close-dialog`,{bubbles:!0,composed:!0}))}setPickedFile(e){this.previewUrl&&URL.revokeObjectURL(this.previewUrl),this.posterBlob=e,this.posterName=e.name,this.posterMime=e.type||`image/jpeg`,this.previewUrl=URL.createObjectURL(e),this.clearExistingPoster=!1,this.nameVal.trim()||(this.nameVal=e.name.replace(/\.[^/.]+$/,``)),this.errorText=``}removePoster(){this.previewUrl&&=(URL.revokeObjectURL(this.previewUrl),``),this.posterBlob=void 0,this.posterName=``,this.posterMime=``,this.clearExistingPoster=!0}onFileSelected(e){let t=e.target,n=t.files?.[0];n&&this.setPickedFile(n),t.value=``}async startCamera(){if(!navigator.mediaDevices?.getUserMedia)this.errorText=`Camera is unavailable here. Please choose a poster image.`;else try{this.mediaStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`}}),this.cameraActive=!0,await this.updateComplete,this.cameraVideoEl&&(this.cameraVideoEl.srcObject=this.mediaStream,await this.cameraVideoEl.play()),this.errorText=``}catch{this.errorText=`Could not access camera. Choose a poster image from your device.`}}stopCamera(){this.mediaStream&&=(this.mediaStream.getTracks().forEach(e=>e.stop()),void 0),this.cameraActive=!1}captureFrame(){let e=this.cameraVideoEl;if(!e||!e.videoWidth)return;let t=document.createElement(`canvas`);t.width=e.videoWidth,t.height=e.videoHeight;let n=t.getContext(`2d`);n&&(n.drawImage(e,0,0),t.toBlob(e=>{if(!e)return;let t=new File([e],`poster_${Date.now()}.jpg`,{type:`image/jpeg`});this.setPickedFile(t),this.stopCamera()},`image/jpeg`,.92))}toggleMultiAlbumSelection(e){this.selectedMultiAlbumIds=this.selectedMultiAlbumIds.includes(e)?this.selectedMultiAlbumIds.filter(t=>t!==e):[...this.selectedMultiAlbumIds,e]}handleSubmit(e){e.preventDefault();let t=this.mode,n=Date.now(),r=this.nameVal.trim();if(!r)this.errorText=`Name is required.`;else if(t.type===`create-item`){if(t.action===`album`){let e={id:A(`alb`),name:r,description:this.descVal.trim(),posterBlob:this.posterBlob,posterName:this.posterName||void 0,posterMimeType:this.posterMime||void 0,eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-album`,{detail:{album:e},bubbles:!0,composed:!0})),this.closeDialog();return}if(t.action===`multi-album`){let e={id:A(`multi`),name:r,description:this.descVal.trim(),posterBlob:this.posterBlob,posterName:this.posterName||void 0,posterMimeType:this.posterMime||void 0,eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,albumIds:this.selectedMultiAlbumIds,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-multi-album`,{detail:{multiAlbum:e},bubbles:!0,composed:!0})),this.closeDialog();return}let e={id:A(`item`),kind:`gallery`,title:r,description:this.descVal.trim(),mimeType:this.posterMime||`image/jpeg`,fileName:this.posterName||void 0,fileSize:this.posterBlob?.size,blob:this.posterBlob,eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,tags:[],albumIds:this.selectedAlbumIds,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-item`,{detail:{item:e},bubbles:!0,composed:!0})),this.closeDialog()}else if(t.type===`edit-item`){let e=this.clearExistingPoster?void 0:this.posterBlob??t.item.blob,i={...t.item,title:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,blob:e,fileName:this.clearExistingPoster?void 0:this.posterName||t.item.fileName,fileSize:e?.size,mimeType:this.clearExistingPoster?`text/plain`:this.posterMime||t.item.mimeType,albumIds:this.selectedAlbumIds,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-item`,{detail:{item:i},bubbles:!0,composed:!0})),this.closeDialog()}else if(t.type===`create-album`||t.type===`edit-album`){let e=t.type===`edit-album`&&!this.clearExistingPoster?this.posterBlob??t.album.posterBlob:this.posterBlob,i=t.type===`edit-album`?{...t.album,name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:e,posterName:this.clearExistingPoster?void 0:this.posterName||t.album.posterName,posterMimeType:this.clearExistingPoster?void 0:this.posterMime||t.album.posterMimeType,updatedAt:n}:{id:A(`alb`),name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:this.posterBlob,posterName:this.posterName||void 0,posterMimeType:this.posterMime||void 0,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-album`,{detail:{album:i},bubbles:!0,composed:!0})),this.closeDialog()}else if(t.type===`create-multi-album`||t.type===`edit-multi-album`){let e=t.type===`edit-multi-album`&&!this.clearExistingPoster?this.posterBlob??t.multiAlbum.posterBlob:this.posterBlob,i=t.type===`edit-multi-album`?{...t.multiAlbum,name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:e,posterName:this.clearExistingPoster?void 0:this.posterName||t.multiAlbum.posterName,posterMimeType:this.clearExistingPoster?void 0:this.posterMime||t.multiAlbum.posterMimeType,albumIds:this.selectedMultiAlbumIds,updatedAt:n}:{id:A(`multi`),name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:this.posterBlob,posterName:this.posterName||void 0,posterMimeType:this.posterMime||void 0,albumIds:this.selectedMultiAlbumIds,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-multi-album`,{detail:{multiAlbum:i},bubbles:!0,composed:!0})),this.closeDialog()}else if(t.type===`create-multi-event`||t.type===`edit-multi-event`){let e=t.type===`edit-multi-event`&&!this.clearExistingPoster?this.posterBlob??t.event.posterBlob:this.posterBlob,i=t.type===`edit-multi-event`?{...t.event,name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:e,posterName:this.clearExistingPoster?void 0:this.posterName||t.event.posterName,posterMimeType:this.clearExistingPoster?void 0:this.posterMime||t.event.posterMimeType,updatedAt:n}:{id:A(`mev`),name:r,description:this.descVal.trim(),eventDate:this.dateVal||void 0,location:this.locationVal.trim()||void 0,posterBlob:this.posterBlob,posterName:this.posterName||void 0,posterMimeType:this.posterMime||void 0,favorite:!1,createdAt:n,updatedAt:n};this.dispatchEvent(new CustomEvent(`save-multi-event`,{detail:{multiAlbumId:t.multiAlbumId,event:i},bubbles:!0,composed:!0})),this.closeDialog()}}async handleShareConfirm(){if(this.mode.type!==`share`)return;let e=this.items.filter(e=>this.selectedShareItemIds.includes(e.id));if(e.length===0){this.errorText=`Select at least one item to share.`;return}let t=e.map(e=>`• ${e.title}${e.eventDate?` (${e.eventDate})`:``}${e.location?` · ${e.location}`:``}${e.description?`: ${e.description}`:``}`).join(`
`);try{let n=await Zn(this.mode.title,t,e);this.dispatchEvent(new CustomEvent(`toast`,{detail:{message:n===`shared`?`Shared successfully`:n===`copied`?`Share summary copied to clipboard`:`Downloaded share summary`},bubbles:!0,composed:!0})),this.closeDialog()}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return;this.errorText=`Unable to share on this device.`}}renderPosterPicker(){return m`
      <div class="capture-box">
        ${this.cameraActive?m`
              <video id="camera-video" class="camera-feed" playsinline muted></video>
              <div class="capture-actions">
                <md-filled-button type="button" @click=${this.captureFrame}>
                  Capture poster
                </md-filled-button>
                <md-text-button type="button" @click=${this.stopCamera}>Cancel</md-text-button>
              </div>
            `:this.previewUrl?m`
                <img class="preview-img" src=${this.previewUrl} alt="Poster preview" />
                <div class="body-small">
                  ${this.posterName}${this.posterBlob?` (${Un(this.posterBlob.size)})`:``}
                </div>
              `:m`
                <span class="m3-icon" style="font-size:32px;color:var(--md-sys-color-primary);">
                  image
                </span>
                <div class="body-medium">Poster (upload or capture photo)</div>
              `}
        ${this.cameraActive?g:m`
              <div class="capture-actions">
                <md-filled-tonal-button type="button" @click=${()=>this.posterInputEl?.click()}>
                  ${this.previewUrl?`Change poster`:`Choose poster`}
                </md-filled-tonal-button>
                <md-outlined-button type="button" @click=${this.startCamera}>
                  Camera
                </md-outlined-button>
                ${this.previewUrl?m`
                      <md-text-button type="button" @click=${this.removePoster}>
                        Remove
                      </md-text-button>
                    `:g}
              </div>
            `}
        <input
          id="poster-input"
          type="file"
          accept="image/*"
          hidden
          @change=${this.onFileSelected}
        />
      </div>
    `}renderMultiAlbumPicker(){return m`
      <div>
        <div class="section-label label-medium">Include albums (optional)</div>
        ${this.albums.length===0?m`<div class="body-small" style="color: var(--md-sys-color-on-surface-variant);">
              No albums created yet — you can link albums later too.
            </div>`:m`
              <div class="chips-wrap">
                ${this.albums.map(e=>m`
                    <md-filter-chip
                      label=${e.name}
                      ?selected=${this.selectedMultiAlbumIds.includes(e.id)}
                      @click=${()=>this.toggleMultiAlbumSelection(e.id)}
                    ></md-filter-chip>
                  `)}
              </div>
            `}
      </div>
    `}renderDialogBody(){let e=this.mode;if(e.type===`closed`)return g;if(e.type===`install-guide`)return m`
        <span slot="headline">Install Zeno Gallery</span>
        <div slot="content" class="dialog-form">
          <div class="body-medium">
            Add Zeno Gallery to your home screen to launch it like a standalone app:
          </div>
          <div
            style="padding:12px;border-radius:var(--md-sys-shape-corner-large);background-color:var(--md-sys-color-surface-container-low);display:flex;flex-direction:column;gap:8px;"
          >
            <div class="body-small">
              <strong>Android (Chrome):</strong> Tap the browser menu (<strong>⋮</strong>) →
              <strong>Add to Home screen</strong> or <strong>Install app</strong>.
            </div>
            <div class="body-small">
              <strong>iPhone / iPad (Safari):</strong> Tap <strong>Share</strong> →
              <strong>Add to Home Screen</strong>.
            </div>
            <div class="body-small">
              <strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install</strong> icon in
              the address bar (available on <code>localhost</code> or <code>https://</code>).
            </div>
          </div>
        </div>
        <div slot="actions">
          <md-filled-button @click=${this.closeDialog}>Got it</md-filled-button>
        </div>
      `;if(e.type===`confirm-delete`)return m`
        <span slot="headline">${e.title}</span>
        <div slot="content" class="body-medium">${e.message}</div>
        <div slot="actions">
          <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
          <md-filled-button
            class="danger-btn"
            @click=${()=>{e.onConfirm(),this.closeDialog()}}
          >Delete</md-filled-button>
        </div>
      `;if(e.type===`share`)return m`
        <span slot="headline">Share from library</span>
        <div slot="content" class="dialog-form">
          ${this.errorText?m`<div class="error-banner body-small">${this.errorText}</div>`:g}
          ${this.items.length===0?m`<div class="body-medium">No items in your library yet to share.</div>`:m`
                <div class="body-medium">Choose items to share or export summary:</div>
                <div class="share-pick-list">
                  ${this.items.map(e=>{let t=this.selectedShareItemIds.includes(e.id);return m`
                      <button
                        type="button"
                        class="share-pick-row ${t?`selected`:``}"
                        @click=${()=>{this.selectedShareItemIds=t?this.selectedShareItemIds.filter(t=>t!==e.id):[...this.selectedShareItemIds,e.id]}}
                      >
                        <md-ripple></md-ripple>
                        <span class="m3-icon">${t?`check_circle`:j[e.kind].icon}</span>
                        <span
                          class="body-medium"
                          style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"
                          >${e.title}</span
                        >
                      </button>
                    `})}
                </div>
              `}
        </div>
        <div slot="actions">
          <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
          ${this.items.length>0?m`<md-filled-button @click=${this.handleShareConfirm}>Share</md-filled-button>`:g}
        </div>
      `;let t=e.type===`create-multi-album`||e.type===`edit-multi-album`||e.type===`create-item`&&e.action===`multi-album`,n=e.type===`create-multi-event`||e.type===`edit-multi-event`,r=`New gallery`;return e.type===`edit-item`?r=`Edit gallery`:e.type===`create-album`||e.type===`create-item`&&e.action===`album`?r=`New album`:e.type===`edit-album`?r=`Edit album`:e.type===`create-multi-album`||e.type===`create-item`&&e.action===`multi-album`?r=`New multiple`:e.type===`edit-multi-album`?r=`Edit multiple`:e.type===`create-multi-event`?r=`New event`:e.type===`edit-multi-event`&&(r=`Edit event`),m`
      <span slot="headline">${r}</span>
      <form slot="content" id="vault-dialog-form" class="dialog-form" @submit=${this.handleSubmit}>
        ${this.errorText?m`<div class="error-banner body-small">${this.errorText}</div>`:g}

        <md-outlined-text-field
          label="Name"
          required
          .value=${this.nameVal}
          @input=${e=>this.nameVal=e.target.value}
        ></md-outlined-text-field>

        ${this.renderPosterPicker()}

        <md-outlined-text-field
          label="Date"
          type="date"
          .value=${this.dateVal}
          @input=${e=>this.dateVal=e.target.value}
        ></md-outlined-text-field>

        <md-outlined-text-field
          label="Location"
          .value=${this.locationVal}
          @input=${e=>this.locationVal=e.target.value}
        ></md-outlined-text-field>

        <md-outlined-text-field
          label="Notes (optional)"
          type="textarea"
          rows="2"
          .value=${this.descVal}
          @input=${e=>this.descVal=e.target.value}
        ></md-outlined-text-field>

        ${!n&&t?this.renderMultiAlbumPicker():g}
      </form>
      <div slot="actions">
        <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
        <md-filled-button type="submit" form="vault-dialog-form">Save</md-filled-button>
      </div>
    `}render(){return m`
      <md-dialog @closed=${this.closeDialog}>
        ${this.renderDialogBody()}
      </md-dialog>
    `}};V([y({type:Object})],q.prototype,`mode`,void 0),V([y({type:Array})],q.prototype,`albums`,void 0),V([y({type:Array})],q.prototype,`items`,void 0),V([x(`md-dialog`)],q.prototype,`dialogEl`,void 0),V([x(`#poster-input`)],q.prototype,`posterInputEl`,void 0),V([x(`#camera-video`)],q.prototype,`cameraVideoEl`,void 0),V([b()],q.prototype,`nameVal`,void 0),V([b()],q.prototype,`dateVal`,void 0),V([b()],q.prototype,`locationVal`,void 0),V([b()],q.prototype,`descVal`,void 0),V([b()],q.prototype,`selectedAlbumIds`,void 0),V([b()],q.prototype,`selectedMultiAlbumIds`,void 0),V([b()],q.prototype,`selectedShareItemIds`,void 0),V([b()],q.prototype,`errorText`,void 0),V([b()],q.prototype,`posterBlob`,void 0),V([b()],q.prototype,`posterName`,void 0),V([b()],q.prototype,`posterMime`,void 0),V([b()],q.prototype,`previewUrl`,void 0),V([b()],q.prototype,`clearExistingPoster`,void 0),V([b()],q.prototype,`cameraActive`,void 0),q=V([v(`vault-dialogs`)],q);function Sa(e,t=Ma){let n=Ta(e,t);return n&&(n.tabIndex=0,n.focus()),n}function Ca(e,t=Ma){let n=Ea(e,t);return n&&(n.tabIndex=0,n.focus()),n}function wa(e,t=Ma){for(let n=0;n<e.length;n++){let r=e[n];if(r.tabIndex===0&&t(r))return{item:r,index:n}}return null}function Ta(e,t=Ma){for(let n of e)if(t(n))return n;return null}function Ea(e,t=Ma){for(let n=e.length-1;n>=0;n--){let r=e[n];if(t(r))return r}return null}function Da(e,t,n=Ma,r=!0){for(let i=1;i<e.length;i++){let a=(i+t)%e.length;if(a<t&&!r)return null;let o=e[a];if(n(o))return o}return e[t]?e[t]:null}function Oa(e,t,n=Ma,r=!0){for(let i=1;i<e.length;i++){let a=(t-i+e.length)%e.length;if(a>t&&!r)return null;let o=e[a];if(n(o))return o}return e[t]?e[t]:null}function ka(e,t,n=Ma,r=!0){if(t){let i=Da(e,t.index,n,r);return i&&(i.tabIndex=0,i.focus()),i}return Sa(e,n)}function Aa(e,t,n=Ma,r=!0){if(t){let i=Oa(e,t.index,n,r);return i&&(i.tabIndex=0,i.focus()),i}return Ca(e,n)}function ja(){return new Event(`request-activation`,{bubbles:!0,composed:!0})}function Ma(e){return!e.disabled}var Na={ArrowDown:`ArrowDown`,ArrowLeft:`ArrowLeft`,ArrowUp:`ArrowUp`,ArrowRight:`ArrowRight`,Home:`Home`,End:`End`},Pa=class{constructor(e){this.handleKeydown=e=>{let t=e.key;if(e.defaultPrevented||!this.isNavigableKey(t))return;let n=this.items;if(!n.length)return;let r=wa(n,this.isActivatable);e.preventDefault();let i=this.isRtl(),a=i?Na.ArrowRight:Na.ArrowLeft,o=i?Na.ArrowLeft:Na.ArrowRight,s=null;switch(t){case Na.ArrowDown:case o:s=ka(n,r,this.isActivatable,this.wrapNavigation());break;case Na.ArrowUp:case a:s=Aa(n,r,this.isActivatable,this.wrapNavigation());break;case Na.Home:s=Sa(n,this.isActivatable);break;case Na.End:s=Ca(n,this.isActivatable)}s&&r&&r.item!==s&&(r.item.tabIndex=-1)},this.onDeactivateItems=()=>{let e=this.items;for(let t of e)this.deactivateItem(t)},this.onRequestActivation=e=>{this.onDeactivateItems();let t=e.target;this.activateItem(t),t.focus()},this.onSlotchange=()=>{let e=this.items,t=!1;for(let n of e)!n.disabled&&n.tabIndex>-1&&!t?(t=!0,n.tabIndex=0):n.tabIndex=-1;if(t)return;let n=Ta(e,this.isActivatable);n&&(n.tabIndex=0)};let{isItem:t,getPossibleItems:n,isRtl:r,deactivateItem:i,activateItem:a,isNavigableKey:o,isActivatable:s,wrapNavigation:c}=e;this.isItem=t,this.getPossibleItems=n,this.isRtl=r,this.deactivateItem=i,this.activateItem=a,this.isNavigableKey=o,this.isActivatable=s,this.wrapNavigation=c??(()=>!0)}get items(){let e=this.getPossibleItems(),t=[];for(let n of e){if(this.isItem(n)){t.push(n);continue}let e=n.item;e&&this.isItem(e)&&t.push(e)}return t}activateNextItem(){let e=this.items,t=wa(e,this.isActivatable);return t&&(t.item.tabIndex=-1),ka(e,t,this.isActivatable,this.wrapNavigation())}activatePreviousItem(){let e=this.items,t=wa(e,this.isActivatable);return t&&(t.item.tabIndex=-1),Aa(e,t,this.isActivatable,this.wrapNavigation())}},Fa=new Set(Object.values(Na)),Ia=class extends _{get items(){return this.listController.items}constructor(){super(),this.listController=new Pa({isItem:e=>e.hasAttribute(`md-list-item`),getPossibleItems:()=>this.slotItems,isRtl:()=>getComputedStyle(this).direction===`rtl`,deactivateItem:e=>{e.tabIndex=-1},activateItem:e=>{e.tabIndex=0},isNavigableKey:e=>Fa.has(e),isActivatable:e=>!e.disabled&&e.type!==`text`}),this.internals=this.attachInternals(),this.internals.role=`list`,this.addEventListener(`keydown`,this.listController.handleKeydown)}render(){return m`
      <slot
        @deactivate-items=${this.listController.onDeactivateItems}
        @request-activation=${this.listController.onRequestActivation}
        @slotchange=${this.listController.onSlotchange}>
      </slot>
    `}activateNextItem(){return this.listController.activateNextItem()}activatePreviousItem(){return this.listController.activatePreviousItem()}};S([Qe({flatten:!0})],Ia.prototype,`slotItems`,void 0);var La=o`:host{background:var(--md-list-container-color, var(--md-sys-color-surface, #fef7ff));color:unset;display:flex;flex-direction:column;outline:none;padding:8px 0;position:relative}
`;La.styleSheet;var Ra=class extends Ia{};Ra.styles=[La],Ra=S([v(`md-list`)],Ra);var za=class extends _{constructor(){super(...arguments),this.multiline=!1}render(){return m`
      <slot name="container"></slot>
      <slot class="non-text" name="start"></slot>
      <div class="text">
        <slot name="overline" @slotchange=${this.handleTextSlotChange}></slot>
        <slot
          class="default-slot"
          @slotchange=${this.handleTextSlotChange}></slot>
        <slot name="headline" @slotchange=${this.handleTextSlotChange}></slot>
        <slot
          name="supporting-text"
          @slotchange=${this.handleTextSlotChange}></slot>
      </div>
      <slot class="non-text" name="trailing-supporting-text"></slot>
      <slot class="non-text" name="end"></slot>
    `}handleTextSlotChange(){let e=!1,t=0;for(let n of this.textSlots)if(Ba(n)&&(t+=1),t>1){e=!0;break}this.multiline=e}};S([y({type:Boolean,reflect:!0})],za.prototype,`multiline`,void 0),S([Ze(`.text slot`)],za.prototype,`textSlots`,void 0);function Ba(e){for(let t of e.assignedNodes({flatten:!0})){let e=t.nodeType===Node.ELEMENT_NODE,n=t.nodeType===Node.TEXT_NODE&&t.textContent?.match(/\S/);if(e||n)return!0}return!1}var Va=o`:host{color:var(--md-sys-color-on-surface, #1d1b20);font-family:var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto));font-size:var(--md-sys-typescale-body-large-size, 1rem);font-weight:var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400));line-height:var(--md-sys-typescale-body-large-line-height, 1.5rem);align-items:center;box-sizing:border-box;display:flex;gap:16px;min-height:56px;overflow:hidden;padding:12px 16px;position:relative;text-overflow:ellipsis}:host([multiline]){min-height:72px}[name=overline]{color:var(--md-sys-color-on-surface-variant, #49454f);font-family:var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto));font-size:var(--md-sys-typescale-label-small-size, 0.6875rem);font-weight:var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500));line-height:var(--md-sys-typescale-label-small-line-height, 1rem)}[name=supporting-text]{color:var(--md-sys-color-on-surface-variant, #49454f);font-family:var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto));font-size:var(--md-sys-typescale-body-medium-size, 0.875rem);font-weight:var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400));line-height:var(--md-sys-typescale-body-medium-line-height, 1.25rem)}[name=trailing-supporting-text]{color:var(--md-sys-color-on-surface-variant, #49454f);font-family:var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto));font-size:var(--md-sys-typescale-label-small-size, 0.6875rem);font-weight:var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500));line-height:var(--md-sys-typescale-label-small-line-height, 1rem)}[name=container]::slotted(*){inset:0;position:absolute}.default-slot{display:inline}.default-slot,.text ::slotted(*){overflow:hidden;text-overflow:ellipsis}.text{display:flex;flex:1;flex-direction:column;overflow:hidden}
`;Va.styleSheet;var Ha=class extends za{};Ha.styles=[Va],Ha=S([v(`md-item`)],Ha);var Ua=Ft(_),Wa=class extends Ua{constructor(){super(...arguments),this.disabled=!1,this.type=`text`,this.isListItem=!0,this.href=``,this.target=``}get isDisabled(){return this.disabled&&this.type!==`link`}willUpdate(e){this.href&&(this.type=`link`),super.willUpdate(e)}render(){return this.renderListItem(m`
      <md-item>
        <div slot="container">
          ${this.renderRipple()} ${this.renderFocusRing()}
        </div>
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `)}renderListItem(e){let t=this.type===`link`,n;switch(this.type){case`link`:n=Dt`a`;break;case`button`:n=Dt`button`;break;default:case`text`:n=Dt`li`}let r=this.type!==`text`,i=t&&this.target?this.target:g;return kt`
      <${n}
        id="item"
        tabindex="${this.isDisabled||!r?-1:0}"
        ?disabled=${this.isDisabled}
        role="listitem"
        aria-selected=${this.ariaSelected||g}
        aria-checked=${this.ariaChecked||g}
        aria-expanded=${this.ariaExpanded||g}
        aria-haspopup=${this.ariaHasPopup||g}
        class="list-item ${C(this.getRenderClasses())}"
        href=${this.href||g}
        target=${i}
        @focus=${this.onFocus}
      >${e}</${n}>
    `}renderRipple(){return this.type===`text`?g:m` <md-ripple
      part="ripple"
      for="item"
      ?disabled=${this.isDisabled}></md-ripple>`}renderFocusRing(){return this.type===`text`?g:m` <md-focus-ring
      @visibility-changed=${this.onFocusRingVisibilityChanged}
      part="focus-ring"
      for="item"
      inward></md-focus-ring>`}onFocusRingVisibilityChanged(e){}getRenderClasses(){return{disabled:this.isDisabled}}renderBody(){return m`
      <slot></slot>
      <slot name="overline" slot="overline"></slot>
      <slot name="headline" slot="headline"></slot>
      <slot name="supporting-text" slot="supporting-text"></slot>
      <slot
        name="trailing-supporting-text"
        slot="trailing-supporting-text"></slot>
    `}onFocus(){this.tabIndex===-1&&this.dispatchEvent(ja())}focus(){this.listItemRoot?.focus()}click(){this.listItemRoot?this.listItemRoot.click():super.click()}};Wa.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},S([y({type:Boolean,reflect:!0})],Wa.prototype,`disabled`,void 0),S([y({reflect:!0})],Wa.prototype,`type`,void 0),S([y({type:Boolean,attribute:`md-list-item`,reflect:!0})],Wa.prototype,`isListItem`,void 0),S([y()],Wa.prototype,`href`,void 0),S([y()],Wa.prototype,`target`,void 0),S([x(`.list-item`)],Wa.prototype,`listItemRoot`,void 0);var Ga=o`:host{display:flex;gap:16px;-webkit-tap-highlight-color:rgba(0,0,0,0);--md-ripple-hover-color: var(--md-list-item-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));--md-ripple-hover-opacity: var(--md-list-item-hover-state-layer-opacity, 0.08);--md-ripple-pressed-color: var(--md-list-item-pressed-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));--md-ripple-pressed-opacity: var(--md-list-item-pressed-state-layer-opacity, 0.12)}:host(:is([type=button]:not([disabled]),[type=link])){cursor:pointer}md-focus-ring{z-index:1;--md-focus-ring-shape: 8px}a,button,li{background:none;border:none;cursor:inherit;padding:0;margin:0;text-align:unset;text-decoration:none}.list-item{border-radius:inherit;display:flex;flex:1;gap:inherit;max-width:inherit;min-width:inherit;outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);width:100%}.list-item.interactive{cursor:pointer}.list-item.disabled{opacity:var(--md-list-item-disabled-opacity, 0.3);pointer-events:none}[slot=container]{pointer-events:none}md-ripple{border-radius:inherit}md-item{border-radius:inherit;flex:1;height:100%;color:var(--md-list-item-label-text-color, var(--md-sys-color-on-surface, #1d1b20));font-family:var(--md-list-item-label-text-font, var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto)));font-size:var(--md-list-item-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));line-height:var(--md-list-item-label-text-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));font-weight:var(--md-list-item-label-text-weight, var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)));min-height:var(--md-list-item-one-line-container-height, 56px);padding-top:var(--md-list-item-top-space, 12px);padding-bottom:var(--md-list-item-bottom-space, 12px);padding-inline-start:var(--md-list-item-leading-space, 16px);padding-inline-end:var(--md-list-item-trailing-space, 16px);gap:inherit}md-item[multiline]{min-height:var(--md-list-item-two-line-container-height, 72px)}[slot=supporting-text]{color:var(--md-list-item-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));font-family:var(--md-list-item-supporting-text-font, var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto)));font-size:var(--md-list-item-supporting-text-size, var(--md-sys-typescale-body-medium-size, 0.875rem));line-height:var(--md-list-item-supporting-text-line-height, var(--md-sys-typescale-body-medium-line-height, 1.25rem));font-weight:var(--md-list-item-supporting-text-weight, var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400)))}[slot=trailing-supporting-text]{color:var(--md-list-item-trailing-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));font-family:var(--md-list-item-trailing-supporting-text-font, var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto)));font-size:var(--md-list-item-trailing-supporting-text-size, var(--md-sys-typescale-label-small-size, 0.6875rem));line-height:var(--md-list-item-trailing-supporting-text-line-height, var(--md-sys-typescale-label-small-line-height, 1rem));font-weight:var(--md-list-item-trailing-supporting-text-weight, var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500)))}:is([slot=start],[slot=end])::slotted(*){fill:currentColor}[slot=start]{color:var(--md-list-item-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f))}[slot=end]{color:var(--md-list-item-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f))}@media(forced-colors: active){.disabled slot{color:GrayText}.list-item.disabled{color:GrayText;opacity:1}}
`;Ga.styleSheet;var Ka=class extends Wa{};Ka.styles=[Ga],Ka=S([v(`md-list-item`)],Ka);var qa=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.multiAlbums=[],this.favoritesOnly=!1,this.voiceListening=!1,this.desktop=!P(),this.searchQuery=``}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 10px 16px 96px;
      }

      .home-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .home-top-row {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* Quick action pills row — Neumorphic extruded pills */
      .action-pills {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .pill-btn {
        position: relative;
        height: 50px;
        border-radius: var(--md-sys-shape-corner-full);
        border: var(--neu-border);
        background: var(--neu-bg);
        color: var(--md-sys-color-on-surface);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        box-shadow: var(--neu-shadow-sm);
        font-family: var(--md-sys-typescale-label-large-font);
        font-size: var(--md-sys-typescale-label-large-size);
        font-weight: var(--md-sys-typescale-label-large-weight);
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .pill-btn:active {
        transform: scale(0.97);
        box-shadow: var(--neu-shadow-inset);
      }

      .pill-btn.fav-active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-tertiary);
      }

      .pill-btn.share-pill {
        color: var(--md-sys-color-primary);
      }

      /* Uniform Neumorphic Section Cards (Gallery, Albums, Multiple albums) */
      .sections-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .section-card {
        position: relative;
        width: 100%;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-card);
        padding: 16px;
        background: var(--neu-bg);
        color: var(--md-sys-color-on-surface);
        box-shadow: var(--neu-shadow-raised);
        cursor: pointer;
        text-align: left;
        display: flex;
        align-items: center;
        gap: 14px;
        min-height: 82px;
        overflow: hidden;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .section-card:active {
        transform: scale(0.985);
        box-shadow: var(--neu-shadow-inset);
      }

      .section-icon-badge {
        width: 50px;
        height: 50px;
        border-radius: var(--md-sys-shape-corner-medium);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .section-icon-badge.secondary {
        color: var(--md-sys-color-secondary);
      }

      .section-icon-badge.tertiary {
        color: var(--md-sys-color-tertiary);
      }

      .section-info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .section-arrow {
        width: 36px;
        height: 36px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .tile-title {
        color: var(--md-sys-color-on-surface);
      }

      .tile-sub {
        color: var(--md-sys-color-on-surface-variant);
      }

      .filter-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-tertiary);
      }

      .home-empty-card {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset);
        text-align: left;
      }

      .home-empty-card .empty-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .home-empty-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .home-top-row {
        display: grid;
        grid-template-columns: minmax(0, 1.55fr) minmax(220px, 1fr);
        gap: 14px;
        align-items: center;
      }

      :host([desktop]) .sections-stack {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .section-card {
        min-height: 112px;
        padding: 18px;
      }
    `]}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}toggleFavoritesFilter(){this.dispatchEvent(new CustomEvent(`toggle-favorites-filter`,{bubbles:!0,composed:!0}))}openShare(){this.dispatchEvent(new CustomEvent(`open-share`,{bubbles:!0,composed:!0}))}triggerVoiceSearch(){this.dispatchEvent(new CustomEvent(`voice-search`,{detail:{onResult:e=>{this.searchQuery=e}},bubbles:!0,composed:!0}))}handleSearchKeydown(e){e.key===`Enter`&&this.searchQuery.trim()&&this.navigate({screen:`search`,initialQuery:this.searchQuery.trim()})}render(){let e=this.items.filter(e=>e.showOnMainSite!==!1),t=this.favoritesOnly?e.filter(e=>e.favorite):e,n=this.favoritesOnly?this.albums.filter(e=>e.favorite):this.albums,r=this.favoritesOnly?this.multiAlbums.filter(e=>e.favorite):this.multiAlbums,i=this.searchQuery.trim(),a=i?t.filter(e=>Wn(e,i,this.albums)):[],o=i?n.filter(e=>Gn(e,i)):[],s=i?r.filter(e=>Kn(e,i,this.albums)):[],c=t.reduce((e,t)=>e+(t.realPhotoCount??t.photos?.length??0),0),l=n.reduce((e,t)=>e+(t.realPhotoCount??t.photos?.length??0),0),u=r.reduce((e,t)=>e+(t.events?.length??0),0);return m`
      <div class="home-stack">
        <div class="home-top-row">
          <div class="m3-search-bar" role="search">
            <span class="m3-icon search-leading">search</span>
            <input
              type="search"
              aria-label="Search library"
              placeholder="Search events, albums, locations…"
              .value=${this.searchQuery}
              @input=${e=>this.searchQuery=e.target.value}
              @keydown=${this.handleSearchKeydown}
            />
            ${this.searchQuery?m`
                  <md-icon-button
                    aria-label="Clear search"
                    @click=${()=>this.searchQuery=``}
                  >
                    <span class="m3-icon">close</span>
                  </md-icon-button>
                `:g}
            <md-icon-button
              class=${this.voiceListening?`listening`:``}
              aria-label="Voice search"
              @click=${this.triggerVoiceSearch}
            >
              <span class="m3-icon ${this.voiceListening?`filled`:``}">mic</span>
            </md-icon-button>
          </div>

          <div class="action-pills" role="group" aria-label="Quick actions">
            <button
              type="button"
              class="pill-btn ${this.favoritesOnly?`fav-active`:``}"
              @click=${this.toggleFavoritesFilter}
            >
              <md-ripple></md-ripple>
              <span class="m3-icon ${this.favoritesOnly?`filled`:``}" style="font-size:20px;">
                favorite
              </span>
              <span>Favorite</span>
            </button>

            <button type="button" class="pill-btn share-pill" @click=${this.openShare}>
              <md-ripple></md-ripple>
              <span class="m3-icon" style="font-size:20px;">share</span>
              <span>Share</span>
            </button>
          </div>
        </div>

        ${this.favoritesOnly?m`
              <div class="filter-banner">
                <span class="label-medium">Showing favorites only</span>
                <md-text-button
                  style="--md-text-button-container-height:32px;--md-text-button-label-text-color:var(--md-sys-color-on-tertiary-container);"
                  @click=${this.toggleFavoritesFilter}
                >
                  Show all
                </md-text-button>
              </div>
            `:g}

        ${i?m`
              <div class="section-header">
                <span class="title-small">
                  Matches (${a.length+o.length+s.length})
                </span>
                <md-text-button
                  @click=${()=>this.navigate({screen:`search`,initialQuery:i})}
                >
                  Full search
                </md-text-button>
              </div>
              ${a.length+o.length+s.length===0?m`
                    <div class="empty-state">
                      <div class="empty-icon"><span class="m3-icon">search_off</span></div>
                      <div class="title-medium">No results for "${i}"</div>
                      <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                        Try a different name, location, or album.
                      </div>
                    </div>
                  `:m`
                    <md-list class="expressive-list">
                      ${a.slice(0,6).map(e=>m`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${()=>this.navigate({screen:`item-detail`,itemId:e.id})}
                            >
                              <div slot="start" class="leading-circle">
                                <span class="m3-icon">${j[e.kind].icon}</span>
                              </div>
                              <div slot="headline">${e.title}</div>
                              <div slot="supporting-text">
                                ${j[e.kind].label}${e.eventDate?` · ${e.eventDate}`:``}${e.location?` · ${e.location}`:``}
                              </div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `)}
                      ${o.slice(0,3).map(e=>m`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${()=>this.navigate({screen:`album-detail`,albumId:e.id})}
                            >
                              <div slot="start" class="leading-circle secondary">
                                <span class="m3-icon filled">photo_album</span>
                              </div>
                              <div slot="headline">${e.name}</div>
                              <div slot="supporting-text">Album</div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `)}
                    </md-list>
                  `}
            `:m`
              <div class="sections-stack" aria-label="Library sections">
                <button
                  type="button"
                  class="section-card"
                  @click=${()=>this.navigate({screen:`gallery`,filterKind:`all`})}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge">
                    <span class="m3-icon filled" style="font-size:26px;">photo_library</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Gallery</div>
                    <div class="body-small tile-sub">
                      ${t.length===0?this.favoritesOnly?`No favorite items`:`0 entries`:`${t.length} ${t.length===1?`entry`:`entries`}${c>0?` · ${c} photos`:``}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>

                <button
                  type="button"
                  class="section-card"
                  @click=${()=>this.navigate({screen:`albums`})}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge secondary">
                    <span class="m3-icon filled" style="font-size:26px;">photo_album</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Albums</div>
                    <div class="body-small tile-sub">
                      ${n.length===0?this.favoritesOnly?`No favorite albums`:`0 albums`:`${n.length} ${n.length===1?`album`:`albums`}${l>0?` · ${l} photos`:``}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>

                <button
                  type="button"
                  class="section-card"
                  @click=${()=>this.navigate({screen:`multi-albums`})}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge tertiary">
                    <span class="m3-icon filled" style="font-size:26px;">layers</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Multiple albums</div>
                    <div class="body-small tile-sub">
                      ${r.length===0?this.favoritesOnly?`No favorites`:`0 collections`:`${r.length} ${r.length===1?`collection`:`collections`}${u>0?` · ${u} events`:``}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>
              </div>

              ${t.length===0&&n.length===0&&r.length===0?m`
                    <div class="home-empty-card">
                      <div class="empty-icon">
                        <span class="m3-icon">${this.favoritesOnly?`favorite`:`auto_awesome`}</span>
                      </div>
                      <div class="home-empty-text">
                        <div class="title-small">
                          ${this.favoritesOnly?`No favorite items yet`:`Start building your gallery`}
                        </div>
                        <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                          ${this.favoritesOnly?`Star items, albums, or collections to see them here.`:`Tap the edit button below to create Gallery, Album, or Multiple.`}
                        </div>
                      </div>
                    </div>
                  `:g}
            `}
      </div>
    `}};V([y({type:Array})],qa.prototype,`items`,void 0),V([y({type:Array})],qa.prototype,`albums`,void 0),V([y({type:Array})],qa.prototype,`multiAlbums`,void 0),V([y({type:Boolean})],qa.prototype,`favoritesOnly`,void 0),V([y({type:Boolean})],qa.prototype,`voiceListening`,void 0),V([y({type:Boolean,reflect:!0})],qa.prototype,`desktop`,void 0),V([b()],qa.prototype,`searchQuery`,void 0),qa=V([v(`vault-home-view`)],qa);var Ja=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.desktop=!P(),this.selectedIds=[],this.selectMode=!1}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .top-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 14px;
      }

      .top-right {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .selection-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        margin-bottom: 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .card-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .cover-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        overflow: hidden;
        padding: 7px 7px 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .cover-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .cover-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .card-cover {
        position: relative;
        width: 100%;
        height: 144px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .card-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .glass-count {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 4px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(24, 22, 34, 0.65);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-on-primary);
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .fav-pill {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 30px;
        height: 30px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .card-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .card-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `]}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}openCreate(e){this.dispatchEvent(new CustomEvent(`open-create`,{detail:{action:e},bubbles:!0,composed:!0}))}toggleSelect(e){this.selectedIds=this.selectedIds.includes(e)?this.selectedIds.filter(t=>t!==e):[...this.selectedIds,e]}handleItemTap(e){this.selectMode?this.toggleSelect(e.id):this.navigate({screen:`item-detail`,itemId:e.id})}bulkFavorite(){this.dispatchEvent(new CustomEvent(`bulk-favorite`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}bulkDelete(){this.dispatchEvent(new CustomEvent(`bulk-delete`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}bulkShare(){this.dispatchEvent(new CustomEvent(`bulk-share-items`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}getPosterUrl(e){if(e.coverUrl)return e.coverUrl;if(e.blob&&(e.mimeType.startsWith(`image/`)||e.kind===`photo`||e.kind===`gallery`)&&e.blob)return M.getUrl(e.id,e.blob);if(e.photos?.[0])return R(e.photos[0])}render(){let e=qn(this.items.filter(e=>e.showOnMainSite!==!1),this.settings?.sortBy??`newest`);return m`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${e.length} ${e.length===1?`entry`:`entries`}
        </span>
        <div class="top-right">
          ${e.length>0?m`
                <md-icon-button
                  aria-label="Toggle selection mode"
                  @click=${()=>{this.selectMode=!this.selectMode,this.selectedIds=[]}}
                >
                  <span class="m3-icon">${this.selectMode?`close`:`checklist`}</span>
                </md-icon-button>
              `:g}
          <md-filled-tonal-button @click=${()=>this.openCreate(`gallery`)}>
            <span slot="icon" class="m3-icon">add_photo_alternate</span>
            New gallery
          </md-filled-tonal-button>
        </div>
      </div>

      ${this.selectMode?m`
            <div class="selection-bar">
              <span class="title-small">${this.selectedIds.length} selected</span>
              <div style="display:flex;gap:4px;">
                <md-icon-button
                  aria-label="Favorite selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkFavorite}
                >
                  <span class="m3-icon">favorite</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Share selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkShare}
                >
                  <span class="m3-icon">share</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Delete selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkDelete}
                >
                  <span class="m3-icon">delete</span>
                </md-icon-button>
              </div>
            </div>
          `:g}

      ${e.length===0?m`
            <div class="empty-state">
              <div class="empty-icon">
                <span class="m3-icon filled">photo_library</span>
              </div>
              <div class="title-medium">No gallery entries yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a gallery entry with Name, Poster, Date & Location, then upload photos inside.
              </div>
              <md-filled-tonal-button @click=${()=>this.openCreate(`gallery`)}>
                <span slot="icon" class="m3-icon">add_circle</span>
                Create gallery
              </md-filled-tonal-button>
            </div>
          `:m`
            <div class="card-grid">
              ${e.map(e=>{let t=this.getPosterUrl(e),n=this.selectedIds.includes(e.id),r=e.realPhotoCount??e.photos?.length??0,i=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                  <button
                    type="button"
                    class="cover-card ${n?`selected`:``}"
                    @click=${()=>this.handleItemTap(e)}
                  >
                    <md-ripple></md-ripple>
                    <div class="card-cover">
                      ${t?m`<img src=${t} alt=${e.title} />`:m`<span class="m3-icon filled" style="font-size:38px;"
                            >${j[e.kind].icon}</span
                          >`}
                      <div class="glass-count label-small">
                        <span class="m3-icon" style="font-size:13px;">photo_library</span>
                        ${r}
                      </div>
                      ${this.selectMode?m`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${n?`filled`:``}" style="font-size:18px;">
                                ${n?`check_circle`:`radio_button_unchecked`}
                              </span>
                            </div>
                          `:e.favorite?m`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `:g}
                    </div>
                    <div class="card-body">
                      <span class="title-small ellipsis">${e.title}</span>
                      ${i?m`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${i}
                            </span>
                          `:g}
                    </div>
                  </button>
                `})}
            </div>
          `}
    `}};V([y({type:Array})],Ja.prototype,`items`,void 0),V([y({type:Array})],Ja.prototype,`albums`,void 0),V([y({type:Object})],Ja.prototype,`settings`,void 0),V([y({type:Boolean,reflect:!0})],Ja.prototype,`desktop`,void 0),V([b()],Ja.prototype,`selectedIds`,void 0),V([b()],Ja.prototype,`selectMode`,void 0),Ja=V([v(`vault-gallery-view`)],Ja);var Ya=24,J=class extends _{constructor(...e){super(...e),this.photos=[],this.ownerTitle=`Event`,this.readonly=!1,this.desktop=!P(),this.viewerIndex=null,this.renderLimit=Ya}static{this.styles=[B,o`
      :host {
        display: block;
      }

      .section-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 14px 0 10px;
      }

      .photo-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }

      .photo-tile {
        position: relative;
        aspect-ratio: 1;
        border-radius: var(--md-sys-shape-corner-large);
        overflow: hidden;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        padding: 4px;
        cursor: pointer;
        content-visibility: auto;
        contain-intrinsic-size: auto 130px;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .photo-tile:active {
        transform: scale(0.96);
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .photo-tile img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: calc(var(--md-sys-shape-corner-large) - 4px);
      }

      .lightbox {
        position: fixed;
        inset: 0;
        z-index: 80;
        background-color: rgba(24, 22, 34, 0.96);
        backdrop-filter: blur(18px);
        color: var(--md-sys-color-inverse-on-surface);
        display: flex;
        flex-direction: column;
        animation: lbFade var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes lbFade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .lb-top {
        height: 64px;
        padding: 0 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .lb-top md-icon-button,
      .lb-nav md-icon-button {
        --md-icon-button-icon-color: var(--md-sys-color-inverse-on-surface);
      }

      .lb-stage {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }

      .lb-stage img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: var(--md-sys-shape-corner-medium);
      }

      .lb-bottom {
        padding: 10px 16px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .lb-nav {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      :host([desktop]) .photo-grid {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 14px;
      }
    `]}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect(),this.observer=void 0}updated(e){e.has(`ownerTitle`)&&(this.renderLimit=Ya),this.setupSentinelObserver()}setupSentinelObserver(){this.observer?.disconnect();let e=this.sentinelEl;!e||this.renderLimit>=this.photos.length||(typeof IntersectionObserver>`u`?this.renderLimit=this.photos.length:(this.observer=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(this.renderLimit=Math.min(this.photos.length,this.renderLimit+Ya))},{rootMargin:`280px 0px`}),this.observer.observe(e)))}openPicker(){this.fileInputEl?.click()}onFilesPicked(e){let t=e.target,n=Array.from(t.files??[]).filter(e=>e.type.startsWith(`image/`)||/\.(jpe?g|png|webp|gif|heic|heif|avif|bmp)$/i.test(e.name));if(t.value=``,n.length===0)return;let r=Date.now(),i=n.map((e,t)=>({id:A(`ph_${t}`),blob:e,fileName:e.name,mimeType:e.type||`image/jpeg`,size:e.size,createdAt:r+t}));this.dispatchEvent(new CustomEvent(`upload-photos`,{detail:{photos:i},bubbles:!0,composed:!0}))}async shareSinglePhoto(e){if(e.blob){let t=new File([e.blob],e.fileName||`photo.jpg`,{type:e.mimeType||`image/jpeg`});if(navigator.share&&navigator.canShare?.({files:[t]}))try{await navigator.share({title:this.ownerTitle,files:[t]});return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}Ir(e);return}let t=z(e);t&&await Xn(this.ownerTitle,e.fileName||`Photo`,t)}requestDelete(e){this.dispatchEvent(new CustomEvent(`delete-photo`,{detail:{photo:e},bubbles:!0,composed:!0})),this.photos.length<=1?this.viewerIndex=null:this.viewerIndex!==null&&this.viewerIndex>=this.photos.length-1&&(this.viewerIndex=Math.max(0,this.photos.length-2))}render(){let e=this.viewerIndex!==null&&this.photos[this.viewerIndex]?this.photos[this.viewerIndex]:null;return m`
      <input
        id="multi-photo-input"
        type="file"
        accept="image/*"
        multiple
        hidden
        @change=${this.onFilesPicked}
      />

      <div class="section-head">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          Photos (${this.photos.length})
        </span>
        ${this.readonly?g:m`
              <md-filled-tonal-button @click=${()=>this.fileInputEl?.click()}>
                <span slot="icon" class="m3-icon">add_photo_alternate</span>
                Upload photos
              </md-filled-tonal-button>
            `}
      </div>

      ${this.photos.length===0?m`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon">add_photo_alternate</span></div>
              <div class="title-medium">No photos uploaded yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                ${this.readonly?`Photos in ${this.ownerTitle} will appear here.`:`Upload one or multiple photos to keep them inside ${this.ownerTitle}.`}
              </div>
              ${this.readonly?g:m`
                    <md-filled-tonal-button @click=${()=>this.fileInputEl?.click()}>
                      <span slot="icon" class="m3-icon">upload</span>
                      Choose photos
                    </md-filled-tonal-button>
                  `}
            </div>
          `:m`
            <div class="photo-grid">
              ${this.photos.slice(0,this.renderLimit).map((e,t)=>{let n=R(e);return m`
                  <button
                    type="button"
                    class="photo-tile"
                    aria-label=${e.fileName||`Photo ${t+1}`}
                    @click=${()=>this.viewerIndex=t}
                  >
                    <md-ripple></md-ripple>
                    <img src=${n} alt=${e.fileName} loading="lazy" decoding="async" />
                  </button>
                `})}
            </div>
            ${this.renderLimit<this.photos.length?m`
                  <div
                    id="lazy-sentinel"
                    style="display:flex;justify-content:center;padding:16px 0;"
                  >
                    <md-filled-tonal-button
                      @click=${()=>this.renderLimit=Math.min(this.photos.length,this.renderLimit+Ya)}
                    >
                      Load more (${this.photos.length-this.renderLimit} remaining)
                    </md-filled-tonal-button>
                  </div>
                `:g}
          `}

      ${e&&this.viewerIndex!==null?m`
            <div class="lightbox" role="dialog" aria-label="Photo viewer">
              <div class="lb-top">
                <md-icon-button
                  aria-label="Close photo viewer"
                  @click=${()=>this.viewerIndex=null}
                >
                  <span class="m3-icon">close</span>
                </md-icon-button>
                <span class="title-small">
                  ${this.viewerIndex+1} / ${this.photos.length}
                </span>
                <div style="display:flex;align-items:center;">
                  <md-icon-button
                    aria-label="Download original photo"
                    @click=${()=>Ir(e)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                  <md-icon-button
                    aria-label="Share photo"
                    @click=${()=>void this.shareSinglePhoto(e)}
                  >
                    <span class="m3-icon">share</span>
                  </md-icon-button>
                  ${this.readonly?g:m`
                        <md-icon-button
                          aria-label="Delete photo"
                          @click=${()=>this.requestDelete(e)}
                        >
                          <span class="m3-icon">delete</span>
                        </md-icon-button>
                      `}
                </div>
              </div>

              <div class="lb-stage">
                <img
                  src=${z(e)}
                  alt=${e.fileName}
                />
              </div>

              <div class="lb-bottom">
                <div style="min-width:0;">
                  <div
                    class="body-medium"
                    style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                  >
                    ${e.fileName}
                  </div>
                  <div class="body-small" style="opacity:0.75;">
                    ${Un(e.size)}
                  </div>
                </div>
                ${this.photos.length>1?m`
                      <div class="lb-nav">
                        <md-icon-button
                          aria-label="Previous photo"
                          @click=${()=>this.viewerIndex=(this.viewerIndex-1+this.photos.length)%this.photos.length}
                        >
                          <span class="m3-icon">chevron_left</span>
                        </md-icon-button>
                        <md-icon-button
                          aria-label="Next photo"
                          @click=${()=>this.viewerIndex=(this.viewerIndex+1)%this.photos.length}
                        >
                          <span class="m3-icon">chevron_right</span>
                        </md-icon-button>
                      </div>
                    `:g}
              </div>
            </div>
          `:g}
    `}};V([y({type:Array})],J.prototype,`photos`,void 0),V([y({type:String})],J.prototype,`ownerTitle`,void 0),V([y({type:Boolean})],J.prototype,`readonly`,void 0),V([y({type:Boolean,reflect:!0})],J.prototype,`desktop`,void 0),V([x(`#multi-photo-input`)],J.prototype,`fileInputEl`,void 0),V([x(`#lazy-sentinel`)],J.prototype,`sentinelEl`,void 0),V([b()],J.prototype,`viewerIndex`,void 0),V([b()],J.prototype,`renderLimit`,void 0),J=V([v(`vault-photo-gallery`)],J);var Xa=class extends _{constructor(...e){super(...e),this.albums=[],this.items=[],this.desktop=!P(),this.selectedIds=[],this.selectMode=!1}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .top-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 14px;
      }

      .top-right {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .selection-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        margin-bottom: 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .album-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .album-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        overflow: hidden;
        padding: 7px 7px 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .album-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .album-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .album-cover {
        position: relative;
        width: 100%;
        height: 144px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .album-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .glass-count {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 4px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(24, 22, 34, 0.65);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-on-primary);
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .fav-pill {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 30px;
        height: 30px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .album-card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .album-hero {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 10px;
        overflow: hidden;
        margin-bottom: 16px;
      }

      .hero-cover {
        position: relative;
        width: 100%;
        min-height: 196px;
        height: 216px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .hero-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .hero-fav-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: var(--md-sys-elevation-level1);
      }

      .poster-overlay {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 16px 14px;
        background: linear-gradient(
          to top,
          rgba(24, 22, 34, 0.88) 0%,
          rgba(24, 22, 34, 0.45) 60%,
          rgba(24, 22, 34, 0) 100%
        );
        color: var(--md-sys-color-on-primary);
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
      }

      .poster-overlay.no-image {
        background: linear-gradient(
          to top,
          rgba(43, 40, 56, 0.9) 0%,
          rgba(43, 40, 56, 0.72) 100%
        );
        padding: 12px 16px;
      }

      .hero-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .hero-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .album-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .album-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }

      :host([desktop]) .album-hero {
        display: grid;
        grid-template-columns: minmax(180px, 32%) minmax(0, 1fr);
        gap: 18px;
        align-items: center;
      }

      :host([desktop]) .hero-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `]}triggerPhotoUpload(){this.photoGalleryEl?.openPicker()}updated(e){if((e.has(`albumId`)||e.has(`albums`))&&this.albumId){let e=this.albums.find(e=>e.id===this.albumId);e&&!e.photosLoaded&&this.dispatchEvent(new CustomEvent(`request-load-album-photos`,{detail:{albumId:e.id},bubbles:!0,composed:!0}))}}navigate(e){let t=e?{screen:`album-detail`,albumId:e}:{screen:`albums`};this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:t},bubbles:!0,composed:!0}))}findCoverUrl(e){if(e.coverUrl)return e.coverUrl;if(e.heroUrl)return e.heroUrl;if(e.posterBlob)return M.getUrl(`alb_poster_${e.id}`,e.posterBlob);let t=e.photos?.[0];if(t)return R(t)}toggleSelect(e){this.selectedIds=this.selectedIds.includes(e)?this.selectedIds.filter(t=>t!==e):[...this.selectedIds,e]}handleAlbumTap(e){this.selectMode?this.toggleSelect(e.id):this.navigate(e.id)}bulkFavorite(){this.dispatchEvent(new CustomEvent(`bulk-favorite-albums`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}bulkShare(){this.dispatchEvent(new CustomEvent(`bulk-share-albums`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0}))}bulkDelete(){this.dispatchEvent(new CustomEvent(`bulk-delete-albums`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}renderAlbumsList(){return m`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${this.albums.length} ${this.albums.length===1?`album`:`albums`}
        </span>
        <div class="top-right">
          ${this.albums.length>0?m`
                <md-icon-button
                  aria-label="Toggle selection mode"
                  @click=${()=>{this.selectMode=!this.selectMode,this.selectedIds=[]}}
                >
                  <span class="m3-icon">${this.selectMode?`close`:`checklist`}</span>
                </md-icon-button>
              `:g}
          <md-filled-tonal-button
            @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-album`,{bubbles:!0,composed:!0}))}
          >
            <span slot="icon" class="m3-icon">library_add</span>
            New album
          </md-filled-tonal-button>
        </div>
      </div>

      ${this.selectMode?m`
            <div class="selection-bar">
              <span class="title-small">${this.selectedIds.length} selected</span>
              <div style="display:flex;gap:4px;">
                <md-icon-button
                  aria-label="Favorite selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkFavorite}
                >
                  <span class="m3-icon">favorite</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Share selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkShare}
                >
                  <span class="m3-icon">share</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Delete selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkDelete}
                >
                  <span class="m3-icon">delete</span>
                </md-icon-button>
              </div>
            </div>
          `:g}

      ${this.albums.length===0?m`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">photo_album</span></div>
              <div class="title-medium">No albums yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a single album and upload photos directly inside it.
              </div>
              <md-filled-tonal-button
                @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-album`,{bubbles:!0,composed:!0}))}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Create album
              </md-filled-tonal-button>
            </div>
          `:m`
            <div class="album-grid">
              ${this.albums.map(e=>{let t=e.realPhotoCount??e.photos?.length??0,n=this.findCoverUrl(e),r=this.selectedIds.includes(e.id),i=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                  <button
                    type="button"
                    class="album-card ${r?`selected`:``}"
                    @click=${()=>this.handleAlbumTap(e)}
                  >
                    <md-ripple></md-ripple>
                    <div class="album-cover">
                      ${n?m`<img src=${n} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:38px;">photo_album</span>`}
                      <div class="glass-count label-small">
                        <span class="m3-icon" style="font-size:13px;">photo_library</span>
                        ${t}
                      </div>
                      ${this.selectMode?m`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${r?`filled`:``}" style="font-size:18px;">
                                ${r?`check_circle`:`radio_button_unchecked`}
                              </span>
                            </div>
                          `:e.favorite?m`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `:g}
                    </div>
                    <div class="album-card-body">
                      <span class="title-small ellipsis">${e.name}</span>
                      ${i?m`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${i}
                            </span>
                          `:g}
                    </div>
                  </button>
                `})}
            </div>
          `}
    `}renderAlbumDetail(e){let t=e.photos??[],n=this.findCoverUrl(e);return m`
      <div class="album-hero">
        <div class="hero-cover">
          ${n?m`<img src=${n} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:48px;">photo_album</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label="Toggle favorite album"
            @click=${()=>this.dispatchEvent(new CustomEvent(`toggle-album-favorite`,{detail:{album:e},bubbles:!0,composed:!0}))}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${e.favorite?`filled`:``}">favorite</span>
          </button>
          ${e.eventDate||e.location?m`
                <div class="poster-overlay ${n?``:`no-image`}">
                  ${e.eventDate?m`<div class="body-medium">Date: ${e.eventDate}</div>`:g}
                  ${e.location?m`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${e.location}</span>
                        </div>
                      `:g}
                </div>
              `:g}
        </div>

        <div class="hero-body">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              Album · ${t.length} ${t.length===1?`photo`:`photos`}
            </div>
            <div class="title-large">${e.name}</div>
          </div>

          ${e.description?m`<div class="body-medium">${e.description}</div>`:g}

          <div class="hero-actions">
            <md-filled-tonal-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`open-edit-album`,{detail:{album:e},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-filled-tonal-button>

            <md-outlined-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:{screen:`public-album`,albumId:e.id}},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">open_in_new</span>
              Album Page
            </md-outlined-button>

            <md-outlined-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`share-album`,{detail:{album:e},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${e.posterBlob?m`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${()=>Jn(e.posterBlob,e.posterName||`${e.name}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `:g}

            <md-icon-button
              aria-label="Delete album"
              @click=${()=>this.dispatchEvent(new CustomEvent(`delete-album`,{detail:{album:e},bubbles:!0,composed:!0}))}
            >
              <span class="m3-icon" style="color:var(--md-sys-color-error);">delete</span>
            </md-icon-button>
          </div>
        </div>
      </div>

      <vault-photo-gallery
        ?desktop=${this.desktop}
        .photos=${t}
        .ownerTitle=${e.name}
        @upload-photos=${t=>this.dispatchEvent(new CustomEvent(`upload-album-photos`,{detail:{album:e,photos:t.detail.photos},bubbles:!0,composed:!0}))}
        @delete-photo=${t=>this.dispatchEvent(new CustomEvent(`delete-album-photo`,{detail:{album:e,photo:t.detail.photo},bubbles:!0,composed:!0}))}
      ></vault-photo-gallery>
    `}render(){if(this.albumId){let e=this.albums.find(e=>e.id===this.albumId);return e?this.renderAlbumDetail(e):m`
          <div class="empty-state">
            <div class="title-medium">Album not found</div>
            <md-filled-tonal-button @click=${()=>this.navigate()}>
              Back to albums
            </md-filled-tonal-button>
          </div>
        `}return this.renderAlbumsList()}};V([y({type:Array})],Xa.prototype,`albums`,void 0),V([y({type:Array})],Xa.prototype,`items`,void 0),V([y({type:String})],Xa.prototype,`albumId`,void 0),V([y({type:Boolean,reflect:!0})],Xa.prototype,`desktop`,void 0),V([x(`vault-photo-gallery`)],Xa.prototype,`photoGalleryEl`,void 0),V([b()],Xa.prototype,`selectedIds`,void 0),V([b()],Xa.prototype,`selectMode`,void 0),Xa=V([v(`vault-albums-view`)],Xa);var Y=class extends _{constructor(...e){super(...e),this.multiAlbums=[],this.albums=[],this.items=[],this.desktop=!P(),this.reelActive=!1,this.reelIndex=0,this.reelPlaying=!1,this.selectedIds=[],this.selectMode=!1}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .top-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 14px;
      }

      .top-right {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .selection-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        margin-bottom: 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .multi-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .multi-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        overflow: hidden;
        padding: 7px 7px 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .multi-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .multi-card:active,
      .event-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .multi-cover {
        position: relative;
        width: 100%;
        height: 144px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .multi-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .glass-pill {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 4px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(24, 22, 34, 0.65);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-on-primary);
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .fav-pill {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 30px;
        height: 30px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .multi-card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .hero-card {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 10px;
        overflow: hidden;
        margin-bottom: 16px;
      }

      .hero-cover {
        position: relative;
        width: 100%;
        min-height: 196px;
        height: 216px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .hero-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .hero-fav-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: var(--md-sys-elevation-level1);
      }

      .poster-overlay {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 16px 14px;
        background: linear-gradient(
          to top,
          rgba(24, 22, 34, 0.88) 0%,
          rgba(24, 22, 34, 0.45) 60%,
          rgba(24, 22, 34, 0) 100%
        );
        color: var(--md-sys-color-on-primary);
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
      }

      .poster-overlay.no-image {
        background: linear-gradient(
          to top,
          rgba(43, 40, 56, 0.9) 0%,
          rgba(43, 40, 56, 0.72) 100%
        );
        padding: 12px 16px;
      }

      .hero-inner {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .events-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .event-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        overflow: hidden;
        padding: 7px 7px 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .event-thumb {
        position: relative;
        width: 100%;
        height: 138px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .event-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .event-card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .reel-stage {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background-color: var(--md-sys-color-inverse-surface);
        color: var(--md-sys-color-inverse-on-surface);
        overflow: hidden;
        margin-bottom: 16px;
        box-shadow: var(--md-sys-elevation-level2);
      }

      .reel-media {
        width: 100%;
        height: 220px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16px;
        text-align: center;
        gap: 8px;
      }

      .reel-media img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .reel-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        background-color: rgba(0, 0, 0, 0.28);
      }

      .reel-controls md-icon-button {
        --md-icon-button-icon-color: var(--md-sys-color-inverse-on-surface);
      }

      .actions-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      .section-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 14px 0 10px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .multi-grid,
      :host([desktop]) .events-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .multi-cover,
      :host([desktop]) .event-thumb {
        height: auto;
        aspect-ratio: 4 / 3;
      }

      :host([desktop]) .hero-card {
        display: grid;
        grid-template-columns: minmax(180px, 32%) minmax(0, 1fr);
        gap: 18px;
        align-items: center;
      }

      :host([desktop]) .hero-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `]}triggerPhotoUpload(){this.photoGalleryEl?.openPicker()}updated(e){if((e.has(`multiAlbumId`)||e.has(`eventId`)||e.has(`multiAlbums`))&&this.multiAlbumId&&this.eventId){let e=this.multiAlbums.find(e=>e.id===this.multiAlbumId)?.events?.find(e=>e.id===this.eventId);e&&!e.photosLoaded&&this.dispatchEvent(new CustomEvent(`request-load-multi-event-photos`,{detail:{multiAlbumId:this.multiAlbumId,eventId:this.eventId},bubbles:!0,composed:!0}))}}disconnectedCallback(){super.disconnectedCallback(),this.stopReelTimer()}stopReelTimer(){this.reelTimer&&=(clearInterval(this.reelTimer),void 0),this.reelPlaying=!1}togglePlayReel(e){e<=1||(this.reelPlaying?this.stopReelTimer():(this.reelPlaying=!0,this.reelTimer=window.setInterval(()=>{this.reelIndex=(this.reelIndex+1)%e},3e3)))}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}getCombinedItems(e){let t=new Set(e.albumIds);return this.items.filter(e=>e.albumIds.some(e=>t.has(e)))}toggleSelect(e){this.selectedIds=this.selectedIds.includes(e)?this.selectedIds.filter(t=>t!==e):[...this.selectedIds,e]}handleMultiTap(e){this.selectMode?this.toggleSelect(e.id):this.navigate({screen:`multi-album-detail`,multiAlbumId:e.id})}bulkFavorite(){this.dispatchEvent(new CustomEvent(`bulk-favorite-multi`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}bulkShare(){this.dispatchEvent(new CustomEvent(`bulk-share-multi`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0}))}bulkDelete(){this.dispatchEvent(new CustomEvent(`bulk-delete-multi`,{detail:{ids:this.selectedIds},bubbles:!0,composed:!0})),this.selectMode=!1,this.selectedIds=[]}renderList(){return m`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${this.multiAlbums.length} ${this.multiAlbums.length===1?`collection`:`collections`}
        </span>
        <div class="top-right">
          ${this.multiAlbums.length>0?m`
                <md-icon-button
                  aria-label="Toggle selection mode"
                  @click=${()=>{this.selectMode=!this.selectMode,this.selectedIds=[]}}
                >
                  <span class="m3-icon">${this.selectMode?`close`:`checklist`}</span>
                </md-icon-button>
              `:g}
          <md-filled-tonal-button
            @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-multi-album`,{bubbles:!0,composed:!0}))}
          >
            <span slot="icon" class="m3-icon">layers</span>
            New multiple
          </md-filled-tonal-button>
        </div>
      </div>

      ${this.selectMode?m`
            <div class="selection-bar">
              <span class="title-small">${this.selectedIds.length} selected</span>
              <div style="display:flex;gap:4px;">
                <md-icon-button
                  aria-label="Favorite selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkFavorite}
                >
                  <span class="m3-icon">favorite</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Share selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkShare}
                >
                  <span class="m3-icon">share</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Delete selected"
                  ?disabled=${this.selectedIds.length===0}
                  @click=${this.bulkDelete}
                >
                  <span class="m3-icon">delete</span>
                </md-icon-button>
              </div>
            </div>
          `:g}

      ${this.multiAlbums.length===0?m`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">layers</span></div>
              <div class="title-medium">No multiple albums yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a multi-album collection and add multiple events with posters, dates, and
                locations inside.
              </div>
              <md-filled-tonal-button
                @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-multi-album`,{bubbles:!0,composed:!0}))}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Create multiple
              </md-filled-tonal-button>
            </div>
          `:m`
            <div class="multi-grid">
              ${this.multiAlbums.map(e=>{let t=(e.events??[]).length,n=this.selectedIds.includes(e.id),r=e.coverUrl||(e.posterBlob?M.getUrl(`multi_poster_${e.id}`,e.posterBlob):e.events?.[0]?.coverUrl||(e.events?.[0]?.posterBlob?M.getUrl(`mev_poster_${e.events[0].id}`,e.events[0].posterBlob):void 0)),i=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                  <button
                    type="button"
                    class="multi-card ${n?`selected`:``}"
                    @click=${()=>this.handleMultiTap(e)}
                  >
                    <md-ripple></md-ripple>
                    <div class="multi-cover">
                      ${r?m`<img src=${r} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:38px;">layers</span>`}
                      <div class="glass-pill label-small">
                        <span class="m3-icon" style="font-size:13px;">calendar_month</span>
                        ${t}
                      </div>
                      ${this.selectMode?m`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${n?`filled`:``}" style="font-size:18px;">
                                ${n?`check_circle`:`radio_button_unchecked`}
                              </span>
                            </div>
                          `:e.favorite?m`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `:g}
                    </div>
                    <div class="multi-card-body">
                      <span class="title-small ellipsis">${e.name}</span>
                      ${i?m`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${i}
                            </span>
                          `:g}
                    </div>
                  </button>
                `})}
            </div>
          `}
    `}renderEventDetail(e,t){let n=t.coverUrl||(t.posterBlob?M.getUrl(`mev_poster_${t.id}`,t.posterBlob):void 0);return m`
      <div class="hero-card">
        <div class="hero-cover" style="height:256px;">
          ${n?m`<img src=${n} alt=${t.name} />`:m`<span class="m3-icon filled" style="font-size:48px;">calendar_month</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label=${t.favorite?`Remove favorite`:`Favorite event`}
            @click=${()=>this.dispatchEvent(new CustomEvent(`toggle-multi-event-favorite`,{detail:{multiAlbumId:e.id,event:t},bubbles:!0,composed:!0}))}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${t.favorite?`filled`:``}">favorite</span>
          </button>
          ${t.eventDate||t.location?m`
                <div class="poster-overlay ${n?``:`no-image`}">
                  ${t.eventDate?m`<div class="body-medium">Date: ${t.eventDate}</div>`:g}
                  ${t.location?m`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${t.location}</span>
                        </div>
                      `:g}
                </div>
              `:g}
        </div>

        <div class="hero-inner">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${e.name} · Event
            </div>
            <div class="title-large">${t.name}</div>
          </div>

          ${t.description?m`<div class="body-large" style="white-space:pre-wrap;">${t.description}</div>`:g}

          <div class="actions-row">
            <md-filled-tonal-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`open-edit-multi-event`,{detail:{multiAlbumId:e.id,event:t},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-filled-tonal-button>

            <md-outlined-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`share-multi-event`,{detail:{multiAlbum:e,event:t},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${t.posterBlob?m`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${()=>Jn(t.posterBlob,t.posterName||`${t.name||`event`}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `:g}

            <md-icon-button
              aria-label="Delete event"
              @click=${()=>this.dispatchEvent(new CustomEvent(`delete-multi-event`,{detail:{multiAlbumId:e.id,event:t},bubbles:!0,composed:!0}))}
            >
              <span class="m3-icon" style="color:var(--md-sys-color-error);">delete</span>
            </md-icon-button>
          </div>
        </div>
      </div>

      <vault-photo-gallery
        ?desktop=${this.desktop}
        .photos=${t.photos??[]}
        .ownerTitle=${t.name}
        @upload-photos=${n=>this.dispatchEvent(new CustomEvent(`upload-multi-event-photos`,{detail:{multiAlbumId:e.id,event:t,photos:n.detail.photos},bubbles:!0,composed:!0}))}
        @delete-photo=${n=>this.dispatchEvent(new CustomEvent(`delete-multi-event-photo`,{detail:{multiAlbumId:e.id,event:t,photo:n.detail.photo},bubbles:!0,composed:!0}))}
      ></vault-photo-gallery>
    `}renderDetail(e){let t=this.albums.filter(t=>e.albumIds.includes(t.id)),n=this.getCombinedItems(e),r=e.events??[],i=[...r.map(e=>({title:e.name,subtitle:[e.eventDate,e.location].filter(Boolean).join(` · `)||void 0,url:e.coverUrl||(e.posterBlob?M.getUrl(`mev_poster_${e.id}`,e.posterBlob):e.photos?.[0]?R(e.photos[0]):void 0),icon:`event`})),...n.map(e=>({title:e.title,subtitle:[e.eventDate,e.location].filter(Boolean).join(` · `)||void 0,url:e.coverUrl||(e.blob&&(e.mimeType.startsWith(`image/`)||e.kind===`photo`||e.kind===`gallery`)?M.getUrl(e.id,e.blob):void 0),icon:j[e.kind].icon}))],a=i.length>0?this.reelIndex%i.length:0,o=i[a],s=e.coverUrl||(e.posterBlob?M.getUrl(`multi_poster_${e.id}`,e.posterBlob):void 0);return m`
      <div class="hero-card">
        <div class="hero-cover">
          ${s?m`<img src=${s} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:48px;">layers</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label="Favorite collection"
            @click=${()=>this.dispatchEvent(new CustomEvent(`toggle-multi-album-favorite`,{detail:{multiAlbum:e},bubbles:!0,composed:!0}))}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${e.favorite?`filled`:``}">favorite</span>
          </button>
          ${e.eventDate||e.location?m`
                <div class="poster-overlay ${s?``:`no-image`}">
                  ${e.eventDate?m`<div class="body-medium">Date: ${e.eventDate}</div>`:g}
                  ${e.location?m`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${e.location}</span>
                        </div>
                      `:g}
                </div>
              `:g}
        </div>

        <div class="hero-inner">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${r.length} ${r.length===1?`event`:`events`}${t.length>0?` · ${t.length} ${t.length===1?`album`:`albums`}`:``}
            </div>
            <div class="title-large">${e.name}</div>
          </div>

          ${e.description?m`<div class="body-medium">${e.description}</div>`:g}

          ${t.length>0?m`
                <div class="chip-row">
                  ${t.map(e=>m`
                      <md-filter-chip
                        label=${e.name}
                        selected
                        @click=${()=>this.navigate({screen:`album-detail`,albumId:e.id})}
                      ></md-filter-chip>
                    `)}
                </div>
              `:g}

          <div class="actions-row">
            <md-filled-tonal-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-multi-event`,{detail:{multiAlbumId:e.id},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">add</span>
              Add event
            </md-filled-tonal-button>

            ${i.length>0?m`
                  <md-filled-button
                    @click=${()=>{this.reelActive=!this.reelActive,this.reelActive||this.stopReelTimer()}}
                  >
                    <span slot="icon" class="m3-icon">${this.reelActive?`stop`:`play_arrow`}</span>
                    ${this.reelActive?`Close reel`:`Play reel`}
                  </md-filled-button>
                `:g}

            <md-outlined-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`open-edit-multi-album`,{detail:{multiAlbum:e},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-outlined-button>

            <md-icon-button
              aria-label="Share collection"
              @click=${()=>this.dispatchEvent(new CustomEvent(`share-multi-album`,{detail:{multiAlbum:e},bubbles:!0,composed:!0}))}
            >
              <span class="m3-icon">share</span>
            </md-icon-button>

            <md-icon-button
              aria-label="Delete collection"
              @click=${()=>this.dispatchEvent(new CustomEvent(`delete-multi-album`,{detail:{multiAlbum:e},bubbles:!0,composed:!0}))}
            >
              <span class="m3-icon" style="color:var(--md-sys-color-error);">delete</span>
            </md-icon-button>
          </div>
        </div>
      </div>

      ${this.reelActive&&o?m`
            <div class="reel-stage">
              <div class="reel-media">
                ${o.url?m`<img src=${o.url} alt=${o.title} />`:m`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-inverse-primary);">
                        ${o.icon}
                      </span>
                      <div class="title-medium">${o.title}</div>
                      ${o.subtitle?m`<div class="body-small" style="opacity:0.85;">${o.subtitle}</div>`:g}
                    `}
              </div>
              <div class="reel-controls">
                <md-icon-button
                  aria-label="Previous item"
                  @click=${()=>this.reelIndex=(a-1+i.length)%i.length}
                >
                  <span class="m3-icon">skip_previous</span>
                </md-icon-button>
                <div style="text-align:center;">
                  <div class="label-large">${o.title}</div>
                  <div class="label-medium" style="opacity:0.8;">
                    ${a+1} / ${i.length}
                  </div>
                </div>
                <div style="display:flex;align-items:center;">
                  <md-icon-button
                    aria-label=${this.reelPlaying?`Pause reel`:`Auto-play reel`}
                    @click=${()=>this.togglePlayReel(i.length)}
                  >
                    <span class="m3-icon">${this.reelPlaying?`pause`:`play_arrow`}</span>
                  </md-icon-button>
                  <md-icon-button
                    aria-label="Next item"
                    @click=${()=>this.reelIndex=(a+1)%i.length}
                  >
                    <span class="m3-icon">skip_next</span>
                  </md-icon-button>
                </div>
              </div>
            </div>
          `:g}

      <div class="section-row">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          Events (${r.length})
        </span>
      </div>

      ${r.length===0?m`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">calendar_month</span></div>
              <div class="title-medium">No events yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Add multiple events with Name, Poster, Date, and Location inside this collection.
              </div>
              <md-filled-tonal-button
                @click=${()=>this.dispatchEvent(new CustomEvent(`open-create-multi-event`,{detail:{multiAlbumId:e.id},bubbles:!0,composed:!0}))}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Add event
              </md-filled-tonal-button>
            </div>
          `:m`
            <div class="events-grid">
              ${r.map(t=>{let n=t.coverUrl||(t.posterBlob?M.getUrl(`mev_poster_${t.id}`,t.posterBlob):t.photos?.[0]?R(t.photos[0]):void 0),r=t.realPhotoCount??t.photos?.length??0,i=[t.eventDate,t.location].filter(Boolean).join(` · `);return m`
                  <button
                    type="button"
                    class="event-card"
                    @click=${()=>this.navigate({screen:`multi-event-detail`,multiAlbumId:e.id,eventId:t.id})}
                  >
                    <md-ripple></md-ripple>
                    <div class="event-thumb">
                      ${n?m`<img src=${n} alt=${t.name} />`:m`<span class="m3-icon filled" style="font-size:36px;">calendar_month</span>`}
                      ${r>0?m`
                            <div class="glass-pill label-small" style="top:8px;left:8px;padding:3px 8px;">
                              <span class="m3-icon" style="font-size:13px;">photo_library</span>
                              ${r}
                            </div>
                          `:g}
                      ${t.favorite?m`
                            <div class="fav-pill" style="top:8px;right:8px;width:28px;height:28px;">
                              <span class="m3-icon filled" style="font-size:16px;">favorite</span>
                            </div>
                          `:g}
                    </div>
                    <div class="event-card-body">
                      <span class="title-small ellipsis">${t.name}</span>
                      ${i?m`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${i}
                            </span>
                          `:g}
                    </div>
                  </button>
                `})}
            </div>
          `}
    `}render(){if(this.multiAlbumId){let e=this.multiAlbums.find(e=>e.id===this.multiAlbumId);if(!e)return m`
          <div class="empty-state">
            <div class="title-medium">Collection not found</div>
            <md-filled-tonal-button @click=${()=>this.navigate({screen:`multi-albums`})}>
              Back to multiple albums
            </md-filled-tonal-button>
          </div>
        `;if(this.eventId){let t=(e.events??[]).find(e=>e.id===this.eventId);return t?this.renderEventDetail(e,t):m`
            <div class="empty-state">
              <div class="title-medium">Event not found</div>
              <md-filled-tonal-button
                @click=${()=>this.navigate({screen:`multi-album-detail`,multiAlbumId:e.id})}
              >
                Back to ${e.name}
              </md-filled-tonal-button>
            </div>
          `}return this.renderDetail(e)}return this.renderList()}};V([y({type:Array})],Y.prototype,`multiAlbums`,void 0),V([y({type:Array})],Y.prototype,`albums`,void 0),V([y({type:Array})],Y.prototype,`items`,void 0),V([y({type:String})],Y.prototype,`multiAlbumId`,void 0),V([y({type:String})],Y.prototype,`eventId`,void 0),V([y({type:Boolean,reflect:!0})],Y.prototype,`desktop`,void 0),V([x(`vault-photo-gallery`)],Y.prototype,`photoGalleryEl`,void 0),V([b()],Y.prototype,`reelActive`,void 0),V([b()],Y.prototype,`reelIndex`,void 0),V([b()],Y.prototype,`reelPlaying`,void 0),V([b()],Y.prototype,`selectedIds`,void 0),V([b()],Y.prototype,`selectMode`,void 0),Y=V([v(`vault-multi-albums-view`)],Y);var Za=class extends _{constructor(...e){super(...e),this.albums=[],this.desktop=!P()}updated(e){e.has(`item`)&&this.item&&!this.item.photosLoaded&&this.dispatchEvent(new CustomEvent(`request-load-event-photos`,{detail:{eventId:this.item.id},bubbles:!0,composed:!0}))}triggerPhotoUpload(){this.photoGalleryEl?.openPicker()}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .media-card {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 10px;
        overflow: hidden;
        margin-bottom: 16px;
      }

      .poster-wrap {
        position: relative;
        width: 100%;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        overflow: hidden;
      }

      .media-preview {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 224px;
        gap: 8px;
        padding: 20px 16px 76px;
      }

      .media-preview.has-img {
        padding: 0;
        min-height: 256px;
      }

      .media-preview img {
        width: 100%;
        min-height: 256px;
        max-height: 360px;
        object-fit: cover;
        display: block;
      }

      .media-preview video {
        width: 100%;
        max-height: 280px;
        background: var(--md-sys-color-inverse-surface);
      }

      .media-preview audio {
        width: 100%;
      }

      .hero-fav-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: var(--md-sys-elevation-level1);
      }

      .poster-overlay {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 16px 14px;
        background: linear-gradient(
          to top,
          rgba(24, 22, 34, 0.88) 0%,
          rgba(24, 22, 34, 0.45) 60%,
          rgba(24, 22, 34, 0) 100%
        );
        color: var(--md-sys-color-on-primary);
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
      }

      .poster-overlay.no-image {
        background: linear-gradient(
          to top,
          rgba(43, 40, 56, 0.9) 0%,
          rgba(43, 40, 56, 0.72) 100%
        );
        padding: 12px 16px;
      }

      .overlay-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .detail-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .action-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .media-card {
        display: grid;
        grid-template-columns: minmax(200px, 34%) minmax(0, 1fr);
        gap: 18px;
        align-items: center;
      }

      :host([desktop]) .media-preview.has-img,
      :host([desktop]) .media-preview img {
        min-height: 160px;
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `]}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}render(){let e=this.item;if(!e)return m`
        <div class="empty-state">
          <div class="title-medium">Item not found</div>
          <md-filled-tonal-button @click=${()=>this.navigate({screen:`gallery`,filterKind:`all`})}>
            Back to gallery
          </md-filled-tonal-button>
        </div>
      `;let t=e.coverUrl||(e.blob?M.getUrl(e.id,e.blob):void 0),n=!!(e.coverUrl||t&&(e.mimeType.startsWith(`image/`)||e.kind===`photo`||e.kind===`gallery`)),r=!!(!e.coverUrl&&t&&e.mimeType.startsWith(`video/`)),i=!(e.coverUrl||!t||!e.mimeType.startsWith(`audio/`)&&e.kind!==`audio`),a=e.realPhotoCount??e.photos?.length??0;return m`
      <div class="media-card">
        <div class="poster-wrap">
          <div class="media-preview ${n?`has-img`:``}">
            ${n?m`<img src=${t} alt=${e.title} />`:r?m`<video controls src=${t}></video>`:i?m`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-primary);">
                        graphic_eq
                      </span>
                      <audio controls src=${t}></audio>
                    `:m`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-primary);">
                        ${j[e.kind].icon}
                      </span>
                      ${e.fileName?m`<div class="title-small">${e.fileName}</div>`:g}
                      ${e.fileSize?m`<div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ${Un(e.fileSize)}
                          </div>`:g}
                    `}
          </div>

          <button
            type="button"
            class="hero-fav-btn"
            aria-label=${e.favorite?`Remove favorite`:`Favorite item`}
            @click=${()=>this.dispatchEvent(new CustomEvent(`toggle-item-favorite`,{detail:{item:e},bubbles:!0,composed:!0}))}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${e.favorite?`filled`:``}">favorite</span>
          </button>

          ${e.eventDate||e.location?m`
                <div class="poster-overlay ${n?``:`no-image`}">
                  ${e.eventDate?m`<div class="body-medium">Date: ${e.eventDate}</div>`:g}
                  ${e.location?m`
                        <div class="overlay-row title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${e.location}</span>
                        </div>
                      `:g}
                </div>
              `:g}
        </div>

        <div class="detail-body">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${j[e.kind].label}${a>0?` · ${a} ${a===1?`photo`:`photos`}`:``}
            </div>
            <div class="title-large">${e.title}</div>
          </div>

          ${e.description?m`<div class="body-large" style="white-space:pre-wrap;">${e.description}</div>`:g}

          <div class="action-bar">
            <md-filled-tonal-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`open-edit-item`,{detail:{item:e},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-filled-tonal-button>

            <md-outlined-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`share-gallery-item`,{detail:{item:e},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${e.blob?m`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${()=>Jn(e.blob,e.fileName||`${e.title||`media`}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `:g}

            <md-icon-button
              aria-label="Delete item"
              @click=${()=>this.dispatchEvent(new CustomEvent(`delete-item`,{detail:{item:e},bubbles:!0,composed:!0}))}
            >
              <span class="m3-icon" style="color:var(--md-sys-color-error);">delete</span>
            </md-icon-button>
          </div>
        </div>
      </div>

      <vault-photo-gallery
        ?desktop=${this.desktop}
        .photos=${e.photos??[]}
        .ownerTitle=${e.title}
        @upload-photos=${t=>this.dispatchEvent(new CustomEvent(`upload-item-photos`,{detail:{item:e,photos:t.detail.photos},bubbles:!0,composed:!0}))}
        @delete-photo=${t=>this.dispatchEvent(new CustomEvent(`delete-item-photo`,{detail:{item:e,photo:t.detail.photo},bubbles:!0,composed:!0}))}
      ></vault-photo-gallery>
    `}};V([y({type:Object})],Za.prototype,`item`,void 0),V([y({type:Array})],Za.prototype,`albums`,void 0),V([y({type:Boolean,reflect:!0})],Za.prototype,`desktop`,void 0),V([x(`vault-photo-gallery`)],Za.prototype,`photoGalleryEl`,void 0),Za=V([v(`vault-item-detail-view`)],Za);var Qa=class extends _{constructor(...e){super(...e),this.about=D}static{this.styles=o`
    :host {
      display: block;
      width: 100%;
    }

    * {
      box-sizing: border-box;
    }

    .showcase-card {
      position: relative;
      width: 100%;
      border-radius: 28px;
      padding: 24px 20px 28px;
      background: linear-gradient(125deg, #ffffff 0%, #f5f8ff 48%, #ebf1fc 100%);
      border: 1px solid rgba(255, 255, 255, 0.95);
      box-shadow:
        0 20px 50px rgba(30, 58, 138, 0.08),
        0 4px 16px rgba(15, 23, 42, 0.04),
        inset 0 1px 0 rgba(255, 255, 255, 0.9);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 28px;
      font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }

    @media (min-width: 720px) {
      .showcase-card {
        flex-direction: row;
        align-items: center;
        gap: 40px;
        padding: 36px 42px;
      }
    }

    .portrait-wrap {
      position: relative;
      flex-shrink: 0;
      width: min(228px, 100%);
    }

    .portrait-frame {
      width: 100%;
      aspect-ratio: 3 / 4;
      border-radius: 22px;
      overflow: hidden;
      border: 5px solid #ffffff;
      background: linear-gradient(145deg, #e0e7ff 0%, #f1f5f9 100%);
      box-shadow: 0 18px 38px rgba(15, 23, 42, 0.14);
      display: grid;
      place-items: center;
      color: #6366f1;
    }

    .portrait-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .portrait-badge {
      position: absolute;
      right: -8px;
      bottom: -8px;
      background: #0f172a;
      color: #ffffff;
      border: 2px solid #ffffff;
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.2;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.28);
      max-width: calc(100% + 12px);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #3b82f6;
      box-shadow: 0 0 8px #60a5fa;
      flex-shrink: 0;
    }

    .info-col {
      flex: 1;
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 12px;
    }

    @media (min-width: 720px) {
      .info-col {
        align-items: flex-start;
        text-align: left;
      }
    }

    .category-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 14px;
      border-radius: 999px;
      background: #eff6ff;
      border: 1px solid #dbeafe;
      color: #3b82f6;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.2;
    }

    .display-name {
      margin: 2px 0 0;
      font-size: clamp(28px, 3.8vw, 44px);
      font-weight: 900;
      letter-spacing: -0.03em;
      line-height: 1.08;
      color: #090d16;
      word-break: break-word;
    }

    .bio-text {
      margin: 0;
      font-size: 16px;
      line-height: 1.6;
      color: #475569;
      max-width: 580px;
    }

    .chips-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 6px;
    }

    @media (min-width: 720px) {
      .chips-row {
        justify-content: flex-start;
      }
    }

    .info-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 15px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.92);
      border: 1px solid #e2e8f0;
      color: #1e293b;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
    }

    a.info-chip:hover {
      transform: translateY(-1px);
      border-color: #cbd5e1;
      box-shadow: 0 6px 14px rgba(15, 23, 42, 0.08);
    }

    .chip-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
  `}photoRef(e){return{id:`avatar`,fileName:`avatar`,mimeType:`image/jpeg`,size:0,createdAt:0,url:e}}resolveExternalLink(e){let t=(e.instagram||``).trim(),n=(e.website||``).trim();if(!t&&!n)return null;let r=(t||n).replace(/^https?:\/\//i,``).replace(/\/$/,``),i=n||t;return i=n?/^https?:\/\//i.test(n)?n:`https://${n}`:/^https?:\/\//i.test(t)?t:t.includes(`.`)&&!t.startsWith(`@`)?`https://${t}`:`https://instagram.com/${t.replace(/^@/,``)}`,{label:r,href:i}}render(){let e=this.about??D,t=e.avatarUrl?R(this.photoRef(e.avatarUrl)):``,n=(e.tagline||``).trim()||(e.studio||``).trim()||`Event & Fine Art Photography`,r=(e.name||``).trim()||(e.studio||``).trim()||`Studio Photographer`,i=(e.badgeLabel||``).trim()||r,a=(e.bio||``).trim()||`Capturing unforgettable events and timeless memories.`,o=this.resolveExternalLink(e);return m`
      <section class="showcase-card" aria-label="Photographer About Card">
        <div class="portrait-wrap">
          <div class="portrait-frame">
            ${t?m`<img src=${t} alt=${r} />`:m`
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                    <circle cx="12" cy="13" r="4"></circle>
                  </svg>
                `}
          </div>
          <div class="portrait-badge" title=${i}>
            <span class="badge-dot"></span>
            <span style="overflow:hidden;text-overflow:ellipsis;">${i}</span>
          </div>
        </div>

        <div class="info-col">
          <div class="category-pill">
            <svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
            </svg>
            <span>${n}</span>
          </div>

          <h2 class="display-name">${r}</h2>
          <p class="bio-text">${a}</p>

          <div class="chips-row">
            ${e.city?.trim()?m`
                  <span class="info-chip">
                    <svg class="chip-icon" style="color:#2563eb;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${e.city.trim()}</span>
                  </span>
                `:g}

            ${e.email?.trim()?m`
                  <a class="info-chip" href="mailto:${e.email.trim()}">
                    <svg class="chip-icon" style="color:#2563eb;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    <span>${e.email.trim()}</span>
                  </a>
                `:g}

            ${o?m`
                  <a
                    class="info-chip"
                    href=${o.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg class="chip-icon" style="color:#db2777;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                    </svg>
                    <span>${o.label}</span>
                    <svg class="chip-icon" style="width:13px;height:13px;color:#64748b;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" x2="21" y1="14" y2="3"></line>
                    </svg>
                  </a>
                `:g}

            ${e.phone?.trim()?m`
                  <a class="info-chip" href="tel:${e.phone.trim()}">
                    <svg class="chip-icon" style="color:#059669;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <span>${e.phone.trim()}</span>
                  </a>
                `:g}
          </div>
        </div>
      </section>
    `}};V([y({type:Object})],Qa.prototype,`about`,void 0),Qa=V([v(`vault-about-showcase`)],Qa);function $a(e,t){let n=(e||``).replace(/^#/,``),r=n.match(/[?&]event=([^&?#]+)/);if(r&&r[1])return decodeURIComponent(r[1]);if(n.includes(`/event/`)){let e=n.split(`/event/`)[1];return e?decodeURIComponent(e.split(/[?&#]/)[0]):null}if(n.includes(`__event__`)){let e=n.split(`__event__`)[1];return e?decodeURIComponent(e.split(/[?&#]/)[0]):null}if(n.includes(`-event-event-`)){let e=n.split(`-event-event-`)[1];return e?`event-${e.split(/[?&#]/)[0]}`:null}if(t&&n.includes(t)){let e=n.split(t)[1];if(e&&e.startsWith(`-event-`)){let t=e.slice(7);return t?t.split(/[?&#]/)[0]:null}}return null}var X=class extends _{constructor(...e){super(...e),this.albums=[],this.events=[],this.multiAlbums=[],this.linkGalleries=[],this.albumId=``,this.shareSlug=``,this.initialEventId=``,this.publicGalleryUrl=``,this.studioSiteName=`Zeno Gallery`,this.loadingEventId=``,this.desktop=!1,this.activeTab=`gallery`,this.selectedEventId=``,this.searchQuery=``,this.mobileSearchOpen=!1,this.mobileMenuOpen=!1,this.eventAboutOpen=!1,this.profileModalOpen=!1,this.contactSent=!1,this.visitorName=``,this.visitorEmail=``,this.visitorMessage=``,this.requestedLazyKeys=new Set,this.syncHashNavigation=()=>{let e=window.location.hash||``,t=`${window.location.search||``}&${e}`,n=t.match(/[?&]tab=(gallery|about|contact)/i);n&&(this.activeTab=n[1].toLowerCase());let r=t.match(/[?&]modal=(eventabout|albumabout|photographer)/i);if(r){let e=r[1].toLowerCase();this.eventAboutOpen=e===`eventabout`||e===`albumabout`,this.profileModalOpen=e===`photographer`}let i=$a(e,this.albumId);i?this.selectedEventId=i:this.initialEventId&&(this.selectedEventId=this.initialEventId)}}static{this.styles=[B,o`
      :host {
        display: block;
        width: 100%;
        min-height: 100dvh;
        background: linear-gradient(180deg, #f8fafc 0%, #eff3fb 100%);
        color: #0f172a;
        font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      .page-root {
        min-height: 100dvh;
        display: flex;
        flex-direction: column;
      }

      .container {
        width: 100%;
        max-width: 1280px;
        margin: 0 auto;
        padding-left: 16px;
        padding-right: 16px;
      }

      :host([desktop]) .container {
        padding-left: 28px;
        padding-right: 28px;
      }

      /* Sticky Isolated Glass Header (No Admin button) */
      .public-header {
        position: sticky;
        top: 0;
        z-index: 40;
        backdrop-filter: saturate(180%) blur(18px);
        -webkit-backdrop-filter: saturate(180%) blur(18px);
        background: rgba(255, 255, 255, 0.86);
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);
      }

      .header-inner {
        height: 70px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }

      .brand-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        border: none;
        background: transparent;
        padding: 0;
        cursor: pointer;
        text-align: left;
        min-width: 0;
        max-width: 280px;
      }

      .brand-avatar {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        overflow: hidden;
        background: linear-gradient(135deg, #4f46e5, #7c3aed);
        color: #fff;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.24);
      }

      .brand-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .brand-title {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }

      .brand-sub {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #4f46e5;
        margin-top: 2px;
      }

      .desktop-nav {
        display: none;
      }

      :host([desktop]) .desktop-nav {
        display: flex;
        align-items: center;
        gap: 4px;
        background: rgba(15, 23, 42, 0.045);
        padding: 4px;
        border-radius: 999px;
      }

      .nav-pill-btn {
        border: none;
        background: transparent;
        color: #475569;
        font-size: 14px;
        font-weight: 600;
        padding: 7px 16px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 150ms ease;
      }

      .nav-pill-btn:hover {
        color: #0f172a;
      }

      .nav-pill-btn.active {
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .search-box {
        display: none;
        position: relative;
        width: 240px;
      }

      :host([desktop]) .search-box {
        display: block;
      }

      .search-input {
        width: 100%;
        padding: 8px 34px 8px 36px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.12);
        background: rgba(248, 250, 252, 0.9);
        color: #0f172a;
        font-size: 13.5px;
        outline: none;
        transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;
      }

      .search-input:focus {
        border-color: #6366f1;
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.14);
      }

      .search-icon-left {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #94a3b8;
        font-size: 18px;
        pointer-events: none;
      }

      .search-clear-btn {
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        color: #64748b;
        cursor: pointer;
        display: grid;
        place-items: center;
        padding: 4px;
      }

      .icon-circle-btn {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #ffffff;
        color: #334155;
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      :host([desktop]) .mobile-only-btn {
        display: none;
      }

      .mobile-drawer {
        border-top: 1px solid rgba(15, 23, 42, 0.08);
        background: rgba(255, 255, 255, 0.96);
        padding: 12px 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .mobile-nav-item {
        width: 100%;
        text-align: left;
        padding: 11px 14px;
        border-radius: 12px;
        border: none;
        background: transparent;
        color: #334155;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }

      .mobile-nav-item.active {
        background: #eef2ff;
        color: #4338ca;
      }

      /* Poster Hero Banner */
      .hero-banner {
        position: relative;
        width: 100%;
        min-height: 360px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
        background: linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #0f172a 100%);
        color: #ffffff;
      }

      :host([desktop]) .hero-banner {
        min-height: 440px;
      }

      .hero-bg-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transform: scale(1.02);
        transition: transform 0.8s ease;
      }

      .hero-scrim {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(15, 23, 42, 0.25) 0%, rgba(15, 23, 42, 0.45) 45%, rgba(15, 23, 42, 0.92) 100%),
          linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.18) 70%);
      }

      .hero-content {
        position: relative;
        z-index: 2;
        padding-top: 40px;
        padding-bottom: 36px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      :host([desktop]) .hero-content {
        flex-direction: row;
        align-items: flex-end;
        justify-content: space-between;
        padding-bottom: 44px;
      }

      .hero-left {
        max-width: 720px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        width: fit-content;
        padding: 5px 13px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.24);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #f8fafc;
      }

      .hero-title {
        margin: 0;
        font-size: clamp(28px, 4.4vw, 48px);
        font-weight: 800;
        letter-spacing: -0.025em;
        line-height: 1.08;
        color: #ffffff;
        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
      }

      .hero-desc {
        margin: 0;
        font-size: 15px;
        line-height: 1.6;
        color: rgba(241, 245, 249, 0.9);
        max-width: 620px;
      }

      .hero-meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .hero-meta-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        font-size: 12.5px;
        font-weight: 600;
        color: #f8fafc;
      }

      .hero-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        flex-shrink: 0;
      }

      .btn-hero-primary {
        border: none;
        border-radius: 14px;
        background: #ffffff;
        color: #0f172a;
        font-size: 13.5px;
        font-weight: 700;
        padding: 11px 18px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
        transition: transform 150ms ease, background 150ms ease;
      }

      .btn-hero-primary:hover {
        background: #f1f5f9;
        transform: translateY(-1px);
      }

      .btn-hero-glass {
        border: 1px solid rgba(255, 255, 255, 0.28);
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.45);
        backdrop-filter: blur(10px);
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 600;
        padding: 11px 16px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        transition: background 150ms ease, transform 150ms ease;
      }

      .btn-hero-glass:hover {
        background: rgba(15, 23, 42, 0.68);
        transform: translateY(-1px);
      }

      /* Main Section */
      .main-content {
        flex: 1;
        padding-top: 28px;
        padding-bottom: 48px;
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      .section-header-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .section-heading {
        margin: 0;
        font-size: 22px;
        font-weight: 800;
        color: #0f172a;
        letter-spacing: -0.015em;
      }

      .count-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        background: #eef2ff;
        color: #4338ca;
        font-size: 12.5px;
        font-weight: 600;
      }

      /* Events Grid */
      .events-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 20px;
      }

      @media (min-width: 640px) {
        .events-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      :host([desktop]) .events-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
      }

      .event-card {
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 24px;
        background: #ffffff;
        overflow: hidden;
        padding: 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
      }

      .event-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 18px 36px rgba(79, 70, 229, 0.14);
        border-color: rgba(99, 102, 241, 0.35);
      }

      .event-cover-wrap {
        position: relative;
        aspect-ratio: 4 / 3;
        width: 100%;
        background: linear-gradient(135deg, #e0e7ff 0%, #f1f5f9 100%);
        overflow: hidden;
        display: grid;
        place-items: center;
      }

      .event-cover-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.6s ease;
      }

      .event-card:hover .event-cover-wrap img {
        transform: scale(1.06);
      }

      .event-cover-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 38%, rgba(15, 23, 42, 0.8) 100%);
      }

      .event-date-badge {
        position: absolute;
        top: 12px;
        left: 12px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(8px);
        color: #ffffff;
        font-size: 11px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      .event-count-badge {
        position: absolute;
        top: 12px;
        right: 12px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(8px);
        color: #ffffff;
        font-size: 11px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      .event-cover-title {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 14px;
        color: #ffffff;
        font-size: 18px;
        font-weight: 700;
        line-height: 1.25;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
      }

      .event-card-body {
        padding: 16px 18px 18px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1;
      }

      .event-loc-row {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        color: #4f46e5;
      }

      .event-desc-text {
        font-size: 13.5px;
        line-height: 1.5;
        color: #475569;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .event-cta {
        margin-top: auto;
        padding-top: 10px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 700;
        color: #4338ca;
      }

      /* Selected Event Photo Detail Panel */
      .back-events-btn {
        width: fit-content;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.1);
        background: #ffffff;
        color: #334155;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
      }

      .back-events-btn:hover {
        color: #4f46e5;
        border-color: rgba(79, 70, 229, 0.3);
      }

      .event-detail-card {
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 22px;
        box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :host([desktop]) .event-detail-card {
        padding: 28px 32px;
      }

      .detail-header-flex {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :host([desktop]) .detail-header-flex {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }

      .detail-title {
        margin: 0;
        font-size: clamp(22px, 2.8vw, 30px);
        font-weight: 800;
        color: #0f172a;
      }

      .badge-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

      .soft-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
      }

      .soft-badge.indigo {
        background: #eef2ff;
        color: #4338ca;
      }

      .soft-badge.purple {
        background: #faf5ff;
        color: #7e22ce;
      }

      .soft-badge.emerald {
        background: #ecfdf5;
        color: #047857;
      }

      .soft-badge.amber {
        background: #fffbeb;
        color: #b45309;
      }

      .gallery-card-shell {
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 16px;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04);
      }

      :host([desktop]) .gallery-card-shell {
        padding: 22px;
      }

      /* Empty / Not Found States */
      .empty-box {
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 48px 24px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
      }

      /* About & Contact Tabs */
      .info-page-card {
        max-width: 820px;
        width: 100%;
        margin: 0 auto;
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      }

      .info-cover {
        height: 150px;
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #db2777 100%);
        position: relative;
      }

      .info-body {
        padding: 24px;
      }

      :host([desktop]) .info-body {
        padding: 28px 34px 34px;
      }

      .about-avatar {
        width: 84px;
        height: 84px;
        border-radius: 22px;
        border: 4px solid #ffffff;
        overflow: hidden;
        background: #eef2ff;
        display: grid;
        place-items: center;
        color: #4f46e5;
        margin-top: -62px;
        position: relative;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
      }

      .about-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .contact-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 14px;
        margin-top: 18px;
      }

      @media (min-width: 640px) {
        .contact-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      .contact-tile {
        padding: 14px 16px;
        border-radius: 16px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #f8fafc;
        display: flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        color: #0f172a;
      }

      .contact-form {
        margin-top: 20px;
        padding: 18px;
        border-radius: 18px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .form-input {
        width: 100%;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid rgba(15, 23, 42, 0.14);
        background: #ffffff;
        color: #0f172a;
        font-size: 14px;
        font-family: inherit;
        outline: none;
      }

      .form-input:focus {
        border-color: #6366f1;
      }

      .btn-indigo {
        border: none;
        border-radius: 12px;
        background: #4f46e5;
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 700;
        padding: 10px 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
      }

      .btn-indigo:hover {
        background: #4338ca;
      }

      .btn-light {
        border: 1px solid rgba(15, 23, 42, 0.12);
        border-radius: 12px;
        background: #ffffff;
        color: #1e293b;
        font-size: 13.5px;
        font-weight: 600;
        padding: 10px 16px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
      }

      /* Modals */
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 60;
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(8px);
        display: grid;
        place-items: center;
        padding: 18px;
      }

      .modal-card {
        width: min(580px, 100%);
        max-height: 88dvh;
        overflow-y: auto;
        border-radius: 26px;
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        position: relative;
      }

      .modal-close-btn {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 5;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.92);
        color: #334155;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      /* Isolated Public Footer (hideAdmin = true) */
      .public-footer {
        margin-top: auto;
        border-top: 1px solid rgba(15, 23, 42, 0.08);
        background: rgba(255, 255, 255, 0.72);
        padding: 20px 16px;
      }

      .footer-inner {
        max-width: 1280px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 13px;
        color: #64748b;
      }

      .footer-links {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
      }

      .footer-link-btn {
        border: none;
        background: transparent;
        color: #475569;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        padding: 0;
      }

      .footer-link-btn:hover {
        color: #4f46e5;
      }
    `]}connectedCallback(){super.connectedCallback(),this.syncHashNavigation(),window.addEventListener(`hashchange`,this.syncHashNavigation)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`hashchange`,this.syncHashNavigation)}updated(e){if(e.has(`albumId`)||e.has(`shareSlug`)||e.has(`initialEventId`)||e.has(`albums`)||e.has(`events`)||e.has(`multiAlbums`)||e.has(`linkGalleries`)){e.has(`initialEventId`)&&this.initialEventId&&(this.selectedEventId=this.initialEventId),this.syncHashNavigation();let t=this.resolveTarget();t&&!t.inactive&&(document.title=`${t.title} | ${this.about?.studio||this.studioSiteName}`,this.ensureSelectedPhotosLoaded(t))}}photoRef(e){return{id:`cover`,fileName:`cover`,mimeType:`image/jpeg`,size:0,createdAt:0,url:e}}resolveEventCover(e){if(e.coverUrl)return R(this.photoRef(e.coverUrl));let t=e.photos?.[0];return t?R(t):``}resolveAlbumHero(e,t){if(e.heroUrl)return z(this.photoRef(e.heroUrl));if(e.coverUrl)return z(this.photoRef(e.coverUrl));let n=t.find(e=>e.coverUrl||e.photos?.[0]);if(n){if(n.coverUrl)return z(this.photoRef(n.coverUrl));let e=n.photos?.[0];if(e)return z(e)}let r=e.photos?.[0];return r?z(r):``}toPublicEventEntry(e){return{id:e.id,title:e.title,description:e.description||``,eventDate:e.eventDate||``,location:e.location||``,coverUrl:this.resolveEventCover(e),photos:e.photos??[],realPhotoCount:e.realPhotoCount??e.photos?.length??0,photosLoaded:!!(e.photosLoaded||e.photos&&e.photos.length>0),sourceKind:`event`}}resolveTarget(){if(this.shareSlug){let e=decodeURIComponent(this.shareSlug).trim(),t=e.startsWith(`multi:`)?e.slice(6):e,n=this.multiAlbums.find(e=>e.id===t);if(n){let e=(n.events??[]).map(e=>({id:e.id,title:e.name,description:e.description||``,eventDate:e.eventDate||``,location:e.location||``,coverUrl:e.coverUrl?R(this.photoRef(e.coverUrl)):e.photos?.[0]?R(e.photos[0]):``,photos:e.photos??[],realPhotoCount:e.realPhotoCount??e.photos?.length??0,photosLoaded:!!(e.photosLoaded||e.photos&&e.photos.length>0),sourceKind:`multi-event`,multiAlbumId:n.id})),t=n.coverUrl&&z(this.photoRef(n.coverUrl))||(e[0]?.coverUrl?z(this.photoRef(e[0].coverUrl)):``);return{kind:`multi-album`,id:n.id,title:n.name,subtitle:this.about?.studio||`Multi-Event Collection`,description:n.description||``,eventDate:n.eventDate||``,location:n.location||``,heroUrl:t,shareUrl:cr({multi:n.id},this.publicGalleryUrl),events:e}}let r=this.linkGalleries.find(t=>t.slug===e||t.id===e);if(r){let e=this.events.filter(e=>r.eventIds?.includes(e.id)),t=e[0]?this.resolveEventCover(e[0]):``,n=r.coverUrl&&z(this.photoRef(r.coverUrl))||(t?z(this.photoRef(t)):``);return{kind:`link-gallery`,id:r.id,title:r.name,subtitle:this.about?.studio||`Private Gallery Share`,description:r.description||``,eventDate:e[0]?.eventDate||``,location:e[0]?.location||``,heroUrl:n,shareUrl:ur(r.slug||r.id,this.publicGalleryUrl),events:e.map(e=>this.toPublicEventEntry(e))}}let i=this.events.find(t=>t.id===e);if(i){let e=this.resolveEventCover(i);return{kind:`single-event`,id:i.id,title:i.title,subtitle:this.about?.studio||`Event Photo Gallery`,description:i.description||``,eventDate:i.eventDate||``,location:i.location||``,heroUrl:i.coverUrl?z(this.photoRef(i.coverUrl)):e?z(this.photoRef(e)):``,shareUrl:ur(i.id,this.publicGalleryUrl),events:[this.toPublicEventEntry(i)]}}return null}if(this.albumId){let e=gr(this.albums,this.albumId);if(!e)return null;let t=this.events.filter(t=>t.albumId===e.id||t.albumIds?.includes(e.id)).map(e=>this.toPublicEventEntry(e));return t.length===0&&(e.realPhotoCount||e.photos?.length)&&t.push({id:`album-direct-${e.id}`,title:e.name,description:e.description||``,eventDate:e.eventDate||``,location:e.location||``,coverUrl:this.resolveAlbumHero(e,[]),photos:e.photos??[],realPhotoCount:e.realPhotoCount??e.photos?.length??0,photosLoaded:!!(e.photosLoaded||e.photos&&e.photos.length>0),sourceKind:`album-direct`}),{kind:`album`,id:e.id,title:e.name,subtitle:this.about?.studio||`Official Album Gallery`,description:e.description||``,eventDate:e.eventDate||``,location:e.location||``,heroUrl:this.resolveAlbumHero(e,this.events.filter(t=>t.albumId===e.id||t.albumIds?.includes(e.id))),shareUrl:lr(e.id,this.albums,this.publicGalleryUrl),events:t,canonicalAlbum:e}}return null}ensureSelectedPhotosLoaded(e){let t=this.getActiveEvent(e);if(!t||t.photosLoaded)return;let n=`${t.sourceKind}:${t.multiAlbumId||``}:${t.id}`;this.requestedLazyKeys.has(n)||(this.requestedLazyKeys.add(n),t.sourceKind===`event`?this.dispatchEvent(new CustomEvent(`request-load-event-photos`,{detail:{eventId:t.id},bubbles:!0,composed:!0})):t.sourceKind===`multi-event`&&t.multiAlbumId?this.dispatchEvent(new CustomEvent(`request-load-multi-event-photos`,{detail:{multiAlbumId:t.multiAlbumId,eventId:t.id},bubbles:!0,composed:!0})):t.sourceKind===`album-direct`&&e.canonicalAlbum&&this.dispatchEvent(new CustomEvent(`request-load-album-photos`,{detail:{albumId:e.canonicalAlbum.id},bubbles:!0,composed:!0})))}getActiveEvent(e){if(e.events.length===0)return null;if(e.events.length===1)return e.events[0];if(this.selectedEventId){let t=e.events.find(e=>e.id===this.selectedEventId);if(t)return t}return null}selectEvent(e,t){if(this.selectedEventId=e.id,this.activeTab=`gallery`,this.searchQuery=``,t.kind===`album`&&t.canonicalAlbum){let n=`#album-${encodeURIComponent(t.canonicalAlbum.id)}?event=${encodeURIComponent(e.id)}`;window.location.hash!==n&&history.replaceState(history.state,``,`${window.location.pathname}${window.location.search}${n}`)}e.photosLoaded||this.ensureSelectedPhotosLoaded(t),window.scrollTo({top:0,behavior:`smooth`})}backToEventsList(e){if(this.selectedEventId=``,e.kind===`album`&&e.canonicalAlbum){let t=`#album-${encodeURIComponent(e.canonicalAlbum.id)}`;history.replaceState(history.state,``,`${window.location.pathname}${window.location.search}${t}`)}}switchTab(e){this.activeTab=e,this.mobileMenuOpen=!1,window.scrollTo({top:0,behavior:`smooth`})}handleCopyShare(e){this.dispatchEvent(new CustomEvent(`share-public-album`,{detail:{album:{id:e.id,name:e.title,eventDate:e.eventDate,location:e.location},url:e.shareUrl},bubbles:!0,composed:!0}))}submitInquiry(e){e.preventDefault(),this.visitorName.trim()&&this.visitorMessage.trim()&&(this.contactSent=!0,setTimeout(()=>{this.contactSent=!1,this.visitorMessage=``},3500))}renderHeader(e){let t=e.heroUrl||e.events[0]?.coverUrl||``,n=this.about?.studio||this.studioSiteName,r=e.events.length===1;return m`
      <header class="public-header">
        <div class="container header-inner">
          <button
            type="button"
            class="brand-btn"
            @click=${()=>{this.activeTab=`gallery`,r||this.backToEventsList(e),window.scrollTo({top:0,behavior:`smooth`})}}
          >
            <div class="brand-avatar">
              ${t?m`<img src=${t} alt=${e.title} />`:m`<span class="m3-icon" style="font-size:20px;">auto_awesome</span>`}
            </div>
            <div style="min-width:0;">
              <div class="brand-title">${e.title}</div>
              <div class="brand-sub">${n}</div>
            </div>
          </button>

          <nav class="desktop-nav" aria-label="Public gallery navigation">
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab===`gallery`?`active`:``}"
              @click=${()=>this.switchTab(`gallery`)}
            >
              Gallery
            </button>
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab===`about`?`active`:``}"
              @click=${()=>this.switchTab(`about`)}
            >
              About Us
            </button>
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab===`contact`?`active`:``}"
              @click=${()=>this.switchTab(`contact`)}
            >
              Contact
            </button>
          </nav>

          <div class="header-actions">
            ${this.activeTab===`gallery`?m`
                  <div class="search-box">
                    <span class="m3-icon search-icon-left">search</span>
                    <input
                      class="search-input"
                      type="text"
                      placeholder="Search photos, events..."
                      .value=${this.searchQuery}
                      @input=${e=>this.searchQuery=e.target.value}
                    />
                    ${this.searchQuery?m`
                          <button
                            type="button"
                            class="search-clear-btn"
                            aria-label="Clear search"
                            @click=${()=>this.searchQuery=``}
                          >
                            <span class="m3-icon" style="font-size:16px;">close</span>
                          </button>
                        `:g}
                  </div>
                  <button
                    type="button"
                    class="icon-circle-btn mobile-only-btn"
                    aria-label="Search gallery"
                    @click=${()=>this.mobileSearchOpen=!this.mobileSearchOpen}
                  >
                    <span class="m3-icon" style="font-size:19px;">search</span>
                  </button>
                `:g}

            <button
              type="button"
              class="icon-circle-btn"
              title="Share Link"
              aria-label="Share link"
              @click=${()=>this.handleCopyShare(e)}
            >
              <span class="m3-icon" style="font-size:19px;">share</span>
            </button>

            <button
              type="button"
              class="icon-circle-btn mobile-only-btn"
              aria-label="Menu"
              @click=${()=>this.mobileMenuOpen=!this.mobileMenuOpen}
            >
              <span class="m3-icon" style="font-size:20px;">
                ${this.mobileMenuOpen?`close`:`menu`}
              </span>
            </button>
          </div>
        </div>

        ${this.mobileSearchOpen&&this.activeTab===`gallery`?m`
              <div class="mobile-drawer">
                <div style="position:relative;">
                  <span class="m3-icon search-icon-left">search</span>
                  <input
                    class="search-input"
                    style="display:block;"
                    type="text"
                    placeholder="Search photos or events..."
                    .value=${this.searchQuery}
                    @input=${e=>this.searchQuery=e.target.value}
                  />
                </div>
              </div>
            `:g}

        ${this.mobileMenuOpen?m`
              <div class="mobile-drawer">
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab===`gallery`?`active`:``}"
                  @click=${()=>this.switchTab(`gallery`)}
                >
                  Gallery
                </button>
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab===`about`?`active`:``}"
                  @click=${()=>this.switchTab(`about`)}
                >
                  About Us
                </button>
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab===`contact`?`active`:``}"
                  @click=${()=>this.switchTab(`contact`)}
                >
                  Contact
                </button>
              </div>
            `:g}
      </header>
    `}renderHeroPoster(e,t){let n=e.heroUrl,r=e.events.length===1;return m`
      <section class="hero-banner" aria-label="Album poster banner">
        ${n?m`<img class="hero-bg-img" src=${n} alt=${e.title} />`:g}
        <div class="hero-scrim"></div>

        <div class="container hero-content">
          <div class="hero-left">
            <div class="hero-badge">
              <span class="m3-icon" style="font-size:14px;">auto_awesome</span>
              ${e.kind===`single-event`?`Private Event Gallery`:e.kind===`link-gallery`?`Curated Client Gallery`:e.kind===`multi-album`?`Multi-Event Collection`:`Collection Album`}
            </div>

            <h1 class="hero-title">${e.title}</h1>

            ${e.description?m`<p class="hero-desc">${e.description}</p>`:g}

            <div class="hero-meta-row">
              ${e.eventDate?m`
                    <span class="hero-meta-chip">
                      <span class="m3-icon" style="font-size:15px;">calendar_today</span>
                      ${e.eventDate}
                    </span>
                  `:g}
              ${e.location?m`
                    <span class="hero-meta-chip">
                      <span class="m3-icon" style="font-size:15px;">location_on</span>
                      ${e.location}
                    </span>
                  `:g}
              <span class="hero-meta-chip">
                <span class="m3-icon" style="font-size:15px;">photo_library</span>
                ${e.events.length} ${e.events.length===1?`Event`:`Events`} · ${t} Photos
              </span>
            </div>
          </div>

          <div class="hero-actions">
            ${!r&&e.events.length>0?m`
                  <button
                    type="button"
                    class="btn-hero-primary"
                    @click=${()=>{(this.shadowRoot?.querySelector(`#events-section`))?.scrollIntoView({behavior:`smooth`})}}
                  >
                    <span class="m3-icon" style="font-size:18px;">collections</span>
                    Explore ${e.events.length} Events
                  </button>
                `:g}

            <button
              type="button"
              class="btn-hero-glass"
              @click=${()=>this.eventAboutOpen=!0}
            >
              <span class="m3-icon" style="font-size:17px;">info</span>
              About Event
            </button>

            <button
              type="button"
              class="btn-hero-glass"
              @click=${()=>this.profileModalOpen=!0}
            >
              <span class="m3-icon" style="font-size:17px;">photo_camera</span>
              Photographer
            </button>
          </div>
        </div>
      </section>
    `}renderSelectedEventPhotos(e,t,n){let r=n?t.photos.filter(e=>e.fileName?.toLowerCase().includes(n)):t.photos,i=n?r.length:Math.max(t.realPhotoCount,t.photos.length);return m`
      ${e.events.length>1?m`
            <button
              type="button"
              class="back-events-btn"
              @click=${()=>this.backToEventsList(e)}
            >
              <span class="m3-icon" style="font-size:17px;">arrow_back</span>
              Back to Events List
            </button>
          `:g}

      <section class="event-detail-card">
        <div class="detail-header-flex">
          <div>
            <h2 class="detail-title">${t.title}</h2>
            <div class="badge-row">
              ${t.eventDate?m`
                    <span class="soft-badge indigo">
                      <span class="m3-icon" style="font-size:15px;">calendar_today</span>
                      ${t.eventDate}
                    </span>
                  `:g}
              ${t.location?m`
                    <span class="soft-badge purple">
                      <span class="m3-icon" style="font-size:15px;">location_on</span>
                      ${t.location}
                    </span>
                  `:g}
              <span class="soft-badge emerald">
                <span class="m3-icon" style="font-size:15px;">photo_library</span>
                ${i} Photos
              </span>
              <span class="soft-badge amber">
                <span class="m3-icon" style="font-size:15px;">verified</span>
                100% Original Quality
              </span>
            </div>
            ${t.description?m`
                  <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:#475569;max-width:720px;">
                    ${t.description}
                  </p>
                `:g}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn-light" @click=${()=>this.eventAboutOpen=!0}>
              <span class="m3-icon" style="font-size:17px;color:#4f46e5;">badge</span>
              About Event
            </button>
            <button type="button" class="btn-light" @click=${()=>this.profileModalOpen=!0}>
              <span class="m3-icon" style="font-size:17px;color:#7c3aed;">person</span>
              Photographer
            </button>
          </div>
        </div>
      </section>

      <section class="gallery-card-shell">
        ${this.loadingEventId===t.id&&t.photos.length===0?m`
              <div class="empty-box" style="box-shadow:none;border:none;">
                <span class="m3-icon" style="font-size:36px;color:#4f46e5;">hourglass_top</span>
                <div style="font-weight:700;font-size:16px;">Loading original gallery photos…</div>
              </div>
            `:r.length===0?m`
                <div class="empty-box" style="box-shadow:none;border:none;">
                  <span class="m3-icon" style="font-size:40px;color:#94a3b8;">photo_library</span>
                  <div style="font-weight:700;font-size:16px;">
                    ${n?`No photos matching "${this.searchQuery}"`:`No photos uploaded yet`}
                  </div>
                </div>
              `:m`
                <vault-photo-gallery
                  ?desktop=${this.desktop}
                  ?readonly=${!0}
                  .photos=${r}
                  .ownerTitle=${t.title}
                ></vault-photo-gallery>
              `}
      </section>
    `}renderEventsGrid(e,t){let n=t?e.events.filter(e=>e.title.toLowerCase().includes(t)||e.description.toLowerCase().includes(t)||e.location.toLowerCase().includes(t)):e.events;return m`
      <div id="events-section" class="section-header-row">
        <h2 class="section-heading">Events in this Gallery</h2>
        ${t?m`
              <span class="count-pill">
                <span class="m3-icon" style="font-size:15px;">search</span>
                "${this.searchQuery}" (${n.length} events)
              </span>
            `:m`
              <span class="count-pill">
                <span class="m3-icon" style="font-size:15px;">collections_bookmark</span>
                ${e.events.length} Events
              </span>
            `}
      </div>

      ${n.length===0?m`
            <div class="empty-box">
              <span class="m3-icon" style="font-size:44px;color:#94a3b8;">photo_album</span>
              <div style="font-weight:700;font-size:17px;">
                ${t?`No matching events for "${this.searchQuery}"`:`No events added yet`}
              </div>
              <div style="font-size:14px;color:#64748b;">
                Photos and events linked to "${e.title}" will appear here automatically.
              </div>
            </div>
          `:m`
            <div class="events-grid">
              ${n.map(t=>{let n=Math.max(t.realPhotoCount,t.photos.length);return m`
                  <button
                    type="button"
                    class="event-card"
                    @click=${()=>this.selectEvent(t,e)}
                  >
                    <div class="event-cover-wrap">
                      ${t.coverUrl?m`<img src=${t.coverUrl} alt=${t.title} loading="lazy" />`:m`<span class="m3-icon" style="font-size:44px;color:#6366f1;">photo_library</span>`}
                      <div class="event-cover-scrim"></div>
                      ${t.eventDate?m`
                            <span class="event-date-badge">
                              <span class="m3-icon" style="font-size:13px;">calendar_today</span>
                              ${t.eventDate}
                            </span>
                          `:g}
                      <span class="event-count-badge">
                        <span class="m3-icon" style="font-size:13px;">photo</span>
                        ${n}
                      </span>
                      <div class="event-cover-title">${t.title}</div>
                    </div>

                    <div class="event-card-body">
                      ${t.location?m`
                            <div class="event-loc-row">
                              <span class="m3-icon" style="font-size:15px;">location_on</span>
                              ${t.location}
                            </div>
                          `:g}
                      ${t.description?m`<div class="event-desc-text">${t.description}</div>`:m`<div class="event-desc-text">Tap to browse and download original photos</div>`}
                      <div class="event-cta">
                        <span>View Event Photos</span>
                        <span class="m3-icon" style="font-size:18px;">arrow_forward</span>
                      </div>
                    </div>
                  </button>
                `})}
            </div>
          `}
    `}renderAboutTab(e){return m`
      <div class="container main-content" style="max-width:1040px;">
        <vault-about-showcase .about=${this.about??D}></vault-about-showcase>

        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
          <button type="button" class="btn-indigo" @click=${()=>this.switchTab(`gallery`)}>
            <span class="m3-icon" style="font-size:17px;">photo_library</span>
            Back to ${e.title}
          </button>
          <button type="button" class="btn-light" @click=${()=>this.switchTab(`contact`)}>
            <span class="m3-icon" style="font-size:17px;">mail</span>
            Contact Studio
          </button>
        </div>
      </div>
    `}renderContactTab(e){return m`
      <div class="container main-content">
        <div class="info-page-card">
          <div class="info-body">
            <h2 style="margin:0 0 6px;font-size:24px;font-weight:800;color:#0f172a;">
              Contact ${this.about?.studio||this.studioSiteName}
            </h2>
            <p style="margin:0;font-size:14px;color:#64748b;">
              Have a question about "${e.title}" or want prints and full-archive assistance? Reach out directly.
            </p>

            <div class="contact-grid">
              ${this.about?.phone?m`
                    <a class="contact-tile" href="tel:${this.about.phone}">
                      <span class="m3-icon" style="color:#4f46e5;">call</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Phone</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.phone}</div>
                      </div>
                    </a>
                  `:g}
              ${this.about?.email?m`
                    <a class="contact-tile" href="mailto:${this.about.email}">
                      <span class="m3-icon" style="color:#4f46e5;">mail</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Email</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.email}</div>
                      </div>
                    </a>
                  `:g}
              ${this.about?.instagram?m`
                    <div class="contact-tile">
                      <span class="m3-icon" style="color:#db2777;">alternate_email</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Instagram</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.instagram}</div>
                      </div>
                    </div>
                  `:g}
              ${this.about?.city?m`
                    <div class="contact-tile">
                      <span class="m3-icon" style="color:#7c3aed;">location_on</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Studio Location</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.city}</div>
                      </div>
                    </div>
                  `:g}
            </div>

            <form class="contact-form" @submit=${this.submitInquiry}>
              <div style="font-size:15px;font-weight:700;color:#0f172a;">Send an Inquiry</div>
              <input
                class="form-input"
                type="text"
                required
                placeholder="Your Name"
                .value=${this.visitorName}
                @input=${e=>this.visitorName=e.target.value}
              />
              <input
                class="form-input"
                type="email"
                placeholder="Your Email or Phone"
                .value=${this.visitorEmail}
                @input=${e=>this.visitorEmail=e.target.value}
              />
              <textarea
                class="form-input"
                rows="3"
                required
                placeholder="Message regarding ${e.title}..."
                .value=${this.visitorMessage}
                @input=${e=>this.visitorMessage=e.target.value}
              ></textarea>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                ${this.contactSent?m`<span style="color:#059669;font-size:13px;font-weight:700;">Message noted! Please also reach us by phone/email above for fastest reply.</span>`:m`<span></span>`}
                <button type="submit" class="btn-indigo">
                  <span class="m3-icon" style="font-size:17px;">send</span>
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `}renderModals(e,t){let n=this.about?.studio||this.studioSiteName,r=t?t.title:e.title,i=t?.description||e.description,a=t?.eventDate||e.eventDate,o=t?.location||e.location,s=t?.coverUrl||e.heroUrl;return m`
      ${this.eventAboutOpen?m`
            <div
              class="modal-backdrop"
              role="dialog"
              aria-label="About event details"
              @click=${e=>{e.target===e.currentTarget&&(this.eventAboutOpen=!1)}}
            >
              <div class="modal-card">
                <button
                  type="button"
                  class="modal-close-btn"
                  aria-label="Close"
                  @click=${()=>this.eventAboutOpen=!1}
                >
                  <span class="m3-icon" style="font-size:18px;">close</span>
                </button>

                <div
                  style="height:170px;background:linear-gradient(135deg,#312e81,#1e1b4b);position:relative;overflow:hidden;"
                >
                  ${s?m`<img src=${s} alt=${r} style="width:100%;height:100%;object-fit:cover;opacity:0.85;" />`:g}
                  <div
                    style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 20%,rgba(15,23,42,0.88) 100%);"
                  ></div>
                  <div style="position:absolute;left:22px;right:22px;bottom:16px;color:#fff;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a5b4fc;">
                      About Gallery Event
                    </div>
                    <div style="font-size:22px;font-weight:800;margin-top:2px;">
                      ${r}
                    </div>
                  </div>
                </div>

                <div style="padding:22px 24px 26px;display:flex;flex-direction:column;gap:14px;">
                  <div class="badge-row" style="margin-top:0;">
                    ${a?m`<span class="soft-badge indigo">${a}</span>`:g}
                    ${o?m`<span class="soft-badge purple">${o}</span>`:g}
                  </div>

                  <p style="margin:0;font-size:14.5px;line-height:1.65;color:#334155;">
                    ${i||`Curated full-resolution photography collection preserved in original quality by ${n}.`}
                  </p>

                  <div style="border-top:1px solid #f1f5f9;padding-top:14px;">
                    <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:10px;">
                      Photographed By
                    </div>
                    <div
                      style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:16px;background:#f8fafc;border:1px solid #e2e8f0;"
                    >
                      <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                        <div
                          style="width:44px;height:44px;border-radius:12px;overflow:hidden;background:#e0e7ff;display:grid;place-items:center;flex-shrink:0;"
                        >
                          ${this.about?.avatarUrl?m`<img src=${R(this.photoRef(this.about.avatarUrl))} alt=${n} style="width:100%;height:100%;object-fit:cover;" />`:m`<span class="m3-icon" style="color:#4f46e5;">photo_camera</span>`}
                        </div>
                        <div style="min-width:0;">
                          <div style="font-weight:700;font-size:14px;color:#0f172a;">
                            ${n}
                          </div>
                          <div style="font-size:12px;color:#64748b;">
                            ${this.about?.name||`Lead Photographer`}${this.about?.city?` · ${this.about.city}`:``}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        class="btn-light"
                        style="padding:7px 12px;font-size:12.5px;"
                        @click=${()=>{this.eventAboutOpen=!1,this.profileModalOpen=!0}}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `:g}

      ${this.profileModalOpen?m`
            <div
              class="modal-backdrop"
              role="dialog"
              aria-label="Photographer profile"
              @click=${e=>{e.target===e.currentTarget&&(this.profileModalOpen=!1)}}
            >
              <div style="width:min(880px,100%);position:relative;max-height:90dvh;overflow-y:auto;">
                <button
                  type="button"
                  class="modal-close-btn"
                  aria-label="Close"
                  @click=${()=>this.profileModalOpen=!1}
                >
                  <span class="m3-icon" style="font-size:18px;">close</span>
                </button>
                <vault-about-showcase .about=${this.about??D}></vault-about-showcase>
              </div>
            </div>
          `:g}
    `}renderFooter(e){let t=this.about?.studio||this.studioSiteName;return m`
      <footer class="public-footer">
        <div class="footer-inner">
          <div>© ${new Date().getFullYear()} ${t} · ${e.title}</div>
          <div class="footer-links">
            <button type="button" class="footer-link-btn" @click=${()=>this.switchTab(`gallery`)}>
              Gallery
            </button>
            <button type="button" class="footer-link-btn" @click=${()=>this.switchTab(`about`)}>
              About Us
            </button>
            <button type="button" class="footer-link-btn" @click=${()=>this.switchTab(`contact`)}>
              Contact
            </button>
          </div>
        </div>
      </footer>
    `}render(){let e=this.resolveTarget();if(!e||e.inactive)return m`
        <div class="page-root">
          <div class="container main-content" style="justify-content:center;align-items:center;">
            <div class="empty-box" style="max-width:460px;width:100%;">
              <span class="m3-icon" style="font-size:48px;color:#6366f1;">link_off</span>
              <h1 style="margin:6px 0 0;font-size:22px;font-weight:800;color:#0f172a;">
                ${e?.inactive?`Gallery Inactive or Removed`:`Gallery Not Found`}
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#64748b;">
                ${e?.inactive?`This private link is no longer accessible or has been deactivated by the studio. Please reach out to your photographer for assistance.`:`We could not find this shared album or gallery link. Please verify the URL with your photographer.`}
              </p>
            </div>
          </div>
        </div>
      `;let t=e.events.reduce((e,t)=>e+Math.max(t.realPhotoCount,t.photos.length),0),n=this.getActiveEvent(e),r=this.searchQuery.trim().toLowerCase();return m`
      <div class="page-root">
        ${this.renderHeader(e)}

        ${this.activeTab===`gallery`?m`
              ${this.renderHeroPoster(e,t)}
              <main class="container main-content">
                ${n?this.renderSelectedEventPhotos(e,n,r):this.renderEventsGrid(e,r)}
              </main>
            `:this.activeTab===`about`?this.renderAboutTab(e):this.renderContactTab(e)}

        ${this.renderFooter(e)}
        ${this.renderModals(e,n)}
      </div>
    `}};V([y({type:Array})],X.prototype,`albums`,void 0),V([y({type:Array})],X.prototype,`events`,void 0),V([y({type:Array})],X.prototype,`multiAlbums`,void 0),V([y({type:Array})],X.prototype,`linkGalleries`,void 0),V([y({type:Object})],X.prototype,`about`,void 0),V([y({type:String})],X.prototype,`albumId`,void 0),V([y({type:String})],X.prototype,`shareSlug`,void 0),V([y({type:String})],X.prototype,`initialEventId`,void 0),V([y({type:String})],X.prototype,`publicGalleryUrl`,void 0),V([y({type:String})],X.prototype,`studioSiteName`,void 0),V([y({type:String})],X.prototype,`loadingEventId`,void 0),V([y({type:Boolean,reflect:!0})],X.prototype,`desktop`,void 0),V([b()],X.prototype,`activeTab`,void 0),V([b()],X.prototype,`selectedEventId`,void 0),V([b()],X.prototype,`searchQuery`,void 0),V([b()],X.prototype,`mobileSearchOpen`,void 0),V([b()],X.prototype,`mobileMenuOpen`,void 0),V([b()],X.prototype,`eventAboutOpen`,void 0),V([b()],X.prototype,`profileModalOpen`,void 0),V([b()],X.prototype,`contactSent`,void 0),V([b()],X.prototype,`visitorName`,void 0),V([b()],X.prototype,`visitorEmail`,void 0),V([b()],X.prototype,`visitorMessage`,void 0),V([b()],X.prototype,`requestedLazyKeys`,void 0),X=V([v(`vault-public-album-view`)],X);var eo=class extends na{computeValidity(e){return this.checkboxControl||(this.checkboxControl=document.createElement(`input`),this.checkboxControl.type=`checkbox`),this.checkboxControl.checked=e.checked,this.checkboxControl.required=e.required,{validity:this.checkboxControl.validity,validationMessage:this.checkboxControl.validationMessage}}equals(e,t){return e.checked===t.checked&&e.required===t.required}copy({checked:e,required:t}){return{checked:e,required:t}}},to=Ft(Gi(Jt(Gt(_)))),no=class extends to{constructor(){super(),this.selected=!1,this.icons=!1,this.showOnlySelectedIcon=!1,this.required=!1,this.value=`on`,this.addEventListener(`click`,e=>{ci(e)&&this.input&&(this.focus(),si(this.input))}),Ut(this,`keydown`),this.addEventListener(`keydown`,e=>{Vt(e,()=>{e.defaultPrevented||e.key!==`Enter`||this.disabled||!this.input||this.input.click()})})}render(){return m`
      <div class="switch ${C(this.getRenderClasses())}">
        <input
          id="switch"
          class="touch"
          type="checkbox"
          role="switch"
          aria-label=${this.ariaLabel||g}
          ?checked=${this.selected}
          ?disabled=${this.disabled}
          ?required=${this.required}
          @input=${this.handleInput}
          @change=${this.handleChange} />

        <md-focus-ring part="focus-ring" for="switch"></md-focus-ring>
        <span class="track"> ${this.renderHandle()} </span>
      </div>
    `}getRenderClasses(){return{selected:this.selected,unselected:!this.selected,disabled:this.disabled}}renderHandle(){let e={"with-icon":this.showOnlySelectedIcon?this.selected:this.icons};return m`
      ${this.renderTouchTarget()}
      <span class="handle-container">
        <md-ripple for="switch" ?disabled="${this.disabled}"></md-ripple>
        <span class="handle ${C(e)}">
          ${this.shouldShowIcons()?this.renderIcons():m``}
        </span>
      </span>
    `}renderIcons(){return m`
      <div class="icons">
        ${this.renderOnIcon()}
        ${this.showOnlySelectedIcon?m``:this.renderOffIcon()}
      </div>
    `}renderOnIcon(){return m`
      <slot class="icon icon--on" name="on-icon">
        <svg viewBox="0 0 24 24">
          <path
            d="M9.55 18.2 3.65 12.3 5.275 10.675 9.55 14.95 18.725 5.775 20.35 7.4Z" />
        </svg>
      </slot>
    `}renderOffIcon(){return m`
      <slot class="icon icon--off" name="off-icon">
        <svg viewBox="0 0 24 24">
          <path
            d="M6.4 19.2 4.8 17.6 10.4 12 4.8 6.4 6.4 4.8 12 10.4 17.6 4.8 19.2 6.4 13.6 12 19.2 17.6 17.6 19.2 12 13.6Z" />
        </svg>
      </slot>
    `}renderTouchTarget(){return m`<span class="touch"></span>`}shouldShowIcons(){return this.icons||this.showOnlySelectedIcon}handleInput(e){let t=e.target;this.selected=t.checked}handleChange(e){ei(this,e)}[Kt](){return this.selected?this.value:null}[qt](){return String(this.selected)}formResetCallback(){this.selected=this.hasAttribute(`selected`)}formStateRestoreCallback(e){this.selected=e===`true`}[Vi](){return new eo(()=>({checked:this.selected,required:this.required}))}[Hi](){return this.input}};no.shadowRootOptions={mode:`open`,delegatesFocus:!0},S([y({type:Boolean})],no.prototype,`selected`,void 0),S([y({type:Boolean})],no.prototype,`icons`,void 0),S([y({type:Boolean,attribute:`show-only-selected-icon`})],no.prototype,`showOnlySelectedIcon`,void 0),S([y({type:Boolean})],no.prototype,`required`,void 0),S([y()],no.prototype,`value`,void 0),S([x(`input`)],no.prototype,`input`,void 0);var ro=o`@layer styles, hcm;@layer styles{:host{display:inline-flex;outline:none;vertical-align:top;-webkit-tap-highlight-color:rgba(0,0,0,0);cursor:pointer}:host([disabled]){cursor:default}:host([touch-target=wrapper]){margin:max(0px,(48px - var(--md-switch-track-height, 32px))/2) 0px}md-focus-ring{--md-focus-ring-shape-start-start: var(--md-switch-track-shape-start-start, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));--md-focus-ring-shape-start-end: var(--md-switch-track-shape-start-end, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));--md-focus-ring-shape-end-end: var(--md-switch-track-shape-end-end, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));--md-focus-ring-shape-end-start: var(--md-switch-track-shape-end-start, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)))}.switch{align-items:center;display:inline-flex;flex-shrink:0;position:relative;width:var(--md-switch-track-width, 52px);height:var(--md-switch-track-height, 32px);border-start-start-radius:var(--md-switch-track-shape-start-start, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));border-start-end-radius:var(--md-switch-track-shape-start-end, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));border-end-end-radius:var(--md-switch-track-shape-end-end, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)));border-end-start-radius:var(--md-switch-track-shape-end-start, var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px)))}input{appearance:none;background:none;height:max(100%,var(--md-switch-touch-target-size, 48px));outline:none;margin:0;position:absolute;width:max(100%,var(--md-switch-touch-target-size, 48px));z-index:1;cursor:inherit;top:50%;left:50%;transform:translate(-50%, -50%)}:host([touch-target=none]) input{display:none}}@layer styles{.track{position:absolute;width:100%;height:100%;box-sizing:border-box;border-radius:inherit;display:flex;justify-content:center;align-items:center}.track::before{content:"";display:flex;position:absolute;height:100%;width:100%;border-radius:inherit;box-sizing:border-box;transition-property:opacity,background-color;transition-timing-function:linear;transition-duration:67ms}.disabled .track{background-color:rgba(0,0,0,0);border-color:rgba(0,0,0,0)}.disabled .track::before,.disabled .track::after{transition:none;opacity:var(--md-switch-disabled-track-opacity, 0.12)}.disabled .track::before{background-clip:content-box}.selected .track::before{background-color:var(--md-switch-selected-track-color, var(--md-sys-color-primary, #6750a4))}.selected:hover .track::before{background-color:var(--md-switch-selected-hover-track-color, var(--md-sys-color-primary, #6750a4))}.selected:focus-within .track::before{background-color:var(--md-switch-selected-focus-track-color, var(--md-sys-color-primary, #6750a4))}.selected:active .track::before{background-color:var(--md-switch-selected-pressed-track-color, var(--md-sys-color-primary, #6750a4))}.selected.disabled .track{background-clip:border-box}.selected.disabled .track::before{background-color:var(--md-switch-disabled-selected-track-color, var(--md-sys-color-on-surface, #1d1b20))}.unselected .track::before{background-color:var(--md-switch-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));border-color:var(--md-switch-track-outline-color, var(--md-sys-color-outline, #79747e));border-style:solid;border-width:var(--md-switch-track-outline-width, 2px)}.unselected:hover .track::before{background-color:var(--md-switch-hover-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));border-color:var(--md-switch-hover-track-outline-color, var(--md-sys-color-outline, #79747e))}.unselected:focus-visible .track::before{background-color:var(--md-switch-focus-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));border-color:var(--md-switch-focus-track-outline-color, var(--md-sys-color-outline, #79747e))}.unselected:active .track::before{background-color:var(--md-switch-pressed-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));border-color:var(--md-switch-pressed-track-outline-color, var(--md-sys-color-outline, #79747e))}.unselected.disabled .track::before{background-color:var(--md-switch-disabled-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));border-color:var(--md-switch-disabled-track-outline-color, var(--md-sys-color-on-surface, #1d1b20))}}@layer hcm{@media(forced-colors: active){.selected .track::before{background:ButtonText;border-color:ButtonText}.disabled .track::before{border-color:GrayText;opacity:1}.disabled.selected .track::before{background:GrayText}}}@layer styles{.handle-container{display:flex;place-content:center;place-items:center;position:relative;transition:margin 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275)}.selected .handle-container{margin-inline-start:calc(var(--md-switch-track-width, 52px) - var(--md-switch-track-height, 32px))}.unselected .handle-container{margin-inline-end:calc(var(--md-switch-track-width, 52px) - var(--md-switch-track-height, 32px))}.disabled .handle-container{transition:none}.handle{border-start-start-radius:var(--md-switch-handle-shape-start-start, var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px)));border-start-end-radius:var(--md-switch-handle-shape-start-end, var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px)));border-end-end-radius:var(--md-switch-handle-shape-end-end, var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px)));border-end-start-radius:var(--md-switch-handle-shape-end-start, var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px)));height:var(--md-switch-handle-height, 16px);width:var(--md-switch-handle-width, 16px);transform-origin:center;transition-property:height,width;transition-duration:250ms,250ms;transition-timing-function:cubic-bezier(0.2, 0, 0, 1),cubic-bezier(0.2, 0, 0, 1);z-index:0}.handle::before{content:"";display:flex;inset:0;position:absolute;border-radius:inherit;box-sizing:border-box;transition:background-color 67ms linear}.disabled .handle,.disabled .handle::before{transition:none}.selected .handle{height:var(--md-switch-selected-handle-height, 24px);width:var(--md-switch-selected-handle-width, 24px)}.handle.with-icon{height:var(--md-switch-with-icon-handle-height, 24px);width:var(--md-switch-with-icon-handle-width, 24px)}.selected:not(.disabled):active .handle,.unselected:not(.disabled):active .handle{height:var(--md-switch-pressed-handle-height, 28px);width:var(--md-switch-pressed-handle-width, 28px);transition-timing-function:linear;transition-duration:100ms}.selected .handle::before{background-color:var(--md-switch-selected-handle-color, var(--md-sys-color-on-primary, #fff))}.selected:hover .handle::before{background-color:var(--md-switch-selected-hover-handle-color, var(--md-sys-color-primary-container, #eaddff))}.selected:focus-within .handle::before{background-color:var(--md-switch-selected-focus-handle-color, var(--md-sys-color-primary-container, #eaddff))}.selected:active .handle::before{background-color:var(--md-switch-selected-pressed-handle-color, var(--md-sys-color-primary-container, #eaddff))}.selected.disabled .handle::before{background-color:var(--md-switch-disabled-selected-handle-color, var(--md-sys-color-surface, #fef7ff));opacity:var(--md-switch-disabled-selected-handle-opacity, 1)}.unselected .handle::before{background-color:var(--md-switch-handle-color, var(--md-sys-color-outline, #79747e))}.unselected:hover .handle::before{background-color:var(--md-switch-hover-handle-color, var(--md-sys-color-on-surface-variant, #49454f))}.unselected:focus-within .handle::before{background-color:var(--md-switch-focus-handle-color, var(--md-sys-color-on-surface-variant, #49454f))}.unselected:active .handle::before{background-color:var(--md-switch-pressed-handle-color, var(--md-sys-color-on-surface-variant, #49454f))}.unselected.disabled .handle::before{background-color:var(--md-switch-disabled-handle-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-switch-disabled-handle-opacity, 0.38)}md-ripple{border-radius:var(--md-switch-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));height:var(--md-switch-state-layer-size, 40px);inset:unset;width:var(--md-switch-state-layer-size, 40px)}.selected md-ripple{--md-ripple-hover-color: var(--md-switch-selected-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));--md-ripple-pressed-color: var(--md-switch-selected-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));--md-ripple-hover-opacity: var(--md-switch-selected-hover-state-layer-opacity, 0.08);--md-ripple-pressed-opacity: var(--md-switch-selected-pressed-state-layer-opacity, 0.12)}.unselected md-ripple{--md-ripple-hover-color: var(--md-switch-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));--md-ripple-pressed-color: var(--md-switch-pressed-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));--md-ripple-hover-opacity: var(--md-switch-hover-state-layer-opacity, 0.08);--md-ripple-pressed-opacity: var(--md-switch-pressed-state-layer-opacity, 0.12)}}@layer hcm{@media(forced-colors: active){.unselected .handle::before{background:ButtonText}.disabled .handle::before{opacity:1}.disabled.unselected .handle::before{background:GrayText}}}@layer styles{.icons{position:relative;height:100%;width:100%}.icon{position:absolute;inset:0;margin:auto;display:flex;align-items:center;justify-content:center;fill:currentColor;transition:fill 67ms linear,opacity 33ms linear,transform 167ms cubic-bezier(0.2, 0, 0, 1);opacity:0}.disabled .icon{transition:none}.selected .icon--on,.unselected .icon--off{opacity:1}.unselected .handle:not(.with-icon) .icon--on{transform:rotate(-45deg)}.icon--off{width:var(--md-switch-icon-size, 16px);height:var(--md-switch-icon-size, 16px);color:var(--md-switch-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9))}.unselected:hover .icon--off{color:var(--md-switch-hover-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9))}.unselected:focus-within .icon--off{color:var(--md-switch-focus-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9))}.unselected:active .icon--off{color:var(--md-switch-pressed-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9))}.unselected.disabled .icon--off{color:var(--md-switch-disabled-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));opacity:var(--md-switch-disabled-icon-opacity, 0.38)}.icon--on{width:var(--md-switch-selected-icon-size, 16px);height:var(--md-switch-selected-icon-size, 16px);color:var(--md-switch-selected-icon-color, var(--md-sys-color-on-primary-container, #21005d))}.selected:hover .icon--on{color:var(--md-switch-selected-hover-icon-color, var(--md-sys-color-on-primary-container, #21005d))}.selected:focus-within .icon--on{color:var(--md-switch-selected-focus-icon-color, var(--md-sys-color-on-primary-container, #21005d))}.selected:active .icon--on{color:var(--md-switch-selected-pressed-icon-color, var(--md-sys-color-on-primary-container, #21005d))}.selected.disabled .icon--on{color:var(--md-switch-disabled-selected-icon-color, var(--md-sys-color-on-surface, #1d1b20));opacity:var(--md-switch-disabled-selected-icon-opacity, 0.38)}}@layer hcm{@media(forced-colors: active){.icon--off{fill:Canvas}.icon--on{fill:ButtonText}.disabled.unselected .icon--off,.disabled.selected .icon--on{opacity:1}.disabled .icon--on{fill:GrayText}}}
`;ro.styleSheet;var io=class extends no{};io.styles=[ro],io=S([v(`md-switch`)],io);var ao=new Uint8Array(512),oo=new Uint8Array(256);(()=>{let e=1;for(let t=0;t<255;t++)ao[t]=e,oo[e]=t,e<<=1,e&256&&(e^=285);for(let e=255;e<512;e++)ao[e]=ao[e-255]})();function so(e,t){return e===0||t===0?0:ao[oo[e]+oo[t]]}function co(e){let t=[1];for(let n=0;n<e;n++){let e=Array(t.length+1).fill(0),r=ao[n];for(let n=0;n<t.length;n++)e[n]^=t[n],e[n+1]^=so(t[n],r);t=e}return Uint8Array.from(t)}function lo(e,t){let n=co(t),r=new Uint8Array(e.length+t);r.set(e);for(let t=0;t<e.length;t++){let e=r[t];if(e!==0)for(let i=0;i<n.length;i++)r[t+i]^=so(n[i],e)}return r.slice(e.length)}var uo=[{version:1,size:21,dataBytes:19,ecPerBlock:7,blocks:1,align:[]},{version:2,size:25,dataBytes:34,ecPerBlock:10,blocks:1,align:[6,18]},{version:3,size:29,dataBytes:55,ecPerBlock:15,blocks:1,align:[6,22]},{version:4,size:33,dataBytes:80,ecPerBlock:20,blocks:1,align:[6,26]},{version:5,size:37,dataBytes:108,ecPerBlock:26,blocks:1,align:[6,30]},{version:6,size:41,dataBytes:136,ecPerBlock:18,blocks:2,align:[6,34]}],fo=[30660,29427,32170,30877,26159,25368,27713,26998];function po(e){let t=uo.find(t=>e.length+2<=t.dataBytes)??uo[uo.length-1],n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(Math.min(e.length,t.dataBytes-2),8);let i=Math.min(e.length,t.dataBytes-2);for(let t=0;t<i;t++)r(e[t],8);let a=t.dataBytes*8;for(r(0,Math.min(4,a-n.length));n.length%8!=0;)n.push(0);let o=new Uint8Array(t.dataBytes);for(let e=0;e<n.length/8;e++){let t=0;for(let r=0;r<8;r++)t=t<<1|n[e*8+r];o[e]=t}let s=[236,17],c=0;for(let e=n.length/8;e<t.dataBytes;e++)o[e]=s[c++%2];let l=t.dataBytes/t.blocks,u=[],d=[];for(let e=0;e<t.blocks;e++){let n=o.slice(e*l,(e+1)*l);u.push(n),d.push(lo(n,t.ecPerBlock))}let f=new Uint8Array(t.dataBytes+t.blocks*t.ecPerBlock),ee=0;for(let e=0;e<l;e++)for(let n=0;n<t.blocks;n++)f[ee++]=u[n][e];for(let e=0;e<t.ecPerBlock;e++)for(let n=0;n<t.blocks;n++)f[ee++]=d[n][e];return{spec:t,codewords:f}}function mo(e){let{spec:t,codewords:n}=po(new TextEncoder().encode(e)),r=t.size,i=new Uint8Array(r*r),a=new Uint8Array(r*r),o=(e,t,n)=>{i[t*r+e]=+!!n,a[t*r+e]=1},s=(e,t)=>{for(let n=-1;n<=7;n++)for(let i=-1;i<=7;i++){let a=e+i,s=t+n;a<0||a>=r||s<0||s>=r||o(a,s,i>=0&&i<=6&&n>=0&&n<=6&&(i===0||i===6||n===0||n===6||i>=2&&i<=4&&n>=2&&n<=4))}};s(0,0),s(r-7,0),s(0,r-7);for(let e=8;e<r-8;e++)o(e,6,e%2==0),o(6,e,e%2==0);for(let e of t.align)for(let n of t.align)if(!a[e*r+n])for(let t=-2;t<=2;t++)for(let r=-2;r<=2;r++){let i=Math.abs(r)===2||Math.abs(t)===2||r===0&&t===0;o(n+r,e+t,i)}o(8,r-8,!0);for(let e=0;e<9;e++)e!==6&&(a[8*r+e]=1,a[e*r+8]=1);for(let e=0;e<8;e++)a[8*r+(r-1-e)]=1,e<7&&(a[(r-1-e)*r+8]=1);let c=0,l=n.length*8,u=-1;for(let e=r-1;e>=1;e-=2){e===6&&e--;for(let t=0;t<r;t++){let o=u===-1?r-1-t:t;for(let t=0;t<2;t++){let s=e-t;if(!a[o*r+s]){let e=!1;c<l&&(e=(n[c>>>3]>>>7-(c&7)&1)==1,c++),i[o*r+s]=+!!e}}}u=-u}let d=(e,t,n)=>{switch(e){case 0:return(t+n)%2==0;case 1:return n%2==0;case 2:return t%3==0;case 3:return(t+n)%3==0;case 4:return(Math.floor(n/2)+Math.floor(t/3))%2==0;case 5:return t*n%2+t*n%3==0;case 6:return(t*n%2+t*n%3)%2==0;default:return((t+n)%2+t*n%3)%2==0}},f=1/0,ee=i;for(let e=0;e<8;e++){let t=i.slice();for(let n=0;n<r;n++)for(let i=0;i<r;i++)!a[n*r+i]&&d(e,i,n)&&(t[n*r+i]^=1);let n=fo[e],o=(e,n)=>{e<6?t[8*r+e]=n:e<8?t[8*r+e+1]=n:t[8*r+(r-15+e)]=n,e<7?t[(r-1-e)*r+8]=n:e===7?t[8*r+8]=n:e===8?t[7*r+8]=n:t[(14-e)*r+8]=n};for(let e=0;e<15;e++)o(e,n>>>14-e&1);let s=0;for(let e=0;e<r;e++){let n=1;for(let i=1;i<r;i++)t[e*r+i]===t[e*r+i-1]?(n++,n===5?s+=3:n>5&&s++):n=1}for(let e=0;e<r;e++){let n=1;for(let i=1;i<r;i++)t[i*r+e]===t[(i-1)*r+e]?(n++,n===5?s+=3:n>5&&s++):n=1}s<f&&(f=s,ee=t)}return{size:r,modules:ee}}function ho(e){let{size:t,modules:n}=mo(e),r=t+6,i=``;for(let e=0;e<t;e++)for(let r=0;r<t;r++)n[e*t+r]&&(i+=`M${r+3},${e+3}h1v1h-1z`);let a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${r}" shape-rendering="crispEdges"><rect width="${r}" height="${r}" fill="#ffffff"/><path d="${i}" fill="#1d1b2e"/></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(a)}`}var Z=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.linkGalleries=[],this.about={...D},this.settings={...en},this.usingWorker=!1,this.desktop=!P(),this.tab=`events`,this.loadingCounts=!1,this.evTitle=``,this.evAlbumId=``,this.evShowOnMain=!0,this.evDate=``,this.evLocation=``,this.evCoverUrl=``,this.evCoverKey=``,this.albId=``,this.albName=``,this.albAliases=``,this.albDate=``,this.albLocation=``,this.albDefault=!1,this.albCoverUrl=``,this.albCoverKey=``,this.albHeroUrl=``,this.albHeroKey=``,this.lgName=``,this.lgDesc=``,this.lgEventIds=[],this.siteNameDraft=``,this.publicUrlDraft=``,this.logoUrlDraft=``,this.logoKeyDraft=``}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 10px 16px 96px;
      }

      :host([desktop]) {
        padding: 16px 24px 96px;
      }

      .admin-stack {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .tab-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .tab-pill {
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-full);
        padding: 9px 15px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-on-surface-variant);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 500;
      }

      .tab-pill.active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .panel-card {
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }

      :host([desktop]) .form-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .neu-input,
      .neu-select,
      .neu-textarea {
        width: 100%;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-medium);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        padding: 10px 14px;
        font: inherit;
        color: var(--md-sys-color-on-surface);
        outline: none;
      }

      .list-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
      }

      :host([desktop]) .list-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .row-card {
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .row-top {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .mini-cover {
        width: 60px;
        height: 60px;
        border-radius: 14px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-inset-sm);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--md-sys-color-primary);
      }

      .mini-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .kpi-box {
        border-radius: 22px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        padding: 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .count-row {
        border-radius: 16px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-sm);
        padding: 12px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .badge {
        padding: 4px 10px;
        border-radius: 9999px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-inset-sm);
        font-size: 12px;
        color: var(--md-sys-color-primary);
      }

      .actions-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      .qr-backdrop {
        position: fixed;
        inset: 0;
        z-index: 95;
        background: rgba(24, 22, 34, 0.56);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
      }

      .qr-modal {
        width: 100%;
        max-width: 380px;
        border-radius: 28px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        text-align: center;
      }

      .qr-box {
        width: 220px;
        height: 220px;
        border-radius: 20px;
        padding: 12px;
        background: #ffffff;
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .qr-box img {
        width: 100%;
        height: 100%;
        display: block;
      }

      .qr-url {
        width: 100%;
        padding: 8px 12px;
        border-radius: 12px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        font-size: 12px;
        word-break: break-all;
        color: var(--md-sys-color-primary);
      }
    `]}emitToast(e){this.dispatchEvent(new CustomEvent(`toast`,{detail:{message:e},bubbles:!0,composed:!0}))}emitNavigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}async openCountsTab(){this.tab=`photos-count`,this.loadingCounts=!0;try{this.countsReport=await br()}catch{this.emitToast(`Failed to fetch photo counts`)}finally{this.loadingCounts=!1}}async handleOptimizeCoverPick(e,t){let n=e.target,r=n.files?.[0];if(n.value=``,r)try{let e=t===`logo`||t===`avatar`?800:1600,n=await xr(r,r.name,e),i=n.url||M.getUrl(`cov_${A(`c`)}`,n.optimizedBlob)||``;if(t===`event`)this.evCoverBlob=n.optimizedBlob,this.evCoverKey=n.key??``,this.evCoverUrl=n.url??i;else if(t===`album-cover`)this.albCoverBlob=n.optimizedBlob,this.albCoverKey=n.key??``,this.albCoverUrl=n.url??i;else if(t===`album-hero`)this.albHeroKey=n.key??``,this.albHeroUrl=n.url??i;else if(t===`avatar`){let e=n.url??``;!e&&n.optimizedBlob&&(e=await new Promise(e=>{let t=new FileReader;t.onload=()=>e(String(t.result||``)),t.onerror=()=>e(i),t.readAsDataURL(n.optimizedBlob)}));let t={...this.aboutDraft??this.about,avatarKey:n.key??``,avatarUrl:e};this.aboutDraft=t}else t===`logo`&&(this.logoKeyDraft=n.key??``,this.logoUrlDraft=i);this.emitToast(`Cover optimized`+(this.usingWorker?` & uploaded to site2/covers/`:``))}catch{this.emitToast(`Failed to optimize cover`)}}handleCreateEvent(){if(!this.evTitle.trim()){this.emitToast(`Event name is required`);return}let e=Date.now(),t={id:A(`ev`),kind:`gallery`,title:this.evTitle.trim(),description:``,mimeType:this.evCoverBlob?.type||`image/jpeg`,blob:this.evCoverBlob,coverKey:this.evCoverKey,coverUrl:this.evCoverUrl,albumId:this.evAlbumId,albumIds:this.evAlbumId?[this.evAlbumId]:[],showOnMainSite:this.evShowOnMain,eventDate:this.evDate.trim(),location:this.evLocation.trim(),tags:[],photos:[],realPhotoCount:0,photosLoaded:!0,favorite:!1,createdAt:e,updatedAt:e};this.dispatchEvent(new CustomEvent(`admin-save-item`,{detail:{item:t},bubbles:!0,composed:!0})),this.evTitle=``,this.evDate=``,this.evLocation=``,this.evCoverBlob=void 0,this.evCoverUrl=``,this.evCoverKey=``}handleCreateAlbum(){if(!this.albName.trim()){this.emitToast(`Album name is required`);return}let e=Date.now(),t=(this.albId.trim()||A(`alb`)).replace(/\s+/g,`-`),n=this.albAliases.split(`,`).map(e=>e.trim()).filter(Boolean),r={id:t,name:this.albName.trim(),description:``,aliasIds:n,posterBlob:this.albCoverBlob,coverKey:this.albCoverKey,coverUrl:this.albCoverUrl,heroKey:this.albHeroKey,heroUrl:this.albHeroUrl,eventDate:this.albDate.trim(),location:this.albLocation.trim(),isDefault:this.albDefault,photos:[],favorite:!1,createdAt:e,updatedAt:e};this.dispatchEvent(new CustomEvent(`admin-save-album`,{detail:{album:r},bubbles:!0,composed:!0})),this.albId=``,this.albName=``,this.albAliases=``,this.albDate=``,this.albLocation=``,this.albDefault=!1,this.albCoverBlob=void 0,this.albCoverUrl=``,this.albCoverKey=``,this.albHeroUrl=``,this.albHeroKey=``}handleCreateLinkGallery(){if(!this.lgName.trim()){this.emitToast(`Link gallery name is required`);return}let e=Date.now(),t=A(`lg`),n={id:t,name:this.lgName.trim(),description:this.lgDesc.trim(),slug:t,eventIds:[...this.lgEventIds],favorite:!1,createdAt:e,updatedAt:e};this.dispatchEvent(new CustomEvent(`admin-save-link-gallery`,{detail:{gallery:n},bubbles:!0,composed:!0})),this.lgName=``,this.lgDesc=``,this.lgEventIds=[]}handleEventPhotosPick(e,t){let n=e.target,r=Array.from(n.files??[]).filter(e=>e.type.startsWith(`image/`)||/\.(jpe?g|png|webp|gif|heic|heif|avif)$/i.test(e.name));if(n.value=``,r.length===0)return;let i=Date.now(),a=r.map((e,t)=>({id:A(`ph_${t}`),blob:e,fileName:e.name,mimeType:e.type||`image/jpeg`,size:e.size,createdAt:i+t}));this.dispatchEvent(new CustomEvent(`admin-upload-event-photos`,{detail:{item:t,photos:a},bubbles:!0,composed:!0}))}render(){let e=this.aboutDraft??this.about,t=this.siteNameDraft||this.settings.libraryName,n=this.publicUrlDraft||this.settings.publicGalleryUrl||sr(),r=this.countsReport?.totalCount??this.items.reduce((e,t)=>e+(t.realPhotoCount??t.photos?.length??0),0);return m`
      <div class="admin-stack">
        <div class="panel-card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <div class="title-large">Admin Studio (site2 Isolated)</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                ${this.usingWorker?`Connected to Cloudflare D1 (site2_*) & R2 (site2/)`:`Local preview mode (site2_zeno_vault_db IndexedDB)`}
              </div>
            </div>
            <span class="badge">Isolation: site2_*</span>
          </div>

          <div class="tab-row">
            <button
              type="button"
              class="tab-pill ${this.tab===`events`?`active`:``}"
              @click=${()=>this.tab=`events`}
            >
              <span class="m3-icon" style="font-size:18px;">event</span>
              Events (${this.items.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab===`albums`?`active`:``}"
              @click=${()=>this.tab=`albums`}
            >
              <span class="m3-icon" style="font-size:18px;">photo_album</span>
              Albums (${this.albums.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab===`links`?`active`:``}"
              @click=${()=>this.tab=`links`}
            >
              <span class="m3-icon" style="font-size:18px;">link</span>
              Link Galleries (${this.linkGalleries.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab===`photos-count`?`active`:``}"
              @click=${()=>void this.openCountsTab()}
            >
              <span class="m3-icon" style="font-size:18px;">analytics</span>
              All Photos (${r})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab===`profile`?`active`:``}"
              @click=${()=>this.tab=`profile`}
            >
              <span class="m3-icon" style="font-size:18px;">person</span>
              Profile & Site
            </button>
          </div>
        </div>

        ${this.tab===`events`?m`
              <div class="panel-card">
                <div class="title-medium">Add Event (site2_events)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Event title *"
                    .value=${this.evTitle}
                    @input=${e=>this.evTitle=e.target.value}
                  />
                  <select
                    class="neu-select"
                    .value=${this.evAlbumId}
                    @change=${e=>this.evAlbumId=e.target.value}
                  >
                    <option value="">No Album (Main site standalone)</option>
                    ${this.albums.map(e=>m`<option value=${e.id}>Album: ${e.name}</option>`)}
                  </select>
                  <input
                    class="neu-input"
                    placeholder="Date (e.g. 14 Feb 2026)"
                    .value=${this.evDate}
                    @input=${e=>this.evDate=e.target.value}
                  />
                  <input
                    class="neu-input"
                    placeholder="Location"
                    .value=${this.evLocation}
                    @input=${e=>this.evLocation=e.target.value}
                  />
                </div>
                <div class="actions-wrap">
                  <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                    <input
                      type="checkbox"
                      .checked=${this.evShowOnMain}
                      @change=${e=>this.evShowOnMain=e.target.checked}
                    />
                    <span class="body-medium">Show on Main Site</span>
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:18px;">image</span>
                    ${this.evCoverUrl?`Cover Ready`:`Optimize & Upload Cover`}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${e=>void this.handleOptimizeCoverPick(e,`event`)}
                    />
                  </label>
                  <md-filled-tonal-button @click=${this.handleCreateEvent}>
                    Save Event
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.items.map(e=>{let t=e.coverUrl||(e.blob?M.getUrl(`ev_${e.id}`,e.blob):void 0),n=e.realPhotoCount??e.photos?.length??0;return m`
                    <div class="row-card">
                      <div class="row-top">
                        <div class="mini-cover">
                          ${t?m`<img src=${t} alt=${e.title} />`:m`<span class="m3-icon">photo_library</span>`}
                        </div>
                        <div style="flex:1;min-width:0;">
                          <div class="title-small">${e.title}</div>
                          <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ${n} photos ·
                            ${e.showOnMainSite===!1?`Album Only`:`Main Site: ON`}
                          </div>
                        </div>
                      </div>
                      <div class="actions-wrap">
                        <label class="tab-pill" style="cursor:pointer;">
                          <span class="m3-icon" style="font-size:16px;">add_a_photo</span>
                          Upload Photos
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            hidden
                            @change=${t=>this.handleEventPhotosPick(t,e)}
                          />
                        </label>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>this.dispatchEvent(new CustomEvent(`admin-save-item`,{detail:{item:{...e,showOnMainSite:e.showOnMainSite===!1,updatedAt:Date.now()}},bubbles:!0,composed:!0}))}
                        >
                          ${e.showOnMainSite===!1?`Show on Main`:`Hide from Main`}
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${()=>this.dispatchEvent(new CustomEvent(`delete-item`,{detail:{item:e},bubbles:!0,composed:!0}))}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `})}
              </div>
            `:g}

        ${this.tab===`albums`?m`
              <div class="panel-card">
                <div class="title-medium">Add Isolated Album (site2_albums)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Album Name *"
                    .value=${this.albName}
                    @input=${e=>this.albName=e.target.value}
                  />
                  <input
                    class="neu-input"
                    placeholder="Canonical ID (optional slug)"
                    .value=${this.albId}
                    @input=${e=>this.albId=e.target.value}
                  />
                  <input
                    class="neu-input"
                    placeholder="Alias IDs (comma separated)"
                    .value=${this.albAliases}
                    @input=${e=>this.albAliases=e.target.value}
                  />
                  <input
                    class="neu-input"
                    placeholder="Location / Date"
                    .value=${this.albLocation}
                    @input=${e=>this.albLocation=e.target.value}
                  />
                </div>
                <div class="actions-wrap">
                  <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                    <input
                      type="checkbox"
                      .checked=${this.albDefault}
                      @change=${e=>this.albDefault=e.target.checked}
                    />
                    <span class="body-medium">Default Album</span>
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">image</span>
                    ${this.albCoverUrl?`Cover Ready`:`Cover (R2)`}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${e=>void this.handleOptimizeCoverPick(e,`album-cover`)}
                    />
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">panorama</span>
                    ${this.albHeroUrl?`Hero Ready`:`Hero Poster (R2)`}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${e=>void this.handleOptimizeCoverPick(e,`album-hero`)}
                    />
                  </label>
                  <md-filled-tonal-button @click=${this.handleCreateAlbum}>
                    Save Album
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.albums.map(e=>{let t=e.coverUrl||e.heroUrl||(e.posterBlob?M.getUrl(`alb_${e.id}`,e.posterBlob):void 0);return m`
                    <div class="row-card">
                      <div class="row-top">
                        <div class="mini-cover">
                          ${t?m`<img src=${t} alt=${e.name} />`:m`<span class="m3-icon">photo_album</span>`}
                        </div>
                        <div style="flex:1;min-width:0;">
                          <div class="title-small">${e.name}</div>
                          <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ID: ${e.id}
                            ${e.aliasIds?.length?` · Aliases: ${e.aliasIds.join(`, `)}`:``}
                          </div>
                        </div>
                      </div>
                      <div class="actions-wrap">
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>{let t=lr(e.id,this.albums,this.settings.publicGalleryUrl);window.open(t,`_blank`,`noopener`)}}
                        >
                          <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                          Open Preview
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${async()=>{let t=lr(e.id,this.albums,this.settings.publicGalleryUrl),n=await Xn(e.name,`Master Album Link`,t);this.emitToast(n===`shared`?`Shared ${e.name}`:`Copied: ${t}`)}}
                        >
                          <span class="m3-icon" style="font-size:16px;">content_copy</span>
                          Copy Share Link
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>this.qrModal={title:e.name,subtitle:`Master Album Share Link`,url:lr(e.id,this.albums,this.settings.publicGalleryUrl)}}
                        >
                          <span class="m3-icon" style="font-size:16px;">qr_code_2</span>
                          QR Code
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>this.emitNavigate({screen:`public-album`,albumId:e.id})}
                        >
                          Local View
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${()=>this.dispatchEvent(new CustomEvent(`delete-album`,{detail:{album:e},bubbles:!0,composed:!0}))}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `})}
              </div>
            `:g}

        ${this.tab===`links`?m`
              <div class="panel-card">
                <div class="title-medium">Add Link Gallery (site2_link_galleries)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Link Gallery Name *"
                    .value=${this.lgName}
                    @input=${e=>this.lgName=e.target.value}
                  />
                  <input
                    class="neu-input"
                    placeholder="Notes"
                    .value=${this.lgDesc}
                    @input=${e=>this.lgDesc=e.target.value}
                  />
                </div>
                <div class="actions-wrap">
                  ${this.items.map(e=>m`
                      <label class="tab-pill" style="cursor:pointer;">
                        <input
                          type="checkbox"
                          .checked=${this.lgEventIds.includes(e.id)}
                          @change=${t=>{let n=t.target.checked;this.lgEventIds=n?[...this.lgEventIds,e.id]:this.lgEventIds.filter(t=>t!==e.id)}}
                        />
                        ${e.title}
                      </label>
                    `)}
                </div>
                <div>
                  <md-filled-tonal-button @click=${this.handleCreateLinkGallery}>
                    Create Link Gallery
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.linkGalleries.map(e=>{let t=ur(e.slug||e.id,this.settings.publicGalleryUrl);return m`
                    <div class="row-card">
                      <div class="title-small">${e.name}</div>
                      <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                        ${e.eventIds.length} linked events
                      </div>
                      <div class="actions-wrap">
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>window.open(t,`_blank`,`noopener`)}
                        >
                          <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                          Open Preview
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${async()=>{let n=await Xn(e.name,`Gallery Share Link`,t);this.emitToast(n===`shared`?`Shared ${e.name}`:`Copied: ${t}`)}}
                        >
                          <span class="m3-icon" style="font-size:16px;">content_copy</span>
                          Copy Share Link
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${()=>this.qrModal={title:e.name,subtitle:`Gallery Share Link`,url:t}}
                        >
                          <span class="m3-icon" style="font-size:16px;">qr_code_2</span>
                          QR Code
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${()=>this.dispatchEvent(new CustomEvent(`admin-delete-link-gallery`,{detail:{id:e.id},bubbles:!0,composed:!0}))}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `})}
              </div>
            `:g}

        ${this.tab===`photos-count`?m`
              <div class="panel-card">
                <div class="title-medium">All Photos — Count Summary Only (Zero Thumbnail Reads)</div>
                <div class="kpi-box">
                  <div>
                    <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                      Total Photos in site2_photos
                    </div>
                    <div class="headline-small" style="color:var(--md-sys-color-primary);">
                      ${this.loadingCounts?`Refreshing…`:r}
                    </div>
                  </div>
                  <button type="button" class="tab-pill" @click=${()=>void this.openCountsTab()}>
                    <span class="m3-icon" style="font-size:18px;">refresh</span>
                    Refresh Count
                  </button>
                </div>

                ${(this.countsReport?.events??this.items).map(e=>m`
                    <div class="count-row">
                      <div>
                        <div class="title-small">${e.title}</div>
                        <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                          ${e.showOnMainSite===!1?`Isolated Album Only`:`Main Site`}
                        </div>
                      </div>
                      <span class="badge">${e.realPhotoCount??0} photos</span>
                    </div>
                  `)}
              </div>
            `:g}

        ${this.tab===`profile`?m`
              <div class="panel-card">
                <div class="title-medium">Live About Us Preview (Public Album &amp; Gallery Page)</div>
                <vault-about-showcase .about=${e}></vault-about-showcase>
              </div>

              <div class="panel-card">
                <div class="title-medium">Edit About Us Page &amp; Studio Settings (site2_site_content)</div>
                <div class="form-grid">
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Top Category Pill (e.g. Event &amp; Fine Art Photography)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Event & Fine Art Photography"
                      .value=${e.tagline??``}
                      @input=${t=>this.aboutDraft={...e,tagline:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Display Heading Name (e.g. Inderjeet Rao)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Photographer / Display Name"
                      .value=${e.name}
                      @input=${t=>this.aboutDraft={...e,name:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Portrait Corner Badge Text (optional, defaults to Name)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Portrait pill badge text"
                      .value=${e.badgeLabel??``}
                      @input=${t=>this.aboutDraft={...e,badgeLabel:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Studio Name
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Studio Name"
                      .value=${e.studio}
                      @input=${t=>this.aboutDraft={...e,studio:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      City / Location Pill (e.g. Gurugram)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="City"
                      .value=${e.city}
                      @input=${t=>this.aboutDraft={...e,city:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Email Pill
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Email"
                      .value=${e.email}
                      @input=${t=>this.aboutDraft={...e,email:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Instagram Handle / Pill Label (e.g. zenogallery.in)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Instagram handle or domain label"
                      .value=${e.instagram??``}
                      @input=${t=>this.aboutDraft={...e,instagram:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      External Website / Instagram URL (optional)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="https://zenogallery.in"
                      .value=${e.website??``}
                      @input=${t=>this.aboutDraft={...e,website:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Phone Number
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Phone"
                      .value=${e.phone}
                      @input=${t=>this.aboutDraft={...e,phone:t.target.value}}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Site Brand Title
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Site Brand Title"
                      .value=${t}
                      @input=${e=>this.siteNameDraft=e.target.value}
                    />
                  </div>
                </div>

                <div>
                  <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                    Public Share Base URL
                  </div>
                  <input
                    class="neu-input"
                    placeholder="Public Share Base URL (https://sync.zenogallery.in)"
                    .value=${n}
                    @input=${e=>this.publicUrlDraft=e.target.value}
                  />
                </div>

                <div>
                  <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                    About Us Tagline / Bio Paragraph
                  </div>
                  <textarea
                    class="neu-textarea"
                    rows="3"
                    placeholder="Capturing unforgettable events and timeless memories."
                    .value=${e.bio}
                    @input=${t=>this.aboutDraft={...e,bio:t.target.value}}
                  ></textarea>
                </div>

                <div class="actions-wrap">
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">face</span>
                    ${e.avatarUrl?`Change Portrait Photo (R2)`:`Upload Portrait Photo (R2)`}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${e=>void this.handleOptimizeCoverPick(e,`avatar`)}
                    />
                  </label>
                  ${e.avatarUrl?m`
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${()=>this.aboutDraft={...e,avatarKey:``,avatarUrl:``}}
                        >
                          <span class="m3-icon" style="font-size:16px;">delete</span>
                          Remove Photo
                        </button>
                      `:g}
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">branding_watermark</span>
                    Logo (R2)
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${e=>void this.handleOptimizeCoverPick(e,`logo`)}
                    />
                  </label>
                  <md-filled-tonal-button
                    @click=${()=>{let r={...e,tagline:e.tagline?.trim()??``,badgeLabel:e.badgeLabel?.trim()??``,instagram:e.instagram?.trim()??``,website:e.website?.trim()??``};this.aboutDraft=void 0,this.dispatchEvent(new CustomEvent(`admin-save-about`,{detail:{about:r},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`update-settings`,{detail:{settings:{...this.settings,libraryName:t,publicGalleryUrl:n.trim()?sr(n):``,logoKey:this.logoKeyDraft||this.settings.logoKey,logoUrl:this.logoUrlDraft||this.settings.logoUrl}},bubbles:!0,composed:!0}))}}
                  >
                    Save Profile &amp; Site
                  </md-filled-tonal-button>
                </div>
              </div>
            `:g}
      </div>

      ${this.qrModal?m`
            <div
              class="qr-backdrop"
              role="dialog"
              aria-label="QR Code Share"
              @click=${e=>{e.target===e.currentTarget&&(this.qrModal=void 0)}}
            >
              <div class="qr-modal">
                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;">
                  <div style="text-align:left;">
                    <div class="title-medium">${this.qrModal.title}</div>
                    <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                      ${this.qrModal.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="tab-pill"
                    style="padding:7px;"
                    @click=${()=>this.qrModal=void 0}
                  >
                    <span class="m3-icon" style="font-size:18px;">close</span>
                  </button>
                </div>

                <div class="qr-box">
                  <img src=${ho(this.qrModal.url)} alt="Share QR Code" />
                </div>

                <div class="qr-url">${this.qrModal.url}</div>

                <div class="actions-wrap" style="justify-content:center;">
                  <button
                    type="button"
                    class="tab-pill"
                    @click=${async()=>{this.qrModal&&(await Xn(this.qrModal.title,this.qrModal.subtitle,this.qrModal.url),this.emitToast(`Copied: ${this.qrModal.url}`))}}
                  >
                    <span class="m3-icon" style="font-size:16px;">content_copy</span>
                    Copy Link
                  </button>
                  <button
                    type="button"
                    class="tab-pill"
                    @click=${()=>{this.qrModal&&window.open(this.qrModal.url,`_blank`,`noopener`)}}
                  >
                    <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                    Open Preview
                  </button>
                </div>
              </div>
            </div>
          `:g}
    `}};V([y({type:Array})],Z.prototype,`items`,void 0),V([y({type:Array})],Z.prototype,`albums`,void 0),V([y({type:Array})],Z.prototype,`linkGalleries`,void 0),V([y({type:Object})],Z.prototype,`about`,void 0),V([y({type:Object})],Z.prototype,`settings`,void 0),V([y({type:Boolean})],Z.prototype,`usingWorker`,void 0),V([y({type:Boolean,reflect:!0})],Z.prototype,`desktop`,void 0),V([b()],Z.prototype,`tab`,void 0),V([b()],Z.prototype,`countsReport`,void 0),V([b()],Z.prototype,`loadingCounts`,void 0),V([b()],Z.prototype,`evTitle`,void 0),V([b()],Z.prototype,`evAlbumId`,void 0),V([b()],Z.prototype,`evShowOnMain`,void 0),V([b()],Z.prototype,`evDate`,void 0),V([b()],Z.prototype,`evLocation`,void 0),V([b()],Z.prototype,`evCoverBlob`,void 0),V([b()],Z.prototype,`evCoverUrl`,void 0),V([b()],Z.prototype,`evCoverKey`,void 0),V([b()],Z.prototype,`albId`,void 0),V([b()],Z.prototype,`albName`,void 0),V([b()],Z.prototype,`albAliases`,void 0),V([b()],Z.prototype,`albDate`,void 0),V([b()],Z.prototype,`albLocation`,void 0),V([b()],Z.prototype,`albDefault`,void 0),V([b()],Z.prototype,`albCoverUrl`,void 0),V([b()],Z.prototype,`albCoverKey`,void 0),V([b()],Z.prototype,`albCoverBlob`,void 0),V([b()],Z.prototype,`albHeroUrl`,void 0),V([b()],Z.prototype,`albHeroKey`,void 0),V([b()],Z.prototype,`lgName`,void 0),V([b()],Z.prototype,`lgDesc`,void 0),V([b()],Z.prototype,`lgEventIds`,void 0),V([b()],Z.prototype,`aboutDraft`,void 0),V([b()],Z.prototype,`siteNameDraft`,void 0),V([b()],Z.prototype,`publicUrlDraft`,void 0),V([b()],Z.prototype,`logoUrlDraft`,void 0),V([b()],Z.prototype,`logoKeyDraft`,void 0),V([b()],Z.prototype,`qrModal`,void 0),Z=V([v(`vault-admin-view`)],Z);var go=[{key:`all`,label:`All`},{key:`gallery`,label:`Gallery`},{key:`photo`,label:`Photos`}],Q=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.multiAlbums=[],this.initialQuery=``,this.voiceListening=!1,this.desktop=!P(),this.query=``,this.kindFilter=`all`}updated(e){e.has(`initialQuery`)&&this.initialQuery&&(this.query=this.initialQuery)}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .group-label {
        color: var(--md-sys-color-on-surface-variant);
        padding: 2px 4px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }
    `]}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}triggerVoiceSearch(){this.dispatchEvent(new CustomEvent(`voice-search`,{detail:{onResult:e=>{this.query=e}},bubbles:!0,composed:!0}))}render(){let e=this.query.trim(),t=this.items.filter(t=>(this.kindFilter===`all`||t.kind===this.kindFilter)&&Wn(t,e,this.albums)),n=this.kindFilter===`all`?this.albums.filter(t=>Gn(t,e)):[],r=this.kindFilter===`all`?this.multiAlbums.filter(t=>Kn(t,e,this.albums)):[],i=t.length+n.length+r.length,a=go.filter(e=>e.key===`all`||e.key===`gallery`||this.items.some(t=>t.kind===e.key));return m`
      <div class="stack">
        <div class="m3-search-bar" role="search">
          <span class="m3-icon search-leading">search</span>
          <input
            type="search"
            aria-label="Search everything"
            placeholder="Search events, albums, locations…"
            .value=${this.query}
            @input=${e=>this.query=e.target.value}
          />
          ${this.query?m`
                <md-icon-button aria-label="Clear search" @click=${()=>this.query=``}>
                  <span class="m3-icon">close</span>
                </md-icon-button>
              `:g}
          <md-icon-button
            class=${this.voiceListening?`listening`:``}
            aria-label="Voice search"
            @click=${this.triggerVoiceSearch}
          >
            <span class="m3-icon ${this.voiceListening?`filled`:``}">mic</span>
          </md-icon-button>
        </div>

        <div class="chip-row">
          ${a.map(e=>m`
              <md-filter-chip
                label=${e.label}
                ?selected=${this.kindFilter===e.key}
                @click=${()=>this.kindFilter=e.key}
              ></md-filter-chip>
            `)}
        </div>

        ${i===0?m`
              <div class="empty-state">
                <div class="empty-icon"><span class="m3-icon">search</span></div>
                <div class="title-medium">
                  ${e?`No matches for "${e}"`:`Nothing to search yet`}
                </div>
                <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                  ${e?`Try different names, dates, or locations.`:`Create gallery items, albums, or events and search them here.`}
                </div>
              </div>
            `:m`
              ${t.length>0?m`
                    <div class="title-small group-label">Gallery (${t.length})</div>
                    <md-list class="expressive-list">
                      ${t.map(e=>{let t=e.blob&&(e.mimeType.startsWith(`image/`)||e.kind===`photo`||e.kind===`gallery`),n=e.coverUrl||(t?M.getUrl(e.id,e.blob):e.photos?.[0]?R(e.photos[0]):void 0),r=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${()=>this.navigate({screen:`item-detail`,itemId:e.id})}
                            >
                              <div slot="start" class="leading-circle" style="border-radius:14px;">
                                ${n?m`<img src=${n} alt=${e.title} />`:m`<span class="m3-icon">${j[e.kind].icon}</span>`}
                              </div>
                              <div slot="headline">${e.title}</div>
                              ${r?m`<div slot="supporting-text">${r}</div>`:g}
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `})}
                    </md-list>
                  `:g}

              ${n.length>0?m`
                    <div class="title-small group-label">Albums (${n.length})</div>
                    <md-list class="expressive-list">
                      ${n.map(e=>{let t=e.coverUrl||e.heroUrl||(e.posterBlob?M.getUrl(`alb_poster_${e.id}`,e.posterBlob):e.photos?.[0]?R(e.photos[0]):void 0),n=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${()=>this.navigate({screen:`album-detail`,albumId:e.id})}
                            >
                              <div
                                slot="start"
                                class="leading-circle secondary"
                                style="border-radius:14px;"
                              >
                                ${t?m`<img src=${t} alt=${e.name} />`:m`<span class="m3-icon filled">photo_album</span>`}
                              </div>
                              <div slot="headline">${e.name}</div>
                              ${n?m`<div slot="supporting-text">${n}</div>`:g}
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `})}
                    </md-list>
                  `:g}

              ${r.length>0?m`
                    <div class="title-small group-label">
                      Multiple albums (${r.length})
                    </div>
                    <md-list class="expressive-list">
                      ${r.map(e=>{let t=e.coverUrl||(e.posterBlob?M.getUrl(`multi_poster_${e.id}`,e.posterBlob):void 0),n=[`${(e.events??[]).length} events`,e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${()=>this.navigate({screen:`multi-album-detail`,multiAlbumId:e.id})}
                            >
                              <div
                                slot="start"
                                class="leading-circle tertiary"
                                style="border-radius:14px;"
                              >
                                ${t?m`<img src=${t} alt=${e.name} />`:m`<span class="m3-icon filled">layers</span>`}
                              </div>
                              <div slot="headline">${e.name}</div>
                              <div slot="supporting-text">${n}</div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `})}
                    </md-list>
                  `:g}
            `}
      </div>
    `}};V([y({type:Array})],Q.prototype,`items`,void 0),V([y({type:Array})],Q.prototype,`albums`,void 0),V([y({type:Array})],Q.prototype,`multiAlbums`,void 0),V([y({type:String})],Q.prototype,`initialQuery`,void 0),V([y({type:Boolean})],Q.prototype,`voiceListening`,void 0),V([y({type:Boolean,reflect:!0})],Q.prototype,`desktop`,void 0),V([b()],Q.prototype,`query`,void 0),V([b()],Q.prototype,`kindFilter`,void 0),Q=V([v(`vault-search-view`)],Q);var _o=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.multiAlbums=[],this.desktop=!P()}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .saved-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .saved-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 7px 7px 0;
        overflow: hidden;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .saved-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .saved-thumb {
        position: relative;
        width: 100%;
        height: 134px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .saved-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .unfav-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 32px;
        height: 32px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 2;
      }

      .saved-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .saved-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .saved-thumb {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `]}navigate(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:e},bubbles:!0,composed:!0}))}render(){let e=this.items.filter(e=>e.favorite),t=this.albums.filter(e=>e.favorite),n=this.multiAlbums.filter(e=>e.favorite),r=[];for(let e of this.multiAlbums)for(let t of e.events??[])t.favorite&&r.push({multiAlbumId:e.id,multiName:e.name,event:t});return e.length+t.length+n.length+r.length===0?m`
        <div class="empty-state" style="margin-top: 8px;">
          <div class="empty-icon"><span class="m3-icon">favorite</span></div>
          <div class="title-medium">Nothing saved yet</div>
          <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
            Tap the heart icon on any gallery entry, album, collection, or event to keep it here.
          </div>
          <md-filled-tonal-button @click=${()=>this.navigate({screen:`gallery`,filterKind:`all`})}>
            <span slot="icon" class="m3-icon">photo_library</span>
            Browse gallery
          </md-filled-tonal-button>
        </div>
      `:m`
      <div class="stack">
        ${e.length>0?m`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Gallery (${e.length})
              </div>
              <div class="saved-grid">
                ${e.map(e=>{let t=e.blob&&(e.mimeType.startsWith(`image/`)||e.kind===`photo`||e.kind===`gallery`),n=e.coverUrl||(t?M.getUrl(e.id,e.blob):e.photos?.[0]?R(e.photos[0]):void 0),r=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                    <div
                      class="saved-card"
                      @click=${()=>this.navigate({screen:`item-detail`,itemId:e.id})}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${n?m`<img src=${n} alt=${e.title} />`:m`<span class="m3-icon" style="font-size:34px;"
                              >${j[e.kind].icon}</span
                            >`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove from saved"
                          @click=${t=>{t.stopPropagation(),this.dispatchEvent(new CustomEvent(`toggle-item-favorite`,{detail:{item:e},bubbles:!0,composed:!0}))}}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${e.title}</span>
                        ${r?m`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${r}
                              </span>
                            `:g}
                      </div>
                    </div>
                  `})}
              </div>
            `:g}

        ${t.length>0?m`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Albums (${t.length})
              </div>
              <div class="saved-grid">
                ${t.map(e=>{let t=e.coverUrl||e.heroUrl||(e.posterBlob?M.getUrl(`alb_poster_${e.id}`,e.posterBlob):e.photos?.[0]?R(e.photos[0]):void 0),n=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                    <div
                      class="saved-card"
                      @click=${()=>this.navigate({screen:`album-detail`,albumId:e.id})}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${t?m`<img src=${t} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:36px;">photo_album</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove album from saved"
                          @click=${t=>{t.stopPropagation(),this.dispatchEvent(new CustomEvent(`toggle-album-favorite`,{detail:{album:e},bubbles:!0,composed:!0}))}}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${e.name}</span>
                        ${n?m`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${n}
                              </span>
                            `:g}
                      </div>
                    </div>
                  `})}
              </div>
            `:g}

        ${n.length>0||r.length>0?m`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Multiple albums & events (${n.length+r.length})
              </div>
              <div class="saved-grid">
                ${n.map(e=>{let t=e.coverUrl||(e.posterBlob?M.getUrl(`multi_poster_${e.id}`,e.posterBlob):void 0),n=[e.eventDate,e.location].filter(Boolean).join(` · `);return m`
                    <div
                      class="saved-card"
                      @click=${()=>this.navigate({screen:`multi-album-detail`,multiAlbumId:e.id})}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${t?m`<img src=${t} alt=${e.name} />`:m`<span class="m3-icon filled" style="font-size:36px;">layers</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove collection from saved"
                          @click=${t=>{t.stopPropagation(),this.dispatchEvent(new CustomEvent(`toggle-multi-album-favorite`,{detail:{multiAlbum:e},bubbles:!0,composed:!0}))}}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${e.name}</span>
                        ${n?m`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${n}
                              </span>
                            `:g}
                      </div>
                    </div>
                  `})}
                ${r.map(({multiAlbumId:e,event:t})=>{let n=t.coverUrl||(t.posterBlob?M.getUrl(`mev_poster_${t.id}`,t.posterBlob):t.photos?.[0]?R(t.photos[0]):void 0),r=[t.eventDate,t.location].filter(Boolean).join(` · `);return m`
                    <div
                      class="saved-card"
                      @click=${()=>this.navigate({screen:`multi-event-detail`,multiAlbumId:e,eventId:t.id})}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${n?m`<img src=${n} alt=${t.name} />`:m`<span class="m3-icon filled" style="font-size:36px;">calendar_month</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove event from saved"
                          @click=${n=>{n.stopPropagation(),this.dispatchEvent(new CustomEvent(`toggle-multi-event-favorite`,{detail:{multiAlbumId:e,event:t},bubbles:!0,composed:!0}))}}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${t.name}</span>
                        ${r?m`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${r}
                              </span>
                            `:g}
                      </div>
                    </div>
                  `})}
              </div>
            `:g}
      </div>
    `}};V([y({type:Array})],_o.prototype,`items`,void 0),V([y({type:Array})],_o.prototype,`albums`,void 0),V([y({type:Array})],_o.prototype,`multiAlbums`,void 0),V([y({type:Boolean,reflect:!0})],_o.prototype,`desktop`,void 0),_o=V([v(`vault-saved-view`)],_o);var vo=class extends _{constructor(...e){super(...e),this.isStandalone=!1,this.canPromptInstall=!1,this.desktop=!P()}static{this.styles=[B,o`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .brand-card {
        border-radius: var(--md-sys-shape-corner-extra-large);
        padding: 20px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }

      .row-head {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .icon-pill {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-medium);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .icon-pill.danger {
        color: var(--md-sys-color-error);
      }

      .installed-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
      }

      .danger-outlined {
        --md-outlined-button-label-text-color: var(--md-sys-color-error);
        --md-outlined-button-outline-color: var(--md-sys-color-error);
        --md-outlined-button-icon-color: var(--md-sys-color-error);
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .stack {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
        align-items: start;
      }

      :host([desktop]) .brand-card {
        grid-column: 1 / -1;
      }
    `]}render(){let e=this.stats.itemCount+this.stats.albumCount+this.stats.multiAlbumCount>0;return m`
      <div class="stack">
        <div class="brand-card">
          <zeno-logo variant="banner"></zeno-logo>
          <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
            Organize your gallery, albums, and multi-album events with posters, dates, locations,
            and uploaded photos.
          </div>
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill">
              <span class="m3-icon">install_mobile</span>
            </div>
            <div>
              <div class="title-medium">Install as app</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Launch Zeno Gallery full-screen from your home screen
              </div>
            </div>
          </div>

          ${this.isStandalone?m`
                <div class="installed-pill label-large">
                  <span class="m3-icon filled" style="font-size:18px;">check_circle</span>
                  Installed as app
                </div>
              `:m`
                <div>
                  <md-filled-tonal-button
                    @click=${()=>this.dispatchEvent(new CustomEvent(`install-app`,{bubbles:!0,composed:!0}))}
                  >
                    <span slot="icon" class="m3-icon">download</span>
                    Install Zeno Gallery
                  </md-filled-tonal-button>
                </div>
              `}
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill">
              <span class="m3-icon">admin_panel_settings</span>
            </div>
            <div>
              <div class="title-medium">Admin Studio</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Manage isolated events, albums, covers, counts, and profile
              </div>
            </div>
          </div>
          <div>
            <md-filled-tonal-button
              @click=${()=>this.dispatchEvent(new CustomEvent(`navigate`,{detail:{route:{screen:`admin`}},bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">tune</span>
              Open Admin Studio
            </md-filled-tonal-button>
          </div>
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill danger">
              <span class="m3-icon">delete_sweep</span>
            </div>
            <div>
              <div class="title-medium">Data</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Reset everything saved on this device
              </div>
            </div>
          </div>
          <div>
            <md-outlined-button
              class="danger-outlined"
              ?disabled=${!e}
              @click=${()=>this.dispatchEvent(new CustomEvent(`clear-all-data`,{bubbles:!0,composed:!0}))}
            >
              <span slot="icon" class="m3-icon">delete_forever</span>
              Clear all data
            </md-outlined-button>
          </div>
        </div>
      </div>
    `}};V([y({type:Object})],vo.prototype,`settings`,void 0),V([y({type:Object})],vo.prototype,`stats`,void 0),V([y({type:Boolean})],vo.prototype,`isStandalone`,void 0),V([y({type:Boolean})],vo.prototype,`canPromptInstall`,void 0),V([y({type:Boolean,reflect:!0})],vo.prototype,`desktop`,void 0),vo=V([v(`vault-settings-view`)],vo);var yo=[`home`,`search`,`saved`,`settings`],$=class extends _{constructor(...e){super(...e),this.items=[],this.albums=[],this.multiAlbums=[],this.linkGalleries=[],this.about={...D},this.settings={...en},this.usingWorker=!1,this.loadingEventId=``,this.loaded=!1,this.route={screen:`home`},this.navDirection=`none`,this.navAnimKey=0,this.navStack=[{screen:`home`}],this.scrolled=!1,this.drawerOpen=!1,this.fabMenuOpen=!1,this.favoritesOnlyOnHome=!1,this.voiceListening=!1,this.dialogMode={type:`closed`},this.toastMessage=``,this.isStandalone=!1,this.desktopMode=!P(),this.pendingPublicEventId=``,this.activeUploadJobs=0,this.syncInFlight=!1,this.lastRemoteVersion=0,this.syncLayoutMode=()=>{let e=!P();this.desktopMode=e,document.documentElement.dataset.layout=e?`desktop`:`mobile`,this.toggleAttribute(`desktop`,e)},this.handleVisibilityResume=()=>{document.visibilityState===`visible`&&this.syncIfRemoteChanged()},this.handlePageShow=e=>{e.persisted&&this.syncIfRemoteChanged()},this.handleWindowFocusOrOnline=()=>{this.syncIfRemoteChanged()},this.handleHashChange=()=>{let e=this.resolveRouteFromUrl();JSON.stringify(e)!==JSON.stringify(this.route)&&this.applyRoute(e,`forward`,!1)},this.handleBeforeUnload=e=>{this.activeUploadJobs>0&&(e.preventDefault(),e.returnValue=``)},this.handleBeforeInstallPrompt=e=>{e.preventDefault(),this.deferredInstallPrompt=e},this.handleAppInstalled=()=>{this.deferredInstallPrompt=void 0,this.isStandalone=!0,this.showToast(`Zeno Gallery installed`)},this.handleKeydown=e=>{e.key===`Escape`&&(this.fabMenuOpen&&=!1,this.drawerOpen&&=!1)},this.handlePopState=e=>{let t=e.state;if(t?.route)this.applyRoute(t.route,`backward`,!1),this.navStack.length>1&&(this.navStack=this.navStack.slice(0,-1));else if(this.navStack.length>1){this.navStack=this.navStack.slice(0,-1);let e=this.navStack[this.navStack.length-1];this.applyRoute(e,`backward`,!1)}}}static{this.styles=[B,o`
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      /* 412x892dp Portrait Phone Frame (edge-to-edge on mobile devices) */
      .phone-shell {
        position: relative;
        width: 100%;
        height: 100dvh;
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Desktop / Tablet Side Rail (hidden on phone) */
      .desktop-sidebar {
        display: none;
      }

      .desktop-header-logo {
        cursor: pointer;
      }

      :host([desktop]) {
        justify-content: flex-start;
        align-items: stretch;
        overflow-x: auto;
        overflow-y: hidden;
      }

      :host([desktop]) .phone-shell {
        max-width: none;
        width: 100%;
        min-width: 820px;
        height: 100dvh;
        border-radius: 0;
        border: none;
        box-shadow: none;
        display: grid;
        grid-template-columns: clamp(200px, 18vw, 256px) minmax(0, 1fr);
        grid-template-rows: auto minmax(0, 1fr);
      }

      :host([desktop]) .phone-shell.public-isolated {
        min-width: 0;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
      }

      :host([desktop]) .phone-shell.public-isolated .stage-wrapper {
        grid-column: 1 / -1;
        grid-row: 1 / -1;
      }

      :host([desktop]) .desktop-sidebar {
        grid-column: 1;
        grid-row: 1 / -1;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 18px 14px 20px;
        background: var(--neu-bg);
        border-right: var(--neu-border);
        box-shadow: 6px 0 18px rgba(164, 156, 196, 0.24);
        overflow-y: auto;
        z-index: 15;
      }

      :host([desktop]) .sidebar-group-label {
        padding: 10px 12px 4px;
        color: var(--md-sys-color-on-surface-variant);
      }

      :host([desktop]) .side-nav-btn {
        position: relative;
        width: 100%;
        height: 48px;
        border: 1px solid transparent;
        border-radius: var(--md-sys-shape-corner-large);
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 14px;
        cursor: pointer;
        text-align: left;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      :host([desktop]) .side-nav-btn:hover:not(.active) {
        color: var(--md-sys-color-primary);
      }

      :host([desktop]) .side-nav-btn:active {
        transform: scale(0.98);
      }

      :host([desktop]) .side-nav-btn.active {
        background: var(--neu-bg-flat);
        border-color: rgba(255, 255, 255, 0.55);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      :host([desktop]) .side-nav-btn .label {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) .side-nav-btn .count-pill {
        padding: 2px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-on-surface-variant);
        flex-shrink: 0;
      }

      :host([desktop]) .header-wrap {
        grid-column: 2;
        grid-row: 1;
        padding: 16px 24px 6px;
      }

      :host([desktop]) header.top-app-bar {
        grid-template-columns: auto 1fr;
        padding: 6px 18px;
      }

      :host([desktop]) header.top-app-bar.root-tab {
        grid-template-columns: 1fr;
      }

      :host([desktop]) .top-title {
        justify-content: flex-start;
        text-align: left;
        padding-left: 4px;
      }

      :host([desktop]) .mobile-only-menu,
      :host([desktop]) .header-spacer,
      :host([desktop]) .nav-bar-wrap {
        display: none !important;
      }

      :host([desktop]) .stage-wrapper {
        grid-column: 2;
        grid-row: 2;
      }

      :host([desktop]) .screen-view {
        width: 100%;
        max-width: none;
      }

      /* Floating Neumorphic Capsule Header */
      .header-wrap {
        position: relative;
        z-index: 10;
        padding: 12px 14px 4px;
        background-color: var(--md-sys-color-surface);
      }

      header.top-app-bar {
        height: 62px;
        padding: 6px 10px;
        border-radius: 24px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        color: var(--md-sys-color-on-surface);
        display: grid;
        grid-template-columns: 44px 1fr 44px;
        align-items: center;
        gap: 8px;
        transition: box-shadow var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard);
      }

      header.top-app-bar.scrolled {
        box-shadow: var(--md-sys-elevation-level3);
      }

      header.top-app-bar md-icon-button {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        --md-icon-button-icon-color: var(--md-sys-color-on-surface);
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      header.top-app-bar md-icon-button:active {
        transform: scale(0.94);
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .top-title {
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .top-title-text {
        display: block;
        width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-spacer {
        width: 44px;
        height: 44px;
      }

      /* Main scrollable stage */
      main.scroll-stage {
        position: relative;
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        scrollbar-width: thin;
      }

      .screen-view {
        min-height: 100%;
      }

      .screen-view.anim-forward {
        animation: enterForward var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard) both;
      }

      .screen-view.anim-backward {
        animation: enterBackward var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes enterForward {
        from {
          opacity: 0;
          transform: translateX(24px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes enterBackward {
        from {
          opacity: 0;
          transform: translateX(-24px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      .stage-wrapper {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Floating Neumorphic Capsule Navigation Dock */
      .nav-bar-wrap {
        position: relative;
        z-index: 20;
        padding: 4px 14px 14px;
        background-color: var(--md-sys-color-surface);
      }

      .nav-dock {
        height: 66px;
        padding: 6px;
        border-radius: 26px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      .nav-tab-btn {
        position: relative;
        border: 1px solid transparent;
        border-radius: 20px;
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 0;
        cursor: pointer;
        outline: none;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          background-color var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard);
      }

      .nav-tab-btn:hover:not(.active) {
        color: var(--md-sys-color-primary);
      }

      .nav-tab-btn:active {
        transform: scale(0.95);
      }

      .nav-tab-btn.active {
        background: var(--neu-bg-flat);
        border-color: rgba(255, 255, 255, 0.55);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .nav-tab-label {
        font-family: var(--md-sys-typescale-label-medium-font);
        font-size: 11px;
        line-height: 14px;
        font-weight: 500;
        letter-spacing: 0.02em;
      }

      .nav-tab-btn.active .nav-tab-label {
        font-weight: 600;
      }

      .snackbar {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 96px;
        padding: 12px 16px;
        border-radius: var(--md-sys-shape-corner-extra-small);
        background-color: var(--md-sys-color-inverse-surface);
        color: var(--md-sys-color-inverse-on-surface);
        box-shadow: var(--md-sys-elevation-level2);
        z-index: 60;
        pointer-events: none;
        animation: toastIn var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes toastIn {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `]}async syncIfRemoteChanged(){if(!(this.syncInFlight||this.activeUploadJobs>0)){this.syncInFlight=!0;try{if(!this.usingWorker){await this.loadAll();return}let e=await vr();(e===0||e!==this.lastRemoteVersion)&&(await this.loadAll(),this.lastRemoteVersion=e,this.route.screen===`item-detail`?this.loadEventPhotosLazy(this.route.itemId):this.route.screen===`album-detail`?this.loadAlbumPhotosLazy(this.route.albumId):this.route.screen===`multi-event-detail`&&this.loadMultiEventPhotosLazy(this.route.multiAlbumId,this.route.eventId))}finally{this.syncInFlight=!1}}}async connectedCallback(){super.connectedCallback(),this.syncLayoutMode(),this.pointerQuery=window.matchMedia(`(pointer: coarse)`),this.pointerQuery.addEventListener(`change`,this.syncLayoutMode),window.addEventListener(`popstate`,this.handlePopState),window.addEventListener(`hashchange`,this.handleHashChange),window.addEventListener(`keydown`,this.handleKeydown),window.addEventListener(`beforeinstallprompt`,this.handleBeforeInstallPrompt),window.addEventListener(`appinstalled`,this.handleAppInstalled),window.addEventListener(`beforeunload`,this.handleBeforeUnload),document.addEventListener(`visibilitychange`,this.handleVisibilityResume),window.addEventListener(`pageshow`,this.handlePageShow),window.addEventListener(`focus`,this.handleWindowFocusOrOnline),window.addEventListener(`online`,this.handleWindowFocusOrOnline),this.unsubscribeSync=hr(()=>void this.loadAll()),this.isStandalone=window.matchMedia(`(display-mode: standalone)`).matches||!!navigator.standalone,await this.loadAll(),this.usingWorker&&(this.lastRemoteVersion=await vr()),this.syncTimer=window.setInterval(()=>{document.visibilityState===`visible`&&this.usingWorker&&this.syncIfRemoteChanged()},12e3);let e=this.resolveRouteFromUrl();e.screen===`public-album`||e.screen===`link-gallery`?(this.navStack=[e],this.route=e,history.replaceState({route:e,depth:0},``,window.location.href)):e.screen===`home`?history.replaceState({route:{screen:`home`},depth:0},``,N()):(this.navStack=[{screen:`home`},e],this.route=e,history.replaceState({route:{screen:`home`},depth:0},``,N()),history.pushState({route:e,depth:1},``,this.getRouteUrl(e)))}resolveRouteFromUrl(){let e=(window.location.hash||``).replace(/^#/,``).trim(),t=new URLSearchParams(window.location.search);if(this.pendingPublicEventId=t.get(`event`)||``,e===`admin`||t.get(`admin`)===`1`)return{screen:`admin`};if(e.startsWith(`album-`)){let t=e.slice(6).split(/[?&#]|\/event\/|__event__|-event-/)[0],n=decodeURIComponent(t),r=gr(this.albums,n);if(r)return{screen:`public-album`,albumId:r.id};if(n)return{screen:`public-album`,albumId:n}}if(e.startsWith(`share-`)){let t=e.slice(6),n=decodeURIComponent(t.split(/[?&#]/)[0]);if(n)return{screen:`link-gallery`,slug:n}}let n=t.get(`gallery`);if(n)return{screen:`link-gallery`,slug:n};let r=t.get(`album`);if(r){let e=gr(this.albums,r);return e?{screen:`public-album`,albumId:e.id}:{screen:`public-album`,albumId:r}}let i=t.get(`multi`);if(i)return{screen:`link-gallery`,slug:`multi:${i}`};let a=t.get(`section`);return a===`gallery`?{screen:`gallery`,filterKind:`all`}:a===`albums`?{screen:`albums`}:a===`multi`?{screen:`multi-albums`}:{screen:`home`}}disconnectedCallback(){super.disconnectedCallback(),this.pointerQuery?.removeEventListener(`change`,this.syncLayoutMode),window.removeEventListener(`popstate`,this.handlePopState),window.removeEventListener(`hashchange`,this.handleHashChange),window.removeEventListener(`keydown`,this.handleKeydown),window.removeEventListener(`beforeinstallprompt`,this.handleBeforeInstallPrompt),window.removeEventListener(`appinstalled`,this.handleAppInstalled),window.removeEventListener(`beforeunload`,this.handleBeforeUnload),document.removeEventListener(`visibilitychange`,this.handleVisibilityResume),window.removeEventListener(`pageshow`,this.handlePageShow),window.removeEventListener(`focus`,this.handleWindowFocusOrOnline),window.removeEventListener(`online`,this.handleWindowFocusOrOnline),this.syncTimer&&clearInterval(this.syncTimer),this.unsubscribeSync?.(),M.revokeAll()}async triggerInstallApp(){this.deferredInstallPrompt?(await this.deferredInstallPrompt.prompt(),(await this.deferredInstallPrompt.userChoice).outcome===`accepted`&&(this.deferredInstallPrompt=void 0)):this.dialogMode={type:`install-guide`}}async loadAll(){let e=new Map(this.items.map(e=>[e.id,e])),t=new Map(this.albums.map(e=>[e.id,e])),n=new Map(this.multiAlbums.map(e=>[e.id,e])),r=await _r();this.usingWorker=r.usingWorker,this.items=r.items.map(t=>{let n=e.get(t.id);return r.usingWorker&&n?.photosLoaded&&n.updatedAt===t.updatedAt&&(n.realPhotoCount??n.photos?.length??0)===(t.realPhotoCount??0)?{...t,photos:n.photos,photosLoaded:!0}:t}),this.albums=r.albums.map(e=>{let n=t.get(e.id);return r.usingWorker&&n?.photosLoaded&&n.updatedAt===e.updatedAt&&(n.realPhotoCount??n.photos?.length??0)===(e.realPhotoCount??0)?{...e,photos:n.photos,photosLoaded:!0}:e}),this.multiAlbums=r.multiAlbums.map(e=>{let t=n.get(e.id);if(!r.usingWorker||!t)return e;let i=new Map((t.events??[]).map(e=>[e.id,e]));return{...e,events:(e.events??[]).map(e=>{let t=i.get(e.id);return t?.photosLoaded&&t.updatedAt===e.updatedAt&&(t.realPhotoCount??t.photos?.length??0)===(e.realPhotoCount??e.photos?.length??0)?{...e,photos:t.photos,photosLoaded:!0}:e})}}),this.linkGalleries=r.linkGalleries,this.about=r.about,this.settings=r.settings,this.loaded=!0}async loadEventPhotosLazy(e){if(e&&this.usingWorker&&!this.items.find(t=>t.id===e)?.photosLoaded){this.loadingEventId=e;try{let t=await yr(e);this.items=this.items.map(n=>n.id===e?{...n,photos:t,realPhotoCount:t.length,photosLoaded:!0}:n)}catch{this.showToast(`Failed to load event photos`)}finally{this.loadingEventId===e&&(this.loadingEventId=``)}}}async loadAlbumPhotosLazy(e){if(e&&this.usingWorker&&!this.albums.find(t=>t.id===e)?.photosLoaded)try{let t=await yr(un(e));this.albums=this.albums.map(n=>n.id===e?{...n,photos:t,realPhotoCount:t.length,photosLoaded:!0}:n)}catch{this.showToast(`Failed to load album photos`)}}async loadMultiEventPhotosLazy(e,t){if(e&&t&&this.usingWorker&&!this.multiAlbums.find(t=>t.id===e)?.events?.find(e=>e.id===t)?.photosLoaded)try{let n=await yr(dn(e,t));this.multiAlbums=this.multiAlbums.map(r=>r.id===e?{...r,events:(r.events??[]).map(e=>e.id===t?{...e,photos:n,realPhotoCount:n.length,photosLoaded:!0}:e)}:r)}catch{this.showToast(`Failed to load event photos`)}}isTopTab(e){return yo.includes(e)}getActiveTabIndex(){return this.route.screen===`search`?1:this.route.screen===`saved`?2:this.route.screen===`settings`?3:0}getRouteUrl(e){switch(e.screen){case`item-detail`:return N({gallery:e.itemId});case`album-detail`:return N({album:e.albumId});case`public-album`:return`${N()}#album-${encodeURIComponent(e.albumId)}`;case`link-gallery`:return`${N()}#share-${encodeURIComponent(e.slug)}`;case`admin`:return`${N()}#admin`;case`multi-album-detail`:return N({multi:e.multiAlbumId});case`multi-event-detail`:return N({multi:e.multiAlbumId,event:e.eventId});case`gallery`:return N({section:`gallery`});case`albums`:return N({section:`albums`});case`multi-albums`:return N({section:`multi`});default:return N()}}applyRoute(e,t,n){this.fabMenuOpen=!1,this.route=e,this.navDirection=t,this.navAnimKey+=1,this.scrolled=!1,this.scrollContainerEl&&(this.scrollContainerEl.scrollTop=0),n&&(this.navStack=[...this.navStack,e],history.pushState({route:e,depth:this.navStack.length-1},``,this.getRouteUrl(e)))}navigateTo(e){JSON.stringify(e)!==JSON.stringify(this.route)&&(this.isTopTab(e.screen)?(this.navStack=[e],history.replaceState({route:e,depth:0},``,this.getRouteUrl(e)),this.applyRoute(e,`forward`,!1)):this.applyRoute(e,`forward`,!0))}goBack(){this.navStack.length>1?history.back():this.applyRoute({screen:`home`},`backward`,!1)}showToast(e){this.toastMessage=e,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastMessage=``},2800)}getTopBarTitle(){switch(this.route.screen){case`home`:return this.settings.libraryName||`Title`;case`search`:return`Search`;case`saved`:return`Saved`;case`settings`:return`Settings`;case`gallery`:return`Gallery`;case`albums`:return`Albums`;case`album-detail`:return this.albums.find(e=>e.id===this.route.albumId)?.name??`Album`;case`public-album`:{let e=this.route.albumId;return gr(this.albums,e)?.name??`Album`}case`link-gallery`:{let e=this.route.slug,t=this.linkGalleries.find(t=>t.slug===e||t.id===e),n=this.items.find(t=>t.id===e);return t?.name??n?.title??`Shared Gallery`}case`admin`:return`Admin Studio`;case`multi-albums`:return`Multiple albums`;case`multi-album-detail`:return this.multiAlbums.find(e=>e.id===this.route.multiAlbumId)?.name??`Collection`;case`multi-event-detail`:{let e=this.route;return this.multiAlbums.find(t=>t.id===e.multiAlbumId)?.events?.find(t=>t.id===e.eventId)?.name??`Event`}case`item-detail`:return this.items.find(e=>e.id===this.route.itemId)?.title??`Details`}}onScroll(e){let t=e.target;this.scrolled=t.scrollTop>4}selectTab(e){let t=yo[e]??`home`;this.route.screen!==t&&this.navigateTo({screen:t})}handleVoiceSearch(e){let t=window.SpeechRecognition??window.webkitSpeechRecognition;if(!t)this.showToast(`Voice search is not supported in this browser — type to search`);else try{let n=new t;n.lang=navigator.language||`en-US`,n.interimResults=!1,n.onstart=()=>{this.voiceListening=!0},n.onend=()=>{this.voiceListening=!1},n.onerror=()=>{this.voiceListening=!1,this.showToast(`Could not capture speech — check microphone permissions`)},n.onresult=t=>{let n=t.results?.[0]?.[0]?.transcript??``;n&&e&&e(n)},n.start()}catch{this.voiceListening=!1,this.showToast(`Voice search could not start`)}}async handleSaveItem(e){let t={...e,albumId:e.albumId??e.albumIds[0]??``,showOnMainSite:e.showOnMainSite!==!1};if(this.usingWorker&&t.blob&&!t.coverUrl)try{let e=await xr(t.blob,t.fileName||`cover.jpg`);t={...t,coverKey:e.key??``,coverUrl:e.url??``}}catch{}let n=this.items.some(e=>e.id===t.id);this.items=n?this.items.map(e=>e.id===t.id?t:e):[t,...this.items],await wr(t),this.showToast(`Saved "${t.title}"`)}async handleSaveAlbum(e){let t={...e};if(this.usingWorker&&t.posterBlob&&!t.coverUrl)try{let e=await xr(t.posterBlob,t.posterName||`album.jpg`);t={...t,coverKey:e.key??``,coverUrl:e.url??``}}catch{}let n=this.albums.some(e=>e.id===t.id)?this.albums.map(e=>e.id===t.id?t:e):[t,...this.albums];this.albums=[...n].sort((e,t)=>t.updatedAt-e.updatedAt),await Dr(t),this.showToast(`Saved album "${t.name}"`)}async handleSaveMultiAlbum(e){let t={...e};if(this.usingWorker&&t.posterBlob&&!t.coverUrl)try{let e=await xr(t.posterBlob,t.posterName||`collection.jpg`);t={...t,coverKey:e.key??``,coverUrl:e.url??``}}catch{}let n=this.multiAlbums.some(e=>e.id===t.id)?this.multiAlbums.map(e=>e.id===t.id?t:e):[t,...this.multiAlbums];this.multiAlbums=[...n].sort((e,t)=>t.updatedAt-e.updatedAt),await jr(t,this.multiAlbums),this.showToast(`Saved "${t.name}"`)}async handleSaveMultiEvent(e,t){let n=this.multiAlbums.find(t=>t.id===e);if(!n)return;let r={...t};if(this.usingWorker&&r.posterBlob&&!r.coverUrl)try{let e=await xr(r.posterBlob,r.posterName||`event.jpg`);r={...r,coverKey:e.key??``,coverUrl:e.url??``}}catch{}let i=n.events??[],a=i.some(e=>e.id===r.id)?i.map(e=>e.id===r.id?r:e):[r,...i],o={...n,events:a,updatedAt:Date.now()};this.multiAlbums=this.multiAlbums.map(t=>t.id===e?o:t),await jr(o,this.multiAlbums),this.showToast(`Saved "${r.name}"`)}applyPhotoThumbBatch(e,t){if(!e||t.size===0)return e;let n=!1,r=e.map(e=>{let r=t.get(e.id);return r&&e.thumbBlob!==r?(n=!0,{...e,thumbBlob:r}):e});return n?r:e}async runPhotoUploadPipeline(e,t,n,r){let i=t.length;this.showToast(`Added ${i} ${i===1?`photo`:`photos`}`),this.activeUploadJobs++;try{await Promise.all([Tn(e,t),n()]),await tr(t,async e=>{r(e),await En(e)})}catch{this.showToast(`Some photos failed to save`)}finally{this.activeUploadJobs=Math.max(0,this.activeUploadJobs-1)}}handleUploadItemPhotos(e,t){if(t.length===0)return;let n=Date.now(),r=[...e.photos??[],...t],i={...e,photos:r,realPhotoCount:(e.realPhotoCount??e.photos?.length??0)+t.length,photosLoaded:!0,updatedAt:n};this.items=this.items.map(t=>t.id===e.id?i:t),this.usingWorker?(this.showToast(`Uploading ${t.length} photos to R2…`),this.activeUploadJobs++,(async()=>{try{let n=await Cr(e.id,e.albumId??e.albumIds[0]??``,t);await wr(i);let r=new Map(n.map(e=>[e.id,e]));this.items=this.items.map(t=>t.id===e.id?{...t,photos:(t.photos??[]).map(e=>r.get(e.id)??e)}:t),this.showToast(`Uploaded ${n.length} photos`)}catch{this.showToast(`Photo upload failed`)}finally{this.activeUploadJobs=Math.max(0,this.activeUploadJobs-1)}})()):this.runPhotoUploadPipeline(ln(e.id),t,()=>wr(i),t=>{let n=new Map(t.map(e=>[e.id,e.thumbBlob]));this.items=this.items.map(t=>t.id===e.id?{...t,photos:this.applyPhotoThumbBatch(t.photos,n)}:t)})}handleUploadAlbumPhotos(e,t){if(t.length===0)return;let n=Date.now(),r={...e,photos:[...e.photos??[],...t],realPhotoCount:(e.realPhotoCount??e.photos?.length??0)+t.length,photosLoaded:!0,updatedAt:n};this.albums=this.albums.map(t=>t.id===e.id?r:t),this.usingWorker?(this.showToast(`Uploading ${t.length} photos to R2…`),this.activeUploadJobs++,(async()=>{try{let n=await Cr(un(e.id),e.id,t);await Dr(r);let i=new Map(n.map(e=>[e.id,e]));this.albums=this.albums.map(t=>t.id===e.id?{...t,photos:(t.photos??[]).map(e=>i.get(e.id)??e)}:t),this.showToast(`Uploaded ${n.length} photos`)}catch{this.showToast(`Album photo upload failed`)}finally{this.activeUploadJobs=Math.max(0,this.activeUploadJobs-1)}})()):this.runPhotoUploadPipeline(un(e.id),t,()=>Dr(r),t=>{let n=new Map(t.map(e=>[e.id,e.thumbBlob]));this.albums=this.albums.map(t=>t.id===e.id?{...t,photos:this.applyPhotoThumbBatch(t.photos,n)}:t)})}handleUploadMultiEventPhotos(e,t,n){if(n.length===0)return;let r=this.multiAlbums.find(t=>t.id===e);if(!r)return;let i=Date.now(),a={...t,photos:[...t.photos??[],...n],realPhotoCount:(t.realPhotoCount??t.photos?.length??0)+n.length,photosLoaded:!0,updatedAt:i},o={...r,events:(r.events??[]).map(e=>e.id===t.id?a:e),updatedAt:i};this.multiAlbums=this.multiAlbums.map(t=>t.id===e?o:t),this.usingWorker?(this.showToast(`Uploading ${n.length} photos to R2…`),this.activeUploadJobs++,(async()=>{try{let r=await Cr(dn(e,t.id),``,n);await jr(o,this.multiAlbums);let i=new Map(r.map(e=>[e.id,e]));this.multiAlbums=this.multiAlbums.map(n=>n.id===e?{...n,events:(n.events??[]).map(e=>e.id===t.id?{...e,photos:(e.photos??[]).map(e=>i.get(e.id)??e)}:e)}:n),this.showToast(`Uploaded ${r.length} photos`)}catch{this.showToast(`Event photo upload failed`)}finally{this.activeUploadJobs=Math.max(0,this.activeUploadJobs-1)}})()):this.runPhotoUploadPipeline(dn(e,t.id),n,()=>jr(o,this.multiAlbums),n=>{let r=new Map(n.map(e=>[e.id,e.thumbBlob]));this.multiAlbums=this.multiAlbums.map(n=>n.id===e?{...n,events:(n.events??[]).map(e=>e.id===t.id?{...e,photos:this.applyPhotoThumbBatch(e.photos,r)}:e)}:n)})}async handleDeleteItemPhoto(e,t){let n=(e.photos??[]).filter(e=>e.id!==t.id),r={...e,photos:n,realPhotoCount:Math.max(0,(e.realPhotoCount??e.photos?.length??1)-1),updatedAt:Date.now()};this.items=this.items.map(t=>t.id===e.id?r:t),await Promise.all([Er(t.id),wr(r)]),this.showToast(`Photo removed`)}async handleDeleteAlbumPhoto(e,t){let n={...e,photos:(e.photos??[]).filter(e=>e.id!==t.id),realPhotoCount:Math.max(0,(e.realPhotoCount??e.photos?.length??1)-1),updatedAt:Date.now()};this.albums=this.albums.map(t=>t.id===e.id?n:t),await Promise.all([Er(t.id),Dr(n)]),this.showToast(`Photo removed`)}async handleDeleteMultiEventPhoto(e,t,n){let r=this.multiAlbums.find(t=>t.id===e);if(!r)return;let i={...t,photos:(t.photos??[]).filter(e=>e.id!==n.id),realPhotoCount:Math.max(0,(t.realPhotoCount??t.photos?.length??1)-1),updatedAt:Date.now()},a={...r,events:(r.events??[]).map(e=>e.id===t.id?i:e),updatedAt:Date.now()};this.multiAlbums=this.multiAlbums.map(t=>t.id===e?a:t),await Promise.all([Er(n.id),jr(a,this.multiAlbums)]),this.showToast(`Photo removed`)}requestDeleteMultiEvent(e,t){let n=async()=>{let n=this.multiAlbums.find(t=>t.id===e);if(!n)return;let r=(n.events??[]).filter(e=>e.id!==t.id),i={...n,events:r,updatedAt:Date.now()};this.multiAlbums=this.multiAlbums.map(t=>t.id===e?i:t),await Promise.all([jr(i,this.multiAlbums),On(dn(e,t.id))]),this.showToast(`Deleted "${t.name}"`),this.route.screen===`multi-event-detail`&&this.route.eventId===t.id&&this.goBack()};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete event?`,message:`Remove "${t.name}" from this collection?`,onConfirm:()=>void n()}:n()}requestDeleteItem(e){let t=async()=>{this.items=this.items.filter(t=>t.id!==e.id),await Tr(e.id),this.showToast(`Deleted "${e.title}"`),this.route.screen===`item-detail`&&this.route.itemId===e.id&&this.goBack()};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete item?`,message:`Permanently delete "${e.title}"? This cannot be undone.`,onConfirm:()=>void t()}:t()}requestDeleteAlbum(e){let t=async()=>{let t=[];this.items=this.items.map(n=>{if(!n.albumIds.includes(e.id)&&n.albumId!==e.id)return n;let r={...n,albumId:n.albumId===e.id?``:n.albumId,albumIds:n.albumIds.filter(t=>t!==e.id)};return t.push(r),r});let n=[];this.multiAlbums=this.multiAlbums.map(t=>{if(!t.albumIds.includes(e.id))return t;let r={...t,albumIds:t.albumIds.filter(t=>t!==e.id)};return n.push(r),r}),this.albums=this.albums.filter(t=>t.id!==e.id),await Promise.all([...t.map(e=>wr(e)),...n.map(e=>jr(e,this.multiAlbums)),Or(e.id)]),this.showToast(`Deleted album "${e.name}"`),(this.route.screen===`album-detail`||this.route.screen===`public-album`)&&this.route.albumId===e.id&&this.goBack()};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete album?`,message:`Delete "${e.name}"?`,onConfirm:()=>void t()}:t()}requestDeleteMultiAlbum(e){let t=async()=>{this.multiAlbums=this.multiAlbums.filter(t=>t.id!==e.id),await Mr(e,this.multiAlbums),this.showToast(`Deleted "${e.name}"`),this.route.screen===`multi-album-detail`&&this.route.multiAlbumId===e.id&&this.goBack()};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete collection?`,message:`Remove "${e.name}"? Linked albums and items will not be deleted.`,onConfirm:()=>void t()}:t()}async handleBulkFavorite(e){let t=new Set(e),n=[],r=Date.now();this.items=this.items.map(e=>{if(!t.has(e.id))return e;let i={...e,favorite:!e.favorite,updatedAt:r};return n.push(i),i}),await Promise.all(n.map(e=>wr(e))),this.showToast(`Updated favorites for ${e.length} items`)}handleBulkDelete(e){let t=async()=>{let t=new Set(e);this.items=this.items.filter(e=>!t.has(e.id)),await Promise.all(e.map(e=>Tr(e))),this.showToast(`Deleted ${e.length} items`)};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete ${e.length} items?`,message:`Selected items will be permanently removed.`,onConfirm:()=>void t()}:t()}async handleBulkFavoriteAlbums(e){let t=new Set(e),n=[],r=Date.now();this.albums=this.albums.map(e=>{if(!t.has(e.id))return e;let i={...e,favorite:!e.favorite,updatedAt:r};return n.push(i),i}),await Promise.all(n.map(e=>Dr(e))),this.showToast(`Updated favorites for ${e.length} albums`)}handleBulkDeleteAlbums(e){let t=async()=>{let t=new Set(e);this.albums=this.albums.filter(e=>!t.has(e.id)),await Promise.all(e.map(e=>Or(e))),this.showToast(`Deleted ${e.length} albums`)};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete ${e.length} albums?`,message:`Selected albums will be permanently deleted.`,onConfirm:()=>void t()}:t()}async shareUrlTarget(e,t,n){try{let r=await Xn(e,t,n);this.showToast(r===`shared`?`Shared ${e}`:`Link copied: ${n}`)}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return;this.showToast(`Share link: ${n}`)}}async handleBulkShareItems(e){let t=this.items.filter(t=>e.includes(t.id));if(t.length===0)return;if(t.length===1){let e=t[0];await this.shareUrlTarget(e.title,[e.eventDate,e.location].filter(Boolean).join(` · `)||`Zeno Gallery`,ur(e.id,this.settings.publicGalleryUrl));return}let n=t.map(e=>`${e.title}: ${ur(e.id,this.settings.publicGalleryUrl)}`).join(`
`);await this.shareUrlTarget(`Gallery links`,n,ur(t[0].id,this.settings.publicGalleryUrl))}async handleBulkShareAlbums(e){let t=this.albums.filter(t=>e.includes(t.id));if(t.length===0)return;if(t.length===1){let e=t[0];await this.shareUrlTarget(e.name,[e.eventDate,e.location].filter(Boolean).join(` · `)||`Zeno Gallery Album`,lr(e.id,this.albums,this.settings.publicGalleryUrl));return}let n=t.map(e=>`${e.name}: ${lr(e.id,this.albums,this.settings.publicGalleryUrl)}`).join(`
`);await this.shareUrlTarget(`Album links`,n,lr(t[0].id,this.albums,this.settings.publicGalleryUrl))}async handleBulkFavoriteMulti(e){let t=new Set(e),n=Date.now(),r;this.multiAlbums=this.multiAlbums.map(e=>{if(!t.has(e.id))return e;let i={...e,favorite:!e.favorite,updatedAt:n};return r=i,i}),r&&await jr(r,this.multiAlbums),this.showToast(`Updated favorites for ${e.length} collections`)}handleBulkDeleteMulti(e){let t=async()=>{let t=this.multiAlbums.filter(t=>e.includes(t.id)),n=new Set(e);this.multiAlbums=this.multiAlbums.filter(e=>!n.has(e.id)),await Promise.all(t.map(e=>Mr(e,this.multiAlbums))),this.showToast(`Deleted ${e.length} collections`)};this.settings.confirmDelete?this.dialogMode={type:`confirm-delete`,title:`Delete ${e.length} collections?`,message:`Selected multiple-album collections will be permanently removed.`,onConfirm:()=>void t()}:t()}async handleBulkShareMulti(e){let t=this.multiAlbums.filter(t=>e.includes(t.id));if(t.length===0)return;if(t.length===1){let e=t[0];await this.shareUrlTarget(e.name,[e.eventDate,e.location].filter(Boolean).join(` · `)||`Zeno Gallery Collection`,cr({multi:e.id},this.settings.publicGalleryUrl));return}let n=t.map(e=>`${e.name}: ${cr({multi:e.id},this.settings.publicGalleryUrl)}`).join(`
`);await this.shareUrlTarget(`Multiple album links`,n,cr({section:`multi`},this.settings.publicGalleryUrl))}async handleExportBackup(){try{let e=await Vn(this.items,this.albums,this.multiAlbums,this.settings);Jn(new Blob([e],{type:`application/json`}),`media-vault-backup-${new Date().toISOString().slice(0,10)}.json`),this.showToast(`Backup exported`)}catch{this.showToast(`Failed to export backup`)}}async handleImportBackup(e){try{let t=await Hn(e);await this.loadAll(),this.showToast(`Imported ${t.items} items, ${t.albums} albums, ${t.multiAlbums} collections`)}catch{this.showToast(`Invalid backup file`)}}handleClearAll(){this.dialogMode={type:`confirm-delete`,title:`Clear all library data?`,message:`All photos, memos, files, events, notes, albums, and collections will be erased.`,onConfirm:async()=>{await Fr(this.items,this.albums,this.linkGalleries),M.revokeAll(),await this.loadAll(),this.showToast(`Library cleared`)}}}renderCurrentScreen(){let e=this.route;switch(e.screen){case`home`:return m`
          <vault-home-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            .favoritesOnly=${this.favoritesOnlyOnHome}
            .voiceListening=${this.voiceListening}
            @toggle-favorites-filter=${()=>{this.favoritesOnlyOnHome=!this.favoritesOnlyOnHome}}
            @open-share=${()=>void this.shareUrlTarget(`Zeno Gallery`,`Check out Zeno Gallery`,cr(void 0,this.settings.publicGalleryUrl))}
            @voice-search=${e=>this.handleVoiceSearch(e.detail.onResult)}
          ></vault-home-view>
        `;case`gallery`:return m`
          <vault-gallery-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .settings=${this.settings}
            .filterKind=${e.filterKind??`all`}
            @open-create=${e=>this.dialogMode={type:`create-item`,action:e.detail.action}}
            @bulk-favorite=${e=>void this.handleBulkFavorite(e.detail.ids)}
            @bulk-delete=${e=>this.handleBulkDelete(e.detail.ids)}
            @bulk-share-items=${e=>void this.handleBulkShareItems(e.detail.ids)}
          ></vault-gallery-view>
        `;case`albums`:case`album-detail`:return m`
          <vault-albums-view
            ?desktop=${this.desktopMode}
            .albums=${this.albums}
            .items=${this.items}
            .albumId=${e.screen===`album-detail`?e.albumId:void 0}
            @open-create-album=${()=>this.dialogMode={type:`create-album`}}
            @open-edit-album=${e=>this.dialogMode={type:`edit-album`,album:e.detail.album}}
            @open-create=${e=>this.dialogMode={type:`create-item`,action:e.detail.action,presetAlbumId:e.detail.presetAlbumId}}
            @toggle-album-favorite=${e=>void this.handleSaveAlbum({...e.detail.album,favorite:!e.detail.album.favorite,updatedAt:Date.now()})}
            @toggle-item-album=${e=>{let{item:t,albumId:n}=e.detail,r=t.albumIds.includes(n)?t.albumIds.filter(e=>e!==n):[...t.albumIds,n];this.handleSaveItem({...t,albumIds:r,updatedAt:Date.now()})}}
            @delete-album=${e=>this.requestDeleteAlbum(e.detail.album)}
            @bulk-favorite-albums=${e=>void this.handleBulkFavoriteAlbums(e.detail.ids)}
            @bulk-share-albums=${e=>void this.handleBulkShareAlbums(e.detail.ids)}
            @bulk-delete-albums=${e=>this.handleBulkDeleteAlbums(e.detail.ids)}
            @share-album=${e=>void this.shareUrlTarget(e.detail.album.name,[e.detail.album.eventDate,e.detail.album.location].filter(Boolean).join(` · `)||`Zeno Gallery Album`,lr(e.detail.album.id,this.albums,this.settings.publicGalleryUrl))}
            @upload-album-photos=${e=>this.handleUploadAlbumPhotos(e.detail.album,e.detail.photos)}
            @delete-album-photo=${e=>void this.handleDeleteAlbumPhoto(e.detail.album,e.detail.photo)}
            @request-load-album-photos=${e=>void this.loadAlbumPhotosLazy(e.detail.albumId)}
            @request-load-event-photos=${e=>void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${e=>this.dialogMode={type:`share`,title:e.detail.title,items:e.detail.items}}
          ></vault-albums-view>
        `;case`multi-albums`:case`multi-album-detail`:case`multi-event-detail`:return m`
          <vault-multi-albums-view
            ?desktop=${this.desktopMode}
            .multiAlbums=${this.multiAlbums}
            .albums=${this.albums}
            .items=${this.items}
            .multiAlbumId=${e.screen===`multi-album-detail`||e.screen===`multi-event-detail`?e.multiAlbumId:void 0}
            .eventId=${e.screen===`multi-event-detail`?e.eventId:void 0}
            @open-create-multi-album=${()=>this.dialogMode={type:`create-multi-album`}}
            @open-edit-multi-album=${e=>this.dialogMode={type:`edit-multi-album`,multiAlbum:e.detail.multiAlbum}}
            @open-create-multi-event=${e=>this.dialogMode={type:`create-multi-event`,multiAlbumId:e.detail.multiAlbumId}}
            @open-edit-multi-event=${e=>this.dialogMode={type:`edit-multi-event`,multiAlbumId:e.detail.multiAlbumId,event:e.detail.event}}
            @toggle-multi-album-favorite=${e=>void this.handleSaveMultiAlbum({...e.detail.multiAlbum,favorite:!e.detail.multiAlbum.favorite,updatedAt:Date.now()})}
            @toggle-multi-event-favorite=${e=>void this.handleSaveMultiEvent(e.detail.multiAlbumId,{...e.detail.event,favorite:!e.detail.event.favorite,updatedAt:Date.now()})}
            @delete-multi-album=${e=>this.requestDeleteMultiAlbum(e.detail.multiAlbum)}
            @bulk-favorite-multi=${e=>void this.handleBulkFavoriteMulti(e.detail.ids)}
            @bulk-share-multi=${e=>void this.handleBulkShareMulti(e.detail.ids)}
            @bulk-delete-multi=${e=>this.handleBulkDeleteMulti(e.detail.ids)}
            @share-multi-album=${e=>void this.shareUrlTarget(e.detail.multiAlbum.name,[e.detail.multiAlbum.eventDate,e.detail.multiAlbum.location].filter(Boolean).join(` · `)||`Zeno Gallery Collection`,cr({multi:e.detail.multiAlbum.id},this.settings.publicGalleryUrl))}
            @share-multi-event=${e=>void this.shareUrlTarget(e.detail.event.name,[e.detail.event.eventDate,e.detail.event.location].filter(Boolean).join(` · `)||e.detail.multiAlbum.name,cr({multi:e.detail.multiAlbum.id,event:e.detail.event.id},this.settings.publicGalleryUrl))}
            @delete-multi-event=${e=>this.requestDeleteMultiEvent(e.detail.multiAlbumId,e.detail.event)}
            @upload-multi-event-photos=${e=>this.handleUploadMultiEventPhotos(e.detail.multiAlbumId,e.detail.event,e.detail.photos)}
            @delete-multi-event-photo=${e=>void this.handleDeleteMultiEventPhoto(e.detail.multiAlbumId,e.detail.event,e.detail.photo)}
            @request-load-multi-event-photos=${e=>void this.loadMultiEventPhotosLazy(e.detail.multiAlbumId,e.detail.eventId)}
            @request-load-event-photos=${e=>void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${e=>this.dialogMode={type:`share`,title:e.detail.title,items:e.detail.items}}
          ></vault-multi-albums-view>
        `;case`item-detail`:{let t=this.items.find(t=>t.id===e.itemId);return m`
          <vault-item-detail-view
            ?desktop=${this.desktopMode}
            .item=${t}
            .albums=${this.albums}
            @open-edit-item=${e=>this.dialogMode={type:`edit-item`,item:e.detail.item}}
            @toggle-item-favorite=${e=>void this.handleSaveItem({...e.detail.item,favorite:!e.detail.item.favorite,updatedAt:Date.now()})}
            @delete-item=${e=>this.requestDeleteItem(e.detail.item)}
            @share-gallery-item=${e=>void this.shareUrlTarget(e.detail.item.title,[e.detail.item.eventDate,e.detail.item.location].filter(Boolean).join(` · `)||`Zeno Gallery`,ur(e.detail.item.id,this.settings.publicGalleryUrl))}
            @upload-item-photos=${e=>this.handleUploadItemPhotos(e.detail.item,e.detail.photos)}
            @delete-item-photo=${e=>void this.handleDeleteItemPhoto(e.detail.item,e.detail.photo)}
            @request-load-event-photos=${e=>void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${e=>this.dialogMode={type:`share`,title:e.detail.title,items:e.detail.items}}
          ></vault-item-detail-view>
        `}case`search`:return m`
          <vault-search-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            .initialQuery=${e.initialQuery??``}
            .voiceListening=${this.voiceListening}
            @voice-search=${e=>this.handleVoiceSearch(e.detail.onResult)}
          ></vault-search-view>
        `;case`saved`:return m`
          <vault-saved-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            @toggle-item-favorite=${e=>void this.handleSaveItem({...e.detail.item,favorite:!e.detail.item.favorite,updatedAt:Date.now()})}
            @toggle-album-favorite=${e=>void this.handleSaveAlbum({...e.detail.album,favorite:!e.detail.album.favorite,updatedAt:Date.now()})}
            @toggle-multi-album-favorite=${e=>void this.handleSaveMultiAlbum({...e.detail.multiAlbum,favorite:!e.detail.multiAlbum.favorite,updatedAt:Date.now()})}
            @toggle-multi-event-favorite=${e=>void this.handleSaveMultiEvent(e.detail.multiAlbumId,{...e.detail.event,favorite:!e.detail.event.favorite,updatedAt:Date.now()})}
          ></vault-saved-view>
        `;case`public-album`:case`link-gallery`:return m`
          <vault-public-album-view
            ?desktop=${this.desktopMode}
            .albums=${this.albums}
            .events=${this.items}
            .multiAlbums=${this.multiAlbums}
            .linkGalleries=${this.linkGalleries}
            .about=${this.about}
            .albumId=${e.screen===`public-album`?e.albumId:``}
            .shareSlug=${e.screen===`link-gallery`?e.slug:``}
            .initialEventId=${this.pendingPublicEventId}
            .publicGalleryUrl=${this.settings.publicGalleryUrl||``}
            .studioSiteName=${this.settings.libraryName||`Zeno Gallery`}
            .loadingEventId=${this.loadingEventId}
            @request-load-event-photos=${e=>void this.loadEventPhotosLazy(e.detail.eventId)}
            @request-load-album-photos=${e=>void this.loadAlbumPhotosLazy(e.detail.albumId)}
            @request-load-multi-event-photos=${e=>void this.loadMultiEventPhotosLazy(e.detail.multiAlbumId,e.detail.eventId)}
            @share-public-album=${e=>void this.shareUrlTarget(e.detail.album.name,[e.detail.album.eventDate,e.detail.album.location].filter(Boolean).join(` · `)||`Zeno Gallery Album`,e.detail.url)}
          ></vault-public-album-view>
        `;case`admin`:return m`
          <vault-admin-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .linkGalleries=${this.linkGalleries}
            .about=${this.about}
            .settings=${this.settings}
            .usingWorker=${this.usingWorker}
            @admin-save-item=${e=>void this.handleSaveItem(e.detail.item)}
            @delete-item=${e=>this.requestDeleteItem(e.detail.item)}
            @admin-upload-event-photos=${e=>this.handleUploadItemPhotos(e.detail.item,e.detail.photos)}
            @admin-save-album=${e=>void this.handleSaveAlbum(e.detail.album)}
            @delete-album=${e=>this.requestDeleteAlbum(e.detail.album)}
            @admin-save-link-gallery=${async e=>{let t=e.detail.gallery,n=this.linkGalleries.some(e=>e.id===t.id);this.linkGalleries=n?this.linkGalleries.map(e=>e.id===t.id?t:e):[t,...this.linkGalleries],await kr(t),this.showToast(`Saved "${t.name}"`)}}
            @admin-delete-link-gallery=${async e=>{this.linkGalleries=this.linkGalleries.filter(t=>t.id!==e.detail.id),await Ar(e.detail.id),this.showToast(`Link gallery removed`)}}
            @admin-save-about=${async e=>{this.about=e.detail.about,await Nr(this.about),this.showToast(`Photographer profile saved`)}}
            @update-settings=${async e=>{this.settings=e.detail.settings,ar(this.settings.publicGalleryUrl),await Pr(this.settings),this.showToast(`Site settings saved`)}}
          ></vault-admin-view>
        `;case`settings`:return m`
          <vault-settings-view
            ?desktop=${this.desktopMode}
            .settings=${this.settings}
            .stats=${In(this.items,this.albums,this.multiAlbums)}
            .isStandalone=${this.isStandalone}
            .canPromptInstall=${!!this.deferredInstallPrompt}
            @install-app=${()=>void this.triggerInstallApp()}
            @update-settings=${async e=>{this.settings=e.detail.settings,ar(this.settings.publicGalleryUrl),await Pr(this.settings),this.showToast(`Preferences saved`)}}
            @export-backup=${()=>void this.handleExportBackup()}
            @import-backup=${e=>void this.handleImportBackup(e.detail.rawJson)}
            @clear-all-data=${()=>this.handleClearAll()}
          ></vault-settings-view>
        `}}getFabConfig(){switch(this.route.screen){case`home`:return{show:!0,expandable:!0,icon:`add`,label:`Create`};case`gallery`:return{show:!0,expandable:!1,icon:`add_photo_alternate`,label:`New gallery`};case`item-detail`:case`album-detail`:case`multi-event-detail`:return{show:!0,expandable:!1,icon:`add_a_photo`,label:`Upload photos`};case`albums`:return{show:!0,expandable:!1,icon:`library_add`,label:`New album`};case`multi-albums`:return{show:!0,expandable:!1,icon:`layers`,label:`New multiple`};case`multi-album-detail`:return{show:!0,expandable:!1,icon:`calendar_add_on`,label:`Add event`};default:return{show:!1,expandable:!1,icon:`add`,label:`Create`}}}handleDirectFabClick(){switch(this.route.screen){case`gallery`:this.dialogMode={type:`create-item`,action:`gallery`};break;case`albums`:this.dialogMode={type:`create-album`};break;case`multi-albums`:this.dialogMode={type:`create-multi-album`};break;case`multi-album-detail`:this.dialogMode={type:`create-multi-event`,multiAlbumId:this.route.multiAlbumId};break;case`item-detail`:(this.shadowRoot?.querySelector(`vault-item-detail-view`))?.triggerPhotoUpload();break;case`album-detail`:(this.shadowRoot?.querySelector(`vault-albums-view`))?.triggerPhotoUpload();break;case`multi-event-detail`:(this.shadowRoot?.querySelector(`vault-multi-albums-view`))?.triggerPhotoUpload()}}render(){let e=this.route.screen===`public-album`||this.route.screen===`link-gallery`,t=this.isTopTab(this.route.screen),n=In(this.items,this.albums,this.multiAlbums),r=this.navDirection===`forward`?`anim-forward`:this.navDirection===`backward`?`anim-backward`:``,i=this.getActiveTabIndex(),a=this.getFabConfig();return m`
      <div class="phone-shell ${e?`public-isolated`:``}">
        ${e?g:m`
              <aside class="desktop-sidebar" aria-label="Desktop navigation">
          <div class="sidebar-group-label label-medium">Menu</div>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`home`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`home`})}
          >
            <span class="m3-icon ${this.route.screen===`home`?`filled`:``}">home</span>
            <span class="label label-large">Home</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`search`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`search`})}
          >
            <span class="m3-icon ${this.route.screen===`search`?`filled`:``}">search</span>
            <span class="label label-large">Search</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`saved`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`saved`})}
          >
            <span class="m3-icon ${this.route.screen===`saved`?`filled`:``}">favorite</span>
            <span class="label label-large">Saved</span>
            <span class="count-pill label-medium">${n.favoriteCount}</span>
          </button>

          <div class="sidebar-group-label label-medium">Collections</div>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`gallery`||this.route.screen===`item-detail`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`gallery`,filterKind:`all`})}
          >
            <span
              class="m3-icon ${this.route.screen===`gallery`||this.route.screen===`item-detail`?`filled`:``}"
            >
              photo_library
            </span>
            <span class="label label-large">Gallery</span>
            <span class="count-pill label-medium">${n.itemCount}</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`albums`||this.route.screen===`album-detail`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`albums`})}
          >
            <span
              class="m3-icon ${this.route.screen===`albums`||this.route.screen===`album-detail`?`filled`:``}"
            >
              photo_album
            </span>
            <span class="label label-large">Albums</span>
            <span class="count-pill label-medium">${n.albumCount}</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen===`multi-albums`||this.route.screen===`multi-album-detail`||this.route.screen===`multi-event-detail`?`active`:``}"
            @click=${()=>this.navigateTo({screen:`multi-albums`})}
          >
            <span
              class="m3-icon ${this.route.screen===`multi-albums`||this.route.screen===`multi-album-detail`||this.route.screen===`multi-event-detail`?`filled`:``}"
            >
              layers
            </span>
            <span class="label label-large">Multiple albums</span>
            <span class="count-pill label-medium">${n.multiAlbumCount}</span>
          </button>

          <div style="margin-top:auto;display:flex;flex-direction:column;gap:6px;">
            <button
              type="button"
              class="side-nav-btn ${this.route.screen===`admin`?`active`:``}"
              @click=${()=>this.navigateTo({screen:`admin`})}
            >
              <span class="m3-icon ${this.route.screen===`admin`?`filled`:``}">
                admin_panel_settings
              </span>
              <span class="label label-large">Admin Studio</span>
            </button>

            <button
              type="button"
              class="side-nav-btn ${this.route.screen===`settings`?`active`:``}"
              @click=${()=>this.navigateTo({screen:`settings`})}
            >
              <span class="m3-icon ${this.route.screen===`settings`?`filled`:``}">settings</span>
              <span class="label label-large">Settings</span>
            </button>

            ${this.isStandalone?g:m`
                  <button
                    type="button"
                    class="side-nav-btn"
                    @click=${()=>void this.triggerInstallApp()}
                  >
                    <span class="m3-icon">install_mobile</span>
                    <span class="label label-large">Install as app</span>
                  </button>
                `}
          </div>
        </aside>
        `}

        ${e?g:m`
              <div class="header-wrap">
                <header class="top-app-bar ${this.scrolled?`scrolled`:``} ${t?`root-tab`:``}">
                  ${t?m`
                        <md-icon-button
                          class="mobile-only-menu"
                          aria-label="Open navigation menu"
                          @click=${()=>this.drawerOpen=!0}
                        >
                          <span class="m3-icon">menu</span>
                        </md-icon-button>
                      `:m`
                        <md-icon-button aria-label="Go back" @click=${this.goBack}>
                          <span class="m3-icon">arrow_back</span>
                        </md-icon-button>
                      `}

                  <div class="top-title">
                    ${this.desktopMode?m`
                          <zeno-logo
                            class="desktop-header-logo"
                            variant="topbar"
                            @click=${()=>this.navigateTo({screen:`home`})}
                          ></zeno-logo>
                        `:this.route.screen===`home`?m`<zeno-logo variant="topbar"></zeno-logo>`:m`<h1 class="title-large top-title-text" style="margin:0;">${this.getTopBarTitle()}</h1>`}
                  </div>

                  <div class="header-spacer" aria-hidden="true"></div>
                </header>
              </div>
            `}

        <div class="stage-wrapper">
          <main
            id="scroll-container"
            class="scroll-stage"
            @scroll=${this.onScroll}
            @navigate=${e=>this.navigateTo(e.detail.route)}
            @toast=${e=>this.showToast(e.detail.message)}
          >
            ${this.loaded?m`
                  <div class="screen-view ${r}" data-anim=${this.navAnimKey}>
                    ${this.renderCurrentScreen()}
                  </div>
                `:g}
          </main>

          ${!e&&a.show?m`
                <vault-fab-menu
                  .open=${this.fabMenuOpen}
                  .expandable=${a.expandable}
                  .fabIcon=${a.icon}
                  .fabLabel=${a.label}
                  @toggle-menu=${e=>this.fabMenuOpen=e.detail.open}
                  @direct-click=${()=>this.handleDirectFabClick()}
                  @select-action=${e=>{this.fabMenuOpen=!1,this.dialogMode={type:`create-item`,action:e.detail.action}}}
                ></vault-fab-menu>
              `:g}
        </div>

        ${e?g:m`
              <div class="nav-bar-wrap">
                <nav class="nav-dock" role="tablist" aria-label="Main navigation">
                  ${[{idx:0,label:`Home`,icon:`home`},{idx:1,label:`Search`,icon:`search`},{idx:2,label:`Saved`,icon:`favorite`},{idx:3,label:`Settings`,icon:`settings`}].map(e=>{let t=i===e.idx;return m`
                      <button
                        type="button"
                        role="tab"
                        aria-selected=${t}
                        class="nav-tab-btn ${t?`active`:``}"
                        @click=${()=>this.selectTab(e.idx)}
                      >
                        <span class="m3-icon ${t?`filled`:``}" style="font-size:22px;">
                          ${e.icon}
                        </span>
                        <span class="nav-tab-label">${e.label}</span>
                      </button>
                    `})}
                </nav>
              </div>
            `}

        ${e?g:m`
              <vault-nav-drawer
                .open=${this.drawerOpen}
                .currentRoute=${this.route}
                .stats=${n}
                .libraryName=${this.settings.libraryName||`Title`}
                .isStandalone=${this.isStandalone}
                .canPromptInstall=${!!this.deferredInstallPrompt}
                @close-drawer=${()=>this.drawerOpen=!1}
                @install-app=${()=>void this.triggerInstallApp()}
                @navigate=${e=>this.navigateTo(e.detail.route)}
              ></vault-nav-drawer>

              <vault-dialogs
                .mode=${this.dialogMode}
                .albums=${this.albums}
                .items=${this.items}
                @close-dialog=${()=>this.dialogMode={type:`closed`}}
                @save-item=${e=>void this.handleSaveItem(e.detail.item)}
                @save-album=${e=>void this.handleSaveAlbum(e.detail.album)}
                @save-multi-album=${e=>void this.handleSaveMultiAlbum(e.detail.multiAlbum)}
                @save-multi-event=${e=>void this.handleSaveMultiEvent(e.detail.multiAlbumId,e.detail.event)}
                @toast=${e=>this.showToast(e.detail.message)}
              ></vault-dialogs>
            `}

        ${this.toastMessage?m`<div class="snackbar body-medium" role="status">${this.toastMessage}</div>`:g}
      </div>
    `}};V([x(`#scroll-container`)],$.prototype,`scrollContainerEl`,void 0),V([b()],$.prototype,`items`,void 0),V([b()],$.prototype,`albums`,void 0),V([b()],$.prototype,`multiAlbums`,void 0),V([b()],$.prototype,`linkGalleries`,void 0),V([b()],$.prototype,`about`,void 0),V([b()],$.prototype,`settings`,void 0),V([b()],$.prototype,`usingWorker`,void 0),V([b()],$.prototype,`loadingEventId`,void 0),V([b()],$.prototype,`loaded`,void 0),V([b()],$.prototype,`route`,void 0),V([b()],$.prototype,`navDirection`,void 0),V([b()],$.prototype,`navAnimKey`,void 0),V([b()],$.prototype,`scrolled`,void 0),V([b()],$.prototype,`drawerOpen`,void 0),V([b()],$.prototype,`fabMenuOpen`,void 0),V([b()],$.prototype,`favoritesOnlyOnHome`,void 0),V([b()],$.prototype,`voiceListening`,void 0),V([b()],$.prototype,`dialogMode`,void 0),V([b()],$.prototype,`toastMessage`,void 0),V([b()],$.prototype,`isStandalone`,void 0),V([b()],$.prototype,`deferredInstallPrompt`,void 0),V([b()],$.prototype,`desktopMode`,void 0),V([b()],$.prototype,`pendingPublicEventId`,void 0),$=V([v(`vault-app`)],$),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`/sw.js`).catch(()=>{})});