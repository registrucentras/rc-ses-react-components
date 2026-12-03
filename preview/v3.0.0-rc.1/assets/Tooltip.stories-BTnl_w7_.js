import{j as e}from"./iframe-n2vPyUzo.js";import{R as a}from"./index-CWdAluxO.js";import{B as i}from"./Button-Cue78FUJ.js";import{T as s}from"./Typography-BqxZM2-n.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DH35m_2z.js";import"./index-DJKSx1Vu.js";import"./useForkRef-B8qRXbJ5.js";import"./IconButton-CRVLvzK-.js";import"./memoTheme-Bfbut7aC.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-Rr_RSrtH.js";import"./useTheme-BGNUUHmH.js";import"./useTimeout-D_05hC_X.js";import"./useReducedMotion-CsMIv_nI.js";import"./CircularProgress-Dir6HUuk.js";import"./Tooltip-D6tOd2dX.js";import"./useSlot-COHLu-XJ.js";import"./mergeSlotProps-CYmb_HAJ.js";import"./useControlled-n4s6H3kf.js";import"./getReactElementRef-xuV8Rkoz.js";import"./Grow-CpWxaVii.js";import"./Transition-Cpnvrlfr.js";import"./Popper-CtkpAUev.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-ecUspn0C.js";import"./index-BVc2W_A-.js";import"./index-CU5i7pvu.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-ByQ0YqPW.js";import"./Fade-CmV0Eeq_.js";const{fireEvent:p,within:n}=__STORYBOOK_MODULE_TEST__,q={title:"Atoms/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{title:{control:"text",description:"Tooltip content"},placement:{control:"select",options:["top-start","top","top-end","bottom-start","bottom","bottom-end"],description:"Popper placement relative to the trigger"},slotProps:{control:!1,description:"Overrides for default trigger button"},children:{control:!1,description:"Custom trigger element, must forward ref!"}}},o={args:{title:"Deklaruojant išvykimą iš Lietuvos nurodoma užsienio valstybė, į kurią išvykstama."},tags:["snapshot-fullpage"],render:t=>e.jsxs(s,{children:["Išvykimo valstybė",e.jsx(a,{...t})]}),play:async({canvasElement:t})=>{p.click(n(t).getByRole("button"))}},r={args:{title:"Papildoma informacija apie paslaugą."},render:t=>e.jsx(a,{...t,children:e.jsx(i,{variant:"text",children:"Mygtukas"})}),parameters:{docs:{source:{code:`<RcSesTooltip title="Papildoma informacija apie paslaugą.">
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
//# sourceMappingURL=Tooltip.stories-BTnl_w7_.js.map
