import{j as e}from"./iframe-CUH4-vPc.js";import{u}from"./index.esm-DXWtg6B4.js";import{R as o}from"./Checkbox-CozKaoNx.js";import{F as m}from"./FieldPreviewRow-DFCJ40Pc.js";import{F as b}from"./FieldView-7h8wtTPT.js";import{F as f}from"./Fields-B87PDNeT.js";import{P as d}from"./PreviewTitle-DPQz-dle.js";import"./preload-helper-PPVm8Dsz.js";import"./index-sxhKqLy-.js";import"./Box-BcG2932j.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./FormControl-DwZpTAp-.js";import"./useFormControl-DMc1CrfD.js";import"./isMuiElement-Dko1OQQq.js";import"./memoTheme-Bg3EzcWI.js";import"./FormLabel-DGZszZ1E.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-COrH4MuQ.js";import"./CheckboxFormControl-McoKTRq6.js";import"./FormControlLabel-BVUjK-tS.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useForkRef-XPczw0Vf.js";import"./Typography-crAqGmWf.js";import"./Skeleton-DDWuXpzB.js";import"./utils-CDc0CroC.js";import"./loading-DaHpUe4z.js";import"./Checkbox-Dcj3ahb2.js";import"./SwitchBase-BCLYn5N8.js";import"./useControlled-Bh641gIe.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./createSvgIcon-Dnt3192c.js";import"./mergeSlotProps-CyH3kn4S.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-CBtWtO2m.js.map
