import{j as t,T as a,b as m}from"./iframe-BnXr7E48.js";import{c as p}from"./tokenTheme-DCdY9Kfq.js";import{S as n}from"./Stack-BghHxUBm.js";import{T as u}from"./Typography-CkSmSrI4.js";import{B as i}from"./Box-Cii-rDsG.js";import{C as l}from"./Card-BRBxThmY.js";import{B as s}from"./Button-lMmB5Bsi.js";import{T as o}from"./TextField-DEgOWR4A.js";import{A as x}from"./Autocomplete-BU__UK7u.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-Cy28ZVuB.js";import"./useThemeProps-CMqPHzV6.js";import"./getThemeProps-DJPVgPk2.js";import"./memoTheme-BoWy4_hd.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-NHJCqZ3V.js";import"./useTheme-EqNMRbo7.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DRE5wglQ.js";import"./useTimeout-BR3STihP.js";import"./useReducedMotion-BZPC5lrN.js";import"./CircularProgress-DF8pdFJR.js";import"./useSlot-DcVroe4C.js";import"./mergeSlotProps-HJVX-WPN.js";import"./Select-CXnxqXWE.js";import"./useSlotProps-xf3ERGGq.js";import"./Popover-BTx6mkB2.js";import"./mergeSlotProps-8w9Hpk1s.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-C3IGOwQf.js";import"./Transition-DS9THTaL.js";import"./getReactElementRef-96fOBFy4.js";import"./Modal-exn_Vvhr.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B1I8sFLa.js";import"./index-8mr75bK2.js";import"./index-C6X1G6mS.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-D6p1iqG6.js";import"./useRovingTabIndex-DbFlaBYe.js";import"./List-BQC65sjp.js";import"./OutlinedInput-Bmui3oQD.js";import"./useFormControl-DVovREeE.js";import"./FormControl-xCZVcGzJ.js";import"./isMuiElement-DXMFBlNj.js";import"./useControlled-Bbwm2IbB.js";import"./createSvgIcon-CLbpqlPA.js";import"./FormLabel-BTu4UFpN.js";import"./FormHelperText-28vHyA79.js";import"./Close-BRzwtZ8N.js";import"./Popper-CvhT2m-_.js";import"./Chip-DQW8H5Ou.js";import"./IconButton-Ck2pfqmM.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),Bt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const vt=["Radius"];export{r as Radius,vt as __namedExportsOrder,Bt as default};
//# sourceMappingURL=Borders.stories-BvaDKPr1.js.map
