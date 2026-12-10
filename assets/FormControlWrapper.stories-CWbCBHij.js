import{j as r,l as n}from"./iframe-C5R3U-8B.js";import{u as b}from"./index.esm-BScgREq6.js";import{R as a}from"./index-Bv60OB2G.js";import{R as g}from"./index-BiFXEYnQ.js";import{R as x}from"./TextField-C4W_Jd2e.js";import{T as c}from"./TextField-DJ3ypw_U.js";import{S as d}from"./Stack-B3k0EboM.js";import{B as m}from"./Button-C2iMcqxo.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-DMecdq0k.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./index-CS3GON2n.js";import"./getThemeProps-3GnsVDIp.js";import"./FormControl-CqTeNW8k.js";import"./useFormControl-BPZZ_G7x.js";import"./isMuiElement-BgBiTa_R.js";import"./memoTheme-AOs7G4vv.js";import"./FormLabel-C4BhxR1H.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-D2Ul4Txa.js";import"./index-tJbNeS9A.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-CVAX4GY1.js";import"./Select-ClJeJQFl.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./useForkRef-EO7EpDhD.js";import"./useSlotProps-DQDWhKLF.js";import"./Popover-C9QbDd28.js";import"./mergeSlotProps-DSPQg-z4.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-iOyTnslR.js";import"./Transition-Bfj3lP0I.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-fmdUZ850.js";import"./useTheme-V0wUaFY2.js";import"./getReactElementRef-CLhPSJMk.js";import"./Modal-BbSBiSXR.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DNJdhxtS.js";import"./index-B859gwH-.js";import"./index-CN3VVkGX.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-g2OHnAT6.js";import"./Paper-CdZ38tG2.js";import"./MenuList-YE9aATS3.js";import"./useRovingTabIndex-D1kj3I0d.js";import"./List-YxVu39LO.js";import"./OutlinedInput-BWA9YF6X.js";import"./useControlled-DNSx5BKS.js";import"./useTimeout-6YnIwqbM.js";import"./createSvgIcon-CQApf_ap.js";import"./Close-0MwBGcKJ.js";import"./Popper-uA2pCZL1.js";import"./Chip-CSMtzQjS.js";import"./ButtonBase-B_K4jlCJ.js";import"./IconButton-Q1U2kWef.js";import"./CircularProgress-B6Z9mjEW.js";import"./index-3DAZXkNE.js";import"./Tooltip-CGA2cbhG.js";import"./index-D5gNidxT.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-CB5t6t6U.js";import"./Typography-CgcmE32-.js";import"./styled-CptSGH7-.js";import"./useThemeProps-DjyC3AhO.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-CWbCBHij.js.map
