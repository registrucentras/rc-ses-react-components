import{x as c,j as e}from"./iframe-rXUeUeti.js";import{S as i}from"./Stack-XReh07TN.js";import{T as x}from"./Typography-ckVLH1VN.js";import{F as u}from"./FormControl-Bfibv2kP.js";import{R as d}from"./RadioGroup-PsqYQHo9.js";import{F as r}from"./FormControlLabel-CHUc8IuI.js";import{R as o}from"./Radio-C8ih6-AB.js";import{B as R}from"./Box-B-1Fp-wy.js";import"./preload-helper-PPVm8Dsz.js";import"./styled-BX2tysxY.js";import"./useThemeProps-CzEEIUPe.js";import"./getThemeProps-BYiSQnWa.js";import"./memoTheme-CdqjzrSq.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useFormControl-DeTdUHYZ.js";import"./isMuiElement-Bb7R9Sdf.js";import"./useControlled-DEScvuTm.js";import"./useForkRef-BKd05iN6.js";import"./useSlot-DwJNEOtX.js";import"./mergeSlotProps-AEFPaoU3.js";import"./SwitchBase-DPKAvIkY.js";import"./ButtonBase-BCRpFR8Q.js";import"./useTheme-BaNBpbbE.js";import"./useTimeout-qJHh_eGA.js";import"./useReducedMotion-CTIPv6D7.js";import"./createSvgIcon-DG8y1vbV.js";import"./utils-CDc0CroC.js";import"./createChainedFunction-BO_9K8Jh.js";const b=["unselected","selected"],H={title:"Atoms/RadioMark",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"Independent decorative 24px Radio-mark. The consuming radio supplies input semantics, labeling, hover, focus and error states. Radio-mark does not depend on Checkbox-mark."}}},argTypes:{type:{control:"select",options:b}}},t={args:{type:"unselected",disabled:!1}},s={render:()=>e.jsx(i,{spacing:3,children:[!1,!0].map(p=>e.jsx(i,{direction:"row",spacing:4,children:b.map(m=>e.jsxs(i,{spacing:1,sx:{alignItems:"center"},children:[e.jsx(c,{type:m,disabled:p}),e.jsxs(x,{variant:"caption",children:[m,p?" / disabled":""]})]},m))},String(p)))})},l={render:()=>e.jsxs(R,{sx:{"--rc-color-control-selected":"#654321","--rc-color-control-border":"#654321","--rc-icon-size-control":"22px"},children:[e.jsx(c,{})," ",e.jsx(c,{type:"selected"})]})},n={render:()=>e.jsxs(d,{defaultValue:"first","aria-label":"Shared radio marks",children:[e.jsx(r,{control:e.jsx(o,{}),value:"first",label:"First radio"}),e.jsx(r,{control:e.jsx(o,{}),value:"second",label:"Second radio"}),e.jsx(r,{disabled:!0,control:e.jsx(o,{}),value:"disabled",label:"Disabled radio"})]})},a={tags:["no-snapshot"],render:()=>e.jsxs(i,{spacing:2,children:[e.jsx(u,{children:e.jsxs(d,{defaultValue:"selected","aria-label":"Radio interactions",children:[e.jsx(r,{control:e.jsx(o,{}),value:"selected",label:"Selected radio"}),e.jsx(r,{control:e.jsx(o,{}),value:"unselected",label:"Unselected radio"})]})}),e.jsx(u,{error:!0,children:e.jsxs(d,{defaultValue:"selected","aria-label":"Radio error interactions","aria-invalid":"true",children:[e.jsx(r,{control:e.jsx(o,{}),value:"selected",label:"Selected error radio"}),e.jsx(r,{control:e.jsx(o,{}),value:"unselected",label:"Unselected error radio"})]})}),e.jsx(u,{disabled:!0,children:e.jsxs(d,{defaultValue:"selected","aria-label":"Disabled radio interactions",children:[e.jsx(r,{control:e.jsx(o,{}),value:"selected",label:"Selected disabled radio"}),e.jsx(r,{control:e.jsx(o,{}),value:"unselected",label:"Unselected disabled radio"})]})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'unselected',
    disabled: false
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3}>
      {[false, true].map(disabled => <Stack key={String(disabled)} direction='row' spacing={4}>
          {types.map(type => <Stack key={type} spacing={1} sx={{
        alignItems: 'center'
      }}>
              <RcSesRadioMark type={type} disabled={disabled} />
              <Typography variant='caption'>
                {type}
                {disabled ? ' / disabled' : ''}
              </Typography>
            </Stack>)}
        </Stack>)}
    </Stack>
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Box sx={{
    '--rc-color-control-selected': '#654321',
    '--rc-color-control-border': '#654321',
    '--rc-icon-size-control': '22px'
  }}>
      <RcSesRadioMark /> <RcSesRadioMark type='selected' />
    </Box>
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <RadioGroup defaultValue='first' aria-label='Shared radio marks'>
      <FormControlLabel control={<Radio />} value='first' label='First radio' />
      <FormControlLabel control={<Radio />} value='second' label='Second radio' />
      <FormControlLabel disabled control={<Radio />} value='disabled' label='Disabled radio' />
    </RadioGroup>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ['no-snapshot'],
  render: () => <Stack spacing={2}>
      <FormControl>
        <RadioGroup defaultValue='selected' aria-label='Radio interactions'>
          <FormControlLabel control={<Radio />} value='selected' label='Selected radio' />
          <FormControlLabel control={<Radio />} value='unselected' label='Unselected radio' />
        </RadioGroup>
      </FormControl>
      <FormControl error>
        <RadioGroup defaultValue='selected' aria-label='Radio error interactions' aria-invalid='true'>
          <FormControlLabel control={<Radio />} value='selected' label='Selected error radio' />
          <FormControlLabel control={<Radio />} value='unselected' label='Unselected error radio' />
        </RadioGroup>
      </FormControl>
      <FormControl disabled>
        <RadioGroup defaultValue='selected' aria-label='Disabled radio interactions'>
          <FormControlLabel control={<Radio />} value='selected' label='Selected disabled radio' />
          <FormControlLabel control={<Radio />} value='unselected' label='Unselected disabled radio' />
        </RadioGroup>
      </FormControl>
    </Stack>
}`,...a.parameters?.docs?.source},description:{story:"Interactive fixture: keyboard/pointer tests capture the resulting states.",...a.parameters?.docs?.description}}};const J=["Main","AllStates","TokenOverrides","NativeControls","KeyboardAndPointer"];export{s as AllStates,a as KeyboardAndPointer,t as Main,n as NativeControls,l as TokenOverrides,J as __namedExportsOrder,H as default};
//# sourceMappingURL=RadioMark.stories-CltQKkK-.js.map
