import{j as r,l as n}from"./iframe-u1OROjgQ.js";import{u as b}from"./index.esm-CC87DF2K.js";import{R as a}from"./index-BwQifWDh.js";import{R as g}from"./index-ZBvI6BtO.js";import{R as x}from"./TextField-CYUSGtGL.js";import{T as c}from"./TextField-DZYGKXdx.js";import{S as d}from"./Stack-CW5p-NdA.js";import{B as m}from"./Button-DD1N0XcR.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-BNDJplq5.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./index-D518i3LZ.js";import"./getThemeProps-CaaNM7SA.js";import"./FormControl-Ch4QxpNc.js";import"./useFormControl-CInHl6YR.js";import"./isMuiElement-CCjz9yhw.js";import"./memoTheme-N2XVcqMb.js";import"./FormLabel-Dp7ax2S1.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-Dp0KbQbw.js";import"./index-C1IkX6gu.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-ClAOEoaV.js";import"./Select-B13h5u9H.js";import"./useSlot-hVeQkeog.js";import"./mergeSlotProps-DFiHFPSn.js";import"./useForkRef-CtIpewId.js";import"./useSlotProps-Cvwjk3To.js";import"./Popover-qCYUouzv.js";import"./mergeSlotProps-eW8PJlz1.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CiHFSDbc.js";import"./Transition-Bl2GUgbX.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-DEn7kluD.js";import"./useTheme-ChoWiPhJ.js";import"./getReactElementRef-BgsonXAz.js";import"./Modal-DOD-JgVL.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DBYkzhnI.js";import"./index-CsHUR-5R.js";import"./index-Lmg20en2.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Y06xh0em.js";import"./Paper-D7t2uB3B.js";import"./MenuList-CPAWOGa3.js";import"./useRovingTabIndex-CIfS0Dhm.js";import"./List-kCBVZ3Jy.js";import"./OutlinedInput-Dz8TAfaI.js";import"./useControlled-BC4l-uyM.js";import"./useTimeout-CnfiO5Qp.js";import"./createSvgIcon-HqtRk8dk.js";import"./Close-DYaLJ0uD.js";import"./Popper-BX6y3-b6.js";import"./Chip-Cpmtvpkt.js";import"./ButtonBase-a-IwyRNG.js";import"./IconButton-D4q-yAh7.js";import"./CircularProgress-U4K1R0dv.js";import"./index-BGaG-_42.js";import"./Tooltip-CZiGGy6t.js";import"./index-BEgyFBvi.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-CSRXP156.js";import"./Typography-D2UMz4Tv.js";import"./styled-CySMdRx5.js";import"./useThemeProps-oMxXPMDo.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-D8ezT3A6.js.map
