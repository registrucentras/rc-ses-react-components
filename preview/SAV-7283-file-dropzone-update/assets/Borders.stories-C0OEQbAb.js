import{j as t,T as a,b as m}from"./iframe-2N39CBPj.js";import{c as p}from"./tokenTheme-a2ZJH7ZE.js";import{S as n}from"./Stack-j-q6tFIU.js";import{T as u}from"./Typography-DQr732dJ.js";import{B as i}from"./Box-ClqjRUmO.js";import{C as l}from"./Card-BUaI0921.js";import{B as s}from"./Button-CGJPSx3j.js";import{T as o}from"./TextField-tY3bQlCA.js";import{A as x}from"./Autocomplete-BhtNRFfv.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-CpDmWNDy.js";import"./useThemeProps-BqjTA3gF.js";import"./getThemeProps-BdONq0Jn.js";import"./memoTheme-DC84fG9f.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-C11zdCjk.js";import"./useTheme-DNYLcYuM.js";import"./utils-CDc0CroC.js";import"./ButtonBase-zJA2BeJ0.js";import"./useTimeout-Bg4yXeg-.js";import"./useReducedMotion-BfdZmiHZ.js";import"./useForkRef-D7hKh2C0.js";import"./CircularProgress-oic1PEJi.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./Select-BbwCu2R0.js";import"./useSlotProps-CvL51h9K.js";import"./Popover-Dr5YV6AQ.js";import"./mergeSlotProps-CanUVZ-C.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-B-pAp8ez.js";import"./Transition-g23sRMt-.js";import"./getReactElementRef-Cf1uTSI2.js";import"./Modal-B80soEIA.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DE0qWT9E.js";import"./index-DmjruX_i.js";import"./index-BgEH4J6f.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-qrRJUftG.js";import"./MenuList-Bkaqk-tJ.js";import"./useRovingTabIndex-EPBl7ZGg.js";import"./List-N4jsQb6S.js";import"./OutlinedInput-BaFKjxTj.js";import"./useFormControl-Bj64bwzz.js";import"./FormControl-Di0pgIYp.js";import"./isMuiElement-DbVlMoO4.js";import"./useControlled-DjP8B9TZ.js";import"./createSvgIcon-CFVtu-Sx.js";import"./FormLabel-cZnGukNf.js";import"./FormHelperText-CE5730B_.js";import"./Close-DhzjmRXo.js";import"./Popper-GL_8_aXC.js";import"./Chip-5H-e9_y1.js";import"./IconButton-DE8fcO5D.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-C0OEQbAb.js.map
