import{j as r,l as n}from"./iframe-n2vPyUzo.js";import{u as b}from"./index.esm-D5sifgPF.js";import{R as a}from"./index-BefatnNw.js";import{R as g}from"./index-C0d5sZx9.js";import{R as x}from"./TextField-DmG1bpMY.js";import{T as c}from"./TextField-BSuwTe5r.js";import{S as d}from"./Stack-DVfl05x4.js";import{B as m}from"./Button-Cue78FUJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-h0rCmDfi.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DH35m_2z.js";import"./index-DJKSx1Vu.js";import"./index-_A3ymNaV.js";import"./getThemeProps-BkFwI6GS.js";import"./FormControl-D8RVfDlB.js";import"./useFormControl-BIlXUJCx.js";import"./isMuiElement-D4W0v3t3.js";import"./memoTheme-Bfbut7aC.js";import"./FormLabel-xdIFljHi.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-CFhYp6Xm.js";import"./index-C_foZwse.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-DyTGyGx2.js";import"./Select-DrverHe-.js";import"./useSlot-COHLu-XJ.js";import"./mergeSlotProps-CYmb_HAJ.js";import"./useForkRef-B8qRXbJ5.js";import"./useSlotProps-ByQ0YqPW.js";import"./Popover-ucG_-n2s.js";import"./mergeSlotProps-CBWpO9tf.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CpWxaVii.js";import"./Transition-Cpnvrlfr.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-CsMIv_nI.js";import"./useTheme-BGNUUHmH.js";import"./getReactElementRef-xuV8Rkoz.js";import"./Modal-BRCQt0fu.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-ecUspn0C.js";import"./index-BVc2W_A-.js";import"./index-CU5i7pvu.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CmV0Eeq_.js";import"./Paper-BG7-YQ3i.js";import"./MenuList-C7rgenaT.js";import"./useRovingTabIndex-D-G7SkCq.js";import"./List-DPs4MtQj.js";import"./OutlinedInput-2USN7OzS.js";import"./useControlled-n4s6H3kf.js";import"./useTimeout-D_05hC_X.js";import"./createSvgIcon-Dd9UcLnI.js";import"./Close-CmBzp2l8.js";import"./Popper-CtkpAUev.js";import"./Chip-Dq7_yuQP.js";import"./ButtonBase-Rr_RSrtH.js";import"./IconButton-CRVLvzK-.js";import"./CircularProgress-Dir6HUuk.js";import"./index-CWdAluxO.js";import"./Tooltip-D6tOd2dX.js";import"./index--C9qE6_M.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-C-8MFt9K.js";import"./Typography-BqxZM2-n.js";import"./styled-DqbE2aYI.js";import"./useThemeProps-Cb-ajRWo.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-Dc96qUCO.js.map
