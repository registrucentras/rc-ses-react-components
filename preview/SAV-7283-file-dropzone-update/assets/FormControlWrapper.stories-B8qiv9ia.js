import{j as r,l as n}from"./iframe-7lWiXD2i.js";import{u as b}from"./index.esm-bO2IUMRk.js";import{R as a}from"./index-BnYBf_w3.js";import{R as g}from"./index-B3VWcfdd.js";import{R as x}from"./TextField-BYby6gBt.js";import{T as c}from"./TextField-96PWwiqW.js";import{S as d}from"./Stack-CgXTUs5E.js";import{B as m}from"./Button-2kF-YA8M.js";import"./preload-helper-PPVm8Dsz.js";import"./Box-CxqtqsDV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./index-Drh_0Jbi.js";import"./getThemeProps-DjY8eyAD.js";import"./FormControl-D6o1J7p5.js";import"./useFormControl-CTcxbUqO.js";import"./isMuiElement-Dcw9ywgQ.js";import"./memoTheme-DwptK3EV.js";import"./FormLabel-Dks4Xkox.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-Dwsk1a8Q.js";import"./index-CsAshzA_.js";import"./v4-Dnyct6Ft.js";import"./Autocomplete-awTpwJfQ.js";import"./Select-wfiLz4Yo.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./useForkRef-CxNZNaDZ.js";import"./useSlotProps-xV_5OLAQ.js";import"./Popover-CWYO_SY1.js";import"./mergeSlotProps-C5EVgz_m.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./utils-CDc0CroC.js";import"./useReducedMotion-BYDjxVYa.js";import"./useTheme-Bkb3bGfN.js";import"./getReactElementRef-DteGbJyB.js";import"./Modal-DR5vJOZC.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-BwiiSgiK.js";import"./Paper-BmjCScSB.js";import"./MenuList-V5lBOOVe.js";import"./useRovingTabIndex-Ci4KlzYr.js";import"./List-DteIXPqE.js";import"./OutlinedInput-C9ZF8CZj.js";import"./useControlled-DNYCFTrl.js";import"./useTimeout-DBwI-pr5.js";import"./createSvgIcon-BZti-8UV.js";import"./Close-bI4Jbe5E.js";import"./Popper-BrUNw99q.js";import"./Chip-C3HO5Huk.js";import"./ButtonBase-DFPl5-yB.js";import"./IconButton-CyhFIYqu.js";import"./CircularProgress-DAxMe3FF.js";import"./index-D-GnHahJ.js";import"./Tooltip-CTxtVBU2.js";import"./index-MYrpKwlV.js";import"./normalizeSx-D6lPFjTb.js";import"./InputAdornment-Be3eciRd.js";import"./Typography-BCnZs1h1.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";const Be={title:"Molecules/FormControlWrapper",component:a,tags:["autodocs"],argTypes:{label:{control:"text"},description:{control:"text"},hideLabel:{control:"boolean"},labelOnTop:{control:"boolean"},required:{control:"boolean"}}};function T(){const[t,u]=n.useState(!1),[l,h]=n.useState(!1),{control:f}=b({defaultValues:{default:"first",top:"first",side:"first"}}),p={type:"manual",message:"Klaidos tekstas"};return r.jsxs(d,{spacing:3,sx:{width:"100%",maxWidth:800},children:[r.jsx(m,{onClick:()=>u(e=>!e),children:"Toggle disabled"}),r.jsx(m,{onClick:()=>h(e=>!e),children:"Toggle required"}),["default","top","side"].map(e=>r.jsxs(d,{spacing:2,children:[r.jsx(x,{id:`shared-text-${e}`,label:`TextField ${e}`,disabled:t,required:l,errors:p,slotProps:{wrapper:{className:`shared-text-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}}),r.jsx(g,{id:`shared-select-${e}`,name:e,control:f,label:`Select ${e}`,disabled:t,rules:{required:l},errors:p,options:[{value:"first",label:"Pirmas pasirinkimas"}],slotProps:{wrapper:{className:`shared-select-${e}`,labelOnTop:e==="default"?void 0:e==="top",description:"Pagalbinis tekstas"}}})]},e))]})}const o={render:()=>r.jsx(T,{})},s={args:{label:"Label",description:"This is a helpful description",hideLabel:!1,labelOnTop:!1,required:!1},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0})})},i={args:{label:"Label",hideLabel:!1,labelOnTop:!1,required:!0,errors:{type:"required",message:"This field is required"}},render:t=>r.jsx(a,{...t,children:r.jsx(c,{id:"input",placeholder:"Type text here",size:"small",fullWidth:!0,error:!0})}),parameters:{docs:{description:{story:"Pass the react-hook-form `fieldState.error` as `errors` and the message renders below the field, leaving the field itself untouched. This is the validation pattern for any wrapped control, including ones that are not inputs - see `SelectableCardList` → `ValidationError`. When `errors.type` is `required` and no `message` is set, a translated fallback is shown instead."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=FormControlWrapper.stories-B8qiv9ia.js.map
