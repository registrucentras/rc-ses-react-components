import{j as e}from"./iframe-Diupao9N.js";import{u as m}from"./index.esm-DdGd8LjZ.js";import{R as t}from"./RadioButtonGroup-BZeaNfB6.js";import{F as l}from"./FieldPreviewRow-rLyVZPZs.js";import{F as d}from"./FieldView-C8VQfb3V.js";import{F as b}from"./Fields-dG9fCn8p.js";import{P as c}from"./PreviewTitle-CsbOM4yv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-scBTPudE.js";import"./Box-BbTTeYUQ.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./index-rHSLKQ5-.js";import"./getThemeProps-CKGnapdd.js";import"./FormControl-DbQh2xAL.js";import"./useFormControl-B3EX1ONs.js";import"./isMuiElement-B2B3Yibk.js";import"./memoTheme-BFjb_Pzh.js";import"./FormLabel-B6q2BLzH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-B14Sxn2x.js";import"./v4-Dnyct6Ft.js";import"./RadioGroup-B8Zebc0X.js";import"./Radio-6Tk9OwVr.js";import"./SwitchBase-B6CeElqw.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./useForkRef-l8DF2AxE.js";import"./useControlled-CEx4bpiJ.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./createSvgIcon-BVW_KRpD.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";import"./FormControlLabel-DpIHS5mb.js";import"./Typography-syu3tIvK.js";const p=["outlined","filled","flat"],te={title:"Molecules/RadioButtonGroup",component:t,argTypes:{variant:{options:p,mapping:p,table:{defaultValue:{summary:"outlined"}}}},tags:["autodocs"]};function v(r){const{control:o,formState:{errors:u}}=m({mode:"all",defaultValues:{chooseOne:""}}),{label:n,options:i}=r;return e.jsxs(b,{children:[e.jsx(d,{children:e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:u?.chooseOne,options:i,hideNativeRadio:!0})}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews buttons"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:n,errors:{message:"Error Message",type:"required"},options:i,hideNativeRadio:!0})]}),e.jsxs(l,{children:[e.jsx(c,{children:"State previews radio"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Flat",options:i,variant:"flat"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Filled",options:i,variant:"filled"}),e.jsx(t,{id:"chooseOne",name:"chooseOne",control:o,rules:{required:!0},label:"Outlined",options:i,variant:"outlined"})]})]})}const h=r=>{const{label:o}=r;return`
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
//# sourceMappingURL=RadioButtonGroup.stories-BXfKsGTX.js.map
