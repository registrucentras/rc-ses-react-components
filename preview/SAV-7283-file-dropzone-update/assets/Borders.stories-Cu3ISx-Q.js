import{j as t,T as a,b as m}from"./iframe-7lWiXD2i.js";import{c as p}from"./tokenTheme-CkmSm9q-.js";import{S as n}from"./Stack-CgXTUs5E.js";import{T as u}from"./Typography-BCnZs1h1.js";import{B as i}from"./Box-CxqtqsDV.js";import{C as l}from"./Card-C8N7n5xm.js";import{B as s}from"./Button-2kF-YA8M.js";import{T as o}from"./TextField-96PWwiqW.js";import{A as x}from"./Autocomplete-awTpwJfQ.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";import"./memoTheme-DwptK3EV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-BmjCScSB.js";import"./useTheme-Bkb3bGfN.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DFPl5-yB.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./CircularProgress-DAxMe3FF.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./Select-wfiLz4Yo.js";import"./useSlotProps-xV_5OLAQ.js";import"./Popover-CWYO_SY1.js";import"./mergeSlotProps-C5EVgz_m.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./getReactElementRef-DteGbJyB.js";import"./Modal-DR5vJOZC.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-BwiiSgiK.js";import"./MenuList-V5lBOOVe.js";import"./useRovingTabIndex-Ci4KlzYr.js";import"./List-DteIXPqE.js";import"./OutlinedInput-C9ZF8CZj.js";import"./useFormControl-CTcxbUqO.js";import"./FormControl-D6o1J7p5.js";import"./isMuiElement-Dcw9ywgQ.js";import"./useControlled-DNYCFTrl.js";import"./createSvgIcon-BZti-8UV.js";import"./FormLabel-Dks4Xkox.js";import"./FormHelperText-Dwsk1a8Q.js";import"./Close-bI4Jbe5E.js";import"./Popper-BrUNw99q.js";import"./Chip-C3HO5Huk.js";import"./IconButton-CyhFIYqu.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required.'
      }
    }
  },
  render: () => <ThemeProvider theme={tokenTheme}>
      <Stack spacing={2}>
        <Typography variant='h2'>Radius primitives and aliases</Typography>
        <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2
      }}>
          {Object.entries(borderTokens).filter(([name]) => name.startsWith('radius-')).map(([name, value]) => <Box key={name} data-testid={name} sx={{
          borderRadius: value,
          border: '1px solid',
          p: 2
        }}>
                {name}
              </Box>)}
        </Box>
        <Box data-testid='theme-radius' sx={{
        borderRadius: 2,
        border: '1px solid',
        p: 2
      }}>
          theme.shape.borderRadius * 2
        </Box>
        <Card data-testid='theme-card' sx={{
        p: 2
      }}>
          Card radius alias
        </Card>
        <Button data-testid='theme-button'>Button radius alias</Button>
        <TextField data-testid='theme-input' label='Input radius alias' />
        <Autocomplete data-testid='theme-autocomplete' options={['One', 'Two']} renderInput={params => <TextField {...params} label='Autocomplete radius alias' />} />
        <TextField data-testid='theme-input-error' label='Error input radius alias' error />
        <ThemeProvider theme={customTheme}>
          <Button data-testid='custom-radius'>Consumer override: 3px</Button>
        </ThemeProvider>
      </Stack>
    </ThemeProvider>
}`,...r.parameters?.docs?.source}}};const Rt=["Radius"];export{r as Radius,Rt as __namedExportsOrder,yt as default};
//# sourceMappingURL=Borders.stories-Cu3ISx-Q.js.map
