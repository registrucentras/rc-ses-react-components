import{j as e,l as k}from"./iframe-C5R3U-8B.js";import{R as s}from"./index-zbdL5UlV.js";import{F as w}from"./FieldPreview-CWTqMLKG.js";import{F as j}from"./FieldView-3R9NxlAh.js";import{F as C}from"./Fields-B-R3YQ5e.js";import{P as a}from"./PreviewTitle-C9Y1A36x.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./useTheme-V0wUaFY2.js";import"./index-CS3GON2n.js";import"./getThemeProps-3GnsVDIp.js";import"./Button-C2iMcqxo.js";import"./memoTheme-AOs7G4vv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./useForkRef-EO7EpDhD.js";import"./CircularProgress-B6Z9mjEW.js";import"./Box-DMecdq0k.js";import"./Alert-Ba89SVHq.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./createSvgIcon-CQApf_ap.js";import"./Close-0MwBGcKJ.js";import"./IconButton-Q1U2kWef.js";import"./Paper-CdZ38tG2.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,i="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.",n=["grey","info","success","warning","error"],ie={title:"Molecules/Alert",component:s,tags:["autodocs"],argTypes:{severity:{options:n,control:{type:"select"}},variant:{options:["outlined","filled","standard"],control:{type:"select"}},showIcon:{control:"boolean"},showAction:{control:"boolean"},showClose:{control:"boolean"},actionLabel:{control:"text"}}},d={render:r=>e.jsxs(C,{children:[e.jsx(j,{children:e.jsx(s,{...r})}),e.jsxs(w,{children:[e.jsx(a,{children:"State previews"}),n.map(t=>e.jsx(s,{severity:t,sx:{mb:1},children:i},t))]})]}),args:{children:i,severity:"info",actionLabel:"Veiksmas",onActionClick:o(),onClose:o()}},l=r=>e.jsx(e.Fragment,{children:n.map(t=>e.jsx(s,{...r,severity:t,sx:{mb:1},children:i},t))}),p={render:l,args:{variant:"outlined"}},u={render:()=>e.jsx("div",{style:{width:560,maxWidth:"100%"},children:n.map(r=>e.jsxs(s,{severity:r,actionLabel:"Veiksmas",onActionClick:()=>{},onClose:()=>{},sx:{mb:2},children:["Pranešimo tekstas pirmoje eilutėje.",e.jsx("br",{}),"Papildomas paaiškinimas antroje eilutėje.",e.jsx("br",{}),"Trečia eilutė leidžia patikrinti viršutinį ikonos lygiavimą."]},r))})},v={render:l,args:{variant:"filled"}},h={render:l,args:{variant:"standard"}},x={render:l,args:{actionLabel:"Veiksmas",onActionClick:o(),onClose:o()}},f={render:l},y={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{children:"showIcon = false"}),n.map(r=>e.jsx(s,{severity:r,showIcon:!1,sx:{mb:1},children:i},r)),e.jsx(a,{children:"action only (showClose = false)"}),n.map(r=>e.jsx(s,{severity:r,actionLabel:"Veiksmas",onActionClick:o(),onClose:o(),showClose:!1,sx:{mb:1},children:i},r)),e.jsx(a,{children:"close only (showAction = false)"}),n.map(r=>e.jsx(s,{severity:r,actionLabel:"Veiksmas",onActionClick:o(),onClose:o(),showAction:!1,sx:{mb:1},children:i},r))]})};function T(){const[r,t]=k.useState([...n]);return e.jsx(e.Fragment,{children:r.map(m=>e.jsx(s,{severity:m,actionLabel:"Veiksmas",onActionClick:()=>console.log(`${m} alert action clicked`),onClose:()=>t(A=>A.filter(S=>S!==m)),sx:{mb:1},children:i},m))})}const b={render:()=>e.jsx(T,{})},g={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{children:"container (default maxWidth)"}),n.map(r=>e.jsx(s,{severity:r,container:!0,sx:{mb:1},children:i},r)),e.jsx(a,{children:'container with maxWidth="sm"'}),n.map(r=>e.jsx(s,{severity:r,container:{maxWidth:"sm"},sx:{mb:1},children:i},r))]})},c={render:()=>e.jsx("div",{style:{"--rc-color-status-info-bg":"#fff3d6","--rc-color-status-info-border":"#805500","--rc-color-status-info-icon":"#805500","--rc-color-status-info-text":"#463000"},children:e.jsx(s,{severity:"info",children:"Scoped information alert"})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesAlert {...args} />
      </FieldView>
      <FieldPreview>
        <PreviewTitle>State previews</PreviewTitle>
        {severities.map(severity => <RcSesAlert key={severity} severity={severity} sx={{
        mb: 1
      }}>
            {lorem}
          </RcSesAlert>)}
      </FieldPreview>
    </Fields>,
  args: {
    children: lorem,
    severity: 'info',
    actionLabel: 'Veiksmas',
    onActionClick: fn(),
    onClose: fn()
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    variant: 'outlined'
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 560,
    maxWidth: '100%'
  }}>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} actionLabel='Veiksmas' onActionClick={() => undefined} onClose={() => undefined} sx={{
      mb: 2
    }}>
          Pranešimo tekstas pirmoje eilutėje.
          <br />
          Papildomas paaiškinimas antroje eilutėje.
          <br />
          Trečia eilutė leidžia patikrinti viršutinį ikonos lygiavimą.
        </RcSesAlert>)}
    </div>
}`,...u.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    variant: 'filled'
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    variant: 'standard'
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    actionLabel: 'Veiksmas',
    onActionClick: fn(),
    onClose: fn()
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: renderVariants
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <PreviewTitle>showIcon = false</PreviewTitle>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} showIcon={false} sx={{
      mb: 1
    }}>
          {lorem}
        </RcSesAlert>)}

      <PreviewTitle>action only (showClose = false)</PreviewTitle>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} actionLabel='Veiksmas' onActionClick={fn()} onClose={fn()} showClose={false} sx={{
      mb: 1
    }}>
          {lorem}
        </RcSesAlert>)}

      <PreviewTitle>close only (showAction = false)</PreviewTitle>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} actionLabel='Veiksmas' onActionClick={fn()} onClose={fn()} showAction={false} sx={{
      mb: 1
    }}>
          {lorem}
        </RcSesAlert>)}
    </>
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <DismissibleTemplate />
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <PreviewTitle>container (default maxWidth)</PreviewTitle>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} container sx={{
      mb: 1
    }}>
          {lorem}
        </RcSesAlert>)}

      <PreviewTitle>container with maxWidth=&quot;sm&quot;</PreviewTitle>
      {severities.map(severity => <RcSesAlert key={severity} severity={severity} container={{
      maxWidth: 'sm'
    }} sx={{
      mb: 1
    }}>
          {lorem}
        </RcSesAlert>)}
    </>
}`,...g.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    '--rc-color-status-info-bg': '#fff3d6',
    '--rc-color-status-info-border': '#805500',
    '--rc-color-status-info-icon': '#805500',
    '--rc-color-status-info-text': '#463000'
  } as React.CSSProperties}>
      <RcSesAlert severity='info'>Scoped information alert</RcSesAlert>
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Semantic status tokens can be scoped by the consuming application.",...c.parameters?.docs?.description}}};const oe=["Main","Outlined","Multiline","Filled","Standard","WithActionAndClose","WithoutActionAndClose","Toggles","Dismissible","WithContainer","TokenOverrides"];export{b as Dismissible,v as Filled,d as Main,u as Multiline,p as Outlined,h as Standard,y as Toggles,c as TokenOverrides,x as WithActionAndClose,g as WithContainer,f as WithoutActionAndClose,oe as __namedExportsOrder,ie as default};
//# sourceMappingURL=Alert.stories-CtmI8LnD.js.map
