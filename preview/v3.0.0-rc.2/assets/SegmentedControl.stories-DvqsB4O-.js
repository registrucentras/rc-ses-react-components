import{j as a,a7 as j,ag as O,l as B,ad as L}from"./iframe-C-Fd-M_m.js";import{R as A}from"./index-B99qc9_X.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DtRx034O.js";import"./memoTheme-CpCKK-BX.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./useForkRef-R8RY5zBT.js";import"./CircularProgress-C4yBQEKV.js";import"./Box-Yi6vzhaX.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";const{fn:E,within:T}=__STORYBOOK_MODULE_TEST__,ne={title:"Molecules/SegmentedControl",component:A,args:{options:[],value:"",onChange:E()},parameters:{layout:"centered",docs:{description:{component:"Options support leftIcon and rightIcon component slots. With label, icons are decorative. For an icon-only segment omit label, provide exactly one icon slot and the required aria-label. Existing text-only options remain valid. The track hugs its content; segments retain their natural content widths and wrap as whole segments when needed. A wrapping label only increases its own segment height. Keyboard focus adds Focus-ring/default to both selected and unselected segments."}}},tags:["autodocs"],argTypes:{options:{control:!1,description:"Array of options to display"},value:{control:"text",description:"Currently selected option ID"},onChange:{control:!1,description:"Callback when selection changes"},size:{control:"radio",options:["small","regular"],description:"Size of the segmented control"},role:{control:"radio",options:["radiogroup","tablist"],description:"ARIA role for accessibility"},disableBg:{control:"boolean",description:"Disable container background"}}};function i({position:e="left",size:r="regular"}){const[t,d]=B.useState("person"),u=[{id:"person",label:"Asmuo",Icon:j},{id:"list",label:"Įrašų sąrašas",Icon:O},{id:"next",label:"Toliau",Icon:L}].map(({id:o,label:c,Icon:m})=>e==="only"?{id:o,"aria-label":c,leftIcon:m}:e==="right"?{id:o,label:c,rightIcon:m}:{id:o,label:c,leftIcon:m});return a.jsx("div",{style:{width:560,maxWidth:"calc(100vw - 32px)"},children:a.jsx(A,{options:u,value:t,onChange:d,size:r,ariaLabel:"Rodinio pasirinkimas"})})}const g={render:()=>a.jsx(i,{})},b={render:()=>a.jsx(i,{position:"right"})},v={render:()=>a.jsx(i,{position:"only"})},S={render:()=>a.jsx(i,{size:"small"})},z={render:()=>a.jsx(i,{position:"only",size:"small"})},h={render:()=>a.jsx(i,{}),play:({canvasElement:e})=>{T(e).getAllByRole("radio")[0].focus()}},V={render:()=>a.jsx("div",{style:{width:500,maxWidth:"calc(100vw - 32px)"},children:a.jsx(A,{options:[{id:"selected",label:"Selected disabled",leftIcon:j,disabled:!0},{id:"disabled",label:"Disabled",rightIcon:O,disabled:!0}],value:"selected",onChange:()=>{}})})},s=({options:e,value:r,onChange:t,size:d,role:u,disableBg:o})=>{const[c,m]=B.useState(r);return a.jsx(A,{options:e,value:c,onChange:J=>{m(J),t?.(J)},size:d,role:u,disableBg:o})},n={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"},{id:"3",label:"Advokatas"}],value:"1",onChange:()=>{},size:"regular",role:"radiogroup",disableBg:!1},render:({options:e,value:r,onChange:t,size:d,role:u,disableBg:o})=>a.jsx(s,{options:e,value:r,onChange:t,size:d,role:u,disableBg:o})},p={...n,args:{...n.args,options:[{id:"1",label:"Selected"},{id:"2",label:"Available"},{id:"3",label:"Disabled",disabled:!0}]}},C={...p,render:e=>a.jsx("div",{style:{"--rc-color-text-link":"#008561","--rc-color-surface-brand-subtle":"#dcf4fc"},children:a.jsx(s,{...e})})},l={...n,args:{...n.args,options:[{id:"1",label:"Locked selection",disabled:!0},{id:"2",label:"Unavailable",disabled:!0}]}},f={...l,args:{...l.args,size:"small"}},w={...n,args:{...n.args,options:[{id:"1",label:"Fizinis asmuo, veikiantis savo vardu"},{id:"2",label:"Juridinio asmens įgaliotas atstovas"},{id:"3",label:"Kitas pareiškėjas"}]},render:e=>a.jsx("div",{style:{width:295,maxWidth:"100%"},children:a.jsx(s,{...e})})},x={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"}],value:"1",size:"regular"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`}}}},k={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"},{id:"3",label:"Advokatas"},{id:"4",label:"Labai ilgas tekstas, netelpantis į vieną eilutę"}],value:"1",size:"regular"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Labai ilgas tekstas, netelpantis į vieną eilutę' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`}}}},D={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo (Disabled)",disabled:!0},{id:"3",label:"Advokatas"}],value:"1",size:"regular"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`}}}},y={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"}],value:"1",size:"small"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`}}}},F={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"},{id:"3",label:"Advokatas"},{id:"4",label:"Kita"}],value:"1",size:"small"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Kita' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`}}}},I={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo (Disabled)",disabled:!0},{id:"3",label:"Advokatas"}],value:"1",size:"small"},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`}}}},R={args:{options:[{id:"1",label:"Fizinis asmuo"},{id:"2",label:"Juridinis asmuo"},{id:"3",label:"Advokatas"}],value:"1",size:"regular",disableBg:!0},render:e=>a.jsx(s,{...e}),parameters:{docs:{source:{code:`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
  disableBg
/>`}}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample />
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample position='right' />
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample position='only' />
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample size='small' />
}`,...S.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample position='only' size='small' />
}`,...z.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <IconExample />,
  play: ({
    canvasElement
  }) => {
    within(canvasElement).getAllByRole('radio')[0].focus();
  }
}`,...h.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 500,
    maxWidth: 'calc(100vw - 32px)'
  }}>
      <RcSesSegmentedControl options={[{
      id: 'selected',
      label: 'Selected disabled',
      leftIcon: UserIcon,
      disabled: true
    }, {
      id: 'disabled',
      label: 'Disabled',
      rightIcon: ListIcon,
      disabled: true
    }]} value='selected' onChange={() => {}} />
    </div>
}`,...V.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }, {
      id: '3',
      label: 'Advokatas'
    }],
    value: '1',
    onChange: () => {},
    size: 'regular' as const,
    role: 'radiogroup' as const,
    disableBg: false
  },
  render: ({
    options,
    value: initialValue,
    onChange,
    size,
    role,
    disableBg
  }: any) => <DefaultComponent options={options} value={initialValue} onChange={onChange} size={size} role={role} disableBg={disableBg} />
} as const`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    options: [{
      id: '1',
      label: 'Selected'
    }, {
      id: '2',
      label: 'Available'
    }, {
      id: '3',
      label: 'Disabled',
      disabled: true
    }]
  }
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  render: (args: any) => <div style={{
    '--rc-color-text-link': '#008561',
    '--rc-color-surface-brand-subtle': '#dcf4fc'
  } as CSSProperties}>
      <DefaultComponent {...args} />
    </div>
}`,...C.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    options: [{
      id: '1',
      label: 'Locked selection',
      disabled: true
    }, {
      id: '2',
      label: 'Unavailable',
      disabled: true
    }]
  }
}`,...l.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...SelectedDisabled,
  args: {
    ...SelectedDisabled.args,
    size: 'small' as const
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    options: [{
      id: '1',
      label: 'Fizinis asmuo, veikiantis savo vardu'
    }, {
      id: '2',
      label: 'Juridinio asmens įgaliotas atstovas'
    }, {
      id: '3',
      label: 'Kitas pareiškėjas'
    }]
  },
  render: (args: any) => <div style={{
    width: 295,
    maxWidth: '100%'
  }}>
      <DefaultComponent {...args} />
    </div>
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }],
    value: '1',
    size: 'regular'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>\`
      }
    }
  }
} as const`,...x.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }, {
      id: '3',
      label: 'Advokatas'
    }, {
      id: '4',
      label: 'Labai ilgas tekstas, netelpantis į vieną eilutę'
    }],
    value: '1',
    size: 'regular'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Labai ilgas tekstas, netelpantis į vieną eilutę' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>\`
      }
    }
  }
}`,...k.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo (Disabled)',
      disabled: true
    }, {
      id: '3',
      label: 'Advokatas'
    }],
    value: '1',
    size: 'regular'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>\`
      }
    }
  }
}`,...D.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }],
    value: '1',
    size: 'small'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>\`
      }
    }
  }
} as const`,...y.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }, {
      id: '3',
      label: 'Advokatas'
    }, {
      id: '4',
      label: 'Kita'
    }],
    value: '1',
    size: 'small'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Kita' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>\`
      }
    }
  }
}`,...F.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo (Disabled)',
      disabled: true
    }, {
      id: '3',
      label: 'Advokatas'
    }],
    value: '1',
    size: 'small'
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>\`
      }
    }
  }
}`,...I.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      id: '1',
      label: 'Fizinis asmuo'
    }, {
      id: '2',
      label: 'Juridinis asmuo'
    }, {
      id: '3',
      label: 'Advokatas'
    }],
    value: '1',
    size: 'regular',
    disableBg: true
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: \`const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
  disableBg
/>\`
      }
    }
  }
}`,...R.parameters?.docs?.source}}};const se=["IconsLeft","IconsRight","IconOnly","IconsSmall","IconOnlySmall","SelectedFocus","IconsDisabled","Default","TokenBindings","TokenOverrides","SelectedDisabled","SelectedDisabledSmall","LongLabelsNarrow","RegularTwoOptions","RegularFourOptions","RegularWithDisabled","SmallTwoOptions","SmallFourOptions","SmallWithDisabled","RegularNoBackground"];export{n as Default,v as IconOnly,z as IconOnlySmall,V as IconsDisabled,g as IconsLeft,b as IconsRight,S as IconsSmall,w as LongLabelsNarrow,k as RegularFourOptions,R as RegularNoBackground,x as RegularTwoOptions,D as RegularWithDisabled,l as SelectedDisabled,f as SelectedDisabledSmall,h as SelectedFocus,F as SmallFourOptions,y as SmallTwoOptions,I as SmallWithDisabled,p as TokenBindings,C as TokenOverrides,se as __namedExportsOrder,ne as default};
//# sourceMappingURL=SegmentedControl.stories-DvqsB4O-.js.map
