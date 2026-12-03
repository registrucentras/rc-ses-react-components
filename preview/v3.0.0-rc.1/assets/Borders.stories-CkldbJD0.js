import{j as t,T as a,b as m}from"./iframe-n2vPyUzo.js";import{c as p}from"./tokenTheme-BgMv-Pgn.js";import{S as n}from"./Stack-DVfl05x4.js";import{T as u}from"./Typography-BqxZM2-n.js";import{B as i}from"./Box-h0rCmDfi.js";import{C as l}from"./Card-D-2cQPCI.js";import{B as s}from"./Button-Cue78FUJ.js";import{T as o}from"./TextField-BSuwTe5r.js";import{A as x}from"./Autocomplete-DyTGyGx2.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-DqbE2aYI.js";import"./useThemeProps-Cb-ajRWo.js";import"./getThemeProps-BkFwI6GS.js";import"./memoTheme-Bfbut7aC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-BG7-YQ3i.js";import"./useTheme-BGNUUHmH.js";import"./utils-CDc0CroC.js";import"./ButtonBase-Rr_RSrtH.js";import"./useTimeout-D_05hC_X.js";import"./useReducedMotion-CsMIv_nI.js";import"./useForkRef-B8qRXbJ5.js";import"./CircularProgress-Dir6HUuk.js";import"./useSlot-COHLu-XJ.js";import"./mergeSlotProps-CYmb_HAJ.js";import"./Select-DrverHe-.js";import"./useSlotProps-ByQ0YqPW.js";import"./Popover-ucG_-n2s.js";import"./mergeSlotProps-CBWpO9tf.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CpWxaVii.js";import"./Transition-Cpnvrlfr.js";import"./getReactElementRef-xuV8Rkoz.js";import"./Modal-BRCQt0fu.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-ecUspn0C.js";import"./index-BVc2W_A-.js";import"./index-CU5i7pvu.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CmV0Eeq_.js";import"./MenuList-C7rgenaT.js";import"./useRovingTabIndex-D-G7SkCq.js";import"./List-DPs4MtQj.js";import"./OutlinedInput-2USN7OzS.js";import"./useFormControl-BIlXUJCx.js";import"./FormControl-D8RVfDlB.js";import"./isMuiElement-D4W0v3t3.js";import"./useControlled-n4s6H3kf.js";import"./createSvgIcon-Dd9UcLnI.js";import"./FormLabel-xdIFljHi.js";import"./FormHelperText-CFhYp6Xm.js";import"./Close-CmBzp2l8.js";import"./Popper-CtkpAUev.js";import"./Chip-Dq7_yuQP.js";import"./IconButton-CRVLvzK-.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-CkldbJD0.js.map
