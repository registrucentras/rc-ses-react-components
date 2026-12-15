import{j as e}from"./iframe-Diupao9N.js";import{u}from"./index.esm-DdGd8LjZ.js";import{R as o}from"./Checkbox-BmXZ2Vu5.js";import{F as m}from"./FieldPreviewRow-rLyVZPZs.js";import{F as b}from"./FieldView-C8VQfb3V.js";import{F as f}from"./Fields-dG9fCn8p.js";import{P as d}from"./PreviewTitle-CsbOM4yv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-scBTPudE.js";import"./Box-BbTTeYUQ.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./index-rHSLKQ5-.js";import"./getThemeProps-CKGnapdd.js";import"./FormControl-DbQh2xAL.js";import"./useFormControl-B3EX1ONs.js";import"./isMuiElement-B2B3Yibk.js";import"./memoTheme-BFjb_Pzh.js";import"./FormLabel-B6q2BLzH.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./FormHelperText-B14Sxn2x.js";import"./CheckboxFormControl-0f1-757M.js";import"./FormControlLabel-DpIHS5mb.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./useForkRef-l8DF2AxE.js";import"./Typography-syu3tIvK.js";import"./Skeleton-DbaaNCkE.js";import"./utils-CDc0CroC.js";import"./loading-BdImMzDU.js";import"./Checkbox-CiPnGQ8o.js";import"./SwitchBase-B6CeElqw.js";import"./useControlled-CEx4bpiJ.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./createSvgIcon-BVW_KRpD.js";import"./mergeSlotProps-CDAY-uTu.js";import"./v4-Dnyct6Ft.js";const c=["outlined","flat"],a="Lorem Ipsum has been the standard.",ie={title:"Atoms/Checkbox",component:o,argTypes:{variant:{options:c,mapping:c,table:{defaultValue:{summary:"flat"}}},control:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},slotProps:{table:{disable:!0}},loading:{table:{disable:!0}},id:{table:{disable:!0}},onChange:{table:{disable:!0}},errors:{table:{disable:!0}}},tags:["autodocs"]};function h(i){const{control:r,formState:{errors:t}}=u({mode:"all",defaultValues:{agreement:""}}),{label:n,disabled:l,variant:p}=i;return e.jsxs(f,{children:[e.jsx(b,{children:e.jsx(o,{id:"agreement",name:"agreement",control:r,errors:t?.agreement,label:n,disabled:l,variant:p,rules:{required:!0},children:a})}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews outlined"}),e.jsx(o,{id:"active",name:"active",control:r,errors:t?.agreement,label:"Active",rules:{required:!0},children:a}),e.jsx(o,{id:"disabled",name:"disabled",control:r,errors:t?.agreement,label:"Disabled",rules:{required:!0},disabled:!0,children:a}),e.jsx(o,{id:"error",name:"error",control:r,errors:{message:"Error Message",type:"required"},label:"Error",rules:{required:!0},children:a})]}),e.jsxs(m,{children:[e.jsx(d,{children:"State previews flat"}),e.jsx(o,{id:"flatActive",name:"flatActive",control:r,errors:t?.agreement,label:"Active",variant:"flat",children:a}),e.jsx(o,{id:"flatDisabled",name:"flatDisabled",control:r,errors:t?.agreement,label:"Disabled",variant:"flat",children:a}),e.jsx(o,{id:"flatError",name:"flatError",control:r,errors:t?.agreement,label:"Error",variant:"flat",children:a})]})]})}const g=i=>{const{variant:r,label:t,children:n,disabled:l}=i;return`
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
//# sourceMappingURL=Checkbox.stories-DVVlTUq0.js.map
