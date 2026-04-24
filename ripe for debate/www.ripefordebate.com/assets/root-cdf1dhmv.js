import{p as y,q as g,t as h,v as f,r as a,_ as x,j as e,O as w,M as j,L as S,S as b}from"./components-DfSuFaSI.js";/**
 * @remix-run/react v2.11.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */let i="positions";function L({getKey:t,...p}){let{isSpaMode:c}=y(),o=g(),l=h();f({getKey:t,storageKey:i});let m=a.useMemo(()=>{if(!t)return null;let s=t(o,l);return s!==o.key?s:null},[]);if(c)return null;let u=((s,d)=>{if(!window.history.state||!window.history.state.key){let r=Math.random().toString(32).slice(2);window.history.replaceState({key:r},"")}try{let n=JSON.parse(sessionStorage.getItem(s)||"{}")[d||window.history.state.key];typeof n=="number"&&window.scrollTo(0,n)}catch(r){console.error(r),sessionStorage.removeItem(s)}}).toString();return a.createElement("script",x({},p,{suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${u})(${JSON.stringify(i)}, ${JSON.stringify(m)})`}}))}function M({children:t}){return e.jsxs("html",{lang:"en",children:[e.jsxs("head",{children:[e.jsx("meta",{charSet:"utf-8"}),e.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1"}),e.jsx("title",{children:"Ripe for Debate!"}),e.jsx("meta",{name:"title",content:"Ripe for Debate"}),e.jsx("meta",{name:"description",content:"Bunches of people have found their perfect banana, will you be next?!"}),e.jsx("meta",{property:"og:type",content:"website"}),e.jsx("meta",{property:"og:url",content:"https://www.ripefordebate.com/"}),e.jsx("meta",{property:"og:title",content:"Ripe for Debate"}),e.jsx("meta",{property:"og:description",content:"Bunches of people have found their perfect banana, will you be next?!"}),e.jsx("meta",{property:"og:image",content:"https://assets.ripefordebate.com/images/social-card.png"}),e.jsx("meta",{property:"twitter:card",content:"summary"}),e.jsx("meta",{property:"twitter:url",content:"https://www.ripefordebate.com/"}),e.jsx("meta",{property:"twitter:title",content:"Ripe for Debate"}),e.jsx("meta",{property:"twitter:description",content:"Bunches of people have found their perfect banana, will you be next?!"}),e.jsx("meta",{property:"twitter:image",content:"https://assets.ripefordebate.com/images/social-card.png"}),e.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),e.jsx("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"true"}),e.jsx("link",{href:"https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Open+Sans&display=swap",rel:"stylesheet"}),e.jsx(j,{}),e.jsx(S,{}),e.jsx("script",{async:!0,src:"https://www.googletagmanager.com/gtag/js?id=G-L3669G4KY7"}),e.jsx("script",{dangerouslySetInnerHTML:{__html:`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-L3669G4KY7');
        `}})]}),e.jsxs("body",{children:[t,e.jsx(L,{}),e.jsx(b,{})]})]})}function R(){return e.jsx(w,{})}export{M as Layout,R as default};
