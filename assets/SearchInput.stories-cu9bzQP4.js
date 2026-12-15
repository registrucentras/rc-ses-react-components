import{j as e,l}from"./iframe-Diupao9N.js";import{u as O}from"./index.esm-DdGd8LjZ.js";import{R as d}from"./index-DR36afQJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ymmNV-GD.js";import"./index-Cx62dhZ-.js";import"./CircularProgress-D6SZzYqE.js";import"./memoTheme-BFjb_Pzh.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./Button-aPhVAUlD.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./useForkRef-l8DF2AxE.js";import"./index-scBTPudE.js";import"./Box-BbTTeYUQ.js";import"./index-rHSLKQ5-.js";import"./getThemeProps-CKGnapdd.js";import"./FormControl-DbQh2xAL.js";import"./useFormControl-B3EX1ONs.js";import"./isMuiElement-B2B3Yibk.js";import"./FormLabel-B6q2BLzH.js";import"./FormHelperText-B14Sxn2x.js";import"./v4-Dnyct6Ft.js";import"./InputAdornment-BleYeNl5.js";import"./Select-BGXCi3IA.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./useSlotProps-DrhqHzPO.js";import"./Popover-Dj-pokOO.js";import"./mergeSlotProps-CDAY-uTu.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BlMac6gS.js";import"./Transition-D8-_HOku.js";import"./getReactElementRef-BSjO_Bv-.js";import"./Modal-BVXqtu4a.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B93liKka.js";import"./index-CEllWmWx.js";import"./index-B_6C2i8W.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Bhzz-3Gj.js";import"./Paper-kqVridtR.js";import"./MenuList-BpHftoQo.js";import"./useRovingTabIndex-BM2IlHpi.js";import"./List-BMcKfykU.js";import"./OutlinedInput-BayZ7y6U.js";import"./useControlled-CEx4bpiJ.js";import"./createSvgIcon-BVW_KRpD.js";import"./Typography-syu3tIvK.js";import"./IconButton-6Cuy2fCI.js";import"./TextField-DGBpeOkS.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Wr={title:"Atoms/SearchInput",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},labelSubtitle:{control:"text"},required:{control:"boolean"},placeholder:{control:"text"},onlyNumbers:{control:"boolean"},sideLabel:{control:"boolean"},showSearchButton:{control:"boolean"},searchButtonLabel:{control:"text"},slotProps:{control:"object"},disabled:{control:"boolean"}}},t=r=>{const{onSearch:g,slotProps:h,...S}=r,[b,y]=l.useState(""),[i,x]=l.useState(0),{control:T,formState:{errors:j}}=O({mode:"all"}),f=c=>{const L=i+1;y(c),x(L),g(c)};return e.jsxs("div",{children:[e.jsx(d,{...S,control:T,id:"searchable",errors:j?.searchable,name:"searchable",onSearch:f,slotProps:h}),e.jsxs("p",{style:{marginTop:12},children:["Searches: ",i," | Last value: ",b||"-"]})]})},o={args:{label:"Search Input Field",placeholder:"Type to search",onSearch:u()},render:r=>e.jsx(t,{...r})},a={args:{onSearch:u()},render:r=>e.jsx(t,{...r})},s={args:{...o.args,showSearchButton:!1},render:r=>e.jsx(t,{...r})},n={args:{...o.args,label:void 0},render:r=>e.jsx(t,{...r})},p={args:{...o.args,sideLabel:!0},render:r=>e.jsx(t,{...r})},m={args:{...o.args,onlyNumbers:!0,placeholder:"Only numbers allowed"},render:r=>e.jsx(t,{...r})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search Input Field',
    placeholder: 'Type to search',
    onSearch: fn()
  },
  render: args => <StoryTemplate {...args} />
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    onSearch: fn()
  },
  render: args => <StoryTemplate {...args} />
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...Main.args,
    showSearchButton: false
  },
  render: args => <StoryTemplate {...args} />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    ...Main.args,
    label: undefined
  },
  render: args => <StoryTemplate {...args} />
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Main.args,
    sideLabel: true
  },
  render: args => <StoryTemplate {...args} />
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Main.args,
    onlyNumbers: true,
    placeholder: 'Only numbers allowed'
  },
  render: args => <StoryTemplate {...args} />
}`,...m.parameters?.docs?.source}}};const qr=["Main","OnlyRequired","WithoutButton","WithoutLabel","SideLabel","OnlyNumbers"];export{o as Main,m as OnlyNumbers,a as OnlyRequired,p as SideLabel,s as WithoutButton,n as WithoutLabel,qr as __namedExportsOrder,Wr as default};
//# sourceMappingURL=SearchInput.stories-cu9bzQP4.js.map
