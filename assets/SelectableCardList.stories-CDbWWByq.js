import{j as i,l as h,af as g,a3 as u,a9 as S}from"./iframe-C5R3U-8B.js";import{S as p}from"./index-DH7r5paJ.js";import{R as b}from"./index-Bv60OB2G.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DqW80Gq2.js";import"./Skeleton-RsHu75qp.js";import"./memoTheme-AOs7G4vv.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Box-DMecdq0k.js";import"./normalizeSx-D6lPFjTb.js";import"./Button-C2iMcqxo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./useForkRef-EO7EpDhD.js";import"./CircularProgress-B6Z9mjEW.js";import"./index-CS3GON2n.js";import"./getThemeProps-3GnsVDIp.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./createSvgIcon-CQApf_ap.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./index-8lo5TyFh.js";import"./index-D5gNidxT.js";import"./index-DTsZUEmy.js";import"./Card-D5PB42EV.js";import"./Paper-CdZ38tG2.js";import"./Stack-B3k0EboM.js";import"./styled-CptSGH7-.js";import"./useThemeProps-DjyC3AhO.js";import"./Typography-CgcmE32-.js";import"./index-CEbpT0SY.js";import"./Tooltip-CGA2cbhG.js";import"./useControlled-DNSx5BKS.js";import"./getReactElementRef-CLhPSJMk.js";import"./Grow-iOyTnslR.js";import"./Transition-Bfj3lP0I.js";import"./Popper-uA2pCZL1.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DNJdhxtS.js";import"./index-B859gwH-.js";import"./index-CN3VVkGX.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DQDWhKLF.js";import"./Radio-BXyM2QFm.js";import"./SwitchBase-7_5_VBKv.js";import"./useFormControl-BPZZ_G7x.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Container-DuQriDGJ.js";import"./FormControl-CqTeNW8k.js";import"./isMuiElement-BgBiTa_R.js";import"./FormLabel-C4BhxR1H.js";import"./FormHelperText-D2Ul4Txa.js";const f=e=>{switch(e){case 7:return[];case 6:return[{text:"International shipping"}];default:return[{icon:g,text:"Estimated time: 3 business days",tooltip:"Estimated processing duration."},{icon:u,text:"Requires identity verification",tooltip:"You may be asked to verify your identity."},{icon:S,text:"Additional fees may apply",tooltip:"Fees depend on selected add-ons.",disabled:e%3===0},{text:"International shipping"}]}},y=()=>Array.from({length:8},(e,r)=>({id:`item-${r+1}`,title:`Service option ${r+1}`,subtitle:r%2===0?"Recommended for most users":"Alternative flow",listItems:f(r),hasActionButton:r===0,actionButtonLabel:"Action",onActionButtonClick:()=>{}})),Ce={title:"Organisms/SelectableCardList",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["Paginates items client-side, showing 5 per page on desktop and 3 per page on mobile (below the `md` breakpoint). The page resets to 1 whenever the page size changes, e.g. when resizing across the breakpoint.","","The `error` prop is a data-loading failure state: whatever node it receives is rendered **instead of** the cards and the pagination. It is not meant for form validation messages - for those wrap the list in `RcSesFormControlWrapper` and pass `errors`, which keeps the cards visible and shows the message below them. Compare the `Error` and `ValidationError` stories."].join(`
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
//# sourceMappingURL=SelectableCardList.stories-CDbWWByq.js.map
