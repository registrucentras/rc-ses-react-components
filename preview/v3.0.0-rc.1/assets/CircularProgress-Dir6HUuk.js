import{l as E,D as z,j as l,F as G,X as M,G as m,ax as D,ay as R}from"./iframe-n2vPyUzo.js";import{c as I,m as h}from"./memoTheme-Bfbut7aC.js";import{c as K}from"./createSimplePaletteValueFilter-bm0fmN_7.js";import{d as j,c as w}from"./utils-CDc0CroC.js";import{g as O,a as V}from"./generateUtilityClasses-DGi4yQgU.js";function W(r){return O("MuiCircularProgress",r)}V("MuiCircularProgress",["root","determinate","indeterminate","colorPrimary","colorSecondary","svg","track","circle","circleDisableShrink"]);const t=44,x=R`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,v=R`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,B=typeof x!="string"?D`
        animation: ${x} 1.4s linear infinite;
      `:null,X=typeof v!="string"?D`
        animation: ${v} 1.4s ease-in-out infinite;
      `:null,Z=r=>{const{classes:s,variant:e,color:o,disableShrink:p}=r,u={root:["root",e,`color${M(o)}`],svg:["svg"],track:["track"],circle:["circle",p&&"circleDisableShrink"]};return I(u,W,s)},q=m("span",{name:"MuiCircularProgress",slot:"Root",overridesResolver:(r,s)=>{const{ownerState:e}=r;return[s.root,s[e.variant],s[`color${M(e.color)}`]]}})(h(({theme:r})=>{const s=j(r,{animation:"none"});return{display:"inline-block",variants:[{props:{variant:"determinate"},style:{...w(r,"transform")}},{props:{variant:"indeterminate"},style:B||{animation:`${x} 1.4s linear infinite`}},...s?[{props:{variant:"indeterminate"},style:s}]:[],...Object.entries(r.palette).filter(K()).map(([e])=>({props:{color:e},style:{color:(r.vars||r).palette[e].main}}))]}})),H=m("svg",{name:"MuiCircularProgress",slot:"Svg"})({display:"block"}),J=m("circle",{name:"MuiCircularProgress",slot:"Circle",overridesResolver:(r,s)=>{const{ownerState:e}=r;return[s.circle,e.disableShrink&&s.circleDisableShrink]}})(h(({theme:r})=>{const s=j(r,{animation:"none"});return{stroke:"currentColor",variants:[{props:{variant:"determinate"},style:{...w(r,"stroke-dashoffset")}},{props:{variant:"indeterminate"},style:{strokeDasharray:"80px, 200px",strokeDashoffset:0}},{props:({ownerState:e})=>e.variant==="indeterminate"&&!e.disableShrink,style:X||{animation:`${v} 1.4s ease-in-out infinite`}},...s?[{props:({ownerState:e})=>e.variant==="indeterminate"&&!e.disableShrink,style:s}]:[]]}})),L=m("circle",{name:"MuiCircularProgress",slot:"Track"})(h(({theme:r})=>({stroke:"currentColor",opacity:(r.vars||r).palette.action.activatedOpacity}))),sr=E.forwardRef(function(s,e){const o=z({props:s,name:"MuiCircularProgress"}),{className:p,color:u="primary",disableShrink:F=!1,enableTrackSlot:C=!1,min:N,max:T,size:d=40,style:A,thickness:a=3.6,value:f=o.min??0,variant:P="indeterminate",...U}=o,S=N??0,y=T??100,i={...o,color:u,disableShrink:F,size:d,thickness:a,value:f,variant:P,enableTrackSlot:C},n=Z(i),g={},b={},c={};if(P==="determinate"){const k=2*Math.PI*((t-a)/2),$=y-S;g.strokeDasharray=k.toFixed(3),g.strokeDashoffset=$>0?`${((y-f)/$*k).toFixed(3)}px`:`${k.toFixed(3)}px`,b.transform="rotate(-90deg)",c["aria-valuenow"]=f,c["aria-valuemin"]=S,c["aria-valuemax"]=y}return l.jsx(q,{className:G(n.root,p),style:{width:d,height:d,...b,...A},ownerState:i,ref:e,role:"progressbar",...c,...U,children:l.jsxs(H,{className:n.svg,ownerState:i,viewBox:`${t/2} ${t/2} ${t} ${t}`,children:[C?l.jsx(L,{className:n.track,ownerState:i,cx:t,cy:t,r:(t-a)/2,fill:"none",strokeWidth:a,"aria-hidden":"true"}):null,l.jsx(J,{className:n.circle,style:g,ownerState:i,cx:t,cy:t,r:(t-a)/2,fill:"none",strokeWidth:a})]})})});export{sr as C};
//# sourceMappingURL=CircularProgress-Dir6HUuk.js.map
