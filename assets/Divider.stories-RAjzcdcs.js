import{l as f,j as e,c as l,b as u}from"./iframe-Diupao9N.js";import{R as S}from"./index-ymmNV-GD.js";import{R as p}from"./index-CQDM-EyE.js";import{R as y}from"./index-DRVGdF4d.js";import{B as m}from"./Box-BbTTeYUQ.js";import{S as j}from"./Stack-B4K5g5ug.js";import{T as x}from"./Typography-syu3tIvK.js";import{L as h}from"./List-BMcKfykU.js";import{L as g}from"./ListItem-BxVOyFYy.js";import{L as k,a as b}from"./ListItemText-DuawXnJD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cx62dhZ-.js";import"./CircularProgress-D6SZzYqE.js";import"./memoTheme-BFjb_Pzh.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./Button-aPhVAUlD.js";import"./ButtonBase-iPpk995F.js";import"./useTheme-8-k315XM.js";import"./useTimeout-Bfp3pVDG.js";import"./useReducedMotion-sr_PKbOX.js";import"./useForkRef-l8DF2AxE.js";import"./normalizeSx-D6lPFjTb.js";import"./usePrefersReducedMotion-Kcby6Fze.js";import"./Dialog-CCpYMuDe.js";import"./useSlot-Cx2vvJc_.js";import"./mergeSlotProps-DkTwmwWP.js";import"./Modal-BVXqtu4a.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-B93liKka.js";import"./index-CEllWmWx.js";import"./index-B_6C2i8W.js";import"./getReactElementRef-BSjO_Bv-.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-Bhzz-3Gj.js";import"./Transition-D8-_HOku.js";import"./Paper-kqVridtR.js";import"./Slide-ByS3NTvb.js";import"./debounce-Be36O1Ab.js";import"./styled-Dxkfe3Af.js";import"./useThemeProps-Dx2Mpkfc.js";import"./getThemeProps-CKGnapdd.js";import"./listItemButtonClasses-DOfbY2LE.js";import"./listItemTextClasses-CbyehWdQ.js";const ye={title:"Atoms/Divider",component:p,tags:["autodocs"],args:{inset:"none"},argTypes:{inset:{control:"select",options:["none",16]},role:{control:"select",options:[void 0,"separator"]}},parameters:{docs:{description:{component:'Horizontal Divider: a 16px frame with a 1px Border/subtle line positioned 8px from its top. Inset 16 adds 16px at both inline edges. Decorative by default (aria-hidden); pass role="separator" to divide meaningful groups. In ordinary lists, use component="li" for decorative dividers. Place semantic dividers between separate lists to distinguish meaningful groups without breaking list semantics. Insert between row groups in Menu-panel or in Bottom-sheet children, rather than adding separators between every row. Parent containers control additional section spacing.'}}}},o={},s={args:{inset:16}},t={args:{role:"separator",inset:16,"aria-label":"Paskyros ir seanso veiksmai"}},a={render:()=>e.jsxs(j,{spacing:3,sx:{width:"100%",maxWidth:320},children:[e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset None"}),e.jsx(p,{})]}),e.jsxs(m,{children:[e.jsx(x,{variant:"caption",children:"Inset 16"}),e.jsx(p,{inset:16})]})]})};function v(){return e.jsxs(m,{children:[e.jsx(h,{disablePadding:!0,"aria-label":"Paskyros veiksmai",children:["Mano duomenys","Nustatymai"].map(r=>e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#account",onClick:c=>c.preventDefault(),children:e.jsx(b,{primary:r})})},r))}),e.jsx(p,{inset:16,role:"separator","aria-label":"Seanso veiksmai"}),e.jsx(h,{disablePadding:!0,"aria-label":"Seanso veiksmai",children:e.jsx(g,{disablePadding:!0,children:e.jsx(k,{component:"a",href:"#logout",onClick:r=>r.preventDefault(),children:e.jsx(b,{primary:"Atsijungti"})})})})]})}const n={render:()=>e.jsx(m,{component:"nav","aria-label":"Paskyros meniu",sx:{maxWidth:320,border:`${u["stroke-1"]} solid ${l["border-subtle"]}`,borderRadius:u["radius-subcard"],backgroundColor:l["surface-base"]},children:e.jsx(v,{})})},i={render:function(){const[c,d]=f.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(S,{onClick:()=>d(!0),children:"Atidaryti paskyros veiksmus"}),e.jsx(y,{open:c,title:"Paskyros veiksmai",onClose:()=>d(!1),children:e.jsx(v,{})})]})},tags:["viewport-375"]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=Divider.stories-RAjzcdcs.js.map
