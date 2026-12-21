import{l as f,j as e,c as l,b as u}from"./iframe-u1OROjgQ.js";import{R as S}from"./index-C7mbEebW.js";import{R as p}from"./index-CwRNpFJD.js";import{R as y}from"./index-hEyPUgv_.js";import{B as m}from"./Box-BNDJplq5.js";import{S as j}from"./Stack-CW5p-NdA.js";import{T as x}from"./Typography-D2UMz4Tv.js";import{L as h}from"./List-kCBVZ3Jy.js";import{L as g}from"./ListItem-C8SssbpO.js";import{L as k,a as b}from"./ListItemText-D5Q5RhXR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BEgyFBvi.js";import"./CircularProgress-U4K1R0dv.js";import"./memoTheme-N2XVcqMb.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./Button-DD1N0XcR.js";import"./ButtonBase-a-IwyRNG.js";import"./useTheme-ChoWiPhJ.js";import"./useTimeout-CnfiO5Qp.js";import"./useReducedMotion-DEn7kluD.js";import"./useForkRef-CtIpewId.js";import"./normalizeSx-D6lPFjTb.js";import"./usePrefersReducedMotion-DYsfxqp6.js";import"./Dialog-RhtCwLjG.js";import"./useSlot-hVeQkeog.js";import"./mergeSlotProps-DFiHFPSn.js";import"./Modal-DOD-JgVL.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DBYkzhnI.js";import"./index-CsHUR-5R.js";import"./index-Lmg20en2.js";import"./getReactElementRef-BgsonXAz.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Y06xh0em.js";import"./Transition-Bl2GUgbX.js";import"./Paper-D7t2uB3B.js";import"./Slide-CpFfTHZA.js";import"./debounce-Be36O1Ab.js";import"./styled-CySMdRx5.js";import"./useThemeProps-oMxXPMDo.js";import"./getThemeProps-CaaNM7SA.js";import"./listItemButtonClasses-DOfbY2LE.js";import"./listItemTextClasses-CbyehWdQ.js";const ye={title:"Atoms/Divider",component:p,tags:["autodocs"],args:{inset:"none"},argTypes:{inset:{control:"select",options:["none",16]},role:{control:"select",options:[void 0,"separator"]}},parameters:{docs:{description:{component:'Horizontal Divider: a 16px frame with a 1px Border/subtle line positioned 8px from its top. Inset 16 adds 16px at both inline edges. Decorative by default (aria-hidden); pass role="separator" to divide meaningful groups. In ordinary lists, use component="li" for decorative dividers. Place semantic dividers between separate lists to distinguish meaningful groups without breaking list semantics. Insert between row groups in Menu-panel or in Bottom-sheet children, rather than adding separators between every row. Parent containers control additional section spacing.'}}}},o={},s={args:{inset:16}},t={args:{role:"separator",inset:16,"aria-label":"Paskyros ir seanso veiksmai"}},a={render:()=>e.jsxs(j,{spacing:3,sx:{width:"100%",maxWidth:320},children:[e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset None"}),e.jsx(p,{})]}),e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset 16"}),e.jsx(p,{inset:16})]})]})};function v(){return e.jsxs(m,{children:[e.jsx(h,{disablePadding:!0,"aria-label":"Paskyros veiksmai",children:["Mano duomenys","Nustatymai"].map(r=>e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#account",onClick:c=>c.preventDefault(),children:e.jsx(b,{primary:r})})},r))}),e.jsx(p,{inset:16,role:"separator","aria-label":"Seanso veiksmai"}),e.jsx(h,{disablePadding:!0,"aria-label":"Seanso veiksmai",children:e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#logout",onClick:r=>r.preventDefault(),children:e.jsx(b,{primary:"Atsijungti"})})})})]})}const n={render:()=>e.jsx(m,{component:"nav","aria-label":"Paskyros meniu",sx:{maxWidth:320,border:`${u["stroke-1"]} solid ${l["border-subtle"]}`,borderRadius:u["radius-subcard"],backgroundColor:l["surface-base"]},children:e.jsx(v,{})})},i={render:function(){const[c,d]=f.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(S,{onClick:()=>d(!0),children:"Atidaryti paskyros veiksmus"}),e.jsx(y,{open:c,title:"Paskyros veiksmai",onClose:()=>d(!1),children:e.jsx(v,{})})]})},tags:["viewport-375"]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    inset: 16
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    role: 'separator',
    inset: 16,
    'aria-label': 'Paskyros ir seanso veiksmai'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3} sx={{
    width: '100%',
    maxWidth: 320
  }}>
      <Box>
        <Typography variant='caption'>Inset None</Typography>
        <RcSesDivider />
      </Box>
      <Box>
        <Typography variant='caption'>Inset 16</Typography>
        <RcSesDivider inset={16} />
      </Box>
    </Stack>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <Box component='nav' aria-label='Paskyros meniu' sx={{
    maxWidth: 320,
    border: \`\${borderTokens['stroke-1']} solid \${colorTokens['border-subtle']}\`,
    borderRadius: borderTokens['radius-subcard'],
    backgroundColor: colorTokens['surface-base']
  }}>
      <AccountGroups />
    </Box>
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [open, setOpen] = useState(false);
    return <>
        <RcSesButton onClick={() => setOpen(true)}>
          Atidaryti paskyros veiksmus
        </RcSesButton>
        <RcSesBottomSheet open={open} title='Paskyros veiksmai' onClose={() => setOpen(false)}>
          <AccountGroups />
        </RcSesBottomSheet>
      </>;
  },
  tags: ['viewport-375']
}`,...i.parameters?.docs?.source}}};const je=["None","Inset16","Semantic","Variants","MenuPanel","BottomSheet"];export{i as BottomSheet,s as Inset16,n as MenuPanel,o as None,t as Semantic,a as Variants,je as __namedExportsOrder,ye as default};
//# sourceMappingURL=Divider.stories-BWCYWWoO.js.map
