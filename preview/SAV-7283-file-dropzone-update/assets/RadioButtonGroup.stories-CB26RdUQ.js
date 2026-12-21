import{j as e}from"./iframe-2N39CBPj.js";import{u as m}from"./index.esm-CYRYBXc6.js";import{R as t}from"./RadioButtonGroup-Ldq3FmdY.js";import{F as l}from"./FieldPreviewRow-DL4P4L0X.js";import{F as d}from"./FieldView-yc65NoOX.js";import{F as b}from"./Fields-BoCCVwDH.js";import{P as c}from"./PreviewTitle-Bb5OaD2P.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8fwvOn6.js";import"./Box-ClqjRUmO.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DmNTbvbb.js";import"./index-BpE3sfeW.js";import"./index-DXPvnPfo.js";import"./getThemeProps-BdONq0Jn.js";import"./FormControl-Di0pgIYp.js";import"./useFormControl-Bj64bwzz.js";import"./isMuiElement-DbVlMoO4.js";import"./memoTheme-DC84fG9f.js";import"./FormLabel-cZnGukNf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-CE5730B_.js";import"./v4-Dnyct6Ft.js";import"./RadioGroup-CKGRxghQ.js";import"./Radio-CNwP0t9M.js";import"./SwitchBase-CnJ_LsEF.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./useForkRef-D7hKh2C0.js";import"./useControlled-DjP8B9TZ.js";import"./ButtonBase-zJA2BeJ0.js";import"./useTheme-DNYLcYuM.js";import"./useTimeout-Bg4yXeg-.js";import"./useReducedMotion-BfdZmiHZ.js";import"./createSvgIcon-CFVtu-Sx.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";import"./FormControlLabel-CVb37ozU.js";import"./Typography-DQr732dJ.js";const p=["outlined","filled","flat"],te={title:"Molecules/RadioButtonGroup",component:t,argTypes:{variant:{options:p,mapping:p,table:{defaultValue:{summary:"outlined"}}}},tags:["autodocs"]};function v(r){const{control:o,formState:{errors:u}}=m({mode:"all",defaultValues:{chooseOne:""}}),{label:n,options:i}=r;return e.jsxs(b,{children:[e.jsx(d,{children:e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:u?.chooseOne,options:i,hideNativeRadio:!0})}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews buttons"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:{message:"Error Message",type:"required"},options:i,hideNativeRadio:!0})]}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews radio"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Flat",options:i,variant:"flat"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Filled",options:i,variant:"filled"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Outlined",options:i,variant:"outlined"})]})]})}const h=r=>{const{label:o}=r;return`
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
//# sourceMappingURL=RadioButtonGroup.stories-CB26RdUQ.js.map
