import{j as i,l as h,ag as g,a3 as u,a9 as S}from"./iframe-2N39CBPj.js";import{S as p}from"./index-BghNayOx.js";import{R as b}from"./index-B8fwvOn6.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DpvShwVi.js";import"./Skeleton-CJniQ_gL.js";import"./memoTheme-DC84fG9f.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Box-ClqjRUmO.js";import"./normalizeSx-D6lPFjTb.js";import"./Button-CGJPSx3j.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-zJA2BeJ0.js";import"./useTheme-DNYLcYuM.js";import"./useTimeout-Bg4yXeg-.js";import"./useReducedMotion-BfdZmiHZ.js";import"./useForkRef-D7hKh2C0.js";import"./CircularProgress-oic1PEJi.js";import"./index-DXPvnPfo.js";import"./getThemeProps-BdONq0Jn.js";import"./useTranslation-DmNTbvbb.js";import"./index-BpE3sfeW.js";import"./createSvgIcon-CFVtu-Sx.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./index-W3Hyiwxs.js";import"./index-x6QIvky4.js";import"./index-BoIyV_Y0.js";import"./Card-BUaI0921.js";import"./Paper-C11zdCjk.js";import"./Stack-j-q6tFIU.js";import"./styled-CpDmWNDy.js";import"./useThemeProps-BqjTA3gF.js";import"./Typography-DQr732dJ.js";import"./index-DAj-EPBy.js";import"./Tooltip-CRjhpVt_.js";import"./useControlled-DjP8B9TZ.js";import"./getReactElementRef-Cf1uTSI2.js";import"./Grow-B-pAp8ez.js";import"./Transition-g23sRMt-.js";import"./Popper-GL_8_aXC.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DE0qWT9E.js";import"./index-DmjruX_i.js";import"./index-BgEH4J6f.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-CvL51h9K.js";import"./Radio-CNwP0t9M.js";import"./SwitchBase-CnJ_LsEF.js";import"./useFormControl-Bj64bwzz.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Container-xBUpGIhK.js";import"./FormControl-Di0pgIYp.js";import"./isMuiElement-DbVlMoO4.js";import"./FormLabel-cZnGukNf.js";import"./FormHelperText-CE5730B_.js";const y=e=>{switch(e){case 7:return[];case 6:return[{text:"International shipping"}];default:return[{icon:g,text:"Estimated time: 3 business days",tooltip:"Estimated processing duration."},{icon:u,text:"Requires identity verification",tooltip:"You may be asked to verify your identity."},{icon:S,text:"Additional fees may apply",tooltip:"Fees depend on selected add-ons.",disabled:e%3===0},{text:"International shipping"}]}},f=()=>Array.from({length:8},(e,r)=>({id:`item-${r+1}`,title:`Service option ${r+1}`,subtitle:r%2===0?"Recommended for most users":"Alternative flow",listItems:y(r),hasActionButton:r===0,actionButtonLabel:"Action",onActionButtonClick:()=>{}})),Ce={title:"Organisms/SelectableCardList",component:p,tags:["autodocs"],parameters:{docs:{description:{component:["Paginates items client-side, showing 5 per page on desktop and 3 per page on mobile (below the `md` breakpoint). The page resets to 1 whenever the page size changes, e.g. when resizing across the breakpoint.","","The `error` prop is a data-loading failure state: whatever node it receives is rendered **instead of** the cards and the pagination. It is not meant for form validation messages - for those wrap the list in `RcSesFormControlWrapper` and pass `errors`, which keeps the cards visible and shows the message below them. Compare the `Error` and `ValidationError` stories."].join(`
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
//# sourceMappingURL=SelectableCardList.stories-yA1Rcv_i.js.map
