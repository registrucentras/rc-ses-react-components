import{l as f,j as e,c as l,b as u}from"./iframe-C-Fd-M_m.js";import{R as S}from"./index-Qk1_oTkQ.js";import{R as p}from"./index-ZEwf_YCL.js";import{R as y}from"./index-CUXZnLfq.js";import{B as m}from"./Box-Yi6vzhaX.js";import{S as j}from"./Stack-CKTRY4qp.js";import{T as x}from"./Typography-BlrK4ln0.js";import{L as h}from"./List-DcH8nNgK.js";import{L as g}from"./ListItem-B0B_ZOGs.js";import{L as k,a as b}from"./ListItemText-D7nOX31E.js";import"./preload-helper-PPVm8Dsz.js";import"./index-FACuGfKT.js";import"./CircularProgress-C4yBQEKV.js";import"./memoTheme-CpCKK-BX.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./Button-DtRx034O.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./useForkRef-R8RY5zBT.js";import"./normalizeSx-D6lPFjTb.js";import"./usePrefersReducedMotion-DSPHBZiV.js";import"./Dialog-BkbaTPTX.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./Modal-B5BpN-MM.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./getReactElementRef-DX4u3RdD.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-aFM4RTJX.js";import"./Transition-BCb3mLHW.js";import"./Paper-DB2_ANIX.js";import"./Slide-CNhX6v5X.js";import"./debounce-Be36O1Ab.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./getThemeProps-15BgsnDa.js";import"./listItemButtonClasses-DOfbY2LE.js";import"./listItemTextClasses-CbyehWdQ.js";const ye={title:"Atoms/Divider",component:p,tags:["autodocs"],args:{inset:"none"},argTypes:{inset:{control:"select",options:["none",16]},role:{control:"select",options:[void 0,"separator"]}},parameters:{docs:{description:{component:'Horizontal Divider: a 16px frame with a 1px Border/subtle line positioned 8px from its top. Inset 16 adds 16px at both inline edges. Decorative by default (aria-hidden); pass role="separator" to divide meaningful groups. In ordinary lists, use component="li" for decorative dividers. Place semantic dividers between separate lists to distinguish meaningful groups without breaking list semantics. Insert between row groups in Menu-panel or in Bottom-sheet children, rather than adding separators between every row. Parent containers control additional section spacing.'}}}},o={},s={args:{inset:16}},t={args:{role:"separator",inset:16,"aria-label":"Paskyros ir seanso veiksmai"}},a={render:()=>e.jsxs(j,{spacing:3,sx:{width:"100%",maxWidth:320},children:[e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset None"}),e.jsx(p,{})]}),e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset 16"}),e.jsx(p,{inset:16})]})]})};function v(){return e.jsxs(m,{children:[e.jsx(h,{disablePadding:!0,"aria-label":"Paskyros veiksmai",children:["Mano duomenys","Nustatymai"].map(r=>e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#account",onClick:c=>c.preventDefault(),children:e.jsx(b,{primary:r})})},r))}),e.jsx(p,{inset:16,role:"separator","aria-label":"Seanso veiksmai"}),e.jsx(h,{disablePadding:!0,"aria-label":"Seanso veiksmai",children:e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#logout",onClick:r=>r.preventDefault(),children:e.jsx(b,{primary:"Atsijungti"})})})})]})}const n={render:()=>e.jsx(m,{component:"nav","aria-label":"Paskyros meniu",sx:{maxWidth:320,border:`${u["stroke-1"]} solid ${l["border-subtle"]}`,borderRadius:u["radius-subcard"],backgroundColor:l["surface-base"]},children:e.jsx(v,{})})},i={render:function(){const[c,d]=f.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(S,{onClick:()=>d(!0),children:"Atidaryti paskyros veiksmus"}),e.jsx(y,{open:c,title:"Paskyros veiksmai",onClose:()=>d(!1),children:e.jsx(v,{})})]})},tags:["viewport-375"]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Divider.stories-CMjVtoRf.js.map
