import{j as e}from"./iframe-7lWiXD2i.js";import{S as i}from"./ServiceHeader-B6Q1U09G.js";import{T as t}from"./Typography-BCnZs1h1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Csb88vk_.js";import"./memoTheme-DwptK3EV.js";import"./createSvgIcon-BZti-8UV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./useSlotProps-xV_5OLAQ.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./Link-B0pfJGkN.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-CxqtqsDV.js";import"./Container-BKrgEbP-.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";const w={title:"Organisms/ServiceHeader",component:i,tags:["autodocs"],argTypes:{title:{control:"text"},children:{control:"text"},backgroundColor:{control:"text"}}},n={path:[{label:"Home",path:"/"},{label:"Services",path:"/services"},{label:"Service Title",path:"/services/service"}]},o={args:{title:"Service Title",children:"This is a description of the service.",breadcrumbsProps:n,backgroundColor:"#ffffff"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},a={args:{title:"Service Title",children:"This is a description of the service with custom background.",breadcrumbsProps:n,backgroundColor:"#f0f2f5"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},s={...o,args:{...o.args,backgroundColor:void 0}},c={...s,render:r=>e.jsx("div",{style:{"--rc-color-surface-base":"#f0f2f5","--rc-space-10":"16px"},children:e.jsx(i,{...r,children:e.jsx(t,{variant:"body1",children:r.children})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Service Title',
    children: 'This is a description of the service.',
    breadcrumbsProps: breadcrumbs,
    backgroundColor: '#ffffff'
  },
  render: args => <RcSesServiceHeader title={args.title} breadcrumbsProps={args.breadcrumbsProps} backgroundColor={args.backgroundColor}>
      {args.children && <Typography variant='body1'>{args.children}</Typography>}
    </RcSesServiceHeader>
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Service Title',
    children: 'This is a description of the service with custom background.',
    breadcrumbsProps: breadcrumbs,
    backgroundColor: '#f0f2f5'
  },
  render: args => <RcSesServiceHeader title={args.title} breadcrumbsProps={args.breadcrumbsProps} backgroundColor={args.backgroundColor}>
      {args.children && <Typography variant='body1'>{args.children}</Typography>}
    </RcSesServiceHeader>
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    backgroundColor: undefined
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  render: args => <div style={{
    '--rc-color-surface-base': '#f0f2f5',
    '--rc-space-10': '16px'
  } as React.CSSProperties}>
      <RcSesServiceHeader {...args}>
        <Typography variant='body1'>{args.children}</Typography>
      </RcSesServiceHeader>
    </div>
}`,...c.parameters?.docs?.source}}};const E=["Default","CustomBackground","TokenBindings","TokenOverrides"];export{a as CustomBackground,o as Default,s as TokenBindings,c as TokenOverrides,E as __namedExportsOrder,w as default};
//# sourceMappingURL=ServiceHeader.stories-C6rn4-Pz.js.map
