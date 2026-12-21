import{l as f,j as e,c as l,b as u}from"./iframe-CUH4-vPc.js";import{R as S}from"./index-nvT3NVQK.js";import{R as p}from"./index-CUEn5baX.js";import{R as y}from"./index-LzOjXEYX.js";import{B as m}from"./Box-BcG2932j.js";import{S as j}from"./Stack-DNyeGmI8.js";import{T as x}from"./Typography-crAqGmWf.js";import{L as h}from"./List-DwYXaP0l.js";import{L as g}from"./ListItem-CInti0qK.js";import{L as k,a as b}from"./ListItemText-AfAYp0T4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1OUc21L_.js";import"./CircularProgress-CaGJelDB.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./Button-XHq9wHMG.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./normalizeSx-D6lPFjTb.js";import"./usePrefersReducedMotion-CiXzqD4c.js";import"./Dialog-DjUx2Hr4.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./Modal-Oj_9bAxz.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./getReactElementRef-DCrcUl2y.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-C93SKM0X.js";import"./Transition-DCDRe8ER.js";import"./Paper-BRHv91O_.js";import"./Slide-CE0oNY9L.js";import"./debounce-Be36O1Ab.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";import"./listItemButtonClasses-DOfbY2LE.js";import"./listItemTextClasses-CbyehWdQ.js";const ye={title:"Atoms/Divider",component:p,tags:["autodocs"],args:{inset:"none"},argTypes:{inset:{control:"select",options:["none",16]},role:{control:"select",options:[void 0,"separator"]}},parameters:{docs:{description:{component:'Horizontal Divider: a 16px frame with a 1px Border/subtle line positioned 8px from its top. Inset 16 adds 16px at both inline edges. Decorative by default (aria-hidden); pass role="separator" to divide meaningful groups. In ordinary lists, use component="li" for decorative dividers. Place semantic dividers between separate lists to distinguish meaningful groups without breaking list semantics. Insert between row groups in Menu-panel or in Bottom-sheet children, rather than adding separators between every row. Parent containers control additional section spacing.'}}}},o={},s={args:{inset:16}},t={args:{role:"separator",inset:16,"aria-label":"Paskyros ir seanso veiksmai"}},a={render:()=>e.jsxs(j,{spacing:3,sx:{width:"100%",maxWidth:320},children:[e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset None"}),e.jsx(p,{})]}),e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset 16"}),e.jsx(p,{inset:16})]})]})};function v(){return e.jsxs(m,{children:[e.jsx(h,{disablePadding:!0,"aria-label":"Paskyros veiksmai",children:["Mano duomenys","Nustatymai"].map(r=>e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#account",onClick:c=>c.preventDefault(),children:e.jsx(b,{primary:r})})},r))}),e.jsx(p,{inset:16,role:"separator","aria-label":"Seanso veiksmai"}),e.jsx(h,{disablePadding:!0,"aria-label":"Seanso veiksmai",children:e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#logout",onClick:r=>r.preventDefault(),children:e.jsx(b,{primary:"Atsijungti"})})})})]})}const n={render:()=>e.jsx(m,{component:"nav","aria-label":"Paskyros meniu",sx:{maxWidth:320,border:`${u["stroke-1"]} solid ${l["border-subtle"]}`,borderRadius:u["radius-subcard"],backgroundColor:l["surface-base"]},children:e.jsx(v,{})})},i={render:function(){const[c,d]=f.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(S,{onClick:()=>d(!0),children:"Atidaryti paskyros veiksmus"}),e.jsx(y,{open:c,title:"Paskyros veiksmai",onClose:()=>d(!1),children:e.jsx(v,{})})]})},tags:["viewport-375"]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Divider.stories-DQ3lHa4G.js.map
