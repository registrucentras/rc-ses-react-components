import{j as e}from"./iframe-rXUeUeti.js";import{u}from"./index.esm-C8npf-th.js";import{R as o}from"./Checkbox-JZB9q1k3.js";import{F as m}from"./FieldPreviewRow-CnK4hwTD.js";import{F as b}from"./FieldView-BagcTmSA.js";import{F as f}from"./Fields-DA4V8xld.js";import{P as d}from"./PreviewTitle-C3DciCdu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DaxKQJ6X.js";import"./Box-B-1Fp-wy.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BXS07Uun.js";import"./index-CsrCJRJn.js";import"./index-C2oKjW-1.js";import"./getThemeProps-BYiSQnWa.js";import"./FormControl-Bfibv2kP.js";import"./useFormControl-DeTdUHYZ.js";import"./isMuiElement-Bb7R9Sdf.js";import"./memoTheme-CdqjzrSq.js";import"./FormLabel-DavtqatS.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-C4wYfyWA.js";import"./CheckboxFormControl-D7UlzhMp.js";import"./FormControlLabel-CHUc8IuI.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./useForkRef-BKd05iN6.js";import"./Typography-ckVLH1VN.js";import"./Skeleton-DWfA70kR.js";import"./utils-CDc0CroC.js";import"./loading-BLdDHKxH.js";import"./Checkbox-BbXqaSCE.js";import"./SwitchBase-DPKAvIkY.js";import"./useControlled-DEScvuTm.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./useReducedMotion-CTIPv6D7.js";import"./createSvgIcon-DG8y1vbV.js";import"./mergeSlotProps-8Ep4jxP7.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-BEXOTxD4.js.map
