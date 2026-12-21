import{j as e}from"./iframe-u1OROjgQ.js";import{R as a}from"./index-BGaG-_42.js";import{B as i}from"./Button-DD1N0XcR.js";import{T as s}from"./Typography-D2UMz4Tv.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./useForkRef-CtIpewId.js";import"./IconButton-D4q-yAh7.js";import"./memoTheme-N2XVcqMb.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-a-IwyRNG.js";import"./useTheme-ChoWiPhJ.js";import"./useTimeout-CnfiO5Qp.js";import"./useReducedMotion-DEn7kluD.js";import"./CircularProgress-U4K1R0dv.js";import"./Tooltip-CZiGGy6t.js";import"./useSlot-hVeQkeog.js";import"./mergeSlotProps-DFiHFPSn.js";import"./useControlled-BC4l-uyM.js";import"./getReactElementRef-BgsonXAz.js";import"./Grow-CiHFSDbc.js";import"./Transition-Bl2GUgbX.js";import"./Popper-BX6y3-b6.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DBYkzhnI.js";import"./index-CsHUR-5R.js";import"./index-Lmg20en2.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-Cvwjk3To.js";import"./Fade-Y06xh0em.js";const{fireEvent:p,within:n}=__STORYBOOK_MODULE_TEST__,q={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{p.click(n(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
  <Button variant="text">Mygtukas</Button>
</RcSesTooltip>`}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama.'
  },
  tags: ['snapshot-fullpage'],
  render: (args: any) => <Typography>
      Išvykimo valstybė
      <RcSesTooltip {...args} />
    </Typography>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    fireEvent.click(within(canvasElement).getByRole('button'));
  }
} as const`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Papildoma informacija apie paslaugą.'
  },
  render: (args: any) => <RcSesTooltip {...args}>
      <Button variant='text'>Mygtukas</Button>
    </RcSesTooltip>,
  parameters: {
    docs: {
      source: {
        code: \`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
  <Button variant="text">Mygtukas</Button>
</RcSesTooltip>\`
      }
    }
  }
} as const`,...r.parameters?.docs?.source}}};const z=["Default","CustomTrigger"];export{r as CustomTrigger,o as Default,z as __namedExportsOrder,q as default};
//# sourceMappingURL=Tooltip.stories-DvhxYTN_.js.map
