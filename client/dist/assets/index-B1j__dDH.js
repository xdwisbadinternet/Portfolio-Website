function Cy(a,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in a)){const o=Object.getOwnPropertyDescriptor(n,s);o&&Object.defineProperty(a,s,o.get?o:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(a,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const u of o.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function $0(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var wd={exports:{}},Ko={},Ad={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function Py(){if(__)return pt;__=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),o=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function _(I){return I===null||typeof I!="object"?null:(I=g&&I[g]||I["@@iterator"],typeof I=="function"?I:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function v(I,X,me){this.props=I,this.context=X,this.refs=M,this.updater=me||S}v.prototype.isReactComponent={},v.prototype.setState=function(I,X){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,X,"setState")},v.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function y(){}y.prototype=v.prototype;function w(I,X,me){this.props=I,this.context=X,this.refs=M,this.updater=me||S}var L=w.prototype=new y;L.constructor=w,E(L,v.prototype),L.isPureReactComponent=!0;var R=Array.isArray,D=Object.prototype.hasOwnProperty,N={current:null},T={key:!0,ref:!0,__self:!0,__source:!0};function P(I,X,me){var J,ge={},Me=null,Ie=null;if(X!=null)for(J in X.ref!==void 0&&(Ie=X.ref),X.key!==void 0&&(Me=""+X.key),X)D.call(X,J)&&!T.hasOwnProperty(J)&&(ge[J]=X[J]);var _e=arguments.length-2;if(_e===1)ge.children=me;else if(1<_e){for(var ze=Array(_e),yt=0;yt<_e;yt++)ze[yt]=arguments[yt+2];ge.children=ze}if(I&&I.defaultProps)for(J in _e=I.defaultProps,_e)ge[J]===void 0&&(ge[J]=_e[J]);return{$$typeof:a,type:I,key:Me,ref:Ie,props:ge,_owner:N.current}}function B(I,X){return{$$typeof:a,type:I.type,key:X,ref:I.ref,props:I.props,_owner:I._owner}}function O(I){return typeof I=="object"&&I!==null&&I.$$typeof===a}function V(I){var X={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(me){return X[me]})}var Q=/\/+/g;function ee(I,X){return typeof I=="object"&&I!==null&&I.key!=null?V(""+I.key):X.toString(36)}function z(I,X,me,J,ge){var Me=typeof I;(Me==="undefined"||Me==="boolean")&&(I=null);var Ie=!1;if(I===null)Ie=!0;else switch(Me){case"string":case"number":Ie=!0;break;case"object":switch(I.$$typeof){case a:case e:Ie=!0}}if(Ie)return Ie=I,ge=ge(Ie),I=J===""?"."+ee(Ie,0):J,R(ge)?(me="",I!=null&&(me=I.replace(Q,"$&/")+"/"),z(ge,X,me,"",function(yt){return yt})):ge!=null&&(O(ge)&&(ge=B(ge,me+(!ge.key||Ie&&Ie.key===ge.key?"":(""+ge.key).replace(Q,"$&/")+"/")+I)),X.push(ge)),1;if(Ie=0,J=J===""?".":J+":",R(I))for(var _e=0;_e<I.length;_e++){Me=I[_e];var ze=J+ee(Me,_e);Ie+=z(Me,X,me,ze,ge)}else if(ze=_(I),typeof ze=="function")for(I=ze.call(I),_e=0;!(Me=I.next()).done;)Me=Me.value,ze=J+ee(Me,_e++),Ie+=z(Me,X,me,ze,ge);else if(Me==="object")throw X=String(I),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.");return Ie}function te(I,X,me){if(I==null)return I;var J=[],ge=0;return z(I,J,"","",function(Me){return X.call(me,Me,ge++)}),J}function oe(I){if(I._status===-1){var X=I._result;X=X(),X.then(function(me){(I._status===0||I._status===-1)&&(I._status=1,I._result=me)},function(me){(I._status===0||I._status===-1)&&(I._status=2,I._result=me)}),I._status===-1&&(I._status=0,I._result=X)}if(I._status===1)return I._result.default;throw I._result}var W={current:null},Z={transition:null},Y={ReactCurrentDispatcher:W,ReactCurrentBatchConfig:Z,ReactCurrentOwner:N};function K(){throw Error("act(...) is not supported in production builds of React.")}return pt.Children={map:te,forEach:function(I,X,me){te(I,function(){X.apply(this,arguments)},me)},count:function(I){var X=0;return te(I,function(){X++}),X},toArray:function(I){return te(I,function(X){return X})||[]},only:function(I){if(!O(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},pt.Component=v,pt.Fragment=t,pt.Profiler=s,pt.PureComponent=w,pt.StrictMode=n,pt.Suspense=d,pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,pt.act=K,pt.cloneElement=function(I,X,me){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var J=E({},I.props),ge=I.key,Me=I.ref,Ie=I._owner;if(X!=null){if(X.ref!==void 0&&(Me=X.ref,Ie=N.current),X.key!==void 0&&(ge=""+X.key),I.type&&I.type.defaultProps)var _e=I.type.defaultProps;for(ze in X)D.call(X,ze)&&!T.hasOwnProperty(ze)&&(J[ze]=X[ze]===void 0&&_e!==void 0?_e[ze]:X[ze])}var ze=arguments.length-2;if(ze===1)J.children=me;else if(1<ze){_e=Array(ze);for(var yt=0;yt<ze;yt++)_e[yt]=arguments[yt+2];J.children=_e}return{$$typeof:a,type:I.type,key:ge,ref:Me,props:J,_owner:Ie}},pt.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:o,_context:I},I.Consumer=I},pt.createElement=P,pt.createFactory=function(I){var X=P.bind(null,I);return X.type=I,X},pt.createRef=function(){return{current:null}},pt.forwardRef=function(I){return{$$typeof:c,render:I}},pt.isValidElement=O,pt.lazy=function(I){return{$$typeof:p,_payload:{_status:-1,_result:I},_init:oe}},pt.memo=function(I,X){return{$$typeof:h,type:I,compare:X===void 0?null:X}},pt.startTransition=function(I){var X=Z.transition;Z.transition={};try{I()}finally{Z.transition=X}},pt.unstable_act=K,pt.useCallback=function(I,X){return W.current.useCallback(I,X)},pt.useContext=function(I){return W.current.useContext(I)},pt.useDebugValue=function(){},pt.useDeferredValue=function(I){return W.current.useDeferredValue(I)},pt.useEffect=function(I,X){return W.current.useEffect(I,X)},pt.useId=function(){return W.current.useId()},pt.useImperativeHandle=function(I,X,me){return W.current.useImperativeHandle(I,X,me)},pt.useInsertionEffect=function(I,X){return W.current.useInsertionEffect(I,X)},pt.useLayoutEffect=function(I,X){return W.current.useLayoutEffect(I,X)},pt.useMemo=function(I,X){return W.current.useMemo(I,X)},pt.useReducer=function(I,X,me){return W.current.useReducer(I,X,me)},pt.useRef=function(I){return W.current.useRef(I)},pt.useState=function(I){return W.current.useState(I)},pt.useSyncExternalStore=function(I,X,me){return W.current.useSyncExternalStore(I,X,me)},pt.useTransition=function(){return W.current.useTransition()},pt.version="18.3.1",pt}var v_;function vp(){return v_||(v_=1,Ad.exports=Py()),Ad.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function by(){if(x_)return Ko;x_=1;var a=vp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,s=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var p,g={},_=null,S=null;h!==void 0&&(_=""+h),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(S=d.ref);for(p in d)n.call(d,p)&&!o.hasOwnProperty(p)&&(g[p]=d[p]);if(c&&c.defaultProps)for(p in d=c.defaultProps,d)g[p]===void 0&&(g[p]=d[p]);return{$$typeof:e,type:c,key:_,ref:S,props:g,_owner:s.current}}return Ko.Fragment=t,Ko.jsx=u,Ko.jsxs=u,Ko}var S_;function Ly(){return S_||(S_=1,wd.exports=by()),wd.exports}var it=Ly(),Be=vp();const uo=$0(Be),Dy=Cy({__proto__:null,default:uo},[Be]);var Bu={},Rd={exports:{}},ti={},Cd={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function Ny(){return y_||(y_=1,(function(a){function e(Z,Y){var K=Z.length;Z.push(Y);e:for(;0<K;){var I=K-1>>>1,X=Z[I];if(0<s(X,Y))Z[I]=Y,Z[K]=X,K=I;else break e}}function t(Z){return Z.length===0?null:Z[0]}function n(Z){if(Z.length===0)return null;var Y=Z[0],K=Z.pop();if(K!==Y){Z[0]=K;e:for(var I=0,X=Z.length,me=X>>>1;I<me;){var J=2*(I+1)-1,ge=Z[J],Me=J+1,Ie=Z[Me];if(0>s(ge,K))Me<X&&0>s(Ie,ge)?(Z[I]=Ie,Z[Me]=K,I=Me):(Z[I]=ge,Z[J]=K,I=J);else if(Me<X&&0>s(Ie,K))Z[I]=Ie,Z[Me]=K,I=Me;else break e}}return Y}function s(Z,Y){var K=Z.sortIndex-Y.sortIndex;return K!==0?K:Z.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;a.unstable_now=function(){return o.now()}}else{var u=Date,c=u.now();a.unstable_now=function(){return u.now()-c}}var d=[],h=[],p=1,g=null,_=3,S=!1,E=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(Z){for(var Y=t(h);Y!==null;){if(Y.callback===null)n(h);else if(Y.startTime<=Z)n(h),Y.sortIndex=Y.expirationTime,e(d,Y);else break;Y=t(h)}}function R(Z){if(M=!1,L(Z),!E)if(t(d)!==null)E=!0,oe(D);else{var Y=t(h);Y!==null&&W(R,Y.startTime-Z)}}function D(Z,Y){E=!1,M&&(M=!1,y(P),P=-1),S=!0;var K=_;try{for(L(Y),g=t(d);g!==null&&(!(g.expirationTime>Y)||Z&&!V());){var I=g.callback;if(typeof I=="function"){g.callback=null,_=g.priorityLevel;var X=I(g.expirationTime<=Y);Y=a.unstable_now(),typeof X=="function"?g.callback=X:g===t(d)&&n(d),L(Y)}else n(d);g=t(d)}if(g!==null)var me=!0;else{var J=t(h);J!==null&&W(R,J.startTime-Y),me=!1}return me}finally{g=null,_=K,S=!1}}var N=!1,T=null,P=-1,B=5,O=-1;function V(){return!(a.unstable_now()-O<B)}function Q(){if(T!==null){var Z=a.unstable_now();O=Z;var Y=!0;try{Y=T(!0,Z)}finally{Y?ee():(N=!1,T=null)}}else N=!1}var ee;if(typeof w=="function")ee=function(){w(Q)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,te=z.port2;z.port1.onmessage=Q,ee=function(){te.postMessage(null)}}else ee=function(){v(Q,0)};function oe(Z){T=Z,N||(N=!0,ee())}function W(Z,Y){P=v(function(){Z(a.unstable_now())},Y)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(Z){Z.callback=null},a.unstable_continueExecution=function(){E||S||(E=!0,oe(D))},a.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<Z?Math.floor(1e3/Z):5},a.unstable_getCurrentPriorityLevel=function(){return _},a.unstable_getFirstCallbackNode=function(){return t(d)},a.unstable_next=function(Z){switch(_){case 1:case 2:case 3:var Y=3;break;default:Y=_}var K=_;_=Y;try{return Z()}finally{_=K}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(Z,Y){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var K=_;_=Z;try{return Y()}finally{_=K}},a.unstable_scheduleCallback=function(Z,Y,K){var I=a.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?I+K:I):K=I,Z){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=K+X,Z={id:p++,callback:Y,priorityLevel:Z,startTime:K,expirationTime:X,sortIndex:-1},K>I?(Z.sortIndex=K,e(h,Z),t(d)===null&&Z===t(h)&&(M?(y(P),P=-1):M=!0,W(R,K-I))):(Z.sortIndex=X,e(d,Z),E||S||(E=!0,oe(D))),Z},a.unstable_shouldYield=V,a.unstable_wrapCallback=function(Z){var Y=_;return function(){var K=_;_=Y;try{return Z.apply(this,arguments)}finally{_=K}}}})(Pd)),Pd}var M_;function Iy(){return M_||(M_=1,Cd.exports=Ny()),Cd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function Uy(){if(E_)return ti;E_=1;var a=vp(),e=Iy();function t(i){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,s={};function o(i,r){u(i,r),u(i+"Capture",r)}function u(i,r){for(s[i]=r,i=0;i<r.length;i++)n.add(r[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function _(i){return d.call(g,i)?!0:d.call(p,i)?!1:h.test(i)?g[i]=!0:(p[i]=!0,!1)}function S(i,r,l,f){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function E(i,r,l,f){if(r===null||typeof r>"u"||S(i,r,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function M(i,r,l,f,m,x,A){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=i,this.type=r,this.sanitizeURL=x,this.removeEmptyString=A}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){v[i]=new M(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var r=i[0];v[r]=new M(r,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){v[i]=new M(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){v[i]=new M(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){v[i]=new M(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){v[i]=new M(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){v[i]=new M(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){v[i]=new M(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){v[i]=new M(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function w(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var r=i.replace(y,w);v[r]=new M(r,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var r=i.replace(y,w);v[r]=new M(r,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var r=i.replace(y,w);v[r]=new M(r,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){v[i]=new M(i,1,!1,i.toLowerCase(),null,!1,!1)}),v.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){v[i]=new M(i,1,!1,i.toLowerCase(),null,!0,!0)});function L(i,r,l,f){var m=v.hasOwnProperty(r)?v[r]:null;(m!==null?m.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,l,m,f)&&(l=null),f||m===null?_(r)&&(l===null?i.removeAttribute(r):i.setAttribute(r,""+l)):m.mustUseProperty?i[m.propertyName]=l===null?m.type===3?!1:"":l:(r=m.attributeName,f=m.attributeNamespace,l===null?i.removeAttribute(r):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?i.setAttributeNS(f,r,l):i.setAttribute(r,l))))}var R=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),N=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),B=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),V=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),W=Symbol.for("react.offscreen"),Z=Symbol.iterator;function Y(i){return i===null||typeof i!="object"?null:(i=Z&&i[Z]||i["@@iterator"],typeof i=="function"?i:null)}var K=Object.assign,I;function X(i){if(I===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);I=r&&r[1]||""}return`
`+I+i}var me=!1;function J(i,r){if(!i||me)return"";me=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(le){var f=le}Reflect.construct(i,[],r)}else{try{r.call()}catch(le){f=le}i.call(r.prototype)}else{try{throw Error()}catch(le){f=le}i()}}catch(le){if(le&&f&&typeof le.stack=="string"){for(var m=le.stack.split(`
`),x=f.stack.split(`
`),A=m.length-1,F=x.length-1;1<=A&&0<=F&&m[A]!==x[F];)F--;for(;1<=A&&0<=F;A--,F--)if(m[A]!==x[F]){if(A!==1||F!==1)do if(A--,F--,0>F||m[A]!==x[F]){var G=`
`+m[A].replace(" at new "," at ");return i.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",i.displayName)),G}while(1<=A&&0<=F);break}}}finally{me=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?X(i):""}function ge(i){switch(i.tag){case 5:return X(i.type);case 16:return X("Lazy");case 13:return X("Suspense");case 19:return X("SuspenseList");case 0:case 2:case 15:return i=J(i.type,!1),i;case 11:return i=J(i.type.render,!1),i;case 1:return i=J(i.type,!0),i;default:return""}}function Me(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case T:return"Fragment";case N:return"Portal";case B:return"Profiler";case P:return"StrictMode";case ee:return"Suspense";case z:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case V:return(i.displayName||"Context")+".Consumer";case O:return(i._context.displayName||"Context")+".Provider";case Q:var r=i.render;return i=i.displayName,i||(i=r.displayName||r.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case te:return r=i.displayName||null,r!==null?r:Me(i.type)||"Memo";case oe:r=i._payload,i=i._init;try{return Me(i(r))}catch{}}return null}function Ie(i){var r=i.type;switch(i.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=r.render,i=i.displayName||i.name||"",r.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(r);case 8:return r===P?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function _e(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function ze(i){var r=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function yt(i){var r=ze(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,r),f=""+i[r];if(!i.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,x=l.set;return Object.defineProperty(i,r,{configurable:!0,get:function(){return m.call(this)},set:function(A){f=""+A,x.call(this,A)}}),Object.defineProperty(i,r,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(A){f=""+A},stopTracking:function(){i._valueTracker=null,delete i[r]}}}}function je(i){i._valueTracker||(i._valueTracker=yt(i))}function Et(i){if(!i)return!1;var r=i._valueTracker;if(!r)return!0;var l=r.getValue(),f="";return i&&(f=ze(i)?i.checked?"true":"false":i.value),i=f,i!==l?(r.setValue(i),!0):!1}function Tt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function ft(i,r){var l=r.checked;return K({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function cn(i,r){var l=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;l=_e(r.value!=null?r.value:l),i._wrapperState={initialChecked:f,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Jt(i,r){r=r.checked,r!=null&&L(i,"checked",r,!1)}function yn(i,r){Jt(i,r);var l=_e(r.value),f=r.type;if(l!=null)f==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(f==="submit"||f==="reset"){i.removeAttribute("value");return}r.hasOwnProperty("value")?Kn(i,r.type,l):r.hasOwnProperty("defaultValue")&&Kn(i,r.type,_e(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(i.defaultChecked=!!r.defaultChecked)}function Ot(i,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+i._wrapperState.initialValue,l||r===i.value||(i.value=r),i.defaultValue=r}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function Kn(i,r,l){(r!=="number"||Tt(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var Ht=Array.isArray;function pn(i,r,l,f){if(i=i.options,r){r={};for(var m=0;m<l.length;m++)r["$"+l[m]]=!0;for(l=0;l<i.length;l++)m=r.hasOwnProperty("$"+i[l].value),i[l].selected!==m&&(i[l].selected=m),m&&f&&(i[l].defaultSelected=!0)}else{for(l=""+_e(l),r=null,m=0;m<i.length;m++){if(i[m].value===l){i[m].selected=!0,f&&(i[m].defaultSelected=!0);return}r!==null||i[m].disabled||(r=i[m])}r!==null&&(r.selected=!0)}}function Dn(i,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},r,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function Vn(i,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ht(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}i._wrapperState={initialValue:_e(l)}}function $(i,r){var l=_e(r.value),f=_e(r.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),r.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),f!=null&&(i.defaultValue=""+f)}function Wn(i){var r=i.textContent;r===i._wrapperState.initialValue&&r!==""&&r!==null&&(i.value=r)}function It(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(i,r){return i==null||i==="http://www.w3.org/1999/xhtml"?It(r):i==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var De,jt=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,f,m){MSApp.execUnsafeLocalFunction(function(){return i(r,l,f,m)})}:i})(function(i,r){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=r;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=De.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;r.firstChild;)i.appendChild(r.firstChild)}});function Je(i,r){if(r){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=r;return}}i.textContent=r}var nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},U=["Webkit","ms","Moz","O"];Object.keys(nt).forEach(function(i){U.forEach(function(r){r=r+i.charAt(0).toUpperCase()+i.substring(1),nt[r]=nt[i]})});function C(i,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||nt.hasOwnProperty(i)&&nt[i]?(""+r).trim():r+"px"}function ie(i,r){i=i.style;for(var l in r)if(r.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=C(l,r[l],f);l==="float"&&(l="cssFloat"),f?i.setProperty(l,m):i[l]=m}}var ye=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(i,r){if(r){if(ye[i]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Re(i,r){if(i.indexOf("-")===-1)return typeof r.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var be=null;function fe(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var de=null,we=null,k=null;function he(i){if(i=Io(i)){if(typeof de!="function")throw Error(t(280));var r=i.stateNode;r&&(r=jl(r),de(i.stateNode,i.type,r))}}function ce(i){we?k?k.push(i):k=[i]:we=i}function Pe(){if(we){var i=we,r=k;if(k=we=null,he(i),r)for(i=0;i<r.length;i++)he(r[i])}}function Te(i,r){return i(r)}function Ce(){}var $e=!1;function ut(i,r,l){if($e)return i(r,l);$e=!0;try{return Te(i,r,l)}finally{$e=!1,(we!==null||k!==null)&&(Ce(),Pe())}}function Se(i,r){var l=i.stateNode;if(l===null)return null;var f=jl(l);if(f===null)return null;l=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(i=i.type,f=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!f;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Qe=!1;if(c)try{var st={};Object.defineProperty(st,"passive",{get:function(){Qe=!0}}),window.addEventListener("test",st,st),window.removeEventListener("test",st,st)}catch{Qe=!1}function Fe(i,r,l,f,m,x,A,F,G){var le=Array.prototype.slice.call(arguments,3);try{r.apply(l,le)}catch(xe){this.onError(xe)}}var gt=!1,qt=null,ui=!1,aa=null,po={onError:function(i){gt=!0,qt=i}};function $c(i,r,l,f,m,x,A,F,G){gt=!1,qt=null,Fe.apply(po,arguments)}function Il(i,r,l,f,m,x,A,F,G){if($c.apply(this,arguments),gt){if(gt){var le=qt;gt=!1,qt=null}else throw Error(t(198));ui||(ui=!0,aa=le)}}function $i(i){var r=i,l=i;if(i.alternate)for(;r.return;)r=r.return;else{i=r;do r=i,(r.flags&4098)!==0&&(l=r.return),i=r.return;while(i)}return r.tag===3?l:null}function Ki(i){if(i.tag===13){var r=i.memoizedState;if(r===null&&(i=i.alternate,i!==null&&(r=i.memoizedState)),r!==null)return r.dehydrated}return null}function oa(i){if($i(i)!==i)throw Error(t(188))}function Ul(i){var r=i.alternate;if(!r){if(r=$i(i),r===null)throw Error(t(188));return r!==i?null:i}for(var l=i,f=r;;){var m=l.return;if(m===null)break;var x=m.alternate;if(x===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===l)return oa(m),i;if(x===f)return oa(m),r;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=x;else{for(var A=!1,F=m.child;F;){if(F===l){A=!0,l=m,f=x;break}if(F===f){A=!0,f=m,l=x;break}F=F.sibling}if(!A){for(F=x.child;F;){if(F===l){A=!0,l=x,f=m;break}if(F===f){A=!0,f=x,l=m;break}F=F.sibling}if(!A)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?i:r}function mo(i){return i=Ul(i),i!==null?As(i):null}function As(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var r=As(i);if(r!==null)return r;i=i.sibling}return null}var go=e.unstable_scheduleCallback,_o=e.unstable_cancelCallback,Rs=e.unstable_shouldYield,Kc=e.unstable_requestPaint,Gt=e.unstable_now,Fl=e.unstable_getCurrentPriorityLevel,vo=e.unstable_ImmediatePriority,Ol=e.unstable_UserBlockingPriority,la=e.unstable_NormalPriority,Bl=e.unstable_LowPriority,b=e.unstable_IdlePriority,H=null,se=null;function ne(i){if(se&&typeof se.onCommitFiberRoot=="function")try{se.onCommitFiberRoot(H,i,void 0,(i.current.flags&128)===128)}catch{}}var j=Math.clz32?Math.clz32:Le,Ne=Math.log,He=Math.LN2;function Le(i){return i>>>=0,i===0?32:31-(Ne(i)/He|0)|0}var Ue=64,Ve=4194304;function rt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function ct(i,r){var l=i.pendingLanes;if(l===0)return 0;var f=0,m=i.suspendedLanes,x=i.pingedLanes,A=l&268435455;if(A!==0){var F=A&~m;F!==0?f=rt(F):(x&=A,x!==0&&(f=rt(x)))}else A=l&~m,A!==0?f=rt(A):x!==0&&(f=rt(x));if(f===0)return 0;if(r!==0&&r!==f&&(r&m)===0&&(m=f&-f,x=r&-r,m>=x||m===16&&(x&4194240)!==0))return r;if((f&4)!==0&&(f|=l&16),r=i.entangledLanes,r!==0)for(i=i.entanglements,r&=f;0<r;)l=31-j(r),m=1<<l,f|=i[l],r&=~m;return f}function We(i,r){switch(i){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(i,r){for(var l=i.suspendedLanes,f=i.pingedLanes,m=i.expirationTimes,x=i.pendingLanes;0<x;){var A=31-j(x),F=1<<A,G=m[A];G===-1?((F&l)===0||(F&f)!==0)&&(m[A]=We(F,r)):G<=r&&(i.expiredLanes|=F),x&=~F}}function Vt(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function bt(){var i=Ue;return Ue<<=1,(Ue&4194240)===0&&(Ue=64),i}function Rt(i){for(var r=[],l=0;31>l;l++)r.push(i);return r}function en(i,r,l){i.pendingLanes|=r,r!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,r=31-j(r),i[r]=l}function Xe(i,r){var l=i.pendingLanes&~r;i.pendingLanes=r,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=r,i.mutableReadLanes&=r,i.entangledLanes&=r,r=i.entanglements;var f=i.eventTimes;for(i=i.expirationTimes;0<l;){var m=31-j(l),x=1<<m;r[m]=0,f[m]=-1,i[m]=-1,l&=~x}}function mn(i,r){var l=i.entangledLanes|=r;for(i=i.entanglements;l;){var f=31-j(l),m=1<<f;m&r|i[f]&r&&(i[f]|=r),l&=~m}}var Ke=0;function Zi(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var gn,Br,Fi,Qi,mt,an=!1,Nn=[],wt=null,Ut=null,Mn=null,kr=new Map,xo=new Map,zr=[],Zx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function em(i,r){switch(i){case"focusin":case"focusout":wt=null;break;case"dragenter":case"dragleave":Ut=null;break;case"mouseover":case"mouseout":Mn=null;break;case"pointerover":case"pointerout":kr.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":xo.delete(r.pointerId)}}function So(i,r,l,f,m,x){return i===null||i.nativeEvent!==x?(i={blockedOn:r,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[m]},r!==null&&(r=Io(r),r!==null&&Br(r)),i):(i.eventSystemFlags|=f,r=i.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),i)}function Qx(i,r,l,f,m){switch(r){case"focusin":return wt=So(wt,i,r,l,f,m),!0;case"dragenter":return Ut=So(Ut,i,r,l,f,m),!0;case"mouseover":return Mn=So(Mn,i,r,l,f,m),!0;case"pointerover":var x=m.pointerId;return kr.set(x,So(kr.get(x)||null,i,r,l,f,m)),!0;case"gotpointercapture":return x=m.pointerId,xo.set(x,So(xo.get(x)||null,i,r,l,f,m)),!0}return!1}function tm(i){var r=Cs(i.target);if(r!==null){var l=$i(r);if(l!==null){if(r=l.tag,r===13){if(r=Ki(l),r!==null){i.blockedOn=r,mt(i.priority,function(){Fi(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function kl(i){if(i.blockedOn!==null)return!1;for(var r=i.targetContainers;0<r.length;){var l=Qc(i.domEventName,i.eventSystemFlags,r[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var f=new l.constructor(l.type,l);be=f,l.target.dispatchEvent(f),be=null}else return r=Io(l),r!==null&&Br(r),i.blockedOn=l,!1;r.shift()}return!0}function nm(i,r,l){kl(i)&&l.delete(r)}function Jx(){an=!1,wt!==null&&kl(wt)&&(wt=null),Ut!==null&&kl(Ut)&&(Ut=null),Mn!==null&&kl(Mn)&&(Mn=null),kr.forEach(nm),xo.forEach(nm)}function yo(i,r){i.blockedOn===r&&(i.blockedOn=null,an||(an=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Jx)))}function Mo(i){function r(m){return yo(m,i)}if(0<Nn.length){yo(Nn[0],i);for(var l=1;l<Nn.length;l++){var f=Nn[l];f.blockedOn===i&&(f.blockedOn=null)}}for(wt!==null&&yo(wt,i),Ut!==null&&yo(Ut,i),Mn!==null&&yo(Mn,i),kr.forEach(r),xo.forEach(r),l=0;l<zr.length;l++)f=zr[l],f.blockedOn===i&&(f.blockedOn=null);for(;0<zr.length&&(l=zr[0],l.blockedOn===null);)tm(l),l.blockedOn===null&&zr.shift()}var ua=R.ReactCurrentBatchConfig,zl=!0;function jx(i,r,l,f){var m=Ke,x=ua.transition;ua.transition=null;try{Ke=1,Zc(i,r,l,f)}finally{Ke=m,ua.transition=x}}function eS(i,r,l,f){var m=Ke,x=ua.transition;ua.transition=null;try{Ke=4,Zc(i,r,l,f)}finally{Ke=m,ua.transition=x}}function Zc(i,r,l,f){if(zl){var m=Qc(i,r,l,f);if(m===null)mf(i,r,f,Hl,l),em(i,f);else if(Qx(m,i,r,l,f))f.stopPropagation();else if(em(i,f),r&4&&-1<Zx.indexOf(i)){for(;m!==null;){var x=Io(m);if(x!==null&&gn(x),x=Qc(i,r,l,f),x===null&&mf(i,r,f,Hl,l),x===m)break;m=x}m!==null&&f.stopPropagation()}else mf(i,r,f,null,l)}}var Hl=null;function Qc(i,r,l,f){if(Hl=null,i=fe(f),i=Cs(i),i!==null)if(r=$i(i),r===null)i=null;else if(l=r.tag,l===13){if(i=Ki(r),i!==null)return i;i=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;i=null}else r!==i&&(i=null);return Hl=i,null}function im(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Fl()){case vo:return 1;case Ol:return 4;case la:case Bl:return 16;case b:return 536870912;default:return 16}default:return 16}}var Hr=null,Jc=null,Gl=null;function rm(){if(Gl)return Gl;var i,r=Jc,l=r.length,f,m="value"in Hr?Hr.value:Hr.textContent,x=m.length;for(i=0;i<l&&r[i]===m[i];i++);var A=l-i;for(f=1;f<=A&&r[l-f]===m[x-f];f++);return Gl=m.slice(i,1<f?1-f:void 0)}function Vl(i){var r=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&r===13&&(i=13)):i=r,i===10&&(i=13),32<=i||i===13?i:0}function Wl(){return!0}function sm(){return!1}function ci(i){function r(l,f,m,x,A){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=x,this.target=A,this.currentTarget=null;for(var F in i)i.hasOwnProperty(F)&&(l=i[F],this[F]=l?l(x):x[F]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Wl:sm,this.isPropagationStopped=sm,this}return K(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),r}var ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jc=ci(ca),Eo=K({},ca,{view:0,detail:0}),tS=ci(Eo),ef,tf,To,Xl=K({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rf,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==To&&(To&&i.type==="mousemove"?(ef=i.screenX-To.screenX,tf=i.screenY-To.screenY):tf=ef=0,To=i),ef)},movementY:function(i){return"movementY"in i?i.movementY:tf}}),am=ci(Xl),nS=K({},Xl,{dataTransfer:0}),iS=ci(nS),rS=K({},Eo,{relatedTarget:0}),nf=ci(rS),sS=K({},ca,{animationName:0,elapsedTime:0,pseudoElement:0}),aS=ci(sS),oS=K({},ca,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),lS=ci(oS),uS=K({},ca,{data:0}),om=ci(uS),cS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(i){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(i):(i=dS[i])?!!r[i]:!1}function rf(){return hS}var pS=K({},Eo,{key:function(i){if(i.key){var r=cS[i.key]||i.key;if(r!=="Unidentified")return r}return i.type==="keypress"?(i=Vl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?fS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rf,charCode:function(i){return i.type==="keypress"?Vl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Vl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),mS=ci(pS),gS=K({},Xl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=ci(gS),_S=K({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rf}),vS=ci(_S),xS=K({},ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),SS=ci(xS),yS=K({},Xl,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),MS=ci(yS),ES=[9,13,27,32],sf=c&&"CompositionEvent"in window,wo=null;c&&"documentMode"in document&&(wo=document.documentMode);var TS=c&&"TextEvent"in window&&!wo,um=c&&(!sf||wo&&8<wo&&11>=wo),cm=" ",fm=!1;function dm(i,r){switch(i){case"keyup":return ES.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var fa=!1;function wS(i,r){switch(i){case"compositionend":return hm(r);case"keypress":return r.which!==32?null:(fm=!0,cm);case"textInput":return i=r.data,i===cm&&fm?null:i;default:return null}}function AS(i,r){if(fa)return i==="compositionend"||!sf&&dm(i,r)?(i=rm(),Gl=Jc=Hr=null,fa=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return um&&r.locale!=="ko"?null:r.data;default:return null}}var RS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r==="input"?!!RS[i.type]:r==="textarea"}function mm(i,r,l,f){ce(f),r=Zl(r,"onChange"),0<r.length&&(l=new jc("onChange","change",null,l,f),i.push({event:l,listeners:r}))}var Ao=null,Ro=null;function CS(i){Nm(i,0)}function ql(i){var r=ga(i);if(Et(r))return i}function PS(i,r){if(i==="change")return r}var gm=!1;if(c){var af;if(c){var of="oninput"in document;if(!of){var _m=document.createElement("div");_m.setAttribute("oninput","return;"),of=typeof _m.oninput=="function"}af=of}else af=!1;gm=af&&(!document.documentMode||9<document.documentMode)}function vm(){Ao&&(Ao.detachEvent("onpropertychange",xm),Ro=Ao=null)}function xm(i){if(i.propertyName==="value"&&ql(Ro)){var r=[];mm(r,Ro,i,fe(i)),ut(CS,r)}}function bS(i,r,l){i==="focusin"?(vm(),Ao=r,Ro=l,Ao.attachEvent("onpropertychange",xm)):i==="focusout"&&vm()}function LS(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return ql(Ro)}function DS(i,r){if(i==="click")return ql(r)}function NS(i,r){if(i==="input"||i==="change")return ql(r)}function IS(i,r){return i===r&&(i!==0||1/i===1/r)||i!==i&&r!==r}var Oi=typeof Object.is=="function"?Object.is:IS;function Co(i,r){if(Oi(i,r))return!0;if(typeof i!="object"||i===null||typeof r!="object"||r===null)return!1;var l=Object.keys(i),f=Object.keys(r);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(r,m)||!Oi(i[m],r[m]))return!1}return!0}function Sm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function ym(i,r){var l=Sm(i);i=0;for(var f;l;){if(l.nodeType===3){if(f=i+l.textContent.length,i<=r&&f>=r)return{node:l,offset:r-i};i=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Sm(l)}}function Mm(i,r){return i&&r?i===r?!0:i&&i.nodeType===3?!1:r&&r.nodeType===3?Mm(i,r.parentNode):"contains"in i?i.contains(r):i.compareDocumentPosition?!!(i.compareDocumentPosition(r)&16):!1:!1}function Em(){for(var i=window,r=Tt();r instanceof i.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)i=r.contentWindow;else break;r=Tt(i.document)}return r}function lf(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r&&(r==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||r==="textarea"||i.contentEditable==="true")}function US(i){var r=Em(),l=i.focusedElem,f=i.selectionRange;if(r!==l&&l&&l.ownerDocument&&Mm(l.ownerDocument.documentElement,l)){if(f!==null&&lf(l)){if(r=f.start,i=f.end,i===void 0&&(i=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(i,l.value.length);else if(i=(r=l.ownerDocument||document)&&r.defaultView||window,i.getSelection){i=i.getSelection();var m=l.textContent.length,x=Math.min(f.start,m);f=f.end===void 0?x:Math.min(f.end,m),!i.extend&&x>f&&(m=f,f=x,x=m),m=ym(l,x);var A=ym(l,f);m&&A&&(i.rangeCount!==1||i.anchorNode!==m.node||i.anchorOffset!==m.offset||i.focusNode!==A.node||i.focusOffset!==A.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),i.removeAllRanges(),x>f?(i.addRange(r),i.extend(A.node,A.offset)):(r.setEnd(A.node,A.offset),i.addRange(r)))}}for(r=[],i=l;i=i.parentNode;)i.nodeType===1&&r.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)i=r[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var FS=c&&"documentMode"in document&&11>=document.documentMode,da=null,uf=null,Po=null,cf=!1;function Tm(i,r,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;cf||da==null||da!==Tt(f)||(f=da,"selectionStart"in f&&lf(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Po&&Co(Po,f)||(Po=f,f=Zl(uf,"onSelect"),0<f.length&&(r=new jc("onSelect","select",null,r,l),i.push({event:r,listeners:f}),r.target=da)))}function Yl(i,r){var l={};return l[i.toLowerCase()]=r.toLowerCase(),l["Webkit"+i]="webkit"+r,l["Moz"+i]="moz"+r,l}var ha={animationend:Yl("Animation","AnimationEnd"),animationiteration:Yl("Animation","AnimationIteration"),animationstart:Yl("Animation","AnimationStart"),transitionend:Yl("Transition","TransitionEnd")},ff={},wm={};c&&(wm=document.createElement("div").style,"AnimationEvent"in window||(delete ha.animationend.animation,delete ha.animationiteration.animation,delete ha.animationstart.animation),"TransitionEvent"in window||delete ha.transitionend.transition);function $l(i){if(ff[i])return ff[i];if(!ha[i])return i;var r=ha[i],l;for(l in r)if(r.hasOwnProperty(l)&&l in wm)return ff[i]=r[l];return i}var Am=$l("animationend"),Rm=$l("animationiteration"),Cm=$l("animationstart"),Pm=$l("transitionend"),bm=new Map,Lm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(i,r){bm.set(i,r),o(r,[i])}for(var df=0;df<Lm.length;df++){var hf=Lm[df],OS=hf.toLowerCase(),BS=hf[0].toUpperCase()+hf.slice(1);Gr(OS,"on"+BS)}Gr(Am,"onAnimationEnd"),Gr(Rm,"onAnimationIteration"),Gr(Cm,"onAnimationStart"),Gr("dblclick","onDoubleClick"),Gr("focusin","onFocus"),Gr("focusout","onBlur"),Gr(Pm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),o("onBeforeInput",["compositionend","keypress","textInput","paste"]),o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kS=new Set("cancel close invalid load scroll toggle".split(" ").concat(bo));function Dm(i,r,l){var f=i.type||"unknown-event";i.currentTarget=l,Il(f,r,void 0,i),i.currentTarget=null}function Nm(i,r){r=(r&4)!==0;for(var l=0;l<i.length;l++){var f=i[l],m=f.event;f=f.listeners;e:{var x=void 0;if(r)for(var A=f.length-1;0<=A;A--){var F=f[A],G=F.instance,le=F.currentTarget;if(F=F.listener,G!==x&&m.isPropagationStopped())break e;Dm(m,F,le),x=G}else for(A=0;A<f.length;A++){if(F=f[A],G=F.instance,le=F.currentTarget,F=F.listener,G!==x&&m.isPropagationStopped())break e;Dm(m,F,le),x=G}}}if(ui)throw i=aa,ui=!1,aa=null,i}function kt(i,r){var l=r[yf];l===void 0&&(l=r[yf]=new Set);var f=i+"__bubble";l.has(f)||(Im(r,i,2,!1),l.add(f))}function pf(i,r,l){var f=0;r&&(f|=4),Im(l,i,f,r)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function Lo(i){if(!i[Kl]){i[Kl]=!0,n.forEach(function(l){l!=="selectionchange"&&(kS.has(l)||pf(l,!1,i),pf(l,!0,i))});var r=i.nodeType===9?i:i.ownerDocument;r===null||r[Kl]||(r[Kl]=!0,pf("selectionchange",!1,r))}}function Im(i,r,l,f){switch(im(r)){case 1:var m=jx;break;case 4:m=eS;break;default:m=Zc}l=m.bind(null,r,l,i),m=void 0,!Qe||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),f?m!==void 0?i.addEventListener(r,l,{capture:!0,passive:m}):i.addEventListener(r,l,!0):m!==void 0?i.addEventListener(r,l,{passive:m}):i.addEventListener(r,l,!1)}function mf(i,r,l,f,m){var x=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var A=f.tag;if(A===3||A===4){var F=f.stateNode.containerInfo;if(F===m||F.nodeType===8&&F.parentNode===m)break;if(A===4)for(A=f.return;A!==null;){var G=A.tag;if((G===3||G===4)&&(G=A.stateNode.containerInfo,G===m||G.nodeType===8&&G.parentNode===m))return;A=A.return}for(;F!==null;){if(A=Cs(F),A===null)return;if(G=A.tag,G===5||G===6){f=x=A;continue e}F=F.parentNode}}f=f.return}ut(function(){var le=x,xe=fe(l),Ee=[];e:{var ve=bm.get(i);if(ve!==void 0){var ke=jc,qe=i;switch(i){case"keypress":if(Vl(l)===0)break e;case"keydown":case"keyup":ke=mS;break;case"focusin":qe="focus",ke=nf;break;case"focusout":qe="blur",ke=nf;break;case"beforeblur":case"afterblur":ke=nf;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=iS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=vS;break;case Am:case Rm:case Cm:ke=aS;break;case Pm:ke=SS;break;case"scroll":ke=tS;break;case"wheel":ke=MS;break;case"copy":case"cut":case"paste":ke=lS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=lm}var Ye=(r&4)!==0,on=!Ye&&i==="scroll",re=Ye?ve!==null?ve+"Capture":null:ve;Ye=[];for(var q=le,ae;q!==null;){ae=q;var Ae=ae.stateNode;if(ae.tag===5&&Ae!==null&&(ae=Ae,re!==null&&(Ae=Se(q,re),Ae!=null&&Ye.push(Do(q,Ae,ae)))),on)break;q=q.return}0<Ye.length&&(ve=new ke(ve,qe,null,l,xe),Ee.push({event:ve,listeners:Ye}))}}if((r&7)===0){e:{if(ve=i==="mouseover"||i==="pointerover",ke=i==="mouseout"||i==="pointerout",ve&&l!==be&&(qe=l.relatedTarget||l.fromElement)&&(Cs(qe)||qe[mr]))break e;if((ke||ve)&&(ve=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,ke?(qe=l.relatedTarget||l.toElement,ke=le,qe=qe?Cs(qe):null,qe!==null&&(on=$i(qe),qe!==on||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(ke=null,qe=le),ke!==qe)){if(Ye=am,Ae="onMouseLeave",re="onMouseEnter",q="mouse",(i==="pointerout"||i==="pointerover")&&(Ye=lm,Ae="onPointerLeave",re="onPointerEnter",q="pointer"),on=ke==null?ve:ga(ke),ae=qe==null?ve:ga(qe),ve=new Ye(Ae,q+"leave",ke,l,xe),ve.target=on,ve.relatedTarget=ae,Ae=null,Cs(xe)===le&&(Ye=new Ye(re,q+"enter",qe,l,xe),Ye.target=ae,Ye.relatedTarget=on,Ae=Ye),on=Ae,ke&&qe)t:{for(Ye=ke,re=qe,q=0,ae=Ye;ae;ae=pa(ae))q++;for(ae=0,Ae=re;Ae;Ae=pa(Ae))ae++;for(;0<q-ae;)Ye=pa(Ye),q--;for(;0<ae-q;)re=pa(re),ae--;for(;q--;){if(Ye===re||re!==null&&Ye===re.alternate)break t;Ye=pa(Ye),re=pa(re)}Ye=null}else Ye=null;ke!==null&&Um(Ee,ve,ke,Ye,!1),qe!==null&&on!==null&&Um(Ee,on,qe,Ye,!0)}}e:{if(ve=le?ga(le):window,ke=ve.nodeName&&ve.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ve.type==="file")var Ze=PS;else if(pm(ve))if(gm)Ze=NS;else{Ze=LS;var et=bS}else(ke=ve.nodeName)&&ke.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ze=DS);if(Ze&&(Ze=Ze(i,le))){mm(Ee,Ze,l,xe);break e}et&&et(i,ve,le),i==="focusout"&&(et=ve._wrapperState)&&et.controlled&&ve.type==="number"&&Kn(ve,"number",ve.value)}switch(et=le?ga(le):window,i){case"focusin":(pm(et)||et.contentEditable==="true")&&(da=et,uf=le,Po=null);break;case"focusout":Po=uf=da=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,Tm(Ee,l,xe);break;case"selectionchange":if(FS)break;case"keydown":case"keyup":Tm(Ee,l,xe)}var tt;if(sf)e:{switch(i){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else fa?dm(i,l)&&(at="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(at="onCompositionStart");at&&(um&&l.locale!=="ko"&&(fa||at!=="onCompositionStart"?at==="onCompositionEnd"&&fa&&(tt=rm()):(Hr=xe,Jc="value"in Hr?Hr.value:Hr.textContent,fa=!0)),et=Zl(le,at),0<et.length&&(at=new om(at,i,null,l,xe),Ee.push({event:at,listeners:et}),tt?at.data=tt:(tt=hm(l),tt!==null&&(at.data=tt)))),(tt=TS?wS(i,l):AS(i,l))&&(le=Zl(le,"onBeforeInput"),0<le.length&&(xe=new om("onBeforeInput","beforeinput",null,l,xe),Ee.push({event:xe,listeners:le}),xe.data=tt))}Nm(Ee,r)})}function Do(i,r,l){return{instance:i,listener:r,currentTarget:l}}function Zl(i,r){for(var l=r+"Capture",f=[];i!==null;){var m=i,x=m.stateNode;m.tag===5&&x!==null&&(m=x,x=Se(i,l),x!=null&&f.unshift(Do(i,x,m)),x=Se(i,r),x!=null&&f.push(Do(i,x,m))),i=i.return}return f}function pa(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Um(i,r,l,f,m){for(var x=r._reactName,A=[];l!==null&&l!==f;){var F=l,G=F.alternate,le=F.stateNode;if(G!==null&&G===f)break;F.tag===5&&le!==null&&(F=le,m?(G=Se(l,x),G!=null&&A.unshift(Do(l,G,F))):m||(G=Se(l,x),G!=null&&A.push(Do(l,G,F)))),l=l.return}A.length!==0&&i.push({event:r,listeners:A})}var zS=/\r\n?/g,HS=/\u0000|\uFFFD/g;function Fm(i){return(typeof i=="string"?i:""+i).replace(zS,`
`).replace(HS,"")}function Ql(i,r,l){if(r=Fm(r),Fm(i)!==r&&l)throw Error(t(425))}function Jl(){}var gf=null,_f=null;function vf(i,r){return i==="textarea"||i==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var xf=typeof setTimeout=="function"?setTimeout:void 0,GS=typeof clearTimeout=="function"?clearTimeout:void 0,Om=typeof Promise=="function"?Promise:void 0,VS=typeof queueMicrotask=="function"?queueMicrotask:typeof Om<"u"?function(i){return Om.resolve(null).then(i).catch(WS)}:xf;function WS(i){setTimeout(function(){throw i})}function Sf(i,r){var l=r,f=0;do{var m=l.nextSibling;if(i.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){i.removeChild(m),Mo(r);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);Mo(r)}function Vr(i){for(;i!=null;i=i.nextSibling){var r=i.nodeType;if(r===1||r===3)break;if(r===8){if(r=i.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return i}function Bm(i){i=i.previousSibling;for(var r=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return i;r--}else l==="/$"&&r++}i=i.previousSibling}return null}var ma=Math.random().toString(36).slice(2),Ji="__reactFiber$"+ma,No="__reactProps$"+ma,mr="__reactContainer$"+ma,yf="__reactEvents$"+ma,XS="__reactListeners$"+ma,qS="__reactHandles$"+ma;function Cs(i){var r=i[Ji];if(r)return r;for(var l=i.parentNode;l;){if(r=l[mr]||l[Ji]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(i=Bm(i);i!==null;){if(l=i[Ji])return l;i=Bm(i)}return r}i=l,l=i.parentNode}return null}function Io(i){return i=i[Ji]||i[mr],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function ga(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function jl(i){return i[No]||null}var Mf=[],_a=-1;function Wr(i){return{current:i}}function zt(i){0>_a||(i.current=Mf[_a],Mf[_a]=null,_a--)}function Bt(i,r){_a++,Mf[_a]=i.current,i.current=r}var Xr={},In=Wr(Xr),Zn=Wr(!1),Ps=Xr;function va(i,r){var l=i.type.contextTypes;if(!l)return Xr;var f=i.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var m={},x;for(x in l)m[x]=r[x];return f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=r,i.__reactInternalMemoizedMaskedChildContext=m),m}function Qn(i){return i=i.childContextTypes,i!=null}function eu(){zt(Zn),zt(In)}function km(i,r,l){if(In.current!==Xr)throw Error(t(168));Bt(In,r),Bt(Zn,l)}function zm(i,r,l){var f=i.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in r))throw Error(t(108,Ie(i)||"Unknown",m));return K({},l,f)}function tu(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Xr,Ps=In.current,Bt(In,i),Bt(Zn,Zn.current),!0}function Hm(i,r,l){var f=i.stateNode;if(!f)throw Error(t(169));l?(i=zm(i,r,Ps),f.__reactInternalMemoizedMergedChildContext=i,zt(Zn),zt(In),Bt(In,i)):zt(Zn),Bt(Zn,l)}var gr=null,nu=!1,Ef=!1;function Gm(i){gr===null?gr=[i]:gr.push(i)}function YS(i){nu=!0,Gm(i)}function qr(){if(!Ef&&gr!==null){Ef=!0;var i=0,r=Ke;try{var l=gr;for(Ke=1;i<l.length;i++){var f=l[i];do f=f(!0);while(f!==null)}gr=null,nu=!1}catch(m){throw gr!==null&&(gr=gr.slice(i+1)),go(vo,qr),m}finally{Ke=r,Ef=!1}}return null}var xa=[],Sa=0,iu=null,ru=0,Ti=[],wi=0,bs=null,_r=1,vr="";function Ls(i,r){xa[Sa++]=ru,xa[Sa++]=iu,iu=i,ru=r}function Vm(i,r,l){Ti[wi++]=_r,Ti[wi++]=vr,Ti[wi++]=bs,bs=i;var f=_r;i=vr;var m=32-j(f)-1;f&=~(1<<m),l+=1;var x=32-j(r)+m;if(30<x){var A=m-m%5;x=(f&(1<<A)-1).toString(32),f>>=A,m-=A,_r=1<<32-j(r)+m|l<<m|f,vr=x+i}else _r=1<<x|l<<m|f,vr=i}function Tf(i){i.return!==null&&(Ls(i,1),Vm(i,1,0))}function wf(i){for(;i===iu;)iu=xa[--Sa],xa[Sa]=null,ru=xa[--Sa],xa[Sa]=null;for(;i===bs;)bs=Ti[--wi],Ti[wi]=null,vr=Ti[--wi],Ti[wi]=null,_r=Ti[--wi],Ti[wi]=null}var fi=null,di=null,Wt=!1,Bi=null;function Wm(i,r){var l=Pi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=i,r=i.deletions,r===null?(i.deletions=[l],i.flags|=16):r.push(l)}function Xm(i,r){switch(i.tag){case 5:var l=i.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(i.stateNode=r,fi=i,di=Vr(r.firstChild),!0):!1;case 6:return r=i.pendingProps===""||r.nodeType!==3?null:r,r!==null?(i.stateNode=r,fi=i,di=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=bs!==null?{id:_r,overflow:vr}:null,i.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=Pi(18,null,null,0),l.stateNode=r,l.return=i,i.child=l,fi=i,di=null,!0):!1;default:return!1}}function Af(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Rf(i){if(Wt){var r=di;if(r){var l=r;if(!Xm(i,r)){if(Af(i))throw Error(t(418));r=Vr(l.nextSibling);var f=fi;r&&Xm(i,r)?Wm(f,l):(i.flags=i.flags&-4097|2,Wt=!1,fi=i)}}else{if(Af(i))throw Error(t(418));i.flags=i.flags&-4097|2,Wt=!1,fi=i}}}function qm(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;fi=i}function su(i){if(i!==fi)return!1;if(!Wt)return qm(i),Wt=!0,!1;var r;if((r=i.tag!==3)&&!(r=i.tag!==5)&&(r=i.type,r=r!=="head"&&r!=="body"&&!vf(i.type,i.memoizedProps)),r&&(r=di)){if(Af(i))throw Ym(),Error(t(418));for(;r;)Wm(i,r),r=Vr(r.nextSibling)}if(qm(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,r=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(r===0){di=Vr(i.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}i=i.nextSibling}di=null}}else di=fi?Vr(i.stateNode.nextSibling):null;return!0}function Ym(){for(var i=di;i;)i=Vr(i.nextSibling)}function ya(){di=fi=null,Wt=!1}function Cf(i){Bi===null?Bi=[i]:Bi.push(i)}var $S=R.ReactCurrentBatchConfig;function Uo(i,r,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,i));var m=f,x=""+i;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(A){var F=m.refs;A===null?delete F[x]:F[x]=A},r._stringRef=x,r)}if(typeof i!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,i))}return i}function au(i,r){throw i=Object.prototype.toString.call(r),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":i))}function $m(i){var r=i._init;return r(i._payload)}function Km(i){function r(re,q){if(i){var ae=re.deletions;ae===null?(re.deletions=[q],re.flags|=16):ae.push(q)}}function l(re,q){if(!i)return null;for(;q!==null;)r(re,q),q=q.sibling;return null}function f(re,q){for(re=new Map;q!==null;)q.key!==null?re.set(q.key,q):re.set(q.index,q),q=q.sibling;return re}function m(re,q){return re=es(re,q),re.index=0,re.sibling=null,re}function x(re,q,ae){return re.index=ae,i?(ae=re.alternate,ae!==null?(ae=ae.index,ae<q?(re.flags|=2,q):ae):(re.flags|=2,q)):(re.flags|=1048576,q)}function A(re){return i&&re.alternate===null&&(re.flags|=2),re}function F(re,q,ae,Ae){return q===null||q.tag!==6?(q=xd(ae,re.mode,Ae),q.return=re,q):(q=m(q,ae),q.return=re,q)}function G(re,q,ae,Ae){var Ze=ae.type;return Ze===T?xe(re,q,ae.props.children,Ae,ae.key):q!==null&&(q.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===oe&&$m(Ze)===q.type)?(Ae=m(q,ae.props),Ae.ref=Uo(re,q,ae),Ae.return=re,Ae):(Ae=bu(ae.type,ae.key,ae.props,null,re.mode,Ae),Ae.ref=Uo(re,q,ae),Ae.return=re,Ae)}function le(re,q,ae,Ae){return q===null||q.tag!==4||q.stateNode.containerInfo!==ae.containerInfo||q.stateNode.implementation!==ae.implementation?(q=Sd(ae,re.mode,Ae),q.return=re,q):(q=m(q,ae.children||[]),q.return=re,q)}function xe(re,q,ae,Ae,Ze){return q===null||q.tag!==7?(q=ks(ae,re.mode,Ae,Ze),q.return=re,q):(q=m(q,ae),q.return=re,q)}function Ee(re,q,ae){if(typeof q=="string"&&q!==""||typeof q=="number")return q=xd(""+q,re.mode,ae),q.return=re,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case D:return ae=bu(q.type,q.key,q.props,null,re.mode,ae),ae.ref=Uo(re,null,q),ae.return=re,ae;case N:return q=Sd(q,re.mode,ae),q.return=re,q;case oe:var Ae=q._init;return Ee(re,Ae(q._payload),ae)}if(Ht(q)||Y(q))return q=ks(q,re.mode,ae,null),q.return=re,q;au(re,q)}return null}function ve(re,q,ae,Ae){var Ze=q!==null?q.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return Ze!==null?null:F(re,q,""+ae,Ae);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case D:return ae.key===Ze?G(re,q,ae,Ae):null;case N:return ae.key===Ze?le(re,q,ae,Ae):null;case oe:return Ze=ae._init,ve(re,q,Ze(ae._payload),Ae)}if(Ht(ae)||Y(ae))return Ze!==null?null:xe(re,q,ae,Ae,null);au(re,ae)}return null}function ke(re,q,ae,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return re=re.get(ae)||null,F(q,re,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case D:return re=re.get(Ae.key===null?ae:Ae.key)||null,G(q,re,Ae,Ze);case N:return re=re.get(Ae.key===null?ae:Ae.key)||null,le(q,re,Ae,Ze);case oe:var et=Ae._init;return ke(re,q,ae,et(Ae._payload),Ze)}if(Ht(Ae)||Y(Ae))return re=re.get(ae)||null,xe(q,re,Ae,Ze,null);au(q,Ae)}return null}function qe(re,q,ae,Ae){for(var Ze=null,et=null,tt=q,at=q=0,wn=null;tt!==null&&at<ae.length;at++){tt.index>at?(wn=tt,tt=null):wn=tt.sibling;var At=ve(re,tt,ae[at],Ae);if(At===null){tt===null&&(tt=wn);break}i&&tt&&At.alternate===null&&r(re,tt),q=x(At,q,at),et===null?Ze=At:et.sibling=At,et=At,tt=wn}if(at===ae.length)return l(re,tt),Wt&&Ls(re,at),Ze;if(tt===null){for(;at<ae.length;at++)tt=Ee(re,ae[at],Ae),tt!==null&&(q=x(tt,q,at),et===null?Ze=tt:et.sibling=tt,et=tt);return Wt&&Ls(re,at),Ze}for(tt=f(re,tt);at<ae.length;at++)wn=ke(tt,re,at,ae[at],Ae),wn!==null&&(i&&wn.alternate!==null&&tt.delete(wn.key===null?at:wn.key),q=x(wn,q,at),et===null?Ze=wn:et.sibling=wn,et=wn);return i&&tt.forEach(function(ts){return r(re,ts)}),Wt&&Ls(re,at),Ze}function Ye(re,q,ae,Ae){var Ze=Y(ae);if(typeof Ze!="function")throw Error(t(150));if(ae=Ze.call(ae),ae==null)throw Error(t(151));for(var et=Ze=null,tt=q,at=q=0,wn=null,At=ae.next();tt!==null&&!At.done;at++,At=ae.next()){tt.index>at?(wn=tt,tt=null):wn=tt.sibling;var ts=ve(re,tt,At.value,Ae);if(ts===null){tt===null&&(tt=wn);break}i&&tt&&ts.alternate===null&&r(re,tt),q=x(ts,q,at),et===null?Ze=ts:et.sibling=ts,et=ts,tt=wn}if(At.done)return l(re,tt),Wt&&Ls(re,at),Ze;if(tt===null){for(;!At.done;at++,At=ae.next())At=Ee(re,At.value,Ae),At!==null&&(q=x(At,q,at),et===null?Ze=At:et.sibling=At,et=At);return Wt&&Ls(re,at),Ze}for(tt=f(re,tt);!At.done;at++,At=ae.next())At=ke(tt,re,at,At.value,Ae),At!==null&&(i&&At.alternate!==null&&tt.delete(At.key===null?at:At.key),q=x(At,q,at),et===null?Ze=At:et.sibling=At,et=At);return i&&tt.forEach(function(Ry){return r(re,Ry)}),Wt&&Ls(re,at),Ze}function on(re,q,ae,Ae){if(typeof ae=="object"&&ae!==null&&ae.type===T&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case D:e:{for(var Ze=ae.key,et=q;et!==null;){if(et.key===Ze){if(Ze=ae.type,Ze===T){if(et.tag===7){l(re,et.sibling),q=m(et,ae.props.children),q.return=re,re=q;break e}}else if(et.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===oe&&$m(Ze)===et.type){l(re,et.sibling),q=m(et,ae.props),q.ref=Uo(re,et,ae),q.return=re,re=q;break e}l(re,et);break}else r(re,et);et=et.sibling}ae.type===T?(q=ks(ae.props.children,re.mode,Ae,ae.key),q.return=re,re=q):(Ae=bu(ae.type,ae.key,ae.props,null,re.mode,Ae),Ae.ref=Uo(re,q,ae),Ae.return=re,re=Ae)}return A(re);case N:e:{for(et=ae.key;q!==null;){if(q.key===et)if(q.tag===4&&q.stateNode.containerInfo===ae.containerInfo&&q.stateNode.implementation===ae.implementation){l(re,q.sibling),q=m(q,ae.children||[]),q.return=re,re=q;break e}else{l(re,q);break}else r(re,q);q=q.sibling}q=Sd(ae,re.mode,Ae),q.return=re,re=q}return A(re);case oe:return et=ae._init,on(re,q,et(ae._payload),Ae)}if(Ht(ae))return qe(re,q,ae,Ae);if(Y(ae))return Ye(re,q,ae,Ae);au(re,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,q!==null&&q.tag===6?(l(re,q.sibling),q=m(q,ae),q.return=re,re=q):(l(re,q),q=xd(ae,re.mode,Ae),q.return=re,re=q),A(re)):l(re,q)}return on}var Ma=Km(!0),Zm=Km(!1),ou=Wr(null),lu=null,Ea=null,Pf=null;function bf(){Pf=Ea=lu=null}function Lf(i){var r=ou.current;zt(ou),i._currentValue=r}function Df(i,r,l){for(;i!==null;){var f=i.alternate;if((i.childLanes&r)!==r?(i.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),i===l)break;i=i.return}}function Ta(i,r){lu=i,Pf=Ea=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&r)!==0&&(Jn=!0),i.firstContext=null)}function Ai(i){var r=i._currentValue;if(Pf!==i)if(i={context:i,memoizedValue:r,next:null},Ea===null){if(lu===null)throw Error(t(308));Ea=i,lu.dependencies={lanes:0,firstContext:i}}else Ea=Ea.next=i;return r}var Ds=null;function Nf(i){Ds===null?Ds=[i]:Ds.push(i)}function Qm(i,r,l,f){var m=r.interleaved;return m===null?(l.next=l,Nf(r)):(l.next=m.next,m.next=l),r.interleaved=l,xr(i,f)}function xr(i,r){i.lanes|=r;var l=i.alternate;for(l!==null&&(l.lanes|=r),l=i,i=i.return;i!==null;)i.childLanes|=r,l=i.alternate,l!==null&&(l.childLanes|=r),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Yr=!1;function If(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Jm(i,r){i=i.updateQueue,r.updateQueue===i&&(r.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Sr(i,r){return{eventTime:i,lane:r,tag:0,payload:null,callback:null,next:null}}function $r(i,r,l){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(Mt&2)!==0){var m=f.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),f.pending=r,xr(i,l)}return m=f.interleaved,m===null?(r.next=r,Nf(f)):(r.next=m.next,m.next=r),f.interleaved=r,xr(i,l)}function uu(i,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var f=r.lanes;f&=i.pendingLanes,l|=f,r.lanes=l,mn(i,l)}}function jm(i,r){var l=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var A={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?m=x=A:x=x.next=A,l=l.next}while(l!==null);x===null?m=x=r:x=x.next=r}else m=x=r;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:f.shared,effects:f.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=r:i.next=r,l.lastBaseUpdate=r}function cu(i,r,l,f){var m=i.updateQueue;Yr=!1;var x=m.firstBaseUpdate,A=m.lastBaseUpdate,F=m.shared.pending;if(F!==null){m.shared.pending=null;var G=F,le=G.next;G.next=null,A===null?x=le:A.next=le,A=G;var xe=i.alternate;xe!==null&&(xe=xe.updateQueue,F=xe.lastBaseUpdate,F!==A&&(F===null?xe.firstBaseUpdate=le:F.next=le,xe.lastBaseUpdate=G))}if(x!==null){var Ee=m.baseState;A=0,xe=le=G=null,F=x;do{var ve=F.lane,ke=F.eventTime;if((f&ve)===ve){xe!==null&&(xe=xe.next={eventTime:ke,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var qe=i,Ye=F;switch(ve=r,ke=l,Ye.tag){case 1:if(qe=Ye.payload,typeof qe=="function"){Ee=qe.call(ke,Ee,ve);break e}Ee=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ye.payload,ve=typeof qe=="function"?qe.call(ke,Ee,ve):qe,ve==null)break e;Ee=K({},Ee,ve);break e;case 2:Yr=!0}}F.callback!==null&&F.lane!==0&&(i.flags|=64,ve=m.effects,ve===null?m.effects=[F]:ve.push(F))}else ke={eventTime:ke,lane:ve,tag:F.tag,payload:F.payload,callback:F.callback,next:null},xe===null?(le=xe=ke,G=Ee):xe=xe.next=ke,A|=ve;if(F=F.next,F===null){if(F=m.shared.pending,F===null)break;ve=F,F=ve.next,ve.next=null,m.lastBaseUpdate=ve,m.shared.pending=null}}while(!0);if(xe===null&&(G=Ee),m.baseState=G,m.firstBaseUpdate=le,m.lastBaseUpdate=xe,r=m.shared.interleaved,r!==null){m=r;do A|=m.lane,m=m.next;while(m!==r)}else x===null&&(m.shared.lanes=0);Us|=A,i.lanes=A,i.memoizedState=Ee}}function eg(i,r,l){if(i=r.effects,r.effects=null,i!==null)for(r=0;r<i.length;r++){var f=i[r],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var Fo={},ji=Wr(Fo),Oo=Wr(Fo),Bo=Wr(Fo);function Ns(i){if(i===Fo)throw Error(t(174));return i}function Uf(i,r){switch(Bt(Bo,r),Bt(Oo,i),Bt(ji,Fo),i=r.nodeType,i){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Dt(null,"");break;default:i=i===8?r.parentNode:r,r=i.namespaceURI||null,i=i.tagName,r=Dt(r,i)}zt(ji),Bt(ji,r)}function wa(){zt(ji),zt(Oo),zt(Bo)}function tg(i){Ns(Bo.current);var r=Ns(ji.current),l=Dt(r,i.type);r!==l&&(Bt(Oo,i),Bt(ji,l))}function Ff(i){Oo.current===i&&(zt(ji),zt(Oo))}var Yt=Wr(0);function fu(i){for(var r=i;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Of=[];function Bf(){for(var i=0;i<Of.length;i++)Of[i]._workInProgressVersionPrimary=null;Of.length=0}var du=R.ReactCurrentDispatcher,kf=R.ReactCurrentBatchConfig,Is=0,$t=null,_n=null,En=null,hu=!1,ko=!1,zo=0,KS=0;function Un(){throw Error(t(321))}function zf(i,r){if(r===null)return!1;for(var l=0;l<r.length&&l<i.length;l++)if(!Oi(i[l],r[l]))return!1;return!0}function Hf(i,r,l,f,m,x){if(Is=x,$t=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,du.current=i===null||i.memoizedState===null?jS:ey,i=l(f,m),ko){x=0;do{if(ko=!1,zo=0,25<=x)throw Error(t(301));x+=1,En=_n=null,r.updateQueue=null,du.current=ty,i=l(f,m)}while(ko)}if(du.current=gu,r=_n!==null&&_n.next!==null,Is=0,En=_n=$t=null,hu=!1,r)throw Error(t(300));return i}function Gf(){var i=zo!==0;return zo=0,i}function er(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?$t.memoizedState=En=i:En=En.next=i,En}function Ri(){if(_n===null){var i=$t.alternate;i=i!==null?i.memoizedState:null}else i=_n.next;var r=En===null?$t.memoizedState:En.next;if(r!==null)En=r,_n=i;else{if(i===null)throw Error(t(310));_n=i,i={memoizedState:_n.memoizedState,baseState:_n.baseState,baseQueue:_n.baseQueue,queue:_n.queue,next:null},En===null?$t.memoizedState=En=i:En=En.next=i}return En}function Ho(i,r){return typeof r=="function"?r(i):r}function Vf(i){var r=Ri(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var f=_n,m=f.baseQueue,x=l.pending;if(x!==null){if(m!==null){var A=m.next;m.next=x.next,x.next=A}f.baseQueue=m=x,l.pending=null}if(m!==null){x=m.next,f=f.baseState;var F=A=null,G=null,le=x;do{var xe=le.lane;if((Is&xe)===xe)G!==null&&(G=G.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),f=le.hasEagerState?le.eagerState:i(f,le.action);else{var Ee={lane:xe,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};G===null?(F=G=Ee,A=f):G=G.next=Ee,$t.lanes|=xe,Us|=xe}le=le.next}while(le!==null&&le!==x);G===null?A=f:G.next=F,Oi(f,r.memoizedState)||(Jn=!0),r.memoizedState=f,r.baseState=A,r.baseQueue=G,l.lastRenderedState=f}if(i=l.interleaved,i!==null){m=i;do x=m.lane,$t.lanes|=x,Us|=x,m=m.next;while(m!==i)}else m===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Wf(i){var r=Ri(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var f=l.dispatch,m=l.pending,x=r.memoizedState;if(m!==null){l.pending=null;var A=m=m.next;do x=i(x,A.action),A=A.next;while(A!==m);Oi(x,r.memoizedState)||(Jn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),l.lastRenderedState=x}return[x,f]}function ng(){}function ig(i,r){var l=$t,f=Ri(),m=r(),x=!Oi(f.memoizedState,m);if(x&&(f.memoizedState=m,Jn=!0),f=f.queue,Xf(ag.bind(null,l,f,i),[i]),f.getSnapshot!==r||x||En!==null&&En.memoizedState.tag&1){if(l.flags|=2048,Go(9,sg.bind(null,l,f,m,r),void 0,null),Tn===null)throw Error(t(349));(Is&30)!==0||rg(l,r,m)}return m}function rg(i,r,l){i.flags|=16384,i={getSnapshot:r,value:l},r=$t.updateQueue,r===null?(r={lastEffect:null,stores:null},$t.updateQueue=r,r.stores=[i]):(l=r.stores,l===null?r.stores=[i]:l.push(i))}function sg(i,r,l,f){r.value=l,r.getSnapshot=f,og(r)&&lg(i)}function ag(i,r,l){return l(function(){og(r)&&lg(i)})}function og(i){var r=i.getSnapshot;i=i.value;try{var l=r();return!Oi(i,l)}catch{return!0}}function lg(i){var r=xr(i,1);r!==null&&Gi(r,i,1,-1)}function ug(i){var r=er();return typeof i=="function"&&(i=i()),r.memoizedState=r.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ho,lastRenderedState:i},r.queue=i,i=i.dispatch=JS.bind(null,$t,i),[r.memoizedState,i]}function Go(i,r,l,f){return i={tag:i,create:r,destroy:l,deps:f,next:null},r=$t.updateQueue,r===null?(r={lastEffect:null,stores:null},$t.updateQueue=r,r.lastEffect=i.next=i):(l=r.lastEffect,l===null?r.lastEffect=i.next=i:(f=l.next,l.next=i,i.next=f,r.lastEffect=i)),i}function cg(){return Ri().memoizedState}function pu(i,r,l,f){var m=er();$t.flags|=i,m.memoizedState=Go(1|r,l,void 0,f===void 0?null:f)}function mu(i,r,l,f){var m=Ri();f=f===void 0?null:f;var x=void 0;if(_n!==null){var A=_n.memoizedState;if(x=A.destroy,f!==null&&zf(f,A.deps)){m.memoizedState=Go(r,l,x,f);return}}$t.flags|=i,m.memoizedState=Go(1|r,l,x,f)}function fg(i,r){return pu(8390656,8,i,r)}function Xf(i,r){return mu(2048,8,i,r)}function dg(i,r){return mu(4,2,i,r)}function hg(i,r){return mu(4,4,i,r)}function pg(i,r){if(typeof r=="function")return i=i(),r(i),function(){r(null)};if(r!=null)return i=i(),r.current=i,function(){r.current=null}}function mg(i,r,l){return l=l!=null?l.concat([i]):null,mu(4,4,pg.bind(null,r,i),l)}function qf(){}function gg(i,r){var l=Ri();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&zf(r,f[1])?f[0]:(l.memoizedState=[i,r],i)}function _g(i,r){var l=Ri();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&zf(r,f[1])?f[0]:(i=i(),l.memoizedState=[i,r],i)}function vg(i,r,l){return(Is&21)===0?(i.baseState&&(i.baseState=!1,Jn=!0),i.memoizedState=l):(Oi(l,r)||(l=bt(),$t.lanes|=l,Us|=l,i.baseState=!0),r)}function ZS(i,r){var l=Ke;Ke=l!==0&&4>l?l:4,i(!0);var f=kf.transition;kf.transition={};try{i(!1),r()}finally{Ke=l,kf.transition=f}}function xg(){return Ri().memoizedState}function QS(i,r,l){var f=Jr(i);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},Sg(i))yg(r,l);else if(l=Qm(i,r,l,f),l!==null){var m=qn();Gi(l,i,f,m),Mg(l,r,f)}}function JS(i,r,l){var f=Jr(i),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(Sg(i))yg(r,m);else{var x=i.alternate;if(i.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var A=r.lastRenderedState,F=x(A,l);if(m.hasEagerState=!0,m.eagerState=F,Oi(F,A)){var G=r.interleaved;G===null?(m.next=m,Nf(r)):(m.next=G.next,G.next=m),r.interleaved=m;return}}catch{}finally{}l=Qm(i,r,m,f),l!==null&&(m=qn(),Gi(l,i,f,m),Mg(l,r,f))}}function Sg(i){var r=i.alternate;return i===$t||r!==null&&r===$t}function yg(i,r){ko=hu=!0;var l=i.pending;l===null?r.next=r:(r.next=l.next,l.next=r),i.pending=r}function Mg(i,r,l){if((l&4194240)!==0){var f=r.lanes;f&=i.pendingLanes,l|=f,r.lanes=l,mn(i,l)}}var gu={readContext:Ai,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},jS={readContext:Ai,useCallback:function(i,r){return er().memoizedState=[i,r===void 0?null:r],i},useContext:Ai,useEffect:fg,useImperativeHandle:function(i,r,l){return l=l!=null?l.concat([i]):null,pu(4194308,4,pg.bind(null,r,i),l)},useLayoutEffect:function(i,r){return pu(4194308,4,i,r)},useInsertionEffect:function(i,r){return pu(4,2,i,r)},useMemo:function(i,r){var l=er();return r=r===void 0?null:r,i=i(),l.memoizedState=[i,r],i},useReducer:function(i,r,l){var f=er();return r=l!==void 0?l(r):r,f.memoizedState=f.baseState=r,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:r},f.queue=i,i=i.dispatch=QS.bind(null,$t,i),[f.memoizedState,i]},useRef:function(i){var r=er();return i={current:i},r.memoizedState=i},useState:ug,useDebugValue:qf,useDeferredValue:function(i){return er().memoizedState=i},useTransition:function(){var i=ug(!1),r=i[0];return i=ZS.bind(null,i[1]),er().memoizedState=i,[r,i]},useMutableSource:function(){},useSyncExternalStore:function(i,r,l){var f=$t,m=er();if(Wt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),Tn===null)throw Error(t(349));(Is&30)!==0||rg(f,r,l)}m.memoizedState=l;var x={value:l,getSnapshot:r};return m.queue=x,fg(ag.bind(null,f,x,i),[i]),f.flags|=2048,Go(9,sg.bind(null,f,x,l,r),void 0,null),l},useId:function(){var i=er(),r=Tn.identifierPrefix;if(Wt){var l=vr,f=_r;l=(f&~(1<<32-j(f)-1)).toString(32)+l,r=":"+r+"R"+l,l=zo++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=KS++,r=":"+r+"r"+l.toString(32)+":";return i.memoizedState=r},unstable_isNewReconciler:!1},ey={readContext:Ai,useCallback:gg,useContext:Ai,useEffect:Xf,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:_g,useReducer:Vf,useRef:cg,useState:function(){return Vf(Ho)},useDebugValue:qf,useDeferredValue:function(i){var r=Ri();return vg(r,_n.memoizedState,i)},useTransition:function(){var i=Vf(Ho)[0],r=Ri().memoizedState;return[i,r]},useMutableSource:ng,useSyncExternalStore:ig,useId:xg,unstable_isNewReconciler:!1},ty={readContext:Ai,useCallback:gg,useContext:Ai,useEffect:Xf,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:_g,useReducer:Wf,useRef:cg,useState:function(){return Wf(Ho)},useDebugValue:qf,useDeferredValue:function(i){var r=Ri();return _n===null?r.memoizedState=i:vg(r,_n.memoizedState,i)},useTransition:function(){var i=Wf(Ho)[0],r=Ri().memoizedState;return[i,r]},useMutableSource:ng,useSyncExternalStore:ig,useId:xg,unstable_isNewReconciler:!1};function ki(i,r){if(i&&i.defaultProps){r=K({},r),i=i.defaultProps;for(var l in i)r[l]===void 0&&(r[l]=i[l]);return r}return r}function Yf(i,r,l,f){r=i.memoizedState,l=l(f,r),l=l==null?r:K({},r,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var _u={isMounted:function(i){return(i=i._reactInternals)?$i(i)===i:!1},enqueueSetState:function(i,r,l){i=i._reactInternals;var f=qn(),m=Jr(i),x=Sr(f,m);x.payload=r,l!=null&&(x.callback=l),r=$r(i,x,m),r!==null&&(Gi(r,i,m,f),uu(r,i,m))},enqueueReplaceState:function(i,r,l){i=i._reactInternals;var f=qn(),m=Jr(i),x=Sr(f,m);x.tag=1,x.payload=r,l!=null&&(x.callback=l),r=$r(i,x,m),r!==null&&(Gi(r,i,m,f),uu(r,i,m))},enqueueForceUpdate:function(i,r){i=i._reactInternals;var l=qn(),f=Jr(i),m=Sr(l,f);m.tag=2,r!=null&&(m.callback=r),r=$r(i,m,f),r!==null&&(Gi(r,i,f,l),uu(r,i,f))}};function Eg(i,r,l,f,m,x,A){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,x,A):r.prototype&&r.prototype.isPureReactComponent?!Co(l,f)||!Co(m,x):!0}function Tg(i,r,l){var f=!1,m=Xr,x=r.contextType;return typeof x=="object"&&x!==null?x=Ai(x):(m=Qn(r)?Ps:In.current,f=r.contextTypes,x=(f=f!=null)?va(i,m):Xr),r=new r(l,x),i.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=_u,i.stateNode=r,r._reactInternals=i,f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=m,i.__reactInternalMemoizedMaskedChildContext=x),r}function wg(i,r,l,f){i=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,f),r.state!==i&&_u.enqueueReplaceState(r,r.state,null)}function $f(i,r,l,f){var m=i.stateNode;m.props=l,m.state=i.memoizedState,m.refs={},If(i);var x=r.contextType;typeof x=="object"&&x!==null?m.context=Ai(x):(x=Qn(r)?Ps:In.current,m.context=va(i,x)),m.state=i.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Yf(i,r,x,l),m.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&_u.enqueueReplaceState(m,m.state,null),cu(i,l,m,f),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308)}function Aa(i,r){try{var l="",f=r;do l+=ge(f),f=f.return;while(f);var m=l}catch(x){m=`
Error generating stack: `+x.message+`
`+x.stack}return{value:i,source:r,stack:m,digest:null}}function Kf(i,r,l){return{value:i,source:null,stack:l??null,digest:r??null}}function Zf(i,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var ny=typeof WeakMap=="function"?WeakMap:Map;function Ag(i,r,l){l=Sr(-1,l),l.tag=3,l.payload={element:null};var f=r.value;return l.callback=function(){Tu||(Tu=!0,fd=f),Zf(i,r)},l}function Rg(i,r,l){l=Sr(-1,l),l.tag=3;var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var m=r.value;l.payload=function(){return f(m)},l.callback=function(){Zf(i,r)}}var x=i.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Zf(i,r),typeof f!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})}),l}function Cg(i,r,l){var f=i.pingCache;if(f===null){f=i.pingCache=new ny;var m=new Set;f.set(r,m)}else m=f.get(r),m===void 0&&(m=new Set,f.set(r,m));m.has(l)||(m.add(l),i=gy.bind(null,i,r,l),r.then(i,i))}function Pg(i){do{var r;if((r=i.tag===13)&&(r=i.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return i;i=i.return}while(i!==null);return null}function bg(i,r,l,f,m){return(i.mode&1)===0?(i===r?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Sr(-1,1),r.tag=2,$r(l,r,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=m,i)}var iy=R.ReactCurrentOwner,Jn=!1;function Xn(i,r,l,f){r.child=i===null?Zm(r,null,l,f):Ma(r,i.child,l,f)}function Lg(i,r,l,f,m){l=l.render;var x=r.ref;return Ta(r,m),f=Hf(i,r,l,f,x,m),l=Gf(),i!==null&&!Jn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~m,yr(i,r,m)):(Wt&&l&&Tf(r),r.flags|=1,Xn(i,r,f,m),r.child)}function Dg(i,r,l,f,m){if(i===null){var x=l.type;return typeof x=="function"&&!vd(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=x,Ng(i,r,x,f,m)):(i=bu(l.type,null,f,r,r.mode,m),i.ref=r.ref,i.return=r,r.child=i)}if(x=i.child,(i.lanes&m)===0){var A=x.memoizedProps;if(l=l.compare,l=l!==null?l:Co,l(A,f)&&i.ref===r.ref)return yr(i,r,m)}return r.flags|=1,i=es(x,f),i.ref=r.ref,i.return=r,r.child=i}function Ng(i,r,l,f,m){if(i!==null){var x=i.memoizedProps;if(Co(x,f)&&i.ref===r.ref)if(Jn=!1,r.pendingProps=f=x,(i.lanes&m)!==0)(i.flags&131072)!==0&&(Jn=!0);else return r.lanes=i.lanes,yr(i,r,m)}return Qf(i,r,l,f,m)}function Ig(i,r,l){var f=r.pendingProps,m=f.children,x=i!==null?i.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(Ca,hi),hi|=l;else{if((l&1073741824)===0)return i=x!==null?x.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:i,cachePool:null,transitions:null},r.updateQueue=null,Bt(Ca,hi),hi|=i,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,Bt(Ca,hi),hi|=f}else x!==null?(f=x.baseLanes|l,r.memoizedState=null):f=l,Bt(Ca,hi),hi|=f;return Xn(i,r,m,l),r.child}function Ug(i,r){var l=r.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Qf(i,r,l,f,m){var x=Qn(l)?Ps:In.current;return x=va(r,x),Ta(r,m),l=Hf(i,r,l,f,x,m),f=Gf(),i!==null&&!Jn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~m,yr(i,r,m)):(Wt&&f&&Tf(r),r.flags|=1,Xn(i,r,l,m),r.child)}function Fg(i,r,l,f,m){if(Qn(l)){var x=!0;tu(r)}else x=!1;if(Ta(r,m),r.stateNode===null)xu(i,r),Tg(r,l,f),$f(r,l,f,m),f=!0;else if(i===null){var A=r.stateNode,F=r.memoizedProps;A.props=F;var G=A.context,le=l.contextType;typeof le=="object"&&le!==null?le=Ai(le):(le=Qn(l)?Ps:In.current,le=va(r,le));var xe=l.getDerivedStateFromProps,Ee=typeof xe=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ee||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==f||G!==le)&&wg(r,A,f,le),Yr=!1;var ve=r.memoizedState;A.state=ve,cu(r,f,A,m),G=r.memoizedState,F!==f||ve!==G||Zn.current||Yr?(typeof xe=="function"&&(Yf(r,l,xe,f),G=r.memoizedState),(F=Yr||Eg(r,l,F,f,ve,G,le))?(Ee||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(r.flags|=4194308)):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=G),A.props=f,A.state=G,A.context=le,f=F):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{A=r.stateNode,Jm(i,r),F=r.memoizedProps,le=r.type===r.elementType?F:ki(r.type,F),A.props=le,Ee=r.pendingProps,ve=A.context,G=l.contextType,typeof G=="object"&&G!==null?G=Ai(G):(G=Qn(l)?Ps:In.current,G=va(r,G));var ke=l.getDerivedStateFromProps;(xe=typeof ke=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==Ee||ve!==G)&&wg(r,A,f,G),Yr=!1,ve=r.memoizedState,A.state=ve,cu(r,f,A,m);var qe=r.memoizedState;F!==Ee||ve!==qe||Zn.current||Yr?(typeof ke=="function"&&(Yf(r,l,ke,f),qe=r.memoizedState),(le=Yr||Eg(r,l,le,f,ve,qe,G)||!1)?(xe||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(f,qe,G),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(f,qe,G)),typeof A.componentDidUpdate=="function"&&(r.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof A.componentDidUpdate!="function"||F===i.memoizedProps&&ve===i.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&ve===i.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=qe),A.props=f,A.state=qe,A.context=G,f=le):(typeof A.componentDidUpdate!="function"||F===i.memoizedProps&&ve===i.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===i.memoizedProps&&ve===i.memoizedState||(r.flags|=1024),f=!1)}return Jf(i,r,l,f,x,m)}function Jf(i,r,l,f,m,x){Ug(i,r);var A=(r.flags&128)!==0;if(!f&&!A)return m&&Hm(r,l,!1),yr(i,r,x);f=r.stateNode,iy.current=r;var F=A&&typeof l.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,i!==null&&A?(r.child=Ma(r,i.child,null,x),r.child=Ma(r,null,F,x)):Xn(i,r,F,x),r.memoizedState=f.state,m&&Hm(r,l,!0),r.child}function Og(i){var r=i.stateNode;r.pendingContext?km(i,r.pendingContext,r.pendingContext!==r.context):r.context&&km(i,r.context,!1),Uf(i,r.containerInfo)}function Bg(i,r,l,f,m){return ya(),Cf(m),r.flags|=256,Xn(i,r,l,f),r.child}var jf={dehydrated:null,treeContext:null,retryLane:0};function ed(i){return{baseLanes:i,cachePool:null,transitions:null}}function kg(i,r,l){var f=r.pendingProps,m=Yt.current,x=!1,A=(r.flags&128)!==0,F;if((F=A)||(F=i!==null&&i.memoizedState===null?!1:(m&2)!==0),F?(x=!0,r.flags&=-129):(i===null||i.memoizedState!==null)&&(m|=1),Bt(Yt,m&1),i===null)return Rf(r),i=r.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((r.mode&1)===0?r.lanes=1:i.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(A=f.children,i=f.fallback,x?(f=r.mode,x=r.child,A={mode:"hidden",children:A},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=A):x=Lu(A,f,0,null),i=ks(i,f,l,null),x.return=r,i.return=r,x.sibling=i,r.child=x,r.child.memoizedState=ed(l),r.memoizedState=jf,i):td(r,A));if(m=i.memoizedState,m!==null&&(F=m.dehydrated,F!==null))return ry(i,r,A,f,F,m,l);if(x){x=f.fallback,A=r.mode,m=i.child,F=m.sibling;var G={mode:"hidden",children:f.children};return(A&1)===0&&r.child!==m?(f=r.child,f.childLanes=0,f.pendingProps=G,r.deletions=null):(f=es(m,G),f.subtreeFlags=m.subtreeFlags&14680064),F!==null?x=es(F,x):(x=ks(x,A,l,null),x.flags|=2),x.return=r,f.return=r,f.sibling=x,r.child=f,f=x,x=r.child,A=i.child.memoizedState,A=A===null?ed(l):{baseLanes:A.baseLanes|l,cachePool:null,transitions:A.transitions},x.memoizedState=A,x.childLanes=i.childLanes&~l,r.memoizedState=jf,f}return x=i.child,i=x.sibling,f=es(x,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=l),f.return=r,f.sibling=null,i!==null&&(l=r.deletions,l===null?(r.deletions=[i],r.flags|=16):l.push(i)),r.child=f,r.memoizedState=null,f}function td(i,r){return r=Lu({mode:"visible",children:r},i.mode,0,null),r.return=i,i.child=r}function vu(i,r,l,f){return f!==null&&Cf(f),Ma(r,i.child,null,l),i=td(r,r.pendingProps.children),i.flags|=2,r.memoizedState=null,i}function ry(i,r,l,f,m,x,A){if(l)return r.flags&256?(r.flags&=-257,f=Kf(Error(t(422))),vu(i,r,A,f)):r.memoizedState!==null?(r.child=i.child,r.flags|=128,null):(x=f.fallback,m=r.mode,f=Lu({mode:"visible",children:f.children},m,0,null),x=ks(x,m,A,null),x.flags|=2,f.return=r,x.return=r,f.sibling=x,r.child=f,(r.mode&1)!==0&&Ma(r,i.child,null,A),r.child.memoizedState=ed(A),r.memoizedState=jf,x);if((r.mode&1)===0)return vu(i,r,A,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var F=f.dgst;return f=F,x=Error(t(419)),f=Kf(x,f,void 0),vu(i,r,A,f)}if(F=(A&i.childLanes)!==0,Jn||F){if(f=Tn,f!==null){switch(A&-A){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|A))!==0?0:m,m!==0&&m!==x.retryLane&&(x.retryLane=m,xr(i,m),Gi(f,i,m,-1))}return _d(),f=Kf(Error(t(421))),vu(i,r,A,f)}return m.data==="$?"?(r.flags|=128,r.child=i.child,r=_y.bind(null,i),m._reactRetry=r,null):(i=x.treeContext,di=Vr(m.nextSibling),fi=r,Wt=!0,Bi=null,i!==null&&(Ti[wi++]=_r,Ti[wi++]=vr,Ti[wi++]=bs,_r=i.id,vr=i.overflow,bs=r),r=td(r,f.children),r.flags|=4096,r)}function zg(i,r,l){i.lanes|=r;var f=i.alternate;f!==null&&(f.lanes|=r),Df(i.return,r,l)}function nd(i,r,l,f,m){var x=i.memoizedState;x===null?i.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=m)}function Hg(i,r,l){var f=r.pendingProps,m=f.revealOrder,x=f.tail;if(Xn(i,r,f.children,l),f=Yt.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=r.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&zg(i,l,r);else if(i.tag===19)zg(i,l,r);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}f&=1}if(Bt(Yt,f),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(l=r.child,m=null;l!==null;)i=l.alternate,i!==null&&fu(i)===null&&(m=l),l=l.sibling;l=m,l===null?(m=r.child,r.child=null):(m=l.sibling,l.sibling=null),nd(r,!1,m,l,x);break;case"backwards":for(l=null,m=r.child,r.child=null;m!==null;){if(i=m.alternate,i!==null&&fu(i)===null){r.child=m;break}i=m.sibling,m.sibling=l,l=m,m=i}nd(r,!0,l,null,x);break;case"together":nd(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function xu(i,r){(r.mode&1)===0&&i!==null&&(i.alternate=null,r.alternate=null,r.flags|=2)}function yr(i,r,l){if(i!==null&&(r.dependencies=i.dependencies),Us|=r.lanes,(l&r.childLanes)===0)return null;if(i!==null&&r.child!==i.child)throw Error(t(153));if(r.child!==null){for(i=r.child,l=es(i,i.pendingProps),r.child=l,l.return=r;i.sibling!==null;)i=i.sibling,l=l.sibling=es(i,i.pendingProps),l.return=r;l.sibling=null}return r.child}function sy(i,r,l){switch(r.tag){case 3:Og(r),ya();break;case 5:tg(r);break;case 1:Qn(r.type)&&tu(r);break;case 4:Uf(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,m=r.memoizedProps.value;Bt(ou,f._currentValue),f._currentValue=m;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(Bt(Yt,Yt.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?kg(i,r,l):(Bt(Yt,Yt.current&1),i=yr(i,r,l),i!==null?i.sibling:null);Bt(Yt,Yt.current&1);break;case 19:if(f=(l&r.childLanes)!==0,(i.flags&128)!==0){if(f)return Hg(i,r,l);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Bt(Yt,Yt.current),f)break;return null;case 22:case 23:return r.lanes=0,Ig(i,r,l)}return yr(i,r,l)}var Gg,id,Vg,Wg;Gg=function(i,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},id=function(){},Vg=function(i,r,l,f){var m=i.memoizedProps;if(m!==f){i=r.stateNode,Ns(ji.current);var x=null;switch(l){case"input":m=ft(i,m),f=ft(i,f),x=[];break;case"select":m=K({},m,{value:void 0}),f=K({},f,{value:void 0}),x=[];break;case"textarea":m=Dn(i,m),f=Dn(i,f),x=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(i.onclick=Jl)}pe(l,f);var A;l=null;for(le in m)if(!f.hasOwnProperty(le)&&m.hasOwnProperty(le)&&m[le]!=null)if(le==="style"){var F=m[le];for(A in F)F.hasOwnProperty(A)&&(l||(l={}),l[A]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(s.hasOwnProperty(le)?x||(x=[]):(x=x||[]).push(le,null));for(le in f){var G=f[le];if(F=m!=null?m[le]:void 0,f.hasOwnProperty(le)&&G!==F&&(G!=null||F!=null))if(le==="style")if(F){for(A in F)!F.hasOwnProperty(A)||G&&G.hasOwnProperty(A)||(l||(l={}),l[A]="");for(A in G)G.hasOwnProperty(A)&&F[A]!==G[A]&&(l||(l={}),l[A]=G[A])}else l||(x||(x=[]),x.push(le,l)),l=G;else le==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(x=x||[]).push(le,G)):le==="children"?typeof G!="string"&&typeof G!="number"||(x=x||[]).push(le,""+G):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(s.hasOwnProperty(le)?(G!=null&&le==="onScroll"&&kt("scroll",i),x||F===G||(x=[])):(x=x||[]).push(le,G))}l&&(x=x||[]).push("style",l);var le=x;(r.updateQueue=le)&&(r.flags|=4)}},Wg=function(i,r,l,f){l!==f&&(r.flags|=4)};function Vo(i,r){if(!Wt)switch(i.tailMode){case"hidden":r=i.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?r||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null}}function Fn(i){var r=i.alternate!==null&&i.alternate.child===i.child,l=0,f=0;if(r)for(var m=i.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=i,m=m.sibling;else for(m=i.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=i,m=m.sibling;return i.subtreeFlags|=f,i.childLanes=l,r}function ay(i,r,l){var f=r.pendingProps;switch(wf(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(r),null;case 1:return Qn(r.type)&&eu(),Fn(r),null;case 3:return f=r.stateNode,wa(),zt(Zn),zt(In),Bf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(i===null||i.child===null)&&(su(r)?r.flags|=4:i===null||i.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Bi!==null&&(pd(Bi),Bi=null))),id(i,r),Fn(r),null;case 5:Ff(r);var m=Ns(Bo.current);if(l=r.type,i!==null&&r.stateNode!=null)Vg(i,r,l,f,m),i.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return Fn(r),null}if(i=Ns(ji.current),su(r)){f=r.stateNode,l=r.type;var x=r.memoizedProps;switch(f[Ji]=r,f[No]=x,i=(r.mode&1)!==0,l){case"dialog":kt("cancel",f),kt("close",f);break;case"iframe":case"object":case"embed":kt("load",f);break;case"video":case"audio":for(m=0;m<bo.length;m++)kt(bo[m],f);break;case"source":kt("error",f);break;case"img":case"image":case"link":kt("error",f),kt("load",f);break;case"details":kt("toggle",f);break;case"input":cn(f,x),kt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},kt("invalid",f);break;case"textarea":Vn(f,x),kt("invalid",f)}pe(l,x),m=null;for(var A in x)if(x.hasOwnProperty(A)){var F=x[A];A==="children"?typeof F=="string"?f.textContent!==F&&(x.suppressHydrationWarning!==!0&&Ql(f.textContent,F,i),m=["children",F]):typeof F=="number"&&f.textContent!==""+F&&(x.suppressHydrationWarning!==!0&&Ql(f.textContent,F,i),m=["children",""+F]):s.hasOwnProperty(A)&&F!=null&&A==="onScroll"&&kt("scroll",f)}switch(l){case"input":je(f),Ot(f,x,!0);break;case"textarea":je(f),Wn(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=Jl)}f=m,r.updateQueue=f,f!==null&&(r.flags|=4)}else{A=m.nodeType===9?m:m.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=It(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=A.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof f.is=="string"?i=A.createElement(l,{is:f.is}):(i=A.createElement(l),l==="select"&&(A=i,f.multiple?A.multiple=!0:f.size&&(A.size=f.size))):i=A.createElementNS(i,l),i[Ji]=r,i[No]=f,Gg(i,r,!1,!1),r.stateNode=i;e:{switch(A=Re(l,f),l){case"dialog":kt("cancel",i),kt("close",i),m=f;break;case"iframe":case"object":case"embed":kt("load",i),m=f;break;case"video":case"audio":for(m=0;m<bo.length;m++)kt(bo[m],i);m=f;break;case"source":kt("error",i),m=f;break;case"img":case"image":case"link":kt("error",i),kt("load",i),m=f;break;case"details":kt("toggle",i),m=f;break;case"input":cn(i,f),m=ft(i,f),kt("invalid",i);break;case"option":m=f;break;case"select":i._wrapperState={wasMultiple:!!f.multiple},m=K({},f,{value:void 0}),kt("invalid",i);break;case"textarea":Vn(i,f),m=Dn(i,f),kt("invalid",i);break;default:m=f}pe(l,m),F=m;for(x in F)if(F.hasOwnProperty(x)){var G=F[x];x==="style"?ie(i,G):x==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&jt(i,G)):x==="children"?typeof G=="string"?(l!=="textarea"||G!=="")&&Je(i,G):typeof G=="number"&&Je(i,""+G):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(s.hasOwnProperty(x)?G!=null&&x==="onScroll"&&kt("scroll",i):G!=null&&L(i,x,G,A))}switch(l){case"input":je(i),Ot(i,f,!1);break;case"textarea":je(i),Wn(i);break;case"option":f.value!=null&&i.setAttribute("value",""+_e(f.value));break;case"select":i.multiple=!!f.multiple,x=f.value,x!=null?pn(i,!!f.multiple,x,!1):f.defaultValue!=null&&pn(i,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(i.onclick=Jl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Fn(r),null;case 6:if(i&&r.stateNode!=null)Wg(i,r,i.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(l=Ns(Bo.current),Ns(ji.current),su(r)){if(f=r.stateNode,l=r.memoizedProps,f[Ji]=r,(x=f.nodeValue!==l)&&(i=fi,i!==null))switch(i.tag){case 3:Ql(f.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Ql(f.nodeValue,l,(i.mode&1)!==0)}x&&(r.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Ji]=r,r.stateNode=f}return Fn(r),null;case 13:if(zt(Yt),f=r.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Wt&&di!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Ym(),ya(),r.flags|=98560,x=!1;else if(x=su(r),f!==null&&f.dehydrated!==null){if(i===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Ji]=r}else ya(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Fn(r),x=!1}else Bi!==null&&(pd(Bi),Bi=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(f=f!==null,f!==(i!==null&&i.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(i===null||(Yt.current&1)!==0?vn===0&&(vn=3):_d())),r.updateQueue!==null&&(r.flags|=4),Fn(r),null);case 4:return wa(),id(i,r),i===null&&Lo(r.stateNode.containerInfo),Fn(r),null;case 10:return Lf(r.type._context),Fn(r),null;case 17:return Qn(r.type)&&eu(),Fn(r),null;case 19:if(zt(Yt),x=r.memoizedState,x===null)return Fn(r),null;if(f=(r.flags&128)!==0,A=x.rendering,A===null)if(f)Vo(x,!1);else{if(vn!==0||i!==null&&(i.flags&128)!==0)for(i=r.child;i!==null;){if(A=fu(i),A!==null){for(r.flags|=128,Vo(x,!1),f=A.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=l,l=r.child;l!==null;)x=l,i=f,x.flags&=14680066,A=x.alternate,A===null?(x.childLanes=0,x.lanes=i,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=A.childLanes,x.lanes=A.lanes,x.child=A.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=A.memoizedProps,x.memoizedState=A.memoizedState,x.updateQueue=A.updateQueue,x.type=A.type,i=A.dependencies,x.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return Bt(Yt,Yt.current&1|2),r.child}i=i.sibling}x.tail!==null&&Gt()>Pa&&(r.flags|=128,f=!0,Vo(x,!1),r.lanes=4194304)}else{if(!f)if(i=fu(A),i!==null){if(r.flags|=128,f=!0,l=i.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),Vo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!A.alternate&&!Wt)return Fn(r),null}else 2*Gt()-x.renderingStartTime>Pa&&l!==1073741824&&(r.flags|=128,f=!0,Vo(x,!1),r.lanes=4194304);x.isBackwards?(A.sibling=r.child,r.child=A):(l=x.last,l!==null?l.sibling=A:r.child=A,x.last=A)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=Gt(),r.sibling=null,l=Yt.current,Bt(Yt,f?l&1|2:l&1),r):(Fn(r),null);case 22:case 23:return gd(),f=r.memoizedState!==null,i!==null&&i.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(hi&1073741824)!==0&&(Fn(r),r.subtreeFlags&6&&(r.flags|=8192)):Fn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function oy(i,r){switch(wf(r),r.tag){case 1:return Qn(r.type)&&eu(),i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 3:return wa(),zt(Zn),zt(In),Bf(),i=r.flags,(i&65536)!==0&&(i&128)===0?(r.flags=i&-65537|128,r):null;case 5:return Ff(r),null;case 13:if(zt(Yt),i=r.memoizedState,i!==null&&i.dehydrated!==null){if(r.alternate===null)throw Error(t(340));ya()}return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 19:return zt(Yt),null;case 4:return wa(),null;case 10:return Lf(r.type._context),null;case 22:case 23:return gd(),null;case 24:return null;default:return null}}var Su=!1,On=!1,ly=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Ra(i,r){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){tn(i,r,f)}else l.current=null}function rd(i,r,l){try{l()}catch(f){tn(i,r,f)}}var Xg=!1;function uy(i,r){if(gf=zl,i=Em(),lf(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var A=0,F=-1,G=-1,le=0,xe=0,Ee=i,ve=null;t:for(;;){for(var ke;Ee!==l||m!==0&&Ee.nodeType!==3||(F=A+m),Ee!==x||f!==0&&Ee.nodeType!==3||(G=A+f),Ee.nodeType===3&&(A+=Ee.nodeValue.length),(ke=Ee.firstChild)!==null;)ve=Ee,Ee=ke;for(;;){if(Ee===i)break t;if(ve===l&&++le===m&&(F=A),ve===x&&++xe===f&&(G=A),(ke=Ee.nextSibling)!==null)break;Ee=ve,ve=Ee.parentNode}Ee=ke}l=F===-1||G===-1?null:{start:F,end:G}}else l=null}l=l||{start:0,end:0}}else l=null;for(_f={focusedElem:i,selectionRange:l},zl=!1,Ge=r;Ge!==null;)if(r=Ge,i=r.child,(r.subtreeFlags&1028)!==0&&i!==null)i.return=r,Ge=i;else for(;Ge!==null;){r=Ge;try{var qe=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ye=qe.memoizedProps,on=qe.memoizedState,re=r.stateNode,q=re.getSnapshotBeforeUpdate(r.elementType===r.type?Ye:ki(r.type,Ye),on);re.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var ae=r.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){tn(r,r.return,Ae)}if(i=r.sibling,i!==null){i.return=r.return,Ge=i;break}Ge=r.return}return qe=Xg,Xg=!1,qe}function Wo(i,r,l){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&i)===i){var x=m.destroy;m.destroy=void 0,x!==void 0&&rd(r,l,x)}m=m.next}while(m!==f)}}function yu(i,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&i)===i){var f=l.create;l.destroy=f()}l=l.next}while(l!==r)}}function sd(i){var r=i.ref;if(r!==null){var l=i.stateNode;switch(i.tag){case 5:i=l;break;default:i=l}typeof r=="function"?r(i):r.current=i}}function qg(i){var r=i.alternate;r!==null&&(i.alternate=null,qg(r)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(r=i.stateNode,r!==null&&(delete r[Ji],delete r[No],delete r[yf],delete r[XS],delete r[qS])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Yg(i){return i.tag===5||i.tag===3||i.tag===4}function $g(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Yg(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function ad(i,r,l){var f=i.tag;if(f===5||f===6)i=i.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(i,r):l.insertBefore(i,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(i,l)):(r=l,r.appendChild(i)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=Jl));else if(f!==4&&(i=i.child,i!==null))for(ad(i,r,l),i=i.sibling;i!==null;)ad(i,r,l),i=i.sibling}function od(i,r,l){var f=i.tag;if(f===5||f===6)i=i.stateNode,r?l.insertBefore(i,r):l.appendChild(i);else if(f!==4&&(i=i.child,i!==null))for(od(i,r,l),i=i.sibling;i!==null;)od(i,r,l),i=i.sibling}var Cn=null,zi=!1;function Kr(i,r,l){for(l=l.child;l!==null;)Kg(i,r,l),l=l.sibling}function Kg(i,r,l){if(se&&typeof se.onCommitFiberUnmount=="function")try{se.onCommitFiberUnmount(H,l)}catch{}switch(l.tag){case 5:On||Ra(l,r);case 6:var f=Cn,m=zi;Cn=null,Kr(i,r,l),Cn=f,zi=m,Cn!==null&&(zi?(i=Cn,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):Cn.removeChild(l.stateNode));break;case 18:Cn!==null&&(zi?(i=Cn,l=l.stateNode,i.nodeType===8?Sf(i.parentNode,l):i.nodeType===1&&Sf(i,l),Mo(i)):Sf(Cn,l.stateNode));break;case 4:f=Cn,m=zi,Cn=l.stateNode.containerInfo,zi=!0,Kr(i,r,l),Cn=f,zi=m;break;case 0:case 11:case 14:case 15:if(!On&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var x=m,A=x.destroy;x=x.tag,A!==void 0&&((x&2)!==0||(x&4)!==0)&&rd(l,r,A),m=m.next}while(m!==f)}Kr(i,r,l);break;case 1:if(!On&&(Ra(l,r),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(F){tn(l,r,F)}Kr(i,r,l);break;case 21:Kr(i,r,l);break;case 22:l.mode&1?(On=(f=On)||l.memoizedState!==null,Kr(i,r,l),On=f):Kr(i,r,l);break;default:Kr(i,r,l)}}function Zg(i){var r=i.updateQueue;if(r!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new ly),r.forEach(function(f){var m=vy.bind(null,i,f);l.has(f)||(l.add(f),f.then(m,m))})}}function Hi(i,r){var l=r.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var x=i,A=r,F=A;e:for(;F!==null;){switch(F.tag){case 5:Cn=F.stateNode,zi=!1;break e;case 3:Cn=F.stateNode.containerInfo,zi=!0;break e;case 4:Cn=F.stateNode.containerInfo,zi=!0;break e}F=F.return}if(Cn===null)throw Error(t(160));Kg(x,A,m),Cn=null,zi=!1;var G=m.alternate;G!==null&&(G.return=null),m.return=null}catch(le){tn(m,r,le)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Qg(r,i),r=r.sibling}function Qg(i,r){var l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Hi(r,i),tr(i),f&4){try{Wo(3,i,i.return),yu(3,i)}catch(Ye){tn(i,i.return,Ye)}try{Wo(5,i,i.return)}catch(Ye){tn(i,i.return,Ye)}}break;case 1:Hi(r,i),tr(i),f&512&&l!==null&&Ra(l,l.return);break;case 5:if(Hi(r,i),tr(i),f&512&&l!==null&&Ra(l,l.return),i.flags&32){var m=i.stateNode;try{Je(m,"")}catch(Ye){tn(i,i.return,Ye)}}if(f&4&&(m=i.stateNode,m!=null)){var x=i.memoizedProps,A=l!==null?l.memoizedProps:x,F=i.type,G=i.updateQueue;if(i.updateQueue=null,G!==null)try{F==="input"&&x.type==="radio"&&x.name!=null&&Jt(m,x),Re(F,A);var le=Re(F,x);for(A=0;A<G.length;A+=2){var xe=G[A],Ee=G[A+1];xe==="style"?ie(m,Ee):xe==="dangerouslySetInnerHTML"?jt(m,Ee):xe==="children"?Je(m,Ee):L(m,xe,Ee,le)}switch(F){case"input":yn(m,x);break;case"textarea":$(m,x);break;case"select":var ve=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!x.multiple;var ke=x.value;ke!=null?pn(m,!!x.multiple,ke,!1):ve!==!!x.multiple&&(x.defaultValue!=null?pn(m,!!x.multiple,x.defaultValue,!0):pn(m,!!x.multiple,x.multiple?[]:"",!1))}m[No]=x}catch(Ye){tn(i,i.return,Ye)}}break;case 6:if(Hi(r,i),tr(i),f&4){if(i.stateNode===null)throw Error(t(162));m=i.stateNode,x=i.memoizedProps;try{m.nodeValue=x}catch(Ye){tn(i,i.return,Ye)}}break;case 3:if(Hi(r,i),tr(i),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Mo(r.containerInfo)}catch(Ye){tn(i,i.return,Ye)}break;case 4:Hi(r,i),tr(i);break;case 13:Hi(r,i),tr(i),m=i.child,m.flags&8192&&(x=m.memoizedState!==null,m.stateNode.isHidden=x,!x||m.alternate!==null&&m.alternate.memoizedState!==null||(cd=Gt())),f&4&&Zg(i);break;case 22:if(xe=l!==null&&l.memoizedState!==null,i.mode&1?(On=(le=On)||xe,Hi(r,i),On=le):Hi(r,i),tr(i),f&8192){if(le=i.memoizedState!==null,(i.stateNode.isHidden=le)&&!xe&&(i.mode&1)!==0)for(Ge=i,xe=i.child;xe!==null;){for(Ee=Ge=xe;Ge!==null;){switch(ve=Ge,ke=ve.child,ve.tag){case 0:case 11:case 14:case 15:Wo(4,ve,ve.return);break;case 1:Ra(ve,ve.return);var qe=ve.stateNode;if(typeof qe.componentWillUnmount=="function"){f=ve,l=ve.return;try{r=f,qe.props=r.memoizedProps,qe.state=r.memoizedState,qe.componentWillUnmount()}catch(Ye){tn(f,l,Ye)}}break;case 5:Ra(ve,ve.return);break;case 22:if(ve.memoizedState!==null){e_(Ee);continue}}ke!==null?(ke.return=ve,Ge=ke):e_(Ee)}xe=xe.sibling}e:for(xe=null,Ee=i;;){if(Ee.tag===5){if(xe===null){xe=Ee;try{m=Ee.stateNode,le?(x=m.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(F=Ee.stateNode,G=Ee.memoizedProps.style,A=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=C("display",A))}catch(Ye){tn(i,i.return,Ye)}}}else if(Ee.tag===6){if(xe===null)try{Ee.stateNode.nodeValue=le?"":Ee.memoizedProps}catch(Ye){tn(i,i.return,Ye)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===i)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===i)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===i)break e;xe===Ee&&(xe=null),Ee=Ee.return}xe===Ee&&(xe=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:Hi(r,i),tr(i),f&4&&Zg(i);break;case 21:break;default:Hi(r,i),tr(i)}}function tr(i){var r=i.flags;if(r&2){try{e:{for(var l=i.return;l!==null;){if(Yg(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(Je(m,""),f.flags&=-33);var x=$g(i);od(i,x,m);break;case 3:case 4:var A=f.stateNode.containerInfo,F=$g(i);ad(i,F,A);break;default:throw Error(t(161))}}catch(G){tn(i,i.return,G)}i.flags&=-3}r&4096&&(i.flags&=-4097)}function cy(i,r,l){Ge=i,Jg(i)}function Jg(i,r,l){for(var f=(i.mode&1)!==0;Ge!==null;){var m=Ge,x=m.child;if(m.tag===22&&f){var A=m.memoizedState!==null||Su;if(!A){var F=m.alternate,G=F!==null&&F.memoizedState!==null||On;F=Su;var le=On;if(Su=A,(On=G)&&!le)for(Ge=m;Ge!==null;)A=Ge,G=A.child,A.tag===22&&A.memoizedState!==null?t_(m):G!==null?(G.return=A,Ge=G):t_(m);for(;x!==null;)Ge=x,Jg(x),x=x.sibling;Ge=m,Su=F,On=le}jg(i)}else(m.subtreeFlags&8772)!==0&&x!==null?(x.return=m,Ge=x):jg(i)}}function jg(i){for(;Ge!==null;){var r=Ge;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:On||yu(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!On)if(l===null)f.componentDidMount();else{var m=r.elementType===r.type?l.memoizedProps:ki(r.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&eg(r,x,f);break;case 3:var A=r.updateQueue;if(A!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}eg(r,A,l)}break;case 5:var F=r.stateNode;if(l===null&&r.flags&4){l=F;var G=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&l.focus();break;case"img":G.src&&(l.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var le=r.alternate;if(le!==null){var xe=le.memoizedState;if(xe!==null){var Ee=xe.dehydrated;Ee!==null&&Mo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}On||r.flags&512&&sd(r)}catch(ve){tn(r,r.return,ve)}}if(r===i){Ge=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ge=l;break}Ge=r.return}}function e_(i){for(;Ge!==null;){var r=Ge;if(r===i){Ge=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ge=l;break}Ge=r.return}}function t_(i){for(;Ge!==null;){var r=Ge;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{yu(4,r)}catch(G){tn(r,l,G)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var m=r.return;try{f.componentDidMount()}catch(G){tn(r,m,G)}}var x=r.return;try{sd(r)}catch(G){tn(r,x,G)}break;case 5:var A=r.return;try{sd(r)}catch(G){tn(r,A,G)}}}catch(G){tn(r,r.return,G)}if(r===i){Ge=null;break}var F=r.sibling;if(F!==null){F.return=r.return,Ge=F;break}Ge=r.return}}var fy=Math.ceil,Mu=R.ReactCurrentDispatcher,ld=R.ReactCurrentOwner,Ci=R.ReactCurrentBatchConfig,Mt=0,Tn=null,fn=null,Pn=0,hi=0,Ca=Wr(0),vn=0,Xo=null,Us=0,Eu=0,ud=0,qo=null,jn=null,cd=0,Pa=1/0,Mr=null,Tu=!1,fd=null,Zr=null,wu=!1,Qr=null,Au=0,Yo=0,dd=null,Ru=-1,Cu=0;function qn(){return(Mt&6)!==0?Gt():Ru!==-1?Ru:Ru=Gt()}function Jr(i){return(i.mode&1)===0?1:(Mt&2)!==0&&Pn!==0?Pn&-Pn:$S.transition!==null?(Cu===0&&(Cu=bt()),Cu):(i=Ke,i!==0||(i=window.event,i=i===void 0?16:im(i.type)),i)}function Gi(i,r,l,f){if(50<Yo)throw Yo=0,dd=null,Error(t(185));en(i,l,f),((Mt&2)===0||i!==Tn)&&(i===Tn&&((Mt&2)===0&&(Eu|=l),vn===4&&jr(i,Pn)),ei(i,f),l===1&&Mt===0&&(r.mode&1)===0&&(Pa=Gt()+500,nu&&qr()))}function ei(i,r){var l=i.callbackNode;ht(i,r);var f=ct(i,i===Tn?Pn:0);if(f===0)l!==null&&_o(l),i.callbackNode=null,i.callbackPriority=0;else if(r=f&-f,i.callbackPriority!==r){if(l!=null&&_o(l),r===1)i.tag===0?YS(i_.bind(null,i)):Gm(i_.bind(null,i)),VS(function(){(Mt&6)===0&&qr()}),l=null;else{switch(Zi(f)){case 1:l=vo;break;case 4:l=Ol;break;case 16:l=la;break;case 536870912:l=b;break;default:l=la}l=f_(l,n_.bind(null,i))}i.callbackPriority=r,i.callbackNode=l}}function n_(i,r){if(Ru=-1,Cu=0,(Mt&6)!==0)throw Error(t(327));var l=i.callbackNode;if(ba()&&i.callbackNode!==l)return null;var f=ct(i,i===Tn?Pn:0);if(f===0)return null;if((f&30)!==0||(f&i.expiredLanes)!==0||r)r=Pu(i,f);else{r=f;var m=Mt;Mt|=2;var x=s_();(Tn!==i||Pn!==r)&&(Mr=null,Pa=Gt()+500,Os(i,r));do try{py();break}catch(F){r_(i,F)}while(!0);bf(),Mu.current=x,Mt=m,fn!==null?r=0:(Tn=null,Pn=0,r=vn)}if(r!==0){if(r===2&&(m=Vt(i),m!==0&&(f=m,r=hd(i,m))),r===1)throw l=Xo,Os(i,0),jr(i,f),ei(i,Gt()),l;if(r===6)jr(i,f);else{if(m=i.current.alternate,(f&30)===0&&!dy(m)&&(r=Pu(i,f),r===2&&(x=Vt(i),x!==0&&(f=x,r=hd(i,x))),r===1))throw l=Xo,Os(i,0),jr(i,f),ei(i,Gt()),l;switch(i.finishedWork=m,i.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:Bs(i,jn,Mr);break;case 3:if(jr(i,f),(f&130023424)===f&&(r=cd+500-Gt(),10<r)){if(ct(i,0)!==0)break;if(m=i.suspendedLanes,(m&f)!==f){qn(),i.pingedLanes|=i.suspendedLanes&m;break}i.timeoutHandle=xf(Bs.bind(null,i,jn,Mr),r);break}Bs(i,jn,Mr);break;case 4:if(jr(i,f),(f&4194240)===f)break;for(r=i.eventTimes,m=-1;0<f;){var A=31-j(f);x=1<<A,A=r[A],A>m&&(m=A),f&=~x}if(f=m,f=Gt()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*fy(f/1960))-f,10<f){i.timeoutHandle=xf(Bs.bind(null,i,jn,Mr),f);break}Bs(i,jn,Mr);break;case 5:Bs(i,jn,Mr);break;default:throw Error(t(329))}}}return ei(i,Gt()),i.callbackNode===l?n_.bind(null,i):null}function hd(i,r){var l=qo;return i.current.memoizedState.isDehydrated&&(Os(i,r).flags|=256),i=Pu(i,r),i!==2&&(r=jn,jn=l,r!==null&&pd(r)),i}function pd(i){jn===null?jn=i:jn.push.apply(jn,i)}function dy(i){for(var r=i;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],x=m.getSnapshot;m=m.value;try{if(!Oi(x(),m))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function jr(i,r){for(r&=~ud,r&=~Eu,i.suspendedLanes|=r,i.pingedLanes&=~r,i=i.expirationTimes;0<r;){var l=31-j(r),f=1<<l;i[l]=-1,r&=~f}}function i_(i){if((Mt&6)!==0)throw Error(t(327));ba();var r=ct(i,0);if((r&1)===0)return ei(i,Gt()),null;var l=Pu(i,r);if(i.tag!==0&&l===2){var f=Vt(i);f!==0&&(r=f,l=hd(i,f))}if(l===1)throw l=Xo,Os(i,0),jr(i,r),ei(i,Gt()),l;if(l===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=r,Bs(i,jn,Mr),ei(i,Gt()),null}function md(i,r){var l=Mt;Mt|=1;try{return i(r)}finally{Mt=l,Mt===0&&(Pa=Gt()+500,nu&&qr())}}function Fs(i){Qr!==null&&Qr.tag===0&&(Mt&6)===0&&ba();var r=Mt;Mt|=1;var l=Ci.transition,f=Ke;try{if(Ci.transition=null,Ke=1,i)return i()}finally{Ke=f,Ci.transition=l,Mt=r,(Mt&6)===0&&qr()}}function gd(){hi=Ca.current,zt(Ca)}function Os(i,r){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,GS(l)),fn!==null)for(l=fn.return;l!==null;){var f=l;switch(wf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&eu();break;case 3:wa(),zt(Zn),zt(In),Bf();break;case 5:Ff(f);break;case 4:wa();break;case 13:zt(Yt);break;case 19:zt(Yt);break;case 10:Lf(f.type._context);break;case 22:case 23:gd()}l=l.return}if(Tn=i,fn=i=es(i.current,null),Pn=hi=r,vn=0,Xo=null,ud=Eu=Us=0,jn=qo=null,Ds!==null){for(r=0;r<Ds.length;r++)if(l=Ds[r],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,x=l.pending;if(x!==null){var A=x.next;x.next=m,f.next=A}l.pending=f}Ds=null}return i}function r_(i,r){do{var l=fn;try{if(bf(),du.current=gu,hu){for(var f=$t.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}hu=!1}if(Is=0,En=_n=$t=null,ko=!1,zo=0,ld.current=null,l===null||l.return===null){vn=1,Xo=r,fn=null;break}e:{var x=i,A=l.return,F=l,G=r;if(r=Pn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var le=G,xe=F,Ee=xe.tag;if((xe.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ve=xe.alternate;ve?(xe.updateQueue=ve.updateQueue,xe.memoizedState=ve.memoizedState,xe.lanes=ve.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var ke=Pg(A);if(ke!==null){ke.flags&=-257,bg(ke,A,F,x,r),ke.mode&1&&Cg(x,le,r),r=ke,G=le;var qe=r.updateQueue;if(qe===null){var Ye=new Set;Ye.add(G),r.updateQueue=Ye}else qe.add(G);break e}else{if((r&1)===0){Cg(x,le,r),_d();break e}G=Error(t(426))}}else if(Wt&&F.mode&1){var on=Pg(A);if(on!==null){(on.flags&65536)===0&&(on.flags|=256),bg(on,A,F,x,r),Cf(Aa(G,F));break e}}x=G=Aa(G,F),vn!==4&&(vn=2),qo===null?qo=[x]:qo.push(x),x=A;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var re=Ag(x,G,r);jm(x,re);break e;case 1:F=G;var q=x.type,ae=x.stateNode;if((x.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Zr===null||!Zr.has(ae)))){x.flags|=65536,r&=-r,x.lanes|=r;var Ae=Rg(x,F,r);jm(x,Ae);break e}}x=x.return}while(x!==null)}o_(l)}catch(Ze){r=Ze,fn===l&&l!==null&&(fn=l=l.return);continue}break}while(!0)}function s_(){var i=Mu.current;return Mu.current=gu,i===null?gu:i}function _d(){(vn===0||vn===3||vn===2)&&(vn=4),Tn===null||(Us&268435455)===0&&(Eu&268435455)===0||jr(Tn,Pn)}function Pu(i,r){var l=Mt;Mt|=2;var f=s_();(Tn!==i||Pn!==r)&&(Mr=null,Os(i,r));do try{hy();break}catch(m){r_(i,m)}while(!0);if(bf(),Mt=l,Mu.current=f,fn!==null)throw Error(t(261));return Tn=null,Pn=0,vn}function hy(){for(;fn!==null;)a_(fn)}function py(){for(;fn!==null&&!Rs();)a_(fn)}function a_(i){var r=c_(i.alternate,i,hi);i.memoizedProps=i.pendingProps,r===null?o_(i):fn=r,ld.current=null}function o_(i){var r=i;do{var l=r.alternate;if(i=r.return,(r.flags&32768)===0){if(l=ay(l,r,hi),l!==null){fn=l;return}}else{if(l=oy(l,r),l!==null){l.flags&=32767,fn=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{vn=6,fn=null;return}}if(r=r.sibling,r!==null){fn=r;return}fn=r=i}while(r!==null);vn===0&&(vn=5)}function Bs(i,r,l){var f=Ke,m=Ci.transition;try{Ci.transition=null,Ke=1,my(i,r,l,f)}finally{Ci.transition=m,Ke=f}return null}function my(i,r,l,f){do ba();while(Qr!==null);if((Mt&6)!==0)throw Error(t(327));l=i.finishedWork;var m=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var x=l.lanes|l.childLanes;if(Xe(i,x),i===Tn&&(fn=Tn=null,Pn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||wu||(wu=!0,f_(la,function(){return ba(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=Ci.transition,Ci.transition=null;var A=Ke;Ke=1;var F=Mt;Mt|=4,ld.current=null,uy(i,l),Qg(l,i),US(_f),zl=!!gf,_f=gf=null,i.current=l,cy(l),Kc(),Mt=F,Ke=A,Ci.transition=x}else i.current=l;if(wu&&(wu=!1,Qr=i,Au=m),x=i.pendingLanes,x===0&&(Zr=null),ne(l.stateNode),ei(i,Gt()),r!==null)for(f=i.onRecoverableError,l=0;l<r.length;l++)m=r[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(Tu)throw Tu=!1,i=fd,fd=null,i;return(Au&1)!==0&&i.tag!==0&&ba(),x=i.pendingLanes,(x&1)!==0?i===dd?Yo++:(Yo=0,dd=i):Yo=0,qr(),null}function ba(){if(Qr!==null){var i=Zi(Au),r=Ci.transition,l=Ke;try{if(Ci.transition=null,Ke=16>i?16:i,Qr===null)var f=!1;else{if(i=Qr,Qr=null,Au=0,(Mt&6)!==0)throw Error(t(331));var m=Mt;for(Mt|=4,Ge=i.current;Ge!==null;){var x=Ge,A=x.child;if((Ge.flags&16)!==0){var F=x.deletions;if(F!==null){for(var G=0;G<F.length;G++){var le=F[G];for(Ge=le;Ge!==null;){var xe=Ge;switch(xe.tag){case 0:case 11:case 15:Wo(8,xe,x)}var Ee=xe.child;if(Ee!==null)Ee.return=xe,Ge=Ee;else for(;Ge!==null;){xe=Ge;var ve=xe.sibling,ke=xe.return;if(qg(xe),xe===le){Ge=null;break}if(ve!==null){ve.return=ke,Ge=ve;break}Ge=ke}}}var qe=x.alternate;if(qe!==null){var Ye=qe.child;if(Ye!==null){qe.child=null;do{var on=Ye.sibling;Ye.sibling=null,Ye=on}while(Ye!==null)}}Ge=x}}if((x.subtreeFlags&2064)!==0&&A!==null)A.return=x,Ge=A;else e:for(;Ge!==null;){if(x=Ge,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Wo(9,x,x.return)}var re=x.sibling;if(re!==null){re.return=x.return,Ge=re;break e}Ge=x.return}}var q=i.current;for(Ge=q;Ge!==null;){A=Ge;var ae=A.child;if((A.subtreeFlags&2064)!==0&&ae!==null)ae.return=A,Ge=ae;else e:for(A=q;Ge!==null;){if(F=Ge,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:yu(9,F)}}catch(Ze){tn(F,F.return,Ze)}if(F===A){Ge=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Ge=Ae;break e}Ge=F.return}}if(Mt=m,qr(),se&&typeof se.onPostCommitFiberRoot=="function")try{se.onPostCommitFiberRoot(H,i)}catch{}f=!0}return f}finally{Ke=l,Ci.transition=r}}return!1}function l_(i,r,l){r=Aa(l,r),r=Ag(i,r,1),i=$r(i,r,1),r=qn(),i!==null&&(en(i,1,r),ei(i,r))}function tn(i,r,l){if(i.tag===3)l_(i,i,l);else for(;r!==null;){if(r.tag===3){l_(r,i,l);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Zr===null||!Zr.has(f))){i=Aa(l,i),i=Rg(r,i,1),r=$r(r,i,1),i=qn(),r!==null&&(en(r,1,i),ei(r,i));break}}r=r.return}}function gy(i,r,l){var f=i.pingCache;f!==null&&f.delete(r),r=qn(),i.pingedLanes|=i.suspendedLanes&l,Tn===i&&(Pn&l)===l&&(vn===4||vn===3&&(Pn&130023424)===Pn&&500>Gt()-cd?Os(i,0):ud|=l),ei(i,r)}function u_(i,r){r===0&&((i.mode&1)===0?r=1:(r=Ve,Ve<<=1,(Ve&130023424)===0&&(Ve=4194304)));var l=qn();i=xr(i,r),i!==null&&(en(i,r,l),ei(i,l))}function _y(i){var r=i.memoizedState,l=0;r!==null&&(l=r.retryLane),u_(i,l)}function vy(i,r){var l=0;switch(i.tag){case 13:var f=i.stateNode,m=i.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=i.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),u_(i,l)}var c_;c_=function(i,r,l){if(i!==null)if(i.memoizedProps!==r.pendingProps||Zn.current)Jn=!0;else{if((i.lanes&l)===0&&(r.flags&128)===0)return Jn=!1,sy(i,r,l);Jn=(i.flags&131072)!==0}else Jn=!1,Wt&&(r.flags&1048576)!==0&&Vm(r,ru,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;xu(i,r),i=r.pendingProps;var m=va(r,In.current);Ta(r,l),m=Hf(null,r,f,i,m,l);var x=Gf();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Qn(f)?(x=!0,tu(r)):x=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,If(r),m.updater=_u,r.stateNode=m,m._reactInternals=r,$f(r,f,i,l),r=Jf(null,r,f,!0,x,l)):(r.tag=0,Wt&&x&&Tf(r),Xn(null,r,m,l),r=r.child),r;case 16:f=r.elementType;e:{switch(xu(i,r),i=r.pendingProps,m=f._init,f=m(f._payload),r.type=f,m=r.tag=Sy(f),i=ki(f,i),m){case 0:r=Qf(null,r,f,i,l);break e;case 1:r=Fg(null,r,f,i,l);break e;case 11:r=Lg(null,r,f,i,l);break e;case 14:r=Dg(null,r,f,ki(f.type,i),l);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:ki(f,m),Qf(i,r,f,m,l);case 1:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:ki(f,m),Fg(i,r,f,m,l);case 3:e:{if(Og(r),i===null)throw Error(t(387));f=r.pendingProps,x=r.memoizedState,m=x.element,Jm(i,r),cu(r,f,null,l);var A=r.memoizedState;if(f=A.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){m=Aa(Error(t(423)),r),r=Bg(i,r,f,l,m);break e}else if(f!==m){m=Aa(Error(t(424)),r),r=Bg(i,r,f,l,m);break e}else for(di=Vr(r.stateNode.containerInfo.firstChild),fi=r,Wt=!0,Bi=null,l=Zm(r,null,f,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ya(),f===m){r=yr(i,r,l);break e}Xn(i,r,f,l)}r=r.child}return r;case 5:return tg(r),i===null&&Rf(r),f=r.type,m=r.pendingProps,x=i!==null?i.memoizedProps:null,A=m.children,vf(f,m)?A=null:x!==null&&vf(f,x)&&(r.flags|=32),Ug(i,r),Xn(i,r,A,l),r.child;case 6:return i===null&&Rf(r),null;case 13:return kg(i,r,l);case 4:return Uf(r,r.stateNode.containerInfo),f=r.pendingProps,i===null?r.child=Ma(r,null,f,l):Xn(i,r,f,l),r.child;case 11:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:ki(f,m),Lg(i,r,f,m,l);case 7:return Xn(i,r,r.pendingProps,l),r.child;case 8:return Xn(i,r,r.pendingProps.children,l),r.child;case 12:return Xn(i,r,r.pendingProps.children,l),r.child;case 10:e:{if(f=r.type._context,m=r.pendingProps,x=r.memoizedProps,A=m.value,Bt(ou,f._currentValue),f._currentValue=A,x!==null)if(Oi(x.value,A)){if(x.children===m.children&&!Zn.current){r=yr(i,r,l);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var F=x.dependencies;if(F!==null){A=x.child;for(var G=F.firstContext;G!==null;){if(G.context===f){if(x.tag===1){G=Sr(-1,l&-l),G.tag=2;var le=x.updateQueue;if(le!==null){le=le.shared;var xe=le.pending;xe===null?G.next=G:(G.next=xe.next,xe.next=G),le.pending=G}}x.lanes|=l,G=x.alternate,G!==null&&(G.lanes|=l),Df(x.return,l,r),F.lanes|=l;break}G=G.next}}else if(x.tag===10)A=x.type===r.type?null:x.child;else if(x.tag===18){if(A=x.return,A===null)throw Error(t(341));A.lanes|=l,F=A.alternate,F!==null&&(F.lanes|=l),Df(A,l,r),A=x.sibling}else A=x.child;if(A!==null)A.return=x;else for(A=x;A!==null;){if(A===r){A=null;break}if(x=A.sibling,x!==null){x.return=A.return,A=x;break}A=A.return}x=A}Xn(i,r,m.children,l),r=r.child}return r;case 9:return m=r.type,f=r.pendingProps.children,Ta(r,l),m=Ai(m),f=f(m),r.flags|=1,Xn(i,r,f,l),r.child;case 14:return f=r.type,m=ki(f,r.pendingProps),m=ki(f.type,m),Dg(i,r,f,m,l);case 15:return Ng(i,r,r.type,r.pendingProps,l);case 17:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:ki(f,m),xu(i,r),r.tag=1,Qn(f)?(i=!0,tu(r)):i=!1,Ta(r,l),Tg(r,f,m),$f(r,f,m,l),Jf(null,r,f,!0,i,l);case 19:return Hg(i,r,l);case 22:return Ig(i,r,l)}throw Error(t(156,r.tag))};function f_(i,r){return go(i,r)}function xy(i,r,l,f){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(i,r,l,f){return new xy(i,r,l,f)}function vd(i){return i=i.prototype,!(!i||!i.isReactComponent)}function Sy(i){if(typeof i=="function")return vd(i)?1:0;if(i!=null){if(i=i.$$typeof,i===Q)return 11;if(i===te)return 14}return 2}function es(i,r){var l=i.alternate;return l===null?(l=Pi(i.tag,r,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=r,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,r=i.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function bu(i,r,l,f,m,x){var A=2;if(f=i,typeof i=="function")vd(i)&&(A=1);else if(typeof i=="string")A=5;else e:switch(i){case T:return ks(l.children,m,x,r);case P:A=8,m|=8;break;case B:return i=Pi(12,l,r,m|2),i.elementType=B,i.lanes=x,i;case ee:return i=Pi(13,l,r,m),i.elementType=ee,i.lanes=x,i;case z:return i=Pi(19,l,r,m),i.elementType=z,i.lanes=x,i;case W:return Lu(l,m,x,r);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case O:A=10;break e;case V:A=9;break e;case Q:A=11;break e;case te:A=14;break e;case oe:A=16,f=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return r=Pi(A,l,r,m),r.elementType=i,r.type=f,r.lanes=x,r}function ks(i,r,l,f){return i=Pi(7,i,f,r),i.lanes=l,i}function Lu(i,r,l,f){return i=Pi(22,i,f,r),i.elementType=W,i.lanes=l,i.stateNode={isHidden:!1},i}function xd(i,r,l){return i=Pi(6,i,null,r),i.lanes=l,i}function Sd(i,r,l){return r=Pi(4,i.children!==null?i.children:[],i.key,r),r.lanes=l,r.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},r}function yy(i,r,l,f,m){this.tag=r,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Rt(0),this.expirationTimes=Rt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rt(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function yd(i,r,l,f,m,x,A,F,G){return i=new yy(i,r,l,F,G),r===1?(r=1,x===!0&&(r|=8)):r=0,x=Pi(3,null,null,r),i.current=x,x.stateNode=i,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},If(x),i}function My(i,r,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:f==null?null:""+f,children:i,containerInfo:r,implementation:l}}function d_(i){if(!i)return Xr;i=i._reactInternals;e:{if($i(i)!==i||i.tag!==1)throw Error(t(170));var r=i;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Qn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(i.tag===1){var l=i.type;if(Qn(l))return zm(i,l,r)}return r}function h_(i,r,l,f,m,x,A,F,G){return i=yd(l,f,!0,i,m,x,A,F,G),i.context=d_(null),l=i.current,f=qn(),m=Jr(l),x=Sr(f,m),x.callback=r??null,$r(l,x,m),i.current.lanes=m,en(i,m,f),ei(i,f),i}function Du(i,r,l,f){var m=r.current,x=qn(),A=Jr(m);return l=d_(l),r.context===null?r.context=l:r.pendingContext=l,r=Sr(x,A),r.payload={element:i},f=f===void 0?null:f,f!==null&&(r.callback=f),i=$r(m,r,A),i!==null&&(Gi(i,m,A,x),uu(i,m,A)),A}function Nu(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function p_(i,r){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<r?l:r}}function Md(i,r){p_(i,r),(i=i.alternate)&&p_(i,r)}function Ey(){return null}var m_=typeof reportError=="function"?reportError:function(i){console.error(i)};function Ed(i){this._internalRoot=i}Iu.prototype.render=Ed.prototype.render=function(i){var r=this._internalRoot;if(r===null)throw Error(t(409));Du(i,r,null,null)},Iu.prototype.unmount=Ed.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var r=i.containerInfo;Fs(function(){Du(null,i,null,null)}),r[mr]=null}};function Iu(i){this._internalRoot=i}Iu.prototype.unstable_scheduleHydration=function(i){if(i){var r=Qi();i={blockedOn:null,target:i,priority:r};for(var l=0;l<zr.length&&r!==0&&r<zr[l].priority;l++);zr.splice(l,0,i),l===0&&tm(i)}};function Td(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Uu(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function g_(){}function Ty(i,r,l,f,m){if(m){if(typeof f=="function"){var x=f;f=function(){var le=Nu(A);x.call(le)}}var A=h_(r,f,i,0,null,!1,!1,"",g_);return i._reactRootContainer=A,i[mr]=A.current,Lo(i.nodeType===8?i.parentNode:i),Fs(),A}for(;m=i.lastChild;)i.removeChild(m);if(typeof f=="function"){var F=f;f=function(){var le=Nu(G);F.call(le)}}var G=yd(i,0,!1,null,null,!1,!1,"",g_);return i._reactRootContainer=G,i[mr]=G.current,Lo(i.nodeType===8?i.parentNode:i),Fs(function(){Du(r,G,l,f)}),G}function Fu(i,r,l,f,m){var x=l._reactRootContainer;if(x){var A=x;if(typeof m=="function"){var F=m;m=function(){var G=Nu(A);F.call(G)}}Du(r,A,i,m)}else A=Ty(l,r,i,m,f);return Nu(A)}gn=function(i){switch(i.tag){case 3:var r=i.stateNode;if(r.current.memoizedState.isDehydrated){var l=rt(r.pendingLanes);l!==0&&(mn(r,l|1),ei(r,Gt()),(Mt&6)===0&&(Pa=Gt()+500,qr()))}break;case 13:Fs(function(){var f=xr(i,1);if(f!==null){var m=qn();Gi(f,i,1,m)}}),Md(i,1)}},Br=function(i){if(i.tag===13){var r=xr(i,134217728);if(r!==null){var l=qn();Gi(r,i,134217728,l)}Md(i,134217728)}},Fi=function(i){if(i.tag===13){var r=Jr(i),l=xr(i,r);if(l!==null){var f=qn();Gi(l,i,r,f)}Md(i,r)}},Qi=function(){return Ke},mt=function(i,r){var l=Ke;try{return Ke=i,r()}finally{Ke=l}},de=function(i,r,l){switch(r){case"input":if(yn(i,l),r=l.name,l.type==="radio"&&r!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var f=l[r];if(f!==i&&f.form===i.form){var m=jl(f);if(!m)throw Error(t(90));Et(f),yn(f,m)}}}break;case"textarea":$(i,l);break;case"select":r=l.value,r!=null&&pn(i,!!l.multiple,r,!1)}},Te=md,Ce=Fs;var wy={usingClientEntryPoint:!1,Events:[Io,ga,jl,ce,Pe,md]},$o={findFiberByHostInstance:Cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ay={bundleType:$o.bundleType,version:$o.version,rendererPackageName:$o.rendererPackageName,rendererConfig:$o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=mo(i),i===null?null:i.stateNode},findFiberByHostInstance:$o.findFiberByHostInstance||Ey,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ou=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ou.isDisabled&&Ou.supportsFiber)try{H=Ou.inject(Ay),se=Ou}catch{}}return ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wy,ti.createPortal=function(i,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Td(r))throw Error(t(200));return My(i,r,null,l)},ti.createRoot=function(i,r){if(!Td(i))throw Error(t(299));var l=!1,f="",m=m_;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=yd(i,1,!1,null,null,l,!1,f,m),i[mr]=r.current,Lo(i.nodeType===8?i.parentNode:i),new Ed(r)},ti.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var r=i._reactInternals;if(r===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=mo(r),i=i===null?null:i.stateNode,i},ti.flushSync=function(i){return Fs(i)},ti.hydrate=function(i,r,l){if(!Uu(r))throw Error(t(200));return Fu(null,i,r,!0,l)},ti.hydrateRoot=function(i,r,l){if(!Td(i))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,x="",A=m_;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(A=l.onRecoverableError)),r=h_(r,null,i,1,l??null,m,!1,x,A),i[mr]=r.current,Lo(i),f)for(i=0;i<f.length;i++)l=f[i],m=l._getVersion,m=m(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,m]:r.mutableSourceEagerHydrationData.push(l,m);return new Iu(r)},ti.render=function(i,r,l){if(!Uu(r))throw Error(t(200));return Fu(null,i,r,!1,l)},ti.unmountComponentAtNode=function(i){if(!Uu(i))throw Error(t(40));return i._reactRootContainer?(Fs(function(){Fu(null,null,i,!1,function(){i._reactRootContainer=null,i[mr]=null})}),!0):!1},ti.unstable_batchedUpdates=md,ti.unstable_renderSubtreeIntoContainer=function(i,r,l,f){if(!Uu(l))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Fu(i,r,l,!1,f)},ti.version="18.3.1-next-f1338f8080-20240426",ti}var T_;function K0(){if(T_)return Rd.exports;T_=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Rd.exports=Uy(),Rd.exports}var w_;function Fy(){if(w_)return Bu;w_=1;var a=K0();return Bu.createRoot=a.createRoot,Bu.hydrateRoot=a.hydrateRoot,Bu}var Oy=Fy();const By=$0(Oy);K0();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function fl(){return fl=Object.assign?Object.assign.bind():function(a){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(a[n]=t[n])}return a},fl.apply(null,arguments)}var us;(function(a){a.Pop="POP",a.Push="PUSH",a.Replace="REPLACE"})(us||(us={}));const A_="popstate";function ky(a){a===void 0&&(a={});function e(n,s){let{pathname:o,search:u,hash:c}=n.location;return ph("",{pathname:o,search:u,hash:c},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function t(n,s){return typeof s=="string"?s:Sc(s)}return Hy(e,t,null,a)}function sn(a,e){if(a===!1||a===null||typeof a>"u")throw new Error(e)}function Z0(a,e){if(!a){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function zy(){return Math.random().toString(36).substr(2,8)}function R_(a,e){return{usr:a.state,key:a.key,idx:e}}function ph(a,e,t,n){return t===void 0&&(t=null),fl({pathname:typeof a=="string"?a:a.pathname,search:"",hash:""},typeof e=="string"?co(e):e,{state:t,key:e&&e.key||n||zy()})}function Sc(a){let{pathname:e="/",search:t="",hash:n=""}=a;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function co(a){let e={};if(a){let t=a.indexOf("#");t>=0&&(e.hash=a.substr(t),a=a.substr(0,t));let n=a.indexOf("?");n>=0&&(e.search=a.substr(n),a=a.substr(0,n)),a&&(e.pathname=a)}return e}function Hy(a,e,t,n){n===void 0&&(n={});let{window:s=document.defaultView,v5Compat:o=!1}=n,u=s.history,c=us.Pop,d=null,h=p();h==null&&(h=0,u.replaceState(fl({},u.state,{idx:h}),""));function p(){return(u.state||{idx:null}).idx}function g(){c=us.Pop;let v=p(),y=v==null?null:v-h;h=v,d&&d({action:c,location:M.location,delta:y})}function _(v,y){c=us.Push;let w=ph(M.location,v,y);h=p()+1;let L=R_(w,h),R=M.createHref(w);try{u.pushState(L,"",R)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;s.location.assign(R)}o&&d&&d({action:c,location:M.location,delta:1})}function S(v,y){c=us.Replace;let w=ph(M.location,v,y);h=p();let L=R_(w,h),R=M.createHref(w);u.replaceState(L,"",R),o&&d&&d({action:c,location:M.location,delta:0})}function E(v){let y=s.location.origin!=="null"?s.location.origin:s.location.href,w=typeof v=="string"?v:Sc(v);return w=w.replace(/ $/,"%20"),sn(y,"No window.location.(origin|href) available to create URL for href: "+w),new URL(w,y)}let M={get action(){return c},get location(){return a(s,u)},listen(v){if(d)throw new Error("A history only accepts one active listener");return s.addEventListener(A_,g),d=v,()=>{s.removeEventListener(A_,g),d=null}},createHref(v){return e(s,v)},createURL:E,encodeLocation(v){let y=E(v);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:_,replace:S,go(v){return u.go(v)}};return M}var C_;(function(a){a.data="data",a.deferred="deferred",a.redirect="redirect",a.error="error"})(C_||(C_={}));function Gy(a,e,t){return t===void 0&&(t="/"),Vy(a,e,t)}function Vy(a,e,t,n){let s=typeof e=="string"?co(e):e,o=ja(s.pathname||"/",t);if(o==null)return null;let u=Q0(a);Wy(u);let c=null,d=tM(o);for(let h=0;c==null&&h<u.length;++h)c=jy(u[h],d);return c}function Q0(a,e,t,n){e===void 0&&(e=[]),t===void 0&&(t=[]),n===void 0&&(n="");let s=(o,u,c)=>{let d={relativePath:c===void 0?o.path||"":c,caseSensitive:o.caseSensitive===!0,childrenIndex:u,route:o};d.relativePath.startsWith("/")&&(sn(d.relativePath.startsWith(n),'Absolute route path "'+d.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),d.relativePath=d.relativePath.slice(n.length));let h=ms([n,d.relativePath]),p=t.concat(d);o.children&&o.children.length>0&&(sn(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+h+'".')),Q0(o.children,e,p,h)),!(o.path==null&&!o.index)&&e.push({path:h,score:Qy(h,o.index),routesMeta:p})};return a.forEach((o,u)=>{var c;if(o.path===""||!((c=o.path)!=null&&c.includes("?")))s(o,u);else for(let d of J0(o.path))s(o,u,d)}),e}function J0(a){let e=a.split("/");if(e.length===0)return[];let[t,...n]=e,s=t.endsWith("?"),o=t.replace(/\?$/,"");if(n.length===0)return s?[o,""]:[o];let u=J0(n.join("/")),c=[];return c.push(...u.map(d=>d===""?o:[o,d].join("/"))),s&&c.push(...u),c.map(d=>a.startsWith("/")&&d===""?"/":d)}function Wy(a){a.sort((e,t)=>e.score!==t.score?t.score-e.score:Jy(e.routesMeta.map(n=>n.childrenIndex),t.routesMeta.map(n=>n.childrenIndex)))}const Xy=/^:[\w-]+$/,qy=3,Yy=2,$y=1,Ky=10,Zy=-2,P_=a=>a==="*";function Qy(a,e){let t=a.split("/"),n=t.length;return t.some(P_)&&(n+=Zy),e&&(n+=Yy),t.filter(s=>!P_(s)).reduce((s,o)=>s+(Xy.test(o)?qy:o===""?$y:Ky),n)}function Jy(a,e){return a.length===e.length&&a.slice(0,-1).every((n,s)=>n===e[s])?a[a.length-1]-e[e.length-1]:0}function jy(a,e,t){let{routesMeta:n}=a,s={},o="/",u=[];for(let c=0;c<n.length;++c){let d=n[c],h=c===n.length-1,p=o==="/"?e:e.slice(o.length)||"/",g=mh({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),_=d.route;if(!g)return null;Object.assign(s,g.params),u.push({params:s,pathname:ms([o,g.pathname]),pathnameBase:rM(ms([o,g.pathnameBase])),route:_}),g.pathnameBase!=="/"&&(o=ms([o,g.pathnameBase]))}return u}function mh(a,e){typeof a=="string"&&(a={path:a,caseSensitive:!1,end:!0});let[t,n]=eM(a.path,a.caseSensitive,a.end),s=e.match(t);if(!s)return null;let o=s[0],u=o.replace(/(.)\/+$/,"$1"),c=s.slice(1);return{params:n.reduce((h,p,g)=>{let{paramName:_,isOptional:S}=p;if(_==="*"){let M=c[g]||"";u=o.slice(0,o.length-M.length).replace(/(.)\/+$/,"$1")}const E=c[g];return S&&!E?h[_]=void 0:h[_]=(E||"").replace(/%2F/g,"/"),h},{}),pathname:o,pathnameBase:u,pattern:a}}function eM(a,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),Z0(a==="*"||!a.endsWith("*")||a.endsWith("/*"),'Route path "'+a+'" will be treated as if it were '+('"'+a.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+a.replace(/\*$/,"/*")+'".'));let n=[],s="^"+a.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,c,d)=>(n.push({paramName:c,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)"));return a.endsWith("*")?(n.push({paramName:"*"}),s+=a==="*"||a==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?s+="\\/*$":a!==""&&a!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),n]}function tM(a){try{return a.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Z0(!1,'The URL path "'+a+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),a}}function ja(a,e){if(e==="/")return a;if(!a.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,n=a.charAt(t);return n&&n!=="/"?null:a.slice(t)||"/"}function nM(a,e){e===void 0&&(e="/");let{pathname:t,search:n="",hash:s=""}=typeof a=="string"?co(a):a,o;return t?(t=tv(t),t.startsWith("/")?o=b_(t.substring(1),"/"):o=b_(t,e)):o=e,{pathname:o,search:sM(n),hash:aM(s)}}function b_(a,e){let t=e.replace(/\/+$/,"").split("/");return a.split("/").forEach(s=>{s===".."?t.length>1&&t.pop():s!=="."&&t.push(s)}),t.length>1?t.join("/"):"/"}function bd(a,e,t,n){return"Cannot include a '"+a+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function iM(a){return a.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function j0(a,e){let t=iM(a);return e?t.map((n,s)=>s===t.length-1?n.pathname:n.pathnameBase):t.map(n=>n.pathnameBase)}function ev(a,e,t,n){n===void 0&&(n=!1);let s;typeof a=="string"?s=co(a):(s=fl({},a),sn(!s.pathname||!s.pathname.includes("?"),bd("?","pathname","search",s)),sn(!s.pathname||!s.pathname.includes("#"),bd("#","pathname","hash",s)),sn(!s.search||!s.search.includes("#"),bd("#","search","hash",s)));let o=a===""||s.pathname==="",u=o?"/":s.pathname,c;if(u==null)c=t;else{let g=e.length-1;if(!n&&u.startsWith("..")){let _=u.split("/");for(;_[0]==="..";)_.shift(),g-=1;s.pathname=_.join("/")}c=g>=0?e[g]:"/"}let d=nM(s,c),h=u&&u!=="/"&&u.endsWith("/"),p=(o||u===".")&&t.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}const tv=a=>a.replace(/\/\/+/g,"/"),ms=a=>tv(a.join("/")),rM=a=>a.replace(/\/+$/,"").replace(/^\/*/,"/"),sM=a=>!a||a==="?"?"":a.startsWith("?")?a:"?"+a,aM=a=>!a||a==="#"?"":a.startsWith("#")?a:"#"+a;function oM(a){return a!=null&&typeof a.status=="number"&&typeof a.statusText=="string"&&typeof a.internal=="boolean"&&"data"in a}const nv=["post","put","patch","delete"];new Set(nv);const lM=["get",...nv];new Set(lM);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function dl(){return dl=Object.assign?Object.assign.bind():function(a){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(a[n]=t[n])}return a},dl.apply(null,arguments)}const kc=Be.createContext(null),iv=Be.createContext(null),Ts=Be.createContext(null),zc=Be.createContext(null),na=Be.createContext({outlet:null,matches:[],isDataRoute:!1}),rv=Be.createContext(null);function uM(a,e){let{relative:t}=e===void 0?{}:e;Al()||sn(!1);let{basename:n,navigator:s}=Be.useContext(Ts),{hash:o,pathname:u,search:c}=Hc(a,{relative:t}),d=u;return n!=="/"&&(d=u==="/"?n:ms([n,u])),s.createHref({pathname:d,search:c,hash:o})}function Al(){return Be.useContext(zc)!=null}function Rl(){return Al()||sn(!1),Be.useContext(zc).location}function sv(a){Be.useContext(Ts).static||Be.useLayoutEffect(a)}function cM(){let{isDataRoute:a}=Be.useContext(na);return a?EM():fM()}function fM(){Al()||sn(!1);let a=Be.useContext(kc),{basename:e,future:t,navigator:n}=Be.useContext(Ts),{matches:s}=Be.useContext(na),{pathname:o}=Rl(),u=JSON.stringify(j0(s,t.v7_relativeSplatPath)),c=Be.useRef(!1);return sv(()=>{c.current=!0}),Be.useCallback(function(h,p){if(p===void 0&&(p={}),!c.current)return;if(typeof h=="number"){n.go(h);return}let g=ev(h,JSON.parse(u),o,p.relative==="path");a==null&&e!=="/"&&(g.pathname=g.pathname==="/"?e:ms([e,g.pathname])),(p.replace?n.replace:n.push)(g,p.state,p)},[e,n,u,o,a])}function Hc(a,e){let{relative:t}=e===void 0?{}:e,{future:n}=Be.useContext(Ts),{matches:s}=Be.useContext(na),{pathname:o}=Rl(),u=JSON.stringify(j0(s,n.v7_relativeSplatPath));return Be.useMemo(()=>ev(a,JSON.parse(u),o,t==="path"),[a,u,o,t])}function dM(a,e){return hM(a,e)}function hM(a,e,t,n){Al()||sn(!1);let{navigator:s}=Be.useContext(Ts),{matches:o}=Be.useContext(na),u=o[o.length-1],c=u?u.params:{};u&&u.pathname;let d=u?u.pathnameBase:"/";u&&u.route;let h=Rl(),p;if(e){var g;let v=typeof e=="string"?co(e):e;d==="/"||(g=v.pathname)!=null&&g.startsWith(d)||sn(!1),p=v}else p=h;let _=p.pathname||"/",S=_;if(d!=="/"){let v=d.replace(/^\//,"").split("/");S="/"+_.replace(/^\//,"").split("/").slice(v.length).join("/")}let E=Gy(a,{pathname:S}),M=vM(E&&E.map(v=>Object.assign({},v,{params:Object.assign({},c,v.params),pathname:ms([d,s.encodeLocation?s.encodeLocation(v.pathname).pathname:v.pathname]),pathnameBase:v.pathnameBase==="/"?d:ms([d,s.encodeLocation?s.encodeLocation(v.pathnameBase).pathname:v.pathnameBase])})),o,t,n);return e&&M?Be.createElement(zc.Provider,{value:{location:dl({pathname:"/",search:"",hash:"",state:null,key:"default"},p),navigationType:us.Pop}},M):M}function pM(){let a=MM(),e=oM(a)?a.status+" "+a.statusText:a instanceof Error?a.message:JSON.stringify(a),t=a instanceof Error?a.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return Be.createElement(Be.Fragment,null,Be.createElement("h2",null,"Unexpected Application Error!"),Be.createElement("h3",{style:{fontStyle:"italic"}},e),t?Be.createElement("pre",{style:s},t):null,null)}const mM=Be.createElement(pM,null);class gM extends Be.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?Be.createElement(na.Provider,{value:this.props.routeContext},Be.createElement(rv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function _M(a){let{routeContext:e,match:t,children:n}=a,s=Be.useContext(kc);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),Be.createElement(na.Provider,{value:e},n)}function vM(a,e,t,n){var s;if(e===void 0&&(e=[]),t===void 0&&(t=null),n===void 0&&(n=null),a==null){var o;if(!t)return null;if(t.errors)a=t.matches;else if((o=n)!=null&&o.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)a=t.matches;else return null}let u=a,c=(s=t)==null?void 0:s.errors;if(c!=null){let p=u.findIndex(g=>g.route.id&&(c==null?void 0:c[g.route.id])!==void 0);p>=0||sn(!1),u=u.slice(0,Math.min(u.length,p+1))}let d=!1,h=-1;if(t&&n&&n.v7_partialHydration)for(let p=0;p<u.length;p++){let g=u[p];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(h=p),g.route.id){let{loaderData:_,errors:S}=t,E=g.route.loader&&_[g.route.id]===void 0&&(!S||S[g.route.id]===void 0);if(g.route.lazy||E){d=!0,h>=0?u=u.slice(0,h+1):u=[u[0]];break}}}return u.reduceRight((p,g,_)=>{let S,E=!1,M=null,v=null;t&&(S=c&&g.route.id?c[g.route.id]:void 0,M=g.route.errorElement||mM,d&&(h<0&&_===0?(TM("route-fallback"),E=!0,v=null):h===_&&(E=!0,v=g.route.hydrateFallbackElement||null)));let y=e.concat(u.slice(0,_+1)),w=()=>{let L;return S?L=M:E?L=v:g.route.Component?L=Be.createElement(g.route.Component,null):g.route.element?L=g.route.element:L=p,Be.createElement(_M,{match:g,routeContext:{outlet:p,matches:y,isDataRoute:t!=null},children:L})};return t&&(g.route.ErrorBoundary||g.route.errorElement||_===0)?Be.createElement(gM,{location:t.location,revalidation:t.revalidation,component:M,error:S,children:w(),routeContext:{outlet:null,matches:y,isDataRoute:!0}}):w()},null)}var av=(function(a){return a.UseBlocker="useBlocker",a.UseRevalidator="useRevalidator",a.UseNavigateStable="useNavigate",a})(av||{}),ov=(function(a){return a.UseBlocker="useBlocker",a.UseLoaderData="useLoaderData",a.UseActionData="useActionData",a.UseRouteError="useRouteError",a.UseNavigation="useNavigation",a.UseRouteLoaderData="useRouteLoaderData",a.UseMatches="useMatches",a.UseRevalidator="useRevalidator",a.UseNavigateStable="useNavigate",a.UseRouteId="useRouteId",a})(ov||{});function xM(a){let e=Be.useContext(kc);return e||sn(!1),e}function SM(a){let e=Be.useContext(iv);return e||sn(!1),e}function yM(a){let e=Be.useContext(na);return e||sn(!1),e}function lv(a){let e=yM(),t=e.matches[e.matches.length-1];return t.route.id||sn(!1),t.route.id}function MM(){var a;let e=Be.useContext(rv),t=SM(),n=lv();return e!==void 0?e:(a=t.errors)==null?void 0:a[n]}function EM(){let{router:a}=xM(av.UseNavigateStable),e=lv(ov.UseNavigateStable),t=Be.useRef(!1);return sv(()=>{t.current=!0}),Be.useCallback(function(s,o){o===void 0&&(o={}),t.current&&(typeof s=="number"?a.navigate(s):a.navigate(s,dl({fromRouteId:e},o)))},[a,e])}const L_={};function TM(a,e,t){L_[a]||(L_[a]=!0)}function wM(a,e){a==null||a.v7_startTransition,a==null||a.v7_relativeSplatPath}function nl(a){sn(!1)}function AM(a){let{basename:e="/",children:t=null,location:n,navigationType:s=us.Pop,navigator:o,static:u=!1,future:c}=a;Al()&&sn(!1);let d=e.replace(/^\/*/,"/"),h=Be.useMemo(()=>({basename:d,navigator:o,static:u,future:dl({v7_relativeSplatPath:!1},c)}),[d,c,o,u]);typeof n=="string"&&(n=co(n));let{pathname:p="/",search:g="",hash:_="",state:S=null,key:E="default"}=n,M=Be.useMemo(()=>{let v=ja(p,d);return v==null?null:{location:{pathname:v,search:g,hash:_,state:S,key:E},navigationType:s}},[d,p,g,_,S,E,s]);return M==null?null:Be.createElement(Ts.Provider,{value:h},Be.createElement(zc.Provider,{children:t,value:M}))}function RM(a){let{children:e,location:t}=a;return dM(gh(e),t)}new Promise(()=>{});function gh(a,e){e===void 0&&(e=[]);let t=[];return Be.Children.forEach(a,(n,s)=>{if(!Be.isValidElement(n))return;let o=[...e,s];if(n.type===Be.Fragment){t.push.apply(t,gh(n.props.children,o));return}n.type!==nl&&sn(!1),!n.props.index||!n.props.children||sn(!1);let u={id:n.props.id||o.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(u.children=gh(n.props.children,o)),t.push(u)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function yc(){return yc=Object.assign?Object.assign.bind():function(a){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var n in t)({}).hasOwnProperty.call(t,n)&&(a[n]=t[n])}return a},yc.apply(null,arguments)}function uv(a,e){if(a==null)return{};var t={};for(var n in a)if({}.hasOwnProperty.call(a,n)){if(e.indexOf(n)!==-1)continue;t[n]=a[n]}return t}function CM(a){return!!(a.metaKey||a.altKey||a.ctrlKey||a.shiftKey)}function PM(a,e){return a.button===0&&(!e||e==="_self")&&!CM(a)}const bM=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],LM=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],DM="6";try{window.__reactRouterVersion=DM}catch{}const NM=Be.createContext({isTransitioning:!1}),IM="startTransition",D_=Dy[IM];function UM(a){let{basename:e,children:t,future:n,window:s}=a,o=Be.useRef();o.current==null&&(o.current=ky({window:s,v5Compat:!0}));let u=o.current,[c,d]=Be.useState({action:u.action,location:u.location}),{v7_startTransition:h}=n||{},p=Be.useCallback(g=>{h&&D_?D_(()=>d(g)):d(g)},[d,h]);return Be.useLayoutEffect(()=>u.listen(p),[u,p]),Be.useEffect(()=>wM(n),[n]),Be.createElement(AM,{basename:e,children:t,location:c.location,navigationType:c.action,navigator:u,future:n})}const FM=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",OM=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,BM=Be.forwardRef(function(e,t){let{onClick:n,relative:s,reloadDocument:o,replace:u,state:c,target:d,to:h,preventScrollReset:p,viewTransition:g}=e,_=uv(e,bM),{basename:S}=Be.useContext(Ts),E,M=!1;if(typeof h=="string"&&OM.test(h)&&(E=h,FM))try{let L=new URL(window.location.href),R=h.startsWith("//")?new URL(L.protocol+h):new URL(h),D=ja(R.pathname,S);R.origin===L.origin&&D!=null?h=D+R.search+R.hash:M=!0}catch{}let v=uM(h,{relative:s}),y=zM(h,{replace:u,state:c,target:d,preventScrollReset:p,relative:s,viewTransition:g});function w(L){n&&n(L),L.defaultPrevented||y(L)}return Be.createElement("a",yc({},_,{href:E||v,onClick:M||o?n:w,ref:t,target:d}))}),ku=Be.forwardRef(function(e,t){let{"aria-current":n="page",caseSensitive:s=!1,className:o="",end:u=!1,style:c,to:d,viewTransition:h,children:p}=e,g=uv(e,LM),_=Hc(d,{relative:g.relative}),S=Rl(),E=Be.useContext(iv),{navigator:M,basename:v}=Be.useContext(Ts),y=E!=null&&HM(_)&&h===!0,w=M.encodeLocation?M.encodeLocation(_).pathname:_.pathname,L=S.pathname,R=E&&E.navigation&&E.navigation.location?E.navigation.location.pathname:null;s||(L=L.toLowerCase(),R=R?R.toLowerCase():null,w=w.toLowerCase()),R&&v&&(R=ja(R,v)||R);const D=w!=="/"&&w.endsWith("/")?w.length-1:w.length;let N=L===w||!u&&L.startsWith(w)&&L.charAt(D)==="/",T=R!=null&&(R===w||!u&&R.startsWith(w)&&R.charAt(w.length)==="/"),P={isActive:N,isPending:T,isTransitioning:y},B=N?n:void 0,O;typeof o=="function"?O=o(P):O=[o,N?"active":null,T?"pending":null,y?"transitioning":null].filter(Boolean).join(" ");let V=typeof c=="function"?c(P):c;return Be.createElement(BM,yc({},g,{"aria-current":B,className:O,ref:t,style:V,to:d,viewTransition:h}),typeof p=="function"?p(P):p)});var _h;(function(a){a.UseScrollRestoration="useScrollRestoration",a.UseSubmit="useSubmit",a.UseSubmitFetcher="useSubmitFetcher",a.UseFetcher="useFetcher",a.useViewTransitionState="useViewTransitionState"})(_h||(_h={}));var N_;(function(a){a.UseFetcher="useFetcher",a.UseFetchers="useFetchers",a.UseScrollRestoration="useScrollRestoration"})(N_||(N_={}));function kM(a){let e=Be.useContext(kc);return e||sn(!1),e}function zM(a,e){let{target:t,replace:n,state:s,preventScrollReset:o,relative:u,viewTransition:c}=e===void 0?{}:e,d=cM(),h=Rl(),p=Hc(a,{relative:u});return Be.useCallback(g=>{if(PM(g,t)){g.preventDefault();let _=n!==void 0?n:Sc(h)===Sc(p);d(a,{replace:_,state:s,preventScrollReset:o,relative:u,viewTransition:c})}},[h,d,p,n,s,t,a,o,u,c])}function HM(a,e){e===void 0&&(e={});let t=Be.useContext(NM);t==null&&sn(!1);let{basename:n}=kM(_h.useViewTransitionState),s=Hc(a,{relative:e.relative});if(!t.isTransitioning)return!1;let o=ja(t.currentLocation.pathname,n)||t.currentLocation.pathname,u=ja(t.nextLocation.pathname,n)||t.nextLocation.pathname;return mh(s.pathname,u)!=null||mh(s.pathname,o)!=null}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="187",GM=0,I_=1,VM=2,cc=1,WM=2,il=3,js=0,ii=1,Lr=2,$a=0,ol=1,U_=2,F_=3,O_=4,XM=5,Xa=100,qM=101,YM=102,$M=103,KM=104,ZM=200,QM=201,JM=202,jM=203,cv=204,fv=205,eE=206,tE=207,nE=208,iE=209,rE=210,sE=211,aE=212,oE=213,lE=214,vh=0,xh=1,Sh=2,hl=3,yh=4,Mh=5,Eh=6,Th=7,dv=0,uE=1,cE=2,Nr=0,hv=1,pv=2,mv=3,gv=4,_v=5,vv=6,xv=7,Sv=300,eo=301,pl=302,Ld=303,Dd=304,wh=1e3,Dr=1001,Ah=1002,bn=1003,fE=1004,zu=1005,$n=1006,Nd=1007,cs=1008,Ni=1009,yv=1010,Mv=1011,ml=1012,Sp=1013,dr=1014,lr=1015,hr=1016,yp=1017,Mp=1018,to=1020,Ev=35902,Tv=35899,wv=1021,Av=1022,ur=1023,vs=1026,fs=1027,Rv=1028,Ep=1029,ea=1030,Tp=1031,wp=1033,fc=33776,dc=33777,hc=33778,pc=33779,Rh=35840,Ch=35841,Ph=35842,bh=35843,Lh=36196,Dh=37492,Nh=37496,Ih=37488,Uh=37489,Mc=37490,Fh=37491,Oh=37808,Bh=37809,kh=37810,zh=37811,Hh=37812,Gh=37813,Vh=37814,Wh=37815,Xh=37816,qh=37817,Yh=37818,$h=37819,Kh=37820,Zh=37821,Qh=36492,Jh=36494,jh=36495,ep=36283,tp=36284,Ec=36285,np=36286,dE=3200,B_=0,hE=1,ls="",Di="srgb",Tc="srgb-linear",wc="linear",Lt="srgb",Id=7680,pE=519,mE=512,gE=513,_E=514,Cv=515,vE=516,xE=517,Pv=518,bv=519,SE=35044,k_="300 es",Yi=2e3,Ac=2001;function yE(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function gl(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ME(){const a=gl("canvas");return a.style.display="block",a}const z_={};function H_(...a){const e="THREE."+a.shift();console.log(e,...a)}function Lv(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ot(...a){a=Lv(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Ct(...a){a=Lv(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function mc(...a){const e=a.join(" ");e in z_||(z_[e]=!0,ot(...a))}function EE(a,e,t){return new Promise(function(n,s){function o(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const TE={[vh]:vh,[Sh]:Eh,[yh]:yh,[hl]:Mh,[xh]:xh,[Eh]:Sh,[Th]:Th,[Mh]:hl};class ia{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,u=s.length;o<u;o++)s[o].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=Math.PI/180,ip=180/Math.PI;function Cl(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[a&255]+Bn[a>>8&255]+Bn[a>>16&255]+Bn[a>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function vt(a,e,t){return Math.max(e,Math.min(t,a))}function wE(a,e){return(a%e+e)%e}function Fd(a,e,t){return(1-t)*a+t*e}function AE(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Ap(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function RE(a,e){if(e.constructor===Float32Array)return a;const t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function CE(a,e){if(e.constructor===Float32Array)return a;const t=Ap(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}const Zp=class Zp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,u=this.y-e.y;return this.x=o*n-u*s+e.x,this.y=o*s+u*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zp.prototype.isVector2=!0;let xt=Zp;class fo{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,u,c){let d=n[s+0],h=n[s+1],p=n[s+2],g=n[s+3],_=o[u+0],S=o[u+1],E=o[u+2],M=o[u+3];if(g!==M||d!==_||h!==S||p!==E){let v=d*_+h*S+p*E+g*M;v<0&&(_=-_,S=-S,E=-E,M=-M,v=-v);let y=1-c;if(v<.9995){const w=Math.acos(v),L=Math.sin(w);y=Math.sin(y*w)/L,c=Math.sin(c*w)/L,d=d*y+_*c,h=h*y+S*c,p=p*y+E*c,g=g*y+M*c}else{d=d*y+_*c,h=h*y+S*c,p=p*y+E*c,g=g*y+M*c;const w=1/Math.sqrt(d*d+h*h+p*p+g*g);d*=w,h*=w,p*=w,g*=w}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,o,u){const c=n[s],d=n[s+1],h=n[s+2],p=n[s+3],g=o[u],_=o[u+1],S=o[u+2],E=o[u+3];return e[t]=c*E+p*g+d*S-h*_,e[t+1]=d*E+p*_+h*g-c*S,e[t+2]=h*E+p*S+c*_-d*g,e[t+3]=p*E-c*g-d*_-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(n/2),p=c(s/2),g=c(o/2),_=d(n/2),S=d(s/2),E=d(o/2);switch(u){case"XYZ":this._x=_*p*g+h*S*E,this._y=h*S*g-_*p*E,this._z=h*p*E+_*S*g,this._w=h*p*g-_*S*E;break;case"YXZ":this._x=_*p*g+h*S*E,this._y=h*S*g-_*p*E,this._z=h*p*E-_*S*g,this._w=h*p*g+_*S*E;break;case"ZXY":this._x=_*p*g-h*S*E,this._y=h*S*g+_*p*E,this._z=h*p*E+_*S*g,this._w=h*p*g-_*S*E;break;case"ZYX":this._x=_*p*g-h*S*E,this._y=h*S*g+_*p*E,this._z=h*p*E-_*S*g,this._w=h*p*g+_*S*E;break;case"YZX":this._x=_*p*g+h*S*E,this._y=h*S*g+_*p*E,this._z=h*p*E-_*S*g,this._w=h*p*g-_*S*E;break;case"XZY":this._x=_*p*g-h*S*E,this._y=h*S*g-_*p*E,this._z=h*p*E+_*S*g,this._w=h*p*g+_*S*E;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],u=t[1],c=t[5],d=t[9],h=t[2],p=t[6],g=t[10],_=n+c+g;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(p-d)*S,this._y=(o-h)*S,this._z=(u-s)*S}else if(n>c&&n>g){const S=2*Math.sqrt(1+n-c-g);this._w=(p-d)/S,this._x=.25*S,this._y=(s+u)/S,this._z=(o+h)/S}else if(c>g){const S=2*Math.sqrt(1+c-n-g);this._w=(o-h)/S,this._x=(s+u)/S,this._y=.25*S,this._z=(d+p)/S}else{const S=2*Math.sqrt(1+g-n-c);this._w=(u-s)/S,this._x=(o+h)/S,this._y=(d+p)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,u=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=n*p+u*c+s*h-o*d,this._y=s*p+u*d+o*c-n*h,this._z=o*p+u*h+n*d-s*c,this._w=u*p-n*c-s*d-o*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,u=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,o=-o,u=-u,c=-c);let d=1-t;if(c<.9995){const h=Math.acos(c),p=Math.sin(h);d=Math.sin(d*h)/p,t=Math.sin(t*h)/p,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+u*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+u*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qp=class Qp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(G_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(G_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,u=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*u,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*u,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*u,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*s-c*n),p=2*(c*t-o*s),g=2*(o*n-u*t);return this.x=t+d*h+u*g-c*p,this.y=n+d*p+c*h-o*g,this.z=s+d*g+o*p-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,u=t.x,c=t.y,d=t.z;return this.x=s*d-o*c,this.y=o*u-n*d,this.z=n*c-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Od.copy(this).projectOnVector(e),this.sub(Od)}reflect(e){return this.sub(Od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qp.prototype.isVector3=!0;let ue=Qp;const Od=new ue,G_=new fo,Jp=class Jp{constructor(e,t,n,s,o,u,c,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,u,c,d,h)}set(e,t,n,s,o,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=s,p[2]=c,p[3]=t,p[4]=o,p[5]=d,p[6]=n,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,u=n[0],c=n[3],d=n[6],h=n[1],p=n[4],g=n[7],_=n[2],S=n[5],E=n[8],M=s[0],v=s[3],y=s[6],w=s[1],L=s[4],R=s[7],D=s[2],N=s[5],T=s[8];return o[0]=u*M+c*w+d*D,o[3]=u*v+c*L+d*N,o[6]=u*y+c*R+d*T,o[1]=h*M+p*w+g*D,o[4]=h*v+p*L+g*N,o[7]=h*y+p*R+g*T,o[2]=_*M+S*w+E*D,o[5]=_*v+S*L+E*N,o[8]=_*y+S*R+E*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*u*p-t*c*h-n*o*p+n*c*d+s*o*h-s*u*d}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=p*u-c*h,_=c*d-p*o,S=h*o-u*d,E=t*g+n*_+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=g*M,e[1]=(s*h-p*n)*M,e[2]=(c*n-s*u)*M,e[3]=_*M,e[4]=(p*t-s*d)*M,e[5]=(s*o-c*t)*M,e[6]=S*M,e[7]=(n*d-h*t)*M,e[8]=(u*t-n*o)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,u,c){const d=Math.cos(o),h=Math.sin(o);return this.set(n*d,n*h,-n*(d*u+h*c)+u+e,-s*h,s*d,-s*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bd.makeScale(e,t)),this}rotate(e){return mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bd.makeRotation(-e)),this}translate(e,t){return mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jp.prototype.isMatrix3=!0;let lt=Jp;const Bd=new lt,V_=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W_=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PE(){const a={enabled:!0,workingColorSpace:Tc,spaces:{},convert:function(s,o,u){return this.enabled===!1||o===u||!o||!u||(this.spaces[o].transfer===Lt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b)),this.spaces[o].primaries!==this.spaces[u].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Lt&&(s.r=Ka(s.r),s.g=Ka(s.g),s.b=Ka(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?wc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,u){return s.copy(this.spaces[u].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Tc]:{primaries:e,whitePoint:n,transfer:wc,toXYZ:V_,fromXYZ:W_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:V_,fromXYZ:W_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),a}const _t=PE();function Ir(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ka(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let La;class bE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{La===void 0&&(La=gl("canvas")),La.width=e.width,La.height=e.height;const s=La.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=La}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let u=0;u<o.length;u++)o[u]=Ir(o[u]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ir(t[n]/255)*255):t[n]=Ir(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let LE=0;class Rp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let u=0,c=s.length;u<c;u++)s[u].isDataTexture?o.push(kd(s[u].image)):o.push(kd(s[u]))}else o=kd(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function kd(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?bE.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let DE=0;const zd=new ue;class Hn extends ia{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,n=Dr,s=Dr,o=$n,u=cs,c=ur,d=Ni,h=Hn.DEFAULT_ANISOTROPY,p=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DE++}),this.uuid=Cl(),this.name="",this.source=new Rp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zd).x}get height(){return this.source.getSize(zd).y}get depth(){return this.source.getSize(zd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wh:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case Ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wh:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case Ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Sv;Hn.DEFAULT_ANISOTROPY=1;const jp=class jp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,u=e.elements;return this.x=u[0]*t+u[4]*n+u[8]*s+u[12]*o,this.y=u[1]*t+u[5]*n+u[9]*s+u[13]*o,this.z=u[2]*t+u[6]*n+u[10]*s+u[14]*o,this.w=u[3]*t+u[7]*n+u[11]*s+u[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const d=e.elements,h=d[0],p=d[4],g=d[8],_=d[1],S=d[5],E=d[9],M=d[2],v=d[6],y=d[10];if(Math.abs(p-_)<.01&&Math.abs(g-M)<.01&&Math.abs(E-v)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+M)<.1&&Math.abs(E+v)<.1&&Math.abs(h+S+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(h+1)/2,R=(S+1)/2,D=(y+1)/2,N=(p+_)/4,T=(g+M)/4,P=(E+v)/4;return L>R&&L>D?L<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(L),s=N/n,o=T/n):R>D?R<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(R),n=N/s,o=P/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=T/o,s=P/o),this.set(n,s,o,t),this}let w=Math.sqrt((v-E)*(v-E)+(g-M)*(g-M)+(_-p)*(_-p));return Math.abs(w)<.001&&(w=1),this.x=(v-E)/w,this.y=(g-M)/w,this.z=(_-p)/w,this.w=Math.acos((h+S+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jp.prototype.isVector4=!0;let nn=jp;class NE extends ia{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Hn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rp(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fr extends NE{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dv extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class IE extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Bc=class Bc{constructor(e,t,n,s,o,u,c,d,h,p,g,_,S,E,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,u,c,d,h,p,g,_,S,E,M,v)}set(e,t,n,s,o,u,c,d,h,p,g,_,S,E,M,v){const y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=u,y[9]=c,y[13]=d,y[2]=h,y[6]=p,y[10]=g,y[14]=_,y[3]=S,y[7]=E,y[11]=M,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Da.setFromMatrixColumn(e,0).length(),o=1/Da.setFromMatrixColumn(e,1).length(),u=1/Da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*u,t[9]=n[9]*u,t[10]=n[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,u=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s),p=Math.cos(o),g=Math.sin(o);if(e.order==="XYZ"){const _=u*p,S=u*g,E=c*p,M=c*g;t[0]=d*p,t[4]=-d*g,t[8]=h,t[1]=S+E*h,t[5]=_-M*h,t[9]=-c*d,t[2]=M-_*h,t[6]=E+S*h,t[10]=u*d}else if(e.order==="YXZ"){const _=d*p,S=d*g,E=h*p,M=h*g;t[0]=_+M*c,t[4]=E*c-S,t[8]=u*h,t[1]=u*g,t[5]=u*p,t[9]=-c,t[2]=S*c-E,t[6]=M+_*c,t[10]=u*d}else if(e.order==="ZXY"){const _=d*p,S=d*g,E=h*p,M=h*g;t[0]=_-M*c,t[4]=-u*g,t[8]=E+S*c,t[1]=S+E*c,t[5]=u*p,t[9]=M-_*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const _=u*p,S=u*g,E=c*p,M=c*g;t[0]=d*p,t[4]=E*h-S,t[8]=_*h+M,t[1]=d*g,t[5]=M*h+_,t[9]=S*h-E,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const _=u*d,S=u*h,E=c*d,M=c*h;t[0]=d*p,t[4]=M-_*g,t[8]=E*g+S,t[1]=g,t[5]=u*p,t[9]=-c*p,t[2]=-h*p,t[6]=S*g+E,t[10]=_-M*g}else if(e.order==="XZY"){const _=u*d,S=u*h,E=c*d,M=c*h;t[0]=d*p,t[4]=-g,t[8]=h*p,t[1]=_*g+M,t[5]=u*p,t[9]=S*g-E,t[2]=E*g-S,t[6]=c*p,t[10]=M*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UE,e,FE)}lookAt(e,t,n){const s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),ns.crossVectors(n,pi),ns.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),ns.crossVectors(n,pi)),ns.normalize(),Hu.crossVectors(pi,ns),s[0]=ns.x,s[4]=Hu.x,s[8]=pi.x,s[1]=ns.y,s[5]=Hu.y,s[9]=pi.y,s[2]=ns.z,s[6]=Hu.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,u=n[0],c=n[4],d=n[8],h=n[12],p=n[1],g=n[5],_=n[9],S=n[13],E=n[2],M=n[6],v=n[10],y=n[14],w=n[3],L=n[7],R=n[11],D=n[15],N=s[0],T=s[4],P=s[8],B=s[12],O=s[1],V=s[5],Q=s[9],ee=s[13],z=s[2],te=s[6],oe=s[10],W=s[14],Z=s[3],Y=s[7],K=s[11],I=s[15];return o[0]=u*N+c*O+d*z+h*Z,o[4]=u*T+c*V+d*te+h*Y,o[8]=u*P+c*Q+d*oe+h*K,o[12]=u*B+c*ee+d*W+h*I,o[1]=p*N+g*O+_*z+S*Z,o[5]=p*T+g*V+_*te+S*Y,o[9]=p*P+g*Q+_*oe+S*K,o[13]=p*B+g*ee+_*W+S*I,o[2]=E*N+M*O+v*z+y*Z,o[6]=E*T+M*V+v*te+y*Y,o[10]=E*P+M*Q+v*oe+y*K,o[14]=E*B+M*ee+v*W+y*I,o[3]=w*N+L*O+R*z+D*Z,o[7]=w*T+L*V+R*te+D*Y,o[11]=w*P+L*Q+R*oe+D*K,o[15]=w*B+L*ee+R*W+D*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],g=e[6],_=e[10],S=e[14],E=e[3],M=e[7],v=e[11],y=e[15],w=d*S-h*_,L=c*S-h*g,R=c*_-d*g,D=u*S-h*p,N=u*_-d*p,T=u*g-c*p;return t*(M*w-v*L+y*R)-n*(E*w-v*D+y*N)+s*(E*L-M*D+y*T)-o*(E*R-M*N+v*T)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],u=e[5],c=e[9],d=e[2],h=e[6],p=e[10];return t*(u*p-c*h)-n*(o*p-c*d)+s*(o*h-u*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=e[9],_=e[10],S=e[11],E=e[12],M=e[13],v=e[14],y=e[15],w=t*c-n*u,L=t*d-s*u,R=t*h-o*u,D=n*d-s*c,N=n*h-o*c,T=s*h-o*d,P=p*M-g*E,B=p*v-_*E,O=p*y-S*E,V=g*v-_*M,Q=g*y-S*M,ee=_*y-S*v,z=w*ee-L*Q+R*V+D*O-N*B+T*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/z;return e[0]=(c*ee-d*Q+h*V)*te,e[1]=(s*Q-n*ee-o*V)*te,e[2]=(M*T-v*N+y*D)*te,e[3]=(_*N-g*T-S*D)*te,e[4]=(d*O-u*ee-h*B)*te,e[5]=(t*ee-s*O+o*B)*te,e[6]=(v*R-E*T-y*L)*te,e[7]=(p*T-_*R+S*L)*te,e[8]=(u*Q-c*O+h*P)*te,e[9]=(n*O-t*Q-o*P)*te,e[10]=(E*N-M*R+y*w)*te,e[11]=(g*R-p*N-S*w)*te,e[12]=(c*B-u*V-d*P)*te,e[13]=(t*V-n*B+s*P)*te,e[14]=(M*L-E*D-v*w)*te,e[15]=(p*D-g*L+_*w)*te,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,u=e.x,c=e.y,d=e.z,h=o*u,p=o*c;return this.set(h*u+n,h*c-s*d,h*d+s*c,0,h*c+s*d,p*c+n,p*d-s*u,0,h*d-s*c,p*d+s*u,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,u){return this.set(1,n,o,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,u=t._y,c=t._z,d=t._w,h=o+o,p=u+u,g=c+c,_=o*h,S=o*p,E=o*g,M=u*p,v=u*g,y=c*g,w=d*h,L=d*p,R=d*g,D=n.x,N=n.y,T=n.z;return s[0]=(1-(M+y))*D,s[1]=(S+R)*D,s[2]=(E-L)*D,s[3]=0,s[4]=(S-R)*N,s[5]=(1-(_+y))*N,s[6]=(v+w)*N,s[7]=0,s[8]=(E+L)*T,s[9]=(v-w)*T,s[10]=(1-(_+M))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let u=Da.set(s[0],s[1],s[2]).length();const c=Da.set(s[4],s[5],s[6]).length(),d=Da.set(s[8],s[9],s[10]).length();o<0&&(u=-u),Vi.copy(this);const h=1/u,p=1/c,g=1/d;return Vi.elements[0]*=h,Vi.elements[1]*=h,Vi.elements[2]*=h,Vi.elements[4]*=p,Vi.elements[5]*=p,Vi.elements[6]*=p,Vi.elements[8]*=g,Vi.elements[9]*=g,Vi.elements[10]*=g,t.setFromRotationMatrix(Vi),n.x=u,n.y=c,n.z=d,this}makePerspective(e,t,n,s,o,u,c=Yi,d=!1){const h=this.elements,p=2*o/(t-e),g=2*o/(n-s),_=(t+e)/(t-e),S=(n+s)/(n-s);let E,M;if(d)E=o/(u-o),M=u*o/(u-o);else if(c===Yi)E=-(u+o)/(u-o),M=-2*u*o/(u-o);else if(c===Ac)E=-u/(u-o),M=-u*o/(u-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=g,h[9]=S,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,o,u,c=Yi,d=!1){const h=this.elements,p=2/(t-e),g=2/(n-s),_=-(t+e)/(t-e),S=-(n+s)/(n-s);let E,M;if(d)E=1/(u-o),M=u/(u-o);else if(c===Yi)E=-2/(u-o),M=-(u+o)/(u-o);else if(c===Ac)E=-1/(u-o),M=-o/(u-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=_,h[1]=0,h[5]=g,h[9]=0,h[13]=S,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;let un=Bc;const Da=new ue,Vi=new un,UE=new ue(0,0,0),FE=new ue(1,1,1),ns=new ue,Hu=new ue,pi=new ue,X_=new un,q_=new fo;class ta{constructor(e=0,t=0,n=0,s=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],u=s[4],c=s[8],d=s[1],h=s[5],p=s[9],g=s[2],_=s[6],S=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,S),this._z=Math.atan2(-u,o)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(vt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-vt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(c,S));break;case"XZY":this._z=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-p,S),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return X_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return q_.setFromEuler(this),this.setFromQuaternion(q_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Nv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OE=0;const Y_=new ue,Na=new fo,Er=new un,Gu=new ue,Zo=new ue,BE=new ue,kE=new fo,$_=new ue(1,0,0),K_=new ue(0,1,0),Z_=new ue(0,0,1),Q_={type:"added"},zE={type:"removed"},Ia={type:"childadded",child:null},Hd={type:"childremoved",child:null};class Si extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const e=new ue,t=new ta,n=new fo,s=new ue(1,1,1);function o(){n.setFromEuler(t,!1)}function u(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new lt}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Na.setFromAxisAngle(e,t),this.quaternion.multiply(Na),this}rotateOnWorldAxis(e,t){return Na.setFromAxisAngle(e,t),this.quaternion.premultiply(Na),this}rotateX(e){return this.rotateOnAxis($_,e)}rotateY(e){return this.rotateOnAxis(K_,e)}rotateZ(e){return this.rotateOnAxis(Z_,e)}translateOnAxis(e,t){return Y_.copy(e).applyQuaternion(this.quaternion),this.position.add(Y_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($_,e)}translateY(e){return this.translateOnAxis(K_,e)}translateZ(e){return this.translateOnAxis(Z_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gu.copy(e):Gu.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(Zo,Gu,this.up):Er.lookAt(Gu,Zo,this.up),this.quaternion.setFromRotationMatrix(Er),s&&(Er.extractRotation(s.matrixWorld),Na.setFromRotationMatrix(Er),this.quaternion.premultiply(Na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q_),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zE),Hd.child=e,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q_),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const u=this.children[n].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,u=s.length;o<u;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,BE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,kE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const o=this.children;for(let u=0,c=o.length;u<c;u++)o[u].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const g=d[h];o(e.shapes,g)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(o(e.materials,this.material[d]));s.material=c}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];s.animations.push(o(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),g=u(e.shapes),_=u(e.skeletons),S=u(e.animations),E=u(e.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),S.length>0&&(n.animations=S),E.length>0&&(n.nodes=E)}return n.object=s,n;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Si.DEFAULT_UP=new ue(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vu extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HE={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,n),y=this._getHandJoint(h,M);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}const p=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=p.position.distanceTo(g.position),S=.02,E=.005;h.inputState.pinching&&_>S+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=S-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(HE)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Vu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Wu={h:0,s:0,l:0};function Vd(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=wE(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,u=2*n-o;this.r=Vd(u,o,e+1/3),this.g=Vd(u,o,e),this.b=Vd(u,o,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Di){function n(o){o!==void 0&&parseFloat(o)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const u=s[1],c=s[2];switch(u){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],u=o.length;if(u===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(o,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Di){const n=Iv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return _t.workingToColorSpace(kn.copy(this),e),Math.round(vt(kn.r*255,0,255))*65536+Math.round(vt(kn.g*255,0,255))*256+Math.round(vt(kn.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(kn.copy(this),t);const n=kn.r,s=kn.g,o=kn.b,u=Math.max(n,s,o),c=Math.min(n,s,o);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const g=u-c;switch(h=p<=.5?g/(u+c):g/(2-u-c),u){case n:d=(s-o)/g+(s<o?6:0);break;case s:d=(o-n)/g+2;break;case o:d=(n-s)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Di){_t.workingToColorSpace(kn.copy(this),e);const t=kn.r,n=kn.g,s=kn.b;return e!==Di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Wu);const n=Fd(is.h,Wu.h,t),s=Fd(is.s,Wu.s,t),o=Fd(is.l,Wu.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Pt;Pt.NAMES=Iv;class GE extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Wi=new ue,Tr=new ue,Wd=new ue,wr=new ue,Ua=new ue,Fa=new ue,J_=new ue,Xd=new ue,qd=new ue,Yd=new ue,$d=new nn,Kd=new nn,Zd=new nn;class qi{constructor(e=new ue,t=new ue,n=new ue){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wi.subVectors(e,t),s.cross(Wi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Wi.subVectors(s,t),Tr.subVectors(n,t),Wd.subVectors(e,t);const u=Wi.dot(Wi),c=Wi.dot(Tr),d=Wi.dot(Wd),h=Tr.dot(Tr),p=Tr.dot(Wd),g=u*h-c*c;if(g===0)return o.set(0,0,0),null;const _=1/g,S=(h*d-c*p)*_,E=(u*p-c*d)*_;return o.set(1-S-E,E,S)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,n,s,o,u,c,d){return this.getBarycoord(e,t,n,s,wr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,wr.x),d.addScaledVector(u,wr.y),d.addScaledVector(c,wr.z),d)}static getInterpolatedAttribute(e,t,n,s,o,u){return $d.setScalar(0),Kd.setScalar(0),Zd.setScalar(0),$d.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,n),Zd.fromBufferAttribute(e,s),u.setScalar(0),u.addScaledVector($d,o.x),u.addScaledVector(Kd,o.y),u.addScaledVector(Zd,o.z),u}static isFrontFacing(e,t,n,s){return Wi.subVectors(n,t),Tr.subVectors(e,t),Wi.cross(Tr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),Wi.cross(Tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return qi.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return qi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let u,c;Ua.subVectors(s,n),Fa.subVectors(o,n),Xd.subVectors(e,n);const d=Ua.dot(Xd),h=Fa.dot(Xd);if(d<=0&&h<=0)return t.copy(n);qd.subVectors(e,s);const p=Ua.dot(qd),g=Fa.dot(qd);if(p>=0&&g<=p)return t.copy(s);const _=d*g-p*h;if(_<=0&&d>=0&&p<=0&&d-p>0)return u=d/(d-p),t.copy(n).addScaledVector(Ua,u);Yd.subVectors(e,o);const S=Ua.dot(Yd),E=Fa.dot(Yd);if(E>=0&&S<=E)return t.copy(o);const M=S*h-d*E;if(M<=0&&h>=0&&E<=0)return c=h/(h-E),t.copy(n).addScaledVector(Fa,c);const v=p*E-S*g;if(v<=0&&g-p>=0&&S-E>=0)return J_.subVectors(o,s),c=(g-p)/(g-p+(S-E)),t.copy(s).addScaledVector(J_,c);const y=1/(v+M+_);return u=M*y,c=_*y,t.copy(n).addScaledVector(Ua,u).addScaledVector(Fa,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Pl{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,c=o.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,Xi):Xi.fromBufferAttribute(o,u),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xu.copy(n.boundingBox)),Xu.applyMatrix4(e.matrixWorld),this.union(Xu)}const s=e.children;for(let o=0,u=s.length;o<u;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),qu.subVectors(this.max,Qo),Oa.subVectors(e.a,Qo),Ba.subVectors(e.b,Qo),ka.subVectors(e.c,Qo),rs.subVectors(Ba,Oa),ss.subVectors(ka,Ba),zs.subVectors(Oa,ka);let t=[0,-rs.z,rs.y,0,-ss.z,ss.y,0,-zs.z,zs.y,rs.z,0,-rs.x,ss.z,0,-ss.x,zs.z,0,-zs.x,-rs.y,rs.x,0,-ss.y,ss.x,0,-zs.y,zs.x,0];return!Qd(t,Oa,Ba,ka,qu)||(t=[1,0,0,0,1,0,0,0,1],!Qd(t,Oa,Ba,ka,qu))?!1:(Yu.crossVectors(rs,ss),t=[Yu.x,Yu.y,Yu.z],Qd(t,Oa,Ba,ka,qu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ar=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Xi=new ue,Xu=new Pl,Oa=new ue,Ba=new ue,ka=new ue,rs=new ue,ss=new ue,zs=new ue,Qo=new ue,qu=new ue,Yu=new ue,Hs=new ue;function Qd(a,e,t,n,s){for(let o=0,u=a.length-3;o<=u;o+=3){Hs.fromArray(a,o);const c=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),d=e.dot(Hs),h=t.dot(Hs),p=n.dot(Hs);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const dn=new ue,$u=new xt;let VE=0;class $s extends ia{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=SE,this.updateRanges=[],this.gpuType=lr,this.version=0,this._normalizationScale=e!==void 0?Ap(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$u.fromBufferAttribute(this,t),$u.applyMatrix3(e),this.setXY(t,$u.x,$u.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):RE(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):CE(e,this.array)}}class Uv extends $s{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fv extends $s{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ur extends $s{constructor(e,t,n){super(new Float32Array(e),t,n)}}const WE=new Pl,Jo=new ue,Jd=new ue;class Cp{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):WE.setFromPoints(e).getCenter(n);let s=0;for(let o=0,u=e.length;o<u;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);const t=Jo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(Jd)),this.expandByPoint(Jo.copy(e.center).sub(Jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let XE=0;const bi=new un,jd=new Si,za=new ue,mi=new Pl,jo=new Pl,An=new ue;class ra extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yE(e)?Fv:Uv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new lt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return jd.lookAt(e),jd.updateMatrix(),this.applyMatrix4(jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const u=e[s];n.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ur(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];mi.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cp);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){const n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let o=0,u=t.length;o<u;o++){const c=t[o];jo.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(mi.min,jo.min),mi.expandByPoint(An),An.addVectors(mi.max,jo.max),mi.expandByPoint(An)):(mi.expandByPoint(jo.min),mi.expandByPoint(jo.max))}mi.getCenter(n);let s=0;for(let o=0,u=e.count;o<u;o++)An.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(An));if(t)for(let o=0,u=t.length;o<u;o++){const c=t[o],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)An.fromBufferAttribute(c,h),d&&(za.fromBufferAttribute(e,h),An.add(za)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==n.count)&&(u=new $s(new Float32Array(4*n.count),4),this.setAttribute("tangent",u));const c=[],d=[],h=new Uint8Array(n.count);for(let B=0;B<n.count;B++)c[B]=new ue,d[B]=new ue;const p=new ue,g=new ue,_=new ue,S=new xt,E=new xt,M=new xt,v=new ue,y=new ue;function w(B,O,V){h[B]=h[O]=h[V]=1,p.fromBufferAttribute(n,B),g.fromBufferAttribute(n,O),_.fromBufferAttribute(n,V),S.fromBufferAttribute(o,B),E.fromBufferAttribute(o,O),M.fromBufferAttribute(o,V),g.sub(p),_.sub(p),E.sub(S),M.sub(S);const Q=1/(E.x*M.y-M.x*E.y);isFinite(Q)&&(v.copy(g).multiplyScalar(M.y).addScaledVector(_,-E.y).multiplyScalar(Q),y.copy(_).multiplyScalar(E.x).addScaledVector(g,-M.x).multiplyScalar(Q),c[B].add(v),c[O].add(v),c[V].add(v),d[B].add(y),d[O].add(y),d[V].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,O=L.length;B<O;++B){const V=L[B],Q=V.start,ee=V.count;for(let z=Q,te=Q+ee;z<te;z+=3)w(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const R=new ue,D=new ue,N=new ue,T=new ue;function P(B){N.fromBufferAttribute(s,B),T.copy(N);const O=c[B];R.copy(O),R.sub(N.multiplyScalar(N.dot(O))).normalize(),D.crossVectors(T,O);const Q=D.dot(d[B])<0?-1:1;u.setXYZW(B,R.x,R.y,R.z,Q)}for(let B=0,O=n.count;B<O;++B)h[B]&&P(B);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $s(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,S=n.count;_<S;_++)n.setXYZ(_,0,0,0);const s=new ue,o=new ue,u=new ue,c=new ue,d=new ue,h=new ue,p=new ue,g=new ue;if(e)for(let _=0,S=e.count;_<S;_+=3){const E=e.getX(_+0),M=e.getX(_+1),v=e.getX(_+2);s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,M),u.fromBufferAttribute(t,v),p.subVectors(u,o),g.subVectors(s,o),p.cross(g),c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),c.add(p),d.add(p),h.add(p),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(M,d.x,d.y,d.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let _=0,S=t.count;_<S;_+=3)s.fromBufferAttribute(t,_+0),o.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),p.subVectors(u,o),g.subVectors(s,o),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,g=c.normalized,_=new h.constructor(d.length*p);let S=0,E=0;for(let M=0,v=d.length;M<v;M++){c.isInterleavedBufferAttribute?S=d[M]*c.data.stride+c.offset:S=d[M]*p;for(let y=0;y<p;y++)_[E++]=h[S++]}return new $s(_,p,g)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ra,n=this.index.array,s=this.attributes;for(const c in s){const d=s[c],h=e(d,n);t.setAttribute(c,h)}const o=this.morphAttributes;for(const c in o){const d=[],h=o[c];for(let p=0,g=h.length;p<g;p++){const _=h[p],S=e(_,n);d.push(S)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const h=n[d];e.data.attributes[d]=h.toJSON(e.data)}const s={};let o=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let g=0,_=h.length;g<_;g++){const S=h[g];p.push(S.toJSON(e.data))}p.length>0&&(s[d]=p,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const p=s[h];this.setAttribute(h,p.clone(t))}const o=e.morphAttributes;for(const h in o){const p=[],g=o[h];for(let _=0,S=g.length;_<S;_++)p.push(g[_].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new ue,qE=new ue,YE=new lt;class os{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=eh.subVectors(n,t).cross(qE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(eh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||YE.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $E=0;class Gc extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=ol,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cv,this.blendDst=fv,this.blendEquation=Xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Id,this.stencilZFail=Id,this.stencilZPass=Id,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const u=[];for(const c in o){const d=o[c];delete d.metadata,u.push(d)}return u}if(t){const o=s(e.textures),u=s(e.images);o.length>0&&(n.textures=o),u.length>0&&(n.images=u)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new os().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Rr=new ue,th=new ue,Ku=new ue,Zu=new ue;class KE{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),Ku.copy(t).sub(e).normalize(),Zu.copy(this.origin).sub(th);const o=e.distanceTo(t)*.5,u=-this.direction.dot(Ku),c=Zu.dot(this.direction),d=-Zu.dot(Ku),h=Zu.lengthSq(),p=Math.abs(1-u*u);let g,_,S,E;if(p>0)if(g=u*d-c,_=u*c-d,E=o*p,g>=0)if(_>=-E)if(_<=E){const M=1/p;g*=M,_*=M,S=g*(g+u*_+2*c)+_*(u*g+_+2*d)+h}else _=o,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;else _=-o,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;else _<=-E?(g=Math.max(0,-(-u*o+c)),_=g>0?-o:Math.min(Math.max(-o,-d),o),S=-g*g+_*(_+2*d)+h):_<=E?(g=0,_=Math.min(Math.max(-o,-d),o),S=_*(_+2*d)+h):(g=Math.max(0,-(u*o+c)),_=g>0?o:Math.min(Math.max(-o,-d),o),S=-g*g+_*(_+2*d)+h);else _=u>0?-o:o,g=Math.max(0,-(u*_+c)),S=-g*g+_*(_+2*d)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(th).addScaledVector(Ku,_),S}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);const n=Rr.dot(this.direction),s=Rr.dot(Rr)-n*n,o=e.radius*e.radius;if(s>o)return null;const u=Math.sqrt(o-s),c=n-u,d=n+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(n=(e.min.x-_.x)*h,s=(e.max.x-_.x)*h):(n=(e.max.x-_.x)*h,s=(e.min.x-_.x)*h),p>=0?(o=(e.min.y-_.y)*p,u=(e.max.y-_.y)*p):(o=(e.max.y-_.y)*p,u=(e.min.y-_.y)*p),n>u||o>s||((o>n||isNaN(n))&&(n=o),(u<s||isNaN(s))&&(s=u),g>=0?(c=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),n>d||c>s)||((c>n||n!==n)&&(n=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,s,o){const u=this.origin,c=this.direction,d=c.x,h=c.y,p=c.z,g=e.x-u.x,_=e.y-u.y,S=e.z-u.z,E=t.x-u.x,M=t.y-u.y,v=t.z-u.z,y=n.x-u.x,w=n.y-u.y,L=n.z-u.z,R=Math.abs(d),D=Math.abs(h),N=Math.abs(p);let T,P,B,O,V,Q,ee,z,te,oe,W,Z;if(R>=D&&R>=N?(B=d,Q=g,te=E,Z=y,d>=0?(T=h,P=p,O=_,V=S,ee=M,z=v,oe=w,W=L):(T=p,P=h,O=S,V=_,ee=v,z=M,oe=L,W=w)):D>=N?(B=h,Q=_,te=M,Z=w,h>=0?(T=p,P=d,O=S,V=g,ee=v,z=E,oe=L,W=y):(T=d,P=p,O=g,V=S,ee=E,z=v,oe=y,W=L)):(B=p,Q=S,te=v,Z=L,p>=0?(T=d,P=h,O=g,V=_,ee=E,z=M,oe=y,W=w):(T=h,P=d,O=_,V=g,ee=M,z=E,oe=w,W=y)),B===0)return null;const Y=T/B,K=P/B,I=1/B,X=O-Y*Q,me=V-K*Q,J=ee-Y*te,ge=z-K*te,Me=oe-Y*Z,Ie=W-K*Z,_e=Me*ge-Ie*J,ze=X*Ie-me*Me,yt=J*me-ge*X;if(s){if(_e<0||ze<0||yt<0)return null}else if((_e<0||ze<0||yt<0)&&(_e>0||ze>0||yt>0))return null;const je=_e+ze+yt;if(je===0)return null;const Et=I*(_e*Q+ze*te+yt*Z);return(je>0?Et<0:Et>0)?null:this.at(Et/je,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ZE extends Gc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=dv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const j_=new un,Gs=new KE,Qu=new Cp,e0=new ue,Ju=new ue,ju=new ue,ec=new ue,nh=new ue,tc=new ue,t0=new ue,nc=new ue;class xs extends Si{constructor(e=new ra,t=new ZE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,u=s.length;o<u;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,u=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(o&&c){tc.set(0,0,0);for(let d=0,h=o.length;d<h;d++){const p=c[d],g=o[d];p!==0&&(nh.fromBufferAttribute(g,e),u?tc.addScaledVector(nh,p):tc.addScaledVector(nh.sub(t),p))}t.add(tc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qu.copy(n.boundingSphere),Qu.applyMatrix4(o),Gs.copy(e.ray).recast(e.near),!(Qu.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Qu,e0)===null||Gs.origin.distanceToSquared(e0)>(e.far-e.near)**2))&&(j_.copy(o).invert(),Gs.copy(e.ray).applyMatrix4(j_),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s;const o=this.geometry,u=this.material,c=o.index,d=o.attributes.position,h=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,_=o.groups,S=o.drawRange;if(c!==null)if(Array.isArray(u))for(let E=0,M=_.length;E<M;E++){const v=_[E],y=u[v.materialIndex],w=Math.max(v.start,S.start),L=Math.min(c.count,Math.min(v.start+v.count,S.start+S.count));for(let R=w,D=L;R<D;R+=3){const N=c.getX(R),T=c.getX(R+1),P=c.getX(R+2);s=ic(this,y,e,n,h,p,g,N,T,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const E=Math.max(0,S.start),M=Math.min(c.count,S.start+S.count);for(let v=E,y=M;v<y;v+=3){const w=c.getX(v),L=c.getX(v+1),R=c.getX(v+2);s=ic(this,u,e,n,h,p,g,w,L,R),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,M=_.length;E<M;E++){const v=_[E],y=u[v.materialIndex],w=Math.max(v.start,S.start),L=Math.min(d.count,Math.min(v.start+v.count,S.start+S.count));for(let R=w,D=L;R<D;R+=3){const N=R,T=R+1,P=R+2;s=ic(this,y,e,n,h,p,g,N,T,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const E=Math.max(0,S.start),M=Math.min(d.count,S.start+S.count);for(let v=E,y=M;v<y;v+=3){const w=v,L=v+1,R=v+2;s=ic(this,u,e,n,h,p,g,w,L,R),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function QE(a,e,t,n,s,o,u,c){let d;if(e.side===ii?d=n.intersectTriangle(u,o,s,!0,c):d=n.intersectTriangle(s,o,u,e.side===js,c),d===null)return null;nc.copy(c),nc.applyMatrix4(a.matrixWorld);const h=t.ray.origin.distanceTo(nc);return h<t.near||h>t.far?null:{distance:h,point:nc.clone(),object:a}}function ic(a,e,t,n,s,o,u,c,d,h){a.getVertexPosition(c,Ju),a.getVertexPosition(d,ju),a.getVertexPosition(h,ec);const p=QE(a,e,t,n,Ju,ju,ec,t0);if(p){const g=new ue;qi.getBarycoord(t0,Ju,ju,ec,g),s&&(p.uv=qi.getInterpolatedAttribute(s,c,d,h,g,new xt)),o&&(p.uv1=qi.getInterpolatedAttribute(o,c,d,h,g,new xt)),u&&(p.normal=qi.getInterpolatedAttribute(u,c,d,h,g,new ue),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const _={a:c,b:d,c:h,normal:new ue,materialIndex:0};qi.getNormal(Ju,ju,ec,_.normal),p.face=_,p.barycoord=g}return p}class JE extends Hn{constructor(e=null,t=1,n=1,s,o,u,c,d,h=bn,p=bn,g,_){super(null,u,c,d,h,p,s,o,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vs=new Cp,jE=new xt(.5,.5),rc=new ue;class Rc{constructor(e=new os,t=new os,n=new os,s=new os,o=new os,u=new os){this.planes=[e,t,n,s,o,u]}set(e,t,n,s,o,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(o),c[5].copy(u),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi,n=!1){const s=this.planes,o=e.elements,u=o[0],c=o[1],d=o[2],h=o[3],p=o[4],g=o[5],_=o[6],S=o[7],E=o[8],M=o[9],v=o[10],y=o[11],w=o[12],L=o[13],R=o[14],D=o[15];if(s[0].setComponents(h-u,S-p,y-E,D-w).normalize(),s[1].setComponents(h+u,S+p,y+E,D+w).normalize(),s[2].setComponents(h+c,S+g,y+M,D+L).normalize(),s[3].setComponents(h-c,S-g,y-M,D-L).normalize(),n)s[4].setComponents(d,_,v,R).normalize(),s[5].setComponents(h-d,S-_,y-v,D-R).normalize();else if(s[4].setComponents(h-d,S-_,y-v,D-R).normalize(),t===Yi)s[5].setComponents(h+d,S+_,y+v,D+R).normalize();else if(t===Ac)s[5].setComponents(d,_,v,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);const t=jE.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const n0=new un;class Pp{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const o=t[s];n0.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rc),n[s].setFromProjectionMatrix(n0,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rc),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Pp().copy(this)}}class Ov extends Hn{constructor(e=[],t=eo,n,s,o,u,c,d,h,p){super(e,t,n,s,o,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class no extends Hn{constructor(e,t,n=dr,s,o,u,c=bn,d=bn,h,p=vs,g=1){if(p!==vs&&p!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:g};super(_,s,o,u,c,d,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bv extends no{constructor(e,t=dr,n=eo,s,o,u=bn,c=bn,d,h=vs){const p={width:e,height:e,depth:1},g=[p,p,p,p,p,p];super(e,e,t,n,s,o,u,c,d,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kv extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bl extends ra{constructor(e=1,t=1,n=1,s=1,o=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:u};const c=this;s=Math.floor(s),o=Math.floor(o),u=Math.floor(u);const d=[],h=[],p=[],g=[];let _=0,S=0;E("z","y","x",-1,-1,n,t,e,u,o,0),E("z","y","x",1,-1,n,t,-e,u,o,1),E("x","z","y",1,1,e,n,t,s,u,2),E("x","z","y",1,-1,e,n,-t,s,u,3),E("x","y","z",1,-1,e,t,n,s,o,4),E("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(d),this.setAttribute("position",new Ur(h,3)),this.setAttribute("normal",new Ur(p,3)),this.setAttribute("uv",new Ur(g,2));function E(M,v,y,w,L,R,D,N,T,P,B){const O=R/T,V=D/P,Q=R/2,ee=D/2,z=N/2,te=T+1,oe=P+1;let W=0,Z=0;const Y=new ue;for(let K=0;K<oe;K++){const I=K*V-ee;for(let X=0;X<te;X++){const me=X*O-Q;Y[M]=me*w,Y[v]=I*L,Y[y]=z,h.push(Y.x,Y.y,Y.z),Y[M]=0,Y[v]=0,Y[y]=N>0?1:-1,p.push(Y.x,Y.y,Y.z),g.push(X/T),g.push(1-K/P),W+=1}}for(let K=0;K<P;K++)for(let I=0;I<T;I++){const X=_+I+te*K,me=_+I+te*(K+1),J=_+(I+1)+te*(K+1),ge=_+(I+1)+te*K;d.push(X,me,ge),d.push(me,J,ge),Z+=6}c.addGroup(S,Z,B),S+=Z,_+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ll extends ra{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,u=t/2,c=Math.floor(n),d=Math.floor(s),h=c+1,p=d+1,g=e/c,_=t/d,S=[],E=[],M=[],v=[];for(let y=0;y<p;y++){const w=y*_-u;for(let L=0;L<h;L++){const R=L*g-o;E.push(R,-w,0),M.push(0,0,1),v.push(L/c),v.push(1-y/d)}}for(let y=0;y<d;y++)for(let w=0;w<c;w++){const L=w+h*y,R=w+h*(y+1),D=w+1+h*(y+1),N=w+1+h*y;S.push(L,R,N),S.push(R,D,N)}this.setIndex(S),this.setAttribute("position",new Ur(E,3)),this.setAttribute("normal",new Ur(M,3)),this.setAttribute("uv",new Ur(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.width,e.height,e.widthSegments,e.heightSegments)}}function io(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const s=a[t][n];if(i0(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(i0(s[0])){const o=[];for(let u=0,c=s.length;u<c;u++)o[u]=s[u].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(a){const e={};for(let t=0;t<a.length;t++){const n=io(a[t]);for(const s in n)e[s]=n[s]}return e}function i0(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function eT(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function zv(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const tT={clone:io,merge:Yn};var nT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ss extends Gc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nT,this.fragmentShader=iT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=eT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new un().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rT extends Ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sT extends Gc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class aT extends Gc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ih={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(r0(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!r0(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function r0(a){try{const e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class oT{constructor(e,t,n){const s=this;let o=!1,u=0,c=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,o===!1&&s.onStart!==void 0&&s.onStart(p,u,c),o=!0},this.itemEnd=function(p){u++,s.onProgress!==void 0&&s.onProgress(p,u,c),u===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,g){return h.push(p,g),this},this.removeHandler=function(p){const g=h.indexOf(p);return g!==-1&&h.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=h.length;g<_;g+=2){const S=h[g],E=h[g+1];if(S.global&&(S.lastIndex=0),S.test(p))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lT=new oT;class bp{constructor(e){this.manager=e!==void 0?e:lT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}bp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ha=new WeakMap;class uT extends bp{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,u=ih.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(u),o.manager.itemEnd(e)},0);else{let g=Ha.get(u);g===void 0&&(g=[],Ha.set(u,g)),g.push({onLoad:t,onError:s})}return u}const c=gl("img");function d(){p(),t&&t(this);const g=Ha.get(this)||[];for(let _=0;_<g.length;_++){const S=g[_];S.onLoad&&S.onLoad(this)}Ha.delete(this),o.manager.itemEnd(e)}function h(g){p(),s&&s(g),ih.remove(`image:${e}`);const _=Ha.get(this)||[];for(let S=0;S<_.length;S++){const E=_[S];E.onError&&E.onError(g)}Ha.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function p(){c.removeEventListener("load",d,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",d,!1),c.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ih.add(`image:${e}`,c),o.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}}class cT extends bp{constructor(e){super(e)}load(e,t,n,s){const o=new Hn,u=new uT(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(c){o.image=c,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}}const sc=new ue,ac=new fo,nr=new ue;class Hv extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,ac,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sc,ac,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,nr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const as=new ue,s0=new xt,a0=new xt;class sr extends Hv{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ip*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ip*2*Math.atan(Math.tan(Ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,s0,a0),t.subVectors(a0,s0)}setViewOffset(e,t,n,s,o,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ud*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;o+=u.offsetX*s/d,t-=u.offsetY*n/h,s*=u.width/d,n*=u.height/h}const c=this.filmOffset;c!==0&&(o+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Gv extends Hv{constructor(e=-1,t=1,n=1,s=-1,o=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,u=n+e,c=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,u=o+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(o,u,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ga=-90,Va=1;class rp extends Si{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sr(Ga,Va,e,t);s.layers=this.layers,this.add(s);const o=new sr(Ga,Va,e,t);o.layers=this.layers,this.add(o);const u=new sr(Ga,Va,e,t);u.layers=this.layers,this.add(u);const c=new sr(Ga,Va,e,t);c.layers=this.layers,this.add(c);const d=new sr(Ga,Va,e,t);d.layers=this.layers,this.add(d);const h=new sr(Ga,Va,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,u,c,d]=t;for(const h of t)this.remove(h);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,u,c,d,h,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(g,_,S),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class fT extends sr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function o0(a,e,t,n){const s=dT(n);switch(t){case wv:return a*e;case Rv:return a*e/s.components*s.byteLength;case Ep:return a*e/s.components*s.byteLength;case ea:return a*e*2/s.components*s.byteLength;case Tp:return a*e*2/s.components*s.byteLength;case Av:return a*e*3/s.components*s.byteLength;case ur:return a*e*4/s.components*s.byteLength;case wp:return a*e*4/s.components*s.byteLength;case fc:case dc:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case hc:case pc:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Ch:case bh:return Math.max(a,16)*Math.max(e,8)/4;case Rh:case Ph:return Math.max(a,8)*Math.max(e,8)/2;case Lh:case Dh:case Ih:case Uh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Nh:case Mc:case Fh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case zh:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case qh:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case $h:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Qh:case Jh:case jh:return Math.ceil(a/4)*Math.ceil(e/4)*16;case ep:case tp:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Ec:case np:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dT(a){switch(a){case Ni:case yv:return{byteLength:1,components:1};case ml:case Mv:case hr:return{byteLength:2,components:1};case yp:case Mp:return{byteLength:2,components:4};case dr:case Sp:case lr:return{byteLength:4,components:1};case Ev:case Tv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vv(){let a=null,e=!1,t=null,n=null;function s(o,u){n=a.requestAnimationFrame(s),t(o,u)}return{start:function(){e!==!0&&t!==null&&a!==null&&(n=a.requestAnimationFrame(s),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){a=o}}}function hT(a){const e=new WeakMap;function t(c,d){const h=c.array,p=c.usage,g=h.byteLength,_=a.createBuffer();a.bindBuffer(d,_),a.bufferData(d,h,p),c.onUploadCallback();let S;if(h instanceof Float32Array)S=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)S=a.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?S=a.HALF_FLOAT:S=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=a.SHORT;else if(h instanceof Uint32Array)S=a.UNSIGNED_INT;else if(h instanceof Int32Array)S=a.INT;else if(h instanceof Int8Array)S=a.BYTE;else if(h instanceof Uint8Array)S=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function n(c,d,h){const p=d.array,g=d.updateRanges;if(a.bindBuffer(h,c),g.length===0)a.bufferSubData(h,0,p);else{g.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<g.length;S++){const E=g[_],M=g[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++_,g[_]=M)}g.length=_+1;for(let S=0,E=g.length;S<E;S++){const M=g[S];a.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(a.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,d),h.version=c.version}}return{get:s,remove:o,update:u}}var pT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ET=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,RT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,CT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,OT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,BT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,kT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VT="gl_FragColor = linearToOutputTexel( gl_FragColor );",WT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,YT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$T=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ZT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ew=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ow=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ww=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Aw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Iw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Uw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ow=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ww=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:pT,alphahash_pars_fragment:mT,alphamap_fragment:gT,alphamap_pars_fragment:_T,alphatest_fragment:vT,alphatest_pars_fragment:xT,aomap_fragment:ST,aomap_pars_fragment:yT,batching_pars_vertex:MT,batching_vertex:ET,begin_vertex:TT,beginnormal_vertex:wT,bsdfs:AT,iridescence_fragment:RT,bumpmap_pars_fragment:CT,clipping_planes_fragment:PT,clipping_planes_pars_fragment:bT,clipping_planes_pars_vertex:LT,clipping_planes_vertex:DT,color_fragment:NT,color_pars_fragment:IT,color_pars_vertex:UT,color_vertex:FT,common:OT,defaultnormal_vertex:BT,displacementmap_pars_vertex:kT,displacementmap_vertex:zT,emissivemap_fragment:HT,emissivemap_pars_fragment:GT,colorspace_fragment:VT,colorspace_pars_fragment:WT,envmap_fragment:XT,envmap_common_pars_fragment:qT,envmap_pars_fragment:YT,envmap_pars_vertex:$T,envmap_physical_pars_fragment:s1,envmap_vertex:KT,fog_vertex:ZT,fog_pars_vertex:QT,fog_fragment:JT,fog_pars_fragment:jT,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:u1,lights_physical_fragment:c1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:h1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:x1,map_fragment:S1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:w1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:P1,morphtarget_vertex:b1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:N1,normal_pars_vertex:I1,normal_vertex:U1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:z1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:Z1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:j1,skinning_pars_vertex:ew,skinning_vertex:tw,skinnormal_vertex:nw,specularmap_fragment:iw,specularmap_pars_fragment:rw,tonemapping_fragment:sw,tonemapping_pars_fragment:aw,transmission_fragment:ow,transmission_pars_fragment:lw,uv_pars_fragment:uw,uv_pars_vertex:cw,uv_vertex:fw,worldpos_vertex:dw,background_vert:hw,background_frag:pw,backgroundCube_vert:mw,backgroundCube_frag:gw,cube_vert:_w,cube_frag:vw,depth_vert:xw,depth_frag:Sw,distance_vert:yw,distance_frag:Mw,equirect_vert:Ew,equirect_frag:Tw,linedashed_vert:ww,linedashed_frag:Aw,meshbasic_vert:Rw,meshbasic_frag:Cw,meshlambert_vert:Pw,meshlambert_frag:bw,meshmatcap_vert:Lw,meshmatcap_frag:Dw,meshnormal_vert:Nw,meshnormal_frag:Iw,meshphong_vert:Uw,meshphong_frag:Fw,meshphysical_vert:Ow,meshphysical_frag:Bw,meshtoon_vert:kw,meshtoon_frag:zw,points_vert:Hw,points_frag:Gw,shadow_vert:Vw,shadow_frag:Ww,sprite_vert:Xw,sprite_frag:qw},Oe={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ar={basic:{uniforms:Yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Yn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Yn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Pt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Yn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Yn([Oe.points,Oe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Yn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Yn([Oe.common,Oe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Yn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Yn([Oe.sprite,Oe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Yn([Oe.common,Oe.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Yn([Oe.lights,Oe.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ar.physical={uniforms:Yn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const oc={r:0,b:0,g:0},Yw=new un,Wv=new lt;Wv.set(-1,0,0,0,1,0,0,0,1);function $w(a,e,t,n,s,o){const u=new Pt(0);let c=s===!0?0:1,d,h,p=null,g=0,_=null;function S(w){let L=w.isScene===!0?w.background:null;if(L&&L.isTexture){const R=w.backgroundBlurriness>0;L=e.get(L,R)}return L}function E(w){let L=!1;const R=S(w);R===null?v(u,c):R&&R.isColor&&(v(R,1),L=!0);const D=a.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(a.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function M(w,L){const R=S(L);R&&R.isCubeTexture?(h===void 0&&(h=new xs(new bl(1,1,1),new Ss({name:"BackgroundCubeMaterial",uniforms:io(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,N,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=R,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(L.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wv),h.material.toneMapped=_t.getTransfer(R.colorSpace)!==Lt,(p!==R||g!==R.version||_!==a.toneMapping)&&(h.material.needsUpdate=!0,p=R,g=R.version,_=a.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(d===void 0&&(d=new xs(new Ll(2,2),new Ss({name:"BackgroundMaterial",uniforms:io(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=R,d.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,d.material.toneMapped=_t.getTransfer(R.colorSpace)!==Lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),d.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||g!==R.version||_!==a.toneMapping)&&(d.material.needsUpdate=!0,p=R,g=R.version,_=a.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null))}function v(w,L){w.getRGB(oc,zv(a)),t.buffers.color.setClear(oc.r,oc.g,oc.b,L,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(w,L=1){u.set(w),c=L,v(u,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,v(u,c)},render:E,addToRenderList:M,dispose:y}}function Kw(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},s=_(null);let o=s,u=!1;function c(V,Q,ee,z,te){let oe=!1;const W=g(V,z,ee,Q);o!==W&&(o=W,h(o.object)),oe=S(V,z,ee,te),oe&&E(V,z,ee,te),te!==null&&e.update(te,a.ELEMENT_ARRAY_BUFFER),(oe||u)&&(u=!1,R(V,Q,ee,z),te!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function d(){return a.createVertexArray()}function h(V){return a.bindVertexArray(V)}function p(V){return a.deleteVertexArray(V)}function g(V,Q,ee,z){const te=z.wireframe===!0;let oe=n[Q.id];oe===void 0&&(oe={},n[Q.id]=oe);const W=V.isInstancedMesh===!0?V.id:0;let Z=oe[W];Z===void 0&&(Z={},oe[W]=Z);let Y=Z[ee.id];Y===void 0&&(Y={},Z[ee.id]=Y);let K=Y[te];return K===void 0&&(K=_(d()),Y[te]=K),K}function _(V){const Q=[],ee=[],z=[];for(let te=0;te<t;te++)Q[te]=0,ee[te]=0,z[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ee,attributeDivisors:z,object:V,attributes:{},index:null}}function S(V,Q,ee,z){const te=o.attributes,oe=Q.attributes;let W=0;const Z=ee.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const I=te[Y];let X=oe[Y];if(X===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(X=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(X=V.instanceColor)),I===void 0||I.attribute!==X||X&&I.data!==X.data)return!0;W++}return o.attributesNum!==W||o.index!==z}function E(V,Q,ee,z){const te={},oe=Q.attributes;let W=0;const Z=ee.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let I=oe[Y];I===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(I=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(I=V.instanceColor));const X={};X.attribute=I,I&&I.data&&(X.data=I.data),te[Y]=X,W++}o.attributes=te,o.attributesNum=W,o.index=z}function M(){const V=o.newAttributes;for(let Q=0,ee=V.length;Q<ee;Q++)V[Q]=0}function v(V){y(V,0)}function y(V,Q){const ee=o.newAttributes,z=o.enabledAttributes,te=o.attributeDivisors;ee[V]=1,z[V]===0&&(a.enableVertexAttribArray(V),z[V]=1),te[V]!==Q&&(a.vertexAttribDivisor(V,Q),te[V]=Q)}function w(){const V=o.newAttributes,Q=o.enabledAttributes;for(let ee=0,z=Q.length;ee<z;ee++)Q[ee]!==V[ee]&&(a.disableVertexAttribArray(ee),Q[ee]=0)}function L(V,Q,ee,z,te,oe,W){W===!0?a.vertexAttribIPointer(V,Q,ee,te,oe):a.vertexAttribPointer(V,Q,ee,z,te,oe)}function R(V,Q,ee,z){M();const te=z.attributes,oe=ee.getAttributes(),W=Q.defaultAttributeValues;for(const Z in oe){const Y=oe[Z];if(Y.location>=0){let K=te[Z];if(K===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(K=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(K=V.instanceColor)),K!==void 0){const I=K.normalized,X=K.itemSize,me=e.get(K);if(me===void 0)continue;const J=me.buffer,ge=me.type,Me=me.bytesPerElement,Ie=ge===a.INT||ge===a.UNSIGNED_INT||K.gpuType===Sp;if(K.isInterleavedBufferAttribute){const _e=K.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let je=0;je<Y.locationSize;je++)y(Y.location+je,_e.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let je=0;je<Y.locationSize;je++)v(Y.location+je);a.bindBuffer(a.ARRAY_BUFFER,J);for(let je=0;je<Y.locationSize;je++)L(Y.location+je,X/Y.locationSize,ge,I,ze*Me,(yt+X/Y.locationSize*je)*Me,Ie)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e,K.meshPerAttribute);V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<Y.locationSize;_e++)v(Y.location+_e);a.bindBuffer(a.ARRAY_BUFFER,J);for(let _e=0;_e<Y.locationSize;_e++)L(Y.location+_e,X/Y.locationSize,ge,I,X*Me,X/Y.locationSize*_e*Me,Ie)}}else if(W!==void 0){const I=W[Z];if(I!==void 0)switch(I.length){case 2:a.vertexAttrib2fv(Y.location,I);break;case 3:a.vertexAttrib3fv(Y.location,I);break;case 4:a.vertexAttrib4fv(Y.location,I);break;default:a.vertexAttrib1fv(Y.location,I)}}}}w()}function D(){B();for(const V in n){const Q=n[V];for(const ee in Q){const z=Q[ee];for(const te in z){const oe=z[te];for(const W in oe)p(oe[W].object),delete oe[W];delete z[te]}}delete n[V]}}function N(V){if(n[V.id]===void 0)return;const Q=n[V.id];for(const ee in Q){const z=Q[ee];for(const te in z){const oe=z[te];for(const W in oe)p(oe[W].object),delete oe[W];delete z[te]}}delete n[V.id]}function T(V){for(const Q in n){const ee=n[Q];for(const z in ee){const te=ee[z];if(te[V.id]===void 0)continue;const oe=te[V.id];for(const W in oe)p(oe[W].object),delete oe[W];delete te[V.id]}}}function P(V){for(const Q in n){const ee=n[Q],z=V.isInstancedMesh===!0?V.id:0,te=ee[z];if(te!==void 0){for(const oe in te){const W=te[oe];for(const Z in W)p(W[Z].object),delete W[Z];delete te[oe]}delete ee[z],Object.keys(ee).length===0&&delete n[Q]}}}function B(){O(),u=!0,o!==s&&(o=s,h(o.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:B,resetDefaultState:O,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:v,disableUnusedAttributes:w}}function Zw(a,e,t){let n;function s(d){n=d}function o(d,h){a.drawArrays(n,d,h),t.update(h,n,1)}function u(d,h,p){p!==0&&(a.drawArraysInstanced(n,d,h,p),t.update(h,n,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,h,0,p);let _=0;for(let S=0;S<p;S++)_+=h[S];t.update(_,n,1)}this.setMode=s,this.render=o,this.renderInstances=u,this.renderMultiDraw=c}function Qw(a,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(T){return!(T!==ur&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(T){const P=T===hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ni&&T!==lr&&!P&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function d(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(ot("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=a.getParameter(a.MAX_TEXTURE_SIZE),v=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),y=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),L=a.getParameter(a.MAX_VARYING_VECTORS),R=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),D=a.getParameter(a.MAX_SAMPLES),N=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:S,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:w,maxVaryings:L,maxFragmentUniforms:R,maxSamples:D,samples:N}}function Jw(a){const e=this;let t=null,n=0,s=!1,o=!1;const u=new os,c=new lt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||n!==0||s;return s=_,n=g.length,S},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,S){const E=g.clippingPlanes,M=g.clipIntersection,v=g.clipShadows,y=a.get(g);if(!s||E===null||E.length===0||o&&!v)o?p(null):h();else{const w=o?0:n,L=w*4;let R=y.clippingState||null;d.value=R,R=p(E,_,L,S);for(let D=0;D!==L;++D)R[D]=t[D];y.clippingState=R,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,S,E){const M=g!==null?g.length:0;let v=null;if(M!==0){if(v=d.value,E!==!0||v===null){const y=S+M*4,w=_.matrixWorldInverse;c.getNormalMatrix(w),(v===null||v.length<y)&&(v=new Float32Array(y));for(let L=0,R=S;L!==M;++L,R+=4)u.copy(g[L]).applyMatrix4(w,c),u.normal.toArray(v,R),v[R+3]=u.constant}d.value=v,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Lp extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ov(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bl(5,5,5),o=new Ss({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:$a});o.uniforms.tEquirect.value=t;const u=new xs(s,o),c=t.minFilter;return t.minFilter===cs&&(t.minFilter=$n),new rp(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const o=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,n,s);e.setRenderTarget(o)}}const l0=256,jw=3,eA=20,Xv=256,qv=16,tA=3,nA=new ue,iA=new Pt;class Cc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rp(1,10,null),this._boxMesh=new xs(new bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){const{size:u=256,position:c=nA}=o,d=this._renderer;this._setSize(u);const h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const g=d.autoClear,_=d.autoClearColor,S=d.autoClearDepth,E=d.autoClearStencil,M=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,M===null&&(e.background=d.getClearColor(iA));const v=new rp(n,s,p);return v.position.copy(c),v.update(d,e),d.autoClear=g,d.autoClearColor=_,d.autoClearDepth=S,d.autoClearStencil=E,e.background=M,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l0,AE(e))}_fromTexture(e,t){e.mapping===eo||e.mapping===pl?this._setSize(e.image.length===0?l0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=u0(e,!1,!1),n=Math.log2(e)-jw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=u0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===eo||e.mapping===pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rA(),this._integrationMaterial=sA());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/qv);for(let u=0;u<=n;u++){const c=Cc.lodToRoughness(u,n);if(u>n-tA)o.roughness.value=c,this._renderCube(e,u,this._integrationMaterial);else{const d=c>0?Math.log2(t)+.5*Math.log2(6/(Xv*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=d,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aA());const n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(o,0,n)}}function u0(a,e,t){return new Lp(a,{minFilter:cs,generateMipmaps:e,type:hr,colorSpace:Tc,depthBuffer:t})}function Dl(a,e,t){return new Ss({name:a,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:ii,blending:$a,depthTest:!1,depthWrite:!1})}function rA(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sA(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function aA(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function c0(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function f0(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oA(a){let e=new WeakMap,t=new WeakMap,n=null;function s(_,S=!1){return _==null?null:S?u(_):o(_)}function o(_){if(_&&_.isTexture){const S=_.mapping;if(S===Ld||S===Dd)if(e.has(_)){const E=e.get(_).texture;return c(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const M=new Lp(E.height);return M.fromEquirectangularTexture(a,_),e.set(_,M),_.addEventListener("dispose",h),c(M.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const S=_.mapping,E=S===Ld||S===Dd,M=S===eo||S===pl;if(E||M){let v=t.get(_);const y=v!==void 0?v.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return n===null&&(n=new Cc(a)),v=E?n.fromEquirectangular(_,v):n.fromCubemap(_,v),v.texture.pmremVersion=_.pmremVersion,t.set(_,v),v.texture;if(v!==void 0)return v.texture;{const w=_.image;return E&&w&&w.height>0||M&&w&&d(w)?(n===null&&(n=new Cc(a)),v=E?n.fromEquirectangular(_):n.fromCubemap(_),v.texture.pmremVersion=_.pmremVersion,t.set(_,v),_.addEventListener("dispose",p),v.texture):null}}}return _}function c(_,S){return S===Ld?_.mapping=eo:S===Dd&&(_.mapping=pl),_}function d(_){let S=0;const E=6;for(let M=0;M<E;M++)_[M]!==void 0&&S++;return S===E}function h(_){const S=_.target;S.removeEventListener("dispose",h);const E=e.get(S);E!==void 0&&(e.delete(S),E.dispose())}function p(_){const S=_.target;S.removeEventListener("dispose",p);const E=t.get(S);E!==void 0&&(t.delete(S),E.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function lA(a){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=a.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&mc("WebGLRenderer: "+n+" extension not supported."),s}}}function uA(a,e,t,n){const s={},o=new WeakMap,u=new FinalizationRegistry(E=>delete s[E]);function c(E){d(E.target)}function d(E){E.index!==null&&e.remove(E.index);for(const v in E.attributes)e.remove(E.attributes[v]);E.removeEventListener("dispose",c),delete s[E.id],u.unregister(E);const M=o.get(E);M&&(e.remove(M),o.delete(E)),n.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function h(E,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),u.register(M,M.id,M),t.memory.geometries++),M}function p(E){const M=E.attributes;for(const v in M)e.update(M[v],a.ARRAY_BUFFER)}function g(E){const M=E.index,v=E.attributes.position;let y=0;if(v===void 0)return;const w=M!==null?M.array.length:v.array.length/3-1,L=v.count>=65535?Fv:Uv,R=new L(Math.ceil(w/3)*6,1),D=R.array;if(M!==null){const T=M.array;y=M.version;for(let P=0,B=0;P<w;P+=3){const O=T[P+0],V=T[P+1],Q=T[P+2];D[B++]=O,D[B++]=V,D[B++]=V,D[B++]=Q,D[B++]=Q,D[B++]=O}}else{y=v.version;for(let T=0,P=0;T<w;T+=3){const B=T+0,O=T+1,V=T+2;D[P++]=B,D[P++]=O,D[P++]=O,D[P++]=V,D[P++]=V,D[P++]=B}}R.version=y;const N=o.get(E);N&&e.remove(N),o.set(E,R)}function _(E){const M=o.get(E);if(M){const v=E.index;v!==null&&M.version<v.version&&g(E)}else g(E);return o.get(E)}function S(){for(const E in s){const M=s[E].deref();M!==void 0&&d(M)}}return{get:h,update:p,getWireframeAttribute:_,dispose:S}}function cA(a,e,t){let n;function s(g){n=g}let o,u;function c(g){o=g.type,u=g.bytesPerElement}function d(g,_){a.drawElements(n,_,o,g*u),t.update(_,n,1)}function h(g,_,S){S!==0&&(a.drawElementsInstanced(n,_,o,g*u,S),t.update(_,n,S))}function p(g,_,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,o,g,0,S);let M=0;for(let v=0;v<S;v++)M+=_[v];t.update(M,n,1)}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p}function fA(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,u,c){switch(t.calls++,u){case a.TRIANGLES:t.triangles+=c*(o/3);break;case a.LINES:t.lines+=c*(o/2);break;case a.LINE_STRIP:t.lines+=c*(o-1);break;case a.LINE_LOOP:t.lines+=c*o;break;case a.POINTS:t.points+=c*o;break;default:Ct("WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dA(a,e,t){const n=new WeakMap,s=new nn;function o(u,c,d){const h=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0;let _=n.get(c);if(_===void 0||_.count!==g){let O=function(){P.dispose(),n.delete(c),c.removeEventListener("dispose",O)};var S=O;_!==void 0&&_.texture.dispose();const E=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],L=c.morphAttributes.color||[];let R=0;E===!0&&(R=1),M===!0&&(R=2),v===!0&&(R=3);let D=c.attributes.position.count*R,N=1;D>e.maxTextureSize&&(N=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const T=new Float32Array(D*N*4*g),P=new Dv(T,D,N,g);P.type=lr,P.needsUpdate=!0;const B=R*4;for(let V=0;V<g;V++){const Q=y[V],ee=w[V],z=L[V],te=D*N*4*V;for(let oe=0;oe<Q.count;oe++){const W=oe*B;E===!0&&(s.fromBufferAttribute(Q,oe),T[te+W+0]=s.x,T[te+W+1]=s.y,T[te+W+2]=s.z,T[te+W+3]=0),M===!0&&(s.fromBufferAttribute(ee,oe),T[te+W+4]=s.x,T[te+W+5]=s.y,T[te+W+6]=s.z,T[te+W+7]=0),v===!0&&(s.fromBufferAttribute(z,oe),T[te+W+8]=s.x,T[te+W+9]=s.y,T[te+W+10]=s.z,T[te+W+11]=z.itemSize===4?s.w:1)}}_={count:g,texture:P,size:new xt(D,N)},n.set(c,_),c.addEventListener("dispose",O)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(a,"morphTexture",u.morphTexture,t);else{let E=0;for(let v=0;v<h.length;v++)E+=h[v];const M=c.morphTargetsRelative?1:1-E;d.getUniforms().setValue(a,"morphTargetBaseInfluence",M),d.getUniforms().setValue(a,"morphTargetInfluences",h)}d.getUniforms().setValue(a,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(a,"morphTargetsTextureSize",_.size)}return{update:o}}function hA(a,e,t,n,s){let o=new WeakMap;function u(h){const p=s.render.frame,g=h.geometry,_=e.get(h,g);if(o.get(_)!==p&&(e.update(_),o.set(_,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,a.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const S=h.skeleton;o.get(S)!==p&&(S.update(),o.set(S,p))}return _}function c(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:u,dispose:c}}const pA={[hv]:"LINEAR_TONE_MAPPING",[pv]:"REINHARD_TONE_MAPPING",[mv]:"CINEON_TONE_MAPPING",[gv]:"ACES_FILMIC_TONE_MAPPING",[vv]:"AGX_TONE_MAPPING",[xv]:"NEUTRAL_TONE_MAPPING",[_v]:"CUSTOM_TONE_MAPPING"};function mA(a,e,t,n,s,o){const u=new fr(e,t,{type:a,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,d=null,h=null;const p=new ra;p.setAttribute("position",new Ur([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ur([0,2,0,0,2,0],2));const g=new rT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new xs(p,g),S=new Gv(-1,1,1,-1,0,1);let E=null,M=null,v=!1,y,w=null,L=[],R=!1;this.setSize=function(D,N){u.setSize(D,N),c!==null&&c.setSize(D,N),d!==null&&d.setSize(D,N);for(let T=0;T<L.length;T++){const P=L[T];P.setSize&&P.setSize(D,N)}},this.setEffects=function(D){L=D,R=L.length>0&&L[0].isRenderPass===!0;const N=u.width,T=u.height;L.length>0&&c===null&&(c=new fr(N,T,{type:hr,depthBuffer:!1,stencilBuffer:!1}),d=new fr(N,T,{type:hr,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&L.some(B=>B.needsDepthTexture===!0);P!==(u.depthTexture!==null)&&(P===!0&&h===null&&(h=new no(N,T),o===!0&&(h.format=fs,h.type=to)),u.dispose(),u.depthTexture=P?h:null,u.resolveDepthBuffer=P,u.storeMultisampledDepthBuffer=P);for(let B=0;B<L.length;B++){const O=L[B];O.setSize&&O.setSize(N,T),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(D,N){if(v||D.toneMapping===Nr&&L.length===0)return!1;if(w=N,N!==null){const T=N.width,P=N.height;(u.width!==T||u.height!==P)&&this.setSize(T,P)}return R===!1&&D.setRenderTarget(u),y=D.toneMapping,D.toneMapping=Nr,!0},this.hasRenderPass=function(){return R},this.end=function(D,N){D.toneMapping=y,v=!0;let T=u,P=c;for(let B=0;B<L.length;B++){const O=L[B];O.enabled!==!1&&(O.render(D,P,T,N),O.needsSwap!==!1&&(T=P,P=P===c?d:c))}if(E!==D.outputColorSpace||M!==D.toneMapping){E=D.outputColorSpace,M=D.toneMapping,g.defines={},_t.getTransfer(E)===Lt&&(g.defines.SRGB_TRANSFER="");const B=pA[M];B&&(g.defines[B]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=T.texture,D.setRenderTarget(w),D.render(_,S),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){u.dispose(),c!==null&&c.dispose(),d!==null&&d.dispose(),p.dispose(),g.dispose()}}const Yv=new Hn,$v=new no(1,1),Kv=new Bv(1),Zv=new Dv,Qv=new IE,Jv=new Ov,d0=[],h0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function ho(a,e,t){const n=a[0];if(n<=0||n>0)return a;const s=e*t;let o=d0[s];if(o===void 0&&(o=new Float32Array(s),d0[s]=o),e!==0){n.toArray(o,0);for(let u=1,c=0;u!==e;++u)c+=t,a[u].toArray(o,c)}return o}function xn(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Sn(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Vc(a,e){let t=h0[e];t===void 0&&(t=new Int32Array(e),h0[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function gA(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function _A(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2fv(this.addr,e),Sn(t,e)}}function vA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;a.uniform3fv(this.addr,e),Sn(t,e)}}function xA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4fv(this.addr,e),Sn(t,e)}}function SA(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,n))return;g0.set(n),a.uniformMatrix2fv(this.addr,!1,g0),Sn(t,n)}}function yA(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,n))return;m0.set(n),a.uniformMatrix3fv(this.addr,!1,m0),Sn(t,n)}}function MA(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,n))return;p0.set(n),a.uniformMatrix4fv(this.addr,!1,p0),Sn(t,n)}}function EA(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function TA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2iv(this.addr,e),Sn(t,e)}}function wA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3iv(this.addr,e),Sn(t,e)}}function AA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4iv(this.addr,e),Sn(t,e)}}function RA(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function CA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2uiv(this.addr,e),Sn(t,e)}}function PA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3uiv(this.addr,e),Sn(t,e)}}function bA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4uiv(this.addr,e),Sn(t,e)}}function Wc(a){return a.version===0&&(a.compareFunction=bv,a.needsUpdate=!0),a}function LA(a,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s);let o;this.type===a.SAMPLER_2D_SHADOW?o=Wc($v):o=Yv,t.setTexture2D(e||o,s)}function DA(a,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qv,s)}function NA(a,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s);let o;this.type===a.SAMPLER_CUBE_SHADOW?o=Wc(Kv):o=Jv,t.setTextureCube(e||o,s)}function IA(a,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(a.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zv,s)}function UA(a){switch(a){case 5126:return gA;case 35664:return _A;case 35665:return vA;case 35666:return xA;case 35674:return SA;case 35675:return yA;case 35676:return MA;case 5124:case 35670:return EA;case 35667:case 35671:return TA;case 35668:case 35672:return wA;case 35669:case 35673:return AA;case 5125:return RA;case 36294:return CA;case 36295:return PA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return LA;case 35679:case 36299:case 36307:return DA;case 35680:case 36300:case 36308:case 36293:return NA;case 36289:case 36303:case 36311:case 36292:return IA}}function FA(a,e){a.uniform1fv(this.addr,e)}function OA(a,e){const t=ho(e,this.size,2);a.uniform2fv(this.addr,t)}function BA(a,e){const t=ho(e,this.size,3);a.uniform3fv(this.addr,t)}function kA(a,e){const t=ho(e,this.size,4);a.uniform4fv(this.addr,t)}function zA(a,e){const t=ho(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function HA(a,e){const t=ho(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function GA(a,e){const t=ho(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function VA(a,e){a.uniform1iv(this.addr,e)}function WA(a,e){a.uniform2iv(this.addr,e)}function XA(a,e){a.uniform3iv(this.addr,e)}function qA(a,e){a.uniform4iv(this.addr,e)}function YA(a,e){a.uniform1uiv(this.addr,e)}function $A(a,e){a.uniform2uiv(this.addr,e)}function KA(a,e){a.uniform3uiv(this.addr,e)}function ZA(a,e){a.uniform4uiv(this.addr,e)}function QA(a,e,t){const n=this.cache,s=e.length,o=Vc(t,s);xn(n,o)||(a.uniform1iv(this.addr,o),Sn(n,o));let u;this.type===a.SAMPLER_2D_SHADOW?u=Wc($v):u=Yv;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||u,o[c])}function JA(a,e,t){const n=this.cache,s=e.length,o=Vc(t,s);xn(n,o)||(a.uniform1iv(this.addr,o),Sn(n,o));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||Qv,o[u])}function jA(a,e,t){const n=this.cache,s=e.length,o=Vc(t,s);xn(n,o)||(a.uniform1iv(this.addr,o),Sn(n,o));let u;this.type===a.SAMPLER_CUBE_SHADOW?u=Wc(Kv):u=Jv;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||u,o[c])}function eR(a,e,t){const n=this.cache,s=e.length,o=Vc(t,s);xn(n,o)||(a.uniform1iv(this.addr,o),Sn(n,o));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||Zv,o[u])}function tR(a){switch(a){case 5126:return FA;case 35664:return OA;case 35665:return BA;case 35666:return kA;case 35674:return zA;case 35675:return HA;case 35676:return GA;case 5124:case 35670:return VA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return qA;case 5125:return YA;case 36294:return $A;case 36295:return KA;case 36296:return ZA;case 35678:case 36198:case 36298:case 36306:case 35682:return QA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return jA;case 36289:case 36303:case 36311:case 36292:return eR}}class nR{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=UA(t.type)}}class iR{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tR(t.type)}}class rR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,u=s.length;o!==u;++o){const c=s[o];c.setValue(e,t[c.id],n)}}}const rh=/(\w+)(\])?(\[|\.)?/g;function _0(a,e){a.seq.push(e),a.map[e.id]=e}function sR(a,e,t){const n=a.name,s=n.length;for(rh.lastIndex=0;;){const o=rh.exec(n),u=rh.lastIndex;let c=o[1];const d=o[2]==="]",h=o[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===s){_0(t,h===void 0?new nR(c,a,e):new iR(c,a,e));break}else{let g=t.map[c];g===void 0&&(g=new rR(c),_0(t,g)),t=g}}}class gc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<n;++u){const c=e.getActiveUniform(t,u),d=e.getUniformLocation(t,c.name);sR(c,d,this)}const s=[],o=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(u):o.push(u);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,u=t.length;o!==u;++o){const c=t[o],d=n[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const u=e[s];u.id in t&&n.push(u)}return n}}function v0(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const aR=37297;let oR=0;function lR(a,e){const t=a.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let u=s;u<o;u++){const c=u+1;n.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return n.join(`
`)}const x0=new lt;function uR(a){_t._getMatrix(x0,_t.workingColorSpace,a);const e=`mat3( ${x0.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(a)){case wc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function S0(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),o=(a.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const u=/ERROR: 0:(\d+)/.exec(o);if(u){const c=parseInt(u[1]);return t.toUpperCase()+`

`+o+`

`+lR(a.getShaderSource(e),c)}else return o}function cR(a,e){const t=uR(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fR={[hv]:"Linear",[pv]:"Reinhard",[mv]:"Cineon",[gv]:"ACESFilmic",[vv]:"AgX",[xv]:"Neutral",[_v]:"Custom"};function dR(a,e){const t=fR[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lc=new ue;function hR(){_t.getLuminanceCoefficients(lc);const a=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pR(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function mR(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gR(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=a.getActiveAttrib(e,s),u=o.name;let c=1;o.type===a.FLOAT_MAT2&&(c=2),o.type===a.FLOAT_MAT3&&(c=3),o.type===a.FLOAT_MAT4&&(c=4),t[u]={type:o.type,location:a.getAttribLocation(e,u),locationSize:c}}return t}function rl(a){return a!==""}function y0(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function M0(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _R=/^[ \t]*#include +<([\w\d./]+)>/gm;function sp(a){return a.replace(_R,vR)}function vR(a,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sp(t)}const xR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(a){return a.replace(xR,SR)}function SR(a,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function T0(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const yR={[cc]:"SHADOWMAP_TYPE_PCF",[il]:"SHADOWMAP_TYPE_VSM"};function MR(a){return yR[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ER={[pl]:"ENVMAP_MODE_REFRACTION"};function TR(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":ER[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wR={[dv]:"ENVMAP_BLENDING_MULTIPLY",[uE]:"ENVMAP_BLENDING_MIX",[cE]:"ENVMAP_BLENDING_ADD"};function AR(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":wR[a.combine]||"ENVMAP_BLENDING_NONE"}function RR(a,e,t,n){const s=a.getContext(),o=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=MR(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=TR(t),g=AR(t),_=pR(t),S=mR(o),E=s.createProgram();let M,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(rl).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(rl).join(`
`),v.length>0&&(v+=`
`)):(M=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),v=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?dt.tonemapping_pars_fragment:"",t.toneMapping!==Nr?dR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,cR("linearToOutputTexel",t.outputColorSpace),hR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),u=sp(u),u=y0(u,t),u=M0(u,t),c=sp(c),c=y0(c,t),c=M0(c,t),u=E0(u),c=E0(c),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===k_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===k_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const w=y+M+u,L=y+v+c,R=v0(s,s.VERTEX_SHADER,w),D=v0(s,s.FRAGMENT_SHADER,L);s.attachShader(E,R),s.attachShader(E,D),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function N(O){if(a.debug.checkShaderErrors){const V=s.getProgramInfoLog(E)||"",Q=s.getShaderInfoLog(R)||"",ee=s.getShaderInfoLog(D)||"",z=V.trim(),te=Q.trim(),oe=ee.trim();let W=!0,Z=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(W=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,E,R,D);else{const Y=S0(s,R,"vertex"),K=S0(s,D,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+z+`
`+Y+`
`+K)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(te===""||oe==="")&&(Z=!1);Z&&(O.diagnostics={runnable:W,programLog:z,vertexShader:{log:te,prefix:M},fragmentShader:{log:oe,prefix:v}})}s.deleteShader(R),s.deleteShader(D),T=new gc(s,E),P=gR(s,E)}let T;this.getUniforms=function(){return T===void 0&&N(this),T};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(E,aR)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oR++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=R,this.fragmentShader=D,this}let CR=0;class PR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bR(e),t.set(e,n)),n}}class bR{constructor(e){this.id=CR++,this.code=e,this.usedTimes=0}}function LR(a){return a===ea||a===Mc||a===Ec}function DR(a,e,t,n,s,o){const u=new Nv,c=new PR,d=new Set,h=[],p=new Map,g=n.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return d.add(T),T===0?"uv":`uv${T}`}function E(T,P,B,O,V,Q){const ee=O.fog,z=V.geometry,te=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,W=e.get(T.envMap||te,oe),Z=_[T.type];let Y=n.precision;T.precision!==null&&(Y=n.getMaxPrecision(T.precision),Y!==T.precision&&ot("WebGLProgram.getParameters:",T.precision,"not supported, using",Y,"instead."));const K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,I=K!==void 0?K.length:0;let X=0;z.morphAttributes.position!==void 0&&(X=1),z.morphAttributes.normal!==void 0&&(X=2),z.morphAttributes.color!==void 0&&(X=3);let me,J,ge,Me;if(Z){const Fe=ar[Z];me=Fe.vertexShader,J=Fe.fragmentShader}else{me=T.vertexShader,J=T.fragmentShader;const Fe=c.getVertexShaderStage(T),gt=c.getFragmentShaderStage(T);c.update(T,Fe,gt),ge=Fe.id,Me=gt.id}const Ie=a.getRenderTarget(),_e=a.state.buffers.depth.getReversed(),ze=V.isInstancedMesh===!0,yt=V.isBatchedMesh===!0,je=!!T.map,Et=!!T.matcap,Tt=!!W,ft=Tt&&W.isPMREMTexture===!0,cn=!!T.aoMap,Jt=!!T.lightMap,yn=!!T.bumpMap&&T.wireframe===!1,Ot=!!T.normalMap,Kn=!!T.displacementMap,Ht=!!T.emissiveMap,pn=!!T.metalnessMap,Dn=!!T.roughnessMap,Vn=T.anisotropy>0,$=T.clearcoat>0,Wn=T.diffuseRoughness>0,It=T.dispersion>0,Dt=T.retroreflectivity>0,De=T.iridescence>0,jt=T.sheen>0,Je=T.transmission>0,nt=Vn&&!!T.anisotropyMap,U=$&&!!T.clearcoatMap,C=$&&!!T.clearcoatNormalMap,ie=$&&!!T.clearcoatRoughnessMap,ye=Wn&&!!T.diffuseRoughnessMap,pe=De&&!!T.iridescenceMap,Re=De&&!!T.iridescenceThicknessMap,be=jt&&!!T.sheenColorMap,fe=jt&&!!T.sheenRoughnessMap,de=!!T.specularMap,we=!!T.specularColorMap,k=!!T.specularIntensityMap,he=Je&&!!T.transmissionMap,ce=Je&&!!T.thicknessMap,Pe=!!T.gradientMap,Te=!!T.alphaMap,Ce=T.alphaTest>0,$e=!!T.alphaHash,ut=!!T.extensions;let Se=Nr;T.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Se=a.toneMapping);const Qe=ft?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,st={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:me,fragmentShader:J,defines:T.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:Y,batching:yt,batchingColor:yt&&V._colorsTexture!==null,instancing:ze,instancingColor:ze&&V.instanceColor!==null,instancingMorph:ze&&V.morphTexture!==null,outputColorSpace:Ie===null?a.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:je,matcap:Et,envMap:Tt,envMapMode:Tt&&W.mapping,envMapPMREM:ft,envMapMaxLod:ft?Qe.length-1:null,envMapSize:ft?Qe[0].width:null,aoMap:cn,lightMap:Jt,bumpMap:yn,normalMap:Ot,displacementMap:Kn,emissiveMap:Ht,normalMapObjectSpace:Ot&&T.normalMapType===hE,normalMapTangentSpace:Ot&&T.normalMapType===B_,packedNormalMap:Ot&&T.normalMapType===B_&&LR(T.normalMap.format),metalnessMap:pn,roughnessMap:Dn,anisotropy:Vn,anisotropyMap:nt,clearcoat:$,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:ie,diffuseRoughness:Wn,diffuseRoughnessMap:ye,dispersion:It,retroreflection:Dt,iridescence:De,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:jt,sheenColorMap:be,sheenRoughnessMap:fe,specularMap:de,specularColorMap:we,specularIntensityMap:k,transmission:Je,transmissionMap:he,thicknessMap:ce,gradientMap:Pe,opaque:T.transparent===!1&&T.blending===ol&&T.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:$e,combine:T.combine,mapUv:je&&S(T.map.channel),aoMapUv:cn&&S(T.aoMap.channel),lightMapUv:Jt&&S(T.lightMap.channel),bumpMapUv:yn&&S(T.bumpMap.channel),normalMapUv:Ot&&S(T.normalMap.channel),displacementMapUv:Kn&&S(T.displacementMap.channel),emissiveMapUv:Ht&&S(T.emissiveMap.channel),metalnessMapUv:pn&&S(T.metalnessMap.channel),roughnessMapUv:Dn&&S(T.roughnessMap.channel),anisotropyMapUv:nt&&S(T.anisotropyMap.channel),clearcoatMapUv:U&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:C&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&S(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&S(T.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:be&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:fe&&S(T.sheenRoughnessMap.channel),specularMapUv:de&&S(T.specularMap.channel),specularColorMapUv:we&&S(T.specularColorMap.channel),specularIntensityMapUv:k&&S(T.specularIntensityMap.channel),transmissionMapUv:he&&S(T.transmissionMap.channel),thicknessMapUv:ce&&S(T.thicknessMap.channel),alphaMapUv:Te&&S(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ot||Vn),vertexNormals:!!z.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(je||Te),fog:!!ee,useFog:T.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||z.attributes.normal===void 0&&Ot===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:_e,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:X,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:Q.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:a.shadowMap.enabled&&B.length>0,shadowMapType:a.shadowMap.type,toneMapping:Se,decodeVideoTexture:je&&T.map.isVideoTexture===!0&&_t.getTransfer(T.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ht&&T.emissiveMap.isVideoTexture===!0&&_t.getTransfer(T.emissiveMap.colorSpace)===Lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Lr,flipSided:T.side===ii,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ut&&T.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&T.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return st.vertexUv1s=d.has(1),st.vertexUv2s=d.has(2),st.vertexUv3s=d.has(3),d.clear(),st}function M(T){const P=[];if(T.shaderID?P.push(T.shaderID):(P.push(T.customVertexShaderID),P.push(T.customFragmentShaderID)),T.defines!==void 0)for(const B in T.defines)P.push(B),P.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(v(P,T),y(P,T),P.push(a.outputColorSpace)),P.push(T.customProgramCacheKey),P.join()}function v(T,P){T.push(P.precision),T.push(P.outputColorSpace),T.push(P.envMapMode),T.push(P.envMapPMREM),T.push(P.envMapMaxLod),T.push(P.envMapSize),T.push(P.mapUv),T.push(P.alphaMapUv),T.push(P.lightMapUv),T.push(P.aoMapUv),T.push(P.bumpMapUv),T.push(P.normalMapUv),T.push(P.displacementMapUv),T.push(P.emissiveMapUv),T.push(P.metalnessMapUv),T.push(P.roughnessMapUv),T.push(P.anisotropyMapUv),T.push(P.clearcoatMapUv),T.push(P.clearcoatNormalMapUv),T.push(P.clearcoatRoughnessMapUv),T.push(P.diffuseRoughnessMapUv),T.push(P.iridescenceMapUv),T.push(P.iridescenceThicknessMapUv),T.push(P.sheenColorMapUv),T.push(P.sheenRoughnessMapUv),T.push(P.specularMapUv),T.push(P.specularColorMapUv),T.push(P.specularIntensityMapUv),T.push(P.transmissionMapUv),T.push(P.thicknessMapUv),T.push(P.combine),T.push(P.fogExp2),T.push(P.sizeAttenuation),T.push(P.morphTargetsCount),T.push(P.numSunLights),T.push(P.numDirLights),T.push(P.numPointLights),T.push(P.numSpotLights),T.push(P.numSpotLightMaps),T.push(P.numHemiLights),T.push(P.numRectAreaLights),T.push(P.numSunLightShadows),T.push(P.numDirLightShadows),T.push(P.numPointLightShadows),T.push(P.numSpotLightShadows),T.push(P.numSpotLightShadowsWithMaps),T.push(P.numLightProbes),T.push(P.numLightProbeGrids),T.push(P.shadowMapType),T.push(P.toneMapping),T.push(P.numClippingPlanes),T.push(P.numClipIntersection),T.push(P.depthPacking)}function y(T,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.retroreflection&&u.enable(24),P.diffuseRoughness&&u.enable(25),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),T.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),T.push(u.mask)}function w(T){const P=_[T.type];let B;if(P){const O=ar[P];B=tT.clone(O.uniforms)}else B=T.uniforms;return B}function L(T,P){let B=p.get(P);return B!==void 0?++B.usedTimes:(B=new RR(a,P,T,s),h.push(B),p.set(P,B)),B}function R(T){if(--T.usedTimes===0){const P=h.indexOf(T);h[P]=h[h.length-1],h.pop(),p.delete(T.cacheKey),T.destroy()}}function D(T){c.remove(T)}function N(){c.dispose()}return{getParameters:E,getProgramCacheKey:M,getUniforms:w,acquireProgram:L,releaseProgram:R,releaseShaderCache:D,programs:h,dispose:N}}function NR(){let a=new WeakMap;function e(u){return a.has(u)}function t(u){let c=a.get(u);return c===void 0&&(c={},a.set(u,c)),c}function n(u){a.delete(u)}function s(u,c,d){a.get(u)[c]=d}function o(){a=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function IR(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function w0(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function A0(){const a=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function u(_){let S=0;return _.isInstancedMesh&&(S+=2),_.isSkinnedMesh&&(S+=1),S}function c(_,S,E,M,v,y){let w=a[e];return w===void 0?(w={id:_.id,object:_,geometry:S,material:E,materialVariant:u(_),groupOrder:M,renderOrder:_.renderOrder,z:v,group:y},a[e]=w):(w.id=_.id,w.object=_,w.geometry=S,w.material=E,w.materialVariant=u(_),w.groupOrder=M,w.renderOrder=_.renderOrder,w.z=v,w.group=y),e++,w}function d(_,S,E,M,v,y,w){w.reversedDepth===!0&&(v=-v);const L=c(_,S,E,M,v,y);E.transmission>0?n.push(L):E.transparent===!0?s.push(L):t.push(L)}function h(_,S,E,M,v,y){const w=c(_,S,E,M,v,y);E.transmission>0?n.unshift(w):E.transparent===!0?s.unshift(w):t.unshift(w)}function p(_,S){t.length>1&&t.sort(_||IR),n.length>1&&n.sort(S||w0),s.length>1&&s.sort(S||w0)}function g(){for(let _=e,S=a.length;_<S;_++){const E=a[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:d,unshift:h,finish:g,sort:p}}function UR(){let a=new WeakMap;function e(n,s){const o=a.get(n);let u;return o===void 0?(u=new A0,a.set(n,[u])):s>=o.length?(u=new A0,o.push(u)):u=o[s],u}function t(){a=new WeakMap}return{get:e,dispose:t}}function FR(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ue,color:new Pt};break;case"SpotLight":t={position:new ue,direction:new ue,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return a[e.id]=t,t}}}function OR(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let BR=0;function kR(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function zR(a){const e=new FR,t=OR(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ue);const s=new ue,o=new un,u=new un;function c(h){let p=0,g=0,_=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let S=0,E=0,M=0,v=0,y=0,w=0,L=0,R=0,D=0,N=0,T=0,P=0,B=0,O=0;h.sort(kR);for(let Q=0,ee=h.length;Q<ee;Q++){const z=h[Q],te=z.color,oe=z.intensity,W=z.distance;let Z=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ea?Z=z.shadow.map.texture:Z=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=te.r*oe,g+=te.g*oe,_+=te.b*oe;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(z.sh.coefficients[Y],oe);O++}else if(z.isSunLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,I=t.get(z);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[E]=I,n.sunShadowMap[E]=Z;const X=K.getViewportCount();for(let me=0;me<X;me++)n.sunShadowMatrix[M+me]=K.getMatrix(me),n.sunShadowCascade[M+me]=K._cascadeData[me];M+=X,E++}n.sun[S]=Y,S++}else if(z.isDirectionalLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,I=t.get(z);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.directionalShadow[v]=I,n.directionalShadowMap[v]=Z,n.directionalShadowMatrix[v]=z.shadow.matrix,D++}n.directional[v]=Y,v++}else if(z.isSpotLight){const Y=e.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(te).multiplyScalar(oe),Y.distance=W,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,n.spot[w]=Y;const K=z.shadow;if(z.map&&(n.spotLightMap[P]=z.map,P++,K.updateMatrices(z),z.castShadow&&B++),n.spotLightMatrix[w]=K.matrix,z.castShadow){const I=t.get(z);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.spotShadow[w]=I,n.spotShadowMap[w]=Z,T++}w++}else if(z.isRectAreaLight){const Y=e.get(z);Y.color.copy(te).multiplyScalar(oe),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),n.rectArea[L]=Y,L++}else if(z.isPointLight){const Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){const K=z.shadow,I=t.get(z);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,I.shadowCameraNear=K.camera.near,I.shadowCameraFar=K.camera.far,n.pointShadow[y]=I,n.pointShadowMap[y]=Z,n.pointShadowMatrix[y]=z.shadow.matrix,N++}n.point[y]=Y,y++}else if(z.isHemisphereLight){const Y=e.get(z);Y.skyColor.copy(z.color).multiplyScalar(oe),Y.groundColor.copy(z.groundColor).multiplyScalar(oe),n.hemi[R]=Y,R++}}L>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=_;const V=n.hash;(V.sunLength!==S||V.directionalLength!==v||V.pointLength!==y||V.spotLength!==w||V.rectAreaLength!==L||V.hemiLength!==R||V.numSunShadows!==E||V.numDirectionalShadows!==D||V.numPointShadows!==N||V.numSpotShadows!==T||V.numSpotMaps!==P||V.numLightProbes!==O)&&(n.sun.length=S,n.directional.length=v,n.spot.length=w,n.rectArea.length=L,n.point.length=y,n.hemi.length=R,n.sunShadow.length=E,n.sunShadowMap.length=E,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+P-B,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=O,V.sunLength=S,V.directionalLength=v,V.pointLength=y,V.spotLength=w,V.rectAreaLength=L,V.hemiLength=R,V.numSunShadows=E,V.numDirectionalShadows=D,V.numPointShadows=N,V.numSpotShadows=T,V.numSpotMaps=P,V.numLightProbes=O,n.version=BR++)}function d(h,p){let g=0,_=0,S=0,E=0,M=0,v=0;const y=p.matrixWorldInverse;for(let w=0,L=h.length;w<L;w++){const R=h[w];if(R.isSunLight){const D=n.sun[g];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(y),g++}else if(R.isDirectionalLight){const D=n.directional[_];D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),_++}else if(R.isSpotLight){const D=n.spot[E];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(y),E++}else if(R.isRectAreaLight){const D=n.rectArea[M];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(y),u.identity(),o.copy(R.matrixWorld),o.premultiply(y),u.extractRotation(o),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),M++}else if(R.isPointLight){const D=n.point[S];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(y),S++}else if(R.isHemisphereLight){const D=n.hemi[v];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(y),v++}}}return{setup:c,setupView:d,state:n}}function R0(a){const e=new zR(a),t=[],n=[],s=[];function o(g){p.camera=g,t.length=0,n.length=0,s.length=0}function u(g){g.isLightProbeGrid?s.push(g):t.push(g)}function c(g){n.push(g)}function d(){e.setup(t),s.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function h(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:d,setupLightsView:h,pushLight:u,pushShadow:c}}function HR(a){let e=new WeakMap;function t(s,o=0){const u=e.get(s);let c;return u===void 0?(c=new R0(a),e.set(s,[c])):o>=u.length?(c=new R0(a),u.push(c)):c=u[o],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const GR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,WR=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],XR=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],C0=new un,el=new ue,sh=new ue;function qR(a,e,t){let n=new Rc;const s=new xt,o=new xt,u=new nn,c=new sT,d=new aT,h={},p=t.maxTextureSize,g={[js]:ii,[ii]:js,[Lr]:Lr},_=new Ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:GR,fragmentShader:VR}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new ra;E.setAttribute("position",new $s(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xs(E,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let y=this.type;this.render=function(N,T,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;this.type===WM&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);const B=a.getRenderTarget(),O=a.getActiveCubeFace(),V=a.getActiveMipmapLevel(),Q=a.state;Q.setBlending($a),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ee=y!==this.type;ee&&T.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(te=>te.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,te=N.length;z<te;z++){const oe=N[z],W=oe.shadow;if(W===void 0){ot("WebGLShadowMap:",oe,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const Z=W.getFrameExtents();s.multiply(Z),o.copy(W.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/Z.x),s.x=o.x*Z.x,W.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/Z.y),s.y=o.y*Z.y,W.mapSize.y=o.y));const Y=a.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||ee===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===il){if(oe.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new fr(s.x,s.y,{format:ea,type:hr,minFilter:$n,magFilter:$n,generateMipmaps:!1}),W.map.texture.name=oe.name+".shadowMap",W.map.depthTexture=new no(s.x,s.y,lr),W.map.depthTexture.name=oe.name+".shadowMapDepth",W.map.depthTexture.format=vs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn}else oe.isPointLight?(W.map=new Lp(s.x),W.map.depthTexture=new Bv(s.x,dr)):(W.map=new fr(s.x,s.y),W.map.depthTexture=new no(s.x,s.y,dr)),W.map.depthTexture.name=oe.name+".shadowMap",W.map.depthTexture.format=vs,this.type===cc?(W.map.depthTexture.compareFunction=Y?Pv:Cv,W.map.depthTexture.minFilter=$n,W.map.depthTexture.magFilter=$n):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();oe.isPointLight!==!0&&W.updateMatrices(oe,P);const I=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:P.layers;for(let X=0;X<K;X++){const me=W.getCamera(X);if(oe.isPointLight){const J=W.camera,ge=W.matrix,Me=oe.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),el.setFromMatrixPosition(oe.matrixWorld),J.position.copy(el),sh.copy(J.position),sh.add(WR[X]),J.up.copy(XR[X]),J.lookAt(sh),J.updateMatrixWorld(),ge.makeTranslation(-el.x,-el.y,-el.z),C0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(C0,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)a.setRenderTarget(W.map,X),a.clear();else{X===0&&(a.setRenderTarget(W.map),a.clear());const J=W.getViewport(X);u.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),Q.viewport(u)}n=W.getFrustum(X),R(T,P,me,oe,I,this.type)}W.isPointLightShadow!==!0&&this.type===il&&w(W,P),W.needsUpdate=!1}y=this.type,v.needsUpdate=!1,a.setRenderTarget(B,O,V)};function w(N,T){const P=e.update(M);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null?N.mapPass=new fr(s.x,s.y,{format:ea,type:hr}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),_.uniforms.shadow_pass.value=N.map.depthTexture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,a.setRenderTarget(N.mapPass),a.clear(),a.renderBufferDirect(T,null,P,_,M,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value.set(N.map.width,N.map.height),S.uniforms.radius.value=N.radius,a.setRenderTarget(N.map),a.clear(),a.renderBufferDirect(T,null,P,S,M,null)}function L(N,T,P,B){let O=null;const V=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)O=V;else if(O=P.isPointLight===!0?d:c,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const Q=O.uuid,ee=T.uuid;let z=h[Q];z===void 0&&(z={},h[Q]=z);let te=z[ee];te===void 0&&(te=O.clone(),z[ee]=te,T.addEventListener("dispose",D)),O=te}if(O.visible=T.visible,O.wireframe=T.wireframe,B===il?O.side=T.shadowSide!==null?T.shadowSide:T.side:O.side=T.shadowSide!==null?T.shadowSide:g[T.side],O.alphaMap=T.alphaMap,O.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,O.map=T.map,O.clipShadows=T.clipShadows,O.clippingPlanes=T.clippingPlanes,O.clipIntersection=T.clipIntersection,O.displacementMap=T.displacementMap,O.displacementScale=T.displacementScale,O.displacementBias=T.displacementBias,O.wireframeLinewidth=T.wireframeLinewidth,O.linewidth=T.linewidth,P.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const Q=a.properties.get(O);Q.light=P}return O}function R(N,T,P,B,O,V){if(N.visible===!1)return;if(N.layers.test(O)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&V===il)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);const z=e.update(N),te=N.material;if(Array.isArray(te)){const oe=z.groups;for(let W=0,Z=oe.length;W<Z;W++){const Y=oe[W],K=te[Y.materialIndex];if(K&&K.visible){const I=L(N,K,B,V);N.onBeforeShadow(a,N,T,P,z,I,Y),a.renderBufferDirect(P,null,z,I,N,Y),N.onAfterShadow(a,N,T,P,z,I,Y)}}}else if(te.visible){const oe=L(N,te,B,V);N.onBeforeShadow(a,N,T,P,z,oe,null),a.renderBufferDirect(P,null,z,oe,N,null),N.onAfterShadow(a,N,T,P,z,oe,null)}}const ee=N.children;for(let z=0,te=ee.length;z<te;z++)R(ee[z],T,P,B,O,V)}function D(N){N.target.removeEventListener("dispose",D);for(const P in h){const B=h[P],O=N.target.uuid;O in B&&(B[O].dispose(),delete B[O])}}}function YR(a,e){function t(){let k=!1;const he=new nn;let ce=null;const Pe=new nn(0,0,0,0);return{setMask:function(Te){ce!==Te&&!k&&(a.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){k=Te},setClear:function(Te,Ce,$e,ut,Se){Se===!0&&(Te*=ut,Ce*=ut,$e*=ut),he.set(Te,Ce,$e,ut),Pe.equals(he)===!1&&(a.clearColor(Te,Ce,$e,ut),Pe.copy(he))},reset:function(){k=!1,ce=null,Pe.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,ce=null,Pe=null,Te=null;return{setReversed:function(Ce){if(he!==Ce){const $e=e.get("EXT_clip_control");Ce?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),he=Ce;const ut=Te;Te=null,this.setClear(ut)}},getReversed:function(){return he},setTest:function(Ce){Ce?_e(a.DEPTH_TEST):ze(a.DEPTH_TEST)},setMask:function(Ce){ce!==Ce&&!k&&(a.depthMask(Ce),ce=Ce)},setFunc:function(Ce){if(he&&(Ce=TE[Ce]),Pe!==Ce){switch(Ce){case vh:a.depthFunc(a.NEVER);break;case xh:a.depthFunc(a.ALWAYS);break;case Sh:a.depthFunc(a.LESS);break;case hl:a.depthFunc(a.LEQUAL);break;case yh:a.depthFunc(a.EQUAL);break;case Mh:a.depthFunc(a.GEQUAL);break;case Eh:a.depthFunc(a.GREATER);break;case Th:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Pe=Ce}},setLocked:function(Ce){k=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,he&&(Ce=1-Ce),a.clearDepth(Ce))},reset:function(){k=!1,ce=null,Pe=null,Te=null,he=!1}}}function s(){let k=!1,he=null,ce=null,Pe=null,Te=null,Ce=null,$e=null,ut=null,Se=null;return{setTest:function(Qe){k||(Qe?_e(a.STENCIL_TEST):ze(a.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!k&&(a.stencilMask(Qe),he=Qe)},setFunc:function(Qe,st,Fe){(ce!==Qe||Pe!==st||Te!==Fe)&&(a.stencilFunc(Qe,st,Fe),ce=Qe,Pe=st,Te=Fe)},setOp:function(Qe,st,Fe){(Ce!==Qe||$e!==st||ut!==Fe)&&(a.stencilOp(Qe,st,Fe),Ce=Qe,$e=st,ut=Fe)},setLocked:function(Qe){k=Qe},setClear:function(Qe){Se!==Qe&&(a.clearStencil(Qe),Se=Qe)},reset:function(){k=!1,he=null,ce=null,Pe=null,Te=null,Ce=null,$e=null,ut=null,Se=null}}}const o=new t,u=new n,c=new s;let d={};const h=new WeakMap;let p={},g={},_={},S=new WeakMap,E=[],M=null,v=!1,y=null,w=null,L=null,R=null,D=null,N=null,T=null,P=new Pt(0,0,0),B=0,O=!1,V=null,Q=null,ee=null,z=null,te=null;const oe=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const Y=a.getParameter(a.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=Z>=2);let K=null,I={};const X=a.getParameter(a.SCISSOR_BOX),me=a.getParameter(a.VIEWPORT),J=new nn().fromArray(X),ge=new nn().fromArray(me);function Me(k,he,ce,Pe){const Te=new Uint8Array(4),Ce=a.createTexture();a.bindTexture(k,Ce),a.texParameteri(k,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(k,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let $e=0;$e<ce;$e++)k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY?a.texImage3D(he,0,a.RGBA,1,1,Pe,0,a.RGBA,a.UNSIGNED_BYTE,Te):a.texImage2D(he+$e,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Te);return Ce}const Ie={};Ie[a.TEXTURE_2D]=Me(a.TEXTURE_2D,a.TEXTURE_2D,1),Ie[a.TEXTURE_CUBE_MAP]=Me(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[a.TEXTURE_2D_ARRAY]=Me(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Ie[a.TEXTURE_3D]=Me(a.TEXTURE_3D,a.TEXTURE_3D,1,1),o.setClear(0,0,0,1),u.setClear(1),c.setClear(0),_e(a.DEPTH_TEST),u.setFunc(hl),yn(!1),Ot(I_),_e(a.CULL_FACE),cn($a);function _e(k){p[k]!==!0&&(a.enable(k),p[k]=!0)}function ze(k){p[k]!==!1&&(a.disable(k),p[k]=!1)}function yt(k,he){return _[k]!==he?(a.bindFramebuffer(k,he),_[k]=he,k===a.DRAW_FRAMEBUFFER&&(_[a.FRAMEBUFFER]=he),k===a.FRAMEBUFFER&&(_[a.DRAW_FRAMEBUFFER]=he),!0):!1}function je(k,he){let ce=E,Pe=!1;if(k){ce=S.get(he),ce===void 0&&(ce=[],S.set(he,ce));const Te=k.textures;if(ce.length!==Te.length||ce[0]!==a.COLOR_ATTACHMENT0){for(let Ce=0,$e=Te.length;Ce<$e;Ce++)ce[Ce]=a.COLOR_ATTACHMENT0+Ce;ce.length=Te.length,Pe=!0}}else ce[0]!==a.BACK&&(ce[0]=a.BACK,Pe=!0);Pe&&a.drawBuffers(ce)}function Et(k){return M!==k?(a.useProgram(k),M=k,!0):!1}const Tt={[Xa]:a.FUNC_ADD,[qM]:a.FUNC_SUBTRACT,[YM]:a.FUNC_REVERSE_SUBTRACT};Tt[$M]=a.MIN,Tt[KM]=a.MAX;const ft={[ZM]:a.ZERO,[QM]:a.ONE,[JM]:a.SRC_COLOR,[cv]:a.SRC_ALPHA,[rE]:a.SRC_ALPHA_SATURATE,[nE]:a.DST_COLOR,[eE]:a.DST_ALPHA,[jM]:a.ONE_MINUS_SRC_COLOR,[fv]:a.ONE_MINUS_SRC_ALPHA,[iE]:a.ONE_MINUS_DST_COLOR,[tE]:a.ONE_MINUS_DST_ALPHA,[sE]:a.CONSTANT_COLOR,[aE]:a.ONE_MINUS_CONSTANT_COLOR,[oE]:a.CONSTANT_ALPHA,[lE]:a.ONE_MINUS_CONSTANT_ALPHA};function cn(k,he,ce,Pe,Te,Ce,$e,ut,Se,Qe){if(k===$a){v===!0&&(ze(a.BLEND),v=!1);return}if(v===!1&&(_e(a.BLEND),v=!0),k!==XM){if(k!==y||Qe!==O){if((w!==Xa||D!==Xa)&&(a.blendEquation(a.FUNC_ADD),w=Xa,D=Xa),Qe)switch(k){case ol:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case U_:a.blendFunc(a.ONE,a.ONE);break;case F_:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case O_:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Ct("WebGLState: Invalid blending: ",k);break}else switch(k){case ol:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case U_:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case F_:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O_:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",k);break}L=null,R=null,N=null,T=null,P.set(0,0,0),B=0,y=k,O=Qe}return}Te=Te||he,Ce=Ce||ce,$e=$e||Pe,(he!==w||Te!==D)&&(a.blendEquationSeparate(Tt[he],Tt[Te]),w=he,D=Te),(ce!==L||Pe!==R||Ce!==N||$e!==T)&&(a.blendFuncSeparate(ft[ce],ft[Pe],ft[Ce],ft[$e]),L=ce,R=Pe,N=Ce,T=$e),(ut.equals(P)===!1||Se!==B)&&(a.blendColor(ut.r,ut.g,ut.b,Se),P.copy(ut),B=Se),y=k,O=!1}function Jt(k,he){k.side===Lr?ze(a.CULL_FACE):_e(a.CULL_FACE);let ce=k.side===ii;he&&(ce=!ce),yn(ce),k.blending===ol&&k.transparent===!1?cn($a):cn(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),u.setFunc(k.depthFunc),u.setTest(k.depthTest),u.setMask(k.depthWrite),o.setMask(k.colorWrite);const Pe=k.stencilWrite;c.setTest(Pe),Pe&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?_e(a.SAMPLE_ALPHA_TO_COVERAGE):ze(a.SAMPLE_ALPHA_TO_COVERAGE)}function yn(k){V!==k&&(k?a.frontFace(a.CW):a.frontFace(a.CCW),V=k)}function Ot(k){k!==GM?(_e(a.CULL_FACE),k!==Q&&(k===I_?a.cullFace(a.BACK):k===VM?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ze(a.CULL_FACE),Q=k}function Kn(k){k!==ee&&(W&&a.lineWidth(k),ee=k)}function Ht(k,he,ce){k?(_e(a.POLYGON_OFFSET_FILL),(z!==he||te!==ce)&&(z=he,te=ce,u.getReversed()&&(he=-he,ce=-ce),a.polygonOffset(he,ce))):ze(a.POLYGON_OFFSET_FILL)}function pn(k){k?_e(a.SCISSOR_TEST):ze(a.SCISSOR_TEST)}function Dn(k){k===void 0&&(k=a.TEXTURE0+oe-1),K!==k&&(a.activeTexture(k),K=k)}function Vn(k,he,ce){ce===void 0&&(K===null?ce=a.TEXTURE0+oe-1:ce=K);let Pe=I[ce];Pe===void 0&&(Pe={type:void 0,texture:void 0},I[ce]=Pe),(Pe.type!==k||Pe.texture!==he)&&(K!==ce&&(a.activeTexture(ce),K=ce),a.bindTexture(k,he||Ie[k]),Pe.type=k,Pe.texture=he)}function $(){const k=I[K];k!==void 0&&k.type!==void 0&&(a.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Wn(){try{a.compressedTexImage2D(...arguments)}catch(k){Ct("WebGLState:",k)}}function It(){try{a.compressedTexImage3D(...arguments)}catch(k){Ct("WebGLState:",k)}}function Dt(){try{a.texSubImage2D(...arguments)}catch(k){Ct("WebGLState:",k)}}function De(){try{a.texSubImage3D(...arguments)}catch(k){Ct("WebGLState:",k)}}function jt(){try{a.compressedTexSubImage2D(...arguments)}catch(k){Ct("WebGLState:",k)}}function Je(){try{a.compressedTexSubImage3D(...arguments)}catch(k){Ct("WebGLState:",k)}}function nt(){try{a.texStorage2D(...arguments)}catch(k){Ct("WebGLState:",k)}}function U(){try{a.texStorage3D(...arguments)}catch(k){Ct("WebGLState:",k)}}function C(){try{a.texImage2D(...arguments)}catch(k){Ct("WebGLState:",k)}}function ie(){try{a.texImage3D(...arguments)}catch(k){Ct("WebGLState:",k)}}function ye(k){return g[k]!==void 0?g[k]:a.getParameter(k)}function pe(k,he){g[k]!==he&&(a.pixelStorei(k,he),g[k]=he)}function Re(k){J.equals(k)===!1&&(a.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function be(k){ge.equals(k)===!1&&(a.viewport(k.x,k.y,k.z,k.w),ge.copy(k))}function fe(k,he){let ce=h.get(he);ce===void 0&&(ce=new WeakMap,h.set(he,ce));let Pe=ce.get(k);Pe===void 0&&(Pe=a.getUniformBlockIndex(he,k.name),a.uniformBlockBinding(he,Pe,Pe),ce.set(k,Pe))}function de(k,he,ce){const Te=h.get(he).get(k);d[Te]!==ce&&(a.bindBufferBase(a.UNIFORM_BUFFER,Te,ce),d[Te]=ce)}function we(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),u.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),p={},g={},K=null,I={},_={},d={},S=new WeakMap,E=[],M=null,v=!1,y=null,w=null,L=null,R=null,D=null,N=null,T=null,P=new Pt(0,0,0),B=0,O=!1,V=null,Q=null,ee=null,z=null,te=null,J.set(0,0,a.canvas.width,a.canvas.height),ge.set(0,0,a.canvas.width,a.canvas.height),o.reset(),u.reset(),c.reset()}return{buffers:{color:o,depth:u,stencil:c},enable:_e,disable:ze,bindFramebuffer:yt,drawBuffers:je,useProgram:Et,setBlending:cn,setMaterial:Jt,setFlipSided:yn,setCullFace:Ot,setLineWidth:Kn,setPolygonOffset:Ht,setScissorTest:pn,activeTexture:Dn,bindTexture:Vn,unbindTexture:$,compressedTexImage2D:Wn,compressedTexImage3D:It,texImage2D:C,texImage3D:ie,pixelStorei:pe,getParameter:ye,updateUBOMapping:fe,uniformBlockBinding:de,texStorage2D:nt,texStorage3D:U,texSubImage2D:Dt,texSubImage3D:De,compressedTexSubImage2D:jt,compressedTexSubImage3D:Je,scissor:Re,viewport:be,reset:we}}function $R(a,e,t,n,s,o,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,p=new WeakMap,g=new Set;let _;const S=new WeakMap,E=new Set,M=new FinalizationRegistry(U=>E.delete(U));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,C){return v?new OffscreenCanvas(U,C):gl("canvas")}function w(U,C,ie){let ye=1;const pe=nt(U);if((pe.width>ie||pe.height>ie)&&(ye=ie/Math.max(pe.width,pe.height)),ye<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Re=Math.floor(ye*pe.width),be=Math.floor(ye*pe.height);_===void 0&&(_=y(Re,be));const fe=C?y(Re,be):_;return fe.width=Re,fe.height=be,fe.getContext("2d").drawImage(U,0,0,Re,be),ot("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+be+")."),fe}else return"data"in U&&ot("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function L(U){return U.generateMipmaps}function R(U){a.generateMipmap(U)}function D(U){return U.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?a.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function N(U,C,ie,ye,pe,Re=!1){if(U!==null){if(a[U]!==void 0)return a[U];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let be;ye&&(be=e.get("EXT_texture_norm16"),be||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=C;if(C===a.RED&&(ie===a.FLOAT&&(fe=a.R32F),ie===a.HALF_FLOAT&&(fe=a.R16F),ie===a.UNSIGNED_BYTE&&(fe=a.R8),ie===a.UNSIGNED_SHORT&&be&&(fe=be.R16_EXT),ie===a.SHORT&&be&&(fe=be.R16_SNORM_EXT)),C===a.RED_INTEGER&&(ie===a.UNSIGNED_BYTE&&(fe=a.R8UI),ie===a.UNSIGNED_SHORT&&(fe=a.R16UI),ie===a.UNSIGNED_INT&&(fe=a.R32UI),ie===a.BYTE&&(fe=a.R8I),ie===a.SHORT&&(fe=a.R16I),ie===a.INT&&(fe=a.R32I)),C===a.RG&&(ie===a.FLOAT&&(fe=a.RG32F),ie===a.HALF_FLOAT&&(fe=a.RG16F),ie===a.UNSIGNED_BYTE&&(fe=a.RG8),ie===a.UNSIGNED_SHORT&&be&&(fe=be.RG16_EXT),ie===a.SHORT&&be&&(fe=be.RG16_SNORM_EXT)),C===a.RG_INTEGER&&(ie===a.UNSIGNED_BYTE&&(fe=a.RG8UI),ie===a.UNSIGNED_SHORT&&(fe=a.RG16UI),ie===a.UNSIGNED_INT&&(fe=a.RG32UI),ie===a.BYTE&&(fe=a.RG8I),ie===a.SHORT&&(fe=a.RG16I),ie===a.INT&&(fe=a.RG32I)),C===a.RGB_INTEGER&&(ie===a.UNSIGNED_BYTE&&(fe=a.RGB8UI),ie===a.UNSIGNED_SHORT&&(fe=a.RGB16UI),ie===a.UNSIGNED_INT&&(fe=a.RGB32UI),ie===a.BYTE&&(fe=a.RGB8I),ie===a.SHORT&&(fe=a.RGB16I),ie===a.INT&&(fe=a.RGB32I)),C===a.RGBA_INTEGER&&(ie===a.UNSIGNED_BYTE&&(fe=a.RGBA8UI),ie===a.UNSIGNED_SHORT&&(fe=a.RGBA16UI),ie===a.UNSIGNED_INT&&(fe=a.RGBA32UI),ie===a.BYTE&&(fe=a.RGBA8I),ie===a.SHORT&&(fe=a.RGBA16I),ie===a.INT&&(fe=a.RGBA32I)),C===a.RGB&&(ie===a.UNSIGNED_SHORT&&be&&(fe=be.RGB16_EXT),ie===a.SHORT&&be&&(fe=be.RGB16_SNORM_EXT),ie===a.UNSIGNED_INT_5_9_9_9_REV&&(fe=a.RGB9_E5),ie===a.UNSIGNED_INT_10F_11F_11F_REV&&(fe=a.R11F_G11F_B10F)),C===a.RGBA){const de=Re?wc:_t.getTransfer(pe);ie===a.FLOAT&&(fe=a.RGBA32F),ie===a.HALF_FLOAT&&(fe=a.RGBA16F),ie===a.UNSIGNED_BYTE&&(fe=de===Lt?a.SRGB8_ALPHA8:a.RGBA8),ie===a.UNSIGNED_SHORT&&be&&(fe=be.RGBA16_EXT),ie===a.SHORT&&be&&(fe=be.RGBA16_SNORM_EXT),ie===a.UNSIGNED_SHORT_4_4_4_4&&(fe=a.RGBA4),ie===a.UNSIGNED_SHORT_5_5_5_1&&(fe=a.RGB5_A1)}return(fe===a.R16F||fe===a.R32F||fe===a.RG16F||fe===a.RG32F||fe===a.RGBA16F||fe===a.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function T(U,C){let ie;return U?C===null||C===dr||C===to?ie=a.DEPTH24_STENCIL8:C===lr?ie=a.DEPTH32F_STENCIL8:C===ml&&(ie=a.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===dr||C===to?ie=a.DEPTH_COMPONENT24:C===lr?ie=a.DEPTH_COMPONENT32F:C===ml&&(ie=a.DEPTH_COMPONENT16),ie}function P(U,C){return L(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==$n?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function B(U){const C=new WeakRef(U);n.get(U).__ref=C,E.add(C),M.register(U,C,C)}function O(U){const C=n.get(U).__ref;C!==void 0&&(E.delete(C),M.unregister(C))}function V(U){ee(U.target)}function Q(U){z(U.target)}function ee(U){U.removeEventListener("dispose",V),O(U),oe(U),U.isVideoTexture&&p.delete(U),U.isHTMLTexture&&g.delete(U)}function z(U){U.removeEventListener("dispose",Q),O(U),Z(U)}function te(){for(const U of E){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?z(C):ee(C))}E.clear(),g.clear()}function oe(U){const C=n.get(U);if(C.__webglInit===void 0)return;const ie=U.source,ye=S.get(ie);if(ye){const pe=ye[C.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&W(U),Object.keys(ye).length===0&&S.delete(ie)}n.remove(U)}function W(U){const C=n.get(U);a.deleteTexture(C.__webglTexture);const ie=U.source,ye=S.get(ie);delete ye[C.__cacheKey],u.memory.textures--}function Z(U){const C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const ie=U.depthTexture;if(ie&&ie.renderTarget===U&&ee(ie),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(C.__webglFramebuffer[pe]))for(let Re=0;Re<C.__webglFramebuffer[pe].length;Re++)a.deleteFramebuffer(C.__webglFramebuffer[pe][Re]);else a.deleteFramebuffer(C.__webglFramebuffer[pe]);C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer[pe])}else{if(Array.isArray(C.__webglFramebuffer))for(let pe=0;pe<C.__webglFramebuffer.length;pe++)a.deleteFramebuffer(C.__webglFramebuffer[pe]);else a.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&a.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pe=0;pe<C.__webglColorRenderbuffer.length;pe++)C.__webglColorRenderbuffer[pe]&&a.deleteRenderbuffer(C.__webglColorRenderbuffer[pe]);C.__webglDepthRenderbuffer&&a.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ye=U.textures;for(let pe=0,Re=ye.length;pe<Re;pe++){const be=n.get(ye[pe]);be.__webglTexture&&(a.deleteTexture(be.__webglTexture),u.memory.textures--),n.remove(ye[pe])}n.remove(U)}let Y=0;function K(){Y=0}function I(){return Y}function X(U){Y=U}function me(){const U=Y;return U>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,U}function J(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ge(U,C){const ie=n.get(U);if(U.isVideoTexture&&jt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ie.__version!==U.version){const ye=U.image;if(ye===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(ie,U,C);return}}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,ie.__webglTexture,a.TEXTURE0+C)}function Me(U,C){const ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){Jt(ie,U,C);return}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,ie.__webglTexture,a.TEXTURE0+C)}function Ie(U,C){const ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){Jt(ie,U,C);return}t.bindTexture(a.TEXTURE_3D,ie.__webglTexture,a.TEXTURE0+C)}function _e(U,C){const ie=n.get(U);if(U.version>0&&ie.__version!==U.version){yn(ie,U,C);return}t.bindTexture(a.TEXTURE_CUBE_MAP,ie.__webglTexture,a.TEXTURE0+C)}const ze={[wh]:a.REPEAT,[Dr]:a.CLAMP_TO_EDGE,[Ah]:a.MIRRORED_REPEAT},yt={[bn]:a.NEAREST,[fE]:a.NEAREST_MIPMAP_NEAREST,[zu]:a.NEAREST_MIPMAP_LINEAR,[$n]:a.LINEAR,[Nd]:a.LINEAR_MIPMAP_NEAREST,[cs]:a.LINEAR_MIPMAP_LINEAR},je={[mE]:a.NEVER,[bv]:a.ALWAYS,[gE]:a.LESS,[Cv]:a.LEQUAL,[_E]:a.EQUAL,[Pv]:a.GEQUAL,[vE]:a.GREATER,[xE]:a.NOTEQUAL};function Et(U,C){if(C.type===lr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===$n||C.magFilter===Nd||C.magFilter===zu||C.magFilter===cs||C.minFilter===$n||C.minFilter===Nd||C.minFilter===zu||C.minFilter===cs)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(U,a.TEXTURE_WRAP_S,ze[C.wrapS]),a.texParameteri(U,a.TEXTURE_WRAP_T,ze[C.wrapT]),(U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY)&&a.texParameteri(U,a.TEXTURE_WRAP_R,ze[C.wrapR]),a.texParameteri(U,a.TEXTURE_MAG_FILTER,yt[C.magFilter]),a.texParameteri(U,a.TEXTURE_MIN_FILTER,yt[C.minFilter]),C.compareFunction&&(a.texParameteri(U,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(U,a.TEXTURE_COMPARE_FUNC,je[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==zu&&C.minFilter!==cs||C.type===lr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");a.texParameterf(U,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(U,C){let ie=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",V),B(C));const ye=C.source;let pe=S.get(ye);pe===void 0&&(pe={},S.set(ye,pe));const Re=J(C);if(Re!==U.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:a.createTexture(),usedTimes:0},u.memory.textures++,ie=!0),pe[Re].usedTimes++;const be=pe[U.__cacheKey];be!==void 0&&(pe[U.__cacheKey].usedTimes--,be.usedTimes===0&&W(C)),U.__cacheKey=Re,U.__webglTexture=pe[Re].texture}return ie}function ft(U,C,ie){return Math.floor(Math.floor(U/ie)/C)}function cn(U,C,ie,ye){const Re=U.updateRanges;if(Re.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,C.width,C.height,ie,ye,C.data);else{Re.sort((k,he)=>k.start-he.start);let be=0;for(let k=1;k<Re.length;k++){const he=Re[be],ce=Re[k],Pe=he.start+he.count,Te=ft(ce.start,C.width,4),Ce=ft(he.start,C.width,4);ce.start<=Pe+1&&Te===Ce&&ft(ce.start+ce.count-1,C.width,4)===Te?he.count=Math.max(he.count,ce.start+ce.count-he.start):(++be,Re[be]=ce)}Re.length=be+1;const fe=t.getParameter(a.UNPACK_ROW_LENGTH),de=t.getParameter(a.UNPACK_SKIP_PIXELS),we=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,C.width);for(let k=0,he=Re.length;k<he;k++){const ce=Re[k],Pe=Math.floor(ce.start/4),Te=Math.ceil(ce.count/4),Ce=Pe%C.width,$e=Math.floor(Pe/C.width),ut=Te,Se=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(a.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(a.TEXTURE_2D,0,Ce,$e,ut,Se,ie,ye,C.data)}U.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,fe),t.pixelStorei(a.UNPACK_SKIP_PIXELS,de),t.pixelStorei(a.UNPACK_SKIP_ROWS,we)}}function Jt(U,C,ie){let ye=a.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ye=a.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ye=a.TEXTURE_3D);const pe=Tt(U,C),Re=C.source;t.bindTexture(ye,U.__webglTexture,a.TEXTURE0+ie);const be=n.get(Re);if(Re.version!==be.__version||pe===!0){if(t.activeTexture(a.TEXTURE0+ie),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Se=_t.getPrimaries(_t.workingColorSpace),Qe=C.colorSpace===ls?null:_t.getPrimaries(C.colorSpace),st=C.colorSpace===ls||Se===Qe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment);let de=w(C.image,!1,s.maxTextureSize);de=Je(C,de);const we=o.convert(C.format,C.colorSpace),k=o.convert(C.type);let he=N(C.internalFormat,we,k,C.normalized,C.colorSpace,C.isVideoTexture);Et(ye,C);let ce;const Pe=C.mipmaps,Te=C.isVideoTexture!==!0,Ce=be.__version===void 0||pe===!0,$e=Re.dataReady,ut=P(C,de);if(C.isDepthTexture)he=T(C.format===fs,C.type),Ce&&(Te?t.texStorage2D(a.TEXTURE_2D,1,he,de.width,de.height):t.texImage2D(a.TEXTURE_2D,0,he,de.width,de.height,0,we,k,null));else if(C.isDataTexture)if(Pe.length>0){Te&&Ce&&t.texStorage2D(a.TEXTURE_2D,ut,he,Pe[0].width,Pe[0].height);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ce=Pe[Se],Te?$e&&t.texSubImage2D(a.TEXTURE_2D,Se,0,0,ce.width,ce.height,we,k,ce.data):t.texImage2D(a.TEXTURE_2D,Se,he,ce.width,ce.height,0,we,k,ce.data);C.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(a.TEXTURE_2D,ut,he,de.width,de.height),$e&&cn(C,de,we,k)):t.texImage2D(a.TEXTURE_2D,0,he,de.width,de.height,0,we,k,de.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ut,he,Pe[0].width,Pe[0].height,de.depth);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)if(ce=Pe[Se],C.format!==ur)if(we!==null)if(Te){if($e)if(C.layerUpdates.size>0){const st=o0(ce.width,ce.height,C.format,C.type);for(const Fe of C.layerUpdates){const gt=ce.data.subarray(Fe*st/ce.data.BYTES_PER_ELEMENT,(Fe+1)*st/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,Fe,ce.width,ce.height,1,we,gt)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,ce.width,ce.height,de.depth,we,ce.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Se,he,ce.width,ce.height,de.depth,0,ce.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$e&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,ce.width,ce.height,de.depth,we,k,ce.data):t.texImage3D(a.TEXTURE_2D_ARRAY,Se,he,ce.width,ce.height,de.depth,0,we,k,ce.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(a.TEXTURE_2D,ut,he,Pe[0].width,Pe[0].height);for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ce=Pe[Se],C.format!==ur?we!==null?Te?$e&&t.compressedTexSubImage2D(a.TEXTURE_2D,Se,0,0,ce.width,ce.height,we,ce.data):t.compressedTexImage2D(a.TEXTURE_2D,Se,he,ce.width,ce.height,0,ce.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$e&&t.texSubImage2D(a.TEXTURE_2D,Se,0,0,ce.width,ce.height,we,k,ce.data):t.texImage2D(a.TEXTURE_2D,Se,he,ce.width,ce.height,0,we,k,ce.data)}else if(C.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(a.TEXTURE_2D_ARRAY,ut,he,de.width,de.height,de.depth),$e)if(C.layerUpdates.size>0){const Se=o0(de.width,de.height,C.format,C.type);for(const Qe of C.layerUpdates){const st=de.data.subarray(Qe*Se/de.data.BYTES_PER_ELEMENT,(Qe+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Qe,de.width,de.height,1,we,k,st)}C.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,we,k,de.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,he,de.width,de.height,de.depth,0,we,k,de.data);else if(C.isData3DTexture)Te?(Ce&&t.texStorage3D(a.TEXTURE_3D,ut,he,de.width,de.height,de.depth),$e&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,we,k,de.data)):t.texImage3D(a.TEXTURE_3D,0,he,de.width,de.height,de.depth,0,we,k,de.data);else if(C.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(a.TEXTURE_2D,ut,he,de.width,de.height);else{let Se=de.width,Qe=de.height;for(let st=0;st<ut;st++)t.texImage2D(a.TEXTURE_2D,st,he,Se,Qe,0,we,k,null),Se>>=1,Qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in a){const Se=a.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),de.parentNode!==Se){Se.appendChild(de),g.add(C),Se.onpaint=Qe=>{const st=Qe.changedElements;for(const Fe of g)st.includes(Fe.image)&&(Fe.needsUpdate=!0)},Se.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,de);else{const st=a.RGBA,Fe=a.RGBA,gt=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,st,Fe,gt,de)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&Ce){const Se=nt(Pe[0]);t.texStorage2D(a.TEXTURE_2D,ut,he,Se.width,Se.height)}for(let Se=0,Qe=Pe.length;Se<Qe;Se++)ce=Pe[Se],Te?$e&&t.texSubImage2D(a.TEXTURE_2D,Se,0,0,we,k,ce):t.texImage2D(a.TEXTURE_2D,Se,he,we,k,ce);C.generateMipmaps=!1}else if(Te){if(Ce){const Se=nt(de);t.texStorage2D(a.TEXTURE_2D,ut,he,Se.width,Se.height)}$e&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,we,k,de)}else t.texImage2D(a.TEXTURE_2D,0,he,we,k,de);L(C)&&C.mipmapsAutoUpdate===!0&&R(ye),be.__version=Re.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function yn(U,C,ie){if(C.image.length!==6)return;const ye=Tt(U,C),pe=C.source;t.bindTexture(a.TEXTURE_CUBE_MAP,U.__webglTexture,a.TEXTURE0+ie);const Re=n.get(pe);if(pe.version!==Re.__version||ye===!0){t.activeTexture(a.TEXTURE0+ie);const be=_t.getPrimaries(_t.workingColorSpace),fe=C.colorSpace===ls?null:_t.getPrimaries(C.colorSpace),de=C.colorSpace===ls||be===fe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const we=C.isCompressedTexture||C.image[0].isCompressedTexture,k=C.image[0]&&C.image[0].isDataTexture,he=[];for(let Fe=0;Fe<6;Fe++)!we&&!k?he[Fe]=w(C.image[Fe],!0,s.maxCubemapSize):he[Fe]=k?C.image[Fe].image:C.image[Fe],he[Fe]=Je(C,he[Fe]);const ce=he[0],Pe=o.convert(C.format,C.colorSpace),Te=o.convert(C.type);let Ce=N(C.internalFormat,Pe,Te,C.normalized,C.colorSpace);const $e=C.isVideoTexture!==!0,ut=Re.__version===void 0||ye===!0,Se=pe.dataReady;let Qe=P(C,ce);Et(a.TEXTURE_CUBE_MAP,C);let st;if(C.isDepthTexture){if(Ce=T(C.format===fs,C.type),ut)if($e)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,Ce,ce.width,ce.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,ce.width,ce.height,0,Pe,Te,null)}else if(we){$e&&ut&&t.texStorage2D(a.TEXTURE_CUBE_MAP,Qe,Ce,ce.width,ce.height);for(let Fe=0;Fe<6;Fe++){st=he[Fe].mipmaps;for(let gt=0;gt<st.length;gt++){const qt=st[gt];C.format!==ur?Pe!==null?$e?Se&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,0,0,qt.width,qt.height,Pe,qt.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,Ce,qt.width,qt.height,0,qt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Se&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,0,0,qt.width,qt.height,Pe,Te,qt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,Ce,qt.width,qt.height,0,Pe,Te,qt.data)}}}else{if(st=C.mipmaps,$e&&ut){st.length>0&&Qe++;const Fe=nt(he[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,Qe,Ce,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(k){$e?Se&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,he[Fe].width,he[Fe].height,Pe,Te,he[Fe].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,he[Fe].width,he[Fe].height,0,Pe,Te,he[Fe].data);for(let gt=0;gt<st.length;gt++){const ui=st[gt].image[Fe].image;$e?Se&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,0,0,ui.width,ui.height,Pe,Te,ui.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,Ce,ui.width,ui.height,0,Pe,Te,ui.data)}}else{$e?Se&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Pe,Te,he[Fe]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,Pe,Te,he[Fe]);for(let gt=0;gt<st.length;gt++){const qt=st[gt];$e?Se&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,0,0,Pe,Te,qt.image[Fe]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,Ce,Pe,Te,qt.image[Fe])}}}L(C)&&C.mipmapsAutoUpdate===!0&&R(a.TEXTURE_CUBE_MAP),Re.__version=pe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ot(U,C,ie,ye,pe,Re){const be=o.convert(ie.format,ie.colorSpace),fe=o.convert(ie.type),de=N(ie.internalFormat,be,fe,ie.normalized,ie.colorSpace),we=n.get(C),k=n.get(ie);if(k.__renderTarget=C,!we.__hasExternalTextures){const he=Math.max(1,C.width>>Re),ce=Math.max(1,C.height>>Re);pe===a.TEXTURE_3D||pe===a.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,de,he,ce,C.depth,0,be,fe,null):t.texImage2D(pe,Re,de,he,ce,0,be,fe,null)}t.bindFramebuffer(a.FRAMEBUFFER,U),De(C)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ye,pe,k.__webglTexture,0,Dt(C)):(pe===a.TEXTURE_2D||pe>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ye,pe,k.__webglTexture,Re),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Kn(U,C,ie){if(a.bindRenderbuffer(a.RENDERBUFFER,U),C.depthBuffer){const ye=C.depthTexture,pe=ye&&ye.isDepthTexture?ye.type:null,Re=T(C.stencilBuffer,pe),be=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;De(C)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Dt(C),Re,C.width,C.height):ie?a.renderbufferStorageMultisample(a.RENDERBUFFER,Dt(C),Re,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,Re,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,U)}else{const ye=C.textures;for(let pe=0;pe<ye.length;pe++){const Re=ye[pe],be=o.convert(Re.format,Re.colorSpace),fe=o.convert(Re.type),de=N(Re.internalFormat,be,fe,Re.normalized,Re.colorSpace);De(C)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Dt(C),de,C.width,C.height):ie?a.renderbufferStorageMultisample(a.RENDERBUFFER,Dt(C),de,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,de,C.width,C.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ht(U,C,ie){const ye=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(C.depthTexture);pe.__renderTarget=C;const Re=ye?C.depthTexture.image[0]:C.depthTexture.image;(!pe.__webglTexture||Re.width!==C.width||Re.height!==C.height)&&(Re.width=C.width,Re.height=C.height,C.depthTexture.needsUpdate=!0),ye?_e(C.depthTexture,0):ge(C.depthTexture,0);const be=pe.__webglTexture,fe=Dt(C),de=ye?a.TEXTURE_CUBE_MAP_POSITIVE_X+ie:a.TEXTURE_2D,we=C.depthTexture.format===fs?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(C.depthTexture.format===vs)De(C)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,we,de,be,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,we,de,be,0);else if(C.depthTexture.format===fs)De(C)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,we,de,be,0,fe):a.framebufferTexture2D(a.FRAMEBUFFER,we,de,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(U){const C=n.get(U),ie=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const ye=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ye){const pe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ye.removeEventListener("dispose",pe)};ye.addEventListener("dispose",pe),C.__depthDisposeCallback=pe}C.__boundDepthTexture=ye}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(ie)for(let ye=0;ye<6;ye++)Ht(C.__webglFramebuffer[ye],U,ye);else U.texture.mipmaps.length>0?Ht(C.__webglFramebuffer[0],U,0):Ht(C.__webglFramebuffer,U,0);else if(ie){C.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer[ye]),C.__webglDepthbuffer[ye]===void 0)C.__webglDepthbuffer[ye]=a.createRenderbuffer(),Kn(C.__webglDepthbuffer[ye],U,!1);else{const pe=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Re=C.__webglDepthbuffer[ye];a.bindRenderbuffer(a.RENDERBUFFER,Re),a.framebufferRenderbuffer(a.FRAMEBUFFER,pe,a.RENDERBUFFER,Re)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=a.createRenderbuffer(),Kn(C.__webglDepthbuffer,U,!1);else{const pe=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Re=C.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Re),a.framebufferRenderbuffer(a.FRAMEBUFFER,pe,a.RENDERBUFFER,Re)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Dn(U,C,ie){const ye=n.get(U);C!==void 0&&Ot(ye.__webglFramebuffer,U,U.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ie!==void 0&&pn(U)}function Vn(U){const C=U.texture,ie=n.get(U),ye=n.get(C);U.addEventListener("dispose",Q),B(U);const pe=U.textures,Re=U.isWebGLCubeRenderTarget===!0,be=pe.length>1;if(be||(ye.__webglTexture===void 0&&(ye.__webglTexture=a.createTexture()),ye.__version=C.version,u.memory.textures++),Re){ie.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0){ie.__webglFramebuffer[fe]=[];for(let de=0;de<C.mipmaps.length;de++)ie.__webglFramebuffer[fe][de]=a.createFramebuffer()}else ie.__webglFramebuffer[fe]=a.createFramebuffer()}else{if(C.mipmaps.length>0){ie.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)ie.__webglFramebuffer[fe]=a.createFramebuffer()}else ie.__webglFramebuffer=a.createFramebuffer();if(be)for(let fe=0,de=pe.length;fe<de;fe++){const we=n.get(pe[fe]);we.__webglTexture===void 0&&(we.__webglTexture=a.createTexture(),u.memory.textures++)}if(U.samples>0&&De(U)===!1){ie.__webglMultisampledFramebuffer=a.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const de=pe[fe];ie.__webglColorRenderbuffer[fe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ie.__webglColorRenderbuffer[fe]);const we=o.convert(de.format,de.colorSpace),k=o.convert(de.type),he=N(de.internalFormat,we,k,de.normalized,de.colorSpace,U.isXRRenderTarget===!0),ce=Dt(U);a.renderbufferStorageMultisample(a.RENDERBUFFER,ce,he,U.width,U.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+fe,a.RENDERBUFFER,ie.__webglColorRenderbuffer[fe])}a.bindRenderbuffer(a.RENDERBUFFER,null),U.depthBuffer&&(ie.__webglDepthRenderbuffer=a.createRenderbuffer(),Kn(ie.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Re){t.bindTexture(a.TEXTURE_CUBE_MAP,ye.__webglTexture),Et(a.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps.length>0)for(let de=0;de<C.mipmaps.length;de++)Ot(ie.__webglFramebuffer[fe][de],U,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else Ot(ie.__webglFramebuffer[fe],U,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);L(C)?R(a.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(be){for(let fe=0,de=pe.length;fe<de;fe++){const we=pe[fe],k=n.get(we);let he=a.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(he,k.__webglTexture),Et(he,we),Ot(ie.__webglFramebuffer,U,we,a.COLOR_ATTACHMENT0+fe,he,0),L(we)&&R(he)}t.unbindTexture()}else{let fe=a.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,ye.__webglTexture),Et(fe,C),C.mipmaps.length>0)for(let de=0;de<C.mipmaps.length;de++)Ot(ie.__webglFramebuffer[de],U,C,a.COLOR_ATTACHMENT0,fe,de);else Ot(ie.__webglFramebuffer,U,C,a.COLOR_ATTACHMENT0,fe,0);L(C)?R(fe):C.mipmaps.length>0&&a.texParameteri(fe,a.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&pn(U)}function $(U){const C=U.textures;for(let ie=0,ye=C.length;ie<ye;ie++){const pe=C[ie];if(L(pe)&&pe.mipmapsAutoUpdate===!0){const Re=D(U),be=n.get(pe).__webglTexture;t.bindTexture(Re,be),R(Re),t.unbindTexture()}}}const Wn=[];function It(U){if(U.samples>0){if(De(U)===!1){const C=U.textures,ie=U.width,ye=U.height;let pe=a.COLOR_BUFFER_BIT;const Re=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,be=n.get(U),fe=C.length>1;if(fe)for(let we=0;we<C.length;we++)t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let we=0;we<C.length;we++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=a.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=a.STENCIL_BUFFER_BIT)),fe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,be.__webglColorRenderbuffer[we]);const k=n.get(C[we]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k,0)}a.blitFramebuffer(0,0,ie,ye,0,0,ie,ye,pe,a.NEAREST),d===!0&&(Wn.length=0,Wn.push(a.COLOR_ATTACHMENT0+we),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Wn.push(Re),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),fe)for(let we=0;we<C.length;we++){t.bindFramebuffer(a.FRAMEBUFFER,be.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,be.__webglColorRenderbuffer[we]);const k=n.get(C[we]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,be.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,k,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&d){const C=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[C])}}}function Dt(U){return Math.min(s.maxSamples,U.samples)}function De(U){const C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function jt(U){const C=u.render.frame;p.get(U)!==C&&(p.set(U,C),U.update())}function Je(U,C){const ie=U.colorSpace,ye=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ie!==Tc&&ie!==ls&&(_t.getTransfer(ie)===Lt?(ye!==ur||pe!==Ni)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",ie)),C}function nt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=me,this.resetTextureUnits=K,this.getTextureUnits=I,this.setTextureUnits=X,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Ie,this.setTextureCube=_e,this.rebindTextures=Dn,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=De,this.dispose=te}function KR(a,e){function t(n,s=ls){let o;const u=_t.getTransfer(s);if(n===Ni)return a.UNSIGNED_BYTE;if(n===yp)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Mp)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Ev)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Tv)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===yv)return a.BYTE;if(n===Mv)return a.SHORT;if(n===ml)return a.UNSIGNED_SHORT;if(n===Sp)return a.INT;if(n===dr)return a.UNSIGNED_INT;if(n===lr)return a.FLOAT;if(n===hr)return a.HALF_FLOAT;if(n===wv)return a.ALPHA;if(n===Av)return a.RGB;if(n===ur)return a.RGBA;if(n===vs)return a.DEPTH_COMPONENT;if(n===fs)return a.DEPTH_STENCIL;if(n===Rv)return a.RED;if(n===Ep)return a.RED_INTEGER;if(n===ea)return a.RG;if(n===Tp)return a.RG_INTEGER;if(n===wp)return a.RGBA_INTEGER;if(n===fc||n===dc||n===hc||n===pc)if(u===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rh||n===Ch||n===Ph||n===bh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Rh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ch)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ph)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Dh||n===Nh||n===Ih||n===Uh||n===Mc||n===Fh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Lh||n===Dh)return u===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Nh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ih)return o.COMPRESSED_R11_EAC;if(n===Uh)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Mc)return o.COMPRESSED_RG11_EAC;if(n===Fh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oh||n===Bh||n===kh||n===zh||n===Hh||n===Gh||n===Vh||n===Wh||n===Xh||n===qh||n===Yh||n===$h||n===Kh||n===Zh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Oh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$h)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zh)return u===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qh||n===Jh||n===jh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Qh)return u===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ep||n===tp||n===Ec||n===np)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ep)return o.COMPRESSED_RED_RGTC1_EXT;if(n===tp)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===np)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const ZR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class JR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ss({vertexShader:ZR,fragmentShader:QR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new Ll(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jR extends ia{constructor(e,t){super();const n=this;let s=null,o=1,u=null,c="local-floor",d=1,h=null,p=null,g=null,_=null,S=null,E=null;const M=typeof XRWebGLBinding<"u",v=new JR,y={},w=t.getContextAttributes();let L=null,R=null;const D=[],N=[],T=new xt;let P=null,B=null;const O=new sr;O.viewport=new nn;const V=new sr;V.viewport=new nn;const Q=[O,V],ee=new fT;let z=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=D[J];return ge===void 0&&(ge=new Gd,D[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=D[J];return ge===void 0&&(ge=new Gd,D[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=D[J];return ge===void 0&&(ge=new Gd,D[J]=ge),ge.getHandSpace()};function oe(J){const ge=N.indexOf(J.inputSource);if(ge===-1)return;const Me=D[ge];Me!==void 0&&(Me.update(J.inputSource,J.frame,h||u),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<D.length;J++){const ge=N[J];ge!==null&&(N[J]=null,D[J].disconnect(ge))}z=null,te=null,v.reset();for(const J in y)delete y[J];if(e.setRenderTarget(L),S=null,_=null,g=null,s=null,R=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),B!==null){const J=B.camera;J.fov=B.fov,J.zoom=B.zoom,J.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ie=null,_e=null;w.depth&&(_e=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=w.stencil?fs:vs,Ie=w.stencil?to:dr);const ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:o};g=this.getBinding(),_=g.createProjectionLayer(ze),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),R=new fr(_.textureWidth,_.textureHeight,{format:ur,type:Ni,depthTexture:new no(_.textureWidth,_.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};S=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),R=new fr(S.framebufferWidth,S.framebufferHeight,{format:ur,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await s.requestReferenceSpace(c),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let ge=0;ge<J.removed.length;ge++){const Me=J.removed[ge],Ie=N.indexOf(Me);Ie>=0&&(N[Ie]=null,D[Ie].disconnect(Me))}for(let ge=0;ge<J.added.length;ge++){const Me=J.added[ge];let Ie=N.indexOf(Me);if(Ie===-1){for(let ze=0;ze<D.length;ze++)if(ze>=N.length){N.push(Me),Ie=ze;break}else if(N[ze]===null){N[ze]=Me,Ie=ze;break}if(Ie===-1)break}const _e=D[Ie];_e&&_e.connect(Me)}}function Y(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,Me=J.far;v.texture!==null&&(v.depthNear>0&&(ge=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),ee.near=V.near=O.near=ge,ee.far=V.far=O.far=Me,(z!==ee.near||te!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),z=ee.near,te=ee.far),ee.layers.mask=J.layers.mask|6,O.layers.mask=ee.layers.mask&-5,V.layers.mask=ee.layers.mask&-3;const Ie=J.parent,_e=ee.cameras;Y(ee,Ie);for(let ze=0;ze<_e.length;ze++)Y(_e[ze],Ie);ee.projectionMatrix.copy(O.projectionMatrix),ee.projectionMatrixInverse.copy(O.projectionMatrixInverse),B===null&&J.isPerspectiveCamera&&(B={camera:J,fov:J.fov,zoom:J.zoom}),K(J,ee,Ie)};function K(J,ge,Me){Me===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ip*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(_===null&&S===null))return d},this.setFoveation=function(J){d=J,_!==null&&(_.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ee)},this.getCameraTexture=function(J){return y[J]};let I=null;function X(J,ge){if(p=ge.getViewerPose(h||u),E=ge,p!==null){const Me=p.views;S!==null&&(e.setRenderTargetFramebuffer(R,S.framebuffer),e.setRenderTarget(R));let Ie=!1;Me.length!==ee.cameras.length&&(ee.cameras.length=0,Ie=!0);for(let je=0;je<Me.length;je++){const Et=Me[je];let Tt=null;if(S!==null)Tt=S.getViewport(Et);else{const cn=g.getViewSubImage(_,Et);Tt=cn.viewport,je===0&&(e.setRenderTargetTextures(R,cn.colorTexture,cn.depthStencilTexture),e.setRenderTarget(R))}let ft=Q[je];ft===void 0&&(ft=new sr,ft.layers.enable(je),ft.viewport=new nn,Q[je]=ft),ft.matrix.fromArray(Et.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Et.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),je===0&&(ee.matrix.copy(ft.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),Ie===!0&&ee.cameras.push(ft)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){g=n.getBinding();const je=g.getDepthInformation(Me[0]);je&&je.isValid&&je.texture&&v.init(je,s.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),g=n.getBinding();for(let je=0;je<Me.length;je++){const Et=Me[je].camera;if(Et){let Tt=y[Et];Tt||(Tt=new kv,y[Et]=Tt);const ft=g.getCameraImage(Et);Tt.sourceTexture=ft}}}}for(let Me=0;Me<D.length;Me++){const Ie=N[Me],_e=D[Me];Ie!==null&&_e!==void 0&&_e.update(Ie,ge,h||u)}I&&I(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),E=null}const me=new Vv;me.setAnimationLoop(X),this.setAnimationLoop=function(J){I=J},this.dispose=function(){}}}const eC=new un,jv=new lt;jv.set(-1,0,0,0,1,0,0,0,1);function tC(a,e){function t(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function n(v,y){y.color.getRGB(v.fogColor.value,zv(a)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function s(v,y,w,L,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(v,y):y.isMeshLambertMaterial?(o(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(v,y),g(v,y)):y.isMeshPhongMaterial?(o(v,y),p(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(v,y),_(v,y),y.isMeshPhysicalMaterial&&S(v,y,R)):y.isMeshMatcapMaterial?(o(v,y),E(v,y)):y.isMeshDepthMaterial?o(v,y):y.isMeshDistanceMaterial?(o(v,y),M(v,y)):y.isMeshNormalMaterial?o(v,y):y.isLineBasicMaterial?(u(v,y),y.isLineDashedMaterial&&c(v,y)):y.isPointsMaterial?d(v,y,w,L):y.isSpriteMaterial?h(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,t(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,t(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===ii&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,t(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===ii&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,t(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,t(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);const w=e.get(y),L=w.envMap,R=w.envMapRotation;L&&(v.envMap.value=L,v.envMapRotation.value.setFromMatrix4(eC.makeRotationFromEuler(R)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jv),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,v.aoMapTransform))}function u(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,t(y.map,v.mapTransform))}function c(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function d(v,y,w,L){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*w,v.scale.value=L*.5,y.map&&(v.map.value=y.map,t(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function h(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,t(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,t(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function p(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function g(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function _(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function S(v,y,w){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ii&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,y){y.matcap&&(v.matcap.value=y.matcap)}function M(v,y){const w=e.get(y).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nC(a,e,t,n){let s={},o={};function u(w,L){const R=L.program;n.uniformBlockBinding(w,R,s[w.id])}function c(w,L){let R=s[w.id];R===void 0&&(E(w),R=d(w),s[w.id]=R,w.addEventListener("dispose",v));const D=L.program;n.updateUBOMapping(w,D);const N=e.render.frame;o[w.id]!==N&&(h(w),o[w.id]=N)}function d(w){const L=a.createBuffer(),R=w.__size,D=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,L),a.bufferData(a.UNIFORM_BUFFER,R,D),a.bindBuffer(a.UNIFORM_BUFFER,null),L}function h(w){const L=s[w.id],R=w.uniforms,D=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,L);for(let N=0,T=R.length;N<T;N++){const P=R[N];if(Array.isArray(P))for(let B=0,O=P.length;B<O;B++)p(P[B],N,B,D);else p(P,N,0,D)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(w,L,R,D){if(_(w,L,R,D)===!0){const N=w.__offset,T=w.value;if(Array.isArray(T)){let P=0;for(let B=0;B<T.length;B++){const O=T[B],V=M(O,!0);g(O,w.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(T,w.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,N,w.__data)}}function g(w,L,R){typeof w=="number"||typeof w=="boolean"?L[R]=w:w.isMatrix3?(L[R]=w.elements[0],L[R+1]=w.elements[1],L[R+2]=w.elements[2],L[R+3]=0,L[R+4]=w.elements[3],L[R+5]=w.elements[4],L[R+6]=w.elements[5],L[R+7]=0,L[R+8]=w.elements[6],L[R+9]=w.elements[7],L[R+10]=w.elements[8],L[R+11]=0):ArrayBuffer.isView(w)?L.set(w.subarray(0,L.length-R),R):w.toArray(L,R)}function _(w,L,R,D){const N=w.value,T=L+"_"+R;if(Array.isArray(N)){D[T]===void 0&&(D[T]=[]);const P=D[T];let B=!1;for(let O=0;O<N.length;O++)S(N[O],P,O)===!0&&(B=!0);return B}return S(N,D,T)}function S(w,L,R){if(L[R]===void 0)return typeof w=="number"||typeof w=="boolean"?L[R]=w:ArrayBuffer.isView(w)?L[R]=w.slice():L[R]=w.clone(),!0;{const D=L[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return L[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function E(w){const L=w.uniforms;let R=0;const D=16;for(let T=0,P=L.length;T<P;T++){const B=Array.isArray(L[T])?L[T]:[L[T]];for(let O=0,V=B.length;O<V;O++){const Q=B[O],ee=Array.isArray(Q.value)?Q.value:[Q.value],z=Array.isArray(L[T])||Array.isArray(Q.value);let te=R;for(let W=0,Z=ee.length;W<Z;W++){const Y=ee[W],K=M(Y,z),I=R%D,X=I%K.boundary,me=I+X;R+=X,me!==0&&D-me<K.storage&&(R+=D-me),W===0&&(te=R),R+=K.storage}const oe=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new oe((R-te)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=te}}const N=R%D;return N>0&&(R+=D-N),w.__size=R,w.__cache={},this}function M(w,L){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=16,R.storage=48):w.isMatrix4?(R.boundary=16,R.storage=64):w.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",w),L===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function v(w){const L=w.target;L.removeEventListener("dispose",v),a.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function y(){for(const w in s)a.deleteBuffer(s[w]);s={},o={}}return{bind:u,update:c,dispose:y}}const iC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ir=null;function rC(){return ir===null&&(ir=new JE(iC,16,16,ea,hr),ir.name="DFG_LUT",ir.minFilter=$n,ir.magFilter=$n,ir.wrapS=Dr,ir.wrapT=Dr,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}class sC{constructor(e={}){const{canvas:t=ME(),context:n=null,depth:s=!0,stencil:o=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:S=Ni}=e;this.isWebGLRenderer=!0;let E;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=n.getContextAttributes().alpha}else E=u;const M=S,v=new Set([wp,Tp,Ep]),y=new Set([Ni,dr,ml,to,yp,Mp]),w=new Uint32Array(4),L=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let D=null,N=null;const T=[],P=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let V=!1,Q=null,ee=null,z=null,te=null;this._outputColorSpace=Di;let oe=0,W=0,Z=null,Y=-1,K=null;const I=new nn,X=new nn;let me=null;const J=new Pt(0);let ge=0,Me=t.width,Ie=t.height,_e=1,ze=null,yt=null;const je=new nn(0,0,Me,Ie),Et=new nn(0,0,Me,Ie);let Tt=!1;const ft=new Rc,cn=new Pp;let Jt=!1,yn=!1;const Ot=new un,Kn=new ue,Ht=new nn,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function Vn(){return Z===null?_e:1}let $=n;function Wn(b,H){return t.getContext(b,H)}let It,Dt,De,jt,Je,nt,U,C,ie,ye,pe,Re,be,fe,de,we,k,he,ce,Pe,Te,Ce,$e;try{const b={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xp}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),$===null){const H="webgl2";if($=Wn(H,b),$===null)throw Wn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(b){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ct("WebGLRenderer: "+b.message),b}function ut(){It=new lA($),It.init(),Te=new KR($,It),Dt=new Qw($,It,e,Te),De=new YR($,It),Dt.reversedDepthBuffer&&_&&De.buffers.depth.setReversed(!0),ee=$.createFramebuffer(),z=$.createFramebuffer(),te=$.createFramebuffer(),jt=new fA($),Je=new NR,nt=new $R($,It,De,Je,Dt,Te,jt),U=new oA(O),C=new hT($),Ce=new Kw($,C),ie=new uA($,C,jt,Ce),ye=new hA($,ie,C,Ce,jt),he=new dA($,Dt,nt),de=new Jw(Je),pe=new DR(O,U,It,Dt,Ce,de),Re=new tC(O,Je),be=new UR,fe=new HR(It),k=new $w(O,U,De,ye,E,d),we=new qR(O,ye,Dt),$e=new nC($,jt,Dt,De),ce=new Zw($,It,jt),Pe=new cA($,It,jt),jt.programs=pe.programs,O.capabilities=Dt,O.extensions=It,O.properties=Je,O.renderLists=be,O.shadowMap=we,O.state=De,O.info=jt}M!==Ni&&(B=new mA(M,t.width,t.height,c,s,o));const Se=new jR(O,$);this.xr=Se,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const b=It.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=It.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(Me,Ie,!1))},this.getSize=function(b){return b.set(Me,Ie)},this.setSize=function(b,H,se=!0){if(Se.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,Ie=H,t.width=Math.floor(b*_e),t.height=Math.floor(H*_e),se===!0&&(t.style.width=b+"px",t.style.height=H+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(Me*_e,Ie*_e).floor()},this.setDrawingBufferSize=function(b,H,se){Me=b,Ie=H,_e=se,t.width=Math.floor(b*se),t.height=Math.floor(H*se),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(M===Ni){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(je)},this.setViewport=function(b,H,se,ne){b.isVector4?je.set(b.x,b.y,b.z,b.w):je.set(b,H,se,ne),De.viewport(I.copy(je).multiplyScalar(Vn()).round())},this.getScissor=function(b){return b.copy(Et)},this.setScissor=function(b,H,se,ne){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,H,se,ne),De.scissor(X.copy(Et).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){De.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){yt=b},this.getClearColor=function(b){return b.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,se=!0){let ne=0;if(b){let j=!1;if(Z!==null){const Ne=Z.texture.format;j=v.has(Ne)}if(j){const Ne=Z.texture.type,He=y.has(Ne),Le=k.getClearColor(),Ue=k.getClearAlpha(),Ve=Le.r,rt=Le.g,ct=Le.b;He?(w[0]=Ve,w[1]=rt,w[2]=ct,w[3]=Ue,$.clearBufferuiv($.COLOR,0,w)):(L[0]=Ve,L[1]=rt,L[2]=ct,L[3]=Ue,$.clearBufferiv($.COLOR,0,L))}else ne|=$.COLOR_BUFFER_BIT}H&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Q=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),k.dispose(),be.dispose(),fe.dispose(),nt.dispose(),Je.dispose(),U.dispose(),ye.dispose(),ie.dispose(),Ce.dispose(),$e.dispose(),pe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Il),Se.removeEventListener("sessionend",$i),Ki.stop()};function Qe(b){b.preventDefault(),H_("WebGLRenderer: Context Lost."),V=!0}function st(){H_("WebGLRenderer: Context Restored."),V=!1;const b=jt.autoReset,H=we.enabled,se=we.autoUpdate,ne=we.needsUpdate,j=we.type;ut(),jt.autoReset=b,we.enabled=H,we.autoUpdate=se,we.needsUpdate=ne,we.type=j}function Fe(b){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function gt(b){const H=b.target;H.removeEventListener("dispose",gt),qt(H)}function qt(b){ui(b),Je.remove(b)}function ui(b){const H=Je.get(b).programs;H!==void 0&&(H.forEach(function(se){pe.releaseProgram(se)}),b.isShaderMaterial&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,se,ne,j,Ne){H===null&&(H=pn);const He=j.isMesh&&j.matrixWorld.determinantAffine()<0,Le=vo(b,H,se,ne,j);De.setMaterial(ne,He);let Ue=se.index,Ve=1;if(ne.wireframe===!0){if(Ue=ie.getWireframeAttribute(se),Ue===void 0)return;Ve=2}const rt=se.drawRange,ct=se.attributes.position;let We=rt.start*Ve,ht=(rt.start+rt.count)*Ve;Ne!==null&&(We=Math.max(We,Ne.start*Ve),ht=Math.min(ht,(Ne.start+Ne.count)*Ve)),Ue!==null?(We=Math.max(We,0),ht=Math.min(ht,Ue.count)):ct!=null&&(We=Math.max(We,0),ht=Math.min(ht,ct.count));const Vt=ht-We;if(Vt<0||Vt===1/0)return;Ce.setup(j,ne,Le,se,Ue);let bt,Rt=ce;if(Ue!==null&&(bt=C.get(Ue),Rt=Pe,Rt.setIndex(bt)),j.isMesh)ne.wireframe===!0?(De.setLineWidth(ne.wireframeLinewidth*Vn()),Rt.setMode($.LINES)):Rt.setMode($.TRIANGLES);else if(j.isLine){let en=ne.linewidth;en===void 0&&(en=1),De.setLineWidth(en*Vn()),j.isLineSegments?Rt.setMode($.LINES):j.isLineLoop?Rt.setMode($.LINE_LOOP):Rt.setMode($.LINE_STRIP)}else j.isPoints?Rt.setMode($.POINTS):j.isSprite&&Rt.setMode($.TRIANGLES);if(j.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Rt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const en=j._multiDrawStarts,Xe=j._multiDrawCounts,mn=j._multiDrawCount,Ke=Ue?C.get(Ue).bytesPerElement:1,Zi=Je.get(ne).currentProgram.getUniforms();for(let gn=0;gn<mn;gn++)Zi.setValue($,"_gl_DrawID",gn),Rt.render(en[gn]/Ke,Xe[gn])}else if(j.isInstancedMesh)Rt.renderInstances(We,Vt,j.count);else if(se.isInstancedBufferGeometry){const en=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Xe=Math.min(se.instanceCount,en);Rt.renderInstances(We,Vt,Xe)}else Rt.render(We,Vt)};function aa(b,H,se,ne){Q!==null&&b.isNodeMaterial&&Q.setObject(ne,b),Jt===!0&&de.setState(b,se,!1),b.transparent===!0&&b.side===Lr&&b.forceSinglePass===!1?(b.side=ii,b.needsUpdate=!0,Rs(b,H,ne),b.side=js,b.needsUpdate=!0,Rs(b,H,ne),b.side=Lr):Rs(b,H,ne)}this.compile=function(b,H,se=null){se===null&&(se=b),Q!==null&&Q.renderStart(b,H,se),N=fe.get(se),N.init(H),P.push(N),se.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(N.pushLight(j),j.castShadow&&N.pushShadow(j))}),b!==se&&b.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(N.pushLight(j),j.castShadow&&N.pushShadow(j))}),N.setupLights(),Q!==null&&Q.updateLights(N.state.lightsArray),yn=this.localClippingEnabled,Jt=de.init(this.clippingPlanes,yn),Jt===!0&&de.setGlobalState(this.clippingPlanes,H),Q!==null&&we.render(N.state.shadowsArray,se,H);const ne=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ne=j.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){const Le=Ne[He];aa(Le,se,H,j),ne.add(Le)}else aa(Ne,se,H,j),ne.add(Ne)}),N=P.pop(),Q!==null&&Q.renderEnd(),ne},this.compileAsync=function(b,H,se=null){const ne=this.compile(b,H,se);return new Promise(j=>{function Ne(){if(ne.forEach(function(He){const Ue=Je.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&ne.delete(He)}),ne.size===0){j(b);return}setTimeout(Ne,10)}It.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let po=null;function $c(b){po&&po(b)}function Il(){Ki.stop()}function $i(){Ki.start()}const Ki=new Vv;Ki.setAnimationLoop($c),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(b){po=b,Se.setAnimationLoop(b),b===null?Ki.stop():Ki.start()},Se.addEventListener("sessionstart",Il),Se.addEventListener("sessionend",$i),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Q!==null&&Q.renderStart(b,H);const se=Se.enabled===!0&&Se.isPresenting===!0,ne=B!==null&&(Z===null||se)&&B.begin(O,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),b.isScene===!0&&b.onBeforeRender(O,b,H,Z),N=fe.get(b,P.length),N.init(H),N.state.textureUnits=nt.getTextureUnits(),P.push(N),Ot.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?cn.setFromArrayCamera(H):ft.setFromProjectionMatrix(Ot,Yi,H.reversedDepth),yn=this.localClippingEnabled,Jt=de.init(this.clippingPlanes,yn),D=be.get(b,T.length),D.init(),T.push(D),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const He=O.xr.getDepthSensingMesh();He!==null&&oa(He,H,-1/0,O.sortObjects)}oa(b,H,0,O.sortObjects),D.finish(),Q!==null&&Q.updateLights(N.state.lightsArray),O.sortObjects===!0&&D.sort(ze,yt),Dn=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Dn&&k.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&de.beginShadows();const j=N.state.shadowsArray;if(we.render(j,b,H),Jt===!0&&de.endShadows(),(ne&&B.hasRenderPass())===!1){const He=D.opaque,Le=D.transmissive;if(N.setupLights(),H.isArrayCamera){const Ue=H.cameras;if(Le.length>0)for(let Ve=0,rt=Ue.length;Ve<rt;Ve++){const ct=Ue[Ve];mo(He,Le,b,ct)}Dn&&k.render(b);for(let Ve=0,rt=Ue.length;Ve<rt;Ve++){const ct=Ue[Ve];Ul(D,b,ct,ct.viewport)}}else Le.length>0&&mo(He,Le,b,H),Dn&&k.render(b),Ul(D,b,H)}Z!==null&&W===0&&(nt.updateMultisampleRenderTarget(Z),nt.updateRenderTargetMipmap(Z)),ne&&B.end(O),b.isScene===!0&&b.onAfterRender(O,b,H),Ce.resetDefaultState(),Y=-1,K=null,P.pop(),P.length>0?(N=P[P.length-1],nt.setTextureUnits(N.state.textureUnits),Jt===!0&&de.setGlobalState(O.clippingPlanes,N.state.camera)):N=null,T.pop(),T.length>0?D=T[T.length-1]:D=null,Q!==null&&Q.renderEnd()};function oa(b,H,se,ne){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)N.pushLight(b),b.castShadow&&N.pushShadow(b);else if(b.isSprite){const He=H.isArrayCamera?cn:ft;if(!b.frustumCulled||b.intersectsFrustum(He)){ne&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ot);const Le=ye.update(b),Ue=b.material;Ue.visible&&D.push(b,Le,Ue,se,Ht.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){const He=H.isArrayCamera?cn:ft;if(!b.frustumCulled||b.intersectsFrustum(He)){const Le=ye.update(b),Ue=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ht.copy(Le.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ue)){const Ve=Le.groups;for(let rt=0,ct=Ve.length;rt<ct;rt++){const We=Ve[rt],ht=Ue[We.materialIndex];ht&&ht.visible&&D.push(b,Le,ht,se,Ht.z,We,H)}}else Ue.visible&&D.push(b,Le,Ue,se,Ht.z,null,H)}}}const Ne=b.children;for(let He=0,Le=Ne.length;He<Le;He++)oa(Ne[He],H,se,ne)}function Ul(b,H,se,ne){const{opaque:j,transmissive:Ne,transparent:He}=b;N.setupLightsView(se),Jt===!0&&de.setGlobalState(O.clippingPlanes,se),ne&&De.viewport(I.copy(ne)),j.length>0&&As(j,H,se),Ne.length>0&&As(Ne,H,se),He.length>0&&As(He,H,se),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function mo(b,H,se,ne){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ne.id]===void 0){const We=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ne.id]=new fr(1,1,{generateMipmaps:!0,type:We?hr:Ni,minFilter:cs,samples:Math.max(4,Dt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const Ne=N.state.transmissionRenderTarget[ne.id],He=ne.viewport||I;Ne.setSize(He.z*O.transmissionResolutionScale,He.w*O.transmissionResolutionScale);const Le=O.getRenderTarget(),Ue=O.getActiveCubeFace(),Ve=O.getActiveMipmapLevel();O.setRenderTarget(Ne),O.getClearColor(J),ge=O.getClearAlpha(),ge<1&&O.setClearColor(16777215,.5),O.clear(),Dn&&k.render(se);const rt=O.toneMapping;O.toneMapping=Nr;const ct=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),N.setupLightsView(ne),Jt===!0&&de.setGlobalState(O.clippingPlanes,ne),As(b,se,ne),nt.updateMultisampleRenderTarget(Ne),nt.updateRenderTargetMipmap(Ne),It.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ht=0,Vt=H.length;ht<Vt;ht++){const bt=H[ht],{object:Rt,geometry:en,material:Xe,group:mn}=bt;if(Xe.side===Lr&&Rt.layers.test(ne.layers)){const Ke=Xe.side;Xe.side=ii,Xe.needsUpdate=!0,go(Rt,se,ne,en,Xe,mn),Xe.side=Ke,Xe.needsUpdate=!0,We=!0}}We===!0&&(nt.updateMultisampleRenderTarget(Ne),nt.updateRenderTargetMipmap(Ne))}O.setRenderTarget(Le,Ue,Ve),O.setClearColor(J,ge),ct!==void 0&&(ne.viewport=ct),O.toneMapping=rt}function As(b,H,se){const ne=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Ne=b.length;j<Ne;j++){const He=b[j],{object:Le,geometry:Ue,group:Ve}=He;let rt=He.material;rt.allowOverride===!0&&ne!==null&&(rt=ne),Le.layers.test(se.layers)&&go(Le,H,se,Ue,rt,Ve)}}function go(b,H,se,ne,j,Ne){Q!==null&&j.isNodeMaterial&&Q.setObject(b,j),b.onBeforeRender(O,H,se,ne,j,Ne),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(O,H,se,ne,b,Ne),j.transparent===!0&&j.side===Lr&&j.forceSinglePass===!1?(j.side=ii,j.needsUpdate=!0,O.renderBufferDirect(se,H,ne,j,b,Ne),j.side=js,j.needsUpdate=!0,O.renderBufferDirect(se,H,ne,j,b,Ne),j.side=Lr):O.renderBufferDirect(se,H,ne,j,b,Ne),b.onAfterRender(O,H,se,ne,j,Ne)}function _o(b){let H=0;for(const se of b)se.texture!==null&&H++;return H}function Rs(b,H,se){H.isScene!==!0&&(H=pn);const ne=Je.get(b),j=N.state.lights,Ne=N.state.shadowsArray,He=j.state.version,Le=pe.getParameters(b,j.state,Ne,H,se,N.state.lightProbeGridArray),Ue=pe.getProgramCacheKey(Le);let Ve=ne.programs;ne.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,ne.fog=H.fog;const rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ne.envMap=U.get(b.envMap||ne.environment,rt),ne.envMapRotation=ne.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",gt),Ve=new Map,ne.programs=Ve,ne.programVariants=new Map);let ct=Ve.get(Ue);if(ct!==void 0){if(ne.currentProgram===ct&&ne.lightsStateVersion===He)return Fl(b,Le),ct}else Le.uniforms=pe.getUniforms(b),Q!==null&&b.isNodeMaterial&&Q.build(b,se,Le),b.onBeforeCompile(Le,O),ct=pe.acquireProgram(Le,Ue),Ve.set(Ue,ct),ne.uniforms=Le.uniforms;const We=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=de.uniform),Fl(b,Le),ne.needsLights=la(b),ne.lightsStateVersion=He,ne.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.sunLights.value=j.state.sun,We.sunLightShadows.value=j.state.sunShadow,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.sunShadowMatrix.value=j.state.sunShadowMatrix,We.sunShadowCascade.value=j.state.sunShadowCascade,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),ne.numLightProbeGrids=_o(N.state.lightProbeGridArray),ne.currentProgram=ct,ne.uniformsList=null,ct}function Kc(b,H,se,ne,j){const Ne=Je.get(b),He=Ne.currentProgram.id+","+ne+","+j;let Le=Ne.programVariants.get(He);return Le===void 0?(Le=Rs(b,H,se),Ne.programVariants.set(He,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=ne,Ne.toneMapping=j),Le}function Gt(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=gc.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Fl(b,H){const se=Je.get(b);se.outputColorSpace=H.outputColorSpace,se.batching=H.batching,se.batchingColor=H.batchingColor,se.instancing=H.instancing,se.instancingColor=H.instancingColor,se.instancingMorph=H.instancingMorph,se.skinning=H.skinning,se.morphTargets=H.morphTargets,se.morphNormals=H.morphNormals,se.morphColors=H.morphColors,se.morphTargetsCount=H.morphTargetsCount,se.numClippingPlanes=H.numClippingPlanes,se.numIntersection=H.numClipIntersection,se.vertexAlphas=H.vertexAlphas,se.vertexTangents=H.vertexTangents,se.toneMapping=H.toneMapping}function vo(b,H,se,ne,j){H.isScene!==!0&&(H=pn),nt.resetTextureUnits();const Ne=H.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?H.environment:null,Le=Z===null?O.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_t.workingColorSpace,Ue=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ve=U.get(ne.envMap||He,Ue),rt=ne.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ct=!!se.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!se.morphAttributes.position,ht=!!se.morphAttributes.normal,Vt=!!se.morphAttributes.color;let bt=Nr;ne.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(bt=O.toneMapping);const Rt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,en=Rt!==void 0?Rt.length:0,Xe=Je.get(ne),mn=N.state.lights;if(Jt===!0&&(yn===!0||b!==K)){const wt=b===K&&ne.id===Y;de.setState(ne,b,wt)}let Ke=!1,Zi=!1;ne.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==mn.state.version||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ve||ne.fog===!0&&Xe.fog!==Ne||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==rt||Xe.vertexTangents!==ct||Xe.morphTargets!==We||Xe.morphNormals!==ht||Xe.morphColors!==Vt||Xe.morphTargetsCount!==en||Xe.numLightProbeGrids!==_o(N.state.lightProbeGridArray)?Ke=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==bt)&&(Zi=!0):(Ke=!0,Xe.__version=ne.version);let gn=Xe.currentProgram;(Ke===!0||Zi===!0)&&(gn=Zi===!0?Kc(ne,H,j,Le,bt):Rs(ne,H,j),Q&&ne.isNodeMaterial&&Q.onUpdateProgram(ne,gn,Xe));let Br=!1,Fi=!1,Qi=!1;const mt=gn.getUniforms(),an=Xe.uniforms;if(De.useProgram(gn.program)&&(Br=!0,Fi=!0,Qi=!0),ne.id!==Y&&(Y=ne.id,Fi=!0),Br||K!==b){De.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue($,"projectionMatrix",b.projectionMatrix),mt.setValue($,"viewMatrix",b.matrixWorldInverse);const Ut=mt.map.cameraPosition;Ut!==void 0&&Ut.setValue($,Kn.setFromMatrixPosition(b.matrixWorld)),Dt.logarithmicDepthBuffer&&mt.setValue($,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&mt.setValue($,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Fi=!0,Qi=!0)}if(Xe.needsLights&&(mn.state.sunShadowMap.length>0&&mt.setValue($,"sunShadowMap",mn.state.sunShadowMap,nt),mn.state.directionalShadowMap.length>0&&mt.setValue($,"directionalShadowMap",mn.state.directionalShadowMap,nt),mn.state.spotShadowMap.length>0&&mt.setValue($,"spotShadowMap",mn.state.spotShadowMap,nt),mn.state.pointShadowMap.length>0&&mt.setValue($,"pointShadowMap",mn.state.pointShadowMap,nt)),j.isSkinnedMesh){mt.setOptional($,j,"bindMatrix"),mt.setOptional($,j,"bindMatrixInverse");const wt=j.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),mt.setValue($,"boneTexture",wt.boneTexture,nt))}j.isBatchedMesh&&(mt.setOptional($,j,"batchingTexture"),mt.setValue($,"batchingTexture",j._matricesTexture,nt),mt.setOptional($,j,"batchingIdTexture"),mt.setValue($,"batchingIdTexture",j._indirectTexture,nt),mt.setOptional($,j,"batchingColorTexture"),j._colorsTexture!==null&&mt.setValue($,"batchingColorTexture",j._colorsTexture,nt));const Nn=se.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&he.update(j,se,gn),(Fi||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,mt.setValue($,"receiveShadow",j.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=rC()),Fi){if(mt.setValue($,"toneMappingExposure",O.toneMappingExposure),Xe.needsLights&&Ol(an,Qi),Ne&&ne.fog===!0&&Re.refreshFogUniforms(an,Ne),Re.refreshMaterialUniforms(an,ne,_e,Ie,N.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const wt=R;let Ut=0;for(const Mn of N.state.lightProbeGridArray)Mn.texture!==null&&(wt.textures[Ut]=Mn.texture,wt.min[Ut]=Mn.boundingBox.min,wt.max[Ut]=Mn.boundingBox.max,wt.resolution[Ut]=Mn.resolution,Ut++);for(const Mn in wt)wt[Mn].length=Ut;an.probesSH.value=wt.textures,an.probesMin.value=wt.min,an.probesMax.value=wt.max,an.probesResolution.value=wt.resolution}gc.upload($,Gt(Xe),an,nt)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(gc.upload($,Gt(Xe),an,nt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&mt.setValue($,"center",j.center),mt.setValue($,"modelViewMatrix",j.modelViewMatrix),mt.setValue($,"normalMatrix",j.normalMatrix),mt.setValue($,"modelMatrix",j.matrixWorld),ne.uniformsGroups!==void 0){const wt=ne.uniformsGroups;for(let Ut=0,Mn=wt.length;Ut<Mn;Ut++){const kr=wt[Ut];$e.update(kr,gn),$e.bind(kr,gn)}}return gn}function Ol(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function la(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,H,se){const ne=Je.get(b);ne.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Je.get(b.texture).__webglTexture=H,Je.get(b.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:se,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){const se=Je.get(b);se.__webglFramebuffer=H,se.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,se=0){Z=b,oe=H,W=se;let ne=null,j=!1,Ne=!1;if(b){const Le=Je.get(b);if(Le.__useDefaultFramebuffer!==void 0){De.bindFramebuffer($.FRAMEBUFFER,Le.__webglFramebuffer),I.copy(b.viewport),X.copy(b.scissor),me=b.scissorTest,De.viewport(I),De.scissor(X),De.setScissorTest(me),Y=-1;return}else if(Le.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(Le.__hasExternalTextures)nt.rebindTextures(b,Je.get(b.texture).__webglTexture,Je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const rt=b.depthTexture;if(Le.__boundDepthTexture!==rt){if(rt!==null&&Je.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}const Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ne=!0);const Ve=Je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?ne=Ve[H][se]:ne=Ve[H],j=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?ne=Je.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?ne=Ve[se]:ne=Ve,I.copy(b.viewport),X.copy(b.scissor),me=b.scissorTest}else I.copy(je).multiplyScalar(_e).floor(),X.copy(Et).multiplyScalar(_e).floor(),me=Tt;if(se!==0&&(ne=ee),De.bindFramebuffer($.FRAMEBUFFER,ne)&&De.drawBuffers(b,ne),De.viewport(I),De.scissor(X),De.setScissorTest(me),j){const Le=Je.get(b.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,se)}else if(Ne){const Le=H;for(let Ue=0;Ue<b.textures.length;Ue++){const Ve=Je.get(b.textures[Ue]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ue,Ve.__webglTexture,se,Le)}}else if(b!==null&&se!==0){const Le=Je.get(b.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,se)}Y=-1};function Bl(b){const H=Je.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=Dt.textureFormatReadable(b.format),H.__typeReadable=Dt.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,se,ne,j,Ne,He,Le=0){if(!(b&&b.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){De.bindFramebuffer($.FRAMEBUFFER,Ue);try{const Ve=b.textures[Le],rt=Ve.format,ct=Ve.type;b.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);const We=Bl(Ve);if(We.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-ne&&se>=0&&se<=b.height-j&&$.readPixels(H,se,ne,j,Te.convert(rt),Te.convert(ct),Ne)}finally{const Ve=Z!==null?Je.get(Z).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,H,se,ne,j,Ne,He,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(H>=0&&H<=b.width-ne&&se>=0&&se<=b.height-j){De.bindFramebuffer($.FRAMEBUFFER,Ue);const Ve=b.textures[Le],rt=Ve.format,ct=Ve.type;b.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);const We=Bl(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.bufferData($.PIXEL_PACK_BUFFER,Ne.byteLength,$.STREAM_READ),$.readPixels(H,se,ne,j,Te.convert(rt),Te.convert(ct),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const Vt=Z!==null?Je.get(Z).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Vt);const bt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await EE($,bt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ne),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(ht),$.deleteSync(bt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,se=0){const ne=Math.pow(2,-se),j=Math.floor(b.image.width*ne),Ne=Math.floor(b.image.height*ne),He=H!==null?H.x:0,Le=H!==null?H.y:0;nt.setTexture2D(b,0),$.copyTexSubImage2D($.TEXTURE_2D,se,0,0,He,Le,j,Ne),De.unbindTexture()},this.copyTextureToTexture=function(b,H,se=null,ne=null,j=0,Ne=0){let He,Le,Ue,Ve,rt,ct,We,ht,Vt;const bt=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if(se!==null)He=se.max.x-se.min.x,Le=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,rt=se.min.y,ct=se.isBox3?se.min.z:0;else{const mt=Math.pow(2,-j);He=Math.floor(bt.width*mt),Le=Math.floor(bt.height*mt),b.isDataArrayTexture?Ue=bt.depth:b.isData3DTexture?Ue=Math.floor(bt.depth*mt):Ue=1,Ve=0,rt=0,ct=0}ne!==null?(We=ne.x,ht=ne.y,Vt=ne.z):(We=0,ht=0,Vt=0);const Rt=Te.convert(H.format),en=Te.convert(H.type);let Xe;H.isData3DTexture?(nt.setTexture3D(H,0),Xe=$.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(nt.setTexture2DArray(H,0),Xe=$.TEXTURE_2D_ARRAY):(nt.setTexture2D(H,0),Xe=$.TEXTURE_2D),De.activeTexture($.TEXTURE0),De.pixelStorei($.UNPACK_FLIP_Y_WEBGL,H.flipY),De.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),De.pixelStorei($.UNPACK_ALIGNMENT,H.unpackAlignment);const mn=De.getParameter($.UNPACK_ROW_LENGTH),Ke=De.getParameter($.UNPACK_IMAGE_HEIGHT),Zi=De.getParameter($.UNPACK_SKIP_PIXELS),gn=De.getParameter($.UNPACK_SKIP_ROWS),Br=De.getParameter($.UNPACK_SKIP_IMAGES);De.pixelStorei($.UNPACK_ROW_LENGTH,bt.width),De.pixelStorei($.UNPACK_IMAGE_HEIGHT,bt.height),De.pixelStorei($.UNPACK_SKIP_PIXELS,Ve),De.pixelStorei($.UNPACK_SKIP_ROWS,rt),De.pixelStorei($.UNPACK_SKIP_IMAGES,ct);const Fi=b.isDataArrayTexture||b.isData3DTexture,Qi=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const mt=Je.get(b),an=Je.get(H),Nn=Je.get(mt.__renderTarget),wt=Je.get(an.__renderTarget);De.bindFramebuffer($.READ_FRAMEBUFFER,Nn.__webglFramebuffer),De.bindFramebuffer($.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<Ue;Ut++)Fi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Je.get(b).__webglTexture,j,ct+Ut),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Je.get(H).__webglTexture,Ne,Vt+Ut)),$.blitFramebuffer(Ve,rt,Ve+He,rt+Le,We,ht,We+He,ht+Le,$.DEPTH_BUFFER_BIT,$.NEAREST);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||Je.has(b)){const mt=Je.get(b),an=Je.get(H);De.bindFramebuffer($.READ_FRAMEBUFFER,z),De.bindFramebuffer($.DRAW_FRAMEBUFFER,te);for(let Nn=0;Nn<Ue;Nn++)Fi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,mt.__webglTexture,j,ct+Nn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,mt.__webglTexture,j),Qi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,an.__webglTexture,Ne,Vt+Nn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,an.__webglTexture,Ne),j!==0?$.blitFramebuffer(Ve,rt,Ve+He,rt+Le,We,ht,We+He,ht+Le,$.COLOR_BUFFER_BIT,$.NEAREST):Qi?$.copyTexSubImage3D(Xe,Ne,We,ht,Vt+Nn,Ve,rt,He,Le):$.copyTexSubImage2D(Xe,Ne,We,ht,Ve,rt,He,Le);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Qi?b.isDataTexture||b.isData3DTexture?$.texSubImage3D(Xe,Ne,We,ht,Vt,He,Le,Ue,Rt,en,bt.data):H.isCompressedArrayTexture?$.compressedTexSubImage3D(Xe,Ne,We,ht,Vt,He,Le,Ue,Rt,bt.data):$.texSubImage3D(Xe,Ne,We,ht,Vt,He,Le,Ue,Rt,en,bt):b.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ne,We,ht,He,Le,Rt,en,bt.data):b.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ne,We,ht,bt.width,bt.height,Rt,bt.data):$.texSubImage2D($.TEXTURE_2D,Ne,We,ht,He,Le,Rt,en,bt);De.pixelStorei($.UNPACK_ROW_LENGTH,mn),De.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ke),De.pixelStorei($.UNPACK_SKIP_PIXELS,Zi),De.pixelStorei($.UNPACK_SKIP_ROWS,gn),De.pixelStorei($.UNPACK_SKIP_IMAGES,Br),Ne===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&$.generateMipmap(Xe),De.unbindTexture()},this.initRenderTarget=function(b){Je.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),De.unbindTexture()},this.resetState=function(){oe=0,W=0,Z=null,De.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}function Pr(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function ex(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var yi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},_l={duration:.5,overwrite:!1,delay:0},Dp,Ln,Xt,Ii=1e8,Nt=1/Ii,ap=Math.PI*2,aC=ap/4,oC=0,tx=Math.sqrt,lC=Math.cos,uC=Math.sin,Rn=function(e){return typeof e=="string"},rn=function(e){return typeof e=="function"},Fr=function(e){return typeof e=="number"},Np=function(e){return typeof e>"u"},pr=function(e){return typeof e=="object"},ri=function(e){return e!==!1},Ip=function(){return typeof window<"u"},uc=function(e){return rn(e)||Rn(e)},nx=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Gn=Array.isArray,cC=/random\([^)]+\)/g,fC=/,\s*/g,P0=/(?:-?\.?\d|\.)+/gi,ix=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,qa=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ah=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,rx=/[+-]=-?[.\d]+/,dC=/[^,'"\[\]\s]+/gi,hC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Zt,rr,op,Up,Mi={},Pc={},sx,ax=function(e){return(Pc=ro(e,Mi))&&li},Fp=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},vl=function(e,t){return!t&&console.warn(e)},ox=function(e,t){return e&&(Mi[e]=t)&&Pc&&(Pc[e]=t)||Mi},xl=function(){return 0},pC={suppressEvents:!0,isStart:!0,kill:!1},_c={suppressEvents:!0,kill:!1},mC={suppressEvents:!0},Op={},gs=[],lp={},lx,gi={},oh={},b0=30,vc=[],Bp="",kp=function(e){var t=e[0],n,s;if(pr(t)||rn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(s=vc.length;s--&&!vc[s].targetTest(t););n=vc[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new bx(e[s],n)))||e.splice(s,1);return e},Ks=function(e){return e._gsap||kp(Ui(e))[0]._gsap},ux=function(e,t,n){return(n=e[t])&&rn(n)?e[t]():Np(n)&&e.getAttribute&&e.getAttribute(t)||n},si=function(e,t){return(e=e.split(",")).forEach(t)||e},ln=function(e){return Math.round(e*1e5)/1e5||0},Kt=function(e){return Math.round(e*1e7)/1e7||0},Za=function(e,t){var n=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+s:n==="-"?e-s:n==="*"?e*s:e/s},gC=function(e,t){for(var n=t.length,s=0;e.indexOf(t[s])<0&&++s<n;);return s<n},bc=function(){var e=gs.length,t=gs.slice(0),n,s;for(lp={},gs.length=0,n=0;n<e;n++)s=t[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},zp=function(e){return!!(e._initted||e._startAt||e.add)},cx=function(e,t,n,s){gs.length&&!Ln&&bc(),e.render(t,n,!!(Ln&&t<0&&zp(e))),gs.length&&!Ln&&bc()},fx=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(dC).length<2?t:Rn(e)?e.trim():e},dx=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_C=function(e){return function(t,n){for(var s in n)s in t||s==="duration"&&e||s==="ease"||(t[s]=n[s])}},ro=function(e,t){for(var n in t)e[n]=t[n];return e},L0=function a(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=pr(t[n])?a(e[n]||(e[n]={}),t[n]):t[n]);return e},Lc=function(e,t){var n={},s;for(s in e)s in t||(n[s]=e[s]);return n},ll=function(e){var t=e.parent||Zt,n=e.keyframes?_C(Gn(e.keyframes)):Ei;if(ri(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},vC=function(e,t){for(var n=e.length,s=n===t.length;s&&n--&&e[n]===t[n];);return n<0},hx=function(e,t,n,s,o){var u=e[s],c;if(o)for(c=t[o];u&&u[o]>c;)u=u._prev;return u?(t._next=u._next,u._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[s]=t,t._prev=u,t.parent=t._dp=e,t},Xc=function(e,t,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=t._prev,u=t._next;o?o._next=u:e[n]===t&&(e[n]=u),u?u._prev=o:e[s]===t&&(e[s]=o),t._next=t._prev=t.parent=null},ys=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Zs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},xC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},up=function(e,t,n,s){return e._startAt&&(Ln?e._startAt.revert(_c):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},SC=function a(e){return!e||e._ts&&a(e.parent)},D0=function(e){return e._repeat?so(e._tTime,e=e.duration()+e._rDelay)*e:0},so=function(e,t){var n=Math.floor(e=Kt(e/t));return e&&n===e?n-1:n},Dc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},qc=function(e){return e._end=Kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Nt)||0))},Yc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Kt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),qc(e),n._dirty||Zs(n,e)),e},px=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Dc(e.rawTime(),t),(!t._dur||Nl(0,t.totalDuration(),n)-t._tTime>Nt)&&t.render(n,!0)),Zs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Nt}},or=function(e,t,n,s){return t.parent&&ys(t),t._start=Kt((Fr(n)?n:!n&&Nc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Zt?Li(e,n,t):e._time)+t._delay),t._end=Kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),hx(e,t,"_first","_last",e._sort?"_start":0),Nc(t)||(e._recent=t),s||px(e,t),e._ts<0&&Yc(e,e._tTime),e},mx=function(e,t){return(Mi.ScrollTrigger||Fp("scrollTrigger",t))&&Mi.ScrollTrigger.create(t,e)},gx=function(e,t,n,s,o){if(Gp(e,t,o),!e._initted)return 1;if(!n&&e._pt&&!Ln&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&lx!==_i.frame)return gs.push(e),e._lazy=[o,s],1},yC=function a(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||a(t))},Nc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},MC=function(e,t,n,s){var o=e.ratio,u=t<0||!t&&(!e._start&&yC(e)&&!(!e._initted&&Nc(e))||(e._ts<0||e._dp._ts<0)&&!Nc(e))?0:1,c=e._rDelay,d=0,h,p,g;if(c&&e._repeat&&(d=Nl(0,e._tDur,t),p=so(d,c),e._yoyo&&p&1&&(u=1-u),p!==so(e._tTime,c)&&(o=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==o||Ln||s||e._zTime===Nt||!t&&e._zTime){if(!e._initted&&gx(e,t,s,n,d))return;for(g=e._zTime,e._zTime=t||(n?Nt:0),n||(n=t&&!g),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,h=e._pt;h;)h.r(u,h.d),h=h._next;t<0&&up(e,t,n,!0),e._onUpdate&&!n&&vi(e,"onUpdate"),d&&e._repeat&&!n&&e.parent&&vi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===u&&(u&&ys(e,1),!n&&!Ln&&(vi(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},EC=function(e,t,n){var s;if(n>t)for(s=e._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},ao=function(e,t,n,s){var o=e._repeat,u=Kt(t)||0,c=e._tTime/e._tDur;return c&&!s&&(e._time*=u/e._dur),e._dur=u,e._tDur=o?o<0?1e10:Kt(u*(o+1)+e._rDelay*o):u,c>0&&!s&&Yc(e,e._tTime=e._tDur*c),e.parent&&qc(e),n||Zs(e.parent,e),e},N0=function(e){return e instanceof ni?Zs(e):ao(e,e._dur)},TC={_start:0,endTime:xl,totalDuration:xl},Li=function a(e,t,n){var s=e.labels,o=e._recent||TC,u=e.duration()>=Ii?o.endTime(!1):e._dur,c,d,h;return Rn(t)&&(isNaN(t)||t in s)?(d=t.charAt(0),h=t.substr(-1)==="%",c=t.indexOf("="),d==="<"||d===">"?(c>=0&&(t=t.replace(/=/,"")),(d==="<"?o._start:o.endTime(o._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(c<0?o:n).totalDuration()/100:1)):c<0?(t in s||(s[t]=u),s[t]):(d=parseFloat(t.charAt(c-1)+t.substr(c+1)),h&&n&&(d=d/100*(Gn(n)?n[0]:n).totalDuration()),c>1?a(e,t.substr(0,c-1),n)+d:u+d)):t==null?u:+t},ul=function(e,t,n){var s=Fr(t[1]),o=(s?2:1)+(e<2?0:1),u=t[o],c,d;if(s&&(u.duration=t[1]),u.parent=n,e){for(c=u,d=n;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=ri(d.vars.inherit)&&d.parent;u.immediateRender=ri(c.immediateRender),e<2?u.runBackwards=1:u.startAt=t[o-1]}return new hn(t[0],u,t[o+1])},ws=function(e,t){return e||e===0?t(e):t},Nl=function(e,t,n){return n<e?e:n>t?t:n},zn=function(e,t){return!Rn(e)||!(t=hC.exec(e))?"":t[1]},wC=function(e,t,n){return ws(n,function(s){return Nl(e,t,s)})},cp=[].slice,_x=function(e,t){return e&&pr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&pr(e[0]))&&!e.nodeType&&e!==rr},AC=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(s){var o;return Rn(s)&&!t||_x(s,1)?(o=n).push.apply(o,Ui(s)):n.push(s)})||n},Ui=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):Rn(e)&&!n&&(op||!oo())?cp.call((t||Up).querySelectorAll(e),0):Gn(e)?AC(e,n):_x(e)?cp.call(e,0):e?[e]:[]},fp=function(e){return e=Ui(e)[0]||vl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ui(t,n.querySelectorAll?n:n===e?vl("Invalid scope")||Up.createElement("div"):e)}},vx=function(e){return e.sort(function(){return .5-Math.random()})},xx=function(e){if(rn(e))return e;var t=pr(e)?e:{each:e},n=Qs(t.ease),s=t.from||0,o=parseFloat(t.base)||0,u={},c=s>0&&s<1,d=isNaN(s)||c,h=t.axis,p=s,g=s;return Rn(s)?p=g={center:.5,edges:.5,end:1}[s]||0:!c&&d&&(p=s[0],g=s[1]),function(_,S,E){var M=(E||t).length,v=u[M],y,w,L,R,D,N,T,P,B;if(!v){if(B=t.grid==="auto"?0:(t.grid||[1,Ii])[1],!B){for(T=-Ii;T<(T=E[B++].getBoundingClientRect().left)&&B<M;);B<M&&B--}for(v=u[M]=[],y=d?Math.min(B,M)*p-.5:s%B,w=B===Ii?0:d?M*g/B-.5:s/B|0,T=0,P=Ii,N=0;N<M;N++)L=N%B-y,R=w-(N/B|0),v[N]=D=h?Math.abs(h==="y"?R:L):tx(L*L+R*R),D>T&&(T=D),D<P&&(P=D);s==="random"&&vx(v),v.max=T-P,v.min=P,v.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(B>M?M-1:h?h==="y"?M/B:B:Math.max(B,M/B))||0)*(s==="edges"?-1:1),v.b=M<0?o-M:o,v.u=zn(t.amount||t.each)||0,n=n&&M<0?kC(n):n}return M=(v[_]-v.min)/v.max||0,Kt(v.b+(n?n(M):M)*v.v)+v.u}},dp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var s=Kt(Math.round(parseFloat(n)/e)*e*t);return(s-s%1)/t+(Fr(n)?0:zn(n))}},Sx=function(e,t){var n=Gn(e),s,o;return!n&&pr(e)&&(s=n=e.radius||Ii,e.values?(e=Ui(e.values),(o=!Fr(e[0]))&&(s*=s)):e=dp(e.increment)),ws(t,n?rn(e)?function(u){return o=e(u),Math.abs(o-u)<=s?o:u}:function(u){for(var c=parseFloat(o?u.x:u),d=parseFloat(o?u.y:0),h=Ii,p=0,g=e.length,_,S;g--;)o?(_=e[g].x-c,S=e[g].y-d,_=_*_+S*S):_=Math.abs(e[g]-c),_<h&&(h=_,p=g);return p=!s||h<=s?e[p]:u,o||p===u||Fr(u)?p:p+zn(u)}:dp(e))},yx=function(e,t,n,s){return ws(Gn(e)?!t:n===!0?!!(n=0):!s,function(){return Gn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*s)/s})},RC=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(s){return t.reduce(function(o,u){return u(o)},s)}},CC=function(e,t){return function(n){return e(parseFloat(n))+(t||zn(n))}},PC=function(e,t,n){return Ex(e,t,0,1,n)},Mx=function(e,t,n){return ws(n,function(s){return e[~~t(s)]})},bC=function a(e,t,n){var s=t-e;return Gn(e)?Mx(e,a(0,e.length),t):ws(n,function(o){return(s+(o-e)%s)%s+e})},LC=function a(e,t,n){var s=t-e,o=s*2;return Gn(e)?Mx(e,a(0,e.length-1),t):ws(n,function(u){return u=(o+(u-e)%o)%o||0,e+(u>s?o-u:u)})},Sl=function(e){return e.replace(cC,function(t){var n=t.indexOf("[")+1,s=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(fC);return yx(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},Ex=function(e,t,n,s,o){var u=t-e,c=s-n;return ws(o,function(d){return n+((d-e)/u*c||0)})},DC=function a(e,t,n,s){var o=isNaN(e+t)?0:function(S){return(1-S)*e+S*t};if(!o){var u=Rn(e),c={},d,h,p,g,_;if(n===!0&&(s=1)&&(n=null),u)e={p:e},t={p:t};else if(Gn(e)&&!Gn(t)){for(p=[],g=e.length,_=g-2,h=1;h<g;h++)p.push(a(e[h-1],e[h]));g--,o=function(E){E*=g;var M=Math.min(_,~~E);return p[M](E-M)},n=t}else s||(e=ro(Gn(e)?[]:{},e));if(!p){for(d in t)Hp.call(c,e,d,"get",t[d]);o=function(E){return Xp(E,c)||(u?e.p:e)}}}return ws(n,o)},I0=function(e,t,n){var s=e.labels,o=Ii,u,c,d;for(u in s)c=s[u]-t,c<0==!!n&&c&&o>(c=Math.abs(c))&&(d=u,o=c);return d},vi=function(e,t,n){var s=e.vars,o=s[t],u=Xt,c=e._ctx,d,h,p;if(o)return d=s[t+"Params"],h=s.callbackScope||e,n&&gs.length&&bc(),c&&(Xt=c),p=d?o.apply(h,d):o.call(h),Xt=u,p},sl=function(e){return ys(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ln),e.progress()<1&&vi(e,"onInterrupt"),e},Ya,Tx=[],wx=function(e){if(e)if(e=!e.name&&e.default||e,Ip()||e.headless){var t=e.name,n=rn(e),s=t&&!n&&e.init?function(){this._props=[]}:e,o={init:xl,render:Xp,add:Hp,kill:KC,modifier:$C,rawVars:0},u={targetTest:0,get:0,getSetter:Wp,aliases:{},register:0};if(oo(),e!==s){if(gi[t])return;Ei(s,Ei(Lc(e,o),u)),ro(s.prototype,ro(o,Lc(e,u))),gi[s.prop=t]=s,e.targetTest&&(vc.push(s),Op[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}ox(t,s),e.register&&e.register(li,s,ai)}else Tx.push(e)},Ft=255,al={aqua:[0,Ft,Ft],lime:[0,Ft,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ft],navy:[0,0,128],white:[Ft,Ft,Ft],olive:[128,128,0],yellow:[Ft,Ft,0],orange:[Ft,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ft,0,0],pink:[Ft,192,203],cyan:[0,Ft,Ft],transparent:[Ft,Ft,Ft,0]},lh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ft+.5|0},Ax=function(e,t,n){var s=e?Fr(e)?[e>>16,e>>8&Ft,e&Ft]:0:al.black,o,u,c,d,h,p,g,_,S,E;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),al[e])s=al[e];else if(e.charAt(0)==="#"){if(e.length<6&&(o=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+o+o+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&Ft,s&Ft,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&Ft,e&Ft]}else if(e.substr(0,3)==="hsl"){if(s=E=e.match(P0),!t)d=+s[0]%360/360,h=+s[1]/100,p=+s[2]/100,u=p<=.5?p*(h+1):p+h-p*h,o=p*2-u,s.length>3&&(s[3]*=1),s[0]=lh(d+1/3,o,u),s[1]=lh(d,o,u),s[2]=lh(d-1/3,o,u);else if(~e.indexOf("="))return s=e.match(ix),n&&s.length<4&&(s[3]=1),s}else s=e.match(P0)||al.transparent;s=s.map(Number)}return t&&!E&&(o=s[0]/Ft,u=s[1]/Ft,c=s[2]/Ft,g=Math.max(o,u,c),_=Math.min(o,u,c),p=(g+_)/2,g===_?d=h=0:(S=g-_,h=p>.5?S/(2-g-_):S/(g+_),d=g===o?(u-c)/S+(u<c?6:0):g===u?(c-o)/S+2:(o-u)/S+4,d*=60),s[0]=~~(d+.5),s[1]=~~(h*100+.5),s[2]=~~(p*100+.5)),n&&s.length<4&&(s[3]=1),s},Rx=function(e){var t=[],n=[],s=-1;return e.split(_s).forEach(function(o){var u=o.match(qa)||[];t.push.apply(t,u),n.push(s+=u.length+1)}),t.c=n,t},U0=function(e,t,n){var s="",o=(e+s).match(_s),u=t?"hsla(":"rgba(",c=0,d,h,p,g;if(!o)return e;if(o=o.map(function(_){return(_=Ax(_,t,1))&&u+(t?_[0]+","+_[1]+"%,"+_[2]+"%,"+_[3]:_.join(","))+")"}),n&&(p=Rx(e),d=n.c,d.join(s)!==p.c.join(s)))for(h=e.replace(_s,"1").split(qa),g=h.length-1;c<g;c++)s+=h[c]+(~d.indexOf(c)?o.shift()||u+"0,0,0,0)":(p.length?p:o.length?o:n).shift());if(!h)for(h=e.split(_s),g=h.length-1;c<g;c++)s+=h[c]+o[c];return s+h[g]},_s=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in al)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),NC=/hsl[a]?\(/,Cx=function(e){var t=e.join(" "),n;if(_s.lastIndex=0,_s.test(t))return n=NC.test(t),e[1]=U0(e[1],n),e[0]=U0(e[0],n,Rx(e[1])),!0},yl,_i=(function(){var a=Date.now,e=500,t=33,n=a(),s=n,o=1e3/240,u=o,c=[],d,h,p,g,_,S,E=function M(v){var y=a()-s,w=v===!0,L,R,D,N;if((y>e||y<0)&&(n+=y-t),s+=y,D=s-n,L=D-u,(L>0||w)&&(N=++g.frame,_=D-g.time*1e3,g.time=D=D/1e3,u+=L+(L>=o?0:o-L),R=1),w||(d=h(M)),R)for(S=0;S<c.length;S++)c[S](D,_,N,v)};return g={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(v){return _/(1e3/(v||60))},wake:function(){sx&&(!op&&Ip()&&(rr=op=window,Up=rr.document||{},Mi.gsap=li,(rr.gsapVersions||(rr.gsapVersions=[])).push(li.version),ax(Pc||rr.GreenSockGlobals||!rr.gsap&&rr||{}),Tx.forEach(wx)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&g.sleep(),h=p||function(v){return setTimeout(v,u-g.time*1e3+1|0)},yl=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(d),yl=0,h=xl},lagSmoothing:function(v,y){e=v||1/0,t=Math.min(y||33,e)},fps:function(v){o=1e3/(v||240),u=g.time*1e3+o},add:function(v,y,w){var L=y?function(R,D,N,T){v(R,D,N,T),g.remove(L)}:v;return g.remove(v),c[w?"unshift":"push"](L),oo(),L},remove:function(v,y){~(y=c.indexOf(v))&&c.splice(y,1)&&S>=y&&S--},_listeners:c},g})(),oo=function(){return!yl&&_i.wake()},St={},IC=/^[\d.\-M][\d.\-,\s]/,UC=/["']/g,FC=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),s=n[0],o=1,u=n.length,c,d,h;o<u;o++)d=n[o],c=o!==u-1?d.lastIndexOf(","):d.length,h=d.substr(0,c),t[s]=isNaN(h)?h.replace(UC,"").trim():+h,s=d.substr(c+1).trim();return t},OC=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<n?e.indexOf(")",n+1):n)},BC=function(e){var t=(e+"").split("("),n=St[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[FC(t[1])]:OC(e).split(",").map(fx)):St._CE&&IC.test(e)?St._CE("",e):n},kC=function(e){return function(t){return 1-e(1-t)}},Qs=function(e,t){return e&&(rn(e)?e:St[e]||BC(e))||t},sa=function(e,t,n,s){n===void 0&&(n=function(d){return 1-t(1-d)}),s===void 0&&(s=function(d){return d<.5?t(d*2)/2:1-t((1-d)*2)/2});var o={easeIn:t,easeOut:n,easeInOut:s},u;return si(e,function(c){St[c]=Mi[c]=o,St[u=c.toLowerCase()]=n;for(var d in o)St[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=St[c+"."+d]=o[d]}),o},Px=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},uh=function a(e,t,n){var s=t>=1?t:1,o=(n||(e?.3:.45))/(t<1?t:1),u=o/ap*(Math.asin(1/s)||0),c=function(p){return p===1?1:s*Math.pow(2,-10*p)*uC((p-u)*o)+1},d=e==="out"?c:e==="in"?function(h){return 1-c(1-h)}:Px(c);return o=ap/o,d.config=function(h,p){return a(e,h,p)},d},ch=function a(e,t){t===void 0&&(t=1.70158);var n=function(u){return u?--u*u*((t+1)*u+t)+1:0},s=e==="out"?n:e==="in"?function(o){return 1-n(1-o)}:Px(n);return s.config=function(o){return a(e,o)},s};si("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var t=e<5?e+1:e;sa(a+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});St.Linear.easeNone=St.none=St.Linear.easeIn;sa("Elastic",uh("in"),uh("out"),uh());(function(a,e){var t=1/e,n=2*t,s=2.5*t,o=function(c){return c<t?a*c*c:c<n?a*Math.pow(c-1.5/e,2)+.75:c<s?a*(c-=2.25/e)*c+.9375:a*Math.pow(c-2.625/e,2)+.984375};sa("Bounce",function(u){return 1-o(1-u)},o)})(7.5625,2.75);sa("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});sa("Circ",function(a){return-(tx(1-a*a)-1)});sa("Sine",function(a){return a===1?1:-lC(a*aC)+1});sa("Back",ch("in"),ch("out"),ch());St.SteppedEase=St.steps=Mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,s=e+(t?0:1),o=t?1:0,u=1-Nt;return function(c){return((s*Nl(0,u,c)|0)+o)*n}}};_l.ease=St["quad.out"];si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return Bp+=a+","+a+"Params,"});var bx=function(e,t){this.id=oC++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ux,this.set=t?t.getSetter:Wp},Ml=(function(){function a(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ao(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),yl||_i.wake()}var e=a.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ao(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,s){if(oo(),!arguments.length)return this._tTime;var o=this._dp;if(o&&o.smoothChildTiming&&this._ts){for(Yc(this,n),!o._dp||o.parent||px(o,this);o&&o.parent;)o.parent._time!==o._start+(o._ts>=0?o._tTime/o._ts:(o.totalDuration()-o._tTime)/-o._ts)&&o.totalTime(o._tTime,!0),o=o.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&or(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Nt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),cx(this,n,s)),this},e.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+D0(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},e.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+D0(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,s){var o=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*o,s):this._repeat?so(this._tTime,o)+1:1},e.timeScale=function(n,s){if(!arguments.length)return this._rts===-Nt?0:this._rts;if(this._rts===n)return this;var o=this.parent&&this._ts?Dc(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Nt?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||o>0&&o<c)&&this.totalTime(Nl(-Math.abs(this._delay),c,o),s!==!1),qc(this),xC(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oo(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,o=this.progress()===1&&Math.abs(this._zTime)!==Nt,u;if(o)for(this._tTime-=Nt,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=s+Nt){o=!1;break}u=u._next}this.totalTime(s,o)}return this},e.startTime=function(n){if(arguments.length){this._start=Kt(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&or(s,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Dc(s.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=mC);var s=Ln;return Ln=n,zp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ln=s,this},e.globalTime=function(n){for(var s=this,o=arguments.length?n:s.rawTime();s;)o=s._start+o/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):o},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,N0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,N0(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,s){return this.totalTime(Li(this,n),ri(s))},e.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,ri(s)),this._dur||(this._zTime=-Nt),this},e.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},e.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Nt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Nt,this},e.isActive=function(){var n=this.parent||this._dp,s=this._start,o;return!!(!n||this._ts&&this._initted&&n.isActive()&&(o=n.rawTime(!0))>=s&&o<this.endTime(!0)-Nt)},e.eventCallback=function(n,s,o){var u=this.vars;return arguments.length>1?(s?(u[n]=s,o&&(u[n+"Params"]=o),n==="onUpdate"&&(this._onUpdate=s)):delete u[n],this):u[n]},e.then=function(n){var s=this,o=s._prom;return new Promise(function(u){var c=rn(n)?n:dx,d=function(){var p=s.then;s.then=null,o&&o(),rn(c)&&(c=c(s))&&(c.then||c===s)&&(s.then=p),u(c),s.then=p};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?d():s._prom=d})},e.kill=function(){sl(this)},a})();Ei(Ml.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Nt,_prom:0,_ps:!1,_rts:1});var ni=(function(a){ex(e,a);function e(n,s){var o;return n===void 0&&(n={}),o=a.call(this,n)||this,o.labels={},o.smoothChildTiming=!!n.smoothChildTiming,o.autoRemoveChildren=!!n.autoRemoveChildren,o._sort=ri(n.sortChildren),Zt&&or(n.parent||Zt,Pr(o),s),n.reversed&&o.reverse(),n.paused&&o.paused(!0),n.scrollTrigger&&mx(Pr(o),n.scrollTrigger),o}var t=e.prototype;return t.to=function(s,o,u){return ul(0,arguments,this),this},t.from=function(s,o,u){return ul(1,arguments,this),this},t.fromTo=function(s,o,u,c){return ul(2,arguments,this),this},t.set=function(s,o,u){return o.duration=0,o.parent=this,ll(o).repeatDelay||(o.repeat=0),o.immediateRender=!!o.immediateRender,new hn(s,o,Li(this,u),1),this},t.call=function(s,o,u){return or(this,hn.delayedCall(0,s,o),u)},t.staggerTo=function(s,o,u,c,d,h,p){return u.duration=o,u.stagger=u.stagger||c,u.onComplete=h,u.onCompleteParams=p,u.parent=this,new hn(s,u,Li(this,d)),this},t.staggerFrom=function(s,o,u,c,d,h,p){return u.runBackwards=1,ll(u).immediateRender=ri(u.immediateRender),this.staggerTo(s,o,u,c,d,h,p)},t.staggerFromTo=function(s,o,u,c,d,h,p,g){return c.startAt=u,ll(c).immediateRender=ri(c.immediateRender),this.staggerTo(s,o,c,d,h,p,g)},t.render=function(s,o,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=s<=0?0:Kt(s),g=this._zTime<0!=s<0&&(this._initted||!h),_,S,E,M,v,y,w,L,R,D,N,T;if(this!==Zt&&p>d&&s>=0&&(p=d),p!==this._tTime||u||g){if(c!==this._time&&h&&(p+=this._time-c,s+=this._time-c),_=p,R=this._start,L=this._ts,y=!L,g&&(h||(c=this._zTime),(s||!o)&&(this._zTime=s)),this._repeat){if(N=this._yoyo,v=h+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(v*100+s,o,u);if(_=Kt(p%v),p===d?(M=this._repeat,_=h):(D=Kt(p/v),M=~~D,M&&M===D&&(_=h,M--),_>h&&(_=h)),D=so(this._tTime,v),!c&&this._tTime&&D!==M&&this._tTime-D*v-this._dur<=0&&(D=M),N&&M&1&&(_=h-_,T=1),M!==D&&!this._lock){var P=N&&D&1,B=P===(N&&M&1);if(M<D&&(P=!P),c=P?0:p%h?h:p,this._lock=1,this.render(c||(T?0:Kt(M*v)),o,!h)._lock=0,this._tTime=p,!o&&this.parent&&vi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,D=M),c&&c!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,d=this._tDur,B&&(this._lock=2,c=P?h:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!y)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=EC(this,Kt(c),Kt(_)),w&&(p-=_-(_=w._start))),this._tTime=p,this._time=_,this._act=!!L,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,c=0),!c&&p&&h&&!o&&!D&&(vi(this,"onStart"),this._tTime!==p))return this;if(_>=c&&s>=0)for(S=this._first;S;){if(E=S._next,(S._act||_>=S._start)&&S._ts&&w!==S){if(S.parent!==this)return this.render(s,o,u);if(S.render(S._ts>0?(_-S._start)*S._ts:(S._dirty?S.totalDuration():S._tDur)+(_-S._start)*S._ts,o,u),_!==this._time||!this._ts&&!y){w=0,E&&(p+=this._zTime=-Nt);break}}S=E}else{S=this._last;for(var O=s<0?s:_;S;){if(E=S._prev,(S._act||O<=S._end)&&S._ts&&w!==S){if(S.parent!==this)return this.render(s,o,u);if(S.render(S._ts>0?(O-S._start)*S._ts:(S._dirty?S.totalDuration():S._tDur)+(O-S._start)*S._ts,o,u||Ln&&zp(S)),_!==this._time||!this._ts&&!y){w=0,E&&(p+=this._zTime=O?-Nt:Nt);break}}S=E}}if(w&&!o&&(this.pause(),w.render(_>=c?0:-Nt)._zTime=_>=c?1:-1,this._ts))return this._start=R,qc(this),this.render(s,o,u);this._onUpdate&&!o&&vi(this,"onUpdate",!0),(p===d&&this._tTime>=this.totalDuration()||!p&&c)&&(R===this._start||Math.abs(L)!==Math.abs(this._ts))&&(this._lock||((s||!h)&&(p===d&&this._ts>0||!p&&this._ts<0)&&ys(this,1),!o&&!(s<0&&!c)&&(p||c||!d)&&(vi(this,p===d&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<d&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,o){var u=this;if(Fr(o)||(o=Li(this,o,s)),!(s instanceof Ml)){if(Gn(s))return s.forEach(function(c){return u.add(c,o)}),this;if(Rn(s))return this.addLabel(s,o);if(rn(s))s=hn.delayedCall(0,s);else return this}return this!==s?or(this,s,o):this},t.getChildren=function(s,o,u,c){s===void 0&&(s=!0),o===void 0&&(o=!0),u===void 0&&(u=!0),c===void 0&&(c=-Ii);for(var d=[],h=this._first;h;)h._start>=c&&(h instanceof hn?o&&d.push(h):(u&&d.push(h),s&&d.push.apply(d,h.getChildren(!0,o,u)))),h=h._next;return d},t.getById=function(s){for(var o=this.getChildren(1,1,1),u=o.length;u--;)if(o[u].vars.id===s)return o[u]},t.remove=function(s){return Rn(s)?this.removeLabel(s):rn(s)?this.killTweensOf(s):(s.parent===this&&Xc(this,s),s===this._recent&&(this._recent=this._last),Zs(this))},t.totalTime=function(s,o){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(_i.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),a.prototype.totalTime.call(this,s,o),this._forcing=0,this):this._tTime},t.addLabel=function(s,o){return this.labels[s]=Li(this,o),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,o,u){var c=hn.delayedCall(0,o||xl,u);return c.data="isPause",this._hasPause=1,or(this,c,Li(this,s))},t.removePause=function(s){var o=this._first;for(s=Li(this,s);o;)o._start===s&&o.data==="isPause"&&ys(o),o=o._next},t.killTweensOf=function(s,o,u){for(var c=this.getTweensOf(s,u),d=c.length;d--;)ds!==c[d]&&c[d].kill(s,o);return this},t.getTweensOf=function(s,o){for(var u=[],c=Ui(s),d=this._first,h=Fr(o),p;d;)d instanceof hn?gC(d._targets,c)&&(h?(!ds||d._initted&&d._ts)&&d.globalTime(0)<=o&&d.globalTime(d.totalDuration())>o:!o||d.isActive())&&u.push(d):(p=d.getTweensOf(c,o)).length&&u.push.apply(u,p),d=d._next;return u},t.tweenTo=function(s,o){o=o||{};var u=this,c=Li(u,s),d=o,h=d.startAt,p=d.onStart,g=d.onStartParams,_=d.immediateRender,S,E=hn.to(u,Ei({ease:o.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:o.duration||Math.abs((c-(h&&"time"in h?h.time:u._time))/u.timeScale())||Nt,onStart:function(){if(u.pause(),!S){var v=o.duration||Math.abs((c-(h&&"time"in h?h.time:u._time))/u.timeScale());E._dur!==v&&ao(E,v,0,1).render(E._time,!0,!0),S=1}p&&p.apply(E,g||[])}},o));return _?E.render(0):E},t.tweenFromTo=function(s,o,u){return this.tweenTo(o,Ei({startAt:{time:Li(this,s)}},u))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),I0(this,Li(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),I0(this,Li(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Nt)},t.shiftChildren=function(s,o,u){u===void 0&&(u=0);var c=this._first,d=this.labels,h;for(s=Kt(s);c;)c._start>=u&&(c._start+=s,c._end+=s),c=c._next;if(o)for(h in d)d[h]>=u&&(d[h]+=s);return Zs(this)},t.invalidate=function(s){var o=this._first;for(this._lock=0;o;)o.invalidate(s),o=o._next;return a.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var o=this._first,u;o;)u=o._next,this.remove(o),o=u;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Zs(this)},t.totalDuration=function(s){var o=0,u=this,c=u._last,d=Ii,h,p,g;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-s:s));if(u._dirty){for(g=u.parent;c;)h=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,or(u,c,p-c._delay,1)._lock=0):d=p,p<0&&c._ts&&(o-=p,(!g&&!u._dp||g&&g.smoothChildTiming)&&(u._start+=Kt(p/u._ts),u._time-=p,u._tTime-=p),u.shiftChildren(-p,!1,-1/0),d=0),c._end>o&&c._ts&&(o=c._end),c=h;ao(u,u===Zt&&u._time>o?u._time:o,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(s){if(Zt._ts&&(cx(Zt,Dc(s,Zt)),lx=_i.frame),_i.frame>=b0){b0+=yi.autoSleep||120;var o=Zt._first;if((!o||!o._ts)&&yi.autoSleep&&_i._listeners.length<2){for(;o&&!o._ts;)o=o._next;o||_i.sleep()}}},e})(Ml);Ei(ni.prototype,{_lock:0,_hasPause:0,_forcing:0});var zC=function(e,t,n,s,o,u,c){var d=new ai(this._pt,e,t,0,1,Ux,null,o),h=0,p=0,g,_,S,E,M,v,y,w;for(d.b=n,d.e=s,n+="",s+="",(y=~s.indexOf("random("))&&(s=Sl(s)),u&&(w=[n,s],u(w,e,t),n=w[0],s=w[1]),_=n.match(ah)||[];g=ah.exec(s);)E=g[0],M=s.substring(h,g.index),S?S=(S+1)%5:M.substr(-5)==="rgba("&&(S=1),E!==_[p++]&&(v=parseFloat(_[p-1])||0,d._pt={_next:d._pt,p:M||p===1?M:",",s:v,c:E.charAt(1)==="="?Za(v,E)-v:parseFloat(E)-v,m:S&&S<4?Math.round:0},h=ah.lastIndex);return d.c=h<s.length?s.substring(h,s.length):"",d.fp=c,(rx.test(s)||y)&&(d.e=0),this._pt=d,d},Hp=function(e,t,n,s,o,u,c,d,h,p){rn(s)&&(s=s(o||0,e,u));var g=e[t],_=n!=="get"?n:rn(g)?h?e[t.indexOf("set")||!rn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():g,S=rn(g)?h?XC:Nx:Vp,E;if(Rn(s)&&(~s.indexOf("random(")&&(s=Sl(s)),s.charAt(1)==="="&&(E=Za(_,s)+(zn(_)||0),(E||E===0)&&(s=E))),!p||_!==s||hp)return!isNaN(_*s)&&s!==""?(E=new ai(this._pt,e,t,+_||0,s-(_||0),typeof g=="boolean"?YC:Ix,0,S),h&&(E.fp=h),c&&E.modifier(c,this,e),this._pt=E):(!g&&!(t in e)&&Fp(t,s),zC.call(this,e,t,_,s,S,d||yi.stringFilter,h))},HC=function(e,t,n,s,o){if(rn(e)&&(e=cl(e,o,t,n,s)),!pr(e)||e.style&&e.nodeType||Gn(e)||nx(e))return Rn(e)?cl(e,o,t,n,s):e;var u={},c;for(c in e)u[c]=cl(e[c],o,t,n,s);return u},Lx=function(e,t,n,s,o,u){var c,d,h,p;if(gi[e]&&(c=new gi[e]).init(o,c.rawVars?t[e]:HC(t[e],s,o,u,n),n,s,u)!==!1&&(n._pt=d=new ai(n._pt,o,e,0,1,c.render,c,0,c.priority),n!==Ya))for(h=n._ptLookup[n._targets.indexOf(o)],p=c._props.length;p--;)h[c._props[p]]=d;return c},ds,hp,Gp=function a(e,t,n){var s=e.vars,o=s.ease,u=s.startAt,c=s.immediateRender,d=s.lazy,h=s.onUpdate,p=s.runBackwards,g=s.yoyoEase,_=s.keyframes,S=s.autoRevert,E=e._dur,M=e._startAt,v=e._targets,y=e.parent,w=y&&y.data==="nested"?y.vars.targets:v,L=e._overwrite==="auto"&&!Dp,R=e.timeline,D=s.easeReverse||g,N,T,P,B,O,V,Q,ee,z,te,oe,W,Z;if(R&&(!_||!o)&&(o="none"),e._ease=Qs(o,_l.ease),e._rEase=D&&(Qs(D)||e._ease),e._from=!R&&!!s.runBackwards,e._from&&(e.ratio=1),!R||_&&!s.stagger){if(ee=v[0]?Ks(v[0]).harness:0,W=ee&&s[ee.prop],N=Lc(s,Op),M&&(M._zTime<0&&M.progress(1),t<0&&p&&c&&!S?M.render(-1,!0):M.revert(p&&E?_c:pC),M._lazy=0),u){if(ys(e._startAt=hn.set(v,Ei({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!M&&ri(d),startAt:null,delay:0,onUpdate:h&&function(){return vi(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ln||!c&&!S)&&e._startAt.revert(_c),c&&E&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(p&&E&&!M){if(t&&(c=!1),P=Ei({overwrite:!1,data:"isFromStart",lazy:c&&!M&&ri(d),immediateRender:c,stagger:0,parent:y},N),W&&(P[ee.prop]=W),ys(e._startAt=hn.set(v,P)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ln?e._startAt.revert(_c):e._startAt.render(-1,!0)),e._zTime=t,!c)a(e._startAt,Nt,Nt);else if(!t)return}for(e._pt=e._ptCache=0,d=E&&ri(d)||d&&!E,T=0;T<v.length;T++){if(O=v[T],Q=O._gsap||kp(v)[T]._gsap,e._ptLookup[T]=te={},lp[Q.id]&&gs.length&&bc(),oe=w===v?T:w.indexOf(O),ee&&(z=new ee).init(O,W||N,e,oe,w)!==!1&&(e._pt=B=new ai(e._pt,O,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(Y){te[Y]=B}),z.priority&&(V=1)),!ee||W)for(P in N)gi[P]&&(z=Lx(P,N,e,oe,O,w))?z.priority&&(V=1):te[P]=B=Hp.call(e,O,P,"get",N[P],oe,w,0,s.stringFilter);e._op&&e._op[T]&&e.kill(O,e._op[T]),L&&e._pt&&(ds=e,Zt.killTweensOf(O,te,e.globalTime(t)),Z=!e.parent,ds=0),e._pt&&d&&(lp[Q.id]=1)}V&&Fx(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!Z,_&&t<=0&&R.render(Ii,!0,!0)},GC=function(e,t,n,s,o,u,c,d){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,g,_,S;if(!h)for(h=e._ptCache[t]=[],_=e._ptLookup,S=e._targets.length;S--;){if(p=_[S][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return hp=1,e.vars[t]="+=0",Gp(e,c),hp=0,d?vl(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(S=h.length;S--;)g=h[S],p=g._pt||g,p.s=(s||s===0)&&!o?s:p.s+(s||0)+u*p.c,p.c=n-p.s,g.e&&(g.e=ln(n)+zn(g.e)),g.b&&(g.b=p.s+zn(g.b))},VC=function(e,t){var n=e[0]?Ks(e[0]).harness:0,s=n&&n.aliases,o,u,c,d;if(!s)return t;o=ro({},t);for(u in s)if(u in o)for(d=s[u].split(","),c=d.length;c--;)o[d[c]]=o[u];return o},WC=function(e,t,n,s){var o=t.ease||s||"power1.inOut",u,c;if(Gn(t))c=n[e]||(n[e]=[]),t.forEach(function(d,h){return c.push({t:h/(t.length-1)*100,v:d,e:o})});else for(u in t)c=n[u]||(n[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:t[u],e:o})},cl=function(e,t,n,s,o){return rn(e)?e.call(t,n,s,o):Rn(e)&&~e.indexOf("random(")?Sl(e):e},Ic=Bp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Dx={};si(Ic+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Dx[a]=1});Ic=Ic.split(",");var hn=(function(a){ex(e,a);function e(n,s,o,u){var c;typeof s=="number"&&(o.duration=s,s=o,o=null),c=a.call(this,u?s:ll(s))||this;var d=c.vars,h=d.duration,p=d.delay,g=d.immediateRender,_=d.stagger,S=d.overwrite,E=d.keyframes,M=d.defaults,v=d.scrollTrigger,y=s.parent||Zt,w=(Gn(n)||nx(n)?Fr(n[0]):"length"in s)?[n]:Ui(n),L,R,D,N,T,P,B,O;if(c._targets=w.length?kp(w):vl("GSAP target "+n+" not found. https://gsap.com",!yi.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=S,E||_||uc(h)||uc(p)){s=c.vars;var V=s.easeReverse||s.yoyoEase;if(L=c.timeline=new ni({data:"nested",defaults:M||{},targets:y&&y.data==="nested"?y.vars.targets:w}),L.kill(),L.parent=L._dp=Pr(c),L._start=0,_||uc(h)||uc(p)){if(N=w.length,B=_&&xx(_),pr(_))for(T in _)~Ic.indexOf(T)&&(O||(O={}),O[T]=_[T]);for(R=0;R<N;R++)D=Lc(s,Dx),D.stagger=0,V&&(D.easeReverse=V),O&&ro(D,O),P=w[R],D.duration=+cl(h,Pr(c),R,P,w),D.delay=(+cl(p,Pr(c),R,P,w)||0)-c._delay,!_&&N===1&&D.delay&&(c._delay=p=D.delay,c._start+=p,D.delay=0),L.to(P,D,B?B(R,P,w):0),L._ease=St.none;L.duration()?h=p=0:c.timeline=0}else if(E){ll(Ei(L.vars.defaults,{ease:"none"})),L._ease=Qs(E.ease||s.ease||"none");var Q=0,ee,z,te;if(Gn(E))E.forEach(function(oe){return L.to(w,oe,">")}),L.duration();else{D={};for(T in E)T==="ease"||T==="easeEach"||WC(T,E[T],D,E.easeEach);for(T in D)for(ee=D[T].sort(function(oe,W){return oe.t-W.t}),Q=0,R=0;R<ee.length;R++)z=ee[R],te={ease:z.e,duration:(z.t-(R?ee[R-1].t:0))/100*h},te[T]=z.v,L.to(w,te,Q),Q+=te.duration;L.duration()<h&&L.to({},{duration:h-L.duration()})}}h||c.duration(h=L.duration())}else c.timeline=0;return S===!0&&!Dp&&(ds=Pr(c),Zt.killTweensOf(w),ds=0),or(y,Pr(c),o),s.reversed&&c.reverse(),s.paused&&c.paused(!0),(g||!h&&!E&&c._start===Kt(y._time)&&ri(g)&&SC(Pr(c))&&y.data!=="nested")&&(c._tTime=-Nt,c.render(Math.max(0,-p)||0)),v&&mx(Pr(c),v),c}var t=e.prototype;return t.render=function(s,o,u){var c=this._time,d=this._tDur,h=this._dur,p=s<0,g=s>d-Nt&&!p?d:s<Nt?0:s,_,S,E,M,v,y,w,L;if(!h)MC(this,s,o,u);else if(g!==this._tTime||!s||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(_=g,L=this.timeline,this._repeat){if(M=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+s,o,u);if(_=Kt(g%M),g===d?(E=this._repeat,_=h):(v=Kt(g/M),E=~~v,E&&E===v?(_=h,E--):_>h&&(_=h)),y=this._yoyo&&E&1,y&&(_=h-_),v=so(this._tTime,M),_===c&&!u&&this._initted&&E===v)return this._tTime=g,this;E!==v&&this.vars.repeatRefresh&&!y&&!this._lock&&_!==M&&this._initted&&(this._lock=u=1,this.render(Kt(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(gx(this,p?s:_,u,o,g))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&E!==v))return this;if(h!==this._dur)return this.render(s,o,u)}if(this._rEase){var R=_<c;if(R!==this._inv){var D=R?c:h-c;this._inv=R,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=D?(R?-1:1)/D:0,this._invScale=R?-this.ratio:1-this.ratio,this._invEase=R?this._rEase:this._ease}this.ratio=w=this._invRatio+this._invScale*this._invEase((_-this._invTime)*this._invRecip)}else this.ratio=w=this._ease(_/h);if(this._from&&(this.ratio=w=1-w),this._tTime=g,this._time=_,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&g&&!o&&!v&&(vi(this,"onStart"),this._tTime!==g))return this;for(S=this._pt;S;)S.r(w,S.d),S=S._next;L&&L.render(s<0?s:L._dur*L._ease(_/this._dur),o,u)||this._startAt&&(this._zTime=s),this._onUpdate&&!o&&(p&&up(this,s,o,u),vi(this,"onUpdate")),this._repeat&&E!==v&&this.vars.onRepeat&&!o&&this.parent&&vi(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(p&&!this._onUpdate&&up(this,s,!0,!0),(s||!h)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&ys(this,1),!o&&!(p&&!c)&&(g||c||y)&&(vi(this,g===d?"onComplete":"onReverseComplete",!0),this._prom&&!(g<d&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),a.prototype.invalidate.call(this,s)},t.resetTo=function(s,o,u,c,d){yl||_i.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||Gp(this,h),p=this._ease(h/this._dur),GC(this,s,o,u,c,p,h,d)?this.resetTo(s,o,u,c,1):(Yc(this,0),this.parent||hx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,o){if(o===void 0&&(o="all"),!s&&(!o||o==="all"))return this._lazy=this._pt=0,this.parent?sl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ln),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(s,o,ds&&ds.vars.overwrite!==!0)._first||sl(this),this.parent&&u!==this.timeline.totalDuration()&&ao(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=s?Ui(s):c,h=this._ptLookup,p=this._pt,g,_,S,E,M,v,y;if((!o||o==="all")&&vC(c,d))return o==="all"&&(this._pt=0),sl(this);for(g=this._op=this._op||[],o!=="all"&&(Rn(o)&&(M={},si(o,function(w){return M[w]=1}),o=M),o=VC(c,o)),y=c.length;y--;)if(~d.indexOf(c[y])){_=h[y],o==="all"?(g[y]=o,E=_,S={}):(S=g[y]=g[y]||{},E=o);for(M in E)v=_&&_[M],v&&((!("kill"in v.d)||v.d.kill(M)===!0)&&Xc(this,v,"_pt"),delete _[M]),S!=="all"&&(S[M]=1)}return this._initted&&!this._pt&&p&&sl(this),this},e.to=function(s,o){return new e(s,o,arguments[2])},e.from=function(s,o){return ul(1,arguments)},e.delayedCall=function(s,o,u,c){return new e(o,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:o,onReverseComplete:o,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(s,o,u){return ul(2,arguments)},e.set=function(s,o){return o.duration=0,o.repeatDelay||(o.repeat=0),new e(s,o)},e.killTweensOf=function(s,o,u){return Zt.killTweensOf(s,o,u)},e})(Ml);Ei(hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});si("staggerTo,staggerFrom,staggerFromTo",function(a){hn[a]=function(){var e=new ni,t=cp.call(arguments,0);return t.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,t)}});var Vp=function(e,t,n){return e[t]=n},Nx=function(e,t,n){return e[t](n)},XC=function(e,t,n,s){return e[t](s.fp,n)},qC=function(e,t,n){return e.setAttribute(t,n)},Wp=function(e,t){return rn(e[t])?Nx:Np(e[t])&&e.setAttribute?qC:Vp},Ix=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},YC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ux=function(e,t){var n=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+s,n=n._next;s+=t.c}t.set(t.t,t.p,s,t)},Xp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},$C=function(e,t,n,s){for(var o=this._pt,u;o;)u=o._next,o.p===s&&o.modifier(e,t,n),o=u},KC=function(e){for(var t=this._pt,n,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?Xc(this,t,"_pt"):t.dep||(n=1),t=s;return!n},ZC=function(e,t,n,s){s.mSet(e,t,s.m.call(s.tween,n,s.mt),s)},Fx=function(e){for(var t=e._pt,n,s,o,u;t;){for(n=t._next,s=o;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:u)?t._prev._next=t:o=t,(t._next=s)?s._prev=t:u=t,t=n}e._pt=o},ai=(function(){function a(t,n,s,o,u,c,d,h,p){this.t=n,this.s=o,this.c=u,this.p=s,this.r=c||Ix,this.d=d||this,this.set=h||Vp,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=a.prototype;return e.modifier=function(n,s,o){this.mSet=this.mSet||this.set,this.set=ZC,this.m=n,this.mt=o,this.tween=s},a})();si(Bp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Op[a]=1});Mi.TweenMax=Mi.TweenLite=hn;Mi.TimelineLite=Mi.TimelineMax=ni;Zt=new ni({sortChildren:!1,defaults:_l,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yi.stringFilter=Cx;var Js=[],xc={},QC=[],F0=0,JC=0,fh=function(e){return(xc[e]||QC).map(function(t){return t()})},El=function(){var e=Date.now(),t=[];e-F0>2&&(fh("matchMediaInit"),Js.forEach(function(n){var s=n.queries,o=n.conditions,u,c,d,h;for(c in s)u=rr.matchMedia(s[c]).matches,u&&(d=1),u!==o[c]&&(o[c]=u,h=1);h&&(n.revert(),d&&t.push(n))}),fh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),F0=e,fh("matchMedia"))},Ox=(function(){function a(t,n){this.selector=n&&fp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=JC++,t&&this.add(t)}var e=a.prototype;return e.add=function(n,s,o){rn(n)&&(o=s,s=n,n=rn);var u=this,c=function(){var h=Xt,p=u.selector,g;return h&&h!==u&&h.data.push(u),o&&(u.selector=fp(o)),Xt=u,g=s.apply(u,arguments),rn(g)&&u._r.push(g),Xt=h,u.selector=p,u.isReverted=!1,g};return u.last=c,n===rn?c(u,function(d){return u.add(null,d)}):n?u[n]=c:c},e.ignore=function(n){var s=Xt;Xt=null,n(this),Xt=s},e.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof a?n.push.apply(n,s.getTweens()):s instanceof hn&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,s){var o=this;if(n?(function(){for(var c=o.getTweens(),d=o.data.length,h;d--;)h=o.data[d],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,g){return g.g-p.g||-1/0}).forEach(function(p){return p.t.revert(n)}),d=o.data.length;d--;)h=o.data[d],h instanceof ni?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof hn)&&h.revert&&h.revert(n);o._r.forEach(function(p){return p(n,o)}),o.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),s){for(var u=Js.length;u--;)Js[u].id===this.id&&Js.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(El):c.removeEventListener("change",El)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},a})(),jC=(function(){function a(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=a.prototype;return e.add=function(n,s,o){pr(n)||(n={matches:n});var u=new Ox(0,o||this.scope),c=u.conditions={},d,h,p;Xt&&!u.selector&&(u.selector=Xt.selector),this.contexts.push(u),s=u.add("onMatch",s),u.queries=n;for(h in n)h==="all"?p=1:(d=rr.matchMedia(n[h]),d&&(Js.indexOf(u)<0&&Js.push(u),(c[h]=d.matches)&&(p=1),d.addListener?d.addListener(El):d.addEventListener("change",El),(u._mqs||(u._mqs=[])).push(d)));return p&&s(u,function(g){return u.add(null,g)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},a})(),Uc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(s){return wx(s)})},timeline:function(e){return new ni(e)},getTweensOf:function(e,t){return Zt.getTweensOf(e,t)},getProperty:function(e,t,n,s){Rn(e)&&(e=Ui(e)[0]);var o=Ks(e||{}).get,u=n?dx:fx;return n==="native"&&(n=""),e&&(t?u((gi[t]&&gi[t].get||o)(e,t,n,s)):function(c,d,h){return u((gi[c]&&gi[c].get||o)(e,c,d,h))})},quickSetter:function(e,t,n){if(e=Ui(e),e.length>1){var s=e.map(function(p){return li.quickSetter(p,t,n)}),o=s.length;return function(p){for(var g=o;g--;)s[g](p)}}e=e[0]||{};var u=gi[t],c=Ks(e),d=c.harness&&(c.harness.aliases||{})[t]||t,h=u?function(p){var g=new u;Ya._pt=0,g.init(e,n?p+n:p,Ya,0,[e]),g.render(1,g),Ya._pt&&Xp(1,Ya)}:c.set(e,d);return u?h:function(p){return h(e,d,n?p+n:p,c,1)}},quickTo:function(e,t,n){var s,o=li.to(e,Ei((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),u=function(d,h,p){return o.resetTo(t,d,h,p)};return u.tween=o,u},isTweening:function(e){return Zt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Qs(e.ease,_l.ease)),L0(_l,e||{})},config:function(e){return L0(yi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,s=e.plugins,o=e.defaults,u=e.extendTimeline;(s||"").split(",").forEach(function(c){return c&&!gi[c]&&!Mi[c]&&vl(t+" effect requires "+c+" plugin.")}),oh[t]=function(c,d,h){return n(Ui(c),Ei(d||{},o),h)},u&&(ni.prototype[t]=function(c,d,h){return this.add(oh[t](c,pr(d)?d:(h=d)&&{},this),h)})},registerEase:function(e,t){St[e]=Qs(t)},parseEase:function(e,t){return arguments.length?Qs(e,t):St},getById:function(e){return Zt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ni(e),s,o;for(n.smoothChildTiming=ri(e.smoothChildTiming),Zt.remove(n),n._dp=0,n._time=n._tTime=Zt._time,s=Zt._first;s;)o=s._next,(t||!(!s._dur&&s instanceof hn&&s.vars.onComplete===s._targets[0]))&&or(n,s,s._start-s._delay),s=o;return or(Zt,n,0),n},context:function(e,t){return e?new Ox(e,t):Xt},matchMedia:function(e){return new jC(e)},matchMediaRefresh:function(){return Js.forEach(function(e){var t=e.conditions,n,s;for(s in t)t[s]&&(t[s]=!1,n=1);n&&e.revert()})||El()},addEventListener:function(e,t){var n=xc[e]||(xc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=xc[e],s=n&&n.indexOf(t);s>=0&&n.splice(s,1)},utils:{wrap:bC,wrapYoyo:LC,distribute:xx,random:yx,snap:Sx,normalize:PC,getUnit:zn,clamp:wC,splitColor:Ax,toArray:Ui,selector:fp,mapRange:Ex,pipe:RC,unitize:CC,interpolate:DC,shuffle:vx},install:ax,effects:oh,ticker:_i,updateRoot:ni.updateRoot,plugins:gi,globalTimeline:Zt,core:{PropTween:ai,globals:ox,Tween:hn,Timeline:ni,Animation:Ml,getCache:Ks,_removeLinkedListItem:Xc,reverting:function(){return Ln},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Dp=e}}};si("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Uc[a]=hn[a]});_i.add(ni.updateRoot);Ya=Uc.to({},{duration:0});var eP=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},tP=function(e,t){var n=e._targets,s,o,u;for(s in t)for(o=n.length;o--;)u=e._ptLookup[o][s],u&&(u=u.d)&&(u._pt&&(u=eP(u,s)),u&&u.modifier&&u.modifier(t[s],e,n[o],s))},dh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,o,u){u._onInit=function(c){var d,h;if(Rn(o)&&(d={},si(o,function(p){return d[p]=1}),o=d),t){d={};for(h in o)d[h]=t(o[h]);o=d}tP(c,o)}}}},li=Uc.registerPlugin({name:"attr",init:function(e,t,n,s,o){var u,c,d;this.tween=n;for(u in t)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",t[u],s,o,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,t){for(var n=t._pt;n;)Ln?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},dh("roundProps",dp),dh("modifiers"),dh("snap",Sx))||Uc;hn.version=ni.version=li.version="3.15.1";sx=1;Ip()&&oo();St.Power0;St.Power1;St.Power2;St.Power3;St.Power4;St.Linear;St.Quad;St.Cubic;St.Quart;St.Quint;St.Strong;St.Elastic;St.Back;St.SteppedEase;St.Bounce;St.Sine;St.Expo;St.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var O0,hs,Qa,qp,Ys,B0,Yp,nP=function(){return typeof window<"u"},Or={},qs=180/Math.PI,Ja=Math.PI/180,Wa=Math.atan2,k0=1e8,$p=/([A-Z])/g,iP=/(left|right|width|margin|padding|x)/i,rP=/[\s,\(]\S/,cr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},pp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},sP=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},aP=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},oP=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},lP=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Bx=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kx=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},uP=function(e,t,n){return e.style[t]=n},cP=function(e,t,n){return e.style.setProperty(t,n)},fP=function(e,t,n){return e._gsap[t]=n},dP=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},hP=function(e,t,n,s,o){var u=e._gsap;u.scaleX=u.scaleY=n,u.renderTransform(o,u)},pP=function(e,t,n,s,o){var u=e._gsap;u[t]=n,u.renderTransform(o,u)},Qt="transform",oi=Qt+"Origin",mP=function a(e,t){var n=this,s=this.target,o=s.style,u=s._gsap;if(e in Or&&o){if(this.tfm=this.tfm||{},e!=="transform")e=cr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return n.tfm[c]=br(s,c)}):this.tfm[e]=u.x?u[e]:br(s,e),e===oi&&(this.tfm.zOrigin=u.zOrigin);else return cr.transform.split(",").forEach(function(c){return a.call(n,c,t)});if(this.props.indexOf(Qt)>=0)return;u.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(oi,t,"")),e=Qt}(o||t)&&this.props.push(e,t,o[e])},zx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},gP=function(){var e=this.props,t=this.target,n=t.style,s=t._gsap,o,u;for(o=0;o<e.length;o+=3)e[o+1]?e[o+1]===2?t[e[o]](e[o+2]):t[e[o]]=e[o+2]:e[o+2]?n[e[o]]=e[o+2]:n.removeProperty(e[o].substr(0,2)==="--"?e[o]:e[o].replace($p,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)s[u]=this.tfm[u];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),o=Yp(),(!o||!o.isStart)&&!n[Qt]&&(zx(n),s.zOrigin&&n[oi]&&(n[oi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Hx=function(e,t){var n={target:e,props:[],revert:gP,save:mP};return e._gsap||li.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return n.save(s)}),n},Gx,mp=function(e,t){var n=hs.createElementNS?hs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):hs.createElement(e);return n&&n.style?n:hs.createElement(e)},xi=function a(e,t,n){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace($p,"-$1").toLowerCase())||s.getPropertyValue(t)||!n&&a(e,lo(t)||t,1)||""},z0="O,Moz,ms,Ms,Webkit".split(","),lo=function(e,t,n){var s=t||Ys,o=s.style,u=5;if(e in o&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(z0[u]+e in o););return u<0?null:(u===3?"ms":u>=0?z0[u]:"")+e},gp=function(){nP()&&window.document&&(O0=window,hs=O0.document,Qa=hs.documentElement,Ys=mp("div")||{style:{}},mp("div"),Qt=lo(Qt),oi=Qt+"Origin",Ys.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Gx=!!lo("perspective"),Yp=li.core.reverting,qp=1)},H0=function(e){var t=e.ownerSVGElement,n=mp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),o;s.style.display="block",n.appendChild(s),Qa.appendChild(n);try{o=s.getBBox()}catch{}return n.removeChild(s),Qa.removeChild(n),o},G0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Vx=function(e){var t,n;try{t=e.getBBox()}catch{t=H0(e),n=1}return t&&(t.width||t.height)||n||(t=H0(e)),t&&!t.width&&!t.x&&!t.y?{x:+G0(e,["x","cx","x1"])||0,y:+G0(e,["y","cy","y1"])||0,width:0,height:0}:t},Wx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Vx(e))},Ms=function(e,t){if(t){var n=e.style,s;t in Or&&t!==oi&&(t=Qt),n.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(s==="--"?t:t.replace($p,"-$1").toLowerCase())):n.removeAttribute(t)}},ps=function(e,t,n,s,o,u){var c=new ai(e._pt,t,n,0,1,u?kx:Bx);return e._pt=c,c.b=s,c.e=o,e._props.push(n),c},V0={deg:1,rad:1,turn:1},_P={grid:1,flex:1},Es=function a(e,t,n,s){var o=parseFloat(n)||0,u=(n+"").trim().substr((o+"").length)||"px",c=Ys.style,d=iP.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(d?"Width":"Height"),g=100,_=s==="px",S=s==="%",E,M,v,y;if(s===u||!o||V0[s]||V0[u])return o;if(u!=="px"&&!_&&(o=a(e,t,n,"px")),y=e.getCTM&&Wx(e),(S||u==="%")&&(Or[t]||~t.indexOf("adius")))return E=y?e.getBBox()[d?"width":"height"]:e[p],ln(S?o/E*g:o/100*E);if(c[d?"width":"height"]=g+(_?u:s),M=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!h?e:e.parentNode,y&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===hs||!M.appendChild)&&(M=hs.body),v=M._gsap,v&&S&&v.width&&d&&v.time===_i.time&&!v.uncache)return ln(o/v.width*g);if(S&&(t==="height"||t==="width")){var w=e.style[t];e.style[t]=g+s,E=e[p],w?e.style[t]=w:Ms(e,t)}else(S||u==="%")&&!_P[xi(M,"display")]&&(c.position=xi(e,"position")),M===e&&(c.position="static"),M.appendChild(Ys),E=Ys[p],M.removeChild(Ys),c.position="absolute";return d&&S&&(v=Ks(M),v.time=_i.time,v.width=M[p]),ln(_?E*o/g:E&&o?g/E*o:0)},br=function(e,t,n,s){var o;return qp||gp(),t in cr&&t!=="transform"&&(t=cr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Or[t]&&t!=="transform"?(o=wl(e,s),o=t!=="transformOrigin"?o[t]:o.svg?o.origin:Oc(xi(e,oi))+" "+o.zOrigin+"px"):(o=e.style[t],(!o||o==="auto"||s||~(o+"").indexOf("calc("))&&(o=Fc[t]&&Fc[t](e,t,n)||xi(e,t)||ux(e,t)||(t==="opacity"?1:0))),n&&!~(o+"").trim().indexOf(" ")?Es(e,t,o,n)+n:o},vP=function(e,t,n,s){if(!n||n==="none"){var o=lo(t,e,1),u=o&&xi(e,o,1);u&&u!==n?(t=o,n=u):t==="borderColor"&&(n=xi(e,"borderTopColor"))}var c=new ai(this._pt,e.style,t,0,1,Ux),d=0,h=0,p,g,_,S,E,M,v,y,w,L,R,D;if(c.b=n,c.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=xi(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(M=e.style[t],e.style[t]=s,s=xi(e,t)||s,M?e.style[t]=M:Ms(e,t)),p=[n,s],Cx(p),n=p[0],s=p[1],_=n.match(qa)||[],D=s.match(qa)||[],D.length){for(;g=qa.exec(s);)v=g[0],w=s.substring(d,g.index),E?E=(E+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(E=1),v!==(M=_[h++]||"")&&(S=parseFloat(M)||0,R=M.substr((S+"").length),v.charAt(1)==="="&&(v=Za(S,v)+R),y=parseFloat(v),L=v.substr((y+"").length),d=qa.lastIndex-L.length,L||(L=L||yi.units[t]||R,d===s.length&&(s+=L,c.e+=L)),R!==L&&(S=Es(e,t,M,L)||0),c._pt={_next:c._pt,p:w||h===1?w:",",s:S,c:y-S,m:E&&E<4||t==="zIndex"?Math.round:0});c.c=d<s.length?s.substring(d,s.length):""}else c.r=t==="display"&&s==="none"?kx:Bx;return rx.test(s)&&(c.e=0),this._pt=c,c},W0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},xP=function(e){var t=e.split(" "),n=t[0],s=t[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(e=n,n=s,s=e),t[0]=W0[n]||n,t[1]=W0[s]||s,t.join(" ")},SP=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,s=n.style,o=t.u,u=n._gsap,c,d,h;if(o==="all"||o===!0)s.cssText="",d=1;else for(o=o.split(","),h=o.length;--h>-1;)c=o[h],Or[c]&&(d=1,c=c==="transformOrigin"?oi:Qt),Ms(n,c);d&&(Ms(n,Qt),u&&(u.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",wl(n,1),u.uncache=1,zx(s)))}},Fc={clearProps:function(e,t,n,s,o){if(o.data!=="isFromStart"){var u=e._pt=new ai(e._pt,t,n,0,0,SP);return u.u=s,u.pr=-10,u.tween=o,e._props.push(n),1}}},Tl=[1,0,0,1,0,0],Xx={},qx=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},X0=function(e){var t=xi(e,Qt);return qx(t)?Tl:t.substr(7).match(ix).map(ln)},Kp=function(e,t){var n=e._gsap||Ks(e),s=e.style,o=X0(e),u,c,d,h;return n.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,o=[d.a,d.b,d.c,d.d,d.e,d.f],o.join(",")==="1,0,0,1,0,0"?Tl:o):(o===Tl&&!e.offsetParent&&e!==Qa&&!n.svg&&(d=s.display,s.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,c=e.nextElementSibling,Qa.appendChild(e)),o=X0(e),d?s.display=d:Ms(e,"display"),h&&(c?u.insertBefore(e,c):u?u.appendChild(e):Qa.removeChild(e))),t&&o.length>6?[o[0],o[1],o[4],o[5],o[12],o[13]]:o)},_p=function(e,t,n,s,o,u){var c=e._gsap,d=o||Kp(e,!0),h=c.xOrigin||0,p=c.yOrigin||0,g=c.xOffset||0,_=c.yOffset||0,S=d[0],E=d[1],M=d[2],v=d[3],y=d[4],w=d[5],L=t.split(" "),R=parseFloat(L[0])||0,D=parseFloat(L[1])||0,N,T,P,B;n?d!==Tl&&(T=S*v-E*M)&&(P=R*(v/T)+D*(-M/T)+(M*w-v*y)/T,B=R*(-E/T)+D*(S/T)-(S*w-E*y)/T,R=P,D=B):(N=Vx(e),R=N.x+(~L[0].indexOf("%")?R/100*N.width:R),D=N.y+(~(L[1]||L[0]).indexOf("%")?D/100*N.height:D)),s||s!==!1&&c.smooth?(y=R-h,w=D-p,c.xOffset=g+(y*S+w*M)-y,c.yOffset=_+(y*E+w*v)-w):c.xOffset=c.yOffset=0,c.xOrigin=R,c.yOrigin=D,c.smooth=!!s,c.origin=t,c.originIsAbsolute=!!n,e.style[oi]="0px 0px",u&&(ps(u,c,"xOrigin",h,R),ps(u,c,"yOrigin",p,D),ps(u,c,"xOffset",g,c.xOffset),ps(u,c,"yOffset",_,c.yOffset)),e.setAttribute("data-svg-origin",R+" "+D)},wl=function(e,t){var n=e._gsap||new bx(e);if("x"in n&&!t&&!n.uncache)return n;var s=e.style,o=n.scaleX<0,u="px",c="deg",d=getComputedStyle(e),h=xi(e,oi)||"0",p,g,_,S,E,M,v,y,w,L,R,D,N,T,P,B,O,V,Q,ee,z,te,oe,W,Z,Y,K,I,X,me,J,ge;return p=g=_=M=v=y=w=L=R=0,S=E=1,n.svg=!!(e.getCTM&&Wx(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(s[Qt]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[Qt]!=="none"?d[Qt]:"")),s.scale=s.rotate=s.translate="none"),T=Kp(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),h=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",W=""):W=!t&&e.getAttribute("data-svg-origin"),_p(e,W||h,!!W||n.originIsAbsolute,n.smooth!==!1,T)),D=n.xOrigin||0,N=n.yOrigin||0,T!==Tl&&(V=T[0],Q=T[1],ee=T[2],z=T[3],p=te=T[4],g=oe=T[5],T.length===6?(S=Math.sqrt(V*V+Q*Q),E=Math.sqrt(z*z+ee*ee),M=V||Q?Wa(Q,V)*qs:0,w=ee||z?Wa(ee,z)*qs+M:0,w&&(E*=Math.abs(Math.cos(w*Ja))),n.svg&&(p-=D-(D*V+N*ee),g-=N-(D*Q+N*z))):(ge=T[6],me=T[7],K=T[8],I=T[9],X=T[10],J=T[11],p=T[12],g=T[13],_=T[14],P=Wa(ge,X),v=P*qs,P&&(B=Math.cos(-P),O=Math.sin(-P),W=te*B+K*O,Z=oe*B+I*O,Y=ge*B+X*O,K=te*-O+K*B,I=oe*-O+I*B,X=ge*-O+X*B,J=me*-O+J*B,te=W,oe=Z,ge=Y),P=Wa(-ee,X),y=P*qs,P&&(B=Math.cos(-P),O=Math.sin(-P),W=V*B-K*O,Z=Q*B-I*O,Y=ee*B-X*O,J=z*O+J*B,V=W,Q=Z,ee=Y),P=Wa(Q,V),M=P*qs,P&&(B=Math.cos(P),O=Math.sin(P),W=V*B+Q*O,Z=te*B+oe*O,Q=Q*B-V*O,oe=oe*B-te*O,V=W,te=Z),v&&Math.abs(v)+Math.abs(M)>359.9&&(v=M=0,y=180-y),S=ln(Math.sqrt(V*V+Q*Q+ee*ee)),E=ln(Math.sqrt(oe*oe+ge*ge)),P=Wa(te,oe),w=Math.abs(P)>2e-4?P*qs:0,R=J?1/(J<0?-J:J):0),n.svg&&(W=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!qx(xi(e,Qt)),W&&e.setAttribute("transform",W))),Math.abs(w)>90&&Math.abs(w)<270&&(o?(S*=-1,w+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,w+=w<=0?180:-180)),t=t||n.uncache,n.x=p-((n.xPercent=p&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+u,n.y=g-((n.yPercent=g&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-g)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+u,n.z=_+u,n.scaleX=ln(S),n.scaleY=ln(E),n.rotation=ln(M)+c,n.rotationX=ln(v)+c,n.rotationY=ln(y)+c,n.skewX=w+c,n.skewY=L+c,n.transformPerspective=R+u,(n.zOrigin=parseFloat(h.split(" ")[2])||!t&&n.zOrigin||0)&&(s[oi]=Oc(h)),n.xOffset=n.yOffset=0,n.force3D=yi.force3D,n.renderTransform=n.svg?MP:Gx?Yx:yP,n.uncache=0,n},Oc=function(e){return(e=e.split(" "))[0]+" "+e[1]},hh=function(e,t,n){var s=zn(t);return ln(parseFloat(t)+parseFloat(Es(e,"x",n+"px",s)))+s},yP=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Yx(e,t)},Ws="0deg",tl="0px",Xs=") ",Yx=function(e,t){var n=t||this,s=n.xPercent,o=n.yPercent,u=n.x,c=n.y,d=n.z,h=n.rotation,p=n.rotationY,g=n.rotationX,_=n.skewX,S=n.skewY,E=n.scaleX,M=n.scaleY,v=n.transformPerspective,y=n.force3D,w=n.target,L=n.zOrigin,R="",D=y==="auto"&&e&&e!==1||y===!0;if(L&&(g!==Ws||p!==Ws)){var N=parseFloat(p)*Ja,T=Math.sin(N),P=Math.cos(N),B;N=parseFloat(g)*Ja,B=Math.cos(N),u=hh(w,u,T*B*-L),c=hh(w,c,-Math.sin(N)*-L),d=hh(w,d,P*B*-L+L)}v!==tl&&(R+="perspective("+v+Xs),(s||o)&&(R+="translate("+s+"%, "+o+"%) "),(D||u!==tl||c!==tl||d!==tl)&&(R+=d!==tl||D?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+Xs),h!==Ws&&(R+="rotate("+h+Xs),p!==Ws&&(R+="rotateY("+p+Xs),g!==Ws&&(R+="rotateX("+g+Xs),(_!==Ws||S!==Ws)&&(R+="skew("+_+", "+S+Xs),(E!==1||M!==1)&&(R+="scale("+E+", "+M+Xs),w.style[Qt]=R||"translate(0, 0)"},MP=function(e,t){var n=t||this,s=n.xPercent,o=n.yPercent,u=n.x,c=n.y,d=n.rotation,h=n.skewX,p=n.skewY,g=n.scaleX,_=n.scaleY,S=n.target,E=n.xOrigin,M=n.yOrigin,v=n.xOffset,y=n.yOffset,w=n.forceCSS,L=parseFloat(u),R=parseFloat(c),D,N,T,P,B;d=parseFloat(d),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,d+=p),d||h?(d*=Ja,h*=Ja,D=Math.cos(d)*g,N=Math.sin(d)*g,T=Math.sin(d-h)*-_,P=Math.cos(d-h)*_,h&&(p*=Ja,B=Math.tan(h-p),B=Math.sqrt(1+B*B),T*=B,P*=B,p&&(B=Math.tan(p),B=Math.sqrt(1+B*B),D*=B,N*=B)),D=ln(D),N=ln(N),T=ln(T),P=ln(P)):(D=g,P=_,N=T=0),(L&&!~(u+"").indexOf("px")||R&&!~(c+"").indexOf("px"))&&(L=Es(S,"x",u,"px"),R=Es(S,"y",c,"px")),(E||M||v||y)&&(L=ln(L+E-(E*D+M*T)+v),R=ln(R+M-(E*N+M*P)+y)),(s||o)&&(B=S.getBBox(),L=ln(L+s/100*B.width),R=ln(R+o/100*B.height)),B="matrix("+D+","+N+","+T+","+P+","+L+","+R+")",S.setAttribute("transform",B),w&&(S.style[Qt]=B)},EP=function(e,t,n,s,o){var u=360,c=Rn(o),d=parseFloat(o)*(c&&~o.indexOf("rad")?qs:1),h=d-s,p=s+h+"deg",g,_;return c&&(g=o.split("_")[1],g==="short"&&(h%=u,h!==h%(u/2)&&(h+=h<0?u:-u)),g==="cw"&&h<0?h=(h+u*k0)%u-~~(h/u)*u:g==="ccw"&&h>0&&(h=(h-u*k0)%u-~~(h/u)*u)),e._pt=_=new ai(e._pt,t,n,s,h,sP),_.e=p,_.u="deg",e._props.push(n),_},q0=function(e,t){for(var n in t)e[n]=t[n];return e},TP=function(e,t,n){var s=q0({},n._gsap),o="perspective,force3D,transformOrigin,svgOrigin",u=n.style,c,d,h,p,g,_,S,E;s.svg?(h=n.getAttribute("transform"),n.setAttribute("transform",""),u[Qt]=t,c=wl(n,1),Ms(n,Qt),n.setAttribute("transform",h)):(h=getComputedStyle(n)[Qt],u[Qt]=t,c=wl(n,1),u[Qt]=h);for(d in Or)h=s[d],p=c[d],h!==p&&o.indexOf(d)<0&&(S=zn(h),E=zn(p),g=S!==E?Es(n,d,h,E):parseFloat(h),_=parseFloat(p),e._pt=new ai(e._pt,c,d,g,_-g,pp),e._pt.u=E||0,e._props.push(d));q0(c,s)};si("padding,margin,Width,Radius",function(a,e){var t="Top",n="Right",s="Bottom",o="Left",u=(e<3?[t,n,s,o]:[t+o,t+n,s+n,s+o]).map(function(c){return e<2?a+c:"border"+c+a});Fc[e>1?"border"+a:a]=function(c,d,h,p,g){var _,S;if(arguments.length<4)return _=u.map(function(E){return br(c,E,h)}),S=_.join(" "),S.split(_[0]).length===5?_[0]:S;_=(p+"").split(" "),S={},u.forEach(function(E,M){return S[E]=_[M]=_[M]||_[(M-1)/2|0]}),c.init(d,S,g)}});var $x={name:"css",register:gp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,s,o){var u=this._props,c=e.style,d=n.vars.startAt,h,p,g,_,S,E,M,v,y,w,L,R,D,N,T,P,B;qp||gp(),this.styles=this.styles||Hx(e),P=this.styles.props,this.tween=n;for(M in t)if(M!=="autoRound"&&(p=t[M],!(gi[M]&&Lx(M,t,n,s,e,o)))){if(S=typeof p,E=Fc[M],S==="function"&&(p=p.call(n,s,e,o),S=typeof p),S==="string"&&~p.indexOf("random(")&&(p=Sl(p)),E)E(this,e,M,p,n)&&(T=1);else if(M.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",_s.lastIndex=0,_s.test(h)||(v=zn(h),y=zn(p),y?v!==y&&(h=Es(e,M,h,y)+y):v&&(p+=v)),this.add(c,"setProperty",h,p,s,o,0,0,M),u.push(M),P.push(M,0,c[M]);else if(S!=="undefined"){if(d&&M in d?(h=typeof d[M]=="function"?d[M].call(n,s,e,o):d[M],Rn(h)&&~h.indexOf("random(")&&(h=Sl(h)),zn(h+"")||h==="auto"||(h+=yi.units[M]||zn(br(e,M))||""),(h+"").charAt(1)==="="&&(h=br(e,M))):h=br(e,M),_=parseFloat(h),w=S==="string"&&p.charAt(1)==="="&&p.substr(0,2),w&&(p=p.substr(2)),g=parseFloat(p),M in cr&&(M==="autoAlpha"&&(_===1&&br(e,"visibility")==="hidden"&&g&&(_=0),P.push("visibility",0,c.visibility),ps(this,c,"visibility",_?"inherit":"hidden",g?"inherit":"hidden",!g)),M!=="scale"&&M!=="transform"&&(M=cr[M],~M.indexOf(",")&&(M=M.split(",")[0]))),L=M in Or,L){if(this.styles.save(M),B=p,S==="string"&&p.substring(0,6)==="var(--"){if(p=xi(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var O=e.style.perspective;e.style.perspective=p,p=xi(e,"perspective"),O?e.style.perspective=O:Ms(e,"perspective")}g=parseFloat(p)}if(R||(D=e._gsap,D.renderTransform&&!t.parseTransform||wl(e,t.parseTransform),N=t.smoothOrigin!==!1&&D.smooth,R=this._pt=new ai(this._pt,c,Qt,0,1,D.renderTransform,D,0,-1),R.dep=1),M==="scale")this._pt=new ai(this._pt,D,"scaleY",D.scaleY,(w?Za(D.scaleY,w+g):g)-D.scaleY||0,pp),this._pt.u=0,u.push("scaleY",M),M+="X";else if(M==="transformOrigin"){P.push(oi,0,c[oi]),p=xP(p),D.svg?_p(e,p,0,N,0,this):(y=parseFloat(p.split(" ")[2])||0,y!==D.zOrigin&&ps(this,D,"zOrigin",D.zOrigin,y),ps(this,c,M,Oc(h),Oc(p)));continue}else if(M==="svgOrigin"){_p(e,p,1,N,0,this);continue}else if(M in Xx){EP(this,D,M,_,w?Za(_,w+p):p);continue}else if(M==="smoothOrigin"){ps(this,D,"smooth",D.smooth,p);continue}else if(M==="force3D"){D[M]=p;continue}else if(M==="transform"){TP(this,p,e);continue}}else M in c||(M=lo(M)||M);if(L||(g||g===0)&&(_||_===0)&&!rP.test(p)&&M in c)v=(h+"").substr((_+"").length),g||(g=0),y=zn(p)||(M in yi.units?yi.units[M]:v),v!==y&&(_=Es(e,M,h,y)),this._pt=new ai(this._pt,L?D:c,M,_,(w?Za(_,w+g):g)-_,!L&&(y==="px"||M==="zIndex")&&t.autoRound!==!1?lP:pp),this._pt.u=y||0,L&&B!==p?(this._pt.b=h,this._pt.e=B,this._pt.r=oP):v!==y&&y!=="%"&&(this._pt.b=h,this._pt.r=aP);else if(M in c)vP.call(this,e,M,h,w?w+p:p);else if(M in e)this.add(e,M,h||e[M],w?w+p:p,s,o);else if(M!=="parseTransform"){Fp(M,p);continue}L||(M in c?P.push(M,0,c[M]):typeof e[M]=="function"?P.push(M,2,e[M]()):P.push(M,1,h||e[M])),u.push(M)}}T&&Fx(this)},render:function(e,t){if(t.tween._time||!Yp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:br,aliases:cr,getSetter:function(e,t,n){var s=cr[t];return s&&s.indexOf(",")<0&&(t=s),t in Or&&t!==oi&&(e._gsap.x||br(e,"x"))?n&&B0===n?t==="scale"?dP:fP:(B0=n||{})&&(t==="scale"?hP:pP):e.style&&!Np(e.style[t])?uP:~t.indexOf("-")?cP:Wp(e,t)},core:{_removeProperty:Ms,_getMatrix:Kp}};li.utils.checkPrefix=lo;li.core.getStyleSaver=Hx;(function(a,e,t,n){var s=si(a+","+e+","+t,function(o){Or[o]=1});si(e,function(o){yi.units[o]="deg",Xx[o]=1}),cr[s[13]]=a+","+e,si(n,function(o){var u=o.split(":");cr[u[1]]=s[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){yi.units[a]="px"});li.registerPlugin($x);var Kx=li.registerPlugin($x)||li;Kx.core.Tween;const Cr=[{title:"Home",media:"/images/slide-1.JPG",content:"This is the content of slide 1."},{title:"About",media:"/images/slide-2.JPG",content:"This is the content of slide 2."},{title:"Projects",media:"/images/slide-3.JPG",content:"This is the content of slide 3."},{title:"Contact",media:"/images/slide-4.JPG",content:"This is the content of slide 4."}],wP=2.5,AP=5e3,Y0=50,RP=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,CP=`
  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uProgress;
  uniform vec2 uResolution;
  uniform vec2 uTexture1Size;
  uniform vec2 uTexture2Size;

  uniform float uRefractionStrength;
  uniform float uChromaticAberration;
  uniform float uBubbleClarity;
  uniform float uEdgeGlow;
  uniform float uLiquidFlow;

  varying vec2 vUv;

  vec2 getCoverUV(vec2 uv, vec2 textureSize) {
    vec2 s = uResolution / textureSize;
    float scale = max(s.x, s.y);
    vec2 scaledSize = textureSize * scale;
    vec2 offset = (uResolution - scaledSize) * 0.5;
    return (uv * uResolution - offset) / scaledSize;
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(noise(i), noise(i + vec2(1.0, 0.0)), f.x),
      mix(noise(i + vec2(0.0, 1.0)), noise(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  vec4 glassEffect(vec2 uv, float progress) {
    float glassStrength = 0.08 * uRefractionStrength;
    float chromaticAberration = 0.02 * uChromaticAberration;
    float waveDistortion = 0.025;
    float clearCenterSize = 0.3 * uBubbleClarity;
    float surfaceRipples = 0.004;
    float liquidFlow = 0.015 * uLiquidFlow;
    float rimLightWidth = 0.05;
    float glassEdgeWidth = 0.025;

    float brightnessPhase = smoothstep(0.8, 1.0, progress);
    float rimLightIntensity = 0.08 * (1.0 - brightnessPhase) * uEdgeGlow;
    float glassEdgeOpacity = 0.06 * (1.0 - brightnessPhase) * uEdgeGlow;

    vec2 center = vec2(0.5, 0.5);
    vec2 p = uv * uResolution;

    vec2 uv1 = getCoverUV(uv, uTexture1Size);
    vec2 uv2_base = getCoverUV(uv, uTexture2Size);

    float maxRadius = length(uResolution) * 0.85;
    float bubbleRadius = progress * maxRadius;
    vec2 sphereCenter = center * uResolution;

    float dist = length(p - sphereCenter);
    float normalizedDist = dist / max(bubbleRadius, 0.001);
    vec2 direction = (dist > 0.0) ? (p - sphereCenter) / dist : vec2(0.0);
    float inside = smoothstep(bubbleRadius + 3.0, bubbleRadius - 3.0, dist);

    float distanceFactor = smoothstep(clearCenterSize, 1.0, normalizedDist);
    float time = progress * 5.0;

    vec2 liquidSurface = vec2(
      smoothNoise(uv * 100.0 + time * 0.3),
      smoothNoise(uv * 100.0 + time * 0.2 + 50.0)
    ) - 0.5;
    liquidSurface *= surfaceRipples * distanceFactor;

    vec2 distortedUV = uv2_base;
    if (inside > 0.0) {
      float refractionOffset = glassStrength * pow(distanceFactor, 1.5);
      vec2 flowDirection = normalize(direction + vec2(sin(time), cos(time * 0.7)) * 0.3);
      distortedUV -= flowDirection * refractionOffset;

      float wave1 = sin(normalizedDist * 22.0 - time * 3.5);
      float wave2 = sin(normalizedDist * 35.0 + time * 2.8) * 0.7;
      float wave3 = sin(normalizedDist * 50.0 - time * 4.2) * 0.5;
      float combinedWave = (wave1 + wave2 + wave3) / 3.0;

      float waveOffset = combinedWave * waveDistortion * distanceFactor;
      distortedUV -= direction * waveOffset + liquidSurface;

      vec2 flowOffset = vec2(
        sin(time + normalizedDist * 10.0),
        cos(time * 0.8 + normalizedDist * 8.0)
      ) * liquidFlow * distanceFactor * inside;
      distortedUV += flowOffset;
    }

    vec4 newImg;
    if (inside > 0.0) {
      float aberrationOffset = chromaticAberration * pow(distanceFactor, 1.2);
      vec2 uv_r = distortedUV + direction * aberrationOffset * 1.2;
      vec2 uv_g = distortedUV + direction * aberrationOffset * 0.2;
      vec2 uv_b = distortedUV - direction * aberrationOffset * 0.8;
      float r = texture2D(uTexture2, uv_r).r;
      float g = texture2D(uTexture2, uv_g).g;
      float b = texture2D(uTexture2, uv_b).b;
      newImg = vec4(r, g, b, 1.0);
    } else {
      newImg = texture2D(uTexture2, uv2_base);
    }

    if (inside > 0.0 && rimLightIntensity > 0.0) {
      float rim = smoothstep(1.0 - rimLightWidth, 1.0, normalizedDist) *
                  (1.0 - smoothstep(1.0, 1.01, normalizedDist));
      newImg.rgb += rim * rimLightIntensity;

      float edge = smoothstep(1.0 - glassEdgeWidth, 1.0, normalizedDist) *
                   (1.0 - smoothstep(1.0, 1.01, normalizedDist));
      newImg.rgb = mix(newImg.rgb, vec3(1.0), edge * glassEdgeOpacity);
    }

    vec4 currentImg = texture2D(uTexture1, uv1);

    if (progress > 0.95) {
      vec4 pureNewImg = texture2D(uTexture2, uv2_base);
      float endTransition = (progress - 0.95) / 0.05;
      newImg = mix(newImg, pureNewImg, endTransition);
    }

    return mix(currentImg, newImg, inside);
  }

  void main() {
    gl_FragColor = glassEffect(vUv, uProgress);
  }
`;function PP(a){const e=document.createElement("div");e.style.cssText=`
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: #000; display: flex; justify-content: center;
    align-items: center; z-index: 10000; transition: opacity 0.8s ease;
  `;const t=document.createElement("canvas");t.width=300,t.height=300;const n=t.getContext("2d");e.appendChild(t),document.body.appendChild(e);const s=150,o=150,u=[{radius:20,count:8},{radius:35,count:12},{radius:50,count:16},{radius:65,count:20},{radius:80,count:24}],c=2e3;let d=null,h;const p=_=>-(Math.cos(Math.PI*_)-1)/2;function g(_){d||(d=_);const S=(_-d)*.001;n.clearRect(0,0,300,300),n.beginPath(),n.arc(s,o,3,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.9)",n.fill(),u.forEach((E,M)=>{for(let v=0;v<E.count;v++){const y=v/E.count*Math.PI*2,w=S*2-M*.4,L=p((Math.sin(w)+1)/2)*6-3,R=s+Math.cos(y)*(E.radius+L),D=o+Math.sin(y)*(E.radius+L),N=.3+p((Math.sin(w+v*.2)+1)/2)*.7;n.beginPath(),n.arc(R,D,2,0,Math.PI*2),n.fillStyle=`rgba(255,255,255,${N})`,n.fill()}}),_-d<c?h=requestAnimationFrame(g):(cancelAnimationFrame(h),e.style.opacity="0",setTimeout(()=>{e.remove(),setTimeout(()=>a.classList.add("loaded"),500)},800))}h=requestAnimationFrame(g)}function bP(){const a=Be.useRef(null),e=Be.useRef(null),t=Be.useRef(null);return Be.useEffect(()=>{const n=t.current,s=a.current,o=e.current;let u=0,c=!1,d,h,p,g,_=[],S=null,E=null,M=0,v=0;PP(n),p=new GE,g=new Gv(-1,1,1,-1,0,1),h=new sC({canvas:s,antialias:!1,alpha:!1}),h.setSize(window.innerWidth,window.innerHeight),h.setPixelRatio(Math.min(window.devicePixelRatio,2)),d=new Ss({uniforms:{uTexture1:{value:null},uTexture2:{value:null},uProgress:{value:0},uResolution:{value:new xt(window.innerWidth,window.innerHeight)},uTexture1Size:{value:new xt(1,1)},uTexture2Size:{value:new xt(1,1)},uRefractionStrength:{value:1},uChromaticAberration:{value:1},uBubbleClarity:{value:1},uEdgeGlow:{value:1},uLiquidFlow:{value:1}},vertexShader:RP,fragmentShader:CP});const y=new Ll(2,2),w=new xs(y,d);p.add(w);const L=new cT;let R=0;Cr.forEach((I,X)=>{L.load(I.media,me=>{me.minFilter=me.magFilter=$n,me.userData={size:new xt(me.image.width,me.image.height)},_[X]=me,R++,R===Cr.length&&(d.uniforms.uTexture1.value=_[0],d.uniforms.uTexture2.value=_[1],d.uniforms.uTexture1Size.value=_[0].userData.size,d.uniforms.uTexture2Size.value=_[1].userData.size,D())},void 0,me=>console.warn(`Failed to load ${I.media}`,me))}),Cr.forEach((I,X)=>{const me=document.createElement("div");me.className=`slide-nav-item ${X===0?"active":""}`,me.innerHTML=`
        <div class="slide-progress-line"><div class="slide-progress-fill"></div></div>
        <div class="slide-nav-title">${I.title}</div>
      `,me.addEventListener("click",J=>{J.stopPropagation(),X!==u&&!c&&T(X)}),o.appendChild(me)});function D(){N();let I=0;const X=100/AP*Y0;S=setInterval(()=>{I+=X,V(u,Math.min(I,100)),I>=100&&(N(),Q(u),c||P())},Y0)}function N(){S&&(clearInterval(S),S=null)}function T(I){if(c||I===u)return;N(),ee(u);const X=_[u],me=_[I];!X||!me||(c=!0,d.uniforms.uTexture1.value=X,d.uniforms.uTexture2.value=me,d.uniforms.uTexture1Size.value=X.userData.size,d.uniforms.uTexture2Size.value=me.userData.size,u=I,B(),O(),Kx.fromTo(d.uniforms.uProgress,{value:0},{value:1,duration:wP,ease:"power2.inOut",onComplete:()=>{d.uniforms.uProgress.value=0,d.uniforms.uTexture1.value=me,d.uniforms.uTexture1Size.value=me.userData.size,c=!1,setTimeout(D,100)}}))}function P(){if(c)return;const I=(u+1)%Cr.length;T(I)}function B(){const I=document.getElementById("slideNumber"),X=document.getElementById("slideTotal");I&&(I.textContent=String(u+1).padStart(2,"0")),X&&(X.textContent=String(Cr.length).padStart(2,"0"))}function O(){o.querySelectorAll(".slide-nav-item").forEach((X,me)=>X.classList.toggle("active",me===u))}function V(I,X){const me=o.querySelectorAll(".slide-nav-item");if(me[I]){const J=me[I].querySelector(".slide-progress-fill");J.style.width=`${X}%`,J.style.opacity="1"}}function Q(I){const X=o.querySelectorAll(".slide-nav-item");if(X[I]){const me=X[I].querySelector(".slide-progress-fill");me.style.opacity="0",setTimeout(()=>{me.style.width="0%"},300)}}function ee(I){const X=o.querySelectorAll(".slide-nav-item");if(X[I]){const me=X[I].querySelector(".slide-progress-fill");me.style.transition="width 0.2s ease-out",me.style.width="0%",setTimeout(()=>{me.style.transition="width 0.1s ease, opacity 0.3s ease"},200)}}const z=I=>{I.target.closest(".slides-navigation")||c||(N(),ee(u),P())},te=I=>{if(I.code==="Space"||I.code==="ArrowRight")I.preventDefault(),c||(N(),ee(u),P());else if(I.code==="ArrowLeft"&&(I.preventDefault(),!c)){N(),ee(u);const X=(u-1+Cr.length)%Cr.length;T(X)}},oe=I=>{M=I.changedTouches[0].screenX},W=I=>{if(v=I.changedTouches[0].screenX,!(Math.abs(v-M)<50)){if(v<M&&!c)N(),ee(u),P();else if(v>M&&!c){N(),ee(u);const X=(u-1+Cr.length)%Cr.length;T(X)}}},Z=()=>{h.setSize(window.innerWidth,window.innerHeight),d.uniforms.uResolution.value.set(window.innerWidth,window.innerHeight)},Y=()=>{document.hidden?N():c||D()};document.addEventListener("click",z),document.addEventListener("keydown",te),document.addEventListener("touchstart",oe),document.addEventListener("touchend",W),window.addEventListener("resize",Z),document.addEventListener("visibilitychange",Y);function K(){E=requestAnimationFrame(K),h.render(p,g)}return K(),()=>{cancelAnimationFrame(E),N(),document.removeEventListener("click",z),document.removeEventListener("keydown",te),document.removeEventListener("touchstart",oe),document.removeEventListener("touchend",W),window.removeEventListener("resize",Z),document.removeEventListener("visibilitychange",Y),h.dispose()}},[]),it.jsxs("main",{className:"slider-wrapper",ref:t,children:[it.jsx("canvas",{ref:a,className:"webgl-canvas"}),it.jsx("span",{className:"slide-number",id:"slideNumber",children:"01"}),it.jsx("span",{className:"slide-total",id:"slideTotal",children:"04"}),it.jsx("nav",{className:"slides-navigation",ref:e})]})}class LP extends uo.Component{constructor(e){super(e),this.state={skills:["Javascript","React","Node.js","Python"]}}render(){return it.jsxs("section",{className:"about",children:[it.jsx("h2",{children:" About Me"}),it.jsx("p",{children:" Short bio goes here."}),it.jsx("h3",{children:" Skills "}),it.jsx("ul",{children:this.state.skills.map((e,t)=>it.jsx("li",{children:e},t))})]})}}function DP(){const[a,e]=uo.useState({name:"",email:"",message:""});return it.jsxs("section",{className:"contact",children:[it.jsx("h2",{children:"Contact"}),it.jsxs("form",{onSubmit:t=>t.preventDefault(),children:[it.jsx("input",{name:"name",value:a.name,onChange:t=>e({...a,name:t.target.value}),placeholder:"Name"}),it.jsx("input",{name:"email",value:a.email,onChange:t=>e({...a,email:t.target.value}),placeholder:"Email"}),it.jsx("textarea",{name:"message",value:a.message,onChange:t=>e({...a,message:t.target.value}),placeholder:"Message"}),it.jsx("button",{type:"submit",children:"Send"})]})]})}const NP=[{title:"Project 1",description:"Description of Project 1"},{title:"Project 2",description:"Description of Project 2"},{title:"Project 3",description:"Description of Project 3"}];function IP(){return it.jsxs("section",{className:"projects",children:[it.jsx("h2",{children:" Projects "}),NP.map((a,e)=>it.jsxs("div",{className:"project-card",children:[it.jsx("h3",{children:a.title}),it.jsx("p",{children:a.description})]},e))]})}class UP extends uo.Component{render(){return it.jsxs("nav",{className:"navbar",children:[it.jsx("h1",{children:"My Portfolio"}),it.jsxs("ul",{children:[it.jsx("li",{children:it.jsx(ku,{to:"/",children:"Home"})}),it.jsx("li",{children:it.jsx(ku,{to:"/about",children:"About"})}),it.jsx("li",{children:it.jsx(ku,{to:"/contact",children:"Contact"})}),it.jsx("li",{children:it.jsx(ku,{to:"/projects",children:"Projects"})})]})]})}}class FP extends uo.Component{render(){return it.jsx("footer",{className:"footer",children:it.jsxs("p",{children:["© ",new Date().getFullYear()," My Portfolio. All rights reserved."]})})}}class OP extends uo.Component{render(){return it.jsx(UM,{children:it.jsxs("div",{className:"App",children:[it.jsx(UP,{}),it.jsx("main",{children:it.jsxs(RM,{children:[it.jsx(nl,{path:"/",element:it.jsx(bP,{})}),it.jsx(nl,{path:"/about",element:it.jsx(LP,{})}),it.jsx(nl,{path:"/contact",element:it.jsx(DP,{})}),it.jsx(nl,{path:"/projects",element:it.jsx(IP,{})})]})}),it.jsx(FP,{})]})})}}By.createRoot(document.getElementById("root")).render(it.jsx(OP,{}));
