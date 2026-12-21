import{l as c,j as e,n as o,t as x}from"./iframe-2N39CBPj.js";import{R as p}from"./index-CaV-wqBc.js";import{B as t}from"./Box-ClqjRUmO.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DmNTbvbb.js";import"./index-BpE3sfeW.js";import"./useForkRef-D7hKh2C0.js";import"./Tooltip-CRjhpVt_.js";import"./useTheme-DNYLcYuM.js";import"./memoTheme-DC84fG9f.js";import"./useSlot-D0HbFi3c.js";import"./mergeSlotProps-CB5B-7cR.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTimeout-Bg4yXeg-.js";import"./useReducedMotion-BfdZmiHZ.js";import"./useControlled-DjP8B9TZ.js";import"./getReactElementRef-Cf1uTSI2.js";import"./Grow-B-pAp8ez.js";import"./Transition-g23sRMt-.js";import"./utils-CDc0CroC.js";import"./Popper-GL_8_aXC.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DE0qWT9E.js";import"./index-DmjruX_i.js";import"./index-BgEH4J6f.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-CvL51h9K.js";import"./Chip-5H-e9_y1.js";import"./createSvgIcon-CFVtu-Sx.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-zJA2BeJ0.js";const K={title:"Atoms/FilterChip",component:p,tags:["autodocs"],args:{label:"Filter label",onRemove:()=>{}}},s={render:l=>{const[r,a]=c.useState(!0);return r?e.jsx(p,{...l,onRemove:()=>a(!1)}):e.jsx(t,{sx:{color:o[500]},children:"Filter removed (reload page to reset)"})},parameters:{docs:{source:{code:`

const [visible, setVisible] = useState(true)

return (
  <RcSesFilterChip
    label="Filter label"
    onRemove={() => setVisible(false)}
  />
)`}}}},i={render:l=>{const[r,a]=c.useState(new Set),d=m=>{const n=new Set(r);n.has(m)?n.delete(m):n.add(m),a(n)};return e.jsx(t,{sx:{display:"flex",flexDirection:"column",gap:"2rem"},children:e.jsxs(t,{children:[e.jsx(t,{sx:{mb:1,fontSize:"0.875rem",fontWeight:x["font-weight-medium"],color:o[600]},children:"Long Label (truncated with tooltip)"}),e.jsx(t,{sx:{maxWidth:"250px",mb:1,p:1,border:`1px dashed ${o[300]}`},children:r.has("long")?e.jsx(t,{sx:{color:o[500],fontSize:"0.875rem"},children:"Filter removed (reload page to reset)"}):e.jsx(p,{...l,label:"This is a very long filter label that will be truncated",onRemove:()=>d("long")})}),e.jsx(t,{sx:{fontSize:"0.8125rem",color:o[500]},children:"Container width: 250px. Hover to see full text in tooltip."})]})})},parameters:{docs:{source:{code:`// Rest State
<RcSesFilterChip label="Filter label" onRemove={() => {}} />

// Long Label (truncated with tooltip)
<RcSesFilterChip
  label="This is a very long filter label that will be truncated"
  onRemove={() => {}}
/>`}}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [visible, setVisible] = useState(true);
    if (!visible) {
      return <Box sx={{
        color: grey[500]
      }}>Filter removed (reload page to reset)</Box>;
    }
    return <RcSesFilterChip {...args} onRemove={() => setVisible(false)} />;
  },
  parameters: {
    docs: {
      source: {
        code: \`

const [visible, setVisible] = useState(true)

return (
  <RcSesFilterChip
    label="Filter label"
    onRemove={() => setVisible(false)}
  />
)\`
      }
    }
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [removedStates, setRemovedStates] = useState<Set<string>>(new Set());
    const toggleRemoved = (key: string) => {
      const newSet = new Set(removedStates);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      setRemovedStates(newSet);
    };
    return <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    }}>
        <Box>
          <Box sx={{
          mb: 1,
          fontSize: '0.875rem',
          fontWeight: typographyTokens['font-weight-medium'],
          color: grey[600]
        }}>
            Long Label (truncated with tooltip)
          </Box>
          <Box sx={{
          maxWidth: '250px',
          mb: 1,
          p: 1,
          border: \`1px dashed \${grey[300]}\`
        }}>
            {removedStates.has('long') ? <Box sx={{
            color: grey[500],
            fontSize: '0.875rem'
          }}>
                Filter removed (reload page to reset)
              </Box> : <RcSesFilterChip {...args} label='This is a very long filter label that will be truncated' onRemove={() => toggleRemoved('long')} />}
          </Box>
          <Box sx={{
          fontSize: '0.8125rem',
          color: grey[500]
        }}>
            Container width: 250px. Hover to see full text in tooltip.
          </Box>
        </Box>
      </Box>;
  },
  parameters: {
    docs: {
      source: {
        code: \`// Rest State
<RcSesFilterChip label="Filter label" onRemove={() => {}} />

// Long Label (truncated with tooltip)
<RcSesFilterChip
  label="This is a very long filter label that will be truncated"
  onRemove={() => {}}
/>\`
      }
    }
  }
}`,...i.parameters?.docs?.source}}};const M=["Default","LongLabelEdgeCase"];export{s as Default,i as LongLabelEdgeCase,M as __namedExportsOrder,K as default};
//# sourceMappingURL=FilterChip.stories-BrH2qa5d.js.map
