import{I as i,j as n}from"./iframe-C-Fd-M_m.js";import{R as c}from"./index-CG_5uPFm.js";import{S as a}from"./Stack-CKTRY4qp.js";import{T as o}from"./Typography-BlrK4ln0.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-Yi6vzhaX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./getThemeProps-15BgsnDa.js";import"./memoTheme-CpCKK-BX.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const z={title:"Atoms/IconWithSquareBackground",component:c,tags:["autodocs"],argTypes:{size:{control:{type:"select"},options:[16,20,24,32,40,44,48,56,64]},variant:{control:{type:"select"},options:["solid","cyan","muted","green"]}}},r={args:{Icon:i,size:44,variant:"solid"}},p=[16,20,24,32,40,44,48,56,64],m=["solid","cyan","muted","green"],e={parameters:{controls:{disable:!0}},render:()=>n.jsx(a,{spacing:3,children:p.map(t=>n.jsxs(a,{spacing:1,children:[n.jsxs(o,{variant:"caption",children:["size: ",t]}),n.jsx(a,{direction:"row",spacing:2,sx:{alignItems:"center"},children:m.map(s=>n.jsxs(a,{spacing:.5,sx:{alignItems:"center"},children:[n.jsx(c,{Icon:i,size:t,variant:s}),n.jsx(o,{variant:"caption",children:s})]},s))})]},t))})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    Icon: InfoIcon,
    size: 44,
    variant: 'solid'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack spacing={3}>
      {SIZES.map(size => <Stack key={size} spacing={1}>
          <Typography variant='caption'>size: {size}</Typography>
          <Stack direction='row' spacing={2} sx={{
        alignItems: 'center'
      }}>
            {VARIANTS.map(variant => <Stack key={variant} spacing={0.5} sx={{
          alignItems: 'center'
        }}>
                <RcSesIconWithSquareBackground Icon={InfoIcon} size={size} variant={variant} />
                <Typography variant='caption'>{variant}</Typography>
              </Stack>)}
          </Stack>
        </Stack>)}
    </Stack>
}`,...e.parameters?.docs?.source}}};const j=["Default","AllVariantsAndSizes"];export{e as AllVariantsAndSizes,r as Default,j as __namedExportsOrder,z as default};
//# sourceMappingURL=IconWithSquareBackground.stories-DMBR4SlE.js.map
