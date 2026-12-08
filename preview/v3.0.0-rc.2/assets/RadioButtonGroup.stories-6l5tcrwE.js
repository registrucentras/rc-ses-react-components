import{j as e}from"./iframe-C-Fd-M_m.js";import{u as m}from"./index.esm-Ci1zKIZ2.js";import{R as t}from"./RadioButtonGroup-CkAybwdj.js";import{F as l}from"./FieldPreviewRow-8fvuvrwK.js";import{F as d}from"./FieldView-C_5zmAU2.js";import{F as b}from"./Fields-qU7KTFrT.js";import{P as c}from"./PreviewTitle-CQ7_bdwt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BF1rM3La.js";import"./Box-Yi6vzhaX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./FormControl-CfbKUpgv.js";import"./useFormControl-CSuRDAIk.js";import"./isMuiElement-D0G9hrum.js";import"./memoTheme-CpCKK-BX.js";import"./FormLabel-BBCNCOrL.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-D0jZBTV3.js";import"./v4-Dnyct6Ft.js";import"./RadioGroup-BWBqVp_s.js";import"./Radio-_pvATh7m.js";import"./SwitchBase-B8XE9WiX.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useForkRef-R8RY5zBT.js";import"./useControlled-DE_L-6Ia.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./createSvgIcon-BuGuSEiL.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";import"./FormControlLabel-DgGu2UJ_.js";import"./Typography-BlrK4ln0.js";const p=["outlined","filled","flat"],te={title:"Molecules/RadioButtonGroup",component:t,argTypes:{variant:{options:p,mapping:p,table:{defaultValue:{summary:"outlined"}}}},tags:["autodocs"]};function v(r){const{control:o,formState:{errors:u}}=m({mode:"all",defaultValues:{chooseOne:""}}),{label:n,options:i}=r;return e.jsxs(b,{children:[e.jsx(d,{children:e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:u?.chooseOne,options:i,hideNativeRadio:!0})}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews buttons"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:{message:"Error Message",type:"required"},options:i,hideNativeRadio:!0})]}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews radio"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Flat",options:i,variant:"flat"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Filled",options:i,variant:"filled"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Outlined",options:i,variant:"outlined"})]})]})}const h=r=>{const{label:o}=r;return`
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
//# sourceMappingURL=RadioButtonGroup.stories-6l5tcrwE.js.map
