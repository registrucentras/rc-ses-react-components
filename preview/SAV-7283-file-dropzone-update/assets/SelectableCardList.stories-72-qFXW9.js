import{j as i,l as h,ag as g,a3 as u,a9 as S}from"./iframe-7lWiXD2i.js";import{S as p}from"./index-aF0yN6uQ.js";import{R as b}from"./index-BnYBf_w3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BB_xiAY0.js";import"./Skeleton-BW6cCA4o.js";import"./memoTheme-DwptK3EV.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Box-CxqtqsDV.js";import"./normalizeSx-D6lPFjTb.js";import"./Button-2kF-YA8M.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./CircularProgress-DAxMe3FF.js";import"./index-Drh_0Jbi.js";import"./getThemeProps-DjY8eyAD.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./createSvgIcon-BZti-8UV.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./index-BdCX2jxo.js";import"./index-MYrpKwlV.js";import"./index-Bmp-_lnv.js";import"./Card-C8N7n5xm.js";import"./Paper-BmjCScSB.js";import"./Stack-CgXTUs5E.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./Typography-BCnZs1h1.js";import"./index-DgySeYP6.js";import"./Tooltip-CTxtVBU2.js";import"./useControlled-DNYCFTrl.js";import"./getReactElementRef-DteGbJyB.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./Popper-BrUNw99q.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-xV_5OLAQ.js";import"./Radio-DI_raPw8.js";import"./SwitchBase-lFETQfP1.js";import"./useFormControl-CTcxbUqO.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Container-BKrgEbP-.js";import"./FormControl-D6o1J7p5.js";import"./isMuiElement-Dcw9ywgQ.js";import"./FormLabel-Dks4Xkox.js";import"./FormHelperText-Dwsk1a8Q.js";const y=e=>{switch(e){case 7:return[];case 6:return[{text:"International shipping"}];default:return[{icon:g,text:"Estimated time: 3 business days",tooltip:"Estimated processing duration."},{icon:u,text:"Requires identity verification",tooltip:"You may be asked to verify your identity."},{icon:S,text:"Additional fees may apply",tooltip:"Fees depend on selected add-ons.",disabled:e%3===0},{text:"International shipping"}]}},f=()=>Array.from({length:8},(e,r)=>({id:`item-${r+1}`,title:`Service option ${r+1}`,subtitle:r%2===0?"Recommended for most users":"Alternative flow",listItems:y(r),hasActionButton:r===0,actionButtonLabel:"Action",onActionButtonClick:()=>{}})),Ce={title:"Organisms/SelectableCardList",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["Paginates items client-side, showing 5 per page on desktop and 3 per page on mobile (below the `md` breakpoint). The page resets to 1 whenever the page size changes, e.g. when resizing across the breakpoint.","","The `error` prop is a data-loading failure state: whatever node it receives is rendered **instead of** the cards and the pagination. It is not meant for form validation messages - for those wrap the list in `RcSesFormControlWrapper` and pass `errors`, which keeps the cards visible and shows the message below them. Compare the `Error` and `ValidationError` stories."].join(`
`)}}},args:{items:f(),selectedId:null,error:void 0,onSelect:()=>{}},argTypes:{onSelect:{action:"itemSelected"},items:{control:!1},error:{control:!1}}},c=({onSelect:e,selectedId:r,...l})=>{const[d,m]=h.useState(r??null);return i.jsx(p,{...l,selectedId:d,onSelect:n=>{m(n),e(n)}})},t={render:e=>i.jsx(c,{...e,onSelect:e.onSelect??(()=>{})}),parameters:{docs:{description:{story:"Responsive page size: desktop shows 5 cards per page, mobile (below md) shows 3 cards per page. When page size changes across breakpoints, current page is reset to 1."}}}},o={args:{items:void 0}},s={args:{error:"Unable to load selectable cards. Please try again."},parameters:{docs:{description:{story:"Data-loading failure state. `items` is still populated here, yet the cards and the pagination are replaced by the `error` node - that is what this prop does. Use it when the list could not be fetched, not to report an invalid selection."}}}},a={render:e=>i.jsx(b,{label:"Service option",required:!0,errors:{type:"required",message:"Select one of the options"},children:i.jsx(c,{...e,onSelect:e.onSelect??(()=>{})})}),parameters:{docs:{description:{story:"The way to report an invalid selection: wrap the list in `RcSesFormControlWrapper` and pass the react-hook-form `fieldState.error` as `errors`. The cards stay selectable and the message renders below them. Leave the list's own `error` prop unset."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=SelectableCardList.stories-72-qFXW9.js.map
