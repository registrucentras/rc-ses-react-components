import{l as c,j as e,n as o,t as x}from"./iframe-CUH4-vPc.js";import{R as p}from"./index-NyUQ_cqs.js";import{B as t}from"./Box-BcG2932j.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./useForkRef-XPczw0Vf.js";import"./Tooltip-jH5U4MVP.js";import"./useTheme-KGzLz_j5.js";import"./memoTheme-Bg3EzcWI.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useControlled-Bh641gIe.js";import"./getReactElementRef-DCrcUl2y.js";import"./Grow-BQMmWdGB.js";import"./Transition-DCDRe8ER.js";import"./utils-CDc0CroC.js";import"./Popper-CMeE5NR1.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-DyLTMTEx.js";import"./index-DccI1Iiw.js";import"./index-8i0tVsfB.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DGR4dnCP.js";import"./Chip-DewVcpd0.js";import"./createSvgIcon-Dnt3192c.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Cc90dGkI.js";const K={title:"Atoms/FilterChip",component:p,tags:["autodocs"],args:{label:"Filter label",onRemove:()=>{}}},s={render:l=>{const[r,a]=c.useState(!0);return r?e.jsx(p,{...l,onRemove:()=>a(!1)}):e.jsx(t,{sx:{color:o[500]},children:"Filter removed (reload page to reset)"})},parameters:{docs:{source:{code:`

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
//# sourceMappingURL=FilterChip.stories-9kExZOOC.js.map
