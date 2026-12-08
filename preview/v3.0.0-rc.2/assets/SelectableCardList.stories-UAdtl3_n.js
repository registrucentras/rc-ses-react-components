import{j as i,l as h,af as g,a3 as u,a9 as S}from"./iframe-C-Fd-M_m.js";import{S as p}from"./index-Das8ITTT.js";import{R as b}from"./index-BF1rM3La.js";import"./preload-helper-PPVm8Dsz.js";import"./index-vimLFt57.js";import"./Skeleton-QghPWfnv.js";import"./memoTheme-CpCKK-BX.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Box-Yi6vzhaX.js";import"./normalizeSx-D6lPFjTb.js";import"./Button-DtRx034O.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./useForkRef-R8RY5zBT.js";import"./CircularProgress-C4yBQEKV.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./createSvgIcon-BuGuSEiL.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./index-Qk1_oTkQ.js";import"./index-FACuGfKT.js";import"./index-BPNtKKKb.js";import"./Card-BAlgThMZ.js";import"./Paper-DB2_ANIX.js";import"./Stack-CKTRY4qp.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./Typography-BlrK4ln0.js";import"./index-jSTOlM1y.js";import"./Tooltip-D4muc2y_.js";import"./useControlled-DE_L-6Ia.js";import"./getReactElementRef-DX4u3RdD.js";import"./Grow-j7myhTuB.js";import"./Transition-BCb3mLHW.js";import"./Popper-Dz3nLSNx.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DhrsEKDI.js";import"./Radio-_pvATh7m.js";import"./SwitchBase-B8XE9WiX.js";import"./useFormControl-CSuRDAIk.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Container-xfLxkv3i.js";import"./FormControl-CfbKUpgv.js";import"./isMuiElement-D0G9hrum.js";import"./FormLabel-BBCNCOrL.js";import"./FormHelperText-D0jZBTV3.js";const f=e=>{switch(e){case 7:return[];case 6:return[{text:"International shipping"}];default:return[{icon:g,text:"Estimated time: 3 business days",tooltip:"Estimated processing duration."},{icon:u,text:"Requires identity verification",tooltip:"You may be asked to verify your identity."},{icon:S,text:"Additional fees may apply",tooltip:"Fees depend on selected add-ons.",disabled:e%3===0},{text:"International shipping"}]}},y=()=>Array.from({length:8},(e,r)=>({id:`item-${r+1}`,title:`Service option ${r+1}`,subtitle:r%2===0?"Recommended for most users":"Alternative flow",listItems:f(r),hasActionButton:r===0,actionButtonLabel:"Action",onActionButtonClick:()=>{}})),Ce={title:"Organisms/SelectableCardList",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["Paginates items client-side, showing 5 per page on desktop and 3 per page on mobile (below the `md` breakpoint). The page resets to 1 whenever the page size changes, e.g. when resizing across the breakpoint.","","The `error` prop is a data-loading failure state: whatever node it receives is rendered **instead of** the cards and the pagination. It is not meant for form validation messages - for those wrap the list in `RcSesFormControlWrapper` and pass `errors`, which keeps the cards visible and shows the message below them. Compare the `Error` and `ValidationError` stories."].join(`
`)}}},args:{items:y(),selectedId:null,error:void 0,onSelect:()=>{}},argTypes:{onSelect:{action:"itemSelected"},items:{control:!1},error:{control:!1}}},c=({onSelect:e,selectedId:r,...l})=>{const[d,m]=h.useState(r??null);return i.jsx(p,{...l,selectedId:d,onSelect:n=>{m(n),e(n)}})},t={render:e=>i.jsx(c,{...e,onSelect:e.onSelect??(()=>{})}),parameters:{docs:{description:{story:"Responsive page size: desktop shows 5 cards per page, mobile (below md) shows 3 cards per page. When page size changes across breakpoints, current page is reset to 1."}}}},o={args:{items:void 0}},s={args:{error:"Unable to load selectable cards. Please try again."},parameters:{docs:{description:{story:"Data-loading failure state. `items` is still populated here, yet the cards and the pagination are replaced by the `error` node - that is what this prop does. Use it when the list could not be fetched, not to report an invalid selection."}}}},a={render:e=>i.jsx(b,{label:"Service option",required:!0,errors:{type:"required",message:"Select one of the options"},children:i.jsx(c,{...e,onSelect:e.onSelect??(()=>{})})}),parameters:{docs:{description:{story:"The way to report an invalid selection: wrap the list in `RcSesFormControlWrapper` and pass the react-hook-form `fieldState.error` as `errors`. The cards stay selectable and the message renders below them. Leave the list's own `error` prop unset."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <SelectableCardListStory {...args} onSelect={args.onSelect ?? (() => {})} />,
  parameters: {
    docs: {
      description: {
        story: 'Responsive page size: desktop shows 5 cards per page, mobile (below md) shows 3 cards per page. When page size changes across breakpoints, current page is reset to 1.'
      }
    }
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: undefined
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Unable to load selectable cards. Please try again.'
  },
  parameters: {
    docs: {
      description: {
        story: 'Data-loading failure state. \`items\` is still populated here, yet the cards and the pagination are replaced by the \`error\` node - that is what this prop does. Use it when the list could not be fetched, not to report an invalid selection.'
      }
    }
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <RcSesFormControlWrapper label='Service option' required errors={{
    type: 'required',
    message: 'Select one of the options'
  }}>
      <SelectableCardListStory {...args} onSelect={args.onSelect ?? (() => {})} />
    </RcSesFormControlWrapper>,
  parameters: {
    docs: {
      description: {
        story: "The way to report an invalid selection: wrap the list in \`RcSesFormControlWrapper\` and pass the react-hook-form \`fieldState.error\` as \`errors\`. The cards stay selectable and the message renders below them. Leave the list's own \`error\` prop unset."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const ke=["Main","Loading","Error","ValidationError"];export{s as Error,o as Loading,t as Main,a as ValidationError,ke as __namedExportsOrder,Ce as default};
//# sourceMappingURL=SelectableCardList.stories-UAdtl3_n.js.map
