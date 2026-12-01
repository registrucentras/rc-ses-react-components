import{j as e}from"./iframe-BnXr7E48.js";import{R as a}from"./index-BR3lbrFy.js";import{B as i}from"./Button-lMmB5Bsi.js";import{T as s}from"./Typography-CkSmSrI4.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DbxEyekU.js";import"./index--v2bRsTS.js";import"./useReducedMotion-BZPC5lrN.js";import"./IconButton-Ck2pfqmM.js";import"./memoTheme-BoWy4_hd.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DRE5wglQ.js";import"./useTheme-EqNMRbo7.js";import"./useTimeout-BR3STihP.js";import"./CircularProgress-DF8pdFJR.js";import"./Tooltip-Z9Pp4Oil.js";import"./useSlot-DcVroe4C.js";import"./mergeSlotProps-HJVX-WPN.js";import"./useControlled-Bbwm2IbB.js";import"./getReactElementRef-96fOBFy4.js";import"./Grow-C3IGOwQf.js";import"./Transition-DS9THTaL.js";import"./Popper-CvhT2m-_.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-B1I8sFLa.js";import"./index-8mr75bK2.js";import"./index-C6X1G6mS.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-xf3ERGGq.js";import"./Fade-D6p1iqG6.js";const{fireEvent:n,within:p}=__STORYBOOK_MODULE_TEST__,Y={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{n.click(p(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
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
} as const`,...r.parameters?.docs?.source}}};const q=["Default","CustomTrigger"];export{r as CustomTrigger,o as Default,q as __namedExportsOrder,Y as default};
//# sourceMappingURL=Tooltip.stories-BOpou95Z.js.map
