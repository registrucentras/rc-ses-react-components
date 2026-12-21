import{j as e,l as I,U as x,u,v as y,I as b,w as j,E as C,M as v}from"./iframe-CUH4-vPc.js";import{R as w}from"./index-nvT3NVQK.js";import{R as k}from"./index-BIGokkJ3.js";import{L as z}from"./index-ILyY6TqS.js";import{l as R}from"./icons-Bcm85roY.js";import{B as s}from"./Box-BcG2932j.js";import{T as p}from"./Typography-crAqGmWf.js";import{F as T}from"./FormControl-DwZpTAp-.js";import{S as P}from"./Select-Cu6jriLn.js";import{M as U}from"./MenuItem-ChqypsVY.js";import{S as f}from"./Stack-DNyeGmI8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1OUc21L_.js";import"./CircularProgress-CaGJelDB.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./Button-XHq9wHMG.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./Tooltip-jH5U4MVP.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useControlled-Bh641gIe.js";import"./getReactElementRef-DCrcUl2y.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./Popper-CMeE5NR1.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DGR4dnCP.js";import"./Skeleton-DDWuXpzB.js";import"./Logo-DaJ-E6FC.js";import"./DotCircleFilledIcon-CdUf8skH.js";import"./useFormControl-DMc1CrfD.js";import"./isMuiElement-Dko1OQQq.js";import"./Popover-Cr_F-I7Q.js";import"./mergeSlotProps-CyH3kn4S.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-Oj_9bAxz.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-C93SKM0X.js";import"./Paper-BRHv91O_.js";import"./MenuList-C8SplGXW.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./List-DwYXaP0l.js";import"./OutlinedInput-CEiPHI2O.js";import"./createSvgIcon-Dnt3192c.js";import"./listItemTextClasses-CbyehWdQ.js";import"./dividerClasses-BusXqZ0M.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";const d={default:void 0,white:"#ffffff"},S={default:"default",white:"white (#ffffff)"};Object.entries(u).forEach(([o,t])=>{Object.entries(t).forEach(([i,n])=>{const a=`${o}.${i}`;d[a]=n,S[a]=`${a} (${n})`})});const L=Object.entries(d).map(([o,t])=>({colorValue:t,tokenName:o})),E=o=>Object.entries(d).find(([,i])=>i===o)?.[0]??"default",B=Object.entries(R).filter(([o])=>o!=="RcSesLogo").map(([o,t])=>({name:o,Component:t})).sort((o,t)=>o.name.localeCompare(t.name)),Qe={title:"Atoms/Icons",tags:["autodocs"],parameters:{docs:{description:{component:"Icons are exported from the package root, e.g. `import { TrashIcon } from '@registrucentras/rc-ses-react-components'`. Every icon takes `fillColor` (defaults to the current text color), `size` (px) and `weight` (`thin`, `light`, `regular`, `bold`, `fill`, `duotone`), plus any SVG attribute such as `className` or `aria-hidden`. **Usage** shows the common patterns; **Gallery** lists every icon."}}},args:{className:"",fillColor:void 0,size:24},argTypes:{className:{control:"text"},size:{control:{min:8,max:128,step:1,type:"number"},table:{defaultValue:{summary:"24"}}}}},O=({className:o,size:t,fillColor:i})=>{const[n,a]=I.useState(E(i)),g=I.useMemo(()=>d[n],[n]);return e.jsxs(s,{children:[e.jsx(s,{sx:{display:"grid",gap:2,gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",mb:2},children:B.map(r=>e.jsxs(s,{sx:{alignItems:"center",border:"1px solid",borderColor:"divider",borderRadius:1,color:g,display:"flex",flexDirection:"column",gap:1,minHeight:96,p:1.5},children:[e.jsx(r.Component,{className:o,fillColor:g,size:t}),e.jsx(p,{align:"center",sx:{color:"text.secondary",fontFamily:"monospace",fontSize:"0.75rem"},children:r.name})]},r.name))}),e.jsx(s,{sx:{display:"grid",gap:2,gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))",mt:3},children:e.jsxs(T,{size:"small",children:[e.jsx(p,{sx:{color:"text.secondary",fontSize:"0.75rem",mb:.5},children:"fillColor"}),e.jsx(P,{onChange:r=>{a(r.target.value)},value:n,children:L.map(({colorValue:r,tokenName:h})=>e.jsx(U,{value:h,children:e.jsxs(s,{sx:{alignItems:"center",display:"flex",gap:1},children:[e.jsx(s,{sx:{backgroundColor:r??"transparent",border:"1px solid",borderColor:"divider",borderRadius:"4px",height:12,width:12}}),e.jsx(p,{sx:{fontFamily:"monospace",fontSize:"0.75rem"},children:S[h]})]})},h))})]})})]})},c=({title:o,children:t})=>e.jsxs(f,{sx:{gap:1},children:[e.jsx(p,{sx:{color:"text.secondary",fontSize:"0.75rem"},children:o}),e.jsx(f,{direction:"row",sx:{alignItems:"center",flexWrap:"wrap",gap:2},children:t})]}),W=`import {
  EnvelopeSimpleIcon,
  InfoIcon,
  ListWithIcons,
  MapPinIcon,
  PhoneIcon,
  RcSesButton,
  RcSesIconWithSquareBackground,
  RcSesPalette,
  TrashIcon,
  UserListIcon,
} from '@registrucentras/rc-ses-react-components'

// On its own: 24px, regular weight and the current text color unless told otherwise
<UserListIcon />
<UserListIcon size={16} fillColor={RcSesPalette.grey[600]} />
<TrashIcon weight='bold' aria-hidden='true' />
<InfoIcon weight='fill' fillColor={RcSesPalette.primary[500]} />

// Inside a button
<RcSesButton variant='link' startIcon={<TrashIcon size={20} />}>
  Pašalinti
</RcSesButton>

// ListWithIcons and the icon tiles size and color the icon themselves,
// so pass the component (PhoneIcon), not an element (<PhoneIcon />)
<ListWithIcons
  layout='horizontal'
  items={[
    { icon: UserListIcon, text: '3890615****' },
    { icon: PhoneIcon, text: '+370 600 00000' },
    { icon: EnvelopeSimpleIcon, text: 'vardenis.pavardenis@example.lt' },
    { icon: MapPinIcon, text: 'Vilnius, Gedimino pr. 1' },
  ]}
/>
<RcSesIconWithSquareBackground Icon={PhoneIcon} variant='soft' />`,G=()=>e.jsxs(f,{sx:{gap:3},children:[e.jsxs(c,{title:"On its own",children:[e.jsx(x,{}),e.jsx(x,{size:16,fillColor:u.grey[600]}),e.jsx(y,{weight:"bold","aria-hidden":"true"}),e.jsx(b,{weight:"fill",fillColor:u.primary[500]})]}),e.jsx(c,{title:"Inside a button",children:e.jsx(w,{variant:"link",startIcon:e.jsx(y,{size:20}),children:"Pašalinti"})}),e.jsx(c,{title:"In ListWithIcons (pass the component)",children:e.jsx(z,{layout:"horizontal",items:[{icon:x,text:"3890615****"},{icon:j,text:"+370 600 00000"},{icon:C,text:"vardenis.pavardenis@example.lt"},{icon:v,text:"Vilnius, Gedimino pr. 1"}]})}),e.jsx(c,{title:"In an icon tile (pass the component)",children:e.jsx(k,{Icon:j,variant:"cyan"})})]}),l={render:()=>e.jsx(G,{}),parameters:{controls:{disable:!0},docs:{description:{story:"How a consumer uses the icons: on their own, inside a button, and in components that take an icon component."},source:{code:W,language:"tsx"}}}},m={render:o=>e.jsx(O,{...o}),parameters:{docs:{description:{story:"Every icon the package exports. Use the controls to try `size` and the select below to try `fillColor`."}}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <UsageComponent />,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'How a consumer uses the icons: on their own, inside a button, and in components that take an icon component.'
      },
      source: {
        code: usageCode,
        language: 'tsx'
      }
    }
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <GalleryComponent {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Every icon the package exports. Use the controls to try \`size\` and the select below to try \`fillColor\`.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}};const Xe=["Usage","Gallery"];export{m as Gallery,l as Usage,Xe as __namedExportsOrder,Qe as default};
//# sourceMappingURL=Icons.stories-BgMqxKer.js.map
