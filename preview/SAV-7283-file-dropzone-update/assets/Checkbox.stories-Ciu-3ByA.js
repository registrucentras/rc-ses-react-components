import{j as e}from"./iframe-7lWiXD2i.js";import{u}from"./index.esm-bO2IUMRk.js";import{R as o}from"./Checkbox-mhMG4JUT.js";import{F as m}from"./FieldPreviewRow-D3fD4gv7.js";import{F as b}from"./FieldView-DkzX9_GN.js";import{F as f}from"./Fields-DElq_x_g.js";import{P as d}from"./PreviewTitle-dvPiEUkB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BnYBf_w3.js";import"./Box-CxqtqsDV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./index-Drh_0Jbi.js";import"./getThemeProps-DjY8eyAD.js";import"./FormControl-D6o1J7p5.js";import"./useFormControl-CTcxbUqO.js";import"./isMuiElement-Dcw9ywgQ.js";import"./memoTheme-DwptK3EV.js";import"./FormLabel-Dks4Xkox.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-Dwsk1a8Q.js";import"./CheckboxFormControl-BKMGreyv.js";import"./FormControlLabel-Bd3-R5nL.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./useForkRef-CxNZNaDZ.js";import"./Typography-BCnZs1h1.js";import"./Skeleton-BW6cCA4o.js";import"./utils-CDc0CroC.js";import"./loading-Clad0GE9.js";import"./Checkbox-D9zOAMq2.js";import"./SwitchBase-lFETQfP1.js";import"./useControlled-DNYCFTrl.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./createSvgIcon-BZti-8UV.js";import"./mergeSlotProps-C5EVgz_m.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
  import RcSesCheckbox from '@/components/form/inputs/Checkbox'

  const MyComponent = () => (

  const {control,formState: { errors }} = useForm<FormModel>({mode: 'all', defaultValues: {agreement: ''}})

    <RcSesCheckbox
          id='agreement'
          name='agreement'
          control={control}
          errors={errors?.agreement}
          label="${t}"
          variant="${r}"
          children="${n}"
          disabled="${l}"
        />
  );`},s={render:i=>e.jsx(h,{...i}),args:{label:"Click Me",variant:"outlined",children:"This is content",disabled:!1},parameters:{docs:{source:{type:"dynamic",transform:(i,r)=>g(r.args)}}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: (args: any) => <CheckboxDemo {...args} />,
  args: {
    label: 'Click Me',
    variant: 'outlined',
    children: 'This is content',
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
}`,...s.parameters?.docs?.source}}};const se=["Main"];export{s as Main,se as __namedExportsOrder,ie as default};
//# sourceMappingURL=Checkbox.stories-Ciu-3ByA.js.map
