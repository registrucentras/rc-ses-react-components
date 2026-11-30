import{j as e}from"./iframe-BOstq7GE.js";import{R as n,u as c,a as s}from"./index-By5h5ttg.js";import{F as m}from"./FieldView-DhDFPDIC.js";import"./preload-helper-PPVm8Dsz.js";import"./memoTheme-c95f8QzW.js";import"./useSlot-yssoAAxP.js";import"./mergeSlotProps-DCFbEXFq.js";import"./useReducedMotion-DetT9cCA.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-BL043Ngk.js";import"./useControlled-BD8XYgwQ.js";import"./Collapse-D1Kx07m9.js";import"./Transition-CDUB-vn8.js";import"./Paper-C0IZkILy.js";import"./ButtonBase-E3wqRZsq.js";import"./useTimeout-C35kAFJz.js";import"./isFocusVisible-B8k4qzLc.js";import"./index-mgBaPhXf.js";import"./DotCircleFilledIcon-BvTpAop3.js";import"./createSvgIcon-DYRlqPid.js";import"./isMuiElement-BwXNJr5V.js";import"./useRovingTabIndex-DIaQa-kC.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerDocument-DW-IO8s5.js";import"./setRef-CQn2LYBI.js";import"./Skeleton-DNgGpeWS.js";import"./Button-Mj5fWAfK.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./CircularProgress-CH-wb6kW.js";import"./Box-DvkZuR60.js";import"./index-DLsyRcB5.js";import"./getThemeProps-BJtI3Ypy.js";import"./index-Bv5BiSKC.js";import"./index-DRajdEgw.js";import"./useTranslation-5h9lFmhC.js";import"./index-DHJumRwS.js";import"./Grid-Bchkwzri.js";import"./useThemeProps-CWLowD04.js";import"./Container-rQPgLUun.js";const U={title:"Organisms/Accordion",component:n,argTypes:{disabled:{control:{type:"boolean"},table:{defaultValue:{}}}},tags:["autodocs"]};function a(o){const{disabled:r}=o,i=c({initialState:{form:{canToggle:!0,expanded:!1,state:"active",title:"Accordion title"}}});return e.jsx(m,{children:e.jsx(s,{showProgressStepper:!0,accordionController:i,slotProps:{container:{maxWidth:"lg"}},children:e.jsx(n,{id:"form",controller:i,disabled:r,children:"Here goes Accordeon content"})})})}const p=o=>{const{disabled:r}=o;return`
  import RcSesAccordion from '@/components/common/Accordion'
  import useAccordionController from '@/components/common/Accordion/hooks/useAccordionController'

  const MyComponent = () => (
  const accordionController = useAccordionController({
    initialState: {
      form: {
        canToggle: true,
        expanded: false,
        state: 'active',
        title: "Accordion title",
      },
    },
  });

    <RcSesAccordion controller={accordionController} disabled="${r}">
       This is content
    </RcSesAccordion>
  );`},t={render:o=>e.jsx(a,{...o}),args:{disabled:!1},parameters:{docs:{source:{type:"dynamic",transform:(o,r)=>p(r.args)}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: any) => <AccordionDemo {...args} />,
  args: {
    disabled: false
  },
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (code: string, storyContext: StoryContext) => codeBlock(storyContext.args)
      }
    }
  }
}`,...t.parameters?.docs?.source}}};const X=["Main"];export{t as Main,X as __namedExportsOrder,U as default};
//# sourceMappingURL=Accordion.stories-3YqsWpxU.js.map
