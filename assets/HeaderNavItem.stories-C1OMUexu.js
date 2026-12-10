import{j as e,Y as t,h as s,c as b}from"./iframe-C5R3U-8B.js";import{H as o}from"./index-CVgK32PH.js";import{B as r}from"./Box-DMecdq0k.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useForkRef-EO7EpDhD.js";import"./memoTheme-AOs7G4vv.js";import"./Typography-CgcmE32-.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const D={title:"Molecules/HeaderNavItem",component:o,parameters:{layout:"padded",docs:{description:{component:"A header navigation item component for menu bars and navigation headers. Can render as a button with optional dropdown or as a link. Automatically handles hover and focus states, while parent controls semantic state via current and expanded props. Includes full accessibility support (aria-current, aria-expanded, aria-controls)."}}},tags:["autodocs"],argTypes:{onClick:{action:"clicked"},label:{control:"text"},current:{control:"boolean"},expanded:{control:"boolean"}}},u={args:{label:"Paslaugos",submenuId:"paslaugos-submenu"},render:n=>{const[a,d]=t.useState(!1);return e.jsxs("div",{children:[e.jsx(o,{...n,expanded:a,onClick:()=>d(!a)}),a&&e.jsx(r,{id:n.submenuId,sx:{padding:s["space-12"]},children:"Submenu content would appear here"})]})}},l={args:{label:"Paslaugos"},render:n=>{const[a,d]=t.useState(!1);return e.jsx(o,{...n,expanded:a,onClick:()=>d(!a),showDropdown:!1})}},c={args:{label:"Hover State",submenuId:"menu-hover"},render:n=>e.jsx(o,{...n,sx:{backgroundColor:b["surface-sunken"],"& .MuiTypography-root":{color:b["text-link-hover"]},"& svg":{fill:b["text-link-hover"]}}})},i={args:{label:"Focus State",submenuId:"menu-focus"},render:n=>{const a=t.useRef(null);return t.useEffect(()=>{a.current?.focus()},[]),e.jsx(r,{sx:{padding:s["space-8"]},children:e.jsx(o,{...n,ref:a})})}},p={args:{label:"Open State",submenuId:"menu-open"},render:n=>e.jsxs("div",{children:[e.jsx(o,{...n,expanded:!0}),e.jsx(r,{id:n.submenuId,sx:{padding:s["space-12"]},children:"Submenu is visible"})]})},x={args:{label:"Current State",submenuId:"menu-current"},render:n=>e.jsx(o,{...n,current:!0})},m={args:{label:"Navigation Item",submenuId:"paslaugos-submenu"},render:()=>{const[n,a]=t.useState(null),[d,g]=t.useState(1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:s["space-4"]},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"row",gap:s["space-16"],padding:`0 ${s["space-8"]}`},children:[e.jsx(o,{label:"Pradžia",submenuId:"start-menu",current:d===0,expanded:n===0,showDropdown:!1,onClick:()=>{g(0),a(null)}}),e.jsx(o,{label:"Naujienos",current:d===1,submenuId:"news-menu",expanded:n===1,onClick:()=>{g(1),a(n===1?null:1)}}),e.jsx(o,{label:"Apie mus",current:d===2,submenuId:"about-menu",expanded:n===2,onClick:()=>{g(2),a(n===2?null:2)}})]}),n===1&&e.jsxs(r,{id:"news-menu",sx:{display:"flex",flexDirection:"column"},children:[e.jsx(r,{sx:{padding:s["space-12"]},children:"Naujausi straipsniai"}),e.jsx(r,{sx:{padding:s["space-12"]},children:"Archyvas"})]}),n===2&&e.jsxs(r,{id:"about-menu",sx:{display:"flex",flexDirection:"column"},children:[e.jsx(r,{sx:{padding:s["space-12"]},children:"Apie organizaciją"}),e.jsx(r,{sx:{padding:s["space-12"]},children:"Kontaktai"}),e.jsx(r,{sx:{padding:s["space-12"]},children:"Dažnai užduodami klausimai"})]})]})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Paslaugos',
    submenuId: 'paslaugos-submenu'
  },
  render: args => {
    const [expanded, setExpanded] = React.useState(false);
    return <div>
        <HeaderNavItem {...args} expanded={expanded} onClick={() => setExpanded(!expanded)} />
        {expanded && <Box id={args.submenuId} sx={{
        padding: spacingRoleBasedTokens['space-12']
      }}>
            Submenu content would appear here
          </Box>}
      </div>;
  }
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Paslaugos'
  },
  render: args => {
    const [expanded, setExpanded] = React.useState(false);
    return <HeaderNavItem {...args} expanded={expanded} onClick={() => setExpanded(!expanded)} showDropdown={false} />;
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Hover State',
    submenuId: 'menu-hover'
  },
  render: args => <HeaderNavItem {...args} sx={{
    backgroundColor: colorTokens['surface-sunken'],
    '& .MuiTypography-root': {
      color: colorTokens['text-link-hover']
    },
    '& svg': {
      fill: colorTokens['text-link-hover']
    }
  }} />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Focus State',
    submenuId: 'menu-focus'
  },
  render: args => {
    const ref = React.useRef<HTMLButtonElement>(null);
    React.useEffect(() => {
      ref.current?.focus();
    }, []);
    return <Box sx={{
      padding: spacingRoleBasedTokens['space-8']
    }}>
        <HeaderNavItem {...args} ref={ref} />
      </Box>;
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Open State',
    submenuId: 'menu-open'
  },
  render: args => <div>
      <HeaderNavItem {...args} expanded />
      <Box id={args.submenuId} sx={{
      padding: spacingRoleBasedTokens['space-12']
    }}>
        Submenu is visible
      </Box>
    </div>
}`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Current State',
    submenuId: 'menu-current'
  },
  render: args => <HeaderNavItem {...args} current />
}`,...x.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Navigation Item',
    submenuId: 'paslaugos-submenu'
  },
  render: () => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);
    const [currentIndex, setCurrentIndex] = React.useState(1);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: spacingRoleBasedTokens['space-4']
    }}>
        <div style={{
        display: 'flex',
        flexDirection: 'row',
        gap: spacingRoleBasedTokens['space-16'],
        padding: \`0 \${spacingRoleBasedTokens['space-8']}\`
      }}>
          <HeaderNavItem label='Pradžia' submenuId='start-menu' current={currentIndex === 0} expanded={openIndex === 0} showDropdown={false} onClick={() => {
          setCurrentIndex(0);
          setOpenIndex(null);
        }} />
          <HeaderNavItem label='Naujienos' current={currentIndex === 1} submenuId='news-menu' expanded={openIndex === 1} onClick={() => {
          setCurrentIndex(1);
          setOpenIndex(openIndex === 1 ? null : 1);
        }} />
          <HeaderNavItem label='Apie mus' current={currentIndex === 2} submenuId='about-menu' expanded={openIndex === 2} onClick={() => {
          setCurrentIndex(2);
          setOpenIndex(openIndex === 2 ? null : 2);
        }} />
        </div>

        {openIndex === 1 && <Box id='news-menu' sx={{
        display: 'flex',
        flexDirection: 'column'
      }}>
            <Box sx={{
          padding: spacingRoleBasedTokens['space-12']
        }}>
              Naujausi straipsniai
            </Box>
            <Box sx={{
          padding: spacingRoleBasedTokens['space-12']
        }}>Archyvas</Box>
          </Box>}
        {openIndex === 2 && <Box id='about-menu' sx={{
        display: 'flex',
        flexDirection: 'column'
      }}>
            <Box sx={{
          padding: spacingRoleBasedTokens['space-12']
        }}>
              Apie organizaciją
            </Box>
            <Box sx={{
          padding: spacingRoleBasedTokens['space-12']
        }}>Kontaktai</Box>
            <Box sx={{
          padding: spacingRoleBasedTokens['space-12']
        }}>
              Dažnai užduodami klausimai
            </Box>
          </Box>}
      </div>;
  }
}`,...m.parameters?.docs?.source}}};const H=["Default","WithoutDropdown","Hover","Focus","Open","CurrentState","MultipleItems"];export{x as CurrentState,u as Default,i as Focus,c as Hover,m as MultipleItems,p as Open,l as WithoutDropdown,H as __namedExportsOrder,D as default};
//# sourceMappingURL=HeaderNavItem.stories-C1OMUexu.js.map
