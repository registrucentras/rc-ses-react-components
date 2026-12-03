import{j as e,l as w}from"./iframe-n2vPyUzo.js";import{R as s}from"./index-BGcMpHHy.js";import{F as A}from"./FieldPreview-BQkzQfDH.js";import{F as C}from"./FieldView-CWifnVrT.js";import{F as k}from"./Fields-C8-a6t4L.js";import{P as a}from"./PreviewTitle-DTL9LoyI.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DH35m_2z.js";import"./index-DJKSx1Vu.js";import"./Box-h0rCmDfi.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Alert-8nBcLxDk.js";import"./memoTheme-Bfbut7aC.js";import"./useSlot-COHLu-XJ.js";import"./mergeSlotProps-CYmb_HAJ.js";import"./useForkRef-B8qRXbJ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./createSvgIcon-Dd9UcLnI.js";import"./utils-CDc0CroC.js";import"./Close-CmBzp2l8.js";import"./IconButton-CRVLvzK-.js";import"./ButtonBase-Rr_RSrtH.js";import"./useTheme-BGNUUHmH.js";import"./useTimeout-D_05hC_X.js";import"./useReducedMotion-CsMIv_nI.js";import"./CircularProgress-Dir6HUuk.js";import"./Paper-BG7-YQ3i.js";import"./Button-Cue78FUJ.js";const{fn:t}=__STORYBOOK_MODULE_TEST__,n="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.",o=["grey","info","success","warning","error"],re={title:"Molecules/Alert",component:s,tags:["autodocs"],argTypes:{severity:{options:o,control:{type:"select"}},variant:{options:["outlined","filled","standard"],control:{type:"select"}},showIcon:{control:"boolean"},showAction:{control:"boolean"},showClose:{control:"boolean"},actionLabel:{control:"text"}}},d={render:r=>e.jsxs(k,{children:[e.jsx(C,{children:e.jsx(s,{...r})}),e.jsxs(A,{children:[e.jsx(a,{children:"State previews"}),o.map(i=>e.jsx(s,{severity:i,sx:{mb:1},children:n},i))]})]}),args:{children:n,severity:"info",actionLabel:"Veiksmas",onActionClick:t(),onClose:t()}},l=r=>e.jsx(e.Fragment,{children:o.map(i=>e.jsx(s,{...r,severity:i,sx:{mb:1},children:n},i))}),p={render:l,args:{variant:"outlined"}},u={render:l,args:{variant:"filled"}},v={render:l,args:{variant:"standard"}},h={render:l,args:{actionLabel:"Veiksmas",onActionClick:t(),onClose:t()}},f={render:l},x={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{children:"showIcon = false"}),o.map(r=>e.jsx(s,{severity:r,showIcon:!1,sx:{mb:1},children:n},r)),e.jsx(a,{children:"action only (showClose = false)"}),o.map(r=>e.jsx(s,{severity:r,actionLabel:"Veiksmas",onActionClick:t(),onClose:t(),showClose:!1,sx:{mb:1},children:n},r)),e.jsx(a,{children:"close only (showAction = false)"}),o.map(r=>e.jsx(s,{severity:r,actionLabel:"Veiksmas",onActionClick:t(),onClose:t(),showAction:!1,sx:{mb:1},children:n},r))]})};function j(){const[r,i]=w.useState([...o]);return e.jsx(e.Fragment,{children:r.map(m=>e.jsx(s,{severity:m,actionLabel:"Veiksmas",onActionClick:()=>console.log(`${m} alert action clicked`),onClose:()=>i(g=>g.filter(S=>S!==m)),sx:{mb:1},children:n},m))})}const y={render:()=>e.jsx(j,{})},b={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(a,{children:"container (default maxWidth)"}),o.map(r=>e.jsx(s,{severity:r,container:!0,sx:{mb:1},children:n},r)),e.jsx(a,{children:'container with maxWidth="sm"'}),o.map(r=>e.jsx(s,{severity:r,container:{maxWidth:"sm"},sx:{mb:1},children:n},r))]})},c={render:()=>e.jsx("div",{style:{"--rc-color-status-info-bg":"#fff3d6","--rc-color-status-info-border":"#805500","--rc-color-status-info-icon":"#805500","--rc-color-status-info-text":"#463000"},children:e.jsx(s,{severity:"info",children:"Scoped information alert"})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
  render: renderVariants,
  args: {
    variant: 'filled'
  }
}`,...u.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    variant: 'standard'
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: renderVariants,
  args: {
    actionLabel: 'Veiksmas',
    onActionClick: fn(),
    onClose: fn()
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: renderVariants
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <DismissibleTemplate />
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    '--rc-color-status-info-bg': '#fff3d6',
    '--rc-color-status-info-border': '#805500',
    '--rc-color-status-info-icon': '#805500',
    '--rc-color-status-info-text': '#463000'
  } as React.CSSProperties}>
      <RcSesAlert severity='info'>Scoped information alert</RcSesAlert>
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Semantic status tokens can be scoped by the consuming application.",...c.parameters?.docs?.description}}};const se=["Main","Outlined","Filled","Standard","WithActionAndClose","WithoutActionAndClose","Toggles","Dismissible","WithContainer","TokenOverrides"];export{y as Dismissible,u as Filled,d as Main,p as Outlined,v as Standard,x as Toggles,c as TokenOverrides,h as WithActionAndClose,b as WithContainer,f as WithoutActionAndClose,se as __namedExportsOrder,re as default};
//# sourceMappingURL=Alert.stories-BEtSD_iZ.js.map
