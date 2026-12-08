import{j as t,T as a,b as m}from"./iframe-C-Fd-M_m.js";import{c as p}from"./tokenTheme-CQXE6nuh.js";import{S as n}from"./Stack-CKTRY4qp.js";import{T as u}from"./Typography-BlrK4ln0.js";import{B as i}from"./Box-Yi6vzhaX.js";import{C as l}from"./Card-BAlgThMZ.js";import{B as s}from"./Button-DtRx034O.js";import{T as o}from"./TextField-D-qVZLTI.js";import{A as x}from"./Autocomplete-B-Zoc4GH.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./getThemeProps-15BgsnDa.js";import"./memoTheme-CpCKK-BX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-DB2_ANIX.js";import"./useTheme-BieAo1UN.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DJbDG128.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./useForkRef-R8RY5zBT.js";import"./CircularProgress-C4yBQEKV.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./Select-C6yPziVm.js";import"./useSlotProps-DhrsEKDI.js";import"./Popover-KceFR5uz.js";import"./mergeSlotProps-DENK4OlO.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-j7myhTuB.js";import"./Transition-BCb3mLHW.js";import"./getReactElementRef-DX4u3RdD.js";import"./Modal-B5BpN-MM.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-aFM4RTJX.js";import"./MenuList-CsDjzeTo.js";import"./useRovingTabIndex-BCbm9dul.js";import"./List-DcH8nNgK.js";import"./OutlinedInput-Bt3DPjAC.js";import"./useFormControl-CSuRDAIk.js";import"./FormControl-CfbKUpgv.js";import"./isMuiElement-D0G9hrum.js";import"./useControlled-DE_L-6Ia.js";import"./createSvgIcon-BuGuSEiL.js";import"./FormLabel-BBCNCOrL.js";import"./FormHelperText-D0jZBTV3.js";import"./Close-CsjwRU0i.js";import"./Popper-Dz3nLSNx.js";import"./Chip-BGwyE6HQ.js";import"./IconButton-DaCKArrb.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-C0ujG7ck.js.map
