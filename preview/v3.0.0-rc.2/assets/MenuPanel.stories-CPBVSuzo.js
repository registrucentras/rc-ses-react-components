import{l as o,j as e,h as m}from"./iframe-C-Fd-M_m.js";import{M as i}from"./index-nc8OhLtw.js";import{B as c}from"./Box-Yi6vzhaX.js";import{B as d}from"./Button-DtRx034O.js";import{M as u}from"./MenuList-CsDjzeTo.js";import{M as x}from"./MenuItem-CXq7vlYN.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-DB2_ANIX.js";import"./useTheme-BieAo1UN.js";import"./memoTheme-CpCKK-BX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DJbDG128.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./useForkRef-R8RY5zBT.js";import"./CircularProgress-C4yBQEKV.js";import"./useRovingTabIndex-BCbm9dul.js";import"./getActiveElement-BQgAPKnO.js";import"./ownerDocument-DW-IO8s5.js";import"./setRef-CQn2LYBI.js";import"./contains-DSD8CO72.js";import"./getScrollbarSize-CaCM53D3.js";import"./ownerWindow-HkKU3E4x.js";import"./List-DcH8nNgK.js";import"./listItemTextClasses-CbyehWdQ.js";import"./dividerClasses-BusXqZ0M.js";const G={title:"Molecules/MenuPanel",component:i,parameters:{layout:"padded",viewport:{defaultViewport:"ipad"},docs:{description:{component:"A flexible dropdown panel container with consistent elevation and surface styling. Supports custom role attributes for accessibility and sizing via the sx prop."}}},tags:["autodocs"],argTypes:{role:{control:"radio",options:["menu","listbox"],description:"Semantic role for accessibility"}}},n={args:{children:null,testId:"menu-panel"},render:()=>{const[s,r]=o.useState(!0),[p,a]=o.useState(null),l=["Profile","Settings","Help"];return e.jsxs(c,{sx:{display:"flex",flexDirection:"column",gap:m["space-4"],alignItems:"flex-end"},children:[e.jsxs(d,{variant:"contained",onClick:()=>r(!s),sx:{width:"fit-content"},children:[s?"Close":"Open"," Menu"]}),s&&e.jsx(i,{testId:"menu-panel",sx:{width:"349px"},children:e.jsx(u,{children:l.map(t=>e.jsx(x,{selected:p===t,onClick:()=>a(t),children:t},t))})})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    children: null,
    testId: 'menu-panel'
  },
  render: () => {
    const [isOpen, setIsOpen] = useState(true);
    const [selected, setSelected] = useState<string | null>(null);
    const menuItems = ['Profile', 'Settings', 'Help'];
    return <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      gap: spacingRoleBasedTokens['space-4'],
      alignItems: 'flex-end'
    }}>
        <Button variant='contained' onClick={() => setIsOpen(!isOpen)} sx={{
        width: 'fit-content'
      }}>
          {isOpen ? 'Close' : 'Open'} Menu
        </Button>
        {isOpen && <RcSesMenuPanel testId='menu-panel' sx={{
        width: '349px'
      }}>
            <MenuList>
              {menuItems.map(item => <MenuItem key={item} selected={selected === item} onClick={() => setSelected(item)}>
                  {item}
                </MenuItem>)}
            </MenuList>
          </RcSesMenuPanel>}
      </Box>;
  }
}`,...n.parameters?.docs?.source}}};const J=["Default"];export{n as Default,J as __namedExportsOrder,G as default};
//# sourceMappingURL=MenuPanel.stories-CPBVSuzo.js.map
