import{I as i,j as n}from"./iframe-C5R3U-8B.js";import{R as c}from"./index-DK5OsN9x.js";import{S as a}from"./Stack-B3k0EboM.js";import{T as o}from"./Typography-CgcmE32-.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-DMecdq0k.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./styled-CptSGH7-.js";import"./useThemeProps-DjyC3AhO.js";import"./getThemeProps-3GnsVDIp.js";import"./memoTheme-AOs7G4vv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const z={title:"Atoms/IconWithSquareBackground",component:c,tags:["autodocs"],argTypes:{size:{control:{type:"select"},options:[16,20,24,32,40,44,48,56,64]},variant:{control:{type:"select"},options:["solid","cyan","muted","green"]}}},r={args:{Icon:i,size:44,variant:"solid"}},p=[16,20,24,32,40,44,48,56,64],m=["solid","cyan","muted","green"],e={parameters:{controls:{disable:!0}},render:()=>n.jsx(a,{spacing:3,children:p.map(t=>n.jsxs(a,{spacing:1,children:[n.jsxs(o,{variant:"caption",children:["size: ",t]}),n.jsx(a,{direction:"row",spacing:2,sx:{alignItems:"center"},children:m.map(s=>n.jsxs(a,{spacing:.5,sx:{alignItems:"center"},children:[n.jsx(c,{Icon:i,size:t,variant:s}),n.jsx(o,{variant:"caption",children:s})]},s))})]},t))})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=IconWithSquareBackground.stories-Dw8l5qM9.js.map
