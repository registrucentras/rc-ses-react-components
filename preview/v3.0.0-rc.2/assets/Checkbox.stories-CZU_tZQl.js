import{j as e}from"./iframe-C-Fd-M_m.js";import{u}from"./index.esm-Ci1zKIZ2.js";import{R as o}from"./Checkbox-DGM8BUNI.js";import{F as m}from"./FieldPreviewRow-8fvuvrwK.js";import{F as b}from"./FieldView-C_5zmAU2.js";import{F as f}from"./Fields-qU7KTFrT.js";import{P as d}from"./PreviewTitle-CQ7_bdwt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BF1rM3La.js";import"./Box-Yi6vzhaX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./FormControl-CfbKUpgv.js";import"./useFormControl-CSuRDAIk.js";import"./isMuiElement-D0G9hrum.js";import"./memoTheme-CpCKK-BX.js";import"./FormLabel-BBCNCOrL.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-D0jZBTV3.js";import"./CheckboxFormControl-BX5jc6b3.js";import"./FormControlLabel-DgGu2UJ_.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useForkRef-R8RY5zBT.js";import"./Typography-BlrK4ln0.js";import"./Skeleton-QghPWfnv.js";import"./utils-CDc0CroC.js";import"./loading-uEuuDwis.js";import"./Checkbox-CudgTL_8.js";import"./SwitchBase-B8XE9WiX.js";import"./useControlled-DE_L-6Ia.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./createSvgIcon-BuGuSEiL.js";import"./mergeSlotProps-DENK4OlO.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-CZU_tZQl.js.map
