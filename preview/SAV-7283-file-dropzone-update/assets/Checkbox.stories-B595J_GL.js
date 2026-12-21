import{j as e}from"./iframe-2N39CBPj.js";import{u}from"./index.esm-CYRYBXc6.js";import{R as o}from"./Checkbox-o76cPQKo.js";import{F as m}from"./FieldPreviewRow-DL4P4L0X.js";import{F as b}from"./FieldView-yc65NoOX.js";import{F as f}from"./Fields-BoCCVwDH.js";import{P as d}from"./PreviewTitle-Bb5OaD2P.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8fwvOn6.js";import"./Box-ClqjRUmO.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DmNTbvbb.js";import"./index-BpE3sfeW.js";import"./index-DXPvnPfo.js";import"./getThemeProps-BdONq0Jn.js";import"./FormControl-Di0pgIYp.js";import"./useFormControl-Bj64bwzz.js";import"./isMuiElement-DbVlMoO4.js";import"./memoTheme-DC84fG9f.js";import"./FormLabel-cZnGukNf.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-CE5730B_.js";import"./CheckboxFormControl-CTMLyAh5.js";import"./FormControlLabel-CVb37ozU.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./useForkRef-D7hKh2C0.js";import"./Typography-DQr732dJ.js";import"./Skeleton-CJniQ_gL.js";import"./utils-CDc0CroC.js";import"./loading-cvQnHYYM.js";import"./Checkbox-DFKOaDYL.js";import"./SwitchBase-CnJ_LsEF.js";import"./useControlled-DjP8B9TZ.js";import"./ButtonBase-zJA2BeJ0.js";import"./useTheme-DNYLcYuM.js";import"./useTimeout-Bg4yXeg-.js";import"./useReducedMotion-BfdZmiHZ.js";import"./createSvgIcon-CFVtu-Sx.js";import"./mergeSlotProps-CanUVZ-C.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-B595J_GL.js.map
