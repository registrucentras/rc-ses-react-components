import{l as s,j as e}from"./iframe-Diupao9N.js";import{R as c}from"./index-ymmNV-GD.js";import{R as a}from"./index-Bc81u1vu.js";import{S as p}from"./Stack-B4K5g5ug.js";import{T as l}from"./Typography-syu3tIvK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cx62dhZ-.js";import"./CircularProgress-D6SZzYqE.js";import"./memoTheme-BFjb_Pzh.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./Button-aPhVAUlD.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./useForkRef-l8DF2AxE.js";import"./usePrefersReducedMotion-Kcby6Fze.js";import"./Dialog-CCpYMuDe.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./Modal-BVXqtu4a.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B93liKka.js";import"./index-CEllWmWx.js";import"./index-B_6C2i8W.js";import"./getReactElementRef-BSjO_Bv-.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Bhzz-3Gj.js";import"./Transition-D8-_HOku.js";import"./Paper-kqVridtR.js";import"./Box-BbTTeYUQ.js";import"./Slide-ByS3NTvb.js";import"./debounce-Be36O1Ab.js";import"./styled-Dxkfe3Af.js";import"./useThemeProps-Dx2Mpkfc.js";import"./getThemeProps-CKGnapdd.js";const re={title:"Organisms/Drawer",component:a,tags:["autodocs"],argTypes:{children:{control:!1},onClose:{control:!1},onPrimaryAction:{control:!1},onSecondaryAction:{control:!1}},args:{title:"Filtrai",secondaryActionLabel:"Išvalyti",primaryActionLabel:"Rodyti paslaugas",children:e.jsx(p,{sx:{gap:"1rem"},children:e.jsx(l,{variant:"body2",children:"Turinys (slot) - filtrai, paieška, sąrašas"})})}},t={args:{isOpen:!0,onClose:()=>{}},render:n=>{const[i,o]=s.useState(!0);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"},children:[e.jsx(c,{variant:"contained",onClick:()=>o(!0),children:"Open Drawer"}),e.jsx(a,{...n,isOpen:i,onClose:()=>o(!1)})]})},parameters:{docs:{description:{story:"Basic drawer that slides in from the right. Use the trigger button to open; close with the close button, Escape key, or backdrop click. Footer action buttons are optional and configurable via primaryActionLabel/onPrimaryAction and secondaryActionLabel/onSecondaryAction. Supports keyboard navigation (Tab/Shift+Tab focus trap, Esc to close)."},source:{code:`const [isOpen, setIsOpen] = useState(true)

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
//# sourceMappingURL=Drawer.stories-vuvMLraL.js.map
