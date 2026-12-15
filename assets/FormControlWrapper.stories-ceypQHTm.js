import{j as r,l as n}from"./iframe-Diupao9N.js";import{u as b}from"./index.esm-DdGd8LjZ.js";import{R as a}from"./index-scBTPudE.js";import{R as g}from"./index-BvifLf-a.js";import{R as x}from"./TextField-DIi0K2Ev.js";import{T as c}from"./TextField-DGBpeOkS.js";import{S as d}from"./Stack-B4K5g5ug.js";import{B as m}from"./Button-aPhVAUlD.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-BbTTeYUQ.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./index-rHSLKQ5-.js";import"./getThemeProps-CKGnapdd.js";import"./FormControl-DbQh2xAL.js";import"./useFormControl-B3EX1ONs.js";import"./isMuiElement-B2B3Yibk.js";import"./memoTheme-BFjb_Pzh.js";import"./FormLabel-B6q2BLzH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-B14Sxn2x.js";import"./index-DeFBtjHh.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-BKHW1r29.js";import"./Select-BGXCi3IA.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./useForkRef-l8DF2AxE.js";import"./useSlotProps-DrhqHzPO.js";import"./Popover-Dj-pokOO.js";import"./mergeSlotProps-CDAY-uTu.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BlMac6gS.js";import"./Transition-D8-_HOku.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-sr_PKbOX.js";import"./useTheme-8-k315XM.js";import"./getReactElementRef-BSjO_Bv-.js";import"./Modal-BVXqtu4a.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B93liKka.js";import"./index-CEllWmWx.js";import"./index-B_6C2i8W.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Bhzz-3Gj.js";import"./Paper-kqVridtR.js";import"./MenuList-BpHftoQo.js";import"./useRovingTabIndex-BM2IlHpi.js";import"./List-BMcKfykU.js";import"./OutlinedInput-BayZ7y6U.js";import"./useControlled-CEx4bpiJ.js";import"./useTimeout-Bfp3pVDG.js";import"./createSvgIcon-BVW_KRpD.js";import"./Close-D45lOfx_.js";import"./Popper-Btu7u88t.js";import"./Chip-C4soXL_X.js";import"./ButtonBase-iPpk995F.js";import"./IconButton-6Cuy2fCI.js";import"./CircularProgress-D6SZzYqE.js";import"./index-x9mkJi8x.js";import"./Tooltip-YGmb1c9-.js";import"./index-Cx62dhZ-.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-BleYeNl5.js";import"./Typography-syu3tIvK.js";import"./styled-Dxkfe3Af.js";import"./useThemeProps-Dx2Mpkfc.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <SharedLabelsPreview />
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    description: 'This is a helpful description',
    hideLabel: false,
    labelOnTop: false,
    required: false
  },
  render: args => <RcSesFormControlWrapper {...args}>
      <TextField id='input' placeholder='Type text here' size='small' fullWidth />
    </RcSesFormControlWrapper>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    hideLabel: false,
    labelOnTop: false,
    required: true,
    errors: {
      type: 'required',
      message: 'This field is required'
    }
  },
  render: args => <RcSesFormControlWrapper {...args}>
      <TextField id='input' placeholder='Type text here' size='small' fullWidth error />
    </RcSesFormControlWrapper>,
  parameters: {
    docs: {
      description: {
        story: 'Pass the react-hook-form \`fieldState.error\` as \`errors\` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see \`SelectableCardList\` → \`ValidationError\`. When \`errors.type\` is \`required\` and no \`message\` is set, a translated fallback is shown instead.'
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const Ne=["SharedLabels","Default","WithError"];export{s as Default,o as SharedLabels,i as WithError,Ne as __namedExportsOrder,Be as default};
//# sourceMappingURL=FormControlWrapper.stories-ceypQHTm.js.map
