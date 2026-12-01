import{j as r,l as n}from"./iframe-BnXr7E48.js";import{u as b}from"./index.esm-DaF28Qyc.js";import{R as a}from"./index-BERkyrTP.js";import{R as g}from"./index-iTWtGRCm.js";import{R as x}from"./TextField-oENLq68v.js";import{T as c}from"./TextField-DEgOWR4A.js";import{S as d}from"./Stack-BghHxUBm.js";import{B as m}from"./Button-lMmB5Bsi.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-Cii-rDsG.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DbxEyekU.js";import"./index--v2bRsTS.js";import"./index-mJb2NYdf.js";import"./getThemeProps-DJPVgPk2.js";import"./FormControl-xCZVcGzJ.js";import"./useFormControl-DVovREeE.js";import"./isMuiElement-DXMFBlNj.js";import"./memoTheme-BoWy4_hd.js";import"./FormLabel-BTu4UFpN.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-28vHyA79.js";import"./index-Cv1Zp0Kn.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-BU__UK7u.js";import"./Select-CXnxqXWE.js";import"./useSlot-DcVroe4C.js";import"./mergeSlotProps-HJVX-WPN.js";import"./useReducedMotion-BZPC5lrN.js";import"./useSlotProps-xf3ERGGq.js";import"./Popover-BTx6mkB2.js";import"./mergeSlotProps-8w9Hpk1s.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-C3IGOwQf.js";import"./Transition-DS9THTaL.js";import"./utils-CDc0CroC.js";import"./useTheme-EqNMRbo7.js";import"./getReactElementRef-96fOBFy4.js";import"./Modal-exn_Vvhr.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B1I8sFLa.js";import"./index-8mr75bK2.js";import"./index-C6X1G6mS.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-D6p1iqG6.js";import"./Paper-NHJCqZ3V.js";import"./useRovingTabIndex-DbFlaBYe.js";import"./List-BQC65sjp.js";import"./OutlinedInput-Bmui3oQD.js";import"./useControlled-Bbwm2IbB.js";import"./useTimeout-BR3STihP.js";import"./createSvgIcon-CLbpqlPA.js";import"./Close-BRzwtZ8N.js";import"./Popper-CvhT2m-_.js";import"./Chip-DQW8H5Ou.js";import"./ButtonBase-DRE5wglQ.js";import"./IconButton-Ck2pfqmM.js";import"./CircularProgress-DF8pdFJR.js";import"./index-BR3lbrFy.js";import"./Tooltip-Z9Pp4Oil.js";import"./index-De7LSnxU.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-ChLyhV9S.js";import"./Typography-CkSmSrI4.js";import"./styled-Cy28ZVuB.js";import"./useThemeProps-CMqPHzV6.js";const ze={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const s={render:()=>r.jsx(T,{})},o={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SharedLabelsPreview />
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const De=["SharedLabels","Default","WithError"];export{o as Default,s as SharedLabels,i as WithError,De as __namedExportsOrder,ze as default};
//# sourceMappingURL=FormControlWrapper.stories-BH-ikw4x.js.map
