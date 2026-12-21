import{j as e,l as I,U as x,u,v as y,I as b,w as j,E as C,M as v}from"./iframe-7lWiXD2i.js";import{R as w}from"./index-BdCX2jxo.js";import{R as k}from"./index-BjVQojzK.js";import{L as z}from"./index-DgySeYP6.js";import{l as R}from"./icons-DX39xP9f.js";import{B as s}from"./Box-CxqtqsDV.js";import{T as p}from"./Typography-BCnZs1h1.js";import{F as T}from"./FormControl-D6o1J7p5.js";import{S as P}from"./Select-wfiLz4Yo.js";import{M as U}from"./MenuItem-BILogJC_.js";import{S as f}from"./Stack-CgXTUs5E.js";import"./preload-helper-PPVm8Dsz.js";import"./index-MYrpKwlV.js";import"./CircularProgress-DAxMe3FF.js";import"./memoTheme-DwptK3EV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./Button-2kF-YA8M.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./Tooltip-CTxtVBU2.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./useControlled-DNYCFTrl.js";import"./getReactElementRef-DteGbJyB.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./Popper-BrUNw99q.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-xV_5OLAQ.js";import"./Skeleton-BW6cCA4o.js";import"./Logo-Dzm0jit9.js";import"./DotCircleFilledIcon-Cb5-4Qj6.js";import"./useFormControl-CTcxbUqO.js";import"./isMuiElement-Dcw9ywgQ.js";import"./Popover-CWYO_SY1.js";import"./mergeSlotProps-C5EVgz_m.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-DR5vJOZC.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-BwiiSgiK.js";import"./Paper-BmjCScSB.js";import"./MenuList-V5lBOOVe.js";import"./useRovingTabIndex-Ci4KlzYr.js";import"./List-DteIXPqE.js";import"./OutlinedInput-C9ZF8CZj.js";import"./createSvgIcon-BZti-8UV.js";import"./listItemTextClasses-CbyehWdQ.js";import"./dividerClasses-BusXqZ0M.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";const d={default:void 0,white:"#ffffff"},S={default:"default",white:"white (#ffffff)"};Object.entries(u).forEach(([o,t])=>{Object.entries(t).forEach(([i,n])=>{const a=`${o}.${i}`;d[a]=n,S[a]=`${a} (${n})`})});const L=Object.entries(d).map(([o,t])=>({colorValue:t,tokenName:o})),E=o=>Object.entries(d).find(([,i])=>i===o)?.[0]??"default",B=Object.entries(R).filter(([o])=>o!=="RcSesLogo").map(([o,t])=>({name:o,Component:t})).sort((o,t)=>o.name.localeCompare(t.name)),Qe={title:"Atoms/Icons",tags:["autodocs"],parameters:{docs:{description:{component:"Icons are exported from the package root, e.g. `import { TrashIcon } from '@registrucentras/rc-ses-react-components'`. Every icon takes `fillColor` (defaults to the current text color), `size` (px) and `weight` (`thin`, `light`, `regular`, `bold`, `fill`, `duotone`), plus any SVG attribute such as `className` or `aria-hidden`. **Usage** shows the common patterns; **Gallery** lists every icon."}}},args:{className:"",fillColor:void 0,size:24},argTypes:{className:{control:"text"},size:{control:{min:8,max:128,step:1,type:"number"},table:{defaultValue:{summary:"24"}}}}},O=({className:o,size:t,fillColor:i})=>{const[n,a]=I.useState(E(i)),g=I.useMemo(()=>d[n],[n]);return e.jsxs(s,{children:[e.jsx(s,{sx:{display:"grid",gap:2,gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))",mb:2},children:B.map(r=>e.jsxs(s,{sx:{alignItems:"center",border:"1px solid",borderColor:"divider",borderRadius:1,color:g,display:"flex",flexDirection:"column",gap:1,minHeight:96,p:1.5},children:[e.jsx(r.Component,{className:o,fillColor:g,size:t}),e.jsx(p,{align:"center",sx:{color:"text.secondary",fontFamily:"monospace",fontSize:"0.75rem"},children:r.name})]},r.name))}),e.jsx(s,{sx:{display:"grid",gap:2,gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))",mt:3},children:e.jsxs(T,{size:"small",children:[e.jsx(p,{sx:{color:"text.secondary",fontSize:"0.75rem",mb:.5},children:"fillColor"}),e.jsx(P,{onChange:r=>{a(r.target.value)},value:n,children:L.map(({colorValue:r,tokenName:h})=>e.jsx(U,{value:h,children:e.jsxs(s,{sx:{alignItems:"center",display:"flex",gap:1},children:[e.jsx(s,{sx:{backgroundColor:r??"transparent",border:"1px solid",borderColor:"divider",borderRadius:"4px",height:12,width:12}}),e.jsx(p,{sx:{fontFamily:"monospace",fontSize:"0.75rem"},children:S[h]})]})},h))})]})})]})},c=({title:o,children:t})=>e.jsxs(f,{sx:{gap:1},children:[e.jsx(p,{sx:{color:"text.secondary",fontSize:"0.75rem"},children:o}),e.jsx(f,{direction:"row",sx:{alignItems:"center",flexWrap:"wrap",gap:2},children:t})]}),W=`import {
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
//# sourceMappingURL=Icons.stories-DucHd572.js.map
