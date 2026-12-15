/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ../../node_modules/uuid/dist/esm-browser/native.js
const randomUUID = typeof crypto !== 'undefined' && crypto.randomUUID && crypto.randomUUID.bind(crypto);
/* harmony default export */ const esm_browser_native = ({
  randomUUID
});
;// ../../node_modules/uuid/dist/esm-browser/rng.js
// Unique ID creation requires a high quality random # generator. In the browser we therefore
// require the crypto API and do not support built-in fallback to lower quality random number
// generators (like Math.random()).
let getRandomValues;
const rnds8 = new Uint8Array(16);
function rng() {
  // lazy load so that environments that need to polyfill have a chance to do so
  if (!getRandomValues) {
    // getRandomValues needs to be invoked in a context where "this" is a Crypto implementation.
    getRandomValues = typeof crypto !== 'undefined' && crypto.getRandomValues && crypto.getRandomValues.bind(crypto);

    if (!getRandomValues) {
      throw new Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported');
    }
  }

  return getRandomValues(rnds8);
}
;// ../../node_modules/uuid/dist/esm-browser/stringify.js
/* unused harmony import specifier */ var validate;

/**
 * Convert array of 16 byte values to UUID string format of the form:
 * XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
 */

const byteToHex = [];

for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 0x100).toString(16).slice(1));
}

function unsafeStringify(arr, offset = 0) {
  // Note: Be careful editing this code!  It's been tuned for performance
  // and works in ways you may not expect. See https://github.com/uuidjs/uuid/pull/434
  return byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + '-' + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + '-' + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + '-' + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + '-' + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]];
}

function stringify(arr, offset = 0) {
  const uuid = unsafeStringify(arr, offset); // Consistency check for valid UUID.  If this throws, it's likely due to one
  // of the following:
  // - One or more input array values don't map to a hex octet (leading to
  // "undefined" in the uuid)
  // - Invalid input values for the RFC `version` or `variant` fields

  if (!validate(uuid)) {
    throw TypeError('Stringified UUID is invalid');
  }

  return uuid;
}

/* harmony default export */ const esm_browser_stringify = ((/* unused pure expression or super */ null && (stringify)));
;// ../../node_modules/uuid/dist/esm-browser/v4.js




function v4(options, buf, offset) {
  if (esm_browser_native.randomUUID && !buf && !options) {
    return esm_browser_native.randomUUID();
  }

  options = options || {};
  const rnds = options.random || (options.rng || rng)(); // Per 4.4, set bits for version and `clock_seq_hi_and_reserved`

  rnds[6] = rnds[6] & 0x0f | 0x40;
  rnds[8] = rnds[8] & 0x3f | 0x80; // Copy bytes to buffer, if provided

  if (buf) {
    offset = offset || 0;

    for (let i = 0; i < 16; ++i) {
      buf[offset + i] = rnds[i];
    }

    return buf;
  }

  return unsafeStringify(rnds);
}

/* harmony default export */ const esm_browser_v4 = (v4);
;// ../../node_modules/@eyeo/snippets/webext/main.mjs
/*!
 * This file is part of eyeo's Anti-Circumvention Snippets module (@eyeo/snippets),
 * Copyright (C) 2006-present eyeo GmbH
 * 
 * @eyeo/snippets is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 * 
 * @eyeo/snippets is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 * 
 * You should have received a copy of the GNU General Public License
 * along with @eyeo/snippets.  If not, see <http://www.gnu.org/licenses/>.
 */
let currentEnvironment = {initial: true};
const callback = (environment, ...filters) => {
const e=Proxy,{apply:t,bind:n,call:r}=Function,o=r.bind(t),s=r.bind(n),i=r.bind(r),a={get:(e,t)=>s(r,e[t])},c=t=>new e(t,a),l=(t,n)=>new e(t,{apply:(e,t,r)=>o(n,t,r)}),u={get:(e,t)=>s(e[t],e)},f=t=>new e(t,u),{assign:d,defineProperties:p,freeze:h,getOwnPropertyDescriptor:y,getOwnPropertyDescriptors:g,getPrototypeOf:m}=f(Object),{hasOwnProperty:w}=c({}),{species:v}=Symbol,b={get(e,t){const n=e[t];class r extends n{}const o=g(n.prototype);delete o.constructor,h(p(r.prototype,o));const s=g(n);return delete s.length,delete s.prototype,s[v]={value:r},h(p(r,s))}},E=t=>new e(t,b);"undefined"!=typeof currentEnvironment&&currentEnvironment.initial&&"undefined"!=typeof environment&&(currentEnvironment=environment);const $=()=>"undefined"!=typeof currentEnvironment?currentEnvironment:"undefined"!=typeof environment?environment:{};"undefined"==typeof globalThis&&(window.globalThis=window);const{apply:S,ownKeys:R}=f(Reflect),x=$(),P="world"in x,k=P&&"ISOLATED"===x.world,O=P&&"MAIN"===x.world,T="object"==typeof chrome&&!!chrome.runtime,j="object"==typeof browser&&!!browser.runtime,A=!O&&(k||T||j),L=e=>A?e:N(e,F(e)),{create:N,defineProperties:I,defineProperty:M,freeze:C,getOwnPropertyDescriptor:D,getOwnPropertyDescriptors:F}=f(Object),q=f(globalThis),H=A?globalThis:E(globalThis),{Map:W,RegExp:J,Set:_,WeakMap:B,WeakSet:U}=H,V=(e,t,n=null)=>{const r=R(t);for(const o of R(e)){if(r.includes(o))continue;const s=D(e,o);if(n&&"value"in s){const{value:e}=s;"function"==typeof e&&(s.value=n(e))}M(t,o,s)}},z=e=>{const t=H[e];class n extends t{}const{toString:r,valueOf:o}=t.prototype;I(n.prototype,{toString:{value:r},valueOf:{value:o}});const s=e.toLowerCase(),i=e=>function(){const t=S(e,this,arguments);return typeof t===s?new n(t):t};return V(t,n,i),V(t.prototype,n.prototype,i),n},X=C({frozen:new B,hidden:new U,iframePropertiesToAbort:{read:new _,write:new _},abortedIframes:new B}),G=new J("^[A-Z]"),Q=A&&(T&&chrome||j&&browser)||void 0;var K=new Proxy(new W([["chrome",Q],["browser",Q],["isExtensionContext",A],["variables",X],["console",L(console)],["document",globalThis.document],["JSON",L(JSON)],["Map",W],["Math",L(Math)],["Number",A?Number:z("Number")],["RegExp",J],["Set",_],["String",A?String:z("String")],["WeakMap",B],["WeakSet",U],["MouseEvent",MouseEvent]]),{get(e,t){if(e.has(t))return e.get(t);let n=globalThis[t];return"function"==typeof n&&(n=(G.test(t)?H:q)[t]),e.set(t,n),n},has:(e,t)=>e.has(t)});const Y={WeakSet:WeakSet,WeakMap:WeakMap,WeakValue:class{has(){return!1}set(){}}},{apply:Z}=Reflect;const{Map:ee,WeakMap:te,WeakSet:ne,setTimeout:re}=K;let oe=!0,se=e=>{e.clear(),oe=!oe};var ie=function(e){const{WeakSet:t,WeakMap:n,WeakValue:r}=this||Y,o=new t,s=new n,i=new r;return function(t){if(o.has(t))return t;if(s.has(t))return s.get(t);if(i.has(t))return i.get(t);const n=Z(e,this,arguments);return o.add(n),n!==t&&("object"==typeof t&&t?s:i).set(t,n),n}}.bind({WeakMap:te,WeakSet:ne,WeakValue:class extends ee{set(e,t){return oe&&(oe=!oe,re(se,0,this)),super.set(e,t)}}});const{concat:ae,includes:ce,join:le,reduce:ue,unshift:fe}=c([]),de=E(globalThis),{Map:pe,WeakMap:he}=de,ye=new pe,ge=t=>{const n=(e=>{const t=[];let n=e;for(;n;){if(ye.has(n))fe(t,ye.get(n));else{const e=g(n);ye.set(n,e),fe(t,e)}n=m(n)}return fe(t,{}),o(d,null,t)})("function"==typeof t?t.prototype:t),r={get(e,t){if(t in n){const{value:r,get:o}=n[t];if(o)return i(o,e);if("function"==typeof r)return s(r,e)}return e[t]},set(e,t,r){if(t in n){const{set:o}=n[t];if(o)return i(o,e,r),!0}return e[t]=r,!0}};return t=>new e(t,r)},{isExtensionContext:me,Array:we,Number:ve,String:be,Object:Ee}=K,{isArray:$e}=we,{getOwnPropertyDescriptor:Se,setPrototypeOf:Re}=Ee,{toString:xe}=Ee.prototype,{slice:Pe}=be.prototype,{get:ke}=Se(Node.prototype,"nodeType"),Oe=me?{}:{Attr:ge(Attr),CanvasRenderingContext2D:ge(CanvasRenderingContext2D),CSSStyleDeclaration:ge(CSSStyleDeclaration),Document:ge(Document),Element:ge(Element),HTMLCanvasElement:ge(HTMLCanvasElement),HTMLElement:ge(HTMLElement),HTMLImageElement:ge(HTMLImageElement),HTMLScriptElement:ge(HTMLScriptElement),MutationRecord:ge(MutationRecord),Node:ge(Node),ShadowRoot:ge(ShadowRoot),get CSS2Properties(){return Oe.CSSStyleDeclaration}},Te=(e,t)=>{if("Element"!==t&&t in Oe)return Oe[t](e);if($e(e))return Re(e,we.prototype);const n=(e=>i(Pe,i(xe,e),8,-1))(e);if(n in Oe)return Oe[n](e);if(n in K)return Re(e,K[n].prototype);if("nodeType"in e)switch(i(ke,e)){case 1:if(!(t in Oe))throw new Error("unknown hint "+t);return Oe[t](e);case 2:return Oe.Attr(e);case 3:return Oe.Node(e);case 9:return Oe.Document(e)}throw new Error("unknown brand "+n)};var je=me?e=>e===window||e===globalThis?K:e:ie(((e,t="Element")=>{if(e===window||e===globalThis)return K;switch(typeof e){case"object":return e&&Te(e,t);case"string":return new be(e);case"number":return new ve(e);default:throw new Error("unsupported value")}}));const Ae={get(e,t){const n=e;for(;!w(e,t);)e=m(e);const{get:r,set:s}=y(e,t);return function(){return arguments.length?o(s,n,arguments):i(r,n)}}},Le=t=>new e(t,Ae);let{Array:Ne,document:Ie,JSON:Me,Math:Ce,Object:De,RegExp:Fe,Set:qe}=je(window);function He(e,t){const n="/"===e[0]?je(e).lastIndexOf("/"):0;if(n>0){const r=je(e).slice(1,n),o=je(e).slice(n+1);try{return new Fe(r,o)}catch(e){t&&t("warn",`malformed regex /${r}/${o} (${e.message}), treating pattern as literal text`)}}return new Fe(je(e).replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&"))}function We(e,t){return e.lastIndex=0,je(e).test(t)}function Je(e,t){const n=He(e,t),r=je(n.flags).includes("g")?n.flags:n.flags+"g";return new Fe(n.source,r)}function _e(e,t){const n=[],r=e?je(e).trim().split(/\s+/):[];t&&t("info",`Needle tokens: '${r.join("', '")}'`);for(const e of r)if(e)if(je(e).startsWith("url:")){const r=je(e).slice(4).toString();if(!r){t&&t("warn","empty 'url:' token in needle, ignoring it");continue}n.push({target:"url",re:He(r,t)})}else n.push({target:"body",re:He(e,t)});return({body:e,url:t})=>{for(const{target:r,re:o}of n){const n="url"===r?t:e;if(null==n||!We(o,n))return!1}return!0}}function Be(e){try{return Me.parse(e)}catch(t){return e}}function Ue(e,t,n){let r=e[t];return Ne.isArray(r)?(Ne.isArray(n)?e[t]=je(r).concat(n):je(r).push(n),!0):"object"!=typeof r||null===r||"object"!=typeof n||null===n||Ne.isArray(n)?"string"!=typeof r||"string"!=typeof n&&"number"!=typeof n?(e[t]=n,!1):(e[t]=r+je(n).toString(),!0):(De.assign(r,n),!0)}function Ve(e){const t={},n=new qe;je(e).forEach((({parent:e,key:r})=>{Ne.isArray(e)?(e[r]=t,n.add(e)):delete e[r]})),n.forEach((e=>{for(let n=e.length-1;n>=0;n--)e[n]===t&&je(e).splice(n,1)}))}function ze(e){const t=$();if("function"==typeof t.sendSnippetHitEvent)try{t.sendSnippetHitEvent(e,Ie.location.hostname)}catch(e){}}function Xe(){return je(Ce.floor(2116316160*Ce.random()+60466176)).toString(36)}function Ge(e){return je(Ne.from(e)).map((e=>`'${e}'`)).join(" ")}let{Math:Qe,setInterval:Ke,performance:Ye}=je(window);const Ze={mark(){},end(){},toString:()=>"{mark(){},end(){}}"};let et=!0;function tt(e,t=10){if(et)return Ze;function n(){let e=je([]);for(let{name:t,duration:n}of Ye.getEntriesByType("measure"))e.push({name:t,duration:n});e.length&&Ye.clearMeasures()}return tt[e]||(tt[e]=Ke(n,Qe.round(6e4/Qe.min(60,t)))),{mark(){Ye.mark(e)},end(t=!1){Ye.measure(e,e);const r=Ye.getEntriesByName(e,"measure"),o=r.length>0?r[r.length-1]:null;console.log("PROFILER:",o),Ye.clearMarks(e),t&&(clearInterval(tt[e]),delete tt[e],n())}}}let nt=!1,rt=null;function ot(){return nt}const{console:st}=je(window),it=()=>{};function at(...e){let{mark:t,end:n}=tt("log");if(ot()){const t=["%c DEBUG","font-weight: bold;"],n=e.indexOf("error"),r=e.indexOf("warn"),o=e.indexOf("success"),s=e.indexOf("info");-1!==n?(t[0]+=" - ERROR",t[1]+="color: red; border:2px solid red",je(e).splice(n,1)):-1!==r?(t[0]+=" - WARNING",t[1]+="color: orange; border:2px solid orange ",je(e).splice(r,1)):-1!==o?(t[0]+=" - SUCCESS",t[1]+="color: green; border:2px solid green",je(e).splice(o,1)):-1!==s&&(t[1]+="color: black;",je(e).splice(s,1)),je(e).unshift(...t);const i=rt;if(i){if(!je(e).some((e=>We(i,e))))return}}t(),st.log(...e),n()}function ct(e){return s(ot()?at:it,null,e)}const{Function:lt,Object:ut,WeakMap:ft,WeakSet:dt}=je(window);let pt=!1;const ht=new ft,yt=new dt;function gt(){const{toString:e}=lt.prototype,t=l(e,(function(){const t=ht.get(this);return o(e,void 0!==t?t:this,arguments)}));ut.defineProperty(window.Function.prototype,"toString",{value:t}),ht.set(t,e),pt=!0}function mt(e,t){pt||gt();const n=ht.get(t);ht.set(e,void 0===n?t:n)}let{parseFloat:wt,variables:vt,clearTimeout:bt,fetch:Et,setTimeout:$t,Array:St,Error:Rt,Map:xt,Object:Pt,ReferenceError:kt,Set:Ot,WeakMap:Tt}=je(window),{onerror:jt}=Le(window),At=Node.prototype,Lt=Element.prototype,Nt=null;function It(e,t,n,r=!0){let o=je(t),s=o.indexOf(".");if(-1==s){let o=Pt.getOwnPropertyDescriptor(e,t);if(o&&!o.configurable)return;let s=Pt.assign({},n,{configurable:r});if(!o&&!s.get&&s.set){let n=e[t];s.get=()=>n}return void Pt.defineProperty(e,t,s)}let i=o.slice(0,s).toString();t=o.slice(s+1).toString();let a=e[i];!a||"object"!=typeof a&&"function"!=typeof a||It(a,t,n,r);let c=Pt.getOwnPropertyDescriptor(e,i);if(c&&!c.configurable)return;Nt||(Nt=new Tt),Nt.has(e)||Nt.set(e,new xt);let l=Nt.get(e);if(l.has(i))return void l.get(i).set(t,n);let u=new xt([[t,n]]);l.set(i,u),Pt.defineProperty(e,i,{get:()=>a,set(e){if(a=e,a&&("object"==typeof a||"function"==typeof a))for(let[e,t]of u)It(a,e,t,r)},configurable:r})}function Mt(e){let t=jt();jt(((...n)=>{let r=n.length&&n[0];return!("string"!=typeof r||!je(r).includes(e))||("function"==typeof t?o(t,this,n):void 0)}))}function Ct(e,t,n,r="",o=!0){let s=ct(e);if(!n)return void s("error","no property to abort on read");let i=Xe(),a=!1;s("info",`aborting on ${n} access`),It(t,n,{get:function(){throw s("success",`${n} access aborted`,`\nFILTER: ${e} ${r}`),a||(a=!0,ze(`${e} ${r}`)),new kt(i)},set(){}},o),Mt(i)}function Dt(e,t,n,r="",o=!0){let s=ct(e);if(!n)return void s("error","no property to abort on write");let i=Xe(),a=!1;s("info",`aborting when setting ${n}`),It(t,n,{set:function(){throw s("success",`setting ${n} aborted`,`\nFILTER: ${e} ${r}`),a||(a=!0,ze(`${e} ${r}`)),new kt(i)}},o),Mt(i)}function Ft(e,t=!1,n=!1){let r=vt.abortedIframes,s=vt.iframePropertiesToAbort;const a=Ge(e);for(let o of St.from(window.frames))if(r.has(o))for(let s of e)t&&r.get(o).read.add({property:s,formattedProperties:a}),n&&r.get(o).write.add({property:s,formattedProperties:a});for(let r of e)t&&s.read.add({property:r,formattedProperties:a}),n&&s.write.add({property:r,formattedProperties:a});function c(){for(let e of St.from(window.frames)){r.has(e)||r.set(e,{read:new Ot(s.read),write:new Ot(s.write)});let t=r.get(e).read;if(t.size>0){let n=St.from(t);t.clear();for(let{property:t,formattedProperties:r}of n)Ct("abort-on-iframe-property-read",e,t,r)}let n=r.get(e).write;if(n.size>0){let t=St.from(n);n.clear();for(let{property:n,formattedProperties:r}of t)Dt("abort-on-iframe-property-write",e,n,r)}}}c(),r.has(document)||(r.set(document,!0),function(e){let t;function n(e,t){for(let n of t){It(e,n,r(e,n))}}function r(t,n){let r=t[n],s=function(...t){let n;return n=o(r,this,t),e&&e(),n};return mt(s,r),{get:()=>s}}function s(t,n){let r=Pt.getOwnPropertyDescriptor(t,n),{set:o}=r||{};return{set(t){let n;return n=i(o,this,t),e&&e(),n}}}n(At,["appendChild","insertBefore","replaceChild"]),n(Lt,["append","prepend","replaceWith","after","before","insertAdjacentElement","insertAdjacentHTML"]),t=s(Lt,"innerHTML"),It(Lt,"innerHTML",t),t=s(Lt,"outerHTML"),It(Lt,"outerHTML",t)}(c))}let{Object:qt}=window;function Ht(e,t){if(!(e instanceof qt))return;let n=e,r=je(t).split(".");if(0===r.length)return;for(let e=0;e<r.length-1;e++){let t=r[e];if(!w(n,t))return;if(n=n[t],!(n instanceof qt))return}let o=r[r.length-1];return w(n,o)?[n,o]:void 0}const Wt=je(/^\d+$/);function Jt(e){switch(e){case"false":return!1;case"true":return!0;case"falseStr":return"false";case"trueStr":return"true";case"null":return null;case"noopFunc":return()=>{};case"trueFunc":return()=>!0;case"falseFunc":return()=>!1;case"emptyArray":return[];case"emptyObj":return{};case"undefined":return;case"":return e;default:return Wt.test(e)?wt(e):e}}function _t(e,t){if(!e||!e.length)return!0;const n=Xe(),r=new Rt(n),o=new URL(self.location.href);o.hash="";const s=/(.*?@)?(\S+)(:\d+):\d+\)?$/,i=[];for(let e of r.stack.split(/[\n\r]+/)){if(je(e).includes(n))continue;e=je(e).trim();const t=je(s).exec(e);if(null===t)continue;let r=t[2];je(r).startsWith("(")&&(r=je(r).slice(1)),r===o.href?r="inlineScript":je(r).startsWith("<anonymous>")&&(r="injectedScript");let a=t[1]?je(t[1]).slice(0,-1):je(e).slice(0,je(t).index).trim();je(a).startsWith("at")&&(a=je(a).slice(2).trim());let c=t[3];je(i).push(" "+`${a} ${r}${c}:1`.trim())}i[0]="stackDepth:"+(i.length-1);const a=je(i).join("\n");for(let n of e){if(We(He(n,t),a))return t("info",`Found needle in stack trace: ${n}`),!0}return t("info",`Stack trace does not match any needle. Stack trace: ${a}`),!1}new xt;let{HTMLScriptElement:Bt,Object:Ut,ReferenceError:Vt}=je(window),zt=Ut.getPrototypeOf(Bt);const{Error:Xt,Object:Gt,Array:Qt,Map:Kt}=je(window);let Yt=null;const Zt=new Set;function en(e){Zt.has(e)||(Zt.add(e),ze(e))}function tn(e,t,n){let r=e;for(const e of n){if(!r||!w(r,e))return!1;r=r[e]}if("string"==typeof r||"number"==typeof r){return We(t,r.toString())}return!1}const{Array:nn,Blob:rn,Error:on,Object:sn,Reflect:an}=je(window),cn=[],ln=new Set;let{Error:un,URL:fn}=je(window),{cookie:dn}=Le(document);const{Map:pn,Object:hn,Reflect:yn,WeakMap:gn}=je(window),mn=window.EventTarget.prototype.addEventListener,wn=window.EventTarget.prototype.removeEventListener,vn=new gn;let bn=[];const En=new Set;function $n(e){En.has(e)||(En.add(e),ze(e))}let{console:Sn,document:Rn,getComputedStyle:xn,isExtensionContext:Pn,variables:kn,Array:On,MutationObserver:Tn,Object:jn,DOMMatrix:An,XPathEvaluator:Ln,XPathExpression:Nn,XPathResult:In}=je(window);const{querySelectorAll:Mn}=Rn,Cn=Mn&&s(Mn,Rn);function Dn(e,t=!1){return Hn(e,Cn.bind(Rn),Rn,t)}function Fn(e,t,n,r){const o=t.getAttribute("xlink:href")||t.getAttribute("href");if(o){const i=Cn(o)[0];if(!i&&ot())return Sn.log("No elements found matching",o),!1;if(!(s=e)||0===s.length||s.every((e=>""===e.trim()))){const e=r.length>0?r:[];return n.push({element:i,rootParents:[...e,t]}),!1}const a=i.querySelectorAll.bind(i);return{nextBoundElement:i,nestedSelectorsString:e.join("^^"),next$$:a}}var s}function qn(e,t){const n=function(e,t=!1){try{const n=navigator.userAgent.includes("Firefox")?e.openOrClosedShadowRoot:browser.dom.openOrClosedShadowRoot(e);return null===n&&ot()&&!t&&Sn.log("Shadow root not found or not added in element yet",e),n}catch(n){return ot()&&!t&&Sn.log("Error while accessing shadow root",e,n),null}}(t);if(n){const{querySelectorAll:r}=n,o=r&&s(r,n).bind(n);return{nextBoundElement:t,nestedSelectorsString:":host "+e.join("^^"),next$$:o}}return!1}function Hn(e,t,n,r,o=[]){if(e.includes("^^")){const[s,i,...a]=e.split("^^");let c,l;switch(i){case"svg":l=Fn;break;case"sh":l=qn;break;default:return ot()&&Sn.log(i," is not supported. Supported commands are: \n^^sh^^\n^^svg^^"),[]}c=""===s.trim()?[n]:t(s);const u=[];for(const e of c){const t=l(a,e,u,o);if(!t)continue;const{next$$:n,nestedSelectorsString:s,nextBoundElement:i}=t,c=Hn(s,n,i,r,[...o,e]);c&&u.push(...c)}return u}const s=t(e);return r?[...s].map((e=>({element:e,rootParents:o.length>0?o:[]}))):s}const{assign:Wn,setPrototypeOf:Jn}=jn;class _n extends Nn{evaluate(...e){return Jn(o(super.evaluate,this,e),In.prototype)}}class Bn extends Ln{createExpression(...e){return Jn(o(super.createExpression,this,e),_n.prototype)}}function Un(e){if(kn.hidden.has(e))return!1;!function(e){Pn&&"function"==typeof checkElement&&checkElement(e)}(e),kn.hidden.add(e);let{style:t}=je(e),n=je(t,"CSSStyleDeclaration"),r=je([]);const o=$();let{debugCSSProperties:s}=o;for(let[e,t]of s||[["display","none"]])n.setProperty(e,t,"important"),r.push([e,n.getPropertyValue(e)]);return new Tn((()=>{for(let[e,t]of r){let r=n.getPropertyValue(e),o=n.getPropertyPriority(e);r==t&&"important"==o||n.setProperty(e,t,"important")}})).observe(e,{attributes:!0,attributeFilter:["style"]}),!0}function Vn(e){let t=e;if(t.startsWith("xpath(")&&t.endsWith(")")){let t=function(e){let t=e;if(t.startsWith("xpath(")&&t.endsWith(")")){let e=t.slice(6,-1),n=(new Bn).createExpression(e,null),r=In.ORDERED_NODE_SNAPSHOT_TYPE;return e=>{if(!e)return;let t=n.evaluate(Rn,r,null),{snapshotLength:o}=t;for(let n=0;n<o;n++)e(t.snapshotItem(n))}}return t=>Dn(e).forEach(t)}(e);return()=>{let e=je([]);return t((t=>e.push(t))),e}}return()=>On.from(Dn(e))}let{ELEMENT_NODE:zn,TEXT_NODE:Xn,prototype:Gn}=Node,{prototype:Qn}=Element,{prototype:Kn}=HTMLElement,{console:Yn,variables:Zn,DOMParser:er,Error:tr,MutationObserver:nr,Object:rr,ReferenceError:or}=je(window),{getOwnPropertyDescriptor:sr}=rr;const{CanvasRenderingContext2D:ir,document:ar,Map:cr,MutationObserver:lr,Object:ur,requestAnimationFrame:fr,Set:dr,WeakMap:pr,WeakSet:hr}=je(window);let yr,gr=new pr,mr=new hr,wr=new dr,vr=new hr;const br=new dr;let Er=!1,$r=!1,Sr=!1,Rr=new dr;function xr(e,t){mr.add(e),gr.delete(e);const n=je(e).closest(t.selector);if(n&&!vr.has(n)){Un(n),vr.add(n),ct("hide-if-canvas-contains")("success","Matched: ",n,`\nFILTER: hide-if-canvas-contains ${t.formattedArguments}`);const e="hide-if-canvas-contains "+t.formattedArguments;br.has(e)||(br.add(e),ze(e))}else!function(e,t){wr.add({canvasElement:e,rule:t})}(e,t)}function Pr(e){Er&&e&&!mr.has(e)&&(Rr.add(e),Sr||(Sr=!0,fr(kr)))}function kr(){Sr=!1;const e=Rr;Rr=new dr;const t=ct("hide-if-canvas-contains");for(const n of e){if(mr.has(n))continue;let e=null,r=!1;for(const[o,s]of yr)if("data"===s.mode&&je(n).closest(s.selector)&&!r){if(null===e)try{e=je(n).toDataURL().toString()}catch(e){t("info","Could not read canvas data URL:",e.message),r=!0;continue}We(o,e)&&xr(n,s)}}}let{Array:Or,Error:Tr,Map:jr,parseInt:Ar}=je(window);const{Map:Lr,MutationObserver:Nr,Object:Ir,Set:Mr,WeakSet:Cr}=je(window);let Dr=Element.prototype,{attachShadow:Fr}=Dr,qr=new Cr,Hr=new Lr;const Wr=new Mr;let Jr=null;const{Error:_r,Object:Br,Array:Ur,parseFloat:Vr,isNaN:zr}=je(window);class Xr{constructor(e){if("string"!=typeof e)throw new _r("JSONPath: query must be a string");if(!e.length)throw new _r("JSONPath: query must be a non-empty string");this._steps=this._tokenize(e)}_tokenize(e){e=je(e);const t=new Ur;let n=0;for("$"===e[0].toString()&&(n=1);n<e.length;){let r=!1;if(e.startsWith("..",n)?(r=!0,n+=2):"."===e[n].toString()&&n++,"["===e[n].toString()){const o=e.indexOf("]",n);if(-1===o)throw new _r(`JSONPath: unclosed bracket in query "${e}"`);const s=e.slice(n+1,o);if(!s.length)throw new _r(`JSONPath: empty bracket notation in query "${e}"`);s.startsWith("?(")?t.push({type:"filter",key:"?",filter:this._parseFilter(s),recursive:r}):t.push({type:"direct",key:s.replace(/['"]/g,"").toString(),recursive:r}),n=o+1}else{const o=e.slice(n).search(/[.[]/),s=-1===o?e.slice(n).toString():e.slice(n,n+o).toString();if(!s&&!r)throw new _r(`JSONPath: trailing dot with no property name in query "${e}"`);(s||r)&&t.push({type:"direct",key:s||"*",recursive:r}),n+=s.length}}return t}_parseFilter(e){const t=(e=je(e)).match(/(?:[@.]?)([\w]+(?:\.[\w]+)*)\s*([!=^$*]=|[<>]=?)\s*(?:['"](.+?)['"]|([\w.+-]+))\)/);if(!t)throw new _r(`JSONPath: invalid filter expression "${e}"`);return{property:t[1],operator:t[2],target:null!=t[3]?t[3]:t[4]}}evaluate(e){if(!e||"object"!=typeof e)throw new _r("JSONPath: evaluate() requires an object or array");let t=je([{parent:{root:e},key:"root"}]);for(const e of this._steps){const n=[];for(const{parent:r,key:o}of t){const t=r[o];t&&"object"==typeof t&&(e.recursive?this._deepSearch(t,e,n):this._match(t,e,n))}t=n}return t}_match(e,t,n){const r="*"===t.key||"?"===t.key?Br.keys(e):[t.key];for(const o of r)if(w(e,o)){if("?"===t.key&&!this._test(e[o],t.filter))continue;n.push({parent:e,key:o})}}_deepSearch(e,t,n,r=1e4){if(this._match(e,t,n),!(r<=0))for(const o of Br.keys(e))e[o]&&"object"==typeof e[o]&&this._deepSearch(e[o],t,n,r-1)}_test(e,t){if(!t||!e)return!1;let n=e;for(const e of je(t.property).split(".")){if(null==n||"object"!=typeof n)return!1;n=n[e]}const r=je(n),o=je(t.target),s=r.toString(),i=o.toString(),a=Vr(r),c=Vr(o),l=!zr(a)&&!zr(c);switch(t.operator){case"==":return l?a===c:s===i;case"!=":return l?a!==c:s!==i;case"<":return l?a<c:s<i;case"<=":return l?a<=c:s<=i;case">":return l?a>c:s>i;case">=":return l?a>=c:s>=i;case"^=":return r.startsWith(o);case"$=":return r.endsWith(o);case"*=":return r.includes(o);default:return!1}}}const{JSON:Gr,Object:Qr,Response:Kr}=je(window),Yr=[],Zr=e=>{if(Yr.push(e),Yr.length>1)return;let{parse:t}=Gr,n=l(t,(function(e){let n=o(t,this,arguments);for(let t=0;t<Yr.length;t++)n=Yr[t](n,e);return n}));mt(n,t),Qr.defineProperty(window.JSON,"parse",{value:n});let{json:r}=Kr.prototype,s=l(r,(function(){return o(r,this,arguments).then((e=>{for(let t=0;t<Yr.length;t++)e=Yr[t](e);return e}))}));mt(s,r),Qr.defineProperty(window.Response.prototype,"json",{value:s})},{Array:eo,Error:to,Map:no,Object:ro}=je(window);let oo=null;const so=new Set;function io(e){so.has(e)||(so.add(e),ze(e))}let{Array:ao,Error:co,Map:lo,Object:uo}=je(window),fo=null;const po=new Set;function ho(e){po.has(e)||(po.add(e),ze(e))}const{Error:yo,Object:go,Map:mo}=je(window);let wo=null;const vo=new Set;function bo(e){vo.has(e)||(vo.add(e),ze(e))}function Eo(e,t,n){if(!n.length){if("string"==typeof e||"number"==typeof e){return We(t,e.toString())}return!1}let r=e;for(const e of n){if(!r||!w(r,e))return!1;r=r[e]}if("string"==typeof r||"number"==typeof r){return We(t,r.toString())}return!1}let{Error:$o}=je(window);const{Array:So,addEventListener:Ro,Error:xo,Object:Po,Reflect:ko,Set:Oo,WeakSet:To}=je(window),jo=new To,Ao=new So,Lo=new Oo,No=new Oo;let{Error:Io,Map:Mo,Object:Co,console:Do}=je(window),{toString:Fo}=Function.prototype,qo=EventTarget.prototype,{addEventListener:Ho}=qo,Wo=null;const Jo=new Set;const _o=Proxy,{toStringTag:Bo}=Symbol,{defineProperty:Uo,deleteProperty:Vo,get:zo,getOwnPropertyDescriptor:Xo,has:Go,set:Qo}=f(Reflect),{Array:Ko,Error:Yo,Map:Zo,Object:es,Set:ts,document:ns,parseFloat:rs,setTimeout:os}=je(window),ss=new Ko,is=new ts;function as(e){is.has(e)||(is.add(e),ze(e))}const cs=new ts(["closed","close","opener","frameElement","parent","top","self","window","globalThis","frames","location","document","history",Bo]);let{Array:ls,Map:us,Object:fs,parseInt:ds,Set:ps}=je(window);const hs=new us,ys=new ps,gs=new ps;let{fetch:ms,Request:ws}=je(window),vs=!1,bs=ms;const Es=[],$s=[],Ss=[],Rs=()=>{if(!vs){const e=bs;let t=l(e,((...t)=>{let[n,r]=t,s="string"==typeof n?n:n instanceof URL?n.href:n&&"string"==typeof n.url?n.url:"";if(Es.length>0&&"string"==typeof n){let e;try{e=new URL(n)}catch(t){if(!(t instanceof TypeError))throw t;e=new URL(n,je(document).location)}Es.forEach((t=>t(e))),t[0]=e.href,s=e.href}const i=t=>o(e,self,t).then((e=>{let t=e;return $s.forEach((e=>{t=e(t,{url:s})})),t})),a=e=>{let t=e;return Ss.forEach((e=>{t=e(t,{url:s})})),t};if(Ss.length>0)if(r&&"string"==typeof r.body){const e=a(r.body);e!==r.body&&(t[1]=Object.assign({},r,{body:e}))}else if(n&&"function"==typeof n.clone&&(!r||null==r.body)&&"GET"!==n.method&&"HEAD"!==n.method)return n.clone().text().then((e=>{if(!e)return i(t);const r=a(e);if(r===e)return i(t);const o=new ws(n,{body:r,referrer:n.referrer,referrerPolicy:n.referrerPolicy});return i([o,...t.slice(1)])})).catch((()=>i(t)));return i(t)}));mt(t,window.fetch),window.fetch=t,vs=!0}},xs=e=>{vs||(bs=e)};let Ps,{Error:ks,JSON:Os,Map:Ts,Set:js}=je(window);const As=new js;let Ls,{JSON:Ns,Map:Is,Object:Ms,Response:Cs,Set:Ds}=je(window);const Fs=new Ds;const{Error:qs,Object:Hs,atob:Ws,btoa:Js}=je(window);let{XMLHttpRequest:_s,WeakMap:Bs,Object:Us}=je(window),Vs=!1;const zs=[],Xs=[],Gs=new Bs,Qs=()=>{if(Vs)return;const e=class extends _s{open(e,t,...n){return Gs.set(this,{url:t}),super.open(e,t,...n)}send(e){let t=e;if("string"==typeof e&&zs.length>0){const{url:e}=Gs.get(this)||{};for(const n of zs)t=n(t,{url:e})}return super.send(t)}get response(){const e=super.response;if(0===Xs.length)return e;const t=Gs.get(this);if(void 0===t)return e;const n="string"==typeof e?e.length:void 0;if(t.lastResponseLength!==n&&(t.cachedResponse=void 0,t.lastResponseLength=n),void 0!==t.cachedResponse)return t.cachedResponse;if("string"!=typeof e)return t.cachedResponse=e;let r=e;for(const e of Xs)r=e(r,{url:t.url});return t.cachedResponse=r}get responseText(){const e=this.response;return"string"!=typeof e?super.responseText:e}};mt(e,window.XMLHttpRequest),mt(e.prototype.open,window.XMLHttpRequest.prototype.open),mt(e.prototype.send,window.XMLHttpRequest.prototype.send),mt(Us.getOwnPropertyDescriptor(e.prototype,"response").get,Us.getOwnPropertyDescriptor(window.XMLHttpRequest.prototype,"response").get),mt(Us.getOwnPropertyDescriptor(e.prototype,"responseText").get,Us.getOwnPropertyDescriptor(window.XMLHttpRequest.prototype,"responseText").get),window.XMLHttpRequest=e,Vs=!0};let Ks,{Error:Ys,JSON:Zs,Map:ei,Set:ti}=je(window);const ni=new ti;let ri,{JSON:oi,Map:si,Set:ii}=je(window);function ai(e){let t=Jt(e);return t!==e?t:Be(e)}const ci=new ii;let li,{delete:ui,has:fi}=c(URLSearchParams.prototype);const di=new Set;const{Error:pi,Object:hi,parseInt:yi,isNaN:gi}=je(window),{toString:mi}=Function.prototype,wi=window.setTimeout,vi=window.setInterval,bi={TIMEOUT:"timeout",INTERVAL:"interval",BOTH:"both"};let Ei=null;const $i=new Set;const{Array:Si,JSON:Ri,Map:xi,Object:Pi,RegExp:ki,Set:Oi,TextDecoder:Ti,TextEncoder:ji,WeakMap:Ai,WeakSet:Li,decodeURIComponent:Ni}=je(window),Ii=0,Mi=5,Ci=6,Di=7,Fi=32,qi=33,Hi=[1,4,8,25],Wi=[13,26,qi,48,60,67,73],Ji=74,_i="AOrYGslXqzWxZnMwa10HhsoG5C0a",Bi=new ki("^[A-Za-z0-9_-]{1,512}$"),Ui="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Vi=8388608,zi=128,Xi=256,Gi=8,Qi=new ki("^\\s*text/plain(?:\\s*;|\\s*$)","i"),Ki='{"/',Yi=new ki("[?&]prev_iu_szs=([^&#]*)"),Zi=new ki("[?&]sz=([^&#]*)"),ea=new ki("^(\\d+)x(\\d+)$"),ta="iframe,frame,object,embed",na=new ki("<(?:i?frame|object|embed)[\\s/>]","i"),ra=["appendChild","insertBefore","replaceChild"],oa=["after","before","replaceWith"],sa=["append","prepend","replaceChildren"],ia=["insertAdjacentElement","insertAdjacentHTML","setHTMLUnsafe"],aa=["innerHTML","outerHTML"],ca=["write","writeln"],la=["insertNode","surroundContents"],ua=["HTMLIFrameElement","HTMLFrameElement","HTMLObjectElement","HTMLEmbedElement"],fa="contentDocument",da="contentWindow",pa="getSVGDocument",ha=["url","type","redirected"],ya=["append","delete","set"],ga=0,ma=1;let wa=null;const va=new Oi;let ba=null,Ea=!1,$a="",Sa="";const Ra=new Oi;let xa=[],Pa=()=>{},ka=()=>{},Oa=()=>{};const Ta=new Li,ja=new Li,Aa=new Ai,La=new Ai,Na=new Ai,Ia=new Ai,Ma=new xi;let Ca=0;function Da(e){if(!e)return!1;for(let t=0;t<wa.length;t++)if(We(wa[t],e))return!0;return!1}function Fa(e,t){const n=t[Fi];"string"==typeof n&&n.length>0&&(Ca=n.length),(Ma.has(e)||Ma.size<Xi)&&Ma.set(e,[t[Mi],t[Ci]])}function qa(e,t){if(!je(e).startsWith('{"/'))return null;let n;try{n=Ri.parse(e)}catch(e){return null}if(!n||"object"!=typeof n||Si.isArray(n))return null;const r=Pi.keys(n);if(1!==r.length)return null;const o=r[0],s=n[o];if(!Si.isArray(s)||s.length<Ji||"html"!==s[Ii]||"number"!=typeof s[Mi]||"number"!=typeof s[Ci]||"string"!=typeof s[qi])return null;const i=s[Di];return 1===i?""===t?{unit:o,fields:s,header:e,empty:!0}:null:0===i?{unit:o,fields:s,header:e,empty:!1}:null}function Ha({unit:e,fields:t},n,r){const o=[];for(let e=0;e<t.length;e++)o[e]=null;o[Ii]="html",o[Di]=1;for(let e=0;e<Hi.length;e++)o[Hi[e]]=0;for(let e=0;e<Wi.length;e++)o[Wi[e]]=t[Wi[e]];o[Fi]=function(e){const t=$a||_i,n=Ca;if(0===n||n===t.length||"string"!=typeof e||e.length<n)return t;const r=je(e).slice(0,n).toString(),o=n%4;if(0===o)return r;if(1===o)return t;const s=je(Ui).indexOf(r[n-1]);if(s<0)return t;const i=2===o?s-s%16:s-s%4;return je(r).slice(0,n-1).toString()+Ui[i]}(t[Fi]);const s=n||Ma.get(e)||function(e,t){try{let n=e;for(let e=0;n&&e<Gi;e++){const{googletag:e}=n;if(e&&"function"==typeof e.pubads){const n=e.pubads().getSlots();let r=null;for(let e=0;e<n.length;e++)if(n[e].getAdUnitPath()===t){if(r)return null;r=n[e]}if(!r)return null;const o=r.getSizes(),s=o&&o[0];if(!s||"function"!=typeof s.getHeight||"function"!=typeof s.getWidth)return null;const i=s.getHeight(),a=s.getWidth();return"number"==typeof i&&"number"==typeof a?[i,a]:null}if(n.parent===n)break;n=n.parent}}catch(e){}return null}(r,e);return o[Mi]=s?s[0]:t[Mi],o[Ci]=s?s[1]:t[Ci],o}function Wa(e,t,n){const r=je(e).split("\n"),o=r.length;if(o<3||o%2==0||""!==r[o-1])return null;const s=[];let i=0;for(let e=0;e<o-1;e+=2){const t=qa(r[e],r[e+1]);if(!t)return null;t.empty?Fa(t.unit,t.fields):i++,s[s.length]=t}if(0===i)return null;let a=function(e){if(!e)return null;const t=je(e).match(Yi)||je(e).match(Zi);if(!t)return null;let n;try{n=Ni(t[1])}catch(e){return null}const r=[],o=je(n).split(",");for(let e=0;e<o.length;e++){const t=je(je(o[e]).split("|")[0]).match(ea);r[e]=t?[+t[2],+t[1]]:null}return r}(t);a&&a.length!==s.length&&(a=null);let c="";for(let e=0;e<s.length;e++){const t=s[e];if(t.empty)c+=t.header;else{const r=Ha(t,a&&a[e],n);c+=Ri.stringify({[t.unit]:r})}c+="\n\n"}return Pa("success",`${i} of ${s.length} slot(s) emptied`,`\nFILTER: ${Sa}`),c}function Ja(e,t,n){const r=i(ba.clone,e),s=i(ba.getReader,i(ba.body,r)),a=new Ti;let c="",l=0,u=!1;const f=()=>{try{o(ba.then,i(ba.cancel,s),[()=>{},()=>{}])}catch(e){}return null},d=()=>o(ba.then,i(ba.read,s),[({done:r,value:s})=>{if(s){if(l+=i(ba.byteLength,s),l>Vi)return f();c+=a.decode(s,{stream:!0})}if(!u){const e=function(e){const{length:t}=Ki;for(let n=0;n<t&&n<e.length;n++)if(e[n]!==Ki[n])return!1;if(e.length<=t)return null;const n=e[t];return n>="0"&&n<="9"}(c);if(!1===e||null===e&&r)return f();u=!0===e}if(!r)return d();c+=a.decode(),ka();const p=Wa(c,t,n.window),h=null===p?null:function(e,t,n,r){const s=Pi.create(null);o(ba.headersForEach,i(ba.headers,e),[(e,t)=>{s[t]=e}]);const a=s["content-length"];"string"==typeof a&&(a===`${t}`?s["content-length"]=`${(new ji).encode(n).length}`:delete s["content-length"]);const c=new r.Response(n,{status:200,statusText:i(ba.statusText,e),headers:s});return Na.set(c,{url:i(ba.url,e),type:i(ba.type,e),redirected:i(ba.redirected,e)}),Ia.set(i(ba.headers,c),i(ba.headers,e)),c}(e,l,p,n);return Oa(),h&&function(){const e=xa;xa=[];for(let t=0;t<e.length;t++)ze(e[t])}(),h}]);return d()}function _a(e,t,n){try{return!t&&Da(t=i(ba.url,e))?e:function(e){if(200!==i(ba.status,e)||i(ba.bodyUsed,e))return!1;const t=i(ba.type,e);if("cors"!==t&&"basic"!==t&&"default"!==t)return!1;if(!i(ba.body,e))return!1;const n=i(ba.headers,e),r=i(ba.headersGet,n,"content-type");if("string"!=typeof r||!We(Qi,r))return!1;const o=i(ba.headersGet,n,"content-length");return null===o||!(+o<zi)}(e)?o(ba.then,Ja(e,t,n),[t=>t||e,()=>e]):e}catch(t){return e}}function Ba(e,t,n){try{Pi.defineProperty(e,t,n)}catch(e){}}function Ua(e){const t=i(ba.windowDocument,e),n=!Ta.has(t);if(n){Ta.add(t);const{fetch:n}=e;if("function"==typeof n){const t={window:e,Response:e.Response},r=l(n,(function(...e){const r=o(n,this,e);try{const n=function(e){if("string"==typeof e)return e;if(!e||"object"!=typeof e)return"";try{return i(ba.requestUrl,e)}catch(e){}try{return i(ba.urlHref,e)}catch(e){}return""}(e[0]);return Da(n)?r:o(ba.then,r,[e=>_a(e,n,t)])}catch(e){return r}}));mt(r,n),function(e){const t=e.Response.prototype;if(ja.has(t))return;ja.add(t);for(let e=0;e<ha.length;e++){const n=ha[e],r=Pi.getOwnPropertyDescriptor(t,n);if(!r||"function"!=typeof r.get)continue;const{get:s}=r,i=l(s,(function(){const e=Na.get(this);return e?e[n]:o(s,this,arguments)}));mt(i,s),Ba(t,n,{get:i})}const{clone:n}=t;if("function"==typeof n){const e=l(n,(function(){const e=o(n,this,arguments),t=Na.get(this);return t&&(Na.set(e,t),Ia.set(i(ba.headers,e),Ia.get(i(ba.headers,this)))),e}));mt(e,n),Ba(t,"clone",{value:e})}const r=e.Headers.prototype;for(let e=0;e<ya.length;e++){const t=ya[e],n=r[t];if("function"!=typeof n)continue;const s=l(n,(function(){return o(n,Ia.get(this)||this,arguments)}));mt(s,n),Ba(r,t,{value:s})}}(e),e.fetch=r,e===window&&xs(r)}!function(e){if(e===window)return void(pt||gt());const{prototype:t}=e.Function;if(yt.has(t))return;const{toString:n}=t,r=l(n,(function(){const e=ht.get(this);return o(n,void 0!==e?e:this,arguments)}));ut.defineProperty(t,"toString",{value:r}),ht.set(r,n),yt.add(t)}(e)}return Ea&&function(e){const t=e.Node.prototype;if(ja.has(t))return;ja.add(t);const n=t=>n=>{const r=l(n,(function(...r){const s=function(e,t,n){try{const r=t?t(e):e;if(!i(ba.isConnected,r))return ga;let o=null;for(let e=0;e<n.length;e++){const t=n[e];"string"==typeof t?We(na,t)&&(o=o||{elements:[],scan:null},o.scan=r):t&&"object"==typeof t&&(o=Ga(t,o))}return o||ma}catch(e){return ga}}(this,t,r),a=o(n,this,r);return function(e,t){if(e===ga)return;try{if(e!==ma){const{elements:t,scan:n}=e;for(let e=0;e<t.length;e++)Xa(t[e]);if(n){const e=9===i(ba.nodeType,n)?n:i(ba.ownerDocument,n),t=e&&i(ba.defaultView,e);t&&Va(t)}}const n=i(ba.frameCount,t),r=Aa.get(t);e!==ma||n<=r?n!==r&&Aa.set(t,n):Va(t)}catch(e){}}(s,e),a}));return mt(r,n),r},r=n(null),s=n((e=>i(ba.rangeContainer,e))),a=e.Element.prototype,c=e.CharacterData&&e.CharacterData.prototype,u=e.Document.prototype;Qa(t,ra,"value",r),Qa(a,oa,"value",r),Qa(a,sa,"value",r),Qa(a,ia,"value",r),Qa(a,aa,"set",r),Qa(c,oa,"value",r),Qa(u,sa,"value",r),Qa(u,ca,"value",r),Qa(e.Range&&e.Range.prototype,la,"value",s);const f=e=>t=>{const n=l(t,(function(){const n=o(t,this,arguments);try{za(e?i(e,this):n)}catch(e){}return n}));return mt(n,t),n},d=f(null);for(let t=0;t<ua.length;t++){const n=e[ua[t]],r=n&&n.prototype;if(!r)continue;const o=Pi.getOwnPropertyDescriptor(r,fa);if(o&&"function"==typeof o.get){const e=f(o.get);Qa(r,[da],"get",e)}Qa(r,[fa],"get",d),Qa(r,[pa],"value",d)}}(e),n}function Va(e,t=0){let n;try{n=i(ba.frameCount,e)}catch(e){return}if(Aa.set(e,n),!(t>=Gi))for(let r=0;r<n;r++)try{const n=e[r];if(!n)continue;Ua(n),Va(n,t+1)}catch(e){}}function za(e){if(!e||Ta.has(e))return;const t=i(ba.defaultView,e);t&&Ua(t)&&Va(t,1)}function Xa(e){try{const t=i(ba.localName,e);"iframe"===t?za(i(ba.iframeDocument,e)):"frame"===t?za(i(ba.frameDocument,e)):"object"===t?za(i(ba.objectDocument,e)):"embed"===t&&za(i(ba.embedDocument,e))}catch(e){}}function Ga(e,t){let n;try{n=i(ba.nodeType,e)}catch(e){return t}const r=1===n;if(!r&&11!==n)return t;if(r){const n=i(ba.localName,e);"iframe"!==n&&"frame"!==n&&"object"!==n&&"embed"!==n||((t=t||{elements:[],scan:null}).elements[t.elements.length]=e)}const o=r?ba.elementQuery:ba.fragmentQuery;if(null===i(o,e,ta))return t;const s=r?ba.elementQueryAll:ba.fragmentQueryAll,a=i(s,e,ta),c=i(ba.nodeListLength,a);t=t||{elements:[],scan:null};for(let e=0;e<c;e++)t.elements[t.elements.length]=a[e];return t}function Qa(e,t,n,r){if(e)for(let o=0;o<t.length;o++){const s=t[o],a=Pi.getOwnPropertyDescriptor(e,s);if(a)if("function"==typeof a[n])Ba(e,s,{[n]:r(a[n])});else if("value"===n&&"function"==typeof a.get){const{get:t}=a;Ba(e,s,{get(){const e=i(t,this);if("function"!=typeof e)return e;let n=La.get(e);return n||(n=r(e),La.set(e,n)),n}})}}}const{Array:Ka,Date:Ya,Object:Za,Set:ec,WeakSet:tc,document:nc,parseInt:rc,window:oc}=je(window);let sc=!1;const ic="param_first",ac="param_second",cc="pyv",lc="client_screen",uc="ad_type",fc="none",dc={[ic]:ac,[ac]:cc,[cc]:lc,[lc]:uc},pc="eAFgAQ",hc="8AUB",yc="CHANNEL",gc=["playerErrorMessageRenderer","UNPLAYABLE"],mc=["AGE_CHECK_REQUIRED","AGE_VERIFICATION_REQUIRED","CONTENT_CHECK_REQUIRED","LOGIN_REQUIRED"],wc=e=>"string"==typeof e&&-1!==mc.indexOf(e),vc=["gate","preview","shorts"];function bc(e){if("string"!=typeof e||0===e.length)return"homepage";let t=e;const n=t.indexOf("?");-1!==n&&(t=t.slice(0,n));const r=t.indexOf("#");-1!==r&&(t=t.slice(0,r));const o=t.indexOf("://");-1!==o&&(t=t.slice(o+3));const s=t.indexOf("/");if(-1===s)return"homepage";const i=/^\/([^/]+)/.exec(t.slice(s));return i?i[1].toLowerCase():"homepage"}const{Date:Ec,MutationObserver:$c,Set:Sc,document:Rc,parseInt:xc,setTimeout:Pc,window:kc}=je(window);let Oc=!1;function Tc(e,t){if(null==e)return;const n=e[t];if("function"==typeof n)try{return n.call(e)}catch(e){return}}function jc(e,t){const n=function(e){if("string"!=typeof e||0===e.length)return"";let t=e;const n=t.indexOf("?");-1!==n&&(t=t.slice(0,n));const r=t.indexOf("#");-1!==r&&(t=t.slice(0,r));const o=t.indexOf("://");-1!==o&&(t=t.slice(o+3));const s=t.indexOf("/");if(-1===s)return"";const i=t.slice(s),a=/^\/([^/]+)/.exec(i);return a?a[1].toLowerCase():""}(e);for(let e=0;e<t.deny.length;e++)if(t.deny[e]===n)return!1;if(0===t.allow.length)return!0;for(let e=0;e<t.allow.length;e++)if(t.allow[e]===n)return!0;return!1}const Ac={"abort-current-inline-script":function(e,t=null){const n=Ge(arguments),r=ct("abort-current-inline-script"),{mark:o,end:s}=tt("abort-current-inline-script"),a=t?He(t,r):null,c=Xe(),l=je(document).currentScript;let u=!1,f=window;const d=je(e).split("."),p=je(d).pop();for(let e of je(d))if(f=f[e],!f||"object"!=typeof f&&"function"!=typeof f)return void r("warn",d," is not found");const{get:h,set:y}=Ut.getOwnPropertyDescriptor(f,p)||{};let g=f[p];void 0===g&&r("warn","The property",p,"doesn't exist yet. Check typos.");const m=()=>{const e=je(document).currentScript;if(e instanceof zt&&""==je(e,"HTMLScriptElement").src&&e!=l&&(!a||We(a,je(e).textContent)))throw r("success",d," is aborted \n",e,"\nFILTER: abort-current-inline-script",n),u||(u=!0,ze("abort-current-inline-script "+n)),new Vt(c)},w={get(){return m(),h?i(h,this):g},set(e){m(),y?i(y,this,e):g=e}};o(),It(f,p,w),s(),Mt(c)},"abort-on-iframe-property-read":function(...e){const{mark:t,end:n}=tt("abort-on-iframe-property-read");t(),Ft(e,!0,!1),n()},"abort-on-iframe-property-write":function(...e){const{mark:t,end:n}=tt("abort-on-iframe-property-write");t(),Ft(e,!1,!0),n()},"abort-on-property-read":function(e,t){const n=!("false"===t),r=Ge(arguments),{mark:o,end:s}=tt("abort-on-property-read");o(),Ct("abort-on-property-read",window,e,r,n),s()},"abort-on-property-write":function(e,t){const n=Ge(arguments),{mark:r,end:o}=tt("abort-on-property-write"),s=!("false"===t);r(),Dt("abort-on-property-write",window,e,n,s),o()},"array-override":function(e,t,n="false",r,s){if(!e)throw new Xt("[array-override snippet]: Missing method to override.");if(!t)throw new Xt("[array-override snippet]: Missing needle.");Yt||(Yt=new Kt);let i=ct("array-override");const{mark:a,end:c}=tt("array-override"),u=Ge(arguments);if("push"!==e||Yt.has("push"))if("includes"!==e||Yt.has("includes")){if("forEach"===e&&!Yt.has("forEach")){a();const{forEach:e}=Qt.prototype;Yt.set("forEach",je([]));let t=l(e,(function(t,n){const r=Yt.get("forEach");return o(e,this,[function(e,s,a){for(const{needleRegex:t,pathSegments:n,stackNeedles:o,formattedArgs:s}of r)if(n.length||"string"!=typeof e&&"number"!=typeof e){if(n.length&&"object"==typeof e&&null!==e&&tn(e,t,n)&&_t(o,i))return i("success",`Array.forEach skipped callback for object containing needle: ${t}\nFILTER: array-override ${s}`),void en("array-override "+s)}else{const n=e.toString();if(n.match&&n.match(t)&&_t(o,i))return i("success",`Array.forEach skipped callback for item matching needle: ${t}\nFILTER: array-override ${s}`),void en("array-override "+s)}return o(t,n||this,[e,s,a])},n])}));mt(t,e),Gt.defineProperty(window.Array.prototype,"forEach",{value:t}),i("info","Wrapped Array.prototype.forEach"),c()}}else{a();const{includes:e}=Qt.prototype;Yt.set("includes",je([]));let t=l(e,(function(t){const n=Yt.get("includes");for(const{needleRegex:e,retVal:r,pathSegments:o,stackNeedles:s,formattedArgs:a}of n)if(o.length||"string"!=typeof t&&"number"!=typeof t){if(o.length&&"object"==typeof t&&null!==t&&tn(t,e,o)&&_t(s,i))return i("success",`Array.includes returned ${r} for object containing ${e}\nFILTER: array-override ${a}`),en("array-override "+a),r}else if(t.toString().match&&t.toString().match(e)&&_t(s,i))return i("success",`Array.includes returned ${r} for ${e}\nFILTER: array-override ${a}`),en("array-override "+a),r;return o(e,this,arguments)}));mt(t,e),Gt.defineProperty(window.Array.prototype,"includes",{value:t}),i("info","Wrapped Array.prototype.includes"),c()}else{a();const{push:e}=Qt.prototype;Yt.set("push",je([]));let t=l(e,(function(t){const n=Yt.get("push");for(const{needleRegex:e,pathSegments:r,stackNeedles:o,formattedArgs:s}of n)if(r.length||"string"!=typeof t&&"number"!=typeof t){if(r.length&&"object"==typeof t&&null!==t&&tn(t,e,r)&&_t(o,i))return i("success",`Array.push is ignored for object containing needle: ${e}\nFILTER: array-override ${s}`),void en("array-override "+s)}else{const n=t.toString();if(n.match&&n.match(e)&&_t(o,i))return i("success",`Array.push is ignored for needle: ${e}\nFILTER: array-override ${s}`),void en("array-override "+s)}return o(e,this,arguments)}));mt(t,e),Gt.defineProperty(window.Array.prototype,"push",{value:t}),i("info","Wrapped Array.prototype.push"),c()}const f=He(t,i);let d=[];r&&(d=r.split("."));let p=[];s&&(p=s.split(",").map((e=>e.trim())));const h=Yt.get(e),y="true"===n;h.push({needleRegex:f,retVal:y,pathSegments:d,stackNeedles:p,formattedArgs:u}),Yt.set(e,h)},"blob-override":function(e,t="",n=null){if(!e)throw new on("[blob-override snippet]: Missing parameter search.");const r=ct("blob-override"),o=Ge(arguments),{mark:s,end:i}=tt("blob-override");if(s(),cn.push({match:Je(e,r),replaceWith:t,needle:n?He(n,r):null,formattedArgs:o}),cn.length>1)return;const a=rn;function c(e,t={}){if(nn.isArray(e)){let t=je(e).join("");for(const e of je(cn))if((!e.needle||We(e.needle,t))&&We(e.match,t)){t=t.replace(e.match,e.replaceWith),r("success",`Replaced: ${e.match} → ${e.replaceWith},\nFILTER: blob-override ${e.formattedArgs}`);const n="blob-override "+e.formattedArgs;ln.has(n)||(ln.add(n),ze(n))}e=[t]}const n=an.construct(a,[e,t]);return sn.setPrototypeOf(n,c.prototype),n}c.prototype=a.prototype,sn.setPrototypeOf(c,a),mt(c,window.Blob),window.Blob=c,r("info","Wrapped Blob constructor in context "),i()},"cookie-remover":function(e,t=!1){if(!e)throw new un("[cookie-remover snippet]: No cookie to remove.");const n=Ge(arguments);let r=ct("cookie-remover");const{mark:o,end:s}=tt("cookie-remover");let i=He(e,r),a=!1;if(!je(/^http|^about/).test(location.protocol))return void r("warn","Snippet only works for http or https and about.");function c(){return je(dn()).split(";").filter((e=>We(i,je(e).split("=")[0])))}const l=()=>{r("info","Parsing cookies for matches"),o();for(const e of je(c())){let t=je(location.hostname);!t&&je(location.ancestorOrigins)&&je(location.ancestorOrigins[0])&&(t=new fn(je(location.ancestorOrigins[0])).hostname);const o=je(e).split("=")[0],s="expires=Thu, 01 Jan 1970 00:00:00 GMT",i="path=/",c=t.split(".");for(let e=c.length;e>0;e--){const t=c.slice(c.length-e).join(".");dn(`${je(o).trim()}=;${s};${i};domain=${t}`),dn(`${je(o).trim()}=;${s};${i};domain=.${t}`),r("success",`Set expiration date on ${o}`,"\nFILTER: cookie-remover",n),a||(a=!0,ze("cookie-remover "+n))}}s()};if(l(),t){let e=c();setInterval((()=>{let t=c();if(t!==e)try{l()}finally{e=t}}),1e3)}},debug:function(e){nt=!0,e&&(rt=He(e))},"event-override":function(e,t,n=null,r=null,s=null,a=""){const c=Ge(arguments);let u=ct("[event-override]");if(!("rewrite"!==t||r&&s))return void u("error",`rewrite mode requires the property and pattern params.\nFILTER: event-override ${c}`);const f={eventType:e,mode:t,needle:n?He(n,u):null,property:r,search:"rewrite"===t?Je(s,u):null,replacement:a,formattedArgs:c};if(bn.includes(f)||bn.push(f),bn.length>1)return;const{mark:d,end:p}=tt("event-override"),h=hn.getOwnPropertyDescriptor(window.EventTarget.prototype,"addEventListener");if(h.configurable){let e=l(mn,(function(e,t,n){d();const r=bn.filter((t=>t.eventType===e));if(!r.length||e!==r[0].eventType)return p(),o(mn,this,arguments);const s=r.find((e=>"disable"===e.mode&&(!e.needle||We(e.needle,t.toString()))));if(s)return u("success",`Disabling ${s.eventType} event, \nFILTER: event-override ${s.formattedArgs}`),$n("event-override "+s.formattedArgs),void p();const a=r.filter((e=>"trusted"===e.mode&&(!e.needle||We(e.needle,t.toString())))),c=r.filter((e=>"rewrite"===e.mode&&(!e.needle||We(e.needle,t.toString()))));if(!("function"==typeof t||t&&"function"==typeof t.handleEvent)||!a.length&&!c.length)return p(),o(mn,this,arguments);const l=function(e){const n=new Proxy(e,{get(t,n){if("isTrusted"===n&&a.length)return u("success",`Providing trusted value for ${e.type} event`),$n("event-override "+a[0].formattedArgs),!0;const r=yn.get(t,n);if(c.length&&"string"==typeof r){const t=c.find((e=>e.property===n));if(t){const o=je(r).replace(t.search,t.replacement).toString();if(o!==r)return u("success",`Rewriting ${n} of ${e.type} event, \nFILTER: event-override ${t.formattedArgs}`),$n("event-override "+t.formattedArgs),o}}return"function"==typeof r?function(...e){return o(r,t,e)}:r}});return"function"==typeof t?i(t,this,n):i(t.handleEvent,t,n)};return l.originalListener=t,vn.has(t)||vn.set(t,new pn),vn.get(t).set(e,l),u("info",`\nWrapping event listener for ${e}`),p(),o(mn,this,[e,l,n])}));mt(e,mn),hn.defineProperty(window.EventTarget.prototype,"addEventListener",{...h,value:e})}const y=hn.getOwnPropertyDescriptor(window.EventTarget.prototype,"removeEventListener");if(y.configurable){let e=l(wn,(function(e,t,n){if(t&&vn.has(t)&&vn.get(t).has(e)){const r=vn.get(t).get(e);return vn.get(t).delete(e),o(wn,this,[e,r,n])}return o(wn,this,arguments)}));mt(e,wn),hn.defineProperty(window.EventTarget.prototype,"removeEventListener",{...y,value:e})}u("info","Initialized event-override snippet")},"freeze-element":function(e,t="",...n){const r=Ge(arguments);let s,a,c=!1,l=!1,u=je(n).filter((e=>!y(e))),f=je(n).filter((e=>y(e))).map(He),d=Xe(),p=Vn(e);!function(){let n=je(t).split("+");1===n.length&&""===n[0]&&(n=[]);for(let t of n)switch(t){case"subtree":c=!0;break;case"abort":l=!0;break;default:throw new tr("[freeze] Unknown option passed to the snippet. [selector]: "+e+" [option]: "+t)}}();let h={selector:e,shouldAbort:l,rid:d,exceptionSelectors:u,regexExceptions:f,changeId:0};function y(e){return e.length>=2&&"/"==e[0]&&"/"==e[e.length-1]}function g(){a=p(),m(a,!1)}function m(e,t=!0){for(let n of e)Zn.frozen.has(n)||(Zn.frozen.set(n,h),!t&&c&&new nr((e=>{for(let t of je(e))m(je(t,"MutationRecord").addedNodes)})).observe(n,{childList:!0,subtree:!0}),c&&je(n).nodeType===zn&&m(je(n).childNodes))}function w(e,...t){at(`[freeze][${e}] `,...t)}function v(e,t,n,r){let o=r.selector,s=r.changeId,i="string"==typeof e,a=r.shouldAbort?"aborting":"watching";switch(Yn.groupCollapsed(`[freeze][${s}] ${a}: ${o}`),n){case"appendChild":case"append":case"prepend":case"insertBefore":case"replaceChild":case"insertAdjacentElement":case"insertAdjacentHTML":case"insertAdjacentText":case"innerHTML":case"outerHTML":w(s,i?"text: ":"node: ",e),w(s,"added to node: ",t);break;case"replaceWith":case"after":case"before":w(s,i?"text: ":"node: ",e),w(s,"added to node: ",je(t).parentNode);break;case"textContent":case"innerText":case"nodeValue":w(s,"content of node: ",t),w(s,"changed to: ",e)}w(s,`using the function "${n}"`),Yn.groupEnd(),r.changeId++}function b(e,t){if(t)for(let n of t)if(We(n,e))return!0;return!1}Zn.frozen.has(document)||(Zn.frozen.set(document,!0),function(){let e;function t(e){return e&&Zn.frozen.has(e)}function n(e){try{return e&&(Zn.frozen.has(e)||Zn.frozen.has(je(e).parentNode))}catch(e){return!1}}function r(e,t){try{return e&&(Zn.frozen.has(e)&&t||Zn.frozen.has(je(e).parentNode)&&!t)}catch(e){return!1}}function o(e){return Zn.frozen.get(e)}function s(e){try{if(Zn.frozen.has(e))return Zn.frozen.get(e);let t=je(e).parentNode;return Zn.frozen.get(t)}catch(e){}}function i(e,t){try{if(Zn.frozen.has(e)&&t)return Zn.frozen.get(e);let n=je(e).parentNode;return Zn.frozen.get(n)}catch(e){}}e=P(Gn,"appendChild",t,o),It(Gn,"appendChild",e),e=P(Gn,"insertBefore",t,o),It(Gn,"insertBefore",e),e=P(Gn,"replaceChild",t,o),It(Gn,"replaceChild",e),e=k(Qn,"append",t,o),It(Qn,"append",e),e=k(Qn,"prepend",t,o),It(Qn,"prepend",e),e=k(Qn,"replaceWith",n,s),It(Qn,"replaceWith",e),e=k(Qn,"after",n,s),It(Qn,"after",e),e=k(Qn,"before",n,s),It(Qn,"before",e),e=O(Qn,"insertAdjacentElement",r,i),It(Qn,"insertAdjacentElement",e),e=O(Qn,"insertAdjacentHTML",r,i),It(Qn,"insertAdjacentHTML",e),e=O(Qn,"insertAdjacentText",r,i),It(Qn,"insertAdjacentText",e),e=T(Qn,"innerHTML",t,o),It(Qn,"innerHTML",e),e=T(Qn,"outerHTML",n,s),It(Qn,"outerHTML",e),e=j(Gn,"textContent",t,o),It(Gn,"textContent",e),e=j(Kn,"innerText",t,o),It(Kn,"innerText",e),e=j(Gn,"nodeValue",t,o),It(Gn,"nodeValue",e)}()),s=new nr(g),s.observe(document,{childList:!0,subtree:!0}),g();let E=!1;function $(e){throw E||(E=!0,ze("freeze-element "+r)),new or(e)}function S(e,t,n,r){let o=new er,{body:s}=je(o.parseFromString(e,"text/html")),i=R(je(s).childNodes,t,n,r);return je(i).map((e=>{switch(je(e).nodeType){case zn:return je(e).outerHTML;case Xn:return je(e).textContent;default:return""}})).join("")}function R(e,t,n,r){let o=je([]);for(let s of e)x(s,t,n,r)&&o.push(s);return o}function x(e,t,n,r){let o=r.shouldAbort,s=r.regexExceptions,i=r.exceptionSelectors,a=r.rid;if("string"==typeof e){let i=e;return!!b(i,s)||(ot()&&v(i,t,n,r),o&&$(a),ot())}let c=e;switch(je(c).nodeType){case zn:return!!function(e,t){if(t){let n=je(e);for(let e of t)if(n.matches(e))return!0}return!1}(c,i)||(o&&(ot()&&v(c,t,n,r),$(a)),!!ot()&&(Un(c),v(c,t,n,r),!0));case Xn:return!!b(je(c).textContent,s)||(ot()&&v(c,t,n,r),o&&$(a),!1);default:return!0}}function P(e,t,n,r){let s=sr(e,t)||{},a=s.get&&i(s.get,e)||s.value;if(a)return{get:()=>function(...e){if(n(this)){let n=r(this);if(n){let r=e[0];if(!x(r,this,t,n))return r}}return o(a,this,e)}}}function k(e,t,n,r){let s=sr(e,t)||{},a=s.get&&i(s.get,e)||s.value;if(a)return{get:()=>function(...e){if(!n(this))return o(a,this,e);let s=r(this);if(!s)return o(a,this,e);let i=R(e,this,t,s);return i.length>0?o(a,this,i):void 0}}}function O(e,t,n,r){let s=sr(e,t)||{},a=s.get&&i(s.get,e)||s.value;if(a)return{get:()=>function(...e){let[s,c]=e,l="afterbegin"===s||"beforeend"===s;if(n(this,l)){let e=r(this,l);if(e){let n,r=l?this:je(this).parentNode;switch(t){case"insertAdjacentElement":if(!x(c,r,t,e))return c;break;case"insertAdjacentHTML":return n=S(c,r,t,e),n?i(a,this,s,n):void 0;case"insertAdjacentText":if(!x(c,r,t,e))return}}}return o(a,this,e)}}}function T(e,t,n,r){let o=sr(e,t)||{},{set:s}=o;if(s)return{set(e){if(!n(this))return i(s,this,e);let o=r(this);if(!o)return i(s,this,e);let a=S(e,this,t,o);return a?i(s,this,a):void 0}}}function j(e,t,n,r){let o=sr(e,t)||{},{set:s}=o;if(s)return{set(e){if(!n(this))return i(s,this,e);let o=r(this);return o?x(e,this,t,o)?i(s,this,e):void 0:i(s,this,e)}}}},"hide-if-canvas-contains":function(e,t="canvas",n="",r=""){const s=ct("hide-if-canvas-contains"),i=Ge(arguments),{mark:a,end:c}=tt("hide-if-canvas-contains");if(!e)return void s("error","The parameter 'search' is required");if(!yr){a();const f=ir.prototype;function d(e){const t=f[e];let n=l(t,(function(e,...n){const r=this.canvas;if(mr.has(r))return o(t,this,[e,...n]);const s=((gr.get(r)||"")+e).slice(-1e4);gr.set(r,s);for(const[e,t]of yr)"data"!==t.mode&&We(e,s)&&xr(r,t);const i=o(t,this,[e,...n]);return Pr(r),i}));mt(n,t),ur.defineProperty(window.CanvasRenderingContext2D.prototype,e,{value:n})}function p(){const e=f.clearRect;let t=l(e,(function(...t){let n=!1,r=!0;for(const{clearRectBehavior:e}of yr.values())"always"===e&&(n=!0),"never"!==e&&(r=!1);if(!r){const[e,r,o,s]=t,i=e<=0&&r<=0&&o>=this.canvas.width&&s>=this.canvas.height;(n||i)&&gr.delete(this.canvas)}const s=o(e,this,t);return Pr(this.canvas),s}));mt(t,e),ur.defineProperty(window.CanvasRenderingContext2D.prototype,"clearRect",{value:t})}function h(){const e=f.drawImage;let t=l(e,(function(t,...n){if(s("info","drawImage called with arguments:",t,...n),t&&"string"==typeof t.src&&t.src)for(const[e,n]of yr)"data"!==n.mode&&We(e,t.src)&&xr(this.canvas,n);const r=o(e,this,[t,...n]);return Pr(this.canvas),r}));mt(t,e),ur.defineProperty(window.CanvasRenderingContext2D.prototype,"drawImage",{value:t})}s("info","CanvasRenderingContext2D proxied"),d("fillText"),d("strokeText"),p(),h(),yr=new cr;new lr((e=>{for(let t of je(e))"childList"===t.type&&wr.forEach((e=>{const t=je(e.canvasElement).closest(e.rule.selector);if(t&&!vr.has(t)){Un(t),vr.add(t),wr.delete(e),ct("hide-if-canvas-contains")("success","Matched: ",t,`\nFILTER: hide-if-canvas-contains ${e.rule.formattedArguments}`);const n="hide-if-canvas-contains "+e.rule.formattedArguments;br.has(n)||(br.add(n),ze(n))}}))})).observe(ar,{childList:!0,subtree:!0}),c()}const u=He(e,s);if(yr.set(u,{selector:t,formattedArguments:i,clearRectBehavior:n,mode:r}),"data"===r){Er=!0,function(){if($r)return;$r=!0;const e=ir.prototype,t=["fillRect","strokeRect","putImageData","fill","stroke"];for(const n of t){const t=e[n];if("function"!=typeof t)continue;let r=l(t,(function(...e){const n=o(t,this,e);return Pr(this.canvas),n}));mt(r,t),ur.defineProperty(window.CanvasRenderingContext2D.prototype,n,{value:r})}}();for(const y of Dn("canvas"))Pr(y)}},"hide-if-shadow-contains":function(e,t="*"){const n=Ge(arguments);let r=`${e}\\${t}`;const s=ct("hide-if-shadow-contains");Hr.has(r)||Hr.set(r,[He(e,s),t,it,n]);const{mark:i,end:a}=tt("hide-if-shadow-contains");if(!Jr){Jr=new Nr((e=>{i();let t=new Mr;for(let{target:n}of je(e)){let e=je(n).parentNode;for(;e;)[n,e]=[e,je(n).parentNode];if(!qr.has(n)&&!t.has(n)){t.add(n);for(let[e,t,r,o]of Hr.values())if(We(e,je(n).textContent)){let e=je(n.host).closest(t);if(e){r(),je(n).appendChild(document.createElement("style")).textContent=":host {display: none !important}",Un(e),qr.add(n),s("success","Hiding: ",e,`\nFILTER: hide-if-shadow-contains ${o}`);const t="hide-if-shadow-contains "+o;Wr.has(t)||(Wr.add(t),ze(t))}a()}}}}));let e=l(Fr,(function(){let e=o(Fr,this,arguments);return s("info","attachShadow is called for: ",e),Jr.observe(e,{childList:!0,characterData:!0,subtree:!0}),e}));mt(e,Fr),Ir.defineProperty(Dr,"attachShadow",{value:e})}},"json-override":function(e,t,n="",r=""){if(!e)throw new to("[json-override snippet]: Missing paths to override.");if(void 0===t)throw new to("[json-override snippet]: No value to override with.");let o=ct("json-override");const{mark:s,end:i}=tt("json-override");if(!oo){function u(e,t){for(let{formattedArgs:n,prune:r,jsonPathObjects:s,needle:i,filter:a,value:c}of oo.values())if(!a||We(a,t)){if(je(i).some((t=>!Ht(e,t))))return e;for(let t of r)if(t.startsWith("jsonpath("))try{const r=s.get(t);r.evaluate(e).forEach((({parent:e,key:t})=>{o("success",`JSONPath match found at [${t}], replaced with ${c}`,`\nFILTER: json-override ${n}`),io("json-override "+n),e[t]=Jt(c)}))}catch(e){o("error",`JSONPath evaluation failed for: ${t}. Error: ${e.message}`)}else t.includes("{}")||t.includes("[]")?f(e,t,c,n):d(e,t,c,n)}return e}function f(e,t,n,r){let s=je(t).split("."),i=e;for(let e=0;e<s.length;e++){let a=s[e];if("[]"===a)return void(eo.isArray(i)&&(o("info",`Iterating over array at: ${a}`),je(i).forEach((t=>{null!=t&&f(t,s.slice(e+1).join("."),n,r)}))));if("{}"===a)return void(i&&"object"==typeof i&&(o("info",`Iterating over object at: ${a}`),ro.keys(i).forEach((t=>{let o=i[t];null!=o&&f(o,s.slice(e+1).join("."),n,r)}))));if(!i||"object"!=typeof i||!w(i,a))return;e===s.length-1?(o("success",`Found ${t}, replaced it with ${n}`,`\nFILTER: json-override ${r}`),io("json-override "+r),i[a]=Jt(n)):i=i[a]}}function d(e,t,n,r){let s=Ht(e,t);void 0!==s&&(o("success",`Found ${t}, replaced it with ${n}`,`\nFILTER: json-override ${r}`),io("json-override "+r),s[0][s[1]]=Jt(n))}s(),oo=new no,Zr(u),o("info","Wrapped JSON.parse and Response.json for override"),i()}const a=Ge(arguments),c=je(e).split(/ +/),l=new no;for(const p of c)if(p.startsWith("jsonpath("))try{l.set(p,new Xr(p.slice(9,-1)))}catch(h){o("error",`Invalid JSONPath query: ${p}. Error: ${h.message}`)}oo.set(e,{formattedArgs:a,prune:c,jsonPathObjects:l,needle:n.length?je(n).split(/ +/):[],filter:r?He(r,o):null,value:t})},"json-prune":function(e,t="",n=""){if(!e)throw new co("Missing paths to prune");let r=ct("json-prune");const{mark:o,end:s}=tt("json-prune");if(!fo){function l(e){for(let{prune:t,needle:n,jsonPathObjects:o,stackNeedle:s,formattedArgs:i}of fo.values()){if(je(n).length>0&&je(n).some((t=>!Ht(e,t))))return e;if(je(s)&&je(s).length>0&&!_t(s,r))return e;for(let n of t)if(n.startsWith("jsonpath("))try{const t=o.get(n);t.evaluate(e).forEach((({parent:e,key:t})=>{r("success",`JSONPath match found and deleted at [${t}]`,`\nFILTER: json-prune ${i}`),ho("json-prune "+i),delete e[t]}))}catch(e){r("error",`JSONPath evaluation failed for: ${n}. Error: ${e.message}`)}else n.includes("{}")||n.includes("[]")||n.includes("{-}")||n.includes("[-]")?u(e,n,i):d(e,n,i)}return e}function u(e,t,n){let o=je(t).split("."),s=e;for(let e=0;e<o.length;e++){let i=o[e];if("[]"===i)return void(ao.isArray(s)&&(r("info",`Iterating over array at: ${i}`),je(s).forEach((t=>u(t,o.slice(e+1).join("."),n)))));if("[-]"===i){if(ao.isArray(s)){r("info",`Iterating over array with element removal at: ${i}`);let t=o.slice(e+1).join("."),a=[];je(s).forEach(((e,n)=>{f(e,t)&&a.push(n)}));for(let e=a.length-1;e>=0;e--)r("success",`Found element at index ${a[e]} matching ${t} and removed entire element, \nFILTER: json-prune ${n}`),ho("json-prune "+n),s.splice(a[e],1)}return}if("{}"===i)return void("object"==typeof s&&null!==s&&(r("info",`Iterating over object at: ${i}`),uo.keys(s).forEach((t=>u(s[t],o.slice(e+1).join("."),n)))));if("{-}"===i){if("object"==typeof s&&null!==s){r("info",`Iterating over object with element removal at: ${i}`);let t=o.slice(e+1).join("."),a=[];uo.keys(s).forEach((e=>{f(s[e],t)&&a.push(e)})),a.forEach((e=>{r("success",`Found object key ${e} matching ${t} and removed entire element, \nFILTER: json-prune ${n}`),ho("json-prune "+n),delete s[e]}))}return}if(!s||"object"!=typeof s||!w(s,i))return;e===o.length-1?(r("success",`Found ${t} and deleted, \nFILTER: json-prune ${n}`),ho("json-prune "+n),delete s[i]):s=s[i]}}function f(e,t){if(!t||""===t)return!0;let n=je(t).split("."),r=e;for(let e=0;e<n.length;e++){let t=n[e];if("[]"===t)return!!ao.isArray(r)&&je(r).some((t=>f(t,n.slice(e+1).join("."))));if("{}"===t)return"object"==typeof r&&null!==r&&uo.keys(r).some((t=>f(r[t],n.slice(e+1).join("."))));if(!r||"object"!=typeof r||!w(r,t))return!1;if(e===n.length-1)return!0;r=r[t]}return!1}function d(e,t,n){let o=Ht(e,t);void 0!==o&&(r("success",`Found ${t} and deleted`,`\nFILTER: json-prune ${n}`),ho("json-prune "+n),delete o[0][o[1]])}o(),fo=new lo,Zr(l),r("info","Wrapped JSON.parse and Response.json for prune"),s()}const i=Ge(arguments),a=je(e).split(/ +/),c=new lo;for(const p of a)if(p.startsWith("jsonpath("))try{c.set(p,new Xr(p.slice(9,-1)))}catch(h){r("error",`Invalid JSONPath query: ${p}. Error: ${h.message}`)}fo.set(e,{formattedArgs:i,prune:a,jsonPathObjects:c,needle:t.length?je(t).split(/ +/):[],stackNeedle:n.length?je(n).split(/ +/):[]})},"map-override":function(e,t,n="",r,s){if(!e)throw new yo("[map-override snippet]: Missing method to override.");if(!t)throw new yo("[map-override snippet]: Missing needle.");wo||(wo=new mo);let a=ct("map-override");const{mark:c,end:u}=tt("map-override"),{set:f,get:d,has:p}=mo.prototype,h=Ge(arguments);if("set"!==e||wo.has("set"))if("get"!==e||wo.has("get")){if("has"===e&&!wo.has("has")){c(),i(f,wo,"has",je([]));let e=l(p,(function(e){const t=i(d,wo,"has");for(const{needleRegex:n,retVal:r,stackNeedles:o}of t)if("string"==typeof e||"number"==typeof e){const t=e.toString();if(We(n,t)&&_t(o,a))return a("success",`Map.has returned ${r} for key: ${t}\nFILTER: map-override ${h}`),bo("map-override "+h),r}return o(p,this,arguments)}));mt(e,p),go.defineProperty(window.Map.prototype,"has",{value:e}),a("info","Wrapped Map.prototype.has"),u()}}else{c(),i(f,wo,"get",je([]));let e=l(d,(function(e){const t=i(d,wo,"get");for(const{needleRegex:n,retVal:r,stackNeedles:o}of t)if("string"==typeof e||"number"==typeof e){const t=e.toString();if(We(n,t)&&_t(o,a))return a("success",`Map.get returned ${r} for key: ${t}\nFILTER: map-override ${h}`),bo("map-override "+h),r}return o(d,this,arguments)}));mt(e,d),go.defineProperty(window.Map.prototype,"get",{value:e}),a("info","Wrapped Map.prototype.get"),u()}else{c(),i(f,wo,"set",je([]));let e=l(f,(function(e,t){const n=i(d,wo,"set");for(const{needleRegex:e,pathSegments:r,stackNeedles:o}of n)if(Eo(t,e,r)&&_t(o,a))return a("success",`Map.set is ignored for value matching needle: ${e}\nFILTER: map-override ${h}`),bo("map-override "+h),this;return o(f,this,arguments)}));mt(e,f),go.defineProperty(window.Map.prototype,"set",{value:e}),a("info","Wrapped Map.prototype.set"),u()}const y=He(t,a);let g=[];r&&(g=r.split("."));let m=[];s&&(m=s.split(",").map((e=>e.trim())));const w=i(d,wo,e);let v;"get"===e?v=""===n?void 0:n:"has"===e&&(v="true"===n),w.push({needleRegex:y,retVal:v,pathSegments:g,stackNeedles:m}),i(f,wo,e,w)},"override-property-read":function(e,t,n){if(!e)throw new $o("[override-property-read snippet]: No property to override.");if(void 0===t)throw new $o("[override-property-read snippet]: No value to override with.");const r=Ge(arguments);let o=ct("override-property-read");const{mark:s,end:i}=tt("override-property-read");let a=Jt(t),c=!1;o("info",`Overriding ${e}.`);const l=!("false"===n);s(),It(window,e,{get:()=>(o("success",`${e} override done.`,"\nFILTER: override-property-read",r),c||(c=!0,ze("override-property-read "+r)),a),set(){}},l),i()},"prevent-element-src-loading":function(e,t){if(!e||"string"!=typeof e)throw new xo("[prevent-element-src-loading snippet]: tagName param must be a string.");if(!t)throw new xo("[prevent-element-src-loading snippet]: Missing search parameter.");if(e=je(e).toString().toLowerCase(),!je(["script","img","iframe","link"]).includes(e))throw new xo("[prevent-element-src-loading snippet]: tagName parameter is incorrect.");const n={script:"data:text/javascript;base64,KCk9Pnt9",img:"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",iframe:"data:text/html;base64,PGRpdj48L2Rpdj4=",link:"data:text/plain;base64,"},r={script:window.HTMLScriptElement,img:window.HTMLImageElement,iframe:window.HTMLIFrameElement,link:window.HTMLLinkElement}[e],o="link"===e?"href":"src",s="onerror",i=ct("[prevent-element-src-loading snippet]"),a=Ge(arguments),c="prevent-element-src-loading "+a,{mark:l,end:u}=tt("prevent-element-src-loading");l();const f=He(t,i);if(Ao.push({tagName:e,searchRegex:f}),i("info",`Added filter rule\nFILTER: prevent-element-src-loading ${a}`),!No.has(e)){No.add(e);const t={apply:(e,t,r)=>{if(!r[0]||!r[1])return ko.apply(e,t,r);const s=t.nodeName.toLowerCase(),a=r[0].toLowerCase(),l=r[1];return a===o&&Ao.some((e=>s===e.tagName&&We(e.searchRegex,l)))?(jo.add(t),i("success",`Replaced setAttribute for ${a}: ${l} → ${n[s]}`),Lo.has(c)||(Lo.add(c),ze(c)),ko.apply(e,t,[a,n[s]])):ko.apply(e,t,r)}};r.prototype.setAttribute=new Proxy(r.prototype.setAttribute,t),i("info","Wrapped setAttribute function");const s=Po.getOwnPropertyDescriptor(r.prototype,o);if(!s)return;Po.defineProperty(r.prototype,o,{enumerable:!0,configurable:!0,get(){return s.get.call(this)},set(e){const t=this.nodeName.toLowerCase();Ao.some((n=>t===n.tagName&&We(n.searchRegex,e)))?(jo.add(this),i("success",`Replaced in src/href setter ${e} → ${n[t]}`),Lo.has(c)||(Lo.add(c),ze(c)),s.set.call(this,n[t])):s.set.call(this,e)}}),i("info","Wrapped src/href property setter")}if(1===Ao.length){const e=Po.getOwnPropertyDescriptor(HTMLElement.prototype,s);if(!e)return;Po.defineProperty(HTMLElement.prototype,s,{enumerable:!0,configurable:!0,get(){return e.get.call(this)},set(t){jo.has(this)?(i("success",`Replaced in onerror setter ${t} → () => {}`),Lo.has(c)||(Lo.add(c),ze(c)),e.set.call(this,(()=>{}))):e.set.call(this,t)}}),i("info","Wrapped onerror property setter");const t={apply:(e,t,n)=>{if(!n[0]||!n[1]||!t)return ko.apply(e,t,n);const r=n[0];return"function"==typeof t.getAttribute&&jo.has(t)&&"error"===r?(i("success",`Replaced error event handler on ${t} with () => {}`),Lo.has(c)||(Lo.add(c),ze(c)),ko.apply(e,t,[r,()=>{}])):ko.apply(e,t,n)}};EventTarget.prototype.addEventListener=new Proxy(EventTarget.prototype.addEventListener,t),i("info","Wrapped addEventListener");(()=>{Ro("error",(e=>{const t=e.target;if(!t||!t.nodeName)return;const n=t.src||t.href,r=t.nodeName.toLowerCase();Ao.some((e=>r===e.tagName&&n&&We(e.searchRegex,n)))&&(t.onerror=()=>{})}),!0),i("info","Added event listener to defuse global errors")})()}u()},"prevent-listener":function(e,t,n){if(!e)throw new Io("[prevent-listener snippet]: No event type.");let r=ct("[prevent]");if(!Wo){Wo=new Mo;const{mark:e,end:t}=tt("prevent-listener");let n=l(Ho,(function(n,s){e();for(let{evt:e,handlers:t,selectors:o,formattedArgs:a}of Wo.values()){if(!We(e,n))continue;let c=this instanceof Element;for(let l=0;l<t.length;l++){const u=t[l],f=o[l];if(f&&(!c||!je(this).matches(f)))continue;if(u){const e=function(){try{const e=String("function"==typeof s?s:s.handleEvent);return We(u,e)}catch(e){return r("error","Error while trying to stringify listener: ",e),!1}};if(!function(){try{const e=i(Fo,"function"==typeof s?s:s.handleEvent);return We(u,e)}catch(e){return r("error","Error while trying to stringify listener: ",e),!1}}()&&!e())continue}const d="prevent-listener "+a;return Jo.has(d)||(Jo.add(d),ze(d)),void(ot()&&(Do.groupCollapsed("DEBUG [prevent] was successful",`\nFILTER: prevent-listener ${a}`),r("success",`type: ${n} matching ${e}`),r("success","handler:",s),u&&r("success",`matching ${u}`),f&&r("success","on element: ",this,` matching ${f}`),r("success","was prevented from being added"),Do.groupEnd()))}}return t(),o(Ho,this,arguments)}));mt(n,Ho),Co.defineProperty(qo,"addEventListener",{value:n}),r("info","Wrapped addEventListener")}const s=Ge(arguments);Wo.has(e)||Wo.set(e,{evt:He(e,r),handlers:[],selectors:[],formattedArgs:s});let{handlers:a,selectors:c}=Wo.get(e);a.push(t?He(t,r):null),c.push(n)},"prevent-window-open":function(e="",t="",n="iframe"){if(""===n&&(n="iframe"),"iframe"!==n&&"obj"!==n&&"blank"!==n)throw new Yo("[prevent-window-open snippet]: decoy must be iframe, obj or blank.");let r=!1;je(e).startsWith("!")&&(r=!0,e=je(e).slice(1));const s=ct("[prevent-window-open]");if(ss.push({regex:He(e,s),invert:r,hasDelay:""!==t,autoRemoveAfter:rs(t)||0,decoy:n,formattedArgs:Ge(arguments)}),ss.length>1)return;const{mark:i,end:a}=tt("prevent-window-open"),c=es.getOwnPropertyDescriptor(window,"open");if(!c||"function"!=typeof c.value||!c.configurable)return void s("warn","window.open not wrappable, bailing out");const u=c.value,f=(e=0,t=(()=>{}))=>{let n=!1;const r=()=>{n||(n=!0,t())};os(r,e);const o={href:"about:blank",assign(){},replace(){},reload(){},toString:()=>"about:blank"},s={location:o,defaultView:null,cookie:"",open(){},write(){},writeln(){},close(){}},i={length:0,state:null,scrollRestoration:"auto",back(){},forward(){},go(){},pushState(){},replaceState(){}},a=new Zo,c=es.create(es.create(null)),l=new _o(c,{get(e,t,c){if(Xo(e,t))return zo(e,t,c);if("closed"===t)return n;if("close"===t)return r;if("opener"===t)return window;if("frameElement"===t)return null;if(t===Bo)return"Window";if("parent"===t||"top"===t||"self"===t||"window"===t||"globalThis"===t||"frames"===t)return c;if("location"===t)return o;if("document"===t)return s;if("history"===t)return i;let l;try{l=zo(window,t)}catch(e){return}if("function"==typeof l){let e=a.get(t);return e||(e=()=>{},a.set(t,e)),e}return null===l||"object"!=typeof l?l:void 0},set:(e,t,n)=>"location"===t||"opener"===t||(!!cs.has(t)||Qo(e,t,n)),defineProperty:(e,t,n)=>!cs.has(t)&&Uo(e,t,n),deleteProperty:(e,t)=>Vo(e,t),has:(e,t)=>cs.has(t)||Go(e,t)||Go(window,t),setPrototypeOf:()=>!1,preventExtensions:()=>!1});return s.defaultView=l,l},d=l(u,(function(e){i();const t=new Ko(arguments.length);for(let e=0;e<arguments.length;e++)t[e]=arguments[e];const n=t.join(" ");for(let r=0;r<ss.length;r++){const i=ss[r];if(We(i.regex,n)===i.invert)continue;if(as("prevent-window-open "+i.formattedArgs),s("success",`Prevented window.open(${n})`,`\nFILTER: prevent-window-open ${i.formattedArgs}`),a(),!i.hasDelay)return null;if("blank"===i.decoy){t[0]="about:blank";const e=o(u,this,t),n=e&&e.close;return"function"==typeof n&&os((()=>o(n,e,[])),i.autoRemoveAfter),e}const c="obj"===i.decoy?"object":"iframe",l="obj"===i.decoy?"data":"src";let d;try{d=je(ns).createElement(c),d[l]=null==e?"about:blank":e;const{style:t}=je(d,"HTMLElement"),n=je(t,"CSSStyleDeclaration");n.setProperty("height","1px","important"),n.setProperty("position","fixed","important"),n.setProperty("top","-1px","important"),n.setProperty("width","1px","important");const r=je(ns).body||je(ns).documentElement;je(r).appendChild(d)}catch(e){if(d)try{je(d).remove()}catch(e){}return f(i.autoRemoveAfter)}return f(i.autoRemoveAfter,(()=>je(d).remove()))}return s("info",`Allowed window.open(${n})`),a(),o(u,this,arguments)}));mt(d,u),es.defineProperty(window,"open",{...c,value:d}),s("info","Wrapped window.open")},profile:function(){et=!1},"replace-argument":function(e,t,n="",r="",s=""){const i=ct("[replace-argument snippet]"),a="replace-argument "+Ge(arguments),{mark:c,end:u}=tt("replace-argument");if(!e||"string"!=typeof e)return void i("error",`methodPath param must be a string.\nFILTER: ${a}`);const f=""+t;if(!/^\d+$/.test(f))return void i("error",`argPosition param must be a non-negative integer.\nFILTER: ${a}`);const d=ds(f,10),p=je(e).split("."),h=p[p.length-1];let y=window;for(let e=0;e<p.length-1&&null!=y;e++)y=y[p[e]];if(null==y||"function"!=typeof y[h])return void i("warn",`could not resolve ${e}\nFILTER: ${a}`);const g=s?je(s).split(",").map((e=>e.trim())):[],m=""===n,w={argPosition:d,search:m?null:Je(n,i),replacement:r,wholeValue:m,filterStr:a,stackNeedles:g};let v=hs.get(e);if(v||(v=new ls,hs.set(e,v)),v.push(w),i("info",`Added rule for ${e}\nFILTER: ${a}`),!ys.has(e)){c(),ys.add(e);const t=y[h],n=l(t,(function(){let n=arguments;try{const t=hs.get(e);if(t)for(const r of t){if(arguments.length<=r.argPosition||!_t(r.stackNeedles,i))continue;const t=arguments[r.argPosition];let o;if(r.wholeValue)o=Jt(r.replacement);else{if(null!==t&&"object"==typeof t)continue;const e=""+t;if(o=je(e).replace(r.search,r.replacement).toString(),o===e)continue}const s=ls.from(arguments);s[r.argPosition]=o,gs.has(r.filterStr)||(gs.add(r.filterStr),ze(r.filterStr)),i("success",`argument ${r.argPosition} of ${e} replaced\nFILTER: ${r.filterStr}`),n=s;break}}catch(e){n=arguments}return o(t,this,n)}));mt(n,t),fs.defineProperty(y,h,{value:n}),i("info",`${e} wrapped`),u()}},"replace-fetch-request":function(e,t="",n=null,r="replace"){const o=Ge(arguments),s=ct("replace-fetch-request"),{mark:i,end:a}=tt("replace-fetch-request");if(!e)throw new ks("[replace-fetch-request]: Missing 'search' parameter");var c;Ps||(Ps=new Ts,s("info","fetch proxied"),c=(e,{url:t})=>{i();let n=e;for(const[e,{replacement:r,needle:o,matchesNeedle:i,formattedArgs:a,isJsonPath:c,jsonPathEngine:l,mode:u}]of Ps){if(o){if(!i({body:n,url:t}))continue;s("info",`'${o}' matched fetch request`)}if(c)try{let t=Os.parse(n);const o=l.evaluate(t);if(!o.length)continue;if("remove"===u){Ve(o),s("success",`JSONPath: removed what ${e} matched`,`\nFILTER: replace-fetch-request ${a}`);const t="replace-fetch-request "+a;As.has(t)||(As.add(t),ze(t))}else je(o).forEach((({parent:e,key:t})=>{let n=Be(r);"append"===u?Ue(e,t,n)||s("info",`append has no meaning for the value at [${t}], replaced it instead`):e[t]=n,s("success",`JSONPath [${u}] at [${t}] with `+r,"\nFILTER: replace-fetch-request "+a);const o="replace-fetch-request "+a;As.has(o)||(As.add(o),ze(o))}));n=Os.stringify(t)}catch(e){s("info","JSONPath: skipping non-JSON body or evaluation error: "+e.message)}else{const t=n;if(n=je(n).replace(e,r).toString(),t.toString()!==n.toString()){s("success",`'${e}' replaced with '${r}' in fetch request body`,"\nFILTER: replace-fetch-request "+a);const t="replace-fetch-request "+a;As.has(t)||(As.add(t),ze(t))}}}return a(),n},Ss.push(c),Rs());const l=_e(n,s);if(je(e).startsWith("jsonpath(")){if("replace"!==r&&"append"!==r&&"remove"!==r)return void s("error",`Unknown mode '${r}'. Use replace, append or remove.`);let i;try{const t=je(e).slice(9,-1).toString();i=new Xr(t)}catch(t){return void s("error",`Invalid JSONPath query: ${e}. Error: ${t.message}`)}Ps.set(e,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!0,jsonPathEngine:i,mode:r})}else{const i=Je(e,s);Ps.set(i,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!1,jsonPathEngine:null,mode:r})}},"replace-fetch-response":function(e,t="",n=null,r="replace"){const o=Ge(arguments),s=ct("replace-fetch-response"),{mark:i,end:a}=tt("replace-fetch-response");if(!e)return void s("error","The parameter 'search' is required");if(!Ls){const e=(e,{url:t})=>{i();return je(e).clone().text().then((n=>{let r=je(n);for(const[e,{replacement:n,needle:o,matchesNeedle:i,formattedArgs:a,isJsonPath:c,jsonPathEngine:l,mode:u}]of Ls){if(o){if(!i({body:r,url:t})){s("warn",`'${o}' did not match fetch response`);continue}s("info",`'${o}' matched fetch response`)}if(c){let t,o;try{t=Ns.parse(r.toString()),o=l.evaluate(t)}catch(e){s("info","JSONPath: skipping response: "+e.message);continue}if(!o.length)continue;const i=Be(n);"remove"===u?(Ve(o),s("success",`JSONPath: removed what ${e} matched`,`\nFILTER: replace-fetch-response ${a}`)):je(o).forEach((({parent:e,key:t})=>{"append"===u?Ue(e,t,i)||s("info",`append has no meaning for the value at [${t}], replaced it instead`):e[t]=i,s("success",`JSONPath [${u}] at [${t}] with `+n,`\nFILTER: replace-fetch-response ${a}`)})),r=je(Ns.stringify(t));const c="replace-fetch-response "+a;Fs.has(c)||(Fs.add(c),ze(c));continue}const f=r.toString();if(r=r.replace(e,n),r.toString()!==f){const t="replace-fetch-response "+a;Fs.has(t)||(Fs.add(t),ze(t)),s("success",`'${e}' replaced with '${n}' in fetch response`,`\nFILTER: replace-fetch-response ${a}`)}}if(r.toString()===n.toString())return e;const o=new Cs(r.toString(),{status:e.status,statusText:e.statusText,headers:e.headers});return Ms.defineProperties(o,{ok:{value:e.ok},redirected:{value:e.redirected},type:{value:e.type},url:{value:e.url}}),a(),o}))};Ls=new Is,s("info","Network API proxied"),c=e,$s.push(c),Rs()}var c;const l=_e(n,s);if(je(e).startsWith("jsonpath(")){if("replace"!==r&&"append"!==r&&"remove"!==r)return void s("error",`Unknown mode '${r}'. Use replace, append or remove.`);let i;try{i=new Xr(je(e).slice(9,-1).toString())}catch(t){return void s("error",`Invalid JSONPath query: ${e}. Error: ${t.message}`)}Ls.set(e,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!0,jsonPathEngine:i,mode:r})}else{const i=Je(e,s);Ls.set(i,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!1,jsonPathEngine:null,mode:r})}},"replace-outbound-value":function(e,t="",n="",r="",s="",i=""){if(!e)throw new qs("[replace-outbound-value snippet]: Missing method path.");let a=ct("replace-outbound-value");const{mark:c,end:u}=tt("replace-outbound-value"),f=Ge(arguments);let d=!1;function p(){d||(d=!0,ze("replace-outbound-value "+f))}function h(e,t,n,r){if("base64"===r)try{if(function(e){try{if(""===e)return!1;const t=Ws(e),n=Js(t),r=je(e).replace(/=+$/,"").toString();return je(n).replace(/=+$/,"").toString()===r}catch(e){return!1}}(e)){const r=Ws(e);a("info",`Decoded base64 content: ${r}`);const o=t?je(r).replace(t,n).toString():r;a("info",o!==r?`Modified decoded content: ${o}`:"Decoded content was not modified");const s=Js(o);return a("info",`Re-encoded to base64: ${s}`),s}a("info",`Content is plain text: ${e}`);const r=t?je(e).replace(t,n).toString():e;a("info",r!==e?`Modified plain text content: ${r}`:"Plain text content was not modified");const o=Js(r);return a("info",`Encoded to base64: ${o}`),o}catch(t){return a("info",`Error processing base64 content: ${t.message}`),e}return t?je(e).replace(t,n).toString():e}function y(e,t,n,r,o,s){const i=n?Je(n,a):null;if(t.length&&"object"==typeof e&&null!==e){const c=n?function(e,t,n,r,o){if(!t.length)return e;let s=e;for(let n=0;n<t.length-1;n++){if(!s||"object"!=typeof s)return a("info",`Cannot navigate to path: property '${t[n]}' not found`),e;s=s[t[n]]}const i=t[t.length-1];if(!s||"object"!=typeof s||!(i in s))return a("info",`Target property '${i}' not found at path`),e;const c=s[i];if("string"!=typeof c)return a("info","Property at path is not a string: "+typeof c),e;const l=h(c,n,r,o);if(l!==c){const n=JSON.parse(JSON.stringify(e));let r=n;for(let e=0;e<t.length-1;e++)r=r[t[e]];return r[i]=l,a("info",`Replaced value at path '${t.join(".")}': '${c}' -> '${l}'`),n}return e}(e,t,i,r,o):e;return c!==e&&(a("success",`Replaced outbound value\nFILTER: replace-outbound-value ${s}`),p()),c}if("string"==typeof e){n||a("info",`Original text content: ${e}`);const t=n?h(e,i,r,o):e;return t!==e&&(a("success",`Replaced outbound value: ${t} \nFILTER: replace-outbound-value ${s}`),p()),t}return e}c();const g=function(e,t){let n=e,r=je(t).split(".");for(let e=0;e<r.length-1;e++){let t=r[e];if(!n||"object"!=typeof n&&"function"!=typeof n)return{base:n,prop:t,remainingPath:r.slice(e).join("."),success:!1};n=n[t]}return{base:n,prop:r[r.length-1],success:!0}}(window,e);if(!g.success)return a("error",`Could not reach the end of the prop chain: ${e}. Remaining path: ${g.remainingPath}`),void u();const{base:m,prop:w}=g,v=m[w];if(!v||"function"!=typeof v)return a("error",`Could not retrieve the method: ${e}`),void u();let b=[];s&&(b=je(s).split("."));let E=[];i&&(E=je(i).split(",").map((e=>e.trim())));let $=!1,S=l(v,(function(){if($)return o(v,this,arguments);$=!0;const e=o(v,this,arguments);if(E.length&&!_t(E,a))return $=!1,e;if(e&&"function"==typeof e.then)return a("info","Method returned a Promise, modifying resolved value"),$=!1,e.then((e=>{const o="object"==typeof e?JSON.stringify(e):e;return a("info",`Promise resolved with value: ${o}`),y(e,b,t,n,r,s)})).catch((e=>{throw a("info",`Promise rejected: ${e.message}`),e}));const i=y(e,b,t,n,r,s);return $=!1,i}));mt(S,v),Hs.defineProperty(m,w,{value:S}),a("info",`Wrapped ${e}`),u()},"replace-xhr-request":function(e,t="",n=null,r="replace"){const o=Ge(arguments),s=ct("replace-xhr-request"),{mark:i,end:a}=tt("replace-xhr-request");if(!e)throw new Ys("[replace-xhr-request]: Missing 'search' parameter");var c;Ks||(Ks=new ei,s("info","XMLHttpRequest proxied"),c=(e,{url:t})=>{i();let n=e;for(const[e,{replacement:r,needle:o,matchesNeedle:i,formattedArgs:a,isJsonPath:c,jsonPathEngine:l,mode:u}]of Ks){if(o){if(!i({body:n,url:t}))continue;s("info",`'${o}' matched XHR request`)}if(c)try{let t=Zs.parse(n);const o=l.evaluate(t);if(!o.length)continue;if("remove"===u){Ve(o),s("success",`JSONPath: removed what ${e} matched`,`\nFILTER: replace-xhr-request ${a}`);const t="replace-xhr-request "+a;ni.has(t)||(ni.add(t),ze(t))}else je(o).forEach((({parent:e,key:t})=>{let n=Be(r);"append"===u?Ue(e,t,n)||s("info",`append has no meaning for the value at [${t}], replaced it instead`):e[t]=n,s("success",`JSONPath [${u}] at [${t}] with `+r,"\nFILTER: replace-xhr-request "+a);const o="replace-xhr-request "+a;ni.has(o)||(ni.add(o),ze(o))}));n=Zs.stringify(t)}catch(e){s("info","JSONPath: skipping non-JSON body or evaluation error: "+e.message)}else{const t=n;if(n=je(n).replace(e,r).toString(),t.toString()!==n.toString()){s("success",`'${e}' replaced with '${r}' in XHR request body`,"\nFILTER: replace-xhr-request "+a);const t="replace-xhr-request "+a;ni.has(t)||(ni.add(t),ze(t))}}}return a(),n},zs.push(c),Qs());const l=_e(n,s);if(je(e).startsWith("jsonpath(")){if("replace"!==r&&"append"!==r&&"remove"!==r)return void s("error",`Unknown mode '${r}'. Use replace, append or remove.`);let i;try{const t=je(e).slice(9,-1).toString();i=new Xr(t)}catch(t){return void s("error",`Invalid JSONPath query: ${e}. Error: ${t.message}`)}Ks.set(e,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!0,jsonPathEngine:i,mode:r})}else{const i=Je(e,s);Ks.set(i,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!1,jsonPathEngine:null,mode:r})}},"replace-xhr-response":function(e,t="",n=null,r="replace"){const o=Ge(arguments),s=ct("replace-xhr-response"),{mark:i,end:a}=tt("replace-xhr-response");if(!e)return void s("error","The parameter 'pattern' is required");var c;ri||(ri=new si,s("info","XMLHttpRequest proxied"),c=(e,{url:t})=>{i();let n=e;for(const[r,{replacement:o,needle:i,matchesNeedle:a,formattedArgs:c,isJsonPath:l,jsonPathEngine:u,mode:f}]of ri){if(i){if(!a({body:n,url:t})){s("warn",`'${i}' did not match XHR response`);continue}s("info",`'${i}' matched XHR response`)}if(l){let e,t;try{e=oi.parse(n),t=u.evaluate(e)}catch(e){s("info","JSONPath: skipping response: "+e.message);continue}if(!t.length)continue;const i=ai(o);"remove"===f?(Ve(t),s("success",`JSONPath: removed what ${r} matched`,`\nFILTER: replace-xhr-response ${c}`)):je(t).forEach((({parent:e,key:t})=>{"append"===f?Ue(e,t,i)||s("info",`append has no meaning for the value at [${t}], replaced it instead`):e[t]=i,s("success",`JSONPath [${f}] at [${t}] with `+o,`\nFILTER: replace-xhr-response ${c}`)})),n=oi.stringify(e);const a="replace-xhr-response "+c;ci.has(a)||(ci.add(a),ze(a))}else if(n=je(n).replace(r,o).toString(),e.toString()!==n.toString()){const e="replace-xhr-response "+c;ci.has(e)||(ci.add(e),ze(e)),s("success",`'${r}' replaced with '${o}' in XHR response`,`\nFILTER: replace-xhr-response ${c}`)}}return a(),n.toString()},Xs.push(c),Qs());const l=_e(n,s);if(je(e).startsWith("jsonpath(")){if("replace"!==r&&"append"!==r&&"remove"!==r)return void s("error",`Unknown mode '${r}'. Use replace, append or remove.`);let i;try{const t=je(e).slice(9,-1).toString();i=new Xr(t)}catch(t){return void s("error",`Invalid JSONPath query: ${e}. Error: ${t.message}`)}ri.set(e,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!0,jsonPathEngine:i,mode:r})}else{const i=Je(e,s);ri.set(i,{replacement:t,needle:n,matchesNeedle:l,formattedArgs:o,isJsonPath:!1,jsonPathEngine:null,mode:r})}},"strip-fetch-query-parameter":function(e,t=null){const n=Ge(arguments),r=ct("strip-fetch-query-parameter"),{mark:o,end:s}=tt("strip-fetch-query-parameter"),i=e=>{o();for(let[t,n]of li.entries()){const{reg:o,args:s}=n;if((!o||We(o,e))&&fi(e.searchParams,t)){r("success",`${t} has been stripped from url ${e}`,`\nFILTER: strip-fetch-query-parameter ${s}`);const n="strip-fetch-query-parameter "+s;di.has(n)||(di.add(n),ze(n)),ui(e.searchParams,t)}}s()};var a;li||(li=new Map,a=i,Es.push(a),Rs()),li.set(e,{reg:t&&He(t,r),args:n})},"timer-override":function(e,t="",n="",r=bi.BOTH,s=""){if(!e)throw new pi("[timer-override snippet]: Missing required parameter timerValue.");if(!hi.values(bi).includes(r))throw new pi("[timer-override snippet]: Invalid mode. Acceptable values are: "+hi.values(bi).join(", "));const a=yi(e,10);if(gi(a))throw new pi("[timer-override snippet]: timerValue must be a number.");const c=ct("timer-override");if(!Ei){Ei=je([]);const{mark:f,end:d}=tt("timer-override");function p(e){try{return"function"==typeof e?i(mi,e):""+e}catch(e){return""}}function h(e,t,n,r,s,i,a){const l=p(s);for(const u of Ei){if(r.indexOf(u.mode)<0)continue;if(u.needleRegex){const e=""+i;if(!We(u.needleRegex,l)&&!We(u.needleRegex,e))continue;c("info",u.needle+" found in "+l)}if(u.stackNeedles.length>0&&!_t(u.stackNeedles,c))continue;let f=s;const d=u.newDelay;u.isNoop&&(f=()=>{},c("success","Callback replaced with noop for "+l)),c("success",n+" replaced with "+d+" for "+l);const p="timer-override "+u.formattedArgs;$i.has(p)||($i.add(p),ze(p));const h=je([f,d]);for(let e=2;e<a.length;e++)h.push(a[e]);return o(t,e,h)}return null}f();const y=je([bi.TIMEOUT,bi.BOTH]);let g=l(wi,(function(e,t){const n=h(this,wi,"setTimeout",y,e,t,arguments);return null!==n?n:o(wi,this,arguments)}));mt(g,wi),hi.defineProperty(window,"setTimeout",{value:g});const m=je([bi.INTERVAL,bi.BOTH]);let w=l(vi,(function(e,t){const n=h(this,vi,"setInterval",m,e,t,arguments);return null!==n?n:o(vi,this,arguments)}));mt(w,vi),hi.defineProperty(window,"setInterval",{value:w}),c("info","timer APIs proxied"),d()}let u=[];s&&(u=s.split(/ +/)),Ei.push({newDelay:a,needle:t,needleRegex:t?He(t,c):null,mode:r,isNoop:"noop"===n,stackNeedles:u,formattedArgs:Ge(arguments)})},trace:function(...e){o(at,null,e)},"tmp-empty-gam-response":function(e="",t="true",n="",r="true"){const o=`tmp-empty-gam-response ${Ge(arguments)}`,s=ct("tmp-empty-gam-response"),a=!wa;if(a){try{ba=function(){const e=(e,t)=>Pi.getOwnPropertyDescriptor(e,t).get,t=window.Response.prototype,n=window.Headers.prototype,r=window.ReadableStream.prototype,o=Pi.getPrototypeOf(i(r.getReader,new window.ReadableStream)),s=window.Node.prototype,a=window.Element.prototype,c=window.DocumentFragment.prototype,l={then:window.Promise.prototype.then,clone:t.clone,status:e(t,"status"),statusText:e(t,"statusText"),type:e(t,"type"),url:e(t,"url"),redirected:e(t,"redirected"),bodyUsed:e(t,"bodyUsed"),body:e(t,"body"),headers:e(t,"headers"),headersGet:n.get,headersForEach:n.forEach,requestUrl:e(window.Request.prototype,"url"),urlHref:e(window.URL.prototype,"href"),getReader:r.getReader,read:o.read,cancel:o.cancel,byteLength:e(Pi.getPrototypeOf(window.Uint8Array.prototype),"byteLength"),frameCount:e(window,"length"),windowDocument:e(window,"document"),isConnected:e(s,"isConnected"),nodeType:e(s,"nodeType"),ownerDocument:e(s,"ownerDocument"),defaultView:e(window.Document.prototype,"defaultView"),localName:e(a,"localName"),elementQuery:a.querySelector,elementQueryAll:a.querySelectorAll,fragmentQuery:c.querySelector,fragmentQueryAll:c.querySelectorAll,nodeListLength:e(window.NodeList.prototype,"length"),rangeContainer:e(window.Range.prototype,"commonAncestorContainer"),iframeDocument:e(window.HTMLIFrameElement.prototype,fa),frameDocument:e(window.HTMLFrameElement.prototype,fa),objectDocument:e(window.HTMLObjectElement.prototype,fa),embedDocument:window.HTMLEmbedElement.prototype[pa]},u=Pi.keys(l);for(let e=0;e<u.length;e++)if("function"!=typeof l[u[e]])throw new Error(`${u[e]} is not available`);return l}()}catch(e){return void s("error",`Cannot be used here: ${e.message}`)}wa=[],Pa=s,({mark:ka,end:Oa}=tt("tmp-empty-gam-response")),Sa=o}"false"===r||Ra.has(o)||(Ra.add(o),xa[xa.length]=o);const c=e||"/[?&]upapi=true(?:&|#|$)/";va.has(c)||(va.add(c),wa[wa.length]=He(c,s)),n&&!$a&&(We(Bi,n)?$a=n:s("error",`Not a value GAM gives a slot: ${n}`));const l="false"!==t&&!Ea;l&&(Ea=!0),(a||l)&&(Ua(window),Ea&&Va(window),s("info","Network API proxied"))},"tmp-yt-buffering-spoof":function(e,t,n,r){if(sc)return;sc=!0;const{Document:s,HTMLIFrameElement:i,Storage:a}=je(window),c=ct("tmp-yt-buffering-spoof"),{mark:u,end:f}=tt("tmp-yt-buffering-spoof");u();let d=ic,p=null,h=0,y=0,g=0,m="",w="";const v={gate:0,preview:0,excluded:0},b={gate:null,preview:null,excluded:null},E=window.JSON.stringify,$=window.JSON.parse,S=function(e){for(let t=1;t<arguments.length;t++){if(null==e)return;e=e[arguments[t]]}return e},R=(e,t,n)=>{v[e]++,t!==b[e]&&(b[e]=t,c("info",n))},x=(e,t,n,r,o)=>{if(!O.has(e))try{Za.defineProperty(t,n,{value:r,writable:!0,configurable:!0})}catch(e){c("error",`Failed to install ${o}: ${e}`)}},P=Za.getOwnPropertyDescriptor(s.prototype,"visibilityState"),k=function(e){const t=[],n=[];if("string"!=typeof e||0===e.length)return{allow:t,deny:n};for(const r of e.split(/\s+/))r&&("!"===r.charAt(0)&&r.length>1?n.push(r.slice(1).toLowerCase()):t.push(r.toLowerCase()));return{allow:t,deny:n}}("string"==typeof r&&r.replace(/\s+/g,"").length>0?r:"!homepage !shorts watch"),O=new ec,T=new ec;let j=!1;const A=[];if("string"==typeof e){const t=e.split(/[\s,]+/);for(let e=0;e<t.length;e++){const n=t[e];if(!n)continue;const r=/^\d+$/.test(n)?rc(n,10):0,o=n.toLowerCase();r>=1&&r<=10?O.add(r):-1!==vc.indexOf(o)?T.add(o):"useractionmute"===o?j=!0:A.push(n)}}A.length>0&&c("info","Ignoring unrecognised token(s) in disabledHooks: "+A.join(", "));const L=e=>T.has(e),N=(e,t)=>{if(null==e)return t;const n=rc(`${e}`,10);return n>=0?n:t},I=N(t,5e3),M=N(n,600),C=M,D=e=>-1!==e.indexOf("youtube.com/tv")||-1!==e.indexOf("youtube.com/embed/"),F=e=>"string"==typeof e&&-1!==e.indexOf("/shorts/"),q=()=>{const e=oc.location.href;return D(e)||F(e)},H=()=>q()||!function(e,t){const n=bc(e);return-1===t.deny.indexOf(n)&&(0===t.allow.length||-1!==t.allow.indexOf(n))}(oc.location.href,k),W=()=>{try{const e=nc.getElementById("movie_player");return e&&"function"==typeof e.getPlayerResponse?e.getPlayerResponse():null}catch(e){return null}},J=e=>{const t=e.videoId||e.playerRequest&&e.playerRequest.videoId;return"string"==typeof t&&t.length>0?t:""},_=e=>{const t=[e],n=e.playerResponse;return n&&"object"==typeof n&&n.playabilityStatus&&t.push(n),t},B=e=>{const t=S(e,"playerConfig","audioConfig");if(!t||!t.muteOnStart)return;const n=-1!==oc.location.href.indexOf("/watch"),r=S(e,"playabilityStatus","miniplayer");if(!n&&(!e.cards||r))return;delete t.muteOnStart;const o=e.messages;o&&o[0]&&o[0].youThereRenderer&&delete o[0].youThereRenderer},U=e=>{if(e.playerRequest)return!1;const t=e.params||e.playbackContext&&e.playbackContext.params;if("string"!=typeof t||0!==t.indexOf("YAHI"))return!1;const n=oc.location.href;if("watch"!==bc(n))return!0;const r=function(e,t){if("string"!=typeof e||0===e.length)return"";const n=new RegExp("[?&]"+t+"=([^&#]+)").exec(e);return n?n[1]:""}(n,"v"),o=J(e);return Boolean(r&&o&&r!==o)},V=(e,t)=>{try{if(!e||!t)return;const n=J(e);if((e=>{const t=oc.location.href;if(D(t))return!0;if(L("shorts"))return F(t);const n=S(e,"contentPlaybackContext","currentUrl")||t;return F(n)})(t)){return void R("excluded",n,`Excluded: leaving request for ${n||"?"} untouched.`)}if(!L("preview")&&U(e)){return void R("preview",n,`Preview: leaving request for ${n||"?"} untouched.`)}(e=>{const t=J(e);t&&(null!==p&&p!==t&&(c("info",`New video ${t} (was ${p}) — reset to ${ic}`),d=ic),p=t)})(e);const r=(e=>{const t=J(e),n=W(),r=S(n,"playabilityStatus","status");if(L("gate"))return"LOGIN_REQUIRED"===r||"CONTENT_CHECK_REQUIRED"===r?fc:d;let o="";if((e=>{const t=e.playerRequest||e;return!0===t.racyCheckOk||!0===t.contentCheckOk})(e))o="request acknowledges an age/content check";else if(wc(r)){const e=S(n,"videoDetails","videoId")||w;t&&e!==t||(o=`player reports ${r}`)}return o?(R("gate",`${t}|${o}`,`Gate: sending request for ${t||"?"} unmodified (${o}); state stays ${d}.`),fc):d})(e),o=S(e,"context","client","clientScreen"),s=t=>{e.params=t,e.playerRequest&&(e.playerRequest.params=t),e.playbackContext&&(e.playbackContext.params=t)},i=n=>{t.contentPlaybackContext&&(t.contentPlaybackContext.lactMilliseconds=`${Ya.now()}`),n&&(()=>{try{Za.defineProperty(nc,"visibilityState",{get:()=>"visible",configurable:!0})}catch(e){}})();const r=S(e,"context","client","configInfo");r&&r.appInstallData&&delete r.appInstallData,h++};switch(r){case ic:if(o===yc)return;return s(pc),void i(!0);case ac:if(o===yc)return;return s(hc),e.playlistId||(e.context.client.clientScreen=yc),void i(!0);case cc:{if(o===yc)return;const e=t.params;if("string"==typeof e&&(0===e.indexOf(pc)||0===e.indexOf(hc)))return;return t.adPlaybackContext={pyv:!0},void i(!1)}case lc:if("WEB"!==S(e,"context","client","clientName"))return;return e.context.client.clientScreen=yc,void i(!0);case uc:return t.adPlaybackContext={adType:"AD_TYPE_INSTREAM"},void i(!0);default:(()=>{try{P&&Za.defineProperty(nc,"visibilityState",P)}catch(e){}})()}}catch(e){}},z=e=>{if(!e||!e.context||!e.context.client)return;const t=e.playbackContext;t&&void 0===t.adPlaybackContext&&V(e,t);const n=e.playerRequest&&e.playerRequest.playbackContext;n&&void 0===n.adPlaybackContext&&V(e,n)},X=e=>{if("string"!=typeof e||-1===e.indexOf('"contentPlaybackContext"')&&-1===e.indexOf('"adSignalsInfo"'))return null;const t=$(e);if(!t||!t.context||!t.context.client)return null;const n=h;return z(t),h===n?null:E(t)},G=l(E,(function(){try{const e=arguments[0];e&&"object"==typeof e&&z(e)}catch(e){}return o(E,this,arguments)}));mt(G,E),x(1,window.JSON,"stringify",G,"JSON.stringify");const Q=l($,(function(){if(H()||d===fc)return o($,this,arguments);let e;try{e=o($,this,arguments)}catch(e){return o($,this,arguments)}try{if(!e||"object"!=typeof e)return e;if(!e.responseContext&&!e.playabilityStatus)return e;y++;const t=L("gate"),n=function(e){if(!e||"object"!=typeof e)return;const t=e.playabilityStatus;if(t&&t.status)return t.status;const n=e.playerResponse&&e.playerResponse.playabilityStatus;return n&&n.status?n.status:void 0}(e);if(!t&&wc(n)){w=function(e){if(!e||"object"!=typeof e)return"";const t=e.videoDetails&&e.videoDetails.videoId;if(t)return t;const n=e.playerResponse&&e.playerResponse.videoDetails;return n&&n.videoId||""}(e)||p||"";const t=`${p}|${n}`;return t!==m&&(m=t,c("info",`Response is ${n} — a gate, not a spoof failure; state stays ${d}.`)),e}const r=E(e);let o=!1;for(const e of gc)if(-1!==r.indexOf(e)){o=!0;break}if(o){if(!(t&&-1!==r.indexOf("CONTENT_CHECK_REQUIRED")))return(e=>{const t=dc[d]||fc;c("info",`State: ${d} → ${t} (${e})`),d=t})("response had error marker"),e}for(const t of _(e))if(d===ic&&B(t),d===uc){const e=S(t,"playerConfig","granularVariableSpeedConfig");e&&(e.maximumPlaybackRate=200,e.minimumPlaybackRate=25)}}catch(e){}return e}));mt(Q,$),x(2,window.JSON,"parse",Q,"JSON.parse");const K=window.TextEncoder.prototype.encode,Y=l(K,(function(){try{const e=X(arguments[0]);null!==e&&(arguments[0]=e)}catch(e){}return o(K,this,arguments)}));mt(Y,K),x(3,window.TextEncoder.prototype,"encode",Y,"TextEncoder.prototype.encode");const Z=new Proxy(window.Request,{construct(e,t,n){try{const e=t[0],n=t[1];if(-1!==("string"==typeof e?e:e&&"string"==typeof e.url?e.url:"").indexOf("youtubei")&&n){const e=X(n.body);null!==e&&(n.body=e)}}catch(e){}return Reflect.construct(e,t,n)}});x(4,window,"Request",Z,"Request");const ee=window.XMLHttpRequest.prototype.send,te=l(ee,(function(){try{const e=arguments[0],t=Ka.isArray(e),n=X(t?e[0]:e);null!==n&&(t?e[0]=n:arguments[0]=n)}catch(e){}return o(ee,this,arguments)}));mt(te,ee),x(5,window.XMLHttpRequest.prototype,"send",te,"XMLHttpRequest.prototype.send");const ne={apply(e,t,n){const r=Reflect.apply(e,t,n);try{if(r&&r.responseContext)for(const e of _(r))delete e.adSlots,delete e.playerAds,B(e)}catch(e){}return r}},re={apply(e,t,n){try{const e=n[0];if(e&&"string"==typeof e.value&&-1!==e.value.indexOf("playerResponse")){let t=e.value;const r=-1!==oc.location.href.indexOf("/watch"),o=-1!==t.indexOf("cards")&&-1===t.indexOf('"miniplayer"');(r||o)&&-1!==t.indexOf('"muteOnStart":true')&&(t=t.replace('"muteOnStart":true','"muteOnStart":false'),t=t.replace('"youThereRenderer":','"no_youThereRenderer":')),t=t.replace(/"(adSlots|playerAds)":/g,'"no_ads":'),e.value=t,n[0]=e}}catch(e){}return Reflect.apply(e,t,n)}},oe=window.Promise.prototype.then,se=l(oe,(function(){if(H())return o(oe,this,arguments);try{const e=arguments[0];if("function"==typeof e){const t=e.toString();-1!==t.indexOf("jspbResponseCtor")?arguments[0]=new Proxy(e,ne):-1!==t.indexOf(".next(")&&(arguments[0]=new Proxy(e,re))}}catch(e){}return o(oe,this,arguments)}));mt(se,oe),x(6,window.Promise.prototype,"then",se,"Promise.prototype.then");const ie=window.Node.prototype.appendChild,ae=l(ie,(function(){const e=o(ie,this,arguments);if(q())return e;try{e instanceof i&&"about:blank"===e.src&&e.contentWindow&&(e.contentWindow.fetch=oc.fetch,e.contentWindow.Request=oc.Request)}catch(e){}return e}));mt(ae,ie),x(7,window.Node.prototype,"appendChild",ae,"Node.prototype.appendChild");let ce=!1,le=0,ue=!1;const fe=new tc,de=a&&a.prototype&&a.prototype.getItem,pe=[];for(const e of["sessionStorage","localStorage"])try{oc[e]&&pe.push(oc[e])}catch(e){}const he=()=>{if("function"!=typeof de)return!1;for(const e of pe)try{const t=o(de,e,["yt-player-volume"]);if("string"!=typeof t||0===t.length)continue;const n=$(t),r=n&&n.data,s="string"==typeof r?$(r):r;if(s&&"boolean"==typeof s.muted)return s.muted||0===s.volume}catch(e){}return!1},ye=()=>!H(),ge=(e,t,n,r)=>{g++;const o=(e=>{let t=!1;try{const e=nc.getElementById("movie_player");e&&"function"==typeof e.unMute&&(e.unMute(),t=!0,"function"==typeof e.getVolume&&"function"==typeof e.setVolume&&0===e.getVolume()&&e.setVolume(100))}catch(e){}try{e&&e.muted&&(e.muted=!1)}catch(e){}return t})(e);c("info",`${t} ${n} for videoId=${r} — unmuted (via `+(o?"player.unMute()":"element")+").")},me=(e,t,n)=>{if("playing"===n&&(t.playingAt=Ya.now(),t.lateReverts=0),!ye())return;if(!e.muted)return void(ce=!1);const r=S(W(),"videoDetails","videoId")||"?",o=`[video.${n}]`;if(j&&((e,t,n)=>"volumechange"===e&&(ue||0!==le&&Ya.now()-le<M)?(ce=!0,c("info",`${t} mute within user-gesture window — remembering + respecting user mute (videoId=${n}).`),!0):("playing"===e&&!ce&&he()&&(ce=!0,c("info",`${t} stored player preference is muted — treating as user mute.`)),!!ce&&(c("info",`${t} muted — user mute active, respecting (videoId=${n}).`),!0)))(n,o,r))return;let s="muted at first playing";const i="volumechange"===n;if(i){if(0===t.playingAt)return;const e=Ya.now()-t.playingAt;if(e>=I||t.lateReverts>=5)return;s=`late mute at +${e}ms after playing`}const a=()=>{i&&t.lateReverts++,ge(e,o,s,r)};if(j)return void a();const l=()=>{!e.muted||!ye()||t.lateReverts>=5||(he()?c("info",`${o} muted — stored preference says the user muted, respecting (videoId=${r}).`):a())};i&&C>0?window.setTimeout((()=>{try{l()}catch(e){}}),C):l()},we=()=>{if(H())return;const e=(()=>{const e=nc.getElementById("movie_player");return e?e.querySelector("video.html5-main-video")||e.querySelector("video.video-stream"):null})();if(!e||fe.has(e))return;fe.add(e);const t={playingAt:0,lateReverts:0};for(const n of["playing","volumechange"])e.addEventListener(n,(()=>{try{me(e,t,n)}catch(e){}}));c("info",`[video-watcher] attached to <video> element (late-mute window=${I}ms).`)};if(ve=10,!O.has(ve)){we(),new MutationObserver(we).observe(nc,{childList:!0,subtree:!0}),nc.addEventListener("yt-navigate-finish",we);const e=()=>{const e=()=>{le=Ya.now()},t=e=>{const t=e.target;return!(!t||"function"!=typeof t.closest||!t.closest(".ytp-volume-area, .ytp-mute-button, .ytp-volume-panel"))},n=(e,t)=>{nc.addEventListener(e,(e=>{try{t(e)}catch(e){}}),!0)},r=()=>{ue&&(ue=!1,e())};n("pointerdown",(n=>{t(n)?(ue=!0,e()):ue=!1}));for(const e of["pointerup","pointercancel"])n(e,r);oc.addEventListener("blur",r,!0);for(const r of["click","wheel"])n(r,(n=>{t(n)&&e()}));nc.addEventListener("keydown",(t=>{try{const n=t.key,r=nc.activeElement;if("m"===n||"M"===n){const t=r&&r.tagName?r.tagName:"";if("INPUT"===t||"TEXTAREA"===t||r&&r.isContentEditable)return;return void e()}("ArrowUp"===n||"ArrowDown"===n)&&r&&"function"==typeof r.closest&&r.closest("#movie_player")&&e()}catch(e){}}),!0)};j&&e()}var ve;c("info",`Installed. Starting state: ${d}. Hooks: JSON.{stringify,parse}, TextEncoder.encode, Request, XMLHttpRequest.send, Promise.then, Node.appendChild, video-unmute. Counters: ${h} mutations, ${y} responses inspected, ${v.gate} gate skips, ${v.preview} preview skips, ${v.excluded} excluded requests, ${g} video-element unmutes. Windows: late-mute=${I}ms, `+(j?`user-gesture=${M}ms (user mute from volume-control gestures).`:`storage-check delay=${C}ms.`)+(O.size>0?` Disabled hooks: ${[...O].join(",")}.`:"")+(T.size>0?` Legacy behaviour: ${[...T].join(",")}.`:"")+function(e){if(0===e.allow.length&&0===e.deny.length)return"";const t=[];e.allow.length>0&&t.push("allow=["+e.allow.join(",")+"]");e.deny.length>0&&t.push("deny=["+e.deny.join(",")+"]");return" Path filter: "+t.join(" ")+"."}(k)),f()},"tmp-yt-force-reload":function(e,t,n,r){if(Oc)return;Oc=!0;const o=ct("tmp-yt-force-reload"),{mark:s,end:i}=tt("tmp-yt-force-reload");s();const a=(()=>{const e="string"==typeof n?n.toString():"0",t=xc(e,10);return isNaN(t)||t<0?0:t})(),c="every"===("string"==typeof e?e.toString():"").toLowerCase()?"every":"first",l=(()=>{const e=("string"==typeof t?t.toString():"").toLowerCase();return"dom"===e||"player"===e||"both"===e?e:"none"})(),u=function(e){const t=[],n=[];if("string"!=typeof e||0===e.length)return{allow:t,deny:n};const r=e.split(/\s+/);for(let e=0;e<r.length;e++){const o=r[e];o&&("!"===o.charAt(0)&&o.length>1?n.push(o.slice(1).toLowerCase()):t.push(o.toLowerCase()))}return{allow:t,deny:n}}(r),f=Ec.now();let d="",p=0,h=!1;const y=new Sc;let g=!1,m=0;const w=()=>{if("none"===l)return;if(-1===kc.location.href.indexOf("/watch?"))return;if(!jc(kc.location.href,u))return;const e=Rc.getElementById("movie_player");if(!e||"function"!=typeof e.loadVideoById)return;if(!(e=>{if("none"===l||!e)return!1;let t=!1,n=!1;if("dom"===l||"both"===l)try{t=e.classList.contains("ytp-error")||null!==e.querySelector(".ytp-error")}catch(e){}if("player"===l||"both"===l)try{const t="function"==typeof e.getPlayerResponse?e.getPlayerResponse():null,r=t&&t.playabilityStatus&&t.playabilityStatus.status;n="string"==typeof r&&"OK"!==r&&"OK_LIMITED"!==r}catch(e){}return"both"===l?t&&n:"player"===l?n:t})(e))return;let t;try{t="function"==typeof e.getPlayerResponse?e.getPlayerResponse():null}catch(e){t=null}const n=t&&t.videoDetails&&t.videoDetails.videoId;if("string"!=typeof n||""===n)return;if(y.has(n))return;y.add(n);const r=t.playerConfig&&t.playerConfig.playbackStartConfig&&t.playerConfig.playbackStartConfig.startSeconds||0;m++;const s=m,i=Ec.now()-f,a=t&&t.playabilityStatus&&t.playabilityStatus.status;o("info",`error#${s} [+${i}ms] Error detected for "${n}" (signal=${l}, playabilityStatus=${a}). Firing loadVideoById("${n}", ${r}).`);try{e.loadVideoById(n,r)}catch(e){o("error",`error#${s} loadVideoById threw: ${e}`)}},v=()=>{if(h)return!0;if(-1===kc.location.href.indexOf("/watch?"))return!1;if(!jc(kc.location.href,u))return!1;const e=Rc.getElementById("movie_player");if(!e||"function"!=typeof e.loadVideoById)return!1;let t;(e=>{if("none"===l)return;if(g||!e)return;g=!0,new $c((()=>{w()})).observe(e,{attributes:!0,attributeFilter:["class"],childList:!0,subtree:!0}),o("info",`Error arm attached to movie_player (signal=${l}).`),w()})(e);try{t="function"==typeof e.getPlayerResponse?e.getPlayerResponse():null}catch(e){t=null}const n=t&&t.videoDetails&&t.videoDetails.videoId;if("string"!=typeof n||""===n)return!1;if(n===d)return!1;const r=Tc(e,"getPlayerState"),s=Tc(e,"getCurrentTime"),i=Tc(e,"getVideoLoadedFraction"),y=Tc(e,"getDuration"),m=Tc(e,"getPlayerStateObject"),v=`state=${r}, current=${s}, loadedFraction=${i}, duration=${y}, isBuffering=${m&&m.isBuffering}`;let b,E;if(1===r||2===r||0===r?(b=!1,E="already playing/paused/ended"):3===r&&"number"==typeof s&&s>=1&&("number"==typeof i&&i>=.05)?(b=!1,E="mid-playback buffer"):(b=!0,E="fresh / pre-playback"),!b)return d=n,o("info",`Skipping reload for "${n}": ${E}. ${v}`),!0;const $=t.playerConfig&&t.playerConfig.playbackStartConfig&&t.playerConfig.playbackStartConfig.startSeconds||0;d=n,p++;const S=p,R=n,x=$,P=()=>{try{const t=Ec.now()-f;o("info",`#${S} [+${t}ms] Firing loadVideoById("${R}", ${x}). ${v}`),e.loadVideoById(R,x)}catch(e){o("error",`#${S} loadVideoById threw: ${e}`)}};return a>0?Pc(P,a):P(),"first"===c&&(h=!0,o("info","first-mode: disabling further reloads after this fire.")),!0},b=()=>{if(v())return;let e=new $c((()=>{v()&&e&&(e.disconnect(),e=null)}));e.observe(Rc,{childList:!0,subtree:!0}),Pc((()=>{e&&(e.disconnect(),e=null)}),1e4)};"loading"===Rc.readyState?Rc.addEventListener("DOMContentLoaded",b):b(),Rc.addEventListener("yt-navigate-finish",(()=>{let e=30;const t=()=>{v()||(e--,e<=0||Pc(t,100))};Pc(t,100)})),o("info","Installed. Mode="+c+". "+("first"===c?"Fires once on the first video, then disables.":"Fires on every new video (cold load + SPA nav).")+(a>0?` +${a}ms delay.`:"")+("none"===l?" Error arm disabled.":` Error arm via ${l} signal (1 reload/video).`)+function(e){if(0===e.allow.length&&0===e.deny.length)return"";const t=[];e.allow.length>0&&t.push("allow=["+e.allow.join(",")+"]");e.deny.length>0&&t.push("deny=["+e.deny.join(",")+"]");return" Path filter: "+t.join(" ")+"."}(u)),i()}};
const snippets=Ac;
let context;
for (const [name, ...args] of filters) {
if (snippets.hasOwnProperty(name)) {
try { context = snippets[name].apply(context, args); }
catch (error) { console.error(error); }
}
}
context = void 0;
};
const graph = new Map([["abort-current-inline-script",null],["abort-on-iframe-property-read",null],["abort-on-iframe-property-write",null],["abort-on-property-read",null],["abort-on-property-write",null],["array-override",null],["blob-override",null],["cookie-remover",null],["debug",null],["event-override",null],["freeze-element",null],["hide-if-canvas-contains",null],["hide-if-shadow-contains",null],["json-override",null],["json-prune",null],["map-override",null],["override-property-read",null],["prevent-element-src-loading",null],["prevent-listener",null],["prevent-window-open",null],["profile",null],["replace-argument",null],["replace-fetch-request",null],["replace-fetch-response",null],["replace-outbound-value",null],["replace-xhr-request",null],["replace-xhr-response",null],["strip-fetch-query-parameter",null],["timer-override",null],["trace",null],["tmp-empty-gam-response",null],["tmp-yt-buffering-spoof",null],["tmp-yt-force-reload",null]]);
callback.get = snippet => graph.get(snippet);
callback.has = snippet => graph.has(snippet);
callback.getGraph = () => graph;
callback.setEnvironment = env => {
  if (typeof currentEnvironment !== "undefined")
    currentEnvironment = env;
};
callback.setDebugStyle = styles => {
  if (typeof currentEnvironment !== "undefined")
  {
    delete currentEnvironment.initial;
    currentEnvironment.debugCSSProperties = styles;
  }
    
};
callback.getEnvironment = () => currentEnvironment;
/* harmony default export */ const main = (callback);
;// ./src/content/shared/constants.js
/*
 * This file is part of eyeo's Web Extension Ad Blocking Toolkit (EWE),
 * Copyright (C) 2006-present eyeo GmbH
 *
 * EWE is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * EWE is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with EWE.  If not, see <http://www.gnu.org/licenses/>.
 */

/**
 * Prefix that should be used for storage and synchronization to avoid conflicts
 * when multiple extensions are installed in the same session.
 *
 * !!! IMPORTANT - DO NOT CHANGE THIS VALUE !!!
 * This exact string "abp" is hardcoded in the build
 * configurations and is replaced during the build process with host-specific
 * values (e.g., "ab" for Adblock, "abp" for Adblock Plus).
 *
 * If you change this value, the build process will NOT replace it, and the
 * extension will fail to work properly due to namespace conflicts.
 *
 * Build configuration references:
 * - host/adblock/build/config/base.mjs (replacements.search)
 * - host/adblockplus/build/webext/config/base.mjs (replacements.search)
 *
 * @type {string}
 */
const HOST_PREFIX_TO_REPLACE = "abp";

/**
 * Dataset key used to exchange the communication channel name between content
 * scripts in different contexts (main world and isolated world)
 * @type {string}
 */
const COMMS_CHANNEL_DATASET_KEY = `${HOST_PREFIX_TO_REPLACE}FiltersChannel`;

/**
 * Event used to communicate between content script contexts
 * @type {string}
 */
const HANDSHAKE_EVENT_NAME = `${HOST_PREFIX_TO_REPLACE}-handshake`;

/**
 * Storage key used to cache the filters config in content scripts
 * @type {string}
 */
const CACHED_FILTERS_CONFIG_KEY = `${HOST_PREFIX_TO_REPLACE}-filters-config`;

;// ./src/all/snippets.js
/**
 * CSS properties applied to elements hidden in debug mode
 * @type {string[][]}
 */
const DEBUG_CSS_PROPERTIES = [
    ["background", "repeating-linear-gradient(to bottom, #e67370 0, #e67370 9px, white 9px, white 10px)"],
    ["outline", "solid red"]
  ];
  
;// ./src/content/main/shims/storage.js
/*
 * This file is part of eyeo's Web Extension Ad Blocking Toolkit (EWE),
 * Copyright (C) 2006-present eyeo GmbH
 *
 * EWE is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * EWE is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with EWE.  If not, see <http://www.gnu.org/licenses/>.
 */

/* eslint-disable no-extend-native */

function shimStorage(CACHED_FILTERS_CONFIG_KEY) {
  // =================== Secured copies of native functions ====================
  // These are captured before page scripts run.
  // Used inside Proxy apply handlers which run after page scripts.
  const {parse: $JSONparse, stringify: $JSONstringify} = JSON;
  const {keys: $ObjectKeys} = Object;
  const {
    apply: $ReflectApply,
    ownKeys: $ReflectOwnKeys,
    get: $ReflectGet,
    set: $ReflectSet,
    has: $ReflectHas,
    getOwnPropertyDescriptor: $ReflectGetOwnPropertyDescriptor,
    defineProperty: $ReflectDefineProperty,
    deleteProperty: $ReflectDeleteProperty
  } = Reflect;
  const {filter: $ArrayFilter} = Array.prototype;
  const {get: $MapGet, set: $MapSet, has: $MapHas} = Map.prototype;
  const $String = String;

  // Helpers using secured copies
  const filter = (arr, fn) => $ReflectApply($ArrayFilter, arr, [fn]);
  const mapGet = (map, key) => $ReflectApply($MapGet, map, [key]);
  const mapSet = (map, key, val) => $ReflectApply($MapSet, map, [key, val]);
  const mapHas = (map, key) => $ReflectApply($MapHas, map, [key]);

  // Need to unwrap our own proxies when multiple extensions run this shim.
  const realLocalStorage = window.localStorage;
  const realSessionStorage = window.sessionStorage;
  let localStorageProxy;
  let sessionStorageProxy;
  function unwrapStorage(storage) {
    if (storage === localStorageProxy) {
      return realLocalStorage;
    }
    if (storage === sessionStorageProxy) {
      return realSessionStorage;
    }
    return storage;
  }

  const originalToStrings = new Map();

  const storageGetItemDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "getItem"
  );
  const originalStorageGetItem = storageGetItemDesc.value;

  // =================== Conditional application of the shim ===================
  function shouldShimStorage() {
    const config = getConfig(window.sessionStorage) ||
      getConfig(window.localStorage);
    return Boolean(config);
  }

  if (!shouldShimStorage()) {
    return;
  }

  // ===================== Storage.prototype.getItem ======================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/getItem
  function getConfig(storage) {
    try {
      const configSerialized = $ReflectApply(
        originalStorageGetItem, unwrapStorage(storage),
        [CACHED_FILTERS_CONFIG_KEY]
      );
      if (configSerialized) {
        return $JSONparse(configSerialized);
      }
    }
    catch (e) {
      // If we can't parse, return null
    }
    return null;
  }

  function websiteHasValue(config) {
    return config && typeof config.websiteValue === "string";
  }
  const storageGetItemProxy = new Proxy(originalStorageGetItem, {
    apply(target, thisArg, argumentsList) {
      const key = argumentsList[0];
      const unwrappedThis = unwrapStorage(thisArg);
      if (key === CACHED_FILTERS_CONFIG_KEY) {
        const config = getConfig(unwrappedThis);
        if (websiteHasValue(config)) {
          return config.websiteValue;
        }
        return null;
      }
      return $ReflectApply(target, unwrappedThis, argumentsList);
    }
  });
  Object.defineProperty(Storage.prototype, "getItem", {
    ...storageGetItemDesc,
    value: storageGetItemProxy
  });
  mapSet(
    originalToStrings,
    storageGetItemProxy,
    originalStorageGetItem.toString.bind(originalStorageGetItem)
  );

  // ===================== Storage.prototype.setItem ===========================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem
  const storageSetItemDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "setItem"
  );
  const originalStorageSetItem = storageSetItemDesc.value;
  const storageSetItemProxy = new Proxy(originalStorageSetItem, {
    apply(target, thisArg, argumentsList) {
      const key = argumentsList[0];
      const unwrappedThis = unwrapStorage(thisArg);
      if (key === CACHED_FILTERS_CONFIG_KEY) {
        const config = getConfig(unwrappedThis) || {};
        config.websiteValue = $String(argumentsList[1]);
        $ReflectApply(
          target,
          unwrappedThis,
          [CACHED_FILTERS_CONFIG_KEY, $JSONstringify(config)]
        );
        return void 0;
      }
      return $ReflectApply(target, unwrappedThis, argumentsList);
    }
  });
  Object.defineProperty(Storage.prototype, "setItem", {
    ...storageSetItemDesc,
    value: storageSetItemProxy
  });
  mapSet(
    originalToStrings,
    storageSetItemProxy,
    originalStorageSetItem.toString.bind(originalStorageSetItem)
  );

  // ================== Storage.prototype.removeItem ==========================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem
  const storageRemoveItemDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "removeItem"
  );
  const originalStorageRemoveItem = storageRemoveItemDesc.value;
  const storageRemoveItemProxy = new Proxy(originalStorageRemoveItem, {
    apply(target, thisArg, argumentsList) {
      const key = argumentsList[0];
      const unwrappedThis = unwrapStorage(thisArg);
      if (key === CACHED_FILTERS_CONFIG_KEY) {
        const config = getConfig(unwrappedThis);
        if (websiteHasValue(config)) {
          delete config.websiteValue;
          $ReflectApply(
            originalStorageSetItem,
            unwrappedThis, [CACHED_FILTERS_CONFIG_KEY, $JSONstringify(config)]
          );
        }
        return void 0;
      }
      return $ReflectApply(target, unwrappedThis, argumentsList);
    }
  });
  Object.defineProperty(Storage.prototype, "removeItem", {
    ...storageRemoveItemDesc,
    value: storageRemoveItemProxy
  });
  mapSet(
    originalToStrings,
    storageRemoveItemProxy,
    originalStorageRemoveItem.toString.bind(originalStorageRemoveItem)
  );

  // ==================== Storage.prototype.clear ============================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/clear
  const storageClearDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "clear"
  );
  const originalStorageClear = storageClearDesc.value;
  const storageClearProxy = new Proxy(originalStorageClear, {
    apply(target, thisArg, argumentsList) {
      const unwrappedThis = unwrapStorage(thisArg);
      const config = getConfig(unwrappedThis);
      if (config) {
        delete config.websiteValue;
      }

      $ReflectApply(target, unwrappedThis, argumentsList);

      // Restore our config (without websiteValue)
      if (config && $ObjectKeys(config).length > 0) {
        $ReflectApply(
          originalStorageSetItem,
          unwrappedThis, [CACHED_FILTERS_CONFIG_KEY, $JSONstringify(config)]
        );
      }
      return void 0;
    }
  });
  Object.defineProperty(Storage.prototype, "clear", {
    ...storageClearDesc,
    value: storageClearProxy
  });
  mapSet(
    originalToStrings,
    storageClearProxy,
    originalStorageClear.toString.bind(originalStorageClear)
  );

  // ===================== Storage.prototype.key ===============================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/key
  const storageKeyDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "key"
  );
  const originalStorageKey = storageKeyDesc.value;
  const storageKeyProxy = new Proxy(originalStorageKey, {
    apply(target, thisArg, argumentsList) {
      const unwrappedThis = unwrapStorage(thisArg);
      const config = getConfig(unwrappedThis);
      if (!config || websiteHasValue(config)) {
        return $ReflectApply(target, unwrappedThis, argumentsList);
      }

      const requestedIndex = argumentsList[0];
      for (let i = 0; i <= requestedIndex; i++) {
        const key = $ReflectApply(target, unwrappedThis, [i]);
        if (key === CACHED_FILTERS_CONFIG_KEY) {
          return $ReflectApply(target, unwrappedThis, [requestedIndex + 1]);
        }
      }
      return $ReflectApply(target, unwrappedThis, argumentsList);
    }
  });
  Object.defineProperty(Storage.prototype, "key", {
    ...storageKeyDesc,
    value: storageKeyProxy
  });
  mapSet(
    originalToStrings,
    storageKeyProxy,
    originalStorageKey.toString.bind(originalStorageKey)
  );

  // =================== Storage.prototype.length ============================
  // @docs https://developer.mozilla.org/en-US/docs/Web/API/Storage/length
  const storageLengthDesc = Object.getOwnPropertyDescriptor(
    Storage.prototype, "length"
  );
  const originalStorageLengthGetter = storageLengthDesc.get;
  Object.defineProperty(Storage.prototype, "length", {
    ...storageLengthDesc,
    get() {
      const unwrappedThis = unwrapStorage(this);
      const originalLength =
        $ReflectApply(originalStorageLengthGetter, unwrappedThis, []);
      const config = getConfig(unwrappedThis);
      if (config && !websiteHasValue(config)) {
        return originalLength - 1;
      }
      return originalLength;
    }
  });

  // ================== Proxy wrapper for localStorage ===========
  // Handles: {...localStorage}, Object.keys(), Object.values(), for...in, etc.
  const methodProxyCache = new Map();

  function getMethodProxy(method) {
    if (mapHas(methodProxyCache, method)) {
      return mapGet(methodProxyCache, method);
    }
    const methodProxy = new Proxy(method, {
      apply(fn, thisArg, args) {
        return $ReflectApply(fn, thisArg, args);
      }
    });
    mapSet(methodProxyCache, method, methodProxy);
    // Register toString for the wrapper to preserve function name
    const originalMethod = mapGet(originalToStrings, method);
    if (originalMethod) {
      mapSet(originalToStrings, methodProxy, originalMethod);
    }
    return methodProxy;
  }

  const storageInstanceProxyConfig = {
    ownKeys(target) {
      const keys = $ReflectOwnKeys(target);
      const config = getConfig(target);
      if (config && !websiteHasValue(config)) {
        return filter(keys, key => key !== CACHED_FILTERS_CONFIG_KEY);
      }
      return keys;
    },

    // Required for spread operator
    getOwnPropertyDescriptor(target, prop) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        const config = getConfig(target);
        if (config && !websiteHasValue(config)) {
          return void 0; // Hide the property entirely
        }
        // When website has set a value, return a proper enumerable descriptor
        // with the website's value (not our internal config)
        if (websiteHasValue(config)) {
          return {
            value: config.websiteValue,
            writable: true,
            enumerable: true,
            configurable: true
          };
        }
      }
      return $ReflectGetOwnPropertyDescriptor(target, prop);
    },

    // Needed for 'in' operator
    has(target, prop) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        const config = getConfig(target);
        if (config && !websiteHasValue(config)) {
          return false;
        }
      }
      return $ReflectHas(target, prop);
    },

    // Forward get/set using original target so native methods work correctly
    get(target, prop) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        return target.getItem(CACHED_FILTERS_CONFIG_KEY);
      }
      // Return correct toStringTag so Object.prototype.toString returns
      // [object Storage] instead of [object Object] (for older Firefox)
      if (prop === Symbol.toStringTag) {
        return "Storage";
      }
      const value = $ReflectGet(target, prop, target);
      // For methods, wrap in a proxy to bind `this` to original target
      // while preserving toString behavior
      if (typeof value === "function") {
        return getMethodProxy(value);
      }
      return value;
    },

    set(target, prop, value) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        target.setItem(CACHED_FILTERS_CONFIG_KEY, value);
        return true;
      }
      return $ReflectSet(target, prop, value, target);
    },

    defineProperty(target, prop, descriptor) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        if ("value" in descriptor) {
          target.setItem(CACHED_FILTERS_CONFIG_KEY, descriptor.value);
        }
        return true;
      }
      return $ReflectDefineProperty(target, prop, descriptor);
    },

    deleteProperty(target, prop) {
      if (prop === CACHED_FILTERS_CONFIG_KEY) {
        target.removeItem(CACHED_FILTERS_CONFIG_KEY);
        return true;
      }
      return $ReflectDeleteProperty(target, prop);
    }
  };

  localStorageProxy = new Proxy(
    window.localStorage,
    storageInstanceProxyConfig
  );

  sessionStorageProxy = new Proxy(
    window.sessionStorage,
    storageInstanceProxyConfig
  );

  // Capture the native accessor getters before redefining.
  const localStorageDesc =
    Object.getOwnPropertyDescriptor(window, "localStorage");
  const sessionStorageDesc =
    Object.getOwnPropertyDescriptor(window, "sessionStorage");
  const nativeLocalStorageGetter = localStorageDesc && localStorageDesc.get;
  const nativeSessionStorageGetter =
    sessionStorageDesc && sessionStorageDesc.get;

  function localStorageGetter() {
    return localStorageProxy;
  }
  function sessionStorageGetter() {
    return sessionStorageProxy;
  }

  if (nativeLocalStorageGetter) {
    $ReflectDefineProperty(localStorageGetter, "name", {
      value: nativeLocalStorageGetter.name,
      configurable: true
    });
    mapSet(
      originalToStrings,
      localStorageGetter,
      nativeLocalStorageGetter.toString.bind(nativeLocalStorageGetter)
    );
  }
  if (nativeSessionStorageGetter) {
    $ReflectDefineProperty(sessionStorageGetter, "name", {
      value: nativeSessionStorageGetter.name,
      configurable: true
    });
    mapSet(
      originalToStrings,
      sessionStorageGetter,
      nativeSessionStorageGetter.toString.bind(nativeSessionStorageGetter)
    );
  }

  Object.defineProperty(window, "localStorage", {
    get: localStorageGetter,
    configurable: true,
    enumerable: true
  });

  Object.defineProperty(window, "sessionStorage", {
    get: sessionStorageGetter,
    configurable: true,
    enumerable: true
  });

  // ===================== Function.prototype.toString =========================
  // @docs https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString
  const functionToStringDesc = Object.getOwnPropertyDescriptor(
    Function.prototype, "toString"
  );
  const originalFunctionToString = functionToStringDesc.value;
  const functionToStringProxy = new Proxy(originalFunctionToString, {
    apply(target, thisArg, argumentsList) {
      // Call "super" first, just in case the function was overwritten and had
      // checks if it was called
      const r = $ReflectApply(target, thisArg, argumentsList);

      const restoredToString = mapGet(originalToStrings, thisArg);
      if (restoredToString) {
        return $ReflectApply(restoredToString, thisArg, argumentsList);
      }

      return r;
    }
  });
  Object.defineProperty(Function.prototype, "toString", {
    ...functionToStringDesc,
    value: functionToStringProxy
  });
  mapSet(
    originalToStrings,
    functionToStringProxy,
    originalFunctionToString.toString.bind(originalFunctionToString)
  );
}

;// ./src/content/shared/helpers.js
/*
 * This file is part of eyeo's Web Extension Ad Blocking Toolkit (EWE),
 * Copyright (C) 2006-present eyeo GmbH
 *
 * EWE is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * EWE is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with EWE.  If not, see <http://www.gnu.org/licenses/>.
 */



/**
 * Claims a communication channel name from the document's dataset.
 *
 * If a channel name already exists in the dataset, it is consumed (removed
 * from the dataset and returned). If no channel name exists, the fallback
 * channel is stored in the dataset and returned.
 *
 * This mechanism ensures that only one content script can claim the
 * channel name at a time, preventing conflicts when the main world
 * and isolated world scripts execution order is not consistent.
 * @see https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/139#changes_for_add-on_developers
 * @see https://bugzil.la/1792685
 * @see https://eyeo.atlassian.net/wiki/spaces/B2C/pages/1666678786/Content-script+based+snippets
 *
 * @param {string} fallbackChannel - The channel name to use and store if
 *   none is present.
 * @returns {string} The claimed channel name (either the existing one
 *   or the fallback).
 */
function claimCommsChannel(fallbackChannel) {
  let channelName = document.documentElement.dataset[COMMS_CHANNEL_DATASET_KEY];

  if (!channelName) {
    channelName = fallbackChannel;
    document.documentElement.dataset[COMMS_CHANNEL_DATASET_KEY] = channelName;
  }
  else {
    delete document.documentElement.dataset[COMMS_CHANNEL_DATASET_KEY];
  }

  return channelName;
}

;// ./src/all/errors.js
/*
 * This file is part of eyeo's Web Extension Ad Blocking Toolkit (EWE),
 * Copyright (C) 2006-present eyeo GmbH
 *
 * EWE is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * EWE is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with EWE.  If not, see <http://www.gnu.org/licenses/>.
 */

const ERROR_NO_CONNECTION = (/* unused pure expression or super */ null && ("Could not establish connection. " +
      "Receiving end does not exist."));
const ERROR_CLOSED_CONNECTION = (/* unused pure expression or super */ null && ("A listener indicated an asynchronous " +
      "response by returning true, but the message channel closed before a " +
      "response was received"));
// https://bugzilla.mozilla.org/show_bug.cgi?id=1578697
const ERROR_MANAGER_DISCONNECTED = "Message manager disconnected";

/**
 * Reconstructs an error from a serializable error object
 *
 * @param {Object} errorData - Error object
 *
 * @returns {Error} error
 */
function fromSerializableError(errorData) {
  const error = new Error(errorData.message);
  error.cause = errorData.cause;
  error.name = errorData.name;
  error.stack = errorData.stack;

  return error;
}

/**
 * Filters out `browser.runtime.sendMessage` errors to do with the receiving end
 * no longer existing.
 *
 * @param {Promise} promise The promise that should have "no connection" errors
 *   ignored. Generally this would be the promise returned by
 *   `browser.runtime.sendMessage`.
 * @return {Promise} The same promise, but will resolve with `undefined` instead
 *   of rejecting if the receiving end no longer exists.
 */
function ignoreNoConnectionError(promise) {
  return promise.catch(error => {
    if (typeof error == "object" &&
        (error.message == ERROR_NO_CONNECTION ||
         error.message == ERROR_CLOSED_CONNECTION ||
         error.message == ERROR_MANAGER_DISCONNECTED)) {
      return;
    }

    throw error;
  });
}

/**
 * Creates serializable error object from given error
 *
 * @param {Error} error - Error
 *
 * @returns {Object} serializable error object
 */
function toSerializableError(error) {
  return {
    cause: error.cause instanceof Error ?
      toSerializableError(error.cause) :
      error.cause,
    message: error.message,
    name: error.name,
    stack: error.stack
  };
}

;// ./src/content/main/snippets.entry.js
/*
 * This file is part of eyeo's Web Extension Ad Blocking Toolkit (EWE),
 * Copyright (C) 2006-present eyeo GmbH
 *
 * EWE is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * EWE is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with EWE.  If not, see <http://www.gnu.org/licenses/>.
 */









// Use chrome.storage to detect if we're in an isolated world.
// Note: chrome.runtime is unreliable since other extensions may expose it
// in the main world.
const isMainWorld = !(
  (typeof chrome === "object" && !!chrome.storage) ||
  (typeof browser === "object" && !!browser.storage)
);

const nativeDispatch = document.dispatchEvent.bind(document);

// Get or create a unique channel name for communicating with the isolated world
const commsChannelName = claimCommsChannel(esm_browser_v4());

// Creates a sendSnippetHitEvent function that dispatches hit events back to
// the isolated world via the comms channel. The isolated-world listener
// receives, validates, and forwards the event to the telemetry pipeline.
const createMainWorldHitEventSender = (commsChannel, dispatch) => {
  const dispatchFn = dispatch || document.dispatchEvent.bind(document);
  return function sendSnippetHitEvent(filter, domain) {
    try {
      dispatchFn(new CustomEvent(commsChannel, {
        detail: {
          type: "ewe:snippet-hit",
          filter,
          domain
        }
      }));
    }
    catch (e) {
      // telemetry must never break snippet execution
    }
  };
};

const runStorageShim = (shimFn, configKey) => {
  try {
    if (typeof shimFn === "function" && configKey) {
      shimFn(configKey);
    }
  }
  catch (err) {
    // It would be good to report this error to Sentry, but we don't currently
    // have a way to do that from the main world.
  }
};

const runSnippets = snippetsConfig => {
  const {callback, filters, env, commsChannel, serializeError,
    dispatchFn} = snippetsConfig;

  if (filters.length) {
    try {
      callback(env, ...filters);
    }
    catch (e) {
      // It would be good to report this error to Sentry, but we don't currently
      // have a way to do that from the main world.
      const errorEvent = new CustomEvent(commsChannel, {
        detail: {
          type: "ewe:main-error",
          error: serializeError(e)
        }
      });
      dispatchFn(errorEvent);
    }
  }
};

const createTrustedScriptPolicy = () => {
  const isTrustedTypesSupported = typeof trustedTypes !== "undefined";
  let policy = null;

  try {
    if (isTrustedTypesSupported) {
      policy = trustedTypes.createPolicy(esm_browser_v4(), {
        createScript: code => code,
        createScriptURL: url => url
      });
    }
  }
  catch (_) {
  }
  return policy;
};

const injectScript = (executable, policy) => {
  const script = document.createElement("script");
  script.type = "application/javascript";
  script.async = false;

  if (policy) {
    script.textContent = policy.createScript(executable);
  }
  else {
    script.textContent = executable;
  }

  try {
    document.documentElement.appendChild(script);
  }
  catch (_) {}
  document.documentElement.removeChild(script);
};

const appendSnippets = snippetsConfig => {
  const policy = createTrustedScriptPolicy();
  const {
    callback,
    filters,
    env,
    shimFn,
    shimConfigKey,
    commsChannel,
    serializeError
  } = snippetsConfig;

  const snippetsCode = filters.length ? `
    const callback = (${callback});
    const runSnippets = (${runSnippets});
    const serializeError = (${serializeError});
    const createHitSender = (${createMainWorldHitEventSender});
    const env = ${JSON.stringify(env)};
    env.sendSnippetHitEvent = createHitSender(
      "${commsChannel}", null
    );
    const snippetsConfig = {
      callback,
      env,
      filters: ${JSON.stringify(filters)},
      commsChannel: "${commsChannel}",
      serializeError,
      dispatchFn: document.dispatchEvent.bind(document)
    };
    runSnippets(snippetsConfig);
  ` : "";

  const code = `(function () {
    const shimFn = (${shimFn});
    const shimConfigKey = "${shimConfigKey}";
    const runStorageShim = (${runStorageShim});
    runStorageShim(shimFn, shimConfigKey);
    ${snippetsCode}
  })();`;

  injectScript(code, policy);
};

const onFiltersReceived = event => {
  if (!event || !event.detail) {
    return;
  }

  const {type, filters, debug} = event.detail;

  // ignore other events that are not related to filters config
  if (type !== "ewe:filters-config") {
    return;
  }

  // Check which snippets need to be executed in the main world.
  const mainSnippets = [];
  for (const filter of filters) {
    for (const [name, ...args] of filter) {
      if (main.has(name)) {
        mainSnippets.push([name, ...args]);
      }
    }
  }

  // sendDetectionEvent is intentionally not included in the main world env.
  // Detection events rely on ServerLogger and Sentry, which require extension
  // API access only available in the isolated world. See snippet-events.js.
  const snippetsConfig = {
    callback: main,
    env: {
      debugCSSProperties: debug ? DEBUG_CSS_PROPERTIES : null,
      sendSnippetHitEvent: createMainWorldHitEventSender(
        commsChannelName, isMainWorld ? nativeDispatch : null
      )
    },
    filters: mainSnippets,
    shimFn: shimStorage,
    shimConfigKey: CACHED_FILTERS_CONFIG_KEY,
    commsChannel: commsChannelName,
    serializeError: toSerializableError,
    dispatchFn: nativeDispatch
  };

  // If this script is injected into the main world we can execute directly.
  // If we are on isolated world (MV2), we need to create an inline script to
  // inject the snippets into page context.
  if (isMainWorld) {
    runStorageShim(shimStorage, CACHED_FILTERS_CONFIG_KEY);
    runSnippets(snippetsConfig);
  }
  else {
    appendSnippets(snippetsConfig);
  }
};

document.addEventListener(commsChannelName, onFiltersReceived);
document.dispatchEvent(new CustomEvent(HANDSHAKE_EVENT_NAME));

/******/ })()
;
