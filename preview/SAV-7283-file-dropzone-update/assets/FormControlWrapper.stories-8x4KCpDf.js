import{j as r,l as n}from"./iframe-CUH4-vPc.js";import{u as b}from"./index.esm-DXWtg6B4.js";import{R as a}from"./index-sxhKqLy-.js";import{R as g}from"./index-DyJKDtJ7.js";import{R as x}from"./TextField-D-R-tZRT.js";import{T as c}from"./TextField-BIM3o-R8.js";import{S as d}from"./Stack-DNyeGmI8.js";import{B as m}from"./Button-XHq9wHMG.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-BcG2932j.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./FormControl-DwZpTAp-.js";import"./useFormControl-DMc1CrfD.js";import"./isMuiElement-Dko1OQQq.js";import"./memoTheme-Bg3EzcWI.js";import"./FormLabel-DGZszZ1E.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-COrH4MuQ.js";import"./index-2GBWsNjB.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-BYbg3fb6.js";import"./Select-Cu6jriLn.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useForkRef-XPczw0Vf.js";import"./useSlotProps-DGR4dnCP.js";import"./Popover-Cr_F-I7Q.js";import"./mergeSlotProps-CyH3kn4S.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-DYYR4bbv.js";import"./useTheme-KGzLz_j5.js";import"./getReactElementRef-DCrcUl2y.js";import"./Modal-Oj_9bAxz.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-C93SKM0X.js";import"./Paper-BRHv91O_.js";import"./MenuList-C8SplGXW.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./List-DwYXaP0l.js";import"./OutlinedInput-CEiPHI2O.js";import"./useControlled-Bh641gIe.js";import"./useTimeout-CVlIIPhp.js";import"./createSvgIcon-Dnt3192c.js";import"./Close-BSVsPqY0.js";import"./Popper-CMeE5NR1.js";import"./Chip-DewVcpd0.js";import"./ButtonBase-Cc90dGkI.js";import"./IconButton-9yEuVDJ2.js";import"./CircularProgress-CaGJelDB.js";import"./index-DrRrXd-T.js";import"./Tooltip-jH5U4MVP.js";import"./index-1OUc21L_.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-Ct8SKtIa.js";import"./Typography-crAqGmWf.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-8x4KCpDf.js.map
