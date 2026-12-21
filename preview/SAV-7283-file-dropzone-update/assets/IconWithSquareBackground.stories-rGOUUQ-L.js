import{I as i,j as n}from"./iframe-7lWiXD2i.js";import{R as c}from"./index-BjVQojzK.js";import{S as a}from"./Stack-CgXTUs5E.js";import{T as o}from"./Typography-BCnZs1h1.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-CxqtqsDV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";import"./memoTheme-DwptK3EV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const z={title:"Atoms/IconWithSquareBackground",component:c,tags:["autodocs"],argTypes:{size:{control:{type:"select"},options:[16,20,24,32,40,44,48,56,64]},variant:{control:{type:"select"},options:["solid","cyan","muted","green"]}}},r={args:{Icon:i,size:44,variant:"solid"}},p=[16,20,24,32,40,44,48,56,64],m=["solid","cyan","muted","green"],e={parameters:{controls:{disable:!0}},render:()=>n.jsx(a,{spacing:3,children:p.map(t=>n.jsxs(a,{spacing:1,children:[n.jsxs(o,{variant:"caption",children:["size: ",t]}),n.jsx(a,{direction:"row",spacing:2,sx:{alignItems:"center"},children:m.map(s=>n.jsxs(a,{spacing:.5,sx:{alignItems:"center"},children:[n.jsx(c,{Icon:i,size:t,variant:s}),n.jsx(o,{variant:"caption",children:s})]},s))})]},t))})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=IconWithSquareBackground.stories-rGOUUQ-L.js.map
