import{j as t,T as a,b as m}from"./iframe-CUH4-vPc.js";import{c as p}from"./tokenTheme-AhvTKFiG.js";import{S as n}from"./Stack-DNyeGmI8.js";import{T as u}from"./Typography-crAqGmWf.js";import{B as i}from"./Box-BcG2932j.js";import{C as l}from"./Card-B2cDUqQj.js";import{B as s}from"./Button-XHq9wHMG.js";import{T as o}from"./TextField-BIM3o-R8.js";import{A as x}from"./Autocomplete-BYbg3fb6.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";import"./memoTheme-Bg3EzcWI.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-BRHv91O_.js";import"./useTheme-KGzLz_j5.js";import"./utils-CDc0CroC.js";import"./ButtonBase-Cc90dGkI.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./CircularProgress-CaGJelDB.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./Select-Cu6jriLn.js";import"./useSlotProps-DGR4dnCP.js";import"./Popover-Cr_F-I7Q.js";import"./mergeSlotProps-CyH3kn4S.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./getReactElementRef-DCrcUl2y.js";import"./Modal-Oj_9bAxz.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-C93SKM0X.js";import"./MenuList-C8SplGXW.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./List-DwYXaP0l.js";import"./OutlinedInput-CEiPHI2O.js";import"./useFormControl-DMc1CrfD.js";import"./FormControl-DwZpTAp-.js";import"./isMuiElement-Dko1OQQq.js";import"./useControlled-Bh641gIe.js";import"./createSvgIcon-Dnt3192c.js";import"./FormLabel-DGZszZ1E.js";import"./FormHelperText-COrH4MuQ.js";import"./Close-BSVsPqY0.js";import"./Popper-CMeE5NR1.js";import"./Chip-DewVcpd0.js";import"./IconButton-9yEuVDJ2.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-Di8oWXOt.js.map
