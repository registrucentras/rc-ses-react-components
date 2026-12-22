import{j as r,l as n}from"./iframe-rXUeUeti.js";import{u as b}from"./index.esm-C8npf-th.js";import{R as a}from"./index-DaxKQJ6X.js";import{R as g}from"./index-D5haJiRt.js";import{R as x}from"./TextField-CgcuITSo.js";import{T as c}from"./TextField-DlnRRbX9.js";import{S as d}from"./Stack-XReh07TN.js";import{B as m}from"./Button-yVnHY5zk.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-B-1Fp-wy.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./FormControl-Bfibv2kP.js";import"./useFormControl-DeTdUHYZ.js";import"./isMuiElement-Bb7R9Sdf.js";import"./memoTheme-CdqjzrSq.js";import"./FormLabel-DavtqatS.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-C4wYfyWA.js";import"./index-DFwqYtO8.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-yX3nt6RO.js";import"./Select-BjzPSgOB.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./useForkRef-BKd05iN6.js";import"./useSlotProps-4QU9nlJH.js";import"./Popover-ZhnEMnQu.js";import"./mergeSlotProps-8Ep4jxP7.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CoDgkXGd.js";import"./Transition-luuPxsub.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-CTIPv6D7.js";import"./useTheme-BaNBpbbE.js";import"./getReactElementRef-CT878i4o.js";import"./Modal-ChJ0zK3t.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-fjSNQLGN.js";import"./index-BskQJxAq.js";import"./index-s-fsqUiB.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CO7GYNo8.js";import"./Paper-CVn2oM6R.js";import"./MenuList-CICY-QbM.js";import"./useRovingTabIndex-C-JtGjvx.js";import"./List-CnefCLnL.js";import"./OutlinedInput-CJXhRs7z.js";import"./useControlled-DEScvuTm.js";import"./useTimeout-qJHh_eGA.js";import"./createSvgIcon-DG8y1vbV.js";import"./Close-DA71M1G0.js";import"./Popper-Dnci7hk6.js";import"./Chip-Qt8fY9D1.js";import"./ButtonBase-BCRpFR8Q.js";import"./IconButton-DcjSwQSE.js";import"./CircularProgress-D6fqEFoH.js";import"./index-CLmZEN3t.js";import"./Tooltip-WjRy5NcJ.js";import"./index-DMucY2jP.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-COmCPwd0.js";import"./Typography-ckVLH1VN.js";import"./styled-BX2tysxY.js";import"./useThemeProps-CzEEIUPe.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-CmmxUn1P.js.map
