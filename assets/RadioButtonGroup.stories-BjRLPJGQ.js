import{j as e}from"./iframe-rXUeUeti.js";import{u as m}from"./index.esm-C8npf-th.js";import{R as t}from"./RadioButtonGroup-ZMqdVS62.js";import{F as l}from"./FieldPreviewRow-CnK4hwTD.js";import{F as d}from"./FieldView-BagcTmSA.js";import{F as b}from"./Fields-DA4V8xld.js";import{P as c}from"./PreviewTitle-C3DciCdu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DaxKQJ6X.js";import"./Box-B-1Fp-wy.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./FormControl-Bfibv2kP.js";import"./useFormControl-DeTdUHYZ.js";import"./isMuiElement-Bb7R9Sdf.js";import"./memoTheme-CdqjzrSq.js";import"./FormLabel-DavtqatS.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-C4wYfyWA.js";import"./v4-Dnyct6Ft.js";import"./RadioGroup-PsqYQHo9.js";import"./Radio-C8ih6-AB.js";import"./SwitchBase-DPKAvIkY.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./useForkRef-BKd05iN6.js";import"./useControlled-DEScvuTm.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./useReducedMotion-CTIPv6D7.js";import"./createSvgIcon-DG8y1vbV.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";import"./FormControlLabel-CHUc8IuI.js";import"./Typography-ckVLH1VN.js";const p=["outlined","filled","flat"],te={title:"Molecules/RadioButtonGroup",component:t,argTypes:{variant:{options:p,mapping:p,table:{defaultValue:{summary:"outlined"}}}},tags:["autodocs"]};function v(r){const{control:o,formState:{errors:u}}=m({mode:"all",defaultValues:{chooseOne:""}}),{label:n,options:i}=r;return e.jsxs(b,{children:[e.jsx(d,{children:e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:u?.chooseOne,options:i,hideNativeRadio:!0})}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews buttons"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:{message:"Error Message",type:"required"},options:i,hideNativeRadio:!0})]}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews radio"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Flat",options:i,variant:"flat"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Filled",options:i,variant:"filled"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Outlined",options:i,variant:"outlined"})]})]})}const h=r=>{const{label:o}=r;return`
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
//# sourceMappingURL=RadioButtonGroup.stories-BjRLPJGQ.js.map
