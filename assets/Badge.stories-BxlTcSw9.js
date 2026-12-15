import{j as e,l as v,t as f,C as j,m as C}from"./iframe-Diupao9N.js";import{R as n}from"./index-DeFBtjHh.js";import{F as b}from"./FieldPreview-X1BtqEvP.js";import{F as o}from"./FieldView-C8VQfb3V.js";import{F as h}from"./Fields-dG9fCn8p.js";import{P as r}from"./PreviewTitle-CsbOM4yv.js";import{B as a}from"./Box-BbTTeYUQ.js";import{T as m}from"./Typography-syu3tIvK.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DXgFWor0.js";import"./index-HU0cjN5b.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./memoTheme-BFjb_Pzh.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const u=["neutral","success","warning","error","info","brand"],F=["small","regular"],G={title:"Atoms/Badge",component:n,tags:["autodocs"]},l={render:s=>e.jsx(h,{children:e.jsx(o,{children:e.jsx(n,{...s})})}),args:{label:"Dabartinė",variant:"success",size:"regular",showIcon:!0,showClose:!1}},w=[{key:"icon",label:"Icon",showIcon:!0,showClose:!1},{key:"close",label:"Close",showIcon:!1,showClose:!0},{key:"both",label:"Icon + Close",showIcon:!0,showClose:!0},{key:"plain",label:"Plain",showIcon:!1,showClose:!1}],t={render:()=>e.jsxs(e.Fragment,{children:[e.jsx(r,{children:"6 types × 2 sizes × show icon × show close = 48 variants"}),e.jsxs(a,{sx:{display:"grid",gridTemplateColumns:"90px 70px repeat(4, 1fr)",rowGap:1.5,columnGap:2,alignItems:"center",maxWidth:720},children:[e.jsx(a,{}),e.jsx(a,{}),w.map(s=>e.jsx(m,{align:"center",variant:"body2",sx:{color:"text.secondary"},children:s.label},s.key)),u.map(s=>F.map((g,y)=>e.jsxs(v.Fragment,{children:[y===0&&e.jsx(m,{variant:"body2",sx:{fontWeight:f["font-weight-semibold"],gridRow:"span 2"},children:s}),e.jsx(m,{variant:"body2",sx:{color:"text.secondary"},children:g}),w.map(i=>e.jsx(a,{sx:{display:"flex",justifyContent:"center"},children:e.jsx(n,{label:"Label",variant:s,size:g,showIcon:i.showIcon,showClose:i.showClose,onClose:i.showClose?()=>{}:void 0})},i.key))]},`${s}-${g}`)))]})]})},c={render:()=>e.jsxs(h,{children:[e.jsxs(o,{children:[e.jsx(r,{children:"With custom icon (Clock)"}),e.jsx(a,{sx:{display:"flex",gap:2,flexWrap:"wrap"},children:u.map(s=>e.jsx(n,{label:s,variant:s,size:"regular",icon:e.jsx(j,{})},s))})]}),e.jsxs(b,{children:[e.jsx(r,{children:"With custom icon (Check)"}),e.jsx(a,{sx:{display:"flex",gap:2,flexWrap:"wrap"},children:u.map(s=>e.jsx(n,{label:s,variant:s,size:"regular",icon:e.jsx(C,{})},s))})]})]})},d={render:()=>e.jsx(h,{children:e.jsxs(o,{children:[e.jsx(r,{children:"error-count: 26×26px Round with Label"}),e.jsx(a,{sx:{display:"flex",gap:2,flexWrap:"wrap"},children:e.jsx(n,{label:"9+",variant:"error-count",size:"small"})})]})})},p={render:()=>e.jsxs(h,{children:[e.jsxs(o,{children:[e.jsx(r,{children:"truncated in a constrained container (hover/focus for full text)"}),e.jsx(a,{sx:{maxWidth:160},children:e.jsx(n,{label:"Labai ilgas būsenos pavadinimas, kuris netelpa",variant:"info",size:"regular",showClose:!0,onClose:()=>{}})})]}),e.jsxs(b,{children:[e.jsx(r,{children:"grows freely when space allows"}),e.jsx(n,{label:"Labai ilgas būsenos pavadinimas, kuris netelpa",variant:"info",size:"regular"})]})]})},x={render:()=>e.jsx(o,{children:e.jsxs(m,{variant:"body1",component:"p",children:["Įrašo būsena: ",e.jsx(n,{label:"Dabartinė",variant:"success",size:"small"})," ","greta teksto eilutėje."]})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesBadge {...args} />
      </FieldView>
    </Fields>,
  args: {
    label: 'Dabartinė',
    variant: 'success',
    size: 'regular',
    showIcon: true,
    showClose: false
  }
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <PreviewTitle>
        6 types × 2 sizes × show icon × show close = 48 variants
      </PreviewTitle>
      <Box sx={{
      display: 'grid',
      gridTemplateColumns: '90px 70px repeat(4, 1fr)',
      rowGap: 1.5,
      columnGap: 2,
      alignItems: 'center',
      maxWidth: 720
    }}>
        <Box />
        <Box />
        {combos.map(combo => <Typography key={combo.key} align='center' variant='body2' sx={{
        color: 'text.secondary'
      }}>
            {combo.label}
          </Typography>)}
        {variants.map(variant => sizes.map((size, sizeIndex) => <Fragment key={\`\${variant}-\${size}\`}>
              {sizeIndex === 0 && <Typography variant='body2' sx={{
          fontWeight: typographyTokens['font-weight-semibold'],
          gridRow: 'span 2'
        }}>
                  {variant}
                </Typography>}
              <Typography variant='body2' sx={{
          color: 'text.secondary'
        }}>
                {size}
              </Typography>
              {combos.map(combo => <Box key={combo.key} sx={{
          display: 'flex',
          justifyContent: 'center'
        }}>
                  <RcSesBadge label='Label' variant={variant} size={size} showIcon={combo.showIcon} showClose={combo.showClose} onClose={combo.showClose ? () => {} : undefined} />
                </Box>)}
            </Fragment>))}
      </Box>
    </>
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Fields>
      <FieldView>
        <PreviewTitle>With custom icon (Clock)</PreviewTitle>
        <Box sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap'
      }}>
          {variants.map(variant => <RcSesBadge key={variant} label={variant} variant={variant} size='regular' icon={<ClockIcon />} />)}
        </Box>
      </FieldView>
      <FieldPreview>
        <PreviewTitle>With custom icon (Check)</PreviewTitle>
        <Box sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap'
      }}>
          {variants.map(variant => <RcSesBadge key={variant} label={variant} variant={variant} size='regular' icon={<CheckIcon />} />)}
        </Box>
      </FieldPreview>
    </Fields>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Fields>
      <FieldView>
        <PreviewTitle>error-count: 26×26px Round with Label</PreviewTitle>
        <Box sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap'
      }}>
          <RcSesBadge label='9+' variant='error-count' size='small' />
        </Box>
      </FieldView>
    </Fields>
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Fields>
      <FieldView>
        <PreviewTitle>
          truncated in a constrained container (hover/focus for full text)
        </PreviewTitle>
        <Box sx={{
        maxWidth: 160
      }}>
          <RcSesBadge label='Labai ilgas būsenos pavadinimas, kuris netelpa' variant='info' size='regular' showClose onClose={() => {}} />
        </Box>
      </FieldView>
      <FieldPreview>
        <PreviewTitle>grows freely when space allows</PreviewTitle>
        <RcSesBadge label='Labai ilgas būsenos pavadinimas, kuris netelpa' variant='info' size='regular' />
      </FieldPreview>
    </Fields>
}`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <FieldView>
      <Typography variant='body1' component='p'>
        Įrašo būsena: <RcSesBadge label='Dabartinė' variant='success' size='small' />{' '}
        greta teksto eilutėje.
      </Typography>
    </FieldView>
}`,...x.parameters?.docs?.source}}};const $=["Main","AllCombinations","WithCustomIcon","ErrorCount","LongLabel","BaselineAlignment"];export{t as AllCombinations,x as BaselineAlignment,d as ErrorCount,p as LongLabel,l as Main,c as WithCustomIcon,$ as __namedExportsOrder,G as default};
//# sourceMappingURL=Badge.stories-BxlTcSw9.js.map
