import{j as e}from"./iframe-Diupao9N.js";import{u as g}from"./index.esm-DdGd8LjZ.js";import{R as p}from"./NumberStepper-CCCseUIA.js";import{F as y}from"./FieldPreview-X1BtqEvP.js";import{F as h}from"./FieldView-C8VQfb3V.js";import{F as C}from"./Fields-dG9fCn8p.js";import{P as j}from"./PreviewTitle-CsbOM4yv.js";import{B as v}from"./Box-BbTTeYUQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-scBTPudE.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./index-rHSLKQ5-.js";import"./getThemeProps-CKGnapdd.js";import"./FormControl-DbQh2xAL.js";import"./useFormControl-B3EX1ONs.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./isMuiElement-B2B3Yibk.js";import"./memoTheme-BFjb_Pzh.js";import"./FormLabel-B6q2BLzH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-B14Sxn2x.js";import"./v4-Dnyct6Ft.js";import"./OutlinedInput-BayZ7y6U.js";import"./utils-CDc0CroC.js";import"./useForkRef-l8DF2AxE.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerWindow-HkKU3E4x.js";import"./useReducedMotion-sr_PKbOX.js";import"./debounce-Be36O1Ab.js";import"./mergeSlotProps-DkTwmwWP.js";import"./useSlot-Cx2vvJc_.js";import"./Button-aPhVAUlD.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./CircularProgress-D6SZzYqE.js";const me={title:"Atoms/NumberStepper",component:p,argTypes:{id:{table:{disable:!0}},name:{table:{disable:!0}},control:{table:{disable:!0}},errors:{table:{disable:!0}},onChange:{table:{disable:!0}},onBlur:{table:{disable:!0}},rules:{table:{disable:!0}}},tags:["autodocs"]};function f(r){const{control:o}=g({mode:"all",defaultValues:{countable:0,countable2:0,countable3:0}}),{label:s,disabled:m,min:l,max:c,step:d,displayStepperControls:u,slotProps:b,name:x,id:S}=r;return e.jsxs(C,{children:[e.jsx(h,{children:e.jsx(p,{id:S,name:x,control:o,disabled:m,step:d,displayStepperControls:u,label:s,rules:{required:!1,min:l,max:c},slotProps:b})}),e.jsxs(y,{children:[e.jsx(j,{children:"State previews"}),e.jsx(p,{id:"countable2",name:"countable2",control:o,disabled:!0,step:1,displayStepperControls:!0,label:s,rules:{required:!1,min:0,max:1},slotProps:b}),e.jsx(p,{id:"countable3",name:"countable3",control:o,disabled:!1,step:1,displayStepperControls:!0,errors:{message:"Error Message",type:"required"},label:s,rules:{required:!1,min:0,max:100},slotProps:b})]})]})}const w=r=>{const{label:o,disabled:s,min:m,max:l,step:c,name:d,id:u}=r;return`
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
//# sourceMappingURL=NumberStepper.stories-BfiKDYtG.js.map
