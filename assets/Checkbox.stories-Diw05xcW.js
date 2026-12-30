import{j as e}from"./iframe-_zdj_G51.js";import{u}from"./index.esm-C12ig9NN.js";import{R as o}from"./Checkbox-xpSTSVPE.js";import{F as m}from"./FieldPreviewRow-wkQVM4X6.js";import{F as b}from"./FieldView-BZoLfYFK.js";import{F as f}from"./Fields-DTj3Pc8d.js";import{P as d}from"./PreviewTitle-CIAXav7j.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DR5DuUQ-.js";import"./Box-w-FLkyl7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BBm6wc9t.js";import"./index-CGnb-OBO.js";import"./index-DeUhd9ET.js";import"./getThemeProps-C5pBaRbS.js";import"./FormControl-k1b-GKUN.js";import"./useFormControl-DokOco3w.js";import"./isMuiElement-B82OZq0M.js";import"./memoTheme-hJysrlXo.js";import"./FormLabel-B44FPFvy.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-BryFbiJJ.js";import"./CheckboxFormControl-hlL1bVBL.js";import"./FormControlLabel-hYShAaIE.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./useForkRef-DawLmdLp.js";import"./Typography-DwLLtdU4.js";import"./Skeleton-BDeBC8Pf.js";import"./utils-CDc0CroC.js";import"./loading-BgsYcD8Z.js";import"./Checkbox-DyXwWY3S.js";import"./SwitchBase-ChiEmiir.js";import"./useControlled-CsmXAYXE.js";import"./ButtonBase-BmmJzRMo.js";import"./useTheme-CQyW5r5t.js";import"./useTimeout-QL04cGW5.js";import"./useReducedMotion-BMhv7OM-.js";import"./createSvgIcon-CqhmZXU5.js";import"./mergeSlotProps-BXxzyT64.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-Diw05xcW.js.map
