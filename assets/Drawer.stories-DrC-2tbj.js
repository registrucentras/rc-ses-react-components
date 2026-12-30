import{l as s,j as e}from"./iframe-_zdj_G51.js";import{R as c}from"./index-DlOggdh-.js";import{R as a}from"./index-VObBiWO_.js";import{S as p}from"./Stack-C2fzTX8U.js";import{T as l}from"./Typography-DwLLtdU4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-SdFx9Z_M.js";import"./CircularProgress-C8i1cPnt.js";import"./memoTheme-hJysrlXo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-BBm6wc9t.js";import"./index-CGnb-OBO.js";import"./Button-v5vHemdT.js";import"./ButtonBase-BmmJzRMo.js";import"./useTheme-CQyW5r5t.js";import"./useTimeout-QL04cGW5.js";import"./useReducedMotion-BMhv7OM-.js";import"./useForkRef-DawLmdLp.js";import"./usePrefersReducedMotion-j_c77Aw_.js";import"./Dialog-BAR4rZ-4.js";import"./useSlot-CvQNISCl.js";import"./mergeSlotProps-DZRlRWGf.js";import"./Modal-CoU7qsC9.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DSx9ikBd.js";import"./index-DkpVKTn4.js";import"./index-Bz3exV1M.js";import"./getReactElementRef-Cln1huGu.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-CZQTK1Ad.js";import"./Transition-c26qJf5d.js";import"./Paper-DpUtmZXd.js";import"./Box-w-FLkyl7.js";import"./Slide-DKKrAPKU.js";import"./debounce-Be36O1Ab.js";import"./styled-tLiQI5xb.js";import"./useThemeProps-CMR4GOQn.js";import"./getThemeProps-C5pBaRbS.js";const re={title:"Organisms/Drawer",component:a,tags:["autodocs"],argTypes:{children:{control:!1},onClose:{control:!1},onPrimaryAction:{control:!1},onSecondaryAction:{control:!1}},args:{title:"Filtrai",secondaryActionLabel:"Išvalyti",primaryActionLabel:"Rodyti paslaugas",children:e.jsx(p,{sx:{gap:"1rem"},children:e.jsx(l,{variant:"body2",children:"Turinys (slot) - filtrai, paieška, sąrašas"})})}},t={args:{isOpen:!0,onClose:()=>{}},render:n=>{const[i,o]=s.useState(!0);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"},children:[e.jsx(c,{variant:"contained",onClick:()=>o(!0),children:"Open Drawer"}),e.jsx(a,{...n,isOpen:i,onClose:()=>o(!1)})]})},parameters:{docs:{description:{story:"Basic drawer that slides in from the right. Use the trigger button to open; close with the close button, Escape key, or backdrop click. Footer action buttons are optional and configurable via primaryActionLabel/onPrimaryAction and secondaryActionLabel/onSecondaryAction. Supports keyboard navigation (Tab/Shift+Tab focus trap, Esc to close)."},source:{code:`const [isOpen, setIsOpen] = useState(true)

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
//# sourceMappingURL=Drawer.stories-DrC-2tbj.js.map
