import{j as t,T as a,b as m}from"./iframe-_zdj_G51.js";import{c as p}from"./tokenTheme-BwVh0Wb9.js";import{S as n}from"./Stack-C2fzTX8U.js";import{T as u}from"./Typography-DwLLtdU4.js";import{B as i}from"./Box-w-FLkyl7.js";import{C as l}from"./Card-BVlS3MYK.js";import{B as s}from"./Button-v5vHemdT.js";import{T as o}from"./TextField-CKHHYQ7z.js";import{A as x}from"./Autocomplete-BAAaqH8P.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-tLiQI5xb.js";import"./useThemeProps-CMR4GOQn.js";import"./getThemeProps-C5pBaRbS.js";import"./memoTheme-hJysrlXo.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-DpUtmZXd.js";import"./useTheme-CQyW5r5t.js";import"./utils-CDc0CroC.js";import"./ButtonBase-BmmJzRMo.js";import"./useTimeout-QL04cGW5.js";import"./useReducedMotion-BMhv7OM-.js";import"./useForkRef-DawLmdLp.js";import"./CircularProgress-C8i1cPnt.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./Select-CgR9OH1L.js";import"./useSlotProps-DCC8kX1j.js";import"./Popover-BH2PKXAh.js";import"./mergeSlotProps-BXxzyT64.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CUqs8PeY.js";import"./Transition-c26qJf5d.js";import"./getReactElementRef-Cln1huGu.js";import"./Modal-CoU7qsC9.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DSx9ikBd.js";import"./index-DkpVKTn4.js";import"./index-Bz3exV1M.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CZQTK1Ad.js";import"./MenuList-BumGT99p.js";import"./useRovingTabIndex-CyRBWQls.js";import"./List-CENHQqZU.js";import"./OutlinedInput-C6HB58FG.js";import"./useFormControl-DokOco3w.js";import"./FormControl-k1b-GKUN.js";import"./isMuiElement-B82OZq0M.js";import"./useControlled-CsmXAYXE.js";import"./createSvgIcon-CqhmZXU5.js";import"./FormLabel-B44FPFvy.js";import"./FormHelperText-BryFbiJJ.js";import"./Close-D5d9aqF4.js";import"./Popper-DhY4rU4V.js";import"./Chip-ofcPLrz0.js";import"./IconButton-DXnEO5EK.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-BLTkfv2W.js.map
