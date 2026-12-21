import{l as s,j as e}from"./iframe-u1OROjgQ.js";import{R as c}from"./index-C7mbEebW.js";import{R as a}from"./index-Dk-IDzb-.js";import{S as p}from"./Stack-CW5p-NdA.js";import{T as l}from"./Typography-D2UMz4Tv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BEgyFBvi.js";import"./CircularProgress-U4K1R0dv.js";import"./memoTheme-N2XVcqMb.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./Button-DD1N0XcR.js";import"./ButtonBase-a-IwyRNG.js";import"./useTheme-ChoWiPhJ.js";import"./useTimeout-CnfiO5Qp.js";import"./useReducedMotion-DEn7kluD.js";import"./useForkRef-CtIpewId.js";import"./usePrefersReducedMotion-DYsfxqp6.js";import"./Dialog-RhtCwLjG.js";import"./useSlot-hVeQkeog.js";import"./mergeSlotProps-DFiHFPSn.js";import"./Modal-DOD-JgVL.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DBYkzhnI.js";import"./index-CsHUR-5R.js";import"./index-Lmg20en2.js";import"./getReactElementRef-BgsonXAz.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Y06xh0em.js";import"./Transition-Bl2GUgbX.js";import"./Paper-D7t2uB3B.js";import"./Box-BNDJplq5.js";import"./Slide-CpFfTHZA.js";import"./debounce-Be36O1Ab.js";import"./styled-CySMdRx5.js";import"./useThemeProps-oMxXPMDo.js";import"./getThemeProps-CaaNM7SA.js";const re={title:"Organisms/Drawer",component:a,tags:["autodocs"],argTypes:{children:{control:!1},onClose:{control:!1},onPrimaryAction:{control:!1},onSecondaryAction:{control:!1}},args:{title:"Filtrai",secondaryActionLabel:"Išvalyti",primaryActionLabel:"Rodyti paslaugas",children:e.jsx(p,{sx:{gap:"1rem"},children:e.jsx(l,{variant:"body2",children:"Turinys (slot) - filtrai, paieška, sąrašas"})})}},t={args:{isOpen:!0,onClose:()=>{}},render:n=>{const[i,o]=s.useState(!0);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"},children:[e.jsx(c,{variant:"contained",onClick:()=>o(!0),children:"Open Drawer"}),e.jsx(a,{...n,isOpen:i,onClose:()=>o(!1)})]})},parameters:{docs:{description:{story:"Basic drawer that slides in from the right. Use the trigger button to open; close with the close button, Escape key, or backdrop click. Footer action buttons are optional and configurable via primaryActionLabel/onPrimaryAction and secondaryActionLabel/onSecondaryAction. Supports keyboard navigation (Tab/Shift+Tab focus trap, Esc to close)."},source:{code:`const [isOpen, setIsOpen] = useState(true)

<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
  <RcSesButton variant='contained' onClick={() => setIsOpen(true)}>
    Open Drawer
  </RcSesButton>
  <RcSesDrawer
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title='Filtrai'
    secondaryActionLabel='Išvalyti'
    primaryActionLabel='Rodyti paslaugas'
  >
    <Stack sx={{ gap: '1rem' }}>
      <Typography variant='body2'>
        Turinys (slot) - filtrai, paieška, sąrašas
      </Typography>
    </Stack>
  </RcSesDrawer>
</div>`}}}},r={args:{isOpen:!0,onClose:()=>{},secondaryActionDisabled:!0,primaryActionDisabled:!0},render:n=>e.jsx(a,{...n}),tags:["!autodocs"],parameters:{docs:{description:{story:"Each footer action can be disabled independently via primaryActionDisabled and secondaryActionDisabled - useful while no filters are selected yet, or while a request is in flight."},source:{code:`<RcSesDrawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title='Filtrai'
  secondaryActionLabel='Išvalyti'
  secondaryActionDisabled
  primaryActionLabel='Rodyti paslaugas'
  primaryActionDisabled
>
  <Stack sx={{ gap: '1rem' }}>
    <Typography variant='body2'>
      Turinys (slot) - filtrai, paieška, sąrašas
    </Typography>
  </Stack>
</RcSesDrawer>`}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    onClose: () => {}
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(true);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
        <RcSesButton variant='contained' onClick={() => setIsOpen(true)}>
          Open Drawer
        </RcSesButton>
        <RcSesDrawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic drawer that slides in from the right. Use the trigger button to open; close with the close button, Escape key, or backdrop click. Footer action buttons are optional and configurable via primaryActionLabel/onPrimaryAction and secondaryActionLabel/onSecondaryAction. Supports keyboard navigation (Tab/Shift+Tab focus trap, Esc to close).'
      },
      source: {
        code: \`const [isOpen, setIsOpen] = useState(true)

<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
  <RcSesButton variant='contained' onClick={() => setIsOpen(true)}>
    Open Drawer
  </RcSesButton>
  <RcSesDrawer
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title='Filtrai'
    secondaryActionLabel='Išvalyti'
    primaryActionLabel='Rodyti paslaugas'
  >
    <Stack sx={{ gap: '1rem' }}>
      <Typography variant='body2'>
        Turinys (slot) - filtrai, paieška, sąrašas
      </Typography>
    </Stack>
  </RcSesDrawer>
</div>\`
      }
    }
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    onClose: () => {},
    secondaryActionDisabled: true,
    primaryActionDisabled: true
  },
  render: args => <RcSesDrawer {...args} />,
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        story: 'Each footer action can be disabled independently via primaryActionDisabled and secondaryActionDisabled - useful while no filters are selected yet, or while a request is in flight.'
      },
      source: {
        code: \`<RcSesDrawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title='Filtrai'
  secondaryActionLabel='Išvalyti'
  secondaryActionDisabled
  primaryActionLabel='Rodyti paslaugas'
  primaryActionDisabled
>
  <Stack sx={{ gap: '1rem' }}>
    <Typography variant='body2'>
      Turinys (slot) - filtrai, paieška, sąrašas
    </Typography>
  </Stack>
</RcSesDrawer>\`
      }
    }
  }
}`,...r.parameters?.docs?.source}}};const ne=["Default","DisabledActions"];export{t as Default,r as DisabledActions,ne as __namedExportsOrder,re as default};
//# sourceMappingURL=Drawer.stories-COpbNOTr.js.map
