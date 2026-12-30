import{j as e}from"./iframe-_zdj_G51.js";import{R as a}from"./index-LXmAA4mu.js";import{B as i}from"./Button-v5vHemdT.js";import{T as s}from"./Typography-DwLLtdU4.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BBm6wc9t.js";import"./index-CGnb-OBO.js";import"./useForkRef-DawLmdLp.js";import"./IconButton-DXnEO5EK.js";import"./memoTheme-hJysrlXo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-BmmJzRMo.js";import"./useTheme-CQyW5r5t.js";import"./useTimeout-QL04cGW5.js";import"./useReducedMotion-BMhv7OM-.js";import"./CircularProgress-C8i1cPnt.js";import"./Tooltip-B3deIM7y.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./useControlled-CsmXAYXE.js";import"./getReactElementRef-Cln1huGu.js";import"./Grow-CUqs8PeY.js";import"./Transition-c26qJf5d.js";import"./Popper-DhY4rU4V.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DSx9ikBd.js";import"./index-DkpVKTn4.js";import"./index-Bz3exV1M.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DCC8kX1j.js";import"./Fade-CZQTK1Ad.js";const{fireEvent:p,within:n}=__STORYBOOK_MODULE_TEST__,q={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{p.click(n(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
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
//# sourceMappingURL=Tooltip.stories-BH7P-DD7.js.map
