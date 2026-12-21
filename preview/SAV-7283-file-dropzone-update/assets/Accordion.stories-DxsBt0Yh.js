import{j as e,t as a,c as g,ak as h,a7 as x}from"./iframe-CUH4-vPc.js";import{R as s,u as p,a as y}from"./index-DEuPBiWy.js";import{F as k}from"./FieldView-7h8wtTPT.js";import{B as v}from"./Box-BcG2932j.js";import{T as b}from"./Typography-crAqGmWf.js";import{S as j}from"./Stack-DNyeGmI8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-nvT3NVQK.js";import"./index-1OUc21L_.js";import"./CircularProgress-CaGJelDB.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./Button-XHq9wHMG.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./index-BIGokkJ3.js";import"./normalizeSx-D6lPFjTb.js";import"./motion-D_y6M1jH.js";import"./Transition-DCDRe8ER.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./useControlled-Bh641gIe.js";import"./Paper-BRHv91O_.js";import"./Link-BjZdXn0o.js";import"./index-DafJIQbV.js";import"./DotCircleFilledIcon-CdUf8skH.js";import"./createSvgIcon-Dnt3192c.js";import"./isMuiElement-Dko1OQQq.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerDocument-DW-IO8s5.js";import"./setRef-CQn2LYBI.js";import"./Skeleton-DDWuXpzB.js";import"./Grid-DSsgXqjY.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./Container-BRwhnQAY.js";const xe={title:"Organisms/Accordion",component:s,argTypes:{disabled:{control:{type:"boolean"},table:{defaultValue:{}}}},tags:["autodocs"],parameters:{docs:{description:{component:'Accordion v2 keeps the existing id + controller API. Optional description can be passed directly or in controller.state[id].description. Default now has the card border and radius at every breakpoint. canToggle=false always shows content and renders a non-interactive heading; collapseAll cannot close it. Use type="menu" with one shared controller (exclusive: true), menuItems and optional allLink. Mark the current link with current=true; its group opens on mount or when the current link changes. Menu uses buttons and lists, without heading/region landmarks. Menu children, if supplied, must be list items (li), allowing composition with future shared Nav-item components. Disabled is Default-only.'}}}};function S(o){const{disabled:r}=o,t=p({initialState:{form:{canToggle:!0,expanded:!1,state:"active",title:"Accordion title"}}});return e.jsx(k,{children:e.jsx(y,{showProgressStepper:!0,accordionController:t,slotProps:{container:{maxWidth:"lg"}},children:e.jsx(s,{id:"form",controller:t,disabled:r,children:"Here goes Accordeon content"})})})}const w=o=>{const{disabled:r}=o;return`
  import RcSesAccordion from '@/components/common/Accordion'
  import useAccordionController from '@/components/common/Accordion/hooks/useAccordionController'

  const MyComponent = () => (
  const accordionController = useAccordionController({
    initialState: {
      form: {
        canToggle: true,
        expanded: false,
        state: 'active',
        title: "Accordion title",
      },
    },
  });

    <RcSesAccordion controller={accordionController} disabled="${r}">
       This is content
    </RcSesAccordion>
  );`},i={render:o=>e.jsx(S,{...o}),args:{disabled:!1},parameters:{docs:{source:{type:"dynamic",transform:(o,r)=>w(r.args)}}}};function f(){const o=p({initialState:{closed:{title:"Sekcijos pavadinimas",description:"Trumpas sekcijos paaiškinimas",expanded:!1,state:"active"},opened:{title:"Atidaryta sekcija",description:"Trumpas sekcijos paaiškinimas",expanded:!0,state:"active"},disabled:{title:"Neaktyvi sekcija",description:"Sekcija dar neprieinama",disabled:!0,expanded:!1,state:"pending"},pinned:{title:"Visada atidaryta sekcija",canToggle:!1,expanded:!1,state:"active"},long:{title:"Labai ilgas sekcijos pavadinimas, kuris mažame ekrane turi persikelti į kitą eilutę ir likti visas matomas",expanded:!1,state:"active"}}});return e.jsx(v,{sx:{maxWidth:840,mx:"auto",p:1},children:Object.keys(o.state).map(r=>e.jsx(s,{id:r,controller:o,children:e.jsx(b,{sx:{color:g["text-muted"],fontFamily:a["font-family"],fontSize:a["font-size-body-small"],fontStyle:"normal",fontWeight:a["font-weight-body-small"],lineHeight:a["line-height-body-small"],letterSpacing:a["letter-spacing-body-small"]},children:"Sekcijos turinys (Body slot) – formos laukai, sąrašai"})},r))})}const n={render:()=>e.jsx(f,{})},c={render:()=>e.jsx(f,{}),tags:["viewport-375"]};function u({current:o=!1,icons:r=!0}){const t=p({exclusive:!0,initialState:{services:{title:"Įmonės ir organizacijos",expanded:!o,state:"active"},people:{title:"Gyventojai",expanded:!1,state:"active"}}});return e.jsxs(j,{component:"nav","aria-label":"Paslaugų meniu",sx:{maxWidth:375,mx:"auto"},children:[e.jsx(s,{type:"menu",id:"services",controller:t,Icon:r?h:void 0,menuItems:[{label:"Nuorodos pavadinimas",href:"#first"},{label:"Juridinių asmenų registro išrašo ir kitų reikalingų dokumentų užsakymas",href:"#second"},{label:"Nuorodos pavadinimas",href:"#third"},{label:"Nuorodos pavadinimas",href:"#fourth"}],allLink:{label:"Visos paslaugos",href:"#all"}}),e.jsx(s,{type:"menu",id:"people",controller:t,Icon:r?x:void 0,menuItems:[{label:"Mano duomenys",href:"#personal",current:o},{label:"Pažymų užsakymas",href:"#certificates"}],allLink:{label:"Visos gyventojų paslaugos",href:"#people"}})]})}const l={render:()=>e.jsx(u,{}),tags:["viewport-375"]},m={render:()=>e.jsx(u,{current:!0}),tags:["viewport-375"]},d={render:()=>e.jsx(u,{icons:!1}),tags:["viewport-375"]};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: any) => <AccordionDemo {...args} />,
  args: {
    disabled: false
  },
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (code: string, storyContext: StoryContext) => codeBlock(storyContext.args)
      }
    }
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <DefaultV2Demo />
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <DefaultV2Demo />,
  tags: ['viewport-375']
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <MenuDemo />,
  tags: ['viewport-375']
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <MenuDemo current />,
  tags: ['viewport-375']
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <MenuDemo icons={false} />,
  tags: ['viewport-375']
}`,...d.parameters?.docs?.source}}};const ye=["Main","DefaultV2","DefaultMobile","Menu","MenuCurrentPage","MenuWithoutIcons"];export{c as DefaultMobile,n as DefaultV2,i as Main,l as Menu,m as MenuCurrentPage,d as MenuWithoutIcons,ye as __namedExportsOrder,xe as default};
//# sourceMappingURL=Accordion.stories-DxsBt0Yh.js.map
