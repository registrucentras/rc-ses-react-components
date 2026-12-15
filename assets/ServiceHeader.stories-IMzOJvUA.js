import{j as e}from"./iframe-Diupao9N.js";import{S as i}from"./ServiceHeader-C4j4CUQ_.js";import{T as t}from"./Typography-syu3tIvK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BT6rwUyW.js";import"./memoTheme-BFjb_Pzh.js";import"./createSvgIcon-BVW_KRpD.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./useForkRef-l8DF2AxE.js";import"./useSlotProps-DrhqHzPO.js";import"./mergeSlotProps-DkTwmwWP.js";import"./Link-BAXzWze2.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-BbTTeYUQ.js";import"./Container-D2QF6BNb.js";import"./styled-Dxkfe3Af.js";import"./useThemeProps-Dx2Mpkfc.js";import"./getThemeProps-CKGnapdd.js";const w={title:"Organisms/ServiceHeader",component:i,tags:["autodocs"],argTypes:{title:{control:"text"},children:{control:"text"},backgroundColor:{control:"text"}}},n={path:[{label:"Home",path:"/"},{label:"Services",path:"/services"},{label:"Service Title",path:"/services/service"}]},o={args:{title:"Service Title",children:"This is a description of the service.",breadcrumbsProps:n,backgroundColor:"#ffffff"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},a={args:{title:"Service Title",children:"This is a description of the service with custom background.",breadcrumbsProps:n,backgroundColor:"#f0f2f5"},render:r=>e.jsx(i,{title:r.title,breadcrumbsProps:r.breadcrumbsProps,backgroundColor:r.backgroundColor,children:r.children&&e.jsx(t,{variant:"body1",children:r.children})})},s={...o,args:{...o.args,backgroundColor:void 0}},c={...s,render:r=>e.jsx("div",{style:{"--rc-color-surface-base":"#f0f2f5","--rc-space-10":"16px"},children:e.jsx(i,{...r,children:e.jsx(t,{variant:"body1",children:r.children})})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=ServiceHeader.stories-IMzOJvUA.js.map
