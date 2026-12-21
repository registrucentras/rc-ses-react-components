import{j as e,l as C}from"./iframe-CUH4-vPc.js";import{R as d}from"./index-DG3Dn-LU.js";import{S as g}from"./Stack-DNyeGmI8.js";import"./preload-helper-PPVm8Dsz.js";import"./Switch-BToKRfnu.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./SwitchBase-BCLYn5N8.js";import"./useFormControl-DMc1CrfD.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./useForkRef-XPczw0Vf.js";import"./useControlled-Bh641gIe.js";import"./memoTheme-Bg3EzcWI.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./utils-CDc0CroC.js";import"./mergeSlotProps-CyH3kn4S.js";import"./FormControlLabel-BVUjK-tS.js";import"./Typography-crAqGmWf.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";const I={title:"Atoms/Switch",component:d,parameters:{layout:"centered"},tags:["autodocs"]};function r({initialChecked:m=!1,disabled:h=!1,label:u="Notifications"}){const[p,b]=C.useState(m);return e.jsx(d,{label:u,checked:p,disabled:h,onChange:(f,k)=>b(k)})}const o={args:{label:"Notifications",checked:!0,onChange:()=>{}},render:()=>e.jsx(r,{initialChecked:!0})},a={args:{label:"Notifications",checked:!1,onChange:()=>{}},render:()=>e.jsx(r,{})},s={name:"On, Disabled",args:{label:"Notifications",checked:!0,onChange:()=>{}},render:()=>e.jsx(r,{initialChecked:!0,disabled:!0})},t={name:"Off, Disabled",args:{label:"Notifications",checked:!1,onChange:()=>{}},render:()=>e.jsx(r,{disabled:!0})},i={name:"Long label",args:{label:"Notifications",checked:!1,onChange:()=>{}},render:()=>e.jsx("div",{style:{maxWidth:"16rem"},children:e.jsx(r,{label:"Send me an email whenever there is a new comment on any of my open service requests"})})},n={args:{label:"Notifications"},render:()=>e.jsxs(g,{spacing:2,children:[e.jsx(r,{label:"Unchecked switch"}),e.jsx(r,{label:"Checked switch",initialChecked:!0}),e.jsx(r,{label:"Disabled unchecked switch",disabled:!0}),e.jsx(r,{label:"Disabled checked switch",initialChecked:!0,disabled:!0})]})},c={...n,render:()=>e.jsx("div",{style:{"--rc-color-control-selected":"#008561","--rc-color-control-selected-hover":"#00664e"},children:e.jsx(r,{initialChecked:!0})})},l={args:{label:"Custom switch"},render:()=>e.jsx(d,{label:"Custom switch",defaultChecked:!0,sx:{"& .MuiSwitch-track":{backgroundColor:"#008561"},"& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":{backgroundColor:"#008561"}}})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notifications',
    checked: true,
    onChange: () => {}
  },
  render: () => <ControlledDemo initialChecked />
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notifications',
    checked: false,
    onChange: () => {}
  },
  render: () => <ControlledDemo />
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'On, Disabled',
  args: {
    label: 'Notifications',
    checked: true,
    onChange: () => {}
  },
  render: () => <ControlledDemo initialChecked disabled />
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Off, Disabled',
  args: {
    label: 'Notifications',
    checked: false,
    onChange: () => {}
  },
  render: () => <ControlledDemo disabled />
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Long label',
  args: {
    label: 'Notifications',
    checked: false,
    onChange: () => {}
  },
  render: () => <div style={{
    maxWidth: '16rem'
  }}>
      <ControlledDemo label='Send me an email whenever there is a new comment on any of my open service requests' />
    </div>
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notifications'
  },
  render: () => <Stack spacing={2}>
      <ControlledDemo label='Unchecked switch' />
      <ControlledDemo label='Checked switch' initialChecked />
      <ControlledDemo label='Disabled unchecked switch' disabled />
      <ControlledDemo label='Disabled checked switch' initialChecked disabled />
    </Stack>
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  render: () => <div style={{
    '--rc-color-control-selected': '#008561',
    '--rc-color-control-selected-hover': '#00664e'
  } as CSSProperties}>
      <ControlledDemo initialChecked />
    </div>
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Custom switch'
  },
  render: () => <RcSesSwitch label='Custom switch' defaultChecked sx={{
    '& .MuiSwitch-track': {
      backgroundColor: '#008561'
    },
    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
      backgroundColor: '#008561'
    }
  }} />
}`,...l.parameters?.docs?.source}}};const J=["On","Off","OnDisabled","OffDisabled","LongLabel","TokenBindings","TokenOverrides","ConsumerOverrides"];export{l as ConsumerOverrides,i as LongLabel,a as Off,t as OffDisabled,o as On,s as OnDisabled,n as TokenBindings,c as TokenOverrides,J as __namedExportsOrder,I as default};
//# sourceMappingURL=Switch.stories-D0vJMZke.js.map
