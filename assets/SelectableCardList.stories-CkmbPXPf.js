import{j as i,l as h,ah as g,a4 as u,aa as S}from"./iframe-rXUeUeti.js";import{S as p}from"./index-CXhNtCwr.js";import{R as b}from"./index-DaxKQJ6X.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CGZvR7gI.js";import"./Skeleton-DWfA70kR.js";import"./memoTheme-CdqjzrSq.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Box-B-1Fp-wy.js";import"./normalizeSx-D6lPFjTb.js";import"./Button-yVnHY5zk.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./useReducedMotion-CTIPv6D7.js";import"./useForkRef-BKd05iN6.js";import"./CircularProgress-D6fqEFoH.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./createSvgIcon-DG8y1vbV.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./index-CZolk-tS.js";import"./index-DMucY2jP.js";import"./index-COL3IFi6.js";import"./Card-Dq6NPSbF.js";import"./Paper-CVn2oM6R.js";import"./Stack-XReh07TN.js";import"./styled-BX2tysxY.js";import"./useThemeProps-CzEEIUPe.js";import"./Typography-ckVLH1VN.js";import"./index-Da3Fuv4V.js";import"./Tooltip-WjRy5NcJ.js";import"./useControlled-DEScvuTm.js";import"./getReactElementRef-CT878i4o.js";import"./Grow-CoDgkXGd.js";import"./Transition-luuPxsub.js";import"./Popper-Dnci7hk6.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-fjSNQLGN.js";import"./index-BskQJxAq.js";import"./index-s-fsqUiB.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-4QU9nlJH.js";import"./Radio-C8ih6-AB.js";import"./SwitchBase-DPKAvIkY.js";import"./useFormControl-DeTdUHYZ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Container-BVjqkl03.js";import"./FormControl-Bfibv2kP.js";import"./isMuiElement-Bb7R9Sdf.js";import"./FormLabel-DavtqatS.js";import"./FormHelperText-C4wYfyWA.js";const y=e=>{switch(e){case 7:return[];case 6:return[{text:"International shipping"}];default:return[{icon:g,text:"Estimated time: 3 business days",tooltip:"Estimated processing duration."},{icon:u,text:"Requires identity verification",tooltip:"You may be asked to verify your identity."},{icon:S,text:"Additional fees may apply",tooltip:"Fees depend on selected add-ons.",disabled:e%3===0},{text:"International shipping"}]}},f=()=>Array.from({length:8},(e,r)=>({id:`item-${r+1}`,title:`Service option ${r+1}`,subtitle:r%2===0?"Recommended for most users":"Alternative flow",listItems:y(r),hasActionButton:r===0,actionButtonLabel:"Action",onActionButtonClick:()=>{}})),Ce={title:"Organisms/SelectableCardList",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["Paginates items client-side, showing 5 per page on desktop and 3 per page on mobile (below the `md` breakpoint). The page resets to 1 whenever the page size changes, e.g. when resizing across the breakpoint.","","The `error` prop is a data-loading failure state: whatever node it receives is rendered **instead of** the cards and the pagination. It is not meant for form validation messages - for those wrap the list in `RcSesFormControlWrapper` and pass `errors`, which keeps the cards visible and shows the message below them. Compare the `Error` and `ValidationError` stories."].join(`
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
//# sourceMappingURL=SelectableCardList.stories-CkmbPXPf.js.map
