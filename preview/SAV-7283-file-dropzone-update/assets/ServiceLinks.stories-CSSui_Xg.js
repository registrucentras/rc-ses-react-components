import{j as e,ak as u}from"./iframe-CUH4-vPc.js";import{R as h}from"./index-nvT3NVQK.js";import{R as g,b as k,a as b}from"./index-qwoUnLA5.js";import{R as f}from"./index-BIGokkJ3.js";import{R as c}from"./index-DC7q4LId.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1OUc21L_.js";import"./CircularProgress-CaGJelDB.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./Button-XHq9wHMG.js";import"./ButtonBase-Cc90dGkI.js";import"./useTheme-KGzLz_j5.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./Box-BcG2932j.js";import"./Stack-DNyeGmI8.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";import"./getThemeProps-Dghs2kSw.js";import"./index-2GBWsNjB.js";import"./Typography-crAqGmWf.js";import"./Skeleton-DDWuXpzB.js";import"./Divider-QZD9caeB.js";import"./dividerClasses-BusXqZ0M.js";const s=[{label:"Juridinių asmenų registro (JAR) išrašas",href:"#jar"},{label:"Juridinio asmens steigimas",href:"#steigimas"},{label:"Dalyvių sąrašo teikimas (JADIS)",href:"#jadis"},{label:"Įmonių ir organizacijų dokumentų kopijos",href:"#kopijos"}],U={title:"Organisms/ServiceLinks",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"ServiceLinks is a standalone, vertical list of navigational service links, each row pairing a label with a trailing arrow. It carries no card shell of its own and is intended to be placed inside a CardShell content, could be together with a CardHeader and CardFooter."}},viewport:{options:{mobile375:{name:"Mobile 375",styles:{height:"900px",width:"375px"}},tablet768:{name:"Tablet 768",styles:{height:"900px",width:"768px"}}}}},argTypes:{items:{control:!1},dividers:{control:"boolean"},isLoading:{control:"boolean"},skeletonCount:{control:"number"},linkComponent:{control:!1},testIds:{control:!1}}},o={args:{items:s,dividers:!0}},n={args:{items:s,dividers:!1}},i={args:{items:[...s.slice(0,3),{label:"Netrukus (neaktyvus)",disabled:!0}],dividers:!0}},d={args:{items:[],isLoading:!0,skeletonCount:4}},r={args:{items:[{label:"Vidinė nuoroda",href:"#internal"},{label:"Išorinė nuoroda (naujame lange)",href:"https://example.com",target:"_blank"}],dividers:!0}},a={args:{items:s,dividers:!0,linkComponent:({href:l,children:m,...p})=>e.jsx("a",{href:l,...p,"data-router-link":!0,children:m})}},t={render:l=>e.jsx(g,{theme:"brand",borderless:!0,header:e.jsx(b,{icon:e.jsx(f,{Icon:u,variant:"solid"}),title:"Įmonėms ir organizacijoms",titleVariant:"card-title"}),footer:e.jsx(k,{align:"start",children:e.jsx(h,{variant:"contained",color:"primary",children:"Žiūrėti visas"})}),children:e.jsx(c,{...l})}),args:{items:s,dividers:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: baseItems,
    dividers: true
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    items: baseItems,
    dividers: false
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    items: [...baseItems.slice(0, 3), {
      label: 'Netrukus (neaktyvus)',
      disabled: true
    }],
    dividers: true
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
    isLoading: true,
    skeletonCount: 4
  }
}`,...d.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Vidinė nuoroda',
      href: '#internal'
    }, {
      label: 'Išorinė nuoroda (naujame lange)',
      href: 'https://example.com',
      target: '_blank'
    }],
    dividers: true
  }
}`,...r.parameters?.docs?.source},description:{story:"Items with `target='_blank'` open in a new tab. The shell automatically\nadds `rel='noopener noreferrer'` on those rows for safety; other rows get\nno `rel` attribute.",...r.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    items: baseItems,
    dividers: true,
    linkComponent: ({
      href,
      children,
      ...rest
    }: React.ComponentProps<'a'>) =>
    // Stand-in for a router \`Link\`; a real adapter would forward \`href\`
    // as \`to\`, e.g. \`<RouterLink to={href!} {...rest}>{children}</RouterLink>\`.
    <a href={href} {...rest} data-router-link>
        {children}
      </a>
  }
}`,...a.parameters?.docs?.source},description:{story:"Passing a `linkComponent` renders every navigable row through it. The shell\nforwards `href`, `onClick`, and (when the item sets `target='_blank'`) also\n`target` and `rel='noopener noreferrer'`. Adapt a router `Link` with a\none-line wrapper — as long as it renders a real `<a>` underneath,\nmiddle-click and \"open in new tab\" keep working.",...a.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: RcSesServiceLinksProps) => <RcSesCardShell theme='brand' borderless header={<RcSesTitleBlock icon={<RcSesIconWithSquareBackground Icon={BriefcaseIcon} variant='solid' />} title='Įmonėms ir organizacijoms' titleVariant='card-title' />} footer={<RcSesCardFooter align='start'>
          <RcSesButton variant='contained' color='primary'>
            Žiūrėti visas
          </RcSesButton>
        </RcSesCardFooter>}>
      <RcSesServiceLinks {...args} />
    </RcSesCardShell>,
  args: {
    items: baseItems,
    dividers: true
  }
}`,...t.parameters?.docs?.source},description:{story:`The intended composition: ServiceLinks placed inside a CardShell as the
content slot, framed by a CardHeader and a CardFooter.`,...t.parameters?.docs?.description}}};const X=["Default","WithoutDividers","WithDisabledItem","Loading","ExternalLinks","WithRouterLink","InsideCardShell"];export{o as Default,r as ExternalLinks,t as InsideCardShell,d as Loading,i as WithDisabledItem,a as WithRouterLink,n as WithoutDividers,X as __namedExportsOrder,U as default};
//# sourceMappingURL=ServiceLinks.stories-CSSui_Xg.js.map
