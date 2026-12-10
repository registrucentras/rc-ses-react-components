import{j as e}from"./iframe-C5R3U-8B.js";import{u}from"./index.esm-BScgREq6.js";import{R as o}from"./Checkbox-CrOXjsJ2.js";import{F as m}from"./FieldPreviewRow-BejJ4LJB.js";import{F as b}from"./FieldView-3R9NxlAh.js";import{F as f}from"./Fields-B-R3YQ5e.js";import{P as d}from"./PreviewTitle-C9Y1A36x.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bv60OB2G.js";import"./Box-DMecdq0k.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./index-CS3GON2n.js";import"./getThemeProps-3GnsVDIp.js";import"./FormControl-CqTeNW8k.js";import"./useFormControl-BPZZ_G7x.js";import"./isMuiElement-BgBiTa_R.js";import"./memoTheme-AOs7G4vv.js";import"./FormLabel-C4BhxR1H.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-D2Ul4Txa.js";import"./CheckboxFormControl-CHH1ltuL.js";import"./FormControlLabel-Cb02C3pg.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./useForkRef-EO7EpDhD.js";import"./Typography-CgcmE32-.js";import"./Skeleton-RsHu75qp.js";import"./utils-CDc0CroC.js";import"./loading-68KYlaRh.js";import"./Checkbox-DVz8ojP1.js";import"./SwitchBase-7_5_VBKv.js";import"./useControlled-DNSx5BKS.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./createSvgIcon-CQApf_ap.js";import"./mergeSlotProps-DSPQg-z4.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-Ce_LwRxk.js.map
