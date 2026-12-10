import{j as e}from"./iframe-C5R3U-8B.js";import{S as i}from"./ServiceHeader-DJX-uXtp.js";import{T as t}from"./Typography-CgcmE32-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B6xjCF6j.js";import"./memoTheme-AOs7G4vv.js";import"./createSvgIcon-CQApf_ap.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./useForkRef-EO7EpDhD.js";import"./useSlotProps-DQDWhKLF.js";import"./mergeSlotProps-A5dmf43I.js";import"./Link-Dkqji41L.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-DMecdq0k.js";import"./Container-DuQriDGJ.js";import"./styled-CptSGH7-.js";import"./useThemeProps-DjyC3AhO.js";import"./getThemeProps-3GnsVDIp.js";const w={title:"Organisms/ServiceHeader",component:i,tags:["autodocs"],argTypes:{title:{control:"text"},children:{control:"text"},backgroundColor:{control:"text"}}},n={path:[{label:"Home",path:"/"},{label:"Services",path:"/services"},{label:"Service Title",path:"/services/service"}]},o={args:{title:"Service Title",children:"This is a description of the service.",breadcrumbsProps:n,backgroundColor:"#ffffff"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},a={args:{title:"Service Title",children:"This is a description of the service with custom background.",breadcrumbsProps:n,backgroundColor:"#f0f2f5"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},s={...o,args:{...o.args,backgroundColor:void 0}},c={...s,render:r=>e.jsx("div",{style:{"--rc-color-surface-base":"#f0f2f5","--rc-space-10":"16px"},children:e.jsx(i,{...r,children:e.jsx(t,{variant:"body1",children:r.children})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=ServiceHeader.stories-DccIhAW7.js.map
