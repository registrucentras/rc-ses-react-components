import{j as e,l}from"./iframe-rXUeUeti.js";import{u as O}from"./index.esm-C8npf-th.js";import{R as d}from"./index-Dm-iKPZ8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CZolk-tS.js";import"./index-DMucY2jP.js";import"./CircularProgress-D6fqEFoH.js";import"./memoTheme-CdqjzrSq.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./Button-yVnHY5zk.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./useReducedMotion-CTIPv6D7.js";import"./useForkRef-BKd05iN6.js";import"./index-DaxKQJ6X.js";import"./Box-B-1Fp-wy.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./FormControl-Bfibv2kP.js";import"./useFormControl-DeTdUHYZ.js";import"./isMuiElement-Bb7R9Sdf.js";import"./FormLabel-DavtqatS.js";import"./FormHelperText-C4wYfyWA.js";import"./v4-Dnyct6Ft.js";import"./InputAdornment-COmCPwd0.js";import"./Select-BjzPSgOB.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./useSlotProps-4QU9nlJH.js";import"./Popover-ZhnEMnQu.js";import"./mergeSlotProps-8Ep4jxP7.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CoDgkXGd.js";import"./Transition-luuPxsub.js";import"./getReactElementRef-CT878i4o.js";import"./Modal-ChJ0zK3t.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-fjSNQLGN.js";import"./index-BskQJxAq.js";import"./index-s-fsqUiB.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CO7GYNo8.js";import"./Paper-CVn2oM6R.js";import"./MenuList-CICY-QbM.js";import"./useRovingTabIndex-C-JtGjvx.js";import"./List-CnefCLnL.js";import"./OutlinedInput-CJXhRs7z.js";import"./useControlled-DEScvuTm.js";import"./createSvgIcon-DG8y1vbV.js";import"./Typography-ckVLH1VN.js";import"./IconButton-DcjSwQSE.js";import"./TextField-DlnRRbX9.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Wr={title:"Atoms/SearchInput",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},labelSubtitle:{control:"text"},required:{control:"boolean"},placeholder:{control:"text"},onlyNumbers:{control:"boolean"},sideLabel:{control:"boolean"},showSearchButton:{control:"boolean"},searchButtonLabel:{control:"text"},slotProps:{control:"object"},disabled:{control:"boolean"}}},t=r=>{const{onSearch:g,slotProps:h,...S}=r,[b,y]=l.useState(""),[i,x]=l.useState(0),{control:T,formState:{errors:j}}=O({mode:"all"}),f=c=>{const L=i+1;y(c),x(L),g(c)};return e.jsxs("div",{children:[e.jsx(d,{...S,control:T,id:"searchable",errors:j?.searchable,name:"searchable",onSearch:f,slotProps:h}),e.jsxs("p",{style:{marginTop:12},children:["Searches: ",i," | Last value: ",b||"-"]})]})},o={args:{label:"Search Input Field",placeholder:"Type to search",onSearch:u()},render:r=>e.jsx(t,{...r})},a={args:{onSearch:u()},render:r=>e.jsx(t,{...r})},s={args:{...o.args,showSearchButton:!1},render:r=>e.jsx(t,{...r})},n={args:{...o.args,label:void 0},render:r=>e.jsx(t,{...r})},p={args:{...o.args,sideLabel:!0},render:r=>e.jsx(t,{...r})},m={args:{...o.args,onlyNumbers:!0,placeholder:"Only numbers allowed"},render:r=>e.jsx(t,{...r})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=SearchInput.stories-D05lIm0S.js.map
