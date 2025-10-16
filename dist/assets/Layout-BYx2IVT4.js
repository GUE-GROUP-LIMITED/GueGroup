import{r as c,j as e,a as pe,R as ge}from"./index-BXxNjPPv.js";const fe=c.createContext(),xe=({children:t})=>{const[a,r]=c.useState();return c.useEffect(()=>{},[]),e.jsx(fe.Provider,{value:{name:a,setName:r},children:t})};pe();/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function U(){return U=Object.assign?Object.assign.bind():function(t){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},U.apply(this,arguments)}var k;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(k||(k={}));const H="popstate";function ve(t){t===void 0&&(t={});function a(s,n){let{pathname:i,search:l,hash:d}=s.location;return D("",{pathname:i,search:l,hash:d},n.state&&n.state.usr||null,n.state&&n.state.key||"default")}function r(s,n){return typeof n=="string"?n:G(n)}return je(a,r,null,t)}function v(t,a){if(t===!1||t===null||typeof t>"u")throw new Error(a)}function te(t,a){if(!t){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function be(){return Math.random().toString(36).substr(2,8)}function J(t,a){return{usr:t.state,key:t.key,idx:a}}function D(t,a,r,s){return r===void 0&&(r=null),U({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof a=="string"?I(a):a,{state:r,key:a&&a.key||s||be()})}function G(t){let{pathname:a="/",search:r="",hash:s=""}=t;return r&&r!=="?"&&(a+=r.charAt(0)==="?"?r:"?"+r),s&&s!=="#"&&(a+=s.charAt(0)==="#"?s:"#"+s),a}function I(t){let a={};if(t){let r=t.indexOf("#");r>=0&&(a.hash=t.substr(r),t=t.substr(0,r));let s=t.indexOf("?");s>=0&&(a.search=t.substr(s),t=t.substr(0,s)),t&&(a.pathname=t)}return a}function je(t,a,r,s){s===void 0&&(s={});let{window:n=document.defaultView,v5Compat:i=!1}=s,l=n.history,d=k.Pop,o=null,h=m();h==null&&(h=0,l.replaceState(U({},l.state,{idx:h}),""));function m(){return(l.state||{idx:null}).idx}function u(){d=k.Pop;let p=m(),j=p==null?null:p-h;h=p,o&&o({action:d,location:f.location,delta:j})}function g(p,j){d=k.Push;let N=D(f.location,p,j);h=m()+1;let y=J(N,h),E=f.createHref(N);try{l.pushState(y,"",E)}catch(R){if(R instanceof DOMException&&R.name==="DataCloneError")throw R;n.location.assign(E)}i&&o&&o({action:d,location:f.location,delta:1})}function b(p,j){d=k.Replace;let N=D(f.location,p,j);h=m();let y=J(N,h),E=f.createHref(N);l.replaceState(y,"",E),i&&o&&o({action:d,location:f.location,delta:0})}function x(p){let j=n.location.origin!=="null"?n.location.origin:n.location.href,N=typeof p=="string"?p:G(p);return N=N.replace(/ $/,"%20"),v(j,"No window.location.(origin|href) available to create URL for href: "+N),new URL(N,j)}let f={get action(){return d},get location(){return t(n,l)},listen(p){if(o)throw new Error("A history only accepts one active listener");return n.addEventListener(H,u),o=p,()=>{n.removeEventListener(H,u),o=null}},createHref(p){return a(n,p)},createURL:x,encodeLocation(p){let j=x(p);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:g,replace:b,go(p){return l.go(p)}};return f}var Y;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Y||(Y={}));function ye(t,a,r){return r===void 0&&(r="/"),Ne(t,a,r)}function Ne(t,a,r,s){let n=typeof a=="string"?I(a):a,i=V(n.pathname||"/",r);if(i==null)return null;let l=ae(t);we(l);let d=null;for(let o=0;d==null&&o<l.length;++o){let h=$e(i);d=Ue(l[o],h)}return d}function ae(t,a,r,s){a===void 0&&(a=[]),r===void 0&&(r=[]),s===void 0&&(s="");let n=(i,l,d)=>{let o={relativePath:d===void 0?i.path||"":d,caseSensitive:i.caseSensitive===!0,childrenIndex:l,route:i};o.relativePath.startsWith("/")&&(v(o.relativePath.startsWith(s),'Absolute route path "'+o.relativePath+'" nested under path '+('"'+s+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),o.relativePath=o.relativePath.slice(s.length));let h=S([s,o.relativePath]),m=r.concat(o);i.children&&i.children.length>0&&(v(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+h+'".')),ae(i.children,a,m,h)),!(i.path==null&&!i.index)&&a.push({path:h,score:Te(h,i.index),routesMeta:m})};return t.forEach((i,l)=>{var d;if(i.path===""||!((d=i.path)!=null&&d.includes("?")))n(i,l);else for(let o of re(i.path))n(i,l,o)}),a}function re(t){let a=t.split("/");if(a.length===0)return[];let[r,...s]=a,n=r.endsWith("?"),i=r.replace(/\?$/,"");if(s.length===0)return n?[i,""]:[i];let l=re(s.join("/")),d=[];return d.push(...l.map(o=>o===""?i:[i,o].join("/"))),n&&d.push(...l),d.map(o=>t.startsWith("/")&&o===""?"/":o)}function we(t){t.sort((a,r)=>a.score!==r.score?r.score-a.score:Ie(a.routesMeta.map(s=>s.childrenIndex),r.routesMeta.map(s=>s.childrenIndex)))}const Ee=/^:[\w-]+$/,Ce=3,ke=2,Se=1,Pe=10,Re=-2,K=t=>t==="*";function Te(t,a){let r=t.split("/"),s=r.length;return r.some(K)&&(s+=Re),a&&(s+=ke),r.filter(n=>!K(n)).reduce((n,i)=>n+(Ee.test(i)?Ce:i===""?Se:Pe),s)}function Ie(t,a){return t.length===a.length&&t.slice(0,-1).every((s,n)=>s===a[n])?t[t.length-1]-a[a.length-1]:0}function Ue(t,a,r){let{routesMeta:s}=t,n={},i="/",l=[];for(let d=0;d<s.length;++d){let o=s[d],h=d===s.length-1,m=i==="/"?a:a.slice(i.length)||"/",u=Le({path:o.relativePath,caseSensitive:o.caseSensitive,end:h},m),g=o.route;if(!u)return null;Object.assign(n,u.params),l.push({params:n,pathname:S([i,u.pathname]),pathnameBase:Fe(S([i,u.pathnameBase])),route:g}),u.pathnameBase!=="/"&&(i=S([i,u.pathnameBase]))}return l}function Le(t,a){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[r,s]=Oe(t.path,t.caseSensitive,t.end),n=a.match(r);if(!n)return null;let i=n[0],l=i.replace(/(.)\/+$/,"$1"),d=n.slice(1);return{params:s.reduce((h,m,u)=>{let{paramName:g,isOptional:b}=m;if(g==="*"){let f=d[u]||"";l=i.slice(0,i.length-f.length).replace(/(.)\/+$/,"$1")}const x=d[u];return b&&!x?h[g]=void 0:h[g]=(x||"").replace(/%2F/g,"/"),h},{}),pathname:i,pathnameBase:l,pattern:t}}function Oe(t,a,r){a===void 0&&(a=!1),r===void 0&&(r=!0),te(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let s=[],n="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(l,d,o)=>(s.push({paramName:d,isOptional:o!=null}),o?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(s.push({paramName:"*"}),n+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?n+="\\/*$":t!==""&&t!=="/"&&(n+="(?:(?=\\/|$))"),[new RegExp(n,a?void 0:"i"),s]}function $e(t){try{return t.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return te(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+a+").")),t}}function V(t,a){if(a==="/")return t;if(!t.toLowerCase().startsWith(a.toLowerCase()))return null;let r=a.endsWith("/")?a.length-1:a.length,s=t.charAt(r);return s&&s!=="/"?null:t.slice(r)||"/"}function Ae(t,a){a===void 0&&(a="/");let{pathname:r,search:s="",hash:n=""}=typeof t=="string"?I(t):t;return{pathname:r?r.startsWith("/")?r:Be(r,a):a,search:Me(s),hash:ze(n)}}function Be(t,a){let r=a.replace(/\/+$/,"").split("/");return t.split("/").forEach(n=>{n===".."?r.length>1&&r.pop():n!=="."&&r.push(n)}),r.length>1?r.join("/"):"/"}function z(t,a,r,s){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+a+"` field ["+JSON.stringify(s)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ge(t){return t.filter((a,r)=>r===0||a.route.path&&a.route.path.length>0)}function se(t,a){let r=Ge(t);return a?r.map((s,n)=>n===r.length-1?s.pathname:s.pathnameBase):r.map(s=>s.pathnameBase)}function ne(t,a,r,s){s===void 0&&(s=!1);let n;typeof t=="string"?n=I(t):(n=U({},t),v(!n.pathname||!n.pathname.includes("?"),z("?","pathname","search",n)),v(!n.pathname||!n.pathname.includes("#"),z("#","pathname","hash",n)),v(!n.search||!n.search.includes("#"),z("#","search","hash",n)));let i=t===""||n.pathname==="",l=i?"/":n.pathname,d;if(l==null)d=r;else{let u=a.length-1;if(!s&&l.startsWith("..")){let g=l.split("/");for(;g[0]==="..";)g.shift(),u-=1;n.pathname=g.join("/")}d=u>=0?a[u]:"/"}let o=Ae(n,d),h=l&&l!=="/"&&l.endsWith("/"),m=(i||l===".")&&r.endsWith("/");return!o.pathname.endsWith("/")&&(h||m)&&(o.pathname+="/"),o}const S=t=>t.join("/").replace(/\/\/+/g,"/"),Fe=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),Me=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,ze=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function De(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const ie=["post","put","patch","delete"];new Set(ie);const We=["get",...ie];new Set(We);/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function L(){return L=Object.assign?Object.assign.bind():function(t){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},L.apply(this,arguments)}const q=c.createContext(null),_e=c.createContext(null),P=c.createContext(null),F=c.createContext(null),C=c.createContext({outlet:null,matches:[],isDataRoute:!1}),le=c.createContext(null);function Ve(t,a){let{relative:r}=a===void 0?{}:a;A()||v(!1);let{basename:s,navigator:n}=c.useContext(P),{hash:i,pathname:l,search:d}=de(t,{relative:r}),o=l;return s!=="/"&&(o=l==="/"?s:S([s,l])),n.createHref({pathname:o,search:d,hash:i})}function A(){return c.useContext(F)!=null}function B(){return A()||v(!1),c.useContext(F).location}function oe(t){c.useContext(P).static||c.useLayoutEffect(t)}function ce(){let{isDataRoute:t}=c.useContext(C);return t?lt():qe()}function qe(){A()||v(!1);let t=c.useContext(q),{basename:a,future:r,navigator:s}=c.useContext(P),{matches:n}=c.useContext(C),{pathname:i}=B(),l=JSON.stringify(se(n,r.v7_relativeSplatPath)),d=c.useRef(!1);return oe(()=>{d.current=!0}),c.useCallback(function(h,m){if(m===void 0&&(m={}),!d.current)return;if(typeof h=="number"){s.go(h);return}let u=ne(h,JSON.parse(l),i,m.relative==="path");t==null&&a!=="/"&&(u.pathname=u.pathname==="/"?a:S([a,u.pathname])),(m.replace?s.replace:s.push)(u,m.state,m)},[a,s,l,i,t])}const He=c.createContext(null);function Je(t){let a=c.useContext(C).outlet;return a&&c.createElement(He.Provider,{value:t},a)}function Ye(){let{matches:t}=c.useContext(C),a=t[t.length-1];return a?a.params:{}}function de(t,a){let{relative:r}=a===void 0?{}:a,{future:s}=c.useContext(P),{matches:n}=c.useContext(C),{pathname:i}=B(),l=JSON.stringify(se(n,s.v7_relativeSplatPath));return c.useMemo(()=>ne(t,JSON.parse(l),i,r==="path"),[t,l,i,r])}function Ke(t,a){return Xe(t,a)}function Xe(t,a,r,s){A()||v(!1);let{navigator:n}=c.useContext(P),{matches:i}=c.useContext(C),l=i[i.length-1],d=l?l.params:{};l&&l.pathname;let o=l?l.pathnameBase:"/";l&&l.route;let h=B(),m;if(a){var u;let p=typeof a=="string"?I(a):a;o==="/"||(u=p.pathname)!=null&&u.startsWith(o)||v(!1),m=p}else m=h;let g=m.pathname||"/",b=g;if(o!=="/"){let p=o.replace(/^\//,"").split("/");b="/"+g.replace(/^\//,"").split("/").slice(p.length).join("/")}let x=ye(t,{pathname:b}),f=at(x&&x.map(p=>Object.assign({},p,{params:Object.assign({},d,p.params),pathname:S([o,n.encodeLocation?n.encodeLocation(p.pathname).pathname:p.pathname]),pathnameBase:p.pathnameBase==="/"?o:S([o,n.encodeLocation?n.encodeLocation(p.pathnameBase).pathname:p.pathnameBase])})),i,r,s);return a&&f?c.createElement(F.Provider,{value:{location:L({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:k.Pop}},f):f}function Qe(){let t=it(),a=De(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),r=t instanceof Error?t.stack:null,n={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return c.createElement(c.Fragment,null,c.createElement("h2",null,"Unexpected Application Error!"),c.createElement("h3",{style:{fontStyle:"italic"}},a),r?c.createElement("pre",{style:n},r):null,null)}const Ze=c.createElement(Qe,null);class et extends c.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,r){return r.location!==a.location||r.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:r.error,location:r.location,revalidation:a.revalidation||r.revalidation}}componentDidCatch(a,r){console.error("React Router caught the following error during render",a,r)}render(){return this.state.error!==void 0?c.createElement(C.Provider,{value:this.props.routeContext},c.createElement(le.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function tt(t){let{routeContext:a,match:r,children:s}=t,n=c.useContext(q);return n&&n.static&&n.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(n.staticContext._deepestRenderedBoundaryId=r.route.id),c.createElement(C.Provider,{value:a},s)}function at(t,a,r,s){var n;if(a===void 0&&(a=[]),r===void 0&&(r=null),s===void 0&&(s=null),t==null){var i;if(!r)return null;if(r.errors)t=r.matches;else if((i=s)!=null&&i.v7_partialHydration&&a.length===0&&!r.initialized&&r.matches.length>0)t=r.matches;else return null}let l=t,d=(n=r)==null?void 0:n.errors;if(d!=null){let m=l.findIndex(u=>u.route.id&&d?.[u.route.id]!==void 0);m>=0||v(!1),l=l.slice(0,Math.min(l.length,m+1))}let o=!1,h=-1;if(r&&s&&s.v7_partialHydration)for(let m=0;m<l.length;m++){let u=l[m];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(h=m),u.route.id){let{loaderData:g,errors:b}=r,x=u.route.loader&&g[u.route.id]===void 0&&(!b||b[u.route.id]===void 0);if(u.route.lazy||x){o=!0,h>=0?l=l.slice(0,h+1):l=[l[0]];break}}}return l.reduceRight((m,u,g)=>{let b,x=!1,f=null,p=null;r&&(b=d&&u.route.id?d[u.route.id]:void 0,f=u.route.errorElement||Ze,o&&(h<0&&g===0?(ot("route-fallback"),x=!0,p=null):h===g&&(x=!0,p=u.route.hydrateFallbackElement||null)));let j=a.concat(l.slice(0,g+1)),N=()=>{let y;return b?y=f:x?y=p:u.route.Component?y=c.createElement(u.route.Component,null):u.route.element?y=u.route.element:y=m,c.createElement(tt,{match:u,routeContext:{outlet:m,matches:j,isDataRoute:r!=null},children:y})};return r&&(u.route.ErrorBoundary||u.route.errorElement||g===0)?c.createElement(et,{location:r.location,revalidation:r.revalidation,component:f,error:b,children:N(),routeContext:{outlet:null,matches:j,isDataRoute:!0}}):N()},null)}var ue=(function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t})(ue||{}),he=(function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t})(he||{});function rt(t){let a=c.useContext(q);return a||v(!1),a}function st(t){let a=c.useContext(_e);return a||v(!1),a}function nt(t){let a=c.useContext(C);return a||v(!1),a}function me(t){let a=nt(),r=a.matches[a.matches.length-1];return r.route.id||v(!1),r.route.id}function it(){var t;let a=c.useContext(le),r=st(),s=me();return a!==void 0?a:(t=r.errors)==null?void 0:t[s]}function lt(){let{router:t}=rt(ue.UseNavigateStable),a=me(he.UseNavigateStable),r=c.useRef(!1);return oe(()=>{r.current=!0}),c.useCallback(function(n,i){i===void 0&&(i={}),r.current&&(typeof n=="number"?t.navigate(n):t.navigate(n,L({fromRouteId:a},i)))},[t,a])}const X={};function ot(t,a,r){X[t]||(X[t]=!0)}function ct(t,a){t?.v7_startTransition,t?.v7_relativeSplatPath}function dt(t){return Je(t.context)}function T(t){v(!1)}function ut(t){let{basename:a="/",children:r=null,location:s,navigationType:n=k.Pop,navigator:i,static:l=!1,future:d}=t;A()&&v(!1);let o=a.replace(/^\/*/,"/"),h=c.useMemo(()=>({basename:o,navigator:i,static:l,future:L({v7_relativeSplatPath:!1},d)}),[o,d,i,l]);typeof s=="string"&&(s=I(s));let{pathname:m="/",search:u="",hash:g="",state:b=null,key:x="default"}=s,f=c.useMemo(()=>{let p=V(m,o);return p==null?null:{location:{pathname:p,search:u,hash:g,state:b,key:x},navigationType:n}},[o,m,u,g,b,x,n]);return f==null?null:c.createElement(P.Provider,{value:h},c.createElement(F.Provider,{children:r,value:f}))}function ht(t){let{children:a,location:r}=t;return Ke(W(a),r)}new Promise(()=>{});function W(t,a){a===void 0&&(a=[]);let r=[];return c.Children.forEach(t,(s,n)=>{if(!c.isValidElement(s))return;let i=[...a,n];if(s.type===c.Fragment){r.push.apply(r,W(s.props.children,i));return}s.type!==T&&v(!1),!s.props.index||!s.props.children||v(!1);let l={id:s.props.id||i.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,loader:s.props.loader,action:s.props.action,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(l.children=W(s.props.children,i)),r.push(l)}),r}/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _(){return _=Object.assign?Object.assign.bind():function(t){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(t[s]=r[s])}return t},_.apply(this,arguments)}function mt(t,a){if(t==null)return{};var r={},s=Object.keys(t),n,i;for(i=0;i<s.length;i++)n=s[i],!(a.indexOf(n)>=0)&&(r[n]=t[n]);return r}function pt(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function gt(t,a){return t.button===0&&(!a||a==="_self")&&!pt(t)}const ft=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],xt="6";try{window.__reactRouterVersion=xt}catch{}const vt="startTransition",Q=ge[vt];function bt(t){let{basename:a,children:r,future:s,window:n}=t,i=c.useRef();i.current==null&&(i.current=ve({window:n,v5Compat:!0}));let l=i.current,[d,o]=c.useState({action:l.action,location:l.location}),{v7_startTransition:h}=s||{},m=c.useCallback(u=>{h&&Q?Q(()=>o(u)):o(u)},[o,h]);return c.useLayoutEffect(()=>l.listen(m),[l,m]),c.useEffect(()=>ct(s),[s]),c.createElement(ut,{basename:a,children:r,location:d.location,navigationType:d.action,navigator:l,future:s})}const jt=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",yt=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,w=c.forwardRef(function(a,r){let{onClick:s,relative:n,reloadDocument:i,replace:l,state:d,target:o,to:h,preventScrollReset:m,viewTransition:u}=a,g=mt(a,ft),{basename:b}=c.useContext(P),x,f=!1;if(typeof h=="string"&&yt.test(h)&&(x=h,jt))try{let y=new URL(window.location.href),E=h.startsWith("//")?new URL(y.protocol+h):new URL(h),R=V(E.pathname,b);E.origin===y.origin&&R!=null?h=R+E.search+E.hash:f=!0}catch{}let p=Ve(h,{relative:n}),j=Nt(h,{replace:l,state:d,target:o,preventScrollReset:m,relative:n,viewTransition:u});function N(y){s&&s(y),y.defaultPrevented||j(y)}return c.createElement("a",_({},g,{href:x||p,onClick:f||i?s:N,ref:r,target:o}))});var Z;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Z||(Z={}));var ee;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(ee||(ee={}));function Nt(t,a){let{target:r,replace:s,state:n,preventScrollReset:i,relative:l,viewTransition:d}=a===void 0?{}:a,o=ce(),h=B(),m=de(t,{relative:l});return c.useCallback(u=>{if(gt(u,r)){u.preventDefault();let g=s!==void 0?s:G(h)===G(m);o(t,{replace:g,state:n,preventScrollReset:i,relative:l,viewTransition:d})}},[h,o,m,s,n,r,t,i,l,d])}const wt=()=>e.jsx(e.Fragment,{children:e.jsx(dt,{})}),O=t=>{const[a,r]=c.useState(!1),s=B();ce();const n=()=>{r(!a)},i=()=>{r(!1)},l=(d,o)=>{if(s.pathname==="/"&&o){d.preventDefault();const h=document.getElementById(o);h&&h.scrollIntoView({behavior:"smooth",block:"start"}),i()}else i()};return c.useEffect(()=>{if(s.hash){const d=s.hash.substring(1);setTimeout(()=>{const o=document.getElementById(d);o&&o.scrollIntoView({behavior:"smooth",block:"start"})},100)}},[s]),e.jsxs("nav",{children:[e.jsxs("div",{className:"nav-container",children:[e.jsxs(w,{to:"/",className:"brand",onClick:i,children:[e.jsx("img",{src:"/img/logomain.png",alt:"GUE Group Logo"}),e.jsx("span",{className:"font-semibold",children:"THE GUE GROUP"})]}),e.jsxs("button",{className:`mobile-menu-toggle ${a?"active":""}`,onClick:n,"aria-label":"Toggle menu",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]}),e.jsxs("div",{className:`nav-links ${a?"active":""}`,children:[e.jsx(w,{to:"/",className:"nav-item",onClick:d=>l(d,"hero"),children:e.jsx("span",{className:"nav-text",children:"Home"})}),s.pathname==="/"?e.jsx("a",{href:"#about",className:"nav-item",onClick:d=>l(d,"about"),children:e.jsx("span",{className:"nav-text",children:"About Us"})}):e.jsx(w,{to:"/#about",className:"nav-item",onClick:i,children:e.jsx("span",{className:"nav-text",children:"About Us"})}),e.jsx(w,{to:"/services",className:"nav-item",onClick:i,children:e.jsx("span",{className:"nav-text",children:"Services"})}),e.jsx(w,{to:"/for-funders",className:"nav-item",onClick:i,children:e.jsx("span",{className:"nav-text",children:"For Funders"})}),s.pathname==="/"?e.jsx("a",{href:"#contact",className:"nav-item",onClick:d=>l(d,"contact"),children:e.jsx("span",{className:"nav-text",children:"Contact"})}):e.jsx(w,{to:"/#contact",className:"nav-item",onClick:i,children:e.jsx("span",{className:"nav-text",children:"Contact"})})]})]}),a&&e.jsx("div",{className:"menu-overlay",onClick:i})]})},$=()=>e.jsx("footer",{class:"py-4 text-center",children:e.jsxs("div",{class:"container",children:[e.jsx("p",{children:"© 2025 GUE CYBER LIMITED. All rights reserved."}),e.jsxs("p",{children:[e.jsx("a",{href:"#",class:"text-decoration-none",children:"Privacy Policy"})," | ",e.jsx("a",{href:"#",class:"text-decoration-none",children:"Terms of Service"})]}),e.jsxs("div",{class:"mt-3",children:[e.jsx("a",{href:"https://facebook.com",class:"mx-2",target:"_blank","aria-label":"Facebook",children:e.jsx("i",{class:"bi bi-facebook text-[24px]"})}),e.jsx("a",{href:"https://twitter.com",class:"mx-2",target:"_blank","aria-label":"Twitter",children:e.jsx("i",{class:"bi bi-twitter text-[24px]"})}),e.jsx("a",{href:"https://linkedin.com",class:"mx-2",target:"_blank","aria-label":"LinkedIn",children:e.jsx("i",{class:"bi bi-linkedin text-[24px]"})}),e.jsx("a",{href:"https://instagram.com",class:"mx-2",target:"_blank","aria-label":"Instagram",children:e.jsx("i",{class:"bi bi-instagram text-[24px]"})})]})]})}),M=[{name:"GUE Cyber Limited",slug:"gue-cyber",services:["Digital Transformation","MSME Support","Infrastructure & Technology"],suggestedCAC:"GUE Cyber Limited — Information Technology and Cybersecurity services; provision of managed security services, penetration testing, incident response, security training and CBT centre security deployments. (Register as an IT/Cybersecurity services company)",contact:{name:"Head, GUE Cyber",email:"cyber@guegroup.example",phone:"+234 800 000 0001"},templateDownload:"/downloads/gue-cyber-application-template.md",logo:"/img/logo.png",url:"https://guegroup.example/gue-cyber"},{name:"GUE Engineering Limited",slug:"gue-engineering",services:["Engineering & Technology","Manufacturing","MSME Support"],suggestedCAC:"GUE Engineering Limited — Engineering, systems integration, automation and professional IT training; provision of design, automation, software development and technical training services. (Register as an Engineering & Technical Services company)",contact:{name:"Head, GUE Engineering",email:"engineering@guegroup.example",phone:"+234 800 000 0002"},templateDownload:"/downloads/gue-engineering-application-template.md",logo:"/img/logomain.png",url:"https://guegroup.example/gue-engineering"},{name:"GUE Realty Limited",slug:"gue-realty",services:["Infrastructure & Project Finance","Real Estate Development","Leasing & Asset Finance"],suggestedCAC:"GUE Realty Limited — Property development, asset & facilities management and leasing services; undertaking development, sale and management of commercial and residential estate projects. (Register as a Property Development and Management company)",contact:{name:"Head, GUE Realty",email:"realty@guegroup.example",phone:"+234 800 000 0003"},templateDownload:"/downloads/gue-realty-application-template.md",logo:"/img/logomain.png",url:"https://guegroup.example/gue-realty"},{name:"Aliwe & Gyuve-Ado Ltd",slug:"aliwe-gyuve-ado",services:["Agro-Processing","Manufacturing","Agricultural Finance","Agro-Processing Support","Rural & SME Finance","Youth & Skills"],suggestedCAC:"Aliwe & Gyuve-Ado Ltd — Agro-processing, food manufacturing and education/training services; provision of agro-value chain processing, technical consultancy, and workforce development. (Consider registering as an Agro-Processing & Training company or split entities for manufacturing and education)",contact:{name:"Head, Aliwe & Gyuve-Ado",email:"agro@guegroup.example",phone:"+234 800 000 0004"},templateDownload:"/downloads/aliwe-gyuve-ado-application-template.md",logo:"/img/logomain.png",url:"https://guegroup.example/aliwe-gyuve-ado"}],Et=()=>{const[t,a]=c.useState(!1);return c.useEffect(()=>{a(!0);const r={threshold:.1,rootMargin:"0px 0px -50px 0px"},s=new IntersectionObserver(i=>{i.forEach(l=>{l.isIntersecting&&l.target.classList.add("animate-visible")})},r);return document.querySelectorAll(".stat-card").forEach(i=>s.observe(i)),()=>s.disconnect()},[]),e.jsxs("section",{className:"hero-section",children:[e.jsxs("div",{className:"floating-icons",children:[e.jsx("div",{className:"floating-icon icon-1",children:e.jsx("i",{className:"bi bi-shield-check"})}),e.jsx("div",{className:"floating-icon icon-2",children:e.jsx("i",{className:"bi bi-gear"})}),e.jsx("div",{className:"floating-icon icon-3",children:e.jsx("i",{className:"bi bi-graph-up"})}),e.jsx("div",{className:"floating-icon icon-4",children:e.jsx("i",{className:"bi bi-laptop"})})]}),e.jsxs("div",{className:"hero-container",children:[e.jsxs("div",{className:`hero-main-content ${t?"fade-in":""}`,children:[e.jsx("h1",{className:"hero-main-title",children:"GUE Group — A family of specialist companies"}),e.jsx("p",{className:"hero-subtitle",children:"GUE Group brings together focused companies delivering cybersecurity, systems engineering, education and real-estate services. Explore our subsidiaries to find the right expertise for your organisation."}),e.jsxs("div",{className:"hero-cta-buttons",children:[e.jsx(w,{to:"/services",className:"btn-get-started","aria-label":"Explore our companies",children:"Explore our companies"}),e.jsx("a",{href:"#contact",className:"btn-try-demo","aria-label":"Contact GUE Group",children:"Contact GUE Group"}),e.jsx(w,{to:"/for-funders",className:"btn-try-demo","aria-label":"For Funders",children:"For Funders"})]}),e.jsxs("div",{className:"hero-rating",children:[e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"bi bi-star-fill"}),e.jsx("i",{className:"bi bi-star-fill"}),e.jsx("i",{className:"bi bi-star-fill"}),e.jsx("i",{className:"bi bi-star-fill"}),e.jsx("i",{className:"bi bi-star-fill"}),e.jsx("span",{className:"rating-score",children:"5.0"})]}),e.jsx("p",{className:"rating-text",children:"from 152+ reviews"})]})]}),e.jsxs("div",{className:`hero-stats-cards ${t?"slide-up":""}`,children:[e.jsx("div",{className:"stat-card card-image",children:e.jsx("img",{src:"/img/img (2).jpg",alt:"project"})}),e.jsx("div",{className:"stat-card card-dark",children:e.jsxs("div",{className:"card-content",children:[e.jsx("h2",{className:"card-number",children:"100+"}),e.jsxs("p",{className:"card-label",children:["Our Esteemed",e.jsx("br",{}),"Clients and",e.jsx("br",{}),"Partners"]})]})}),e.jsxs("div",{className:"stat-card card-light",children:[e.jsx("div",{className:"card-icon",children:e.jsx("i",{className:"bi bi-folder"})}),e.jsxs("div",{className:"card-content",children:[e.jsx("p",{className:"card-small-label",children:"Total Projects"}),e.jsx("h2",{className:"card-number-dark",children:"1951+"}),e.jsx("p",{className:"card-sublabel",children:"Completed Projects"})]})]}),e.jsx("div",{className:"stat-card card-green",children:e.jsxs("div",{className:"card-content",children:[e.jsx("h2",{className:"card-number-green",children:"15+"}),e.jsxs("p",{className:"card-label-green",children:["Years of",e.jsx("br",{}),"Dedicated",e.jsx("br",{}),"Service"]})]})}),e.jsxs("div",{className:"stat-card card-dark-solution",children:[e.jsx("div",{className:"card-icon-white",children:e.jsx("i",{className:"bi bi-check-circle"})}),e.jsx("div",{className:"card-content",children:e.jsxs("p",{className:"card-solution-text",children:["Achieve Optimal",e.jsx("br",{}),"Efficiency and Boost",e.jsx("br",{}),"Production"]})})]})]})]}),e.jsx("div",{className:"subsidiary-strip",children:e.jsx("div",{className:"subsidiary-container",children:M.map(r=>e.jsxs(w,{to:`/companies/${r.slug}`,className:"subsidiary-item","aria-label":`Learn more about ${r.name}`,title:r.short,children:[e.jsx("img",{src:r.logo,alt:`${r.name} logo`,className:"subsidiary-logo",loading:"lazy"}),e.jsx("span",{className:"subsidiary-name",children:r.name})]},r.slug))})})]})},Ct="/img/img (1).jpg",kt=()=>(c.useEffect(()=>{const t={threshold:.1,rootMargin:"0px 0px -50px 0px"},a=new IntersectionObserver(s=>{s.forEach(n=>{n.isIntersecting&&n.target.classList.add("animate-visible")})},t);return document.querySelectorAll(".\\$animate-on-scroll").forEach(s=>a.observe(s)),()=>a.disconnect()},[]),e.jsxs("section",{className:"about-section",id:"about",children:[e.jsxs("div",{className:"about-container",children:[e.jsxs("div",{className:"about-header",children:[e.jsx("h1",{className:"about-title",children:"About GUE Group"}),e.jsx("p",{className:"about-subtitle",children:"A family of specialist companies bringing technology, engineering and property expertise to businesses and institutions. Each subsidiary is aligned to development finance programs (BOI/BOA) to accelerate funding and project delivery."})]}),e.jsxs("div",{className:"group-overview mb-5 $animate-on-scroll",children:[e.jsx("p",{children:"GUE Group is a purpose-driven corporate group that combines focused expertise across cybersecurity, systems engineering, education and real estate. We operate as a set of specialist companies that collaborate when projects require multi-disciplinary skills, while each company remains deeply expert in its domain."}),e.jsxs("div",{children:[e.jsx("h3",{children:"Our companies and focus areas"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"GUE Cyber Limited"})," — managed cybersecurity, threat assessment, incident response, and secure CBT deployments."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"GUE Engineering Limited"})," — systems design, automation, software engineering and professional IT training (formerly Code-Snippet Enterprise)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"GUE Realty Limited"})," — property development, asset management, facilities services and lease administration."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Aliwe & Gyuve-Ado Ltd"})," — education platforms, workforce training, agro-manufacturing support and consultancy."]})]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("h2",{className:"$animate-on-scroll",style:{color:"white"},children:"What we do"}),e.jsx("p",{className:"$animate-on-scroll",children:"We help organisations secure systems, build resilient infrastructure, and unlock operational efficiency through practical, outcome-focused solutions."}),e.jsx("a",{href:"/services",className:"btn btn-primary mt-3",children:"Explore Services"})]})]}),e.jsx("div",{className:"company-journey",children:e.jsxs("div",{className:"journey-grid",children:[e.jsxs("div",{className:"journey-left $animate-on-scroll",children:[e.jsxs("div",{className:"stats-card",children:[e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Total Projects"}),e.jsxs("span",{className:"stat-value",children:["1475 ",e.jsx("span",{className:"stat-unit",children:"+ nos"})]})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Clients"}),e.jsx("span",{className:"stat-value",children:"100+"})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"IT Partners"}),e.jsx("span",{className:"stat-value",children:"15%"})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"IT Solutions"}),e.jsx("span",{className:"stat-value",children:"10%"})]})]}),e.jsxs("div",{className:"chart-visual",children:[e.jsx("img",{src:"/img/scale-squares-svgrepo-com.svg",alt:"Growth Chart",className:"chart-icon"}),e.jsxs("div",{className:"chart-bars",children:[e.jsx("div",{className:"bar",style:{height:"60%"}}),e.jsx("div",{className:"bar",style:{height:"80%"}}),e.jsx("div",{className:"bar",style:{height:"100%"}}),e.jsx("div",{className:"bar",style:{height:"70%"}})]}),e.jsxs("div",{className:"chart-label",children:[e.jsx("h3",{children:"1951+"}),e.jsx("p",{children:"Total Projects & Solutions Delivered"})]})]})]}),e.jsxs("div",{className:"journey-right",children:[e.jsx("h2",{className:"benefits-title $animate-on-scroll",children:"How we deliver measurable impact"}),e.jsx("p",{className:"benefits-subtitle $animate-on-scroll",children:"We combine domain expertise with practical delivery practices to reduce risk, accelerate outcomes and improve long-term resilience."}),e.jsxs("div",{className:"benefits-list",children:[e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"Reduce risk and increase security"}),e.jsx("p",{children:"We secure critical systems and processes with practical controls, monitoring and response capabilities that scale with your needs."})]})]}),e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"Improve operational efficiency"}),e.jsx("p",{children:"Our engineering and process work reduces waste and accelerates time-to-value for operational teams."})]})]}),e.jsxs("div",{className:"benefit-item $animate-on-scroll",children:[e.jsx("div",{className:"benefit-icon",children:"●"}),e.jsxs("div",{className:"benefit-content",children:[e.jsx("h4",{children:"Build capabilities"}),e.jsx("p",{children:"Through training and advisory services we transfer skills to your teams so improvements are sustainable."})]})]})]})]})]})}),e.jsxs("div",{className:"mission-values $animate-on-scroll",style:{marginTop:36},children:[e.jsx("h3",{children:"Our purpose"}),e.jsx("p",{children:"To enable organisations to operate securely and efficiently by combining specialist teams, practical delivery and measurable outcomes."}),e.jsxs("div",{style:{display:"flex",gap:20,marginTop:18,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx("h4",{children:"Vision"}),e.jsx("p",{children:"Be the trusted group for practical technology and property solutions across the region."})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx("h4",{children:"Mission"}),e.jsx("p",{children:"Deliver reliable, secure and outcome-oriented services through focused subsidiaries and collaborative delivery."})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx("h4",{children:"Values"}),e.jsx("p",{children:"Practicality • Trust • Expertise • Accountability"})]})]})]}),e.jsx("div",{className:"company-history",children:e.jsxs("div",{className:"history-layout",children:[e.jsx("div",{className:"history-image $animate-on-scroll",children:e.jsx("img",{src:Ct,alt:"Our Journey"})}),e.jsxs("div",{className:"history-content $animate-on-scroll",children:[e.jsx("h2",{children:"Our Journey"}),e.jsx("p",{children:"Our story began in Makurdi in 2010 with a small IT training and support business. Over the following decade we evolved into a group structure that supports clients across technology and property sectors."}),e.jsxs("p",{children:["Key milestones:",e.jsxs("ul",{children:[e.jsx("li",{children:"2010 — Founded as Gabbito ICT World (IT support & training)"}),e.jsx("li",{children:"2020 — Launched Code-Snippet Enterprise (software development)"}),e.jsx("li",{children:"2024 — Registered Aliwe & Gyuve-Ado Ltd (education & consultancy)"}),e.jsx("li",{children:"2025 — Formed GUE Engineering Limited and GUE Realty Limited to focus on engineering and property services"})]})]}),e.jsx("p",{className:"history-quote",children:e.jsx("em",{children:"From local training to a group of specialist companies — we build practical solutions that protect, improve and scale the operations of our clients."})})]})]})}),e.jsxs("div",{className:"executive-team $animate-on-scroll",style:{marginTop:40},children:[e.jsx("h2",{children:"Executive Team"}),e.jsx("p",{className:"$animate-on-scroll",children:"Our leadership brings together operational experience and technical depth."}),e.jsx("div",{className:"team-grid",children:(()=>{try{return require("../data/team").default.map((a,r)=>e.jsxs("div",{className:"team-card $animate-on-scroll",children:[e.jsx("div",{className:"team-photo",children:e.jsx("img",{src:a.photo,alt:`${a.name} photo`,onError:s=>{s.target.style.display="none"}})}),e.jsx("h4",{children:a.name}),e.jsx("p",{className:"team-role",children:a.role}),e.jsx("p",{className:"team-bio",children:a.bio})]},r))}catch{return null}})()})]})]}),e.jsx("style",{jsx:!0,children:`
        /* Inline styles updated to improve contrast: make text white and darken previously light sections
           Reason: ensure readability across sections (company journey, educational services, history, stats)
        */

        .$animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .$animate-on-scroll.animate-visible {
          opacity: 1;
          transform: translateY(0);
        }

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
          color: rgba(255, 255, 255, 0.85);
          font-weight: 300;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 80px;
        }

        .service-card {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 32px 24px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .service-card:hover {
          background: rgba(255, 255, 255, 0.06);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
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
          color: rgba(255, 255, 255, 0.7);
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
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        /* Company Journey Section - darkened for readability */
        .company-journey {
          background: linear-gradient(180deg, rgba(7,10,13,0.9), rgba(13,20,28,0.95));
          color: rgba(255,255,255,0.95);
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
          background: rgba(255,255,255,0.03);
          padding: 24px;
          border-radius: 12px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          border: 1px solid rgba(255,255,255,0.04);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
        }

        .stat-unit {
          font-size: 0.9rem;
          font-weight: 400;
          color: rgba(255,255,255,0.75);
        }

        .chart-visual {
          background: rgba(255,255,255,0.03);
          padding: 32px;
          border-radius: 12px;
          position: relative;
          border: 1px solid rgba(255,255,255,0.04);
        }

        .chart-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          opacity: 0.18;
          filter: brightness(1.6) saturate(0.8);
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
          background: linear-gradient(to top, #2563eb, #60a5fa);
          border-radius: 4px;
          min-height: 40px;
        }

        .chart-label h3 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .chart-label p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.8);
          margin: 0;
        }

        .journey-right {
          color: rgba(255,255,255,0.95);
        }

        .benefits-title {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .benefits-subtitle {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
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
          background: #2563eb;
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
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .benefit-content p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
          margin: 0;
        }

        /* Educational Services Section - dark background */
        .educational-services {
          background: rgba(7,10,13,0.95);
          padding: 80px 40px;
          color: rgba(255,255,255,0.95);
          border-top: 1px solid rgba(255,255,255,0.03);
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
          color: #ffffff;
          margin-bottom: 20px;
        }

        .services-intro {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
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
          background: #2563eb;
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
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .edu-benefit-item p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
          margin: 0;
        }

        .services-conclusion {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
        }

        .services-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }

        /* Company History Section - dark */
        .company-history {
          background: linear-gradient(180deg, rgba(8,10,14,0.95), rgba(16,24,32,0.98));
          padding: 80px 40px;
          color: rgba(255,255,255,0.95);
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
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }

        .history-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 24px;
        }

        .history-content p {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .history-quote {
          font-style: italic;
          color: #ffffff;
          background: rgba(255,255,255,0.03);
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #2563eb;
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
      `})]})),St=()=>(c.useEffect(()=>{const t={threshold:.1,rootMargin:"0px 0px -50px 0px"},a=new IntersectionObserver(s=>{s.forEach(n=>{n.isIntersecting&&n.target.classList.add("animate-visible")})},t);return document.querySelectorAll(".\\$animate-on-scroll").forEach(s=>a.observe(s)),()=>a.disconnect()},[]),e.jsxs("main",{children:[e.jsx("header",{children:e.jsx(O,{})}),e.jsx(Et,{}),e.jsx(kt,{}),e.jsx("section",{className:"contact py-5",id:"contact",children:e.jsxs("div",{className:"container",children:[e.jsx("h2",{className:"$animate-on-scroll",children:"Contact Us"}),e.jsx("p",{className:"$animate-on-scroll",children:"If you have any questions or want to learn more, feel free to contact us:"}),e.jsxs("form",{action:"https://formspree.io/f/manyjvbb",method:"POST",className:"contact-form $animate-on-scroll",children:[e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"name",children:"Full Name"}),e.jsx("input",{type:"text",id:"name",name:"name",className:"form-control",placeholder:"Your Full Name",required:!0})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"email",children:"Email Address"}),e.jsx("input",{type:"email",id:"email",name:"email",className:"form-control",placeholder:"Your Email Address",required:!0})]}),e.jsxs("div",{className:"form-group",children:[e.jsx("label",{htmlFor:"message",children:"Your Message"}),e.jsx("textarea",{id:"message",name:"message",className:"form-control",rows:"4",placeholder:"Type your message here",required:!0})]}),e.jsx("div",{className:"text-center",children:e.jsx("button",{type:"submit",className:"btn btn-primary btn-lg",children:"Send Message"})})]})]})}),e.jsx($,{})]})),Pt=()=>(c.useEffect(()=>{const t={threshold:.1,rootMargin:"0px 0px -50px 0px"},a=new IntersectionObserver(n=>{n.forEach(i=>{i.isIntersecting&&i.target.classList.add("animate-visible")})},t);document.querySelectorAll(".service-card").forEach(n=>a.observe(n));const s=document.querySelector(".services-header");return s&&a.observe(s),()=>a.disconnect()},[]),e.jsxs("main",{className:"services-main",children:[e.jsx("header",{children:e.jsx(O,{})}),e.jsx("section",{className:"services-section",id:"services",children:e.jsxs("div",{className:"services-container",children:[e.jsxs("div",{className:"services-header",children:[e.jsx("h2",{className:"services-title",children:"GUE Group — Our Companies & Services"}),e.jsx("p",{className:"services-subtitle",children:"GUE Group is a family of companies delivering technology and professional services across cybersecurity, engineering, education, and realty. Below are the core companies and the services they provide."})]}),e.jsx("div",{className:"services-grid",children:M.map(t=>e.jsxs("div",{className:"service-card service-card-standard",children:[e.jsxs("div",{className:"service-card-header",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx("img",{src:t.logo,alt:`${t.name} logo`,style:{width:48,height:48,borderRadius:6}}),e.jsx("h3",{className:"service-card-title",children:t.name})]}),e.jsx("p",{className:"service-card-description",children:t.short})]}),e.jsxs("div",{className:"service-card-body",children:[e.jsx("ul",{className:"feature-list",children:t.services.map((a,r)=>e.jsxs("li",{children:[e.jsx("i",{className:"bi bi-check-circle"})," ",a]},r))}),t.legacyServices&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("strong",{children:"Technical services (detailed)"}),e.jsx("ul",{children:t.legacyServices.map((a,r)=>e.jsx("li",{children:a},r))})]}),t.alignedPrograms&&e.jsx("div",{className:"alignment-row",style:{marginTop:12},children:t.alignedPrograms.map((a,r)=>e.jsxs("span",{className:"badge badge-info",style:{marginRight:8},children:[a.bank,": ",a.programs.join(", ")]},r))})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-start",alignItems:"center",gap:12},children:e.jsxs(w,{to:`/companies/${t.slug}`,className:"service-card-button btn btn-primary","aria-label":`Learn more about ${t.name}`,children:["Learn more about ",t.name]})})]},t.slug))}),e.jsx("div",{className:"services-cta",children:e.jsx("a",{href:"/#contact",className:"services-cta-button",children:"Get Started Today"})})]})}),e.jsx($,{})]})),Rt=()=>{const{slug:t}=Ye(),a=M.find(r=>r.slug===t);return c.useEffect(()=>(a&&a.name?document.title=`${a.name} — GUE Group`:document.title="GUE Group | IT Training, Software Development, Cybersecurity & Estates",()=>{document.title="GUE Group | IT Training, Software Development, Cybersecurity & Estates"}),[a]),a?e.jsxs("main",{children:[e.jsx(O,{}),e.jsx("section",{className:"company-page py-8",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center"},children:[e.jsx("img",{src:a.logo,alt:`${a.name} logo`,style:{width:72,height:72}}),e.jsx("h1",{children:a.name})]}),e.jsx("p",{className:"mt-4",children:a.short}),e.jsx("h3",{className:"mt-6",children:"Key Services"}),e.jsx("ul",{children:a.services.map((r,s)=>e.jsx("li",{children:r},s))}),a.legacyServices&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("strong",{children:"Technical services (detailed)"}),e.jsx("ul",{children:a.legacyServices.map((r,s)=>e.jsx("li",{children:r},s))})]}),a.alignedPrograms&&e.jsxs("div",{className:"mt-6",children:[e.jsx("h3",{children:"Funding alignment"}),e.jsx("p",{children:"This company is a strong candidate for the following programs and funds — use these to guide loan or grant applications."}),e.jsx("ul",{children:a.alignedPrograms.map((r,s)=>e.jsxs("li",{children:[e.jsx("strong",{children:r.bank}),": ",r.programs.join(", "),r.bank==="BOI"&&e.jsx("div",{children:e.jsx("a",{href:"https://www.boi.ng/",target:"_blank",rel:"noopener noreferrer",children:"BOI programs & guidance"})}),r.bank==="BOA"&&e.jsx("div",{children:e.jsx("a",{href:"https://boanig.com/",target:"_blank",rel:"noopener noreferrer",children:"BOA programs & guidance"})})]},s))}),a.suggestedCAC&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("h4",{children:"Suggested CAC description"}),e.jsx("p",{children:a.suggestedCAC})]})]}),a.contact&&e.jsxs("div",{className:"mt-6",children:[e.jsx("h3",{children:"Contact"}),e.jsxs("p",{children:[a.contact.name," • ",e.jsx("a",{href:`mailto:${a.contact.email}`,children:a.contact.email})," • ",a.contact.phone]})]}),a.templateDownload&&e.jsx("div",{className:"mt-4",children:e.jsx("a",{href:a.templateDownload,download:!0,className:"btn btn-light",children:"Download application template"})}),e.jsx("div",{className:"mt-6",children:e.jsxs("a",{href:a.url,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary","aria-label":`Visit ${a.name} (opens in a new tab)`,children:["Visit ",a.name," ",e.jsx("i",{className:"bi bi-box-arrow-up-right",style:{marginLeft:8},"aria-hidden":"true"})]})})]})}),e.jsx($,{})]}):e.jsxs("main",{children:[e.jsx(O,{}),e.jsxs("div",{className:"container py-10",children:[e.jsx("h2",{children:"Company not found"}),e.jsx("p",{children:"The requested company does not exist."}),e.jsx(w,{to:"/services",children:"Back to Services"})]}),e.jsx($,{})]})},Tt=()=>e.jsxs("main",{children:[e.jsx(O,{}),e.jsx("section",{style:{padding:"48px 20px",background:"#f8fafc",minHeight:"70vh"},children:e.jsxs("div",{style:{maxWidth:1100,margin:"0 auto"},children:[e.jsx("h1",{children:"For Funders & Partners"}),e.jsx("p",{style:{color:"#555"},children:"This page summarises how each GUE Group company aligns to major development finance programs (BOI, BOA) and suggested CAC registration wording to streamline funding applications."}),e.jsx("div",{style:{display:"grid",gap:18,marginTop:24},children:M.map(t=>e.jsxs("div",{style:{padding:18,borderRadius:10,background:"#fff",boxShadow:"0 6px 20px rgba(0,0,0,0.06)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsx("img",{src:t.logo,alt:`${t.name} logo`,style:{width:56,height:56,borderRadius:8}}),e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0},children:t.name}),e.jsx("p",{style:{margin:0,color:"#666"},children:t.short})]})]}),e.jsxs("div",{style:{marginTop:12},children:[e.jsx("strong",{children:"Aligned programs"}),e.jsx("ul",{children:t.alignedPrograms&&t.alignedPrograms.map((a,r)=>e.jsxs("li",{children:[e.jsx("strong",{children:a.bank}),": ",a.programs.join(", ")," ",a.link&&e.jsx("a",{href:a.link,target:"_blank",rel:"noopener noreferrer",style:{marginLeft:8},children:"learn more"})]},r))})]}),t.suggestedCAC&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("strong",{children:"Suggested CAC description"}),e.jsx("p",{style:{margin:0},children:t.suggestedCAC})]}),t.contact&&e.jsxs("div",{style:{marginTop:12},children:[e.jsx("strong",{children:"Contact"}),e.jsxs("p",{style:{margin:0},children:[t.contact.name," • ",e.jsx("a",{href:`mailto:${t.contact.email}`,children:t.contact.email})," • ",t.contact.phone]})]}),t.templateDownload&&e.jsx("div",{style:{marginTop:12},children:e.jsx("a",{href:t.templateDownload,download:!0,className:"btn btn-primary",children:"Download application template"})})]},t.slug))}),e.jsx("div",{style:{marginTop:24},children:e.jsx("p",{style:{color:"#444"},children:"If you want, we can create downloadable application templates (cover letter + brief + suggested ask) per company to accelerate funding submissions. Let us know which subsidiaries to prioritise."})})]})}),e.jsx($,{})]}),It=()=>e.jsxs("div",{children:[e.jsx("header",{}),e.jsxs(ht,{children:[e.jsxs(T,{path:"/",element:e.jsx(wt,{}),children:[e.jsx(T,{index:!0,element:e.jsx(St,{})}),e.jsx(T,{path:"services",element:e.jsx(Pt,{})}),e.jsx(T,{path:"for-funders",element:e.jsx(Tt,{})})]}),e.jsx(T,{path:"/companies/:slug",element:e.jsx(Rt,{})})]})]}),Lt=()=>e.jsx(bt,{children:e.jsx(xe,{children:e.jsx(It,{})})});export{Lt as default};
