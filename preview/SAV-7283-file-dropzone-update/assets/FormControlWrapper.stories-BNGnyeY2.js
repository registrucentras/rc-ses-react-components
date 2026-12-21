import{j as r,l as n}from"./iframe-2N39CBPj.js";import{u as b}from"./index.esm-CYRYBXc6.js";import{R as a}from"./index-B8fwvOn6.js";import{R as g}from"./index-Bzs95wP8.js";import{R as x}from"./TextField-DNhQm8-U.js";import{T as c}from"./TextField-tY3bQlCA.js";import{S as d}from"./Stack-j-q6tFIU.js";import{B as m}from"./Button-CGJPSx3j.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-ClqjRUmO.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DmNTbvbb.js";import"./index-BpE3sfeW.js";import"./index-DXPvnPfo.js";import"./getThemeProps-BdONq0Jn.js";import"./FormControl-Di0pgIYp.js";import"./useFormControl-Bj64bwzz.js";import"./isMuiElement-DbVlMoO4.js";import"./memoTheme-DC84fG9f.js";import"./FormLabel-cZnGukNf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-CE5730B_.js";import"./index-IUGzA5uj.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-BhtNRFfv.js";import"./Select-BbwCu2R0.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./useForkRef-D7hKh2C0.js";import"./useSlotProps-CvL51h9K.js";import"./Popover-Dr5YV6AQ.js";import"./mergeSlotProps-CanUVZ-C.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-B-pAp8ez.js";import"./Transition-g23sRMt-.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-BfdZmiHZ.js";import"./useTheme-DNYLcYuM.js";import"./getReactElementRef-Cf1uTSI2.js";import"./Modal-B80soEIA.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DE0qWT9E.js";import"./index-DmjruX_i.js";import"./index-BgEH4J6f.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-qrRJUftG.js";import"./Paper-C11zdCjk.js";import"./MenuList-Bkaqk-tJ.js";import"./useRovingTabIndex-EPBl7ZGg.js";import"./List-N4jsQb6S.js";import"./OutlinedInput-BaFKjxTj.js";import"./useControlled-DjP8B9TZ.js";import"./useTimeout-Bg4yXeg-.js";import"./createSvgIcon-CFVtu-Sx.js";import"./Close-DhzjmRXo.js";import"./Popper-GL_8_aXC.js";import"./Chip-5H-e9_y1.js";import"./ButtonBase-zJA2BeJ0.js";import"./IconButton-DE8fcO5D.js";import"./CircularProgress-oic1PEJi.js";import"./index-CYXmmXYc.js";import"./Tooltip-CRjhpVt_.js";import"./index-x6QIvky4.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-CkqBphTI.js";import"./Typography-DQr732dJ.js";import"./styled-CpDmWNDy.js";import"./useThemeProps-BqjTA3gF.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-BNGnyeY2.js.map
