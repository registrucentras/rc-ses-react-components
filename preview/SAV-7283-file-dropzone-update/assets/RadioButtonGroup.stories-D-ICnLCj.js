import{j as e}from"./iframe-CUH4-vPc.js";import{u as m}from"./index.esm-DXWtg6B4.js";import{R as t}from"./RadioButtonGroup-A0if-2y3.js";import{F as l}from"./FieldPreviewRow-DFCJ40Pc.js";import{F as d}from"./FieldView-7h8wtTPT.js";import{F as b}from"./Fields-B87PDNeT.js";import{P as c}from"./PreviewTitle-DPQz-dle.js";import"./preload-helper-PPVm8Dsz.js";import"./index-sxhKqLy-.js";import"./Box-BcG2932j.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./FormControl-DwZpTAp-.js";import"./useFormControl-DMc1CrfD.js";import"./isMuiElement-Dko1OQQq.js";import"./memoTheme-Bg3EzcWI.js";import"./FormLabel-DGZszZ1E.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-COrH4MuQ.js";import"./v4-Dnyct6Ft.js";import"./RadioGroup-C7ep7wb_.js";import"./Radio-B2JgK8Aj.js";import"./SwitchBase-BCLYn5N8.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useForkRef-XPczw0Vf.js";import"./useControlled-Bh641gIe.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./createSvgIcon-Dnt3192c.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";import"./FormControlLabel-BVUjK-tS.js";import"./Typography-crAqGmWf.js";const p=["outlined","filled","flat"],te={title:"Molecules/RadioButtonGroup",component:t,argTypes:{variant:{options:p,mapping:p,table:{defaultValue:{summary:"outlined"}}}},tags:["autodocs"]};function v(r){const{control:o,formState:{errors:u}}=m({mode:"all",defaultValues:{chooseOne:""}}),{label:n,options:i}=r;return e.jsxs(b,{children:[e.jsx(d,{children:e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:u?.chooseOne,options:i,hideNativeRadio:!0})}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews buttons"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:{message:"Error Message",type:"required"},options:i,hideNativeRadio:!0})]}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews radio"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Flat",options:i,variant:"flat"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Filled",options:i,variant:"filled"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Outlined",options:i,variant:"outlined"})]})]})}const h=r=>{const{label:o}=r;return`
  import RcSesRadioButtonGroup from '@/components/form/inputs/RadioButtonGroup'

  const MyComponent = () => (

  const {control,formState: { errors }} = useForm<FormModel>({mode: 'all', defaultValues: {chooseOne: ''}})

    <RcSesRadioButtonGroup
      id='chooseOne'
      name='chooseOne'
      control={control}
      rules={{ required: true }}
      label="${o}"
      errors={errors?.chooseOne}
      options={[
        { label: 'Pick 1', value: 'pick1' },
        { label: 'Pick 2', value: 'pick2' },
        { label: 'Pick 3', value: 'pick3' },
        { label: 'Pick 4', value: 'pick4' },
      ]}
      hideNativeRadio
    />
  );`},a={render:r=>e.jsx(v,{...r}),args:{label:"Label",options:[{label:"Pick 1",value:"pick1"},{label:"Pick 2",value:"pick2"},{label:"Pick 3",value:"pick3"},{label:"Pick 4",value:"pick4"},{label:"Disabled",value:"pick5",disabled:!0}]},parameters:{docs:{source:{type:"dynamic",transform:(r,o)=>h(o.args)}}}};function k(){const{control:r}=m({defaultValues:{choice:"first"}});return e.jsx(t,{id:"keyboard-choice",name:"choice",label:"Keyboard selection",control:r,options:[{label:"First option",value:"first"},{label:"Second option",value:"second"}],variant:"flat"})}const s={tags:["no-snapshot"],render:()=>e.jsx(k,{})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <RadioButtonGroupDemo {...args} />,
  args: {
    label: 'Label',
    options: [{
      label: 'Pick 1',
      value: 'pick1'
    }, {
      label: 'Pick 2',
      value: 'pick2'
    }, {
      label: 'Pick 3',
      value: 'pick3'
    }, {
      label: 'Pick 4',
      value: 'pick4'
    }, {
      label: 'Disabled',
      value: 'pick5',
      disabled: true
    }]
  },
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (_code: string, storyContext: StoryContext) => codeBlock(storyContext.args)
      }
    }
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ['no-snapshot'],
  render: () => <KeyboardPreview />
}`,...s.parameters?.docs?.source}}};const ie=["Main","KeyboardSelection"];export{s as KeyboardSelection,a as Main,ie as __namedExportsOrder,te as default};
//# sourceMappingURL=RadioButtonGroup.stories-D-ICnLCj.js.map
