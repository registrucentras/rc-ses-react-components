import{j as e}from"./iframe-C5R3U-8B.js";import{R as a}from"./index-3DAZXkNE.js";import{B as i}from"./Button-C2iMcqxo.js";import{T as s}from"./Typography-CgcmE32-.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./useForkRef-EO7EpDhD.js";import"./IconButton-Q1U2kWef.js";import"./memoTheme-AOs7G4vv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./CircularProgress-B6Z9mjEW.js";import"./Tooltip-CGA2cbhG.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./useControlled-DNSx5BKS.js";import"./getReactElementRef-CLhPSJMk.js";import"./Grow-iOyTnslR.js";import"./Transition-Bfj3lP0I.js";import"./Popper-uA2pCZL1.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DNJdhxtS.js";import"./index-B859gwH-.js";import"./index-CN3VVkGX.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DQDWhKLF.js";import"./Fade-g2OHnAT6.js";const{fireEvent:p,within:n}=__STORYBOOK_MODULE_TEST__,q={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{p.click(n(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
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
//# sourceMappingURL=Tooltip.stories-BCOgIW5S.js.map
