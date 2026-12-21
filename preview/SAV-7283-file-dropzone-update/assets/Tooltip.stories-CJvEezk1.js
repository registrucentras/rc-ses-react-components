import{j as e}from"./iframe-7lWiXD2i.js";import{R as a}from"./index-D-GnHahJ.js";import{B as i}from"./Button-2kF-YA8M.js";import{T as s}from"./Typography-BCnZs1h1.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./useForkRef-CxNZNaDZ.js";import"./IconButton-CyhFIYqu.js";import"./memoTheme-DwptK3EV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./CircularProgress-DAxMe3FF.js";import"./Tooltip-CTxtVBU2.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./useControlled-DNYCFTrl.js";import"./getReactElementRef-DteGbJyB.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./Popper-BrUNw99q.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-xV_5OLAQ.js";import"./Fade-BwiiSgiK.js";const{fireEvent:p,within:n}=__STORYBOOK_MODULE_TEST__,q={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{p.click(n(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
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
//# sourceMappingURL=Tooltip.stories-CJvEezk1.js.map
