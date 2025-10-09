import{r as c,j as e,a as de,R as ue}from"./index-B9fthd-S.js";const he=c.createContext(),me=({children:t})=>{const[n,r]=c.useState();return c.useEffect(()=>{},[]),e.jsx(he.Provider,{value:{name:n,setName:r},children:t})};de();/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function I(){return I=Object.assign?Object.assign.bind():function(t){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},I.apply(this,arguments)}var E;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(E||(E={}));const _="popstate";function pe(t){t===void 0&&(t={});function n(s,i){let{pathname:a,search:l,hash:d}=s.location;return A("",{pathname:a,search:l,hash:d},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function r(s,i){return typeof i=="string"?i:B(i)}return xe(n,r,null,t)}function v(t,n){if(t===!1||t===null||typeof t>"u")throw new Error(n)}function X(t,n){if(!t){typeof console<"u"&&console.warn(n);try{throw new Error(n)}catch{}}}function fe(){return Math.random().toString(36).substr(2,8)}function V(t,n){return{usr:t.state,key:t.key,idx:n}}function A(t,n,r,s){return r===void 0&&(r=null),I({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof n=="string"?R(n):n,{state:r,key:n&&n.key||s||fe()})}function B(t){let{pathname:n="/",search:r="",hash:s=""}=t;return r&&r!=="?"&&(n+=r.charAt(0)==="?"?r:"?"+r),s&&s!=="#"&&(n+=s.charAt(0)==="#"?s:"#"+s),n}function R(t){let n={};if(t){let r=t.indexOf("#");r>=0&&(n.hash=t.substr(r),t=t.substr(0,r));let s=t.indexOf("?");s>=0&&(n.search=t.substr(s),t=t.substr(0,s)),t&&(n.pathname=t)}return n}function xe(t,n,r,s){s===void 0&&(s={});let{window:i=document.defaultView,v5Compat:a=!1}=s,l=i.history,d=E.Pop,o=null,h=m();h==null&&(h=0,l.replaceState(I({},l.state,{idx:h}),""));function m(){return(l.state||{idx:null}).idx}function u(){d=E.Pop;let p=m(),b=p==null?null:p-h;h=p,o&&o({action:d,location:x.location,delta:b})}function f(p,b){d=E.Push;let N=A(x.location,p,b);h=m()+1;let y=V(N,h),w=x.createHref(N);try{l.pushState(y,"",w)}catch(P){if(P instanceof DOMException&&P.name==="DataCloneError")throw P;i.location.assign(w)}a&&o&&o({action:d,location:x.location,delta:1})}function j(p,b){d=E.Replace;let N=A(x.location,p,b);h=m();let y=V(N,h),w=x.createHref(N);l.replaceState(y,"",w),a&&o&&o({action:d,location:x.location,delta:0})}function g(p){let b=i.location.origin!=="null"?i.location.origin:i.location.href,N=typeof p=="string"?p:B(p);return N=N.replace(/ $/,"%20"),v(b,"No window.location.(origin|href) available to create URL for href: "+N),new URL(N,b)}let x={get action(){return d},get location(){return t(i,l)},listen(p){if(o)throw new Error("A history only accepts one active listener");return i.addEventListener(_,u),o=p,()=>{i.removeEventListener(_,u),o=null}},createHref(p){return n(i,p)},createURL:g,encodeLocation(p){let b=g(p);return{pathname:b.pathname,search:b.search,hash:b.hash}},push:f,replace:j,go(p){return l.go(p)}};return x}var J;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(J||(J={}));function ge(t,n,r){return r===void 0&&(r="/"),ve(t,n,r)}function ve(t,n,r,s){let i=typeof n=="string"?R(n):n,a=F(i.pathname||"/",r);if(a==null)return null;let l=Z(t);je(l);let d=null;for(let o=0;d==null&&o<l.length;++o){let h=Le(a);d=Pe(l[o],h)}return d}function Z(t,n,r,s){n===void 0&&(n=[]),r===void 0&&(r=[]),s===void 0&&(s="");let i=(a,l,d)=>{let o={relativePath:d===void 0?a.path||"":d,caseSensitive:a.caseSensitive===!0,childrenIndex:l,route:a};o.relativePath.startsWith("/")&&(v(o.relativePath.startsWith(s),'Absolute route path "'+o.relativePath+'" nested under path '+('"'+s+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),o.relativePath=o.relativePath.slice(s.length));let h=C([s,o.relativePath]),m=r.concat(o);a.children&&a.children.length>0&&(v(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+h+'".')),Z(a.children,n,m,h)),!(a.path==null&&!a.index)&&n.push({path:h,score:Se(h,a.index),routesMeta:m})};return t.forEach((a,l)=>{var d;if(a.path===""||!((d=a.path)!=null&&d.includes("?")))i(a,l);else for(let o of ee(a.path))i(a,l,o)}),n}function ee(t){let n=t.split("/");if(n.length===0)return[];let[r,...s]=n,i=r.endsWith("?"),a=r.replace(/\?$/,"");if(s.length===0)return i?[a,""]:[a];let l=ee(s.join("/")),d=[];return d.push(...l.map(o=>o===""?a:[a,o].join("/"))),i&&d.push(...l),d.map(o=>t.startsWith("/")&&o===""?"/":o)}function je(t){t.sort((n,r)=>n.score!==r.score?r.score-n.score:Te(n.routesMeta.map(s=>s.childrenIndex),r.routesMeta.map(s=>s.childrenIndex)))}const be=/^:[\w-]+$/,ye=3,Ne=2,we=1,Ee=10,Ce=-2,q=t=>t==="*";function Se(t,n){let r=t.split("/"),s=r.length;return r.some(q)&&(s+=Ce),n&&(s+=Ne),r.filter(i=>!q(i)).reduce((i,a)=>i+(be.test(a)?ye:a===""?we:Ee),s)}function Te(t,n){return t.length===n.length&&t.slice(0,-1).every((s,i)=>s===n[i])?t[t.length-1]-n[n.length-1]:0}function Pe(t,n,r){let{routesMeta:s}=t,i={},a="/",l=[];for(let d=0;d<s.length;++d){let o=s[d],h=d===s.length-1,m=a==="/"?n:n.slice(a.length)||"/",u=Re({path:o.relativePath,caseSensitive:o.caseSensitive,end:h},m),f=o.route;if(!u)return null;Object.assign(i,u.params),l.push({params:i,pathname:C([a,u.pathname]),pathnameBase:Be(C([a,u.pathnameBase])),route:f}),u.pathnameBase!=="/"&&(a=C([a,u.pathnameBase]))}return l}function Re(t,n){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[r,s]=Ie(t.path,t.caseSensitive,t.end),i=n.match(r);if(!i)return null;let a=i[0],l=a.replace(/(.)\/+$/,"$1"),d=i.slice(1);return{params:s.reduce((h,m,u)=>{let{paramName:f,isOptional:j}=m;if(f==="*"){let x=d[u]||"";l=a.slice(0,a.length-x.length).replace(/(.)\/+$/,"$1")}const g=d[u];return j&&!g?h[f]=void 0:h[f]=(g||"").replace(/%2F/g,"/"),h},{}),pathname:a,pathnameBase:l,pattern:t}}function Ie(t,n,r){n===void 0&&(n=!1),r===void 0&&(r=!0),X(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let s=[],i="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(l,d,o)=>(s.push({paramName:d,isOptional:o!=null}),o?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(s.push({paramName:"*"}),i+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?i+="\\/*$":t!==""&&t!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,n?void 0:"i"),s]}function Le(t){try{return t.split("/").map(n=>decodeURIComponent(n).replace(/\//g,"%2F")).join("/")}catch(n){return X(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+n+").")),t}}function F(t,n){if(n==="/")return t;if(!t.toLowerCase().startsWith(n.toLowerCase()))return null;let r=n.endsWith("/")?n.length-1:n.length,s=t.charAt(r);return s&&s!=="/"?null:t.slice(r)||"/"}function Oe(t,n){n===void 0&&(n="/");let{pathname:r,search:s="",hash:i=""}=typeof t=="string"?R(t):t;return{pathname:r?r.startsWith("/")?r:Ue(r,n):n,search:$e(s),hash:Me(i)}}function Ue(t,n){let r=n.replace(/\/+$/,"").split("/");return t.split("/").forEach(i=>{i===".."?r.length>1&&r.pop():i!=="."&&r.push(i)}),r.length>1?r.join("/"):"/"}function z(t,n,r,s){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+n+"` field ["+JSON.stringify(s)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function ke(t){return t.filter((n,r)=>r===0||n.route.path&&n.route.path.length>0)}function te(t,n){let r=ke(t);return n?r.map((s,i)=>i===r.length-1?s.pathname:s.pathnameBase):r.map(s=>s.pathnameBase)}function ne(t,n,r,s){s===void 0&&(s=!1);let i;typeof t=="string"?i=R(t):(i=I({},t),v(!i.pathname||!i.pathname.includes("?"),z("?","pathname","search",i)),v(!i.pathname||!i.pathname.includes("#"),z("#","pathname","hash",i)),v(!i.search||!i.search.includes("#"),z("#","search","hash",i)));let a=t===""||i.pathname==="",l=a?"/":i.pathname,d;if(l==null)d=r;else{let u=n.length-1;if(!s&&l.startsWith("..")){let f=l.split("/");for(;f[0]==="..";)f.shift(),u-=1;i.pathname=f.join("/")}d=u>=0?n[u]:"/"}let o=Oe(i,d),h=l&&l!=="/"&&l.endsWith("/"),m=(a||l===".")&&r.endsWith("/");return!o.pathname.endsWith("/")&&(h||m)&&(o.pathname+="/"),o}const C=t=>t.join("/").replace(/\/\/+/g,"/"),Be=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),$e=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,Me=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function ze(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const re=["post","put","patch","delete"];new Set(re);const Ae=["get",...re];new Set(Ae);/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function L(){return L=Object.assign?Object.assign.bind():function(t){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},L.apply(this,arguments)}const G=c.createContext(null),De=c.createContext(null),T=c.createContext(null),$=c.createContext(null),S=c.createContext({outlet:null,matches:[],isDataRoute:!1}),se=c.createContext(null);function We(t,n){let{relative:r}=n===void 0?{}:n;O()||v(!1);let{basename:s,navigator:i}=c.useContext(T),{hash:a,pathname:l,search:d}=ae(t,{relative:r}),o=l;return s!=="/"&&(o=l==="/"?s:C([s,l])),i.createHref({pathname:o,search:d,hash:a})}function O(){return c.useContext($)!=null}function M(){return O()||v(!1),c.useContext($).location}function ie(t){c.useContext(T).static||c.useLayoutEffect(t)}function Fe(){let{isDataRoute:t}=c.useContext(S);return t?rt():Ge()}function Ge(){O()||v(!1);let t=c.useContext(G),{basename:n,future:r,navigator:s}=c.useContext(T),{matches:i}=c.useContext(S),{pathname:a}=M(),l=JSON.stringify(te(i,r.v7_relativeSplatPath)),d=c.useRef(!1);return ie(()=>{d.current=!0}),c.useCallback(function(h,m){if(m===void 0&&(m={}),!d.current)return;if(typeof h=="number"){s.go(h);return}let u=ne(h,JSON.parse(l),a,m.relative==="path");t==null&&n!=="/"&&(u.pathname=u.pathname==="/"?n:C([n,u.pathname])),(m.replace?s.replace:s.push)(u,m.state,m)},[n,s,l,a,t])}const _e=c.createContext(null);function Ve(t){let n=c.useContext(S).outlet;return n&&c.createElement(_e.Provider,{value:t},n)}function ae(t,n){let{relative:r}=n===void 0?{}:n,{future:s}=c.useContext(T),{matches:i}=c.useContext(S),{pathname:a}=M(),l=JSON.stringify(te(i,s.v7_relativeSplatPath));return c.useMemo(()=>ne(t,JSON.parse(l),a,r==="path"),[t,l,a,r])}function Je(t,n){return qe(t,n)}function qe(t,n,r,s){O()||v(!1);let{navigator:i}=c.useContext(T),{matches:a}=c.useContext(S),l=a[a.length-1],d=l?l.params:{};l&&l.pathname;let o=l?l.pathnameBase:"/";l&&l.route;let h=M(),m;if(n){var u;let p=typeof n=="string"?R(n):n;o==="/"||(u=p.pathname)!=null&&u.startsWith(o)||v(!1),m=p}else m=h;let f=m.pathname||"/",j=f;if(o!=="/"){let p=o.replace(/^\//,"").split("/");j="/"+f.replace(/^\//,"").split("/").slice(p.length).join("/")}let g=ge(t,{pathname:j}),x=Xe(g&&g.map(p=>Object.assign({},p,{params:Object.assign({},d,p.params),pathname:C([o,i.encodeLocation?i.encodeLocation(p.pathname).pathname:p.pathname]),pathnameBase:p.pathnameBase==="/"?o:C([o,i.encodeLocation?i.encodeLocation(p.pathnameBase).pathname:p.pathnameBase])})),a,r,s);return n&&x?c.createElement($.Provider,{value:{location:L({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:E.Pop}},x):x}function Ye(){let t=nt(),n=ze(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),r=t instanceof Error?t.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return c.createElement(c.Fragment,null,c.createElement("h2",null,"Unexpected Application Error!"),c.createElement("h3",{style:{fontStyle:"italic"}},n),r?c.createElement("pre",{style:i},r):null,null)}const Ke=c.createElement(Ye,null);class Qe extends c.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,r){return r.location!==n.location||r.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:r.error,location:r.location,revalidation:n.revalidation||r.revalidation}}componentDidCatch(n,r){console.error("React Router caught the following error during render",n,r)}render(){return this.state.error!==void 0?c.createElement(S.Provider,{value:this.props.routeContext},c.createElement(se.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function He(t){let{routeContext:n,match:r,children:s}=t,i=c.useContext(G);return i&&i.static&&i.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=r.route.id),c.createElement(S.Provider,{value:n},s)}function Xe(t,n,r,s){var i;if(n===void 0&&(n=[]),r===void 0&&(r=null),s===void 0&&(s=null),t==null){var a;if(!r)return null;if(r.errors)t=r.matches;else if((a=s)!=null&&a.v7_partialHydration&&n.length===0&&!r.initialized&&r.matches.length>0)t=r.matches;else return null}let l=t,d=(i=r)==null?void 0:i.errors;if(d!=null){let m=l.findIndex(u=>u.route.id&&d?.[u.route.id]!==void 0);m>=0||v(!1),l=l.slice(0,Math.min(l.length,m+1))}let o=!1,h=-1;if(r&&s&&s.v7_partialHydration)for(let m=0;m<l.length;m++){let u=l[m];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(h=m),u.route.id){let{loaderData:f,errors:j}=r,g=u.route.loader&&f[u.route.id]===void 0&&(!j||j[u.route.id]===void 0);if(u.route.lazy||g){o=!0,h>=0?l=l.slice(0,h+1):l=[l[0]];break}}}return l.reduceRight((m,u,f)=>{let j,g=!1,x=null,p=null;r&&(j=d&&u.route.id?d[u.route.id]:void 0,x=u.route.errorElement||Ke,o&&(h<0&&f===0?(st("route-fallback"),g=!0,p=null):h===f&&(g=!0,p=u.route.hydrateFallbackElement||null)));let b=n.concat(l.slice(0,f+1)),N=()=>{let y;return j?y=x:g?y=p:u.route.Component?y=c.createElement(u.route.Component,null):u.route.element?y=u.route.element:y=m,c.createElement(He,{match:u,routeContext:{outlet:m,matches:b,isDataRoute:r!=null},children:y})};return r&&(u.route.ErrorBoundary||u.route.errorElement||f===0)?c.createElement(Qe,{location:r.location,revalidation:r.revalidation,component:x,error:j,children:N(),routeContext:{outlet:null,matches:b,isDataRoute:!0}}):N()},null)}var le=(function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t})(le||{}),oe=(function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t})(oe||{});function Ze(t){let n=c.useContext(G);return n||v(!1),n}function et(t){let n=c.useContext(De);return n||v(!1),n}function tt(t){let n=c.useContext(S);return n||v(!1),n}function ce(t){let n=tt(),r=n.matches[n.matches.length-1];return r.route.id||v(!1),r.route.id}function nt(){var t;let n=c.useContext(se),r=et(),s=ce();return n!==void 0?n:(t=r.errors)==null?void 0:t[s]}function rt(){let{router:t}=Ze(le.UseNavigateStable),n=ce(oe.UseNavigateStable),r=c.useRef(!1);return ie(()=>{r.current=!0}),c.useCallback(function(i,a){a===void 0&&(a={}),r.current&&(typeof i=="number"?t.navigate(i):t.navigate(i,L({fromRouteId:n},a)))},[t,n])}const Y={};function st(t,n,r){Y[t]||(Y[t]=!0)}function it(t,n){t?.v7_startTransition,t?.v7_relativeSplatPath}function at(t){return Ve(t.context)}function k(t){v(!1)}function lt(t){let{basename:n="/",children:r=null,location:s,navigationType:i=E.Pop,navigator:a,static:l=!1,future:d}=t;O()&&v(!1);let o=n.replace(/^\/*/,"/"),h=c.useMemo(()=>({basename:o,navigator:a,static:l,future:L({v7_relativeSplatPath:!1},d)}),[o,d,a,l]);typeof s=="string"&&(s=R(s));let{pathname:m="/",search:u="",hash:f="",state:j=null,key:g="default"}=s,x=c.useMemo(()=>{let p=F(m,o);return p==null?null:{location:{pathname:p,search:u,hash:f,state:j,key:g},navigationType:i}},[o,m,u,f,j,g,i]);return x==null?null:c.createElement(T.Provider,{value:h},c.createElement($.Provider,{children:r,value:x}))}function ot(t){let{children:n,location:r}=t;return Je(D(n),r)}new Promise(()=>{});function D(t,n){n===void 0&&(n=[]);let r=[];return c.Children.forEach(t,(s,i)=>{if(!c.isValidElement(s))return;let a=[...n,i];if(s.type===c.Fragment){r.push.apply(r,D(s.props.children,a));return}s.type!==k&&v(!1),!s.props.index||!s.props.children||v(!1);let l={id:s.props.id||a.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,loader:s.props.loader,action:s.props.action,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(l.children=D(s.props.children,a)),r.push(l)}),r}/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function W(){return W=Object.assign?Object.assign.bind():function(t){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},W.apply(this,arguments)}function ct(t,n){if(t==null)return{};var r={},s=Object.keys(t),i,a;for(a=0;a<s.length;a++)i=s[a],!(n.indexOf(i)>=0)&&(r[i]=t[i]);return r}function dt(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function ut(t,n){return t.button===0&&(!n||n==="_self")&&!dt(t)}const ht=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],mt="6";try{window.__reactRouterVersion=mt}catch{}const pt="startTransition",K=ue[pt];function ft(t){let{basename:n,children:r,future:s,window:i}=t,a=c.useRef();a.current==null&&(a.current=pe({window:i,v5Compat:!0}));let l=a.current,[d,o]=c.useState({action:l.action,location:l.location}),{v7_startTransition:h}=s||{},m=c.useCallback(u=>{h&&K?K(()=>o(u)):o(u)},[o,h]);return c.useLayoutEffect(()=>l.listen(m),[l,m]),c.useEffect(()=>it(s),[s]),c.createElement(lt,{basename:n,children:r,location:d.location,navigationType:d.action,navigator:l,future:s})}const xt=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",gt=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,U=c.forwardRef(function(n,r){let{onClick:s,relative:i,reloadDocument:a,replace:l,state:d,target:o,to:h,preventScrollReset:m,viewTransition:u}=n,f=ct(n,ht),{basename:j}=c.useContext(T),g,x=!1;if(typeof h=="string"&&gt.test(h)&&(g=h,xt))try{let y=new URL(window.location.href),w=h.startsWith("//")?new URL(y.protocol+h):new URL(h),P=F(w.pathname,j);w.origin===y.origin&&P!=null?h=P+w.search+w.hash:x=!0}catch{}let p=We(h,{relative:i}),b=vt(h,{replace:l,state:d,target:o,preventScrollReset:m,relative:i,viewTransition:u});function N(y){s&&s(y),y.defaultPrevented||b(y)}return c.createElement("a",W({},f,{href:g||p,onClick:x||a?s:N,ref:r,target:o}))});var Q;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Q||(Q={}));var H;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(H||(H={}));function vt(t,n){let{target:r,replace:s,state:i,preventScrollReset:a,relative:l,viewTransition:d}=n===void 0?{}:n,o=Fe(),h=M(),m=ae(t,{relative:l});return c.useCallback(u=>{if(ut(u,r)){u.preventDefault();let f=s!==void 0?s:B(h)===B(m);o(t,{replace:f,state:i,preventScrollReset:a,relative:l,viewTransition:d})}},[h,o,m,s,i,r,t,a,l,d])}const jt=()=>e.jsx(e.Fragment,{children:e.jsx(at,{})}),bt=t=>e.jsx("nav",{children:e.jsxs("div",{className:"nav-container",children:[e.jsxs("a",{href:"index.html",className:"brand",children:[e.jsx("img",{src:"img/logomain.png"}),e.jsx("span",{className:"font-semibold",children:"GUE GROUP OF COMPANIES"})]}),e.jsxs("div",{className:"nav-links",children:[e.jsx(U,{to:"/",className:"nav-item",children:e.jsx("span",{className:"nav-text",children:"Home"})}),e.jsx(U,{to:"/about",className:"nav-item",children:e.jsx("span",{className:"nav-text",children:"About Us"})}),e.jsx(U,{to:"/services",className:"nav-item",children:e.jsx("span",{className:"nav-text",children:"Services"})}),e.jsx(U,{to:"/contact",className:"nav-item",children:e.jsx("span",{className:"nav-text",children:"Contact"})})]}),e.jsx("button",{className:"nav-btn",children:" Sign Up"})]})}),yt=()=>e.jsx("footer",{class:"py-4 text-center",children:e.jsxs("div",{class:"container",children:[e.jsx("p",{children:"© 2025 GUE CYBER LIMITED. All rights reserved."}),e.jsxs("p",{children:[e.jsx("a",{href:"#",class:"text-decoration-none",children:"Privacy Policy"})," | ",e.jsx("a",{href:"#",class:"text-decoration-none",children:"Terms of Service"})]}),e.jsxs("div",{class:"mt-3",children:[e.jsx("a",{href:"https://facebook.com",class:"mx-2",target:"_blank","aria-label":"Facebook",children:e.jsx("i",{class:"bi bi-facebook text-[24px]"})}),e.jsx("a",{href:"https://twitter.com",class:"mx-2",target:"_blank","aria-label":"Twitter",children:e.jsx("i",{class:"bi bi-twitter text-[24px]"})}),e.jsx("a",{href:"https://linkedin.com",class:"mx-2",target:"_blank","aria-label":"LinkedIn",children:e.jsx("i",{class:"bi bi-linkedin text-[24px]"})}),e.jsx("a",{href:"https://instagram.com",class:"mx-2",target:"_blank","aria-label":"Instagram",children:e.jsx("i",{class:"bi bi-instagram text-[24px]"})})]})]})}),Nt=()=>{const[t,n]=c.useState(!1),[r,s]=c.useState(0),i=["Cybersecurity Excellence","Engineering Innovation","Industrial Solutions","Educational Excellence","Estate Management"],a=[{number:"500+",label:"Clients Protected"},{number:"99.9%",label:"Uptime Guarantee"},{number:"24/7",label:"Support Available"},{number:"10+",label:"Years Experience"}];return c.useEffect(()=>{n(!0);const l=setInterval(()=>{s(d=>(d+1)%i.length)},3e3);return()=>clearInterval(l)},[]),e.jsx(e.Fragment,{children:e.jsxs("section",{className:"hero-advanced",children:[e.jsxs("div",{className:"hero-bg",children:[e.jsx("div",{className:"hero-particles"}),e.jsx("div",{className:"hero-gradient"})]}),e.jsx("div",{className:"hero-content",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:`hero-main ${t?"animate-in":""}`,children:[e.jsxs("div",{className:"hero-badge",children:[e.jsx("span",{className:"badge-dot"}),e.jsx("span",{children:"Trusted by Industry Leaders"})]}),e.jsxs("h1",{className:"hero-title",children:["Securing Tomorrow,",e.jsx("br",{}),e.jsx("span",{className:"hero-highlight",children:"Delivering Today"})]}),e.jsxs("div",{className:"hero-dynamic-text",children:[e.jsx("span",{children:"Leading in "}),e.jsx("span",{className:"rotating-text",children:i[r]},r)]}),e.jsx("p",{className:"hero-description",children:"GUE is a group of companies that delivers comprehensive solutions across Cybersecurity, Engineering, Industries, Education, and Estates. We protect what matters most while driving innovation for tomorrow's challenges."}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs("a",{href:"#services",className:"btn-primary-hero",children:[e.jsx("span",{children:"Explore Solutions"}),e.jsx("i",{className:"bi bi-arrow-right"})]}),e.jsxs("a",{href:"#contact",className:"btn-secondary-hero",children:[e.jsx("i",{className:"bi bi-play-circle"}),e.jsx("span",{children:"Watch Demo"})]})]}),e.jsxs("div",{className:"hero-trust",children:[e.jsx("span",{className:"trust-text",children:"Trusted by"}),e.jsxs("div",{className:"trust-logos",children:[e.jsx("div",{className:"trust-logo",children:"Enterprise"}),e.jsx("div",{className:"trust-logo",children:"Government"}),e.jsx("div",{className:"trust-logo",children:"Education"})]})]})]}),e.jsx("div",{className:`hero-stats ${t?"animate-stats":""}`,children:a.map((l,d)=>e.jsxs("div",{className:"stat-item",style:{animationDelay:`${d*.1}s`},children:[e.jsx("div",{className:"stat-number",children:l.number}),e.jsx("div",{className:"stat-label",children:l.label})]},d))})]})}),e.jsxs("div",{className:"scroll-indicator",children:[e.jsx("div",{className:"scroll-arrow",children:e.jsx("i",{className:"bi bi-chevron-down"})}),e.jsx("span",{children:"Scroll to explore"})]}),e.jsxs("div",{className:"animate-on-scroll hero-cards-container",children:[e.jsxs("div",{className:"animate-on-scroll card-customers",children:[e.jsx("h1",{className:"text-white",children:"100+"}),e.jsxs("p",{children:["Our Esteemed ",e.jsx("br",{}),"Clients and ",e.jsx("br",{}),"Partners"]})]}),e.jsxs("div",{className:"animate-on-scroll card-project",children:[e.jsx("img",{src:"/img/img (1).jpg",alt:"project"}),e.jsx("h1",{children:"10+"}),e.jsx("p",{children:"Total Projects"}),e.jsx("p",{children:"Progress in the last couple months"})]}),e.jsxs("div",{className:"animate-on-scroll card-experience",children:[e.jsx("h1",{children:"6+"}),e.jsxs("p",{children:["Years of ",e.jsx("br",{}),"Dedicated ",e.jsx("br",{}),"Service"]})]}),e.jsxs("div",{className:"animate-on-scroll card-solution",children:[e.jsx("img",{src:"/img/online-presentation_18804821.png",alt:"solution"}),e.jsxs("p",{children:["IT support for Business ",e.jsx("br",{}),"Student Tech Support"]})]})]})]})})},wt="/img/img (1).jpg",Et=()=>e.jsxs("section",{className:"about-section",id:"about",children:[e.jsxs("div",{className:"about-container",children:[e.jsxs("div",{className:"about-header",children:[e.jsxs("h1",{className:"about-title",children:["Efficient and Integrated",e.jsx("br",{}),"Technology Services"]}),e.jsx("p",{className:"about-subtitle",children:"Simplify operations with our efficient, quality-focused services"})]}),e.jsxs("div",{className:"services-cta text-center mb-5",children:[e.jsx("h2",{className:"$animate-on-scroll",children:"Our Services"}),e.jsx("p",{className:"$animate-on-scroll",children:"We offer a broad range of services spanning cybersecurity, engineering, education technology, and estates management."}),e.jsx("a",{href:"/services",className:"btn btn-primary mt-3",children:"Explore Services"})]}),e.jsx("div",{className:"company-journey",children:e.jsxs("div",{className:"journey-grid",children:[e.jsxs("div",{className:"journey-left $animate-on-scroll",children:[e.jsxs("div",{className:"stats-card",children:[e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Total Projects"}),e.jsxs("span",{className:"stat-value",children:["1475 ",e.jsx("span",{className:"stat-unit",children:"+ nos"})]})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Clients"}),e.jsx("span",{className:"stat-value",children:"100+"})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"IT Partners"}),e.jsx("span",{className:"stat-value",children:"15%"})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"IT Solutions"}),e.jsx("span",{className:"stat-value",children:"10%"})]})]}),e.jsxs("div",{className:"chart-visual",children:[e.jsx("img",{src:"/img/scale-squares-svgrepo-com.svg",alt:"Growth Chart",className:"chart-icon"}),e.jsxs("div",{className:"chart-bars",children:[e.jsx("div",{className:"bar",style:{height:"60%"}}),e.jsx("div",{className:"bar",style:{height:"80%"}}),e.jsx("div",{className:"bar",style:{height:"100%"}}),e.jsx("div",{className:"bar",style:{height:"70%"}})]}),e.jsxs("div",{className:"chart-label",children:[e.jsx("h3",{children:"1951+"}),e.jsx("p",{children:"Total Projects & Solutions Delivered"})]})]})]}),e.jsxs("div",{className:"journey-right",children:[e.jsx("h2",{className:"benefits-title $animate-on-scroll",children:"Key Benefits of Our System for Your Business Efficiency"}),e.jsx("p",{className:"benefits-subtitle $animate-on-scroll",children:"Our systems boost productivity, cut costs, and drive business growth"}),e.jsxs("div",{className:"benefits-list",children:[e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"Boosting Quality with Tech"}),e.jsx("p",{children:"With modern technology, we help you achieve top-product quality. Discover how we can enhance your standards."})]})]}),e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"Optimized Production Process"}),e.jsx("p",{children:"Boost factory efficiency and productivity with our innovative solutions. See how the latest technology can maximize your output."})]})]}),e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"AI-Driven Production"}),e.jsx("p",{children:"Leverage the power of AI to transform your manufacturing processes, achieving faster and more effective results."})]})]})]})]})]})}),e.jsx("div",{className:"company-history",children:e.jsxs("div",{className:"history-layout",children:[e.jsx("div",{className:"history-image $animate-on-scroll",children:e.jsx("img",{src:wt,alt:"Our Journey"})}),e.jsxs("div",{className:"history-content $animate-on-scroll",children:[e.jsx("h2",{children:"Our Journey"}),e.jsxs("p",{children:["GUE Group began in Makurdi as ",e.jsx("strong",{children:"GABBITO ICT WORLD"}),", officially registered on March 11, 2010 (RC - MK3593). Initially we focused on delivering IT support and practical training to local businesses and individuals."]}),e.jsxs("p",{children:["As our expertise and ambitions grew, we rebranded to ",e.jsx("strong",{children:"Gabbito ICT Limited"})," and expanded into software development, web design, and intranet solutions. This evolution positioned us for broader regional engagement."]}),e.jsxs("p",{children:["Today we operate as ",e.jsx("strong",{children:"GUE CYBER LIMITED"})," (registered March 15, 2025 — RC: 8341363). Our services now span cybersecurity, enterprise engineering, education technology, and real estate solutions — all delivered with a focus on reliability, security, and measurable business impact."]}),e.jsxs("p",{children:["In 2020 we established ",e.jsx("strong",{children:"CODE-SNIPPET ENTERPRISE"})," (RC - 3167539), a software development firm based in Abuja. After joining the GUE Group, the business evolved into ",e.jsx("strong",{children:"GUE Engineering Limited"})," (RC - 8342226, registered March 17, 2025), specializing in systems design, automation, and professional IT training programs."]}),e.jsxs("p",{children:["In May 2024 we registered ",e.jsx("strong",{children:"ALIWE & GYUVE-ADO LTD"})," (RC - 7501599), focusing on education, consultancy, and related activities."]}),e.jsxs("p",{children:["In March 2025 we incorporated ",e.jsx("strong",{children:"GUE REALTY LTD"})," (RC - 8371222) to provide real estate and estates management technology services, including security systems and site IT infrastructure."]}),e.jsx("p",{className:"history-quote",children:e.jsx("em",{children:"From modest beginnings to a diversified group, GUE Group combines deep technical expertise with practical solutions to help businesses, institutions, and communities operate more securely and effectively."})})]})]})})]}),e.jsx("style",{jsx:!0,children:`
        .about-section {
          background: linear-gradient(135deg, #0d3d3d 0%, #1a5555 100%);
          min-height: 100vh;
          padding: 80px 20px;
          color: #ffffff;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .about-title {
          font-size: 2.5rem;
          font-weight: 600;
          line-height: 1.2;
          margin-bottom: 16px;
          color: #ffffff;
        }

        .about-subtitle {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 300;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 80px;
        }

        .service-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 32px 24px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .service-card:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

        .service-icon-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .service-icon {
          font-size: 2rem;
          color: #ffffff;
        }

        .service-arrow {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.6);
          transition: transform 0.3s ease;
        }

        .service-card:hover .service-arrow {
          transform: translate(4px, -4px);
        }

        .service-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: #ffffff;
        }

        .service-description {
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.75);
          margin: 0;
        }

        /* Company Journey Section */
        .company-journey {
          background: #ffffff;
          padding: 80px 40px;
          margin-top: 0;
        }

        .journey-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .journey-left {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .stats-card {
          background: #f8f9fa;
          padding: 24px;
          border-radius: 12px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.85rem;
          color: #666;
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0d2f32;
        }

        .stat-unit {
          font-size: 0.9rem;
          font-weight: 400;
        }

        .chart-visual {
          background: #e8f5e9;
          padding: 32px;
          border-radius: 12px;
          position: relative;
        }

        .chart-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          opacity: 0.3;
        }

        .chart-bars {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          height: 120px;
          margin-bottom: 20px;
        }

        .bar {
          flex: 1;
          background: linear-gradient(to top, #2e7d32, #66bb6a);
          border-radius: 4px;
          min-height: 40px;
        }

        .chart-label h3 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2e7d32;
          margin: 0 0 8px 0;
        }

        .chart-label p {
          font-size: 0.95rem;
          color: #555;
          margin: 0;
        }

        .journey-right {
          color: #333;
        }

        .benefits-title {
          font-size: 2rem;
          font-weight: 700;
          color: #0d2f32;
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .benefits-subtitle {
          font-size: 1rem;
          color: #666;
          margin-bottom: 32px;
        }

        .benefits-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .benefit-item {
          display: flex;
          gap: 16px;
        }

        .benefit-icon {
          width: 24px;
          height: 24px;
          background: #0d2f32;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          font-size: 0.8rem;
        }

        .benefit-content h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #0d2f32;
          margin: 0 0 8px 0;
        }

        .benefit-content p {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        /* Educational Services Section */
        .educational-services {
          background: #f8f9fa;
          padding: 80px 40px;
        }

        .services-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
          align-items: center;
        }

        .services-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #0d2f32;
          margin-bottom: 20px;
        }

        .services-intro {
          font-size: 1rem;
          color: #666;
          margin-bottom: 32px;
          line-height: 1.6;
        }

        .edu-benefits {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 24px;
        }

        .edu-benefit-item {
          display: flex;
          gap: 16px;
        }

        .edu-icon {
          width: 24px;
          height: 24px;
          background: #0d2f32;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          font-size: 0.8rem;
        }

        .edu-benefit-item h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #0d2f32;
          margin: 0 0 8px 0;
        }

        .edu-benefit-item p {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        .services-conclusion {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
        }

        .services-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        /* Company History Section */
        .company-history {
          background: #ffffff;
          padding: 80px 40px;
        }

        .history-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
          align-items: center;
        }

        .history-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .history-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #0d2f32;
          margin-bottom: 24px;
        }

        .history-content p {
          font-size: 1rem;
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .history-quote {
          font-style: italic;
          color: #0d2f32;
          background: #f8f9fa;
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #0d2f32;
        }

        @media (max-width: 768px) {
          .about-title {
            font-size: 2rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .journey-grid,
          .services-grid-layout,
          .history-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .company-journey,
          .educational-services,
          .company-history {
            padding: 40px 20px;
          }

          .benefits-title,
          .services-content h2,
          .history-content h2 {
            font-size: 1.5rem;
          }

          .chart-label h3 {
            font-size: 2rem;
          }
        }
      `})]}),Ct=()=>e.jsxs("main",{children:[e.jsx("header",{children:e.jsx(bt,{})}),e.jsx(Nt,{}),e.jsx(Et,{}),e.jsx("section",{className:"contact py-5",id:"contact",children:e.jsxs("div",{className:"container",children:[e.jsx("h2",{className:"$animate-on-scroll",children:"Contact Us"}),e.jsx("p",{className:"$animate-on-scroll",children:"If you have any questions or want to learn more, feel free to contact us:"}),e.jsxs("form",{action:"https://formspree.io/f/manyjvbb",method:"POST",className:"contact-form $animate-on-scroll",children:[e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"name",children:"Full Name"}),e.jsx("input",{type:"text",id:"name",name:"name",className:"form-control",placeholder:"Your Full Name",required:!0})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"email",children:"Email Address"}),e.jsx("input",{type:"email",id:"email",name:"email",className:"form-control",placeholder:"Your Email Address",required:!0})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"message",children:"Your Message"}),e.jsx("textarea",{id:"message",name:"message",className:"form-control",rows:"4",placeholder:"Type your message here",required:!0})]}),e.jsx("div",{className:"text-center",children:e.jsx("button",{type:"submit",className:"btn btn-primary btn-lg",children:"Send Message"})})]})]})}),e.jsx(yt,{})]}),St=()=>e.jsxs("main",{children:[e.jsx("section",{className:"services-overview py-5",children:e.jsx("div",{className:"container",children:e.jsx("div",{className:"text-center mb-5",children:e.jsx("h2",{className:"$animate-on-scroll",children:"Our Services"})})})}),e.jsx("section",{className:"services-analysis py-5",id:"services",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"text-center mb-5",children:[e.jsx("h2",{className:"$animate-on-scroll",children:"Our Comprehensive Services"}),e.jsx("p",{className:"$animate-on-scroll",children:"From cybersecurity solutions to educational technology, we provide a full range of IT services to meet your business and educational needs."}),e.jsx("p",{className:"$animate-on-scroll text-lg",children:"We combine years of experience with cutting-edge technology to deliver exceptional results for our clients."})]}),e.jsxs("div",{className:"row mb-5",children:[e.jsx("div",{className:"col-md-6 mb-4",children:e.jsxs("div",{className:"service-card bg-success text-white p-4 h-100 $animate-on-scroll",children:[e.jsx("h4",{children:"Industries and Education"}),e.jsx("p",{children:"Through our subsidiary company Aliwe and Gyuve Ado Limited, we provide industry-focused technology services tailored for enterprise verticals — manufacturing, logistics, energy and public sector solutions."}),e.jsx("p",{children:"We also deliver educational technology and higher-education solutions: competency-based learning platforms, CBT support, and training programs to uplift institutions and learners."}),e.jsx("h5",{children:"Approach"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Client-Focused Solutions: tailored to enterprise needs"}),e.jsx("li",{children:"Modern Technology: practical, maintainable platforms"})]}),e.jsx("h5",{children:"Technologies"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Web Development: React, Node.js"}),e.jsx("li",{children:"Database Systems: MySQL, PostgreSQL"})]}),e.jsx("h5",{children:"Core Offerings"}),e.jsx("ul",{children:e.jsx("li",{children:"Educational Technology Centers — development and management of JAMB, NECO, and WAEC CBT centers"})})]})}),e.jsx("div",{className:"col-md-6 mb-4",children:e.jsxs("div",{className:"service-card bg-info text-white p-4 h-100 $animate-on-scroll",children:[e.jsx("h4",{children:"Estates"}),e.jsx("p",{children:"Through our company GUE REALTY LIMITED we provide estates and facilities technology services: security systems, site IT infrastructure, monitoring and managed services for estates and properties."}),e.jsx("h5",{children:"Technologies"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Cloud Platforms: Azure, Google Cloud for managed estate services"}),e.jsx("li",{children:"Security & Monitoring: integrated CCTV, access control platforms"})]})]})})]}),e.jsxs("div",{className:"row mb-5",children:[e.jsx("div",{className:"col-md-6 mb-4",children:e.jsxs("div",{className:"service-card bg-success text-white p-4 h-100 $animate-on-scroll",children:[e.jsx("h4",{children:"Engineering"}),e.jsx("p",{children:"Through our company GUE Engineering Limited , we provide engineering solutions including systems design, infrastructure build, automation and integrations to support scalable operations."}),e.jsx("h5",{children:"IT Training Programs"}),e.jsx("p",{children:"Professional IT training courses for individuals and organizations. Build your technical skills with hands-on learning from industry experts."}),e.jsx("h5",{children:"Database Solutions"}),e.jsx("p",{children:"Data management and database optimization services"}),e.jsx("h5",{children:"Technical Support"}),e.jsx("p",{children:"Ongoing IT support and maintenance services"}),e.jsxs("ul",{className:"mt-3",children:[e.jsx("li",{children:"Computer Basics & Digital Literacy"}),e.jsx("li",{children:"Programming & Software Development (C#, .NET, Python, JavaScript)"}),e.jsx("li",{children:"Web Development (ASP.NET, React, Angular)"}),e.jsx("li",{children:"Network Administration"}),e.jsx("li",{children:"Database Management (SQL Server, MySQL, MongoDB)"}),e.jsx("li",{children:"Cybersecurity Fundamentals"})]}),e.jsx("h5",{children:"Core Offerings"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Software Development — custom applications and enterprise solutions"}),e.jsx("li",{children:"Web Design — modern, responsive websites and institutional portals"}),e.jsx("li",{children:"Intranet Development — secure internal networks and collaboration platforms"}),e.jsx("li",{children:"IT Training — professional courses and hands-on training programs"})]}),e.jsx("h5",{children:"Approach"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Expert Team: certified engineers and hands-on practitioners"}),e.jsx("li",{children:"Modern Technology: automation-first, scalable design"})]}),e.jsx("h5",{children:"Technologies"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Microsoft Stack: C#, .NET Core, ASP.NET"}),e.jsx("li",{children:"Web & Backend: React, Node.js, SQL Server"}),e.jsx("li",{children:"Database Systems: SQL Server, MongoDB"})]})]})}),e.jsx("div",{className:"col-md-6 mb-4",children:e.jsxs("div",{className:"service-card bg-info text-white p-4 h-100 $animate-on-scroll",children:[e.jsx("h4",{children:"Cybersecurity "}),e.jsx("p",{children:"Through our subsidiary company GUE Cyber Limited, we provide comprehensive cybersecurity services: threat analysis, incident response, penetration testing and ongoing monitoring to protect your digital assets."}),e.jsx("h5",{children:"CBT Centers Development"}),e.jsx("p",{children:" We are developing state-of-the-art Computer-Based Test centers in Wannue for educational examinations"}),e.jsx("h5",{children:"Network Infrastructure"}),e.jsx("p",{children:"Design and implementation of secure network systems"}),e.jsx("h5",{children:"Technical Support"}),e.jsx("p",{children:"Ongoing IT support and maintenance services"}),e.jsxs("ul",{className:"mt-3",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"JAMB"})," - Joint Admissions and Matriculation Board"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"NECO"})," - National Examinations Council"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"WAEC"})," - West African Examinations Council"]})]}),e.jsx("p",{className:"mt-3",children:"Providing secure, reliable, and modern testing environments for students."}),e.jsx("h5",{children:"Approach"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Ongoing Support: managed monitoring and incident response"}),e.jsx("li",{children:"Client-Focused Solutions: tailored security for each client"})]}),e.jsx("h5",{children:"Technologies"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Security Tools: advanced encryption, firewall & SIEM platforms"}),e.jsx("li",{children:"Cloud Platforms: AWS, Azure for resilient deployments"})]}),e.jsx("h5",{children:"Core Offerings"}),e.jsx("ul",{children:e.jsx("li",{children:"Cybersecurity Solutions — threat analysis, penetration testing, incident response, and managed monitoring"})})]})})]}),e.jsx("div",{className:"text-center mt-5",children:e.jsx("a",{href:"#contact",className:"btn btn-primary btn-lg $animate-on-scroll",children:"Get Started Today"})})]})})]}),Tt=()=>e.jsxs("div",{children:[e.jsx("header",{}),e.jsx(ot,{children:e.jsxs(k,{path:"/",element:e.jsx(jt,{}),children:[e.jsx(k,{index:!0,element:e.jsx(Ct,{})}),e.jsx(k,{path:"services",element:e.jsx(St,{})})]})})]}),Rt=()=>e.jsx(ft,{children:e.jsx(me,{children:e.jsx(Tt,{})})});export{Rt as default};
