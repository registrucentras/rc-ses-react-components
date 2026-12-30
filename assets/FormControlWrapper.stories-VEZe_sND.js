import{j as r,l as n}from"./iframe-_zdj_G51.js";import{u as b}from"./index.esm-C12ig9NN.js";import{R as a}from"./index-DR5DuUQ-.js";import{R as g}from"./index-Cm60BV-R.js";import{R as x}from"./TextField-CuPLtl9G.js";import{T as c}from"./TextField-CKHHYQ7z.js";import{S as d}from"./Stack-C2fzTX8U.js";import{B as m}from"./Button-v5vHemdT.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-w-FLkyl7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BBm6wc9t.js";import"./index-CGnb-OBO.js";import"./index-DeUhd9ET.js";import"./getThemeProps-C5pBaRbS.js";import"./FormControl-k1b-GKUN.js";import"./useFormControl-DokOco3w.js";import"./isMuiElement-B82OZq0M.js";import"./memoTheme-hJysrlXo.js";import"./FormLabel-B44FPFvy.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-BryFbiJJ.js";import"./index-C5g7topk.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-BAAaqH8P.js";import"./Select-CgR9OH1L.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./useForkRef-DawLmdLp.js";import"./useSlotProps-DCC8kX1j.js";import"./Popover-BH2PKXAh.js";import"./mergeSlotProps-BXxzyT64.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CUqs8PeY.js";import"./Transition-c26qJf5d.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-BMhv7OM-.js";import"./useTheme-CQyW5r5t.js";import"./getReactElementRef-Cln1huGu.js";import"./Modal-CoU7qsC9.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DSx9ikBd.js";import"./index-DkpVKTn4.js";import"./index-Bz3exV1M.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CZQTK1Ad.js";import"./Paper-DpUtmZXd.js";import"./MenuList-BumGT99p.js";import"./useRovingTabIndex-CyRBWQls.js";import"./List-CENHQqZU.js";import"./OutlinedInput-C6HB58FG.js";import"./useControlled-CsmXAYXE.js";import"./useTimeout-QL04cGW5.js";import"./createSvgIcon-CqhmZXU5.js";import"./Close-D5d9aqF4.js";import"./Popper-DhY4rU4V.js";import"./Chip-ofcPLrz0.js";import"./ButtonBase-BmmJzRMo.js";import"./IconButton-DXnEO5EK.js";import"./CircularProgress-C8i1cPnt.js";import"./index-LXmAA4mu.js";import"./Tooltip-B3deIM7y.js";import"./index-SdFx9Z_M.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-DiPy1Y5n.js";import"./Typography-DwLLtdU4.js";import"./styled-tLiQI5xb.js";import"./useThemeProps-CMR4GOQn.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-VEZe_sND.js.map
