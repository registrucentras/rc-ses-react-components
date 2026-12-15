import{j as t,T as a,b as m}from"./iframe-Diupao9N.js";import{c as p}from"./tokenTheme-DWTV0XKp.js";import{S as n}from"./Stack-B4K5g5ug.js";import{T as u}from"./Typography-syu3tIvK.js";import{B as i}from"./Box-BbTTeYUQ.js";import{C as l}from"./Card-DAWH_qk7.js";import{B as s}from"./Button-aPhVAUlD.js";import{T as o}from"./TextField-DGBpeOkS.js";import{A as x}from"./Autocomplete-BKHW1r29.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-Dxkfe3Af.js";import"./useThemeProps-Dx2Mpkfc.js";import"./getThemeProps-CKGnapdd.js";import"./memoTheme-BFjb_Pzh.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Paper-kqVridtR.js";import"./useTheme-8-k315XM.js";import"./utils-CDc0CroC.js";import"./ButtonBase-iPpk995F.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./useForkRef-l8DF2AxE.js";import"./CircularProgress-D6SZzYqE.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./Select-BGXCi3IA.js";import"./useSlotProps-DrhqHzPO.js";import"./Popover-Dj-pokOO.js";import"./mergeSlotProps-CDAY-uTu.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BlMac6gS.js";import"./Transition-D8-_HOku.js";import"./getReactElementRef-BSjO_Bv-.js";import"./Modal-BVXqtu4a.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B93liKka.js";import"./index-CEllWmWx.js";import"./index-B_6C2i8W.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Bhzz-3Gj.js";import"./MenuList-BpHftoQo.js";import"./useRovingTabIndex-BM2IlHpi.js";import"./List-BMcKfykU.js";import"./OutlinedInput-BayZ7y6U.js";import"./useFormControl-B3EX1ONs.js";import"./FormControl-DbQh2xAL.js";import"./isMuiElement-B2B3Yibk.js";import"./useControlled-CEx4bpiJ.js";import"./createSvgIcon-BVW_KRpD.js";import"./FormLabel-B6q2BLzH.js";import"./FormHelperText-B14Sxn2x.js";import"./Close-D45lOfx_.js";import"./Popper-Btu7u88t.js";import"./Chip-C4soXL_X.js";import"./IconButton-6Cuy2fCI.js";const c=p(),h=p({components:{MuiButton:{styleOverrides:{root:{borderRadius:"3px"}}}}}),yt={title:"Fixtures/Foundations/Borders",tags:["no-snapshot","!dev"],parameters:{layout:"padded"}},r={parameters:{docs:{description:{story:"Input description specifies 6 px, but the Figma export alias points to 8 px. The exported reference is used; designer confirmation is still required."}}},render:()=>t.jsx(a,{theme:c,children:t.jsxs(n,{spacing:2,children:[t.jsx(u,{variant:"h2",children:"Radius primitives and aliases"}),t.jsx(i,{sx:{display:"flex",flexWrap:"wrap",gap:2},children:Object.entries(m).filter(([e])=>e.startsWith("radius-")).map(([e,d])=>t.jsx(i,{"data-testid":e,sx:{borderRadius:d,border:"1px solid",p:2},children:e},e))}),t.jsx(i,{"data-testid":"theme-radius",sx:{borderRadius:2,border:"1px solid",p:2},children:"theme.shape.borderRadius * 2"}),t.jsx(l,{"data-testid":"theme-card",sx:{p:2},children:"Card radius alias"}),t.jsx(s,{"data-testid":"theme-button",children:"Button radius alias"}),t.jsx(o,{"data-testid":"theme-input",label:"Input radius alias"}),t.jsx(x,{"data-testid":"theme-autocomplete",options:["One","Two"],renderInput:e=>t.jsx(o,{...e,label:"Autocomplete radius alias"})}),t.jsx(o,{"data-testid":"theme-input-error",label:"Error input radius alias",error:!0}),t.jsx(a,{theme:h,children:t.jsx(s,{"data-testid":"custom-radius",children:"Consumer override: 3px"})})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Borders.stories-DOW0OCeX.js.map
