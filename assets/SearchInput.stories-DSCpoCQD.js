import{j as e,l}from"./iframe-_zdj_G51.js";import{u as O}from"./index.esm-C12ig9NN.js";import{R as d}from"./index-C86yF6vw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DlOggdh-.js";import"./index-SdFx9Z_M.js";import"./CircularProgress-C8i1cPnt.js";import"./memoTheme-hJysrlXo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BBm6wc9t.js";import"./index-CGnb-OBO.js";import"./Button-v5vHemdT.js";import"./ButtonBase-BmmJzRMo.js";import"./useTheme-CQyW5r5t.js";import"./useTimeout-QL04cGW5.js";import"./useReducedMotion-BMhv7OM-.js";import"./useForkRef-DawLmdLp.js";import"./index-DR5DuUQ-.js";import"./Box-w-FLkyl7.js";import"./index-DeUhd9ET.js";import"./getThemeProps-C5pBaRbS.js";import"./FormControl-k1b-GKUN.js";import"./useFormControl-DokOco3w.js";import"./isMuiElement-B82OZq0M.js";import"./FormLabel-B44FPFvy.js";import"./FormHelperText-BryFbiJJ.js";import"./v4-Dnyct6Ft.js";import"./InputAdornment-DiPy1Y5n.js";import"./Select-CgR9OH1L.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./useSlotProps-DCC8kX1j.js";import"./Popover-BH2PKXAh.js";import"./mergeSlotProps-BXxzyT64.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CUqs8PeY.js";import"./Transition-c26qJf5d.js";import"./getReactElementRef-Cln1huGu.js";import"./Modal-CoU7qsC9.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DSx9ikBd.js";import"./index-DkpVKTn4.js";import"./index-Bz3exV1M.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CZQTK1Ad.js";import"./Paper-DpUtmZXd.js";import"./MenuList-BumGT99p.js";import"./useRovingTabIndex-CyRBWQls.js";import"./List-CENHQqZU.js";import"./OutlinedInput-C6HB58FG.js";import"./useControlled-CsmXAYXE.js";import"./createSvgIcon-CqhmZXU5.js";import"./Typography-DwLLtdU4.js";import"./IconButton-DXnEO5EK.js";import"./TextField-CKHHYQ7z.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Wr={title:"Atoms/SearchInput",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},labelSubtitle:{control:"text"},required:{control:"boolean"},placeholder:{control:"text"},onlyNumbers:{control:"boolean"},sideLabel:{control:"boolean"},showSearchButton:{control:"boolean"},searchButtonLabel:{control:"text"},slotProps:{control:"object"},disabled:{control:"boolean"}}},t=r=>{const{onSearch:g,slotProps:h,...S}=r,[b,y]=l.useState(""),[i,x]=l.useState(0),{control:T,formState:{errors:j}}=O({mode:"all"}),f=c=>{const L=i+1;y(c),x(L),g(c)};return e.jsxs("div",{children:[e.jsx(d,{...S,control:T,id:"searchable",errors:j?.searchable,name:"searchable",onSearch:f,slotProps:h}),e.jsxs("p",{style:{marginTop:12},children:["Searches: ",i," | Last value: ",b||"-"]})]})},o={args:{label:"Search Input Field",placeholder:"Type to search",onSearch:u()},render:r=>e.jsx(t,{...r})},a={args:{onSearch:u()},render:r=>e.jsx(t,{...r})},s={args:{...o.args,showSearchButton:!1},render:r=>e.jsx(t,{...r})},n={args:{...o.args,label:void 0},render:r=>e.jsx(t,{...r})},p={args:{...o.args,sideLabel:!0},render:r=>e.jsx(t,{...r})},m={args:{...o.args,onlyNumbers:!0,placeholder:"Only numbers allowed"},render:r=>e.jsx(t,{...r})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=SearchInput.stories-DSCpoCQD.js.map
