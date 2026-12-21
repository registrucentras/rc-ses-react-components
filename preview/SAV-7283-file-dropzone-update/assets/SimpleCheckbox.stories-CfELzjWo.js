import{j as e,T as m,y as h,i as p,l as b}from"./iframe-7lWiXD2i.js";import{R as o}from"./SimpleCheckbox-DSvgMH4Z.js";import{S as s}from"./Stack-CgXTUs5E.js";import{F as r}from"./FormControlLabel-Bd3-R5nL.js";import{F as x}from"./FormControl-D6o1J7p5.js";import"./preload-helper-PPVm8Dsz.js";import"./loading-Clad0GE9.js";import"./Skeleton-BW6cCA4o.js";import"./memoTheme-DwptK3EV.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Checkbox-D9zOAMq2.js";import"./SwitchBase-lFETQfP1.js";import"./useFormControl-CTcxbUqO.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./useForkRef-CxNZNaDZ.js";import"./useControlled-DNYCFTrl.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./createSvgIcon-BZti-8UV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./mergeSlotProps-C5EVgz_m.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";import"./Typography-BCnZs1h1.js";import"./isMuiElement-Dcw9ywgQ.js";const Q={title:"Atoms/SimpleCheckbox",component:o,parameters:{layout:"centered",docs:{description:{component:"Lightweight checkbox without form wrapper. Use as children in CheckboxFormControl or anywhere you need a plain checkbox without form wrapper overhead."}}},tags:["autodocs"]};function k(){const[l,i]=b.useState(!1);return e.jsx(o,{checked:l,onChange:d=>i(d.target.checked)})}function u(){return e.jsx(o,{checked:!0,loading:!0})}const n={render:()=>e.jsx(k,{})},t={render:()=>e.jsx(u,{}),parameters:{docs:{description:{story:"Loading state - shows skeleton icon animation."},source:{type:"code",code:"<SimpleCheckbox checked={true} loading />"}}}},a={render:()=>e.jsxs(s,{spacing:2,children:[e.jsx(r,{control:e.jsx(o,{}),label:"Unchecked checkbox"}),e.jsx(r,{control:e.jsx(o,{defaultChecked:!0}),label:"Checked checkbox"}),e.jsx(r,{control:e.jsx(o,{indeterminate:!0}),label:"Indeterminate checkbox"}),e.jsx(r,{control:e.jsx(o,{disabled:!0}),label:"Disabled unchecked checkbox"}),e.jsx(r,{control:e.jsx(o,{disabled:!0,defaultChecked:!0}),label:"Disabled checked checkbox"}),e.jsx(r,{control:e.jsx(o,{disabled:!0,indeterminate:!0}),label:"Disabled indeterminate checkbox"}),e.jsx(x,{error:!0,children:e.jsx(r,{sx:{ml:0},control:e.jsx(o,{}),label:"Error checkbox"})}),e.jsx(r,{control:e.jsx(o,{loading:!0}),label:"Loading checkbox"})]}),parameters:{docs:{description:{story:"Shared Checkbox-mark uses a 24px frame and 20px shape. Hover and error halos belong to the consuming control, while selection and loading behavior are preserved."}}}},c={render:()=>e.jsxs(s,{spacing:2,children:[e.jsx(r,{label:"Custom checkbox styles",control:e.jsx(o,{defaultChecked:!0,sx:{"&.Mui-checked":{color:"#0a141e"},"&.Mui-focusVisible [data-rc-mark-shape]":{boxShadow:"none"}}})}),e.jsx(m,{theme:h(p,{palette:{secondary:{main:"#4d5863"}}}),children:e.jsx(r,{label:"Custom palette checkbox",control:e.jsx(o,{color:"secondary",defaultChecked:!0})})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <BasicDemo />
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <LoadingDemo />,
  parameters: {
    docs: {
      description: {
        story: 'Loading state - shows skeleton icon animation.'
      },
      source: {
        type: 'code',
        code: \`<SimpleCheckbox checked={true} loading />\`
      }
    }
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={2}>
      <FormControlLabel control={<SimpleCheckbox />} label='Unchecked checkbox' />
      <FormControlLabel control={<SimpleCheckbox defaultChecked />} label='Checked checkbox' />
      <FormControlLabel control={<SimpleCheckbox indeterminate />} label='Indeterminate checkbox' />
      <FormControlLabel control={<SimpleCheckbox disabled />} label='Disabled unchecked checkbox' />
      <FormControlLabel control={<SimpleCheckbox disabled defaultChecked />} label='Disabled checked checkbox' />
      <FormControlLabel control={<SimpleCheckbox disabled indeterminate />} label='Disabled indeterminate checkbox' />
      <FormControl error>
        <FormControlLabel sx={{
        ml: 0
      }} control={<SimpleCheckbox />} label='Error checkbox' />
      </FormControl>
      <FormControlLabel control={<SimpleCheckbox loading />} label='Loading checkbox' />
    </Stack>,
  parameters: {
    docs: {
      description: {
        story: 'Shared Checkbox-mark uses a 24px frame and 20px shape. Hover and error halos belong to the consuming control, while selection and loading behavior are preserved.'
      }
    }
  }
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={2}>
      <FormControlLabel label='Custom checkbox styles' control={<SimpleCheckbox defaultChecked sx={{
      '&.Mui-checked': {
        color: '#0a141e'
      },
      '&.Mui-focusVisible [data-rc-mark-shape]': {
        boxShadow: 'none'
      }
    }} />} />
      <ThemeProvider theme={createTheme(theme, {
      palette: {
        secondary: {
          main: '#4d5863'
        }
      }
    })}>
        <FormControlLabel label='Custom palette checkbox' control={<SimpleCheckbox color='secondary' defaultChecked />} />
      </ThemeProvider>
    </Stack>
}`,...c.parameters?.docs?.source}}};const W=["Basic","Loading","TokenBindings","TokenOverrides"];export{n as Basic,t as Loading,a as TokenBindings,c as TokenOverrides,W as __namedExportsOrder,Q as default};
//# sourceMappingURL=SimpleCheckbox.stories-CfELzjWo.js.map
