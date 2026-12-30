import{j as e,T as r,h as p}from"./iframe-_zdj_G51.js";import{c as i}from"./tokenTheme-BwVh0Wb9.js";import{S as o}from"./Stack-C2fzTX8U.js";import{T as c}from"./Typography-DwLLtdU4.js";import{B as n}from"./Box-w-FLkyl7.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-tLiQI5xb.js";import"./useThemeProps-CMR4GOQn.js";import"./getThemeProps-C5pBaRbS.js";import"./memoTheme-hJysrlXo.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const d=i(),S={title:"Fixtures/Foundations/Spacing",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},s={render:()=>e.jsx(r,{theme:d,children:e.jsxs(o,{spacing:2,children:[e.jsx(c,{variant:"h2",children:"Spacing roles"}),Object.entries(p).filter(([a])=>!a.startsWith("space-")).map(([a,t])=>e.jsxs(n,{"data-testid":a,sx:a.startsWith("gap-")?{display:"flex",gap:t}:{py:t,px:a.startsWith("padding-")?t:0},children:[e.jsx("span",{children:a}),e.jsx("span",{children:"A"}),e.jsx("span",{children:"B"})]},a)),e.jsx(n,{"data-testid":"theme-spacing",sx:{p:3},children:"theme.spacing(3)"}),e.jsx(n,{"data-testid":"fraction-spacing",sx:{p:1.75},children:"theme.spacing(1.75)"})]})})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeProvider theme={tokenTheme}>
      <Stack spacing={2}>
        <Typography variant='h2'>Spacing roles</Typography>
        {Object.entries(spacingRoleBasedTokens).filter(([name]) => !name.startsWith('space-')).map(([name, value]) => <Box key={name} data-testid={name} sx={name.startsWith('gap-') ? {
        display: 'flex',
        gap: value
      } : {
        py: value,
        px: name.startsWith('padding-') ? value : 0
      }}>
              <span>{name}</span>
              <span>A</span>
              <span>B</span>
            </Box>)}
        <Box data-testid='theme-spacing' sx={{
        p: 3
      }}>
          theme.spacing(3)
        </Box>
        <Box data-testid='fraction-spacing' sx={{
        p: 1.75
      }}>
          theme.spacing(1.75)
        </Box>
      </Stack>
    </ThemeProvider>
}`,...s.parameters?.docs?.source}}};const v=["Tokens"];export{s as Tokens,v as __namedExportsOrder,S as default};
//# sourceMappingURL=Spacing.stories-C_FuR0fN.js.map
