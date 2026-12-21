import{j as e,l}from"./iframe-u1OROjgQ.js";import{u as O}from"./index.esm-CC87DF2K.js";import{R as d}from"./index-DQAMYStb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C7mbEebW.js";import"./index-BEgyFBvi.js";import"./CircularProgress-U4K1R0dv.js";import"./memoTheme-N2XVcqMb.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./Button-DD1N0XcR.js";import"./ButtonBase-a-IwyRNG.js";import"./useTheme-ChoWiPhJ.js";import"./useTimeout-CnfiO5Qp.js";import"./useReducedMotion-DEn7kluD.js";import"./useForkRef-CtIpewId.js";import"./index-BwQifWDh.js";import"./Box-BNDJplq5.js";import"./index-D518i3LZ.js";import"./getThemeProps-CaaNM7SA.js";import"./FormControl-Ch4QxpNc.js";import"./useFormControl-CInHl6YR.js";import"./isMuiElement-CCjz9yhw.js";import"./FormLabel-Dp7ax2S1.js";import"./FormHelperText-Dp0KbQbw.js";import"./v4-Dnyct6Ft.js";import"./InputAdornment-CSRXP156.js";import"./Select-B13h5u9H.js";import"./useSlot-hVeQkeog.js";import"./mergeSlotProps-DFiHFPSn.js";import"./useSlotProps-Cvwjk3To.js";import"./Popover-qCYUouzv.js";import"./mergeSlotProps-eW8PJlz1.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-CiHFSDbc.js";import"./Transition-Bl2GUgbX.js";import"./getReactElementRef-BgsonXAz.js";import"./Modal-DOD-JgVL.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DBYkzhnI.js";import"./index-CsHUR-5R.js";import"./index-Lmg20en2.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Y06xh0em.js";import"./Paper-D7t2uB3B.js";import"./MenuList-CPAWOGa3.js";import"./useRovingTabIndex-CIfS0Dhm.js";import"./List-kCBVZ3Jy.js";import"./OutlinedInput-Dz8TAfaI.js";import"./useControlled-BC4l-uyM.js";import"./createSvgIcon-HqtRk8dk.js";import"./Typography-D2UMz4Tv.js";import"./IconButton-D4q-yAh7.js";import"./TextField-DZYGKXdx.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Wr={title:"Atoms/SearchInput",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},labelSubtitle:{control:"text"},required:{control:"boolean"},placeholder:{control:"text"},onlyNumbers:{control:"boolean"},sideLabel:{control:"boolean"},showSearchButton:{control:"boolean"},searchButtonLabel:{control:"text"},slotProps:{control:"object"},disabled:{control:"boolean"}}},t=r=>{const{onSearch:g,slotProps:h,...S}=r,[b,y]=l.useState(""),[i,x]=l.useState(0),{control:T,formState:{errors:j}}=O({mode:"all"}),f=c=>{const L=i+1;y(c),x(L),g(c)};return e.jsxs("div",{children:[e.jsx(d,{...S,control:T,id:"searchable",errors:j?.searchable,name:"searchable",onSearch:f,slotProps:h}),e.jsxs("p",{style:{marginTop:12},children:["Searches: ",i," | Last value: ",b||"-"]})]})},o={args:{label:"Search Input Field",placeholder:"Type to search",onSearch:u()},render:r=>e.jsx(t,{...r})},a={args:{onSearch:u()},render:r=>e.jsx(t,{...r})},s={args:{...o.args,showSearchButton:!1},render:r=>e.jsx(t,{...r})},n={args:{...o.args,label:void 0},render:r=>e.jsx(t,{...r})},p={args:{...o.args,sideLabel:!0},render:r=>e.jsx(t,{...r})},m={args:{...o.args,onlyNumbers:!0,placeholder:"Only numbers allowed"},render:r=>e.jsx(t,{...r})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=SearchInput.stories-BU84sAH-.js.map
