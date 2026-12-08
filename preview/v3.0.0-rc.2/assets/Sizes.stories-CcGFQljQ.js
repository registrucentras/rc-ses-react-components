import{j as s,s as r,f as o}from"./iframe-C-Fd-M_m.js";import{S as n}from"./Stack-CKTRY4qp.js";import{T as p}from"./Typography-BlrK4ln0.js";import{B as c}from"./Box-Yi6vzhaX.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./getThemeProps-15BgsnDa.js";import"./memoTheme-CpCKK-BX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const S={title:"Fixtures/Foundations/Sizes",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},t={render:()=>s.jsx(n,{spacing:2,children:["primitives","aliases"].map(a=>s.jsxs(n,{spacing:1,children:[s.jsxs(p,{variant:"h2",children:["Icon ",a]}),Object.entries(r).filter(([e])=>a==="primitives"?/^icon-size-\d+$/.test(e):!/^icon-size-\d+$/.test(e)).map(([e,i])=>s.jsxs(c,{sx:{display:"flex",alignItems:"center",gap:2},children:[s.jsx(o,{"data-testid":e,"aria-hidden":!0,style:{width:i,height:i,flexShrink:0}}),s.jsx("span",{children:e})]},e))]},a))})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={2}>
      {(['primitives', 'aliases'] as const).map(group => <Stack key={group} spacing={1}>
          <Typography variant='h2'>Icon {group}</Typography>
          {Object.entries(sizeTokens).filter(([name]) => group === 'primitives' ? /^icon-size-\\d+$/.test(name) : !/^icon-size-\\d+$/.test(name)).map(([name, value]) => <Box key={name} sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
                <CheckIcon data-testid={name} aria-hidden style={{
          width: value,
          height: value,
          flexShrink: 0
        }} />
                <span>{name}</span>
              </Box>)}
        </Stack>)}
    </Stack>
}`,...t.parameters?.docs?.source}}};const v=["Icons"];export{t as Icons,v as __namedExportsOrder,S as default};
//# sourceMappingURL=Sizes.stories-CcGFQljQ.js.map
