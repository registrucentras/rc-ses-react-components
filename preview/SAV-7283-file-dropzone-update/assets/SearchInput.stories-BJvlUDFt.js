import{j as e,l}from"./iframe-CUH4-vPc.js";import{u as O}from"./index.esm-DXWtg6B4.js";import{R as d}from"./index-Dow6pkSY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-nvT3NVQK.js";import"./index-1OUc21L_.js";import"./CircularProgress-CaGJelDB.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./Button-XHq9wHMG.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./index-sxhKqLy-.js";import"./Box-BcG2932j.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./FormControl-DwZpTAp-.js";import"./useFormControl-DMc1CrfD.js";import"./isMuiElement-Dko1OQQq.js";import"./FormLabel-DGZszZ1E.js";import"./FormHelperText-COrH4MuQ.js";import"./v4-Dnyct6Ft.js";import"./InputAdornment-Ct8SKtIa.js";import"./Select-Cu6jriLn.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useSlotProps-DGR4dnCP.js";import"./Popover-Cr_F-I7Q.js";import"./mergeSlotProps-CyH3kn4S.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./getReactElementRef-DCrcUl2y.js";import"./Modal-Oj_9bAxz.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-C93SKM0X.js";import"./Paper-BRHv91O_.js";import"./MenuList-C8SplGXW.js";import"./useRovingTabIndex-BhNr9L2A.js";import"./List-DwYXaP0l.js";import"./OutlinedInput-CEiPHI2O.js";import"./useControlled-Bh641gIe.js";import"./createSvgIcon-Dnt3192c.js";import"./Typography-crAqGmWf.js";import"./IconButton-9yEuVDJ2.js";import"./TextField-BIM3o-R8.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Wr={title:"Atoms/SearchInput",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},labelSubtitle:{control:"text"},required:{control:"boolean"},placeholder:{control:"text"},onlyNumbers:{control:"boolean"},sideLabel:{control:"boolean"},showSearchButton:{control:"boolean"},searchButtonLabel:{control:"text"},slotProps:{control:"object"},disabled:{control:"boolean"}}},t=r=>{const{onSearch:g,slotProps:h,...S}=r,[b,y]=l.useState(""),[i,x]=l.useState(0),{control:T,formState:{errors:j}}=O({mode:"all"}),f=c=>{const L=i+1;y(c),x(L),g(c)};return e.jsxs("div",{children:[e.jsx(d,{...S,control:T,id:"searchable",errors:j?.searchable,name:"searchable",onSearch:f,slotProps:h}),e.jsxs("p",{style:{marginTop:12},children:["Searches: ",i," | Last value: ",b||"-"]})]})},o={args:{label:"Search Input Field",placeholder:"Type to search",onSearch:u()},render:r=>e.jsx(t,{...r})},a={args:{onSearch:u()},render:r=>e.jsx(t,{...r})},s={args:{...o.args,showSearchButton:!1},render:r=>e.jsx(t,{...r})},n={args:{...o.args,label:void 0},render:r=>e.jsx(t,{...r})},p={args:{...o.args,sideLabel:!0},render:r=>e.jsx(t,{...r})},m={args:{...o.args,onlyNumbers:!0,placeholder:"Only numbers allowed"},render:r=>e.jsx(t,{...r})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=SearchInput.stories-BJvlUDFt.js.map
