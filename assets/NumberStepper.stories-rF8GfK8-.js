import{j as e}from"./iframe-rXUeUeti.js";import{u as g}from"./index.esm-C8npf-th.js";import{R as p}from"./NumberStepper-BMwDZVQb.js";import{F as y}from"./FieldPreview-ChRe76aN.js";import{F as h}from"./FieldView-BagcTmSA.js";import{F as C}from"./Fields-DA4V8xld.js";import{P as j}from"./PreviewTitle-C3DciCdu.js";import{B as v}from"./Box-B-1Fp-wy.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DaxKQJ6X.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./FormControl-Bfibv2kP.js";import"./useFormControl-DeTdUHYZ.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./isMuiElement-Bb7R9Sdf.js";import"./memoTheme-CdqjzrSq.js";import"./FormLabel-DavtqatS.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-C4wYfyWA.js";import"./v4-Dnyct6Ft.js";import"./OutlinedInput-CJXhRs7z.js";import"./utils-CDc0CroC.js";import"./useForkRef-BKd05iN6.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerWindow-HkKU3E4x.js";import"./useReducedMotion-CTIPv6D7.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-AEFPaoU3.js";import"./useSlot-DwJNEOtX.js";import"./Button-yVnHY5zk.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./CircularProgress-D6fqEFoH.js";const me={title:"Atoms/NumberStepper",component:p,argTypes:{id:{table:{disable:!0}},name:{table:{disable:!0}},control:{table:{disable:!0}},errors:{table:{disable:!0}},onChange:{table:{disable:!0}},onBlur:{table:{disable:!0}},rules:{table:{disable:!0}}},tags:["autodocs"]};function f(r){const{control:o}=g({mode:"all",defaultValues:{countable:0,countable2:0,countable3:0}}),{label:s,disabled:m,min:l,max:c,step:d,displayStepperControls:u,slotProps:b,name:x,id:S}=r;return e.jsxs(C,{children:[e.jsx(h,{children:e.jsx(p,{id:S,name:x,control:o,disabled:m,step:d,displayStepperControls:u,label:s,rules:{required:!1,min:l,max:c},slotProps:b})}),e.jsxs(y,{children:[e.jsx(j,{children:"State previews"}),e.jsx(p,{id:"countable2",name:"countable2",control:o,disabled:!0,step:1,displayStepperControls:!0,label:s,rules:{required:!1,min:0,max:1},slotProps:b}),e.jsx(p,{id:"countable3",name:"countable3",control:o,disabled:!1,step:1,displayStepperControls:!0,errors:{message:"Error Message",type:"required"},label:s,rules:{required:!1,min:0,max:100},slotProps:b})]})]})}const w=r=>{const{label:o,disabled:s,min:m,max:l,step:c,name:d,id:u}=r;return`
  import RcSesNumberStepper from '@/components/form/inputs/NumberStepper'

  const MyComponent = () => (

  const {control,formState: { errors }} = useForm<SingleStepFormModel>({mode: 'all',defaultValues: { countable: 0,}})

  <RcSesNumberStepper
    id="${u}"
    name="${d}"
    control={control}
    disabled={${s}}
    step={${c}}
    displayStepperControls={displayStepperControls}
    errors={errors?.numberOfCopies}
    label="${o}"
    rules={{ required: false, min: ${m}, max: ${l} }}
    slotProps={{ wrapper: { labelSubtitle: '(neprivaloma)' } }}
  />
  );`},t={render:r=>e.jsx(f,{...r}),args:{label:"Label",disabled:!1,min:0,max:100,step:1,displayStepperControls:!0,slotProps:{wrapper:{labelSubtitle:"optional"}},id:"countable",name:"countable"},parameters:{docs:{source:{type:"dynamic",transform:(r,o)=>w(o.args)}}}},n={...t,parameters:{docs:{description:{story:"Existing field states come from the shared Input theme. Stepper buttons use color, border and size token maps without changing increment, decrement or boundary behavior."}}}},a={...t,render:r=>e.jsx("div",{style:{"--rc-color-surface-sunken":"#dcf4fc","--rc-color-neutrals-200":"#b9e9fa","--rc-color-text-muted":"#6b747f"},children:e.jsx(f,{...r})})},i={...t,render:r=>e.jsx(v,{sx:{"& .custom-quantity input":{fontSize:"21px"}},children:e.jsx(f,{...r})}),args:{...t.args,slotProps:{wrapper:{className:"custom-quantity"}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <NumberStepperDemo {...args} />,
  args: {
    label: 'Label',
    disabled: false,
    min: 0,
    max: 100,
    step: 1,
    displayStepperControls: true,
    slotProps: {
      wrapper: {
        labelSubtitle: 'optional'
      }
    },
    id: 'countable',
    name: 'countable'
  },
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (_code: string, storyContext: StoryContext) => codeBlock(storyContext.args)
      }
    }
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Main,
  parameters: {
    docs: {
      description: {
        story: 'Existing field states come from the shared Input theme. Stepper buttons use color, border and size token maps without changing increment, decrement or boundary behavior.'
      }
    }
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Main,
  render: args => <div style={{
    '--rc-color-surface-sunken': '#dcf4fc',
    '--rc-color-neutrals-200': '#b9e9fa',
    '--rc-color-text-muted': '#6b747f'
  } as CSSProperties}>
      <NumberStepperDemo {...args} />
    </div>
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Main,
  render: args => <Box sx={{
    '& .custom-quantity input': {
      fontSize: '21px'
    }
  }}>
      <NumberStepperDemo {...args} />
    </Box>,
  args: {
    ...Main.args,
    slotProps: {
      wrapper: {
        className: 'custom-quantity'
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const le=["Main","TokenBindings","TokenOverrides","ConsumerOverrides"];export{i as ConsumerOverrides,t as Main,n as TokenBindings,a as TokenOverrides,le as __namedExportsOrder,me as default};
//# sourceMappingURL=NumberStepper.stories-rF8GfK8-.js.map
