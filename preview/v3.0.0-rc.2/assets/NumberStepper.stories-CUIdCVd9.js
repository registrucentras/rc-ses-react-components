import{j as e}from"./iframe-C-Fd-M_m.js";import{u as g}from"./index.esm-Ci1zKIZ2.js";import{R as p}from"./NumberStepper-BmORWTdr.js";import{F as y}from"./FieldPreview-DiGKlwt5.js";import{F as h}from"./FieldView-C_5zmAU2.js";import{F as C}from"./Fields-qU7KTFrT.js";import{P as j}from"./PreviewTitle-CQ7_bdwt.js";import{B as v}from"./Box-Yi6vzhaX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BF1rM3La.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./FormControl-CfbKUpgv.js";import"./useFormControl-CSuRDAIk.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./isMuiElement-D0G9hrum.js";import"./memoTheme-CpCKK-BX.js";import"./FormLabel-BBCNCOrL.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-D0jZBTV3.js";import"./v4-Dnyct6Ft.js";import"./OutlinedInput-Bt3DPjAC.js";import"./utils-CDc0CroC.js";import"./useForkRef-R8RY5zBT.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerWindow-HkKU3E4x.js";import"./useReducedMotion-Dz929R_b.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useSlot-Zn_xhsXN.js";import"./Button-DtRx034O.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./CircularProgress-C4yBQEKV.js";const me={title:"Atoms/NumberStepper",component:p,argTypes:{id:{table:{disable:!0}},name:{table:{disable:!0}},control:{table:{disable:!0}},errors:{table:{disable:!0}},onChange:{table:{disable:!0}},onBlur:{table:{disable:!0}},rules:{table:{disable:!0}}},tags:["autodocs"]};function f(r){const{control:o}=g({mode:"all",defaultValues:{countable:0,countable2:0,countable3:0}}),{label:s,disabled:m,min:l,max:c,step:d,displayStepperControls:u,slotProps:b,name:x,id:S}=r;return e.jsxs(C,{children:[e.jsx(h,{children:e.jsx(p,{id:S,name:x,control:o,disabled:m,step:d,displayStepperControls:u,label:s,rules:{required:!1,min:l,max:c},slotProps:b})}),e.jsxs(y,{children:[e.jsx(j,{children:"State previews"}),e.jsx(p,{id:"countable2",name:"countable2",control:o,disabled:!0,step:1,displayStepperControls:!0,label:s,rules:{required:!1,min:0,max:1},slotProps:b}),e.jsx(p,{id:"countable3",name:"countable3",control:o,disabled:!1,step:1,displayStepperControls:!0,errors:{message:"Error Message",type:"required"},label:s,rules:{required:!1,min:0,max:100},slotProps:b})]})]})}const w=r=>{const{label:o,disabled:s,min:m,max:l,step:c,name:d,id:u}=r;return`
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
//# sourceMappingURL=NumberStepper.stories-CUIdCVd9.js.map
