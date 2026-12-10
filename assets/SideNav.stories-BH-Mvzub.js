import{j as e,l as u,t as f}from"./iframe-C5R3U-8B.js";import{R as n}from"./SideNavLayout-Cb9_4Oz1.js";import{F as l}from"./FieldView-3R9NxlAh.js";import{B as v}from"./Box-DMecdq0k.js";import{T as d}from"./Typography-CgcmE32-.js";import"./preload-helper-PPVm8Dsz.js";import"./normalizeSx-D6lPFjTb.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./memoTheme-AOs7G4vv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";const s=[{id:"family",label:"Aš ir mano šeima",count:4},{id:"documents",label:"Dokumentai apie gyventoją",count:2},{id:"signature",label:"Elektroninis parašas",count:1},{id:"residence",label:"Gyvenamosios vietos deklaravimas",count:7},{id:"authorizations",label:"Įgaliojimai",count:6},{id:"marriage",label:"Santuoka ir skyrybos",count:7}],h=[...s,{id:"spatial",label:"Erdviniai duomenys",count:13},{id:"forests",label:"Miškai",count:14},{id:"mortgage",label:"Hipoteka ir įkeitimai",count:8},{id:"value",label:"Turto vertė ir sandorių duomenys",count:12},{id:"addresses",label:"Adresai",count:3},{id:"contracts",label:"Nekilnojamojo turto sutartys",count:12}],g=320;function c({items:o=s}){return e.jsx(e.Fragment,{children:o.map(t=>e.jsxs(v,{id:t.id,sx:{height:`${g}px`,borderBottom:"1px dashed #dce0e5",paddingTop:"1rem",scrollMarginTop:"var(--rc-ses-sidenav-scroll-offset, 0px)"},children:[e.jsx(d,{variant:"h3",sx:{fontSize:"1.25rem",fontWeight:f["font-weight-semibold"]},children:t.label}),e.jsxs(d,{sx:{color:"#6b747f"},children:[t.count," paslaugos šioje temoje."]})]},t.id))})}const A={title:"Organisms/SideNav",component:n,tags:["autodocs"],parameters:{docs:{description:{component:"RcSesSideNavLayout is the only supported way to use this component - it lays out the sticky nav column (a topic list on desktop, a horizontally scrollable pill bar on mobile) alongside its section children, which is what guarantees the desktop sticky behavior works. By default (no `activeItemId`) it tracks scroll position itself and scrolls the page on click - pass `activeItemId`/`onItemClick` to take full control instead. See `WithScrollSpy` for the default, self-contained behavior; `Main` demonstrates the fully-controlled mode, which is why it wires the state itself. `overflow` decides what happens when there are more topics than fit the screen - see `WithScrollOverflow`. Scrolling to a section on click already clears both the page header (`offset`) and the mobile pill bar; sections scrolled to any other way should set `scrollMarginTop` to `var(--rc-ses-sidenav-scroll-offset)`, which the layout keeps up to date on the element wrapping them."}}}};function w({activeItemId:o,...t}){const[m,p]=u.useState(o??s[0].id);return e.jsx(n,{...t,activeItemId:m,onItemClick:p})}const i={render:o=>e.jsx(l,{children:e.jsx(w,{...o,children:e.jsx(c,{})})}),args:{items:s,title:"Temos"}},r={render:()=>e.jsx(l,{children:e.jsx(n,{items:s,title:"Temos",children:e.jsx(c,{})})}),parameters:{docs:{description:{story:"The default, uncontrolled mode: no `activeItemId`/`onItemClick` passed, so the nav tracks scroll position itself and scrolls to a section when its topic is clicked."}}}},a={render:()=>e.jsx(l,{children:e.jsx(n,{items:h,title:"Temos",overflow:"scroll",children:e.jsx(c,{items:h})})}),parameters:{docs:{description:{story:"`overflow='scroll'` caps the desktop list to the viewport (minus `offset`) and scrolls it inside itself, so a long topic list no longer runs off the bottom of the screen. As the scroll-spy moves the active topic past either edge of that list, the list scrolls just far enough to keep it visible - smoothly, unless the user prefers reduced motion. The default, `overflow='fit'`, lets the list grow as tall as it needs to."}}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <FieldView>
      <ControlledDemo {...args}>
        <Sections />
      </ControlledDemo>
    </FieldView>,
  args: {
    items: ITEMS,
    title: 'Temos'
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <FieldView>
      {/* The real page scrolls the window (as in the confirmed design), so this demo
          does too, rather than nesting its own scroll container. */}
      <RcSesSideNavLayout items={ITEMS} title='Temos'>
        <Sections />
      </RcSesSideNavLayout>
    </FieldView>,
  parameters: {
    docs: {
      description: {
        story: 'The default, uncontrolled mode: no \`activeItemId\`/\`onItemClick\` passed, so the nav tracks scroll position itself and scrolls to a section when its topic is clicked.'
      }
    }
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  // Only visible at a real viewport height: the visual baseline is a fullPage
  // capture, which stretches the viewport to the whole page and so leaves the
  // 100vh cap with nothing to cut off.
  render: () => <FieldView>
      <RcSesSideNavLayout items={MANY_ITEMS} title='Temos' overflow='scroll'>
        <Sections items={MANY_ITEMS} />
      </RcSesSideNavLayout>
    </FieldView>,
  parameters: {
    docs: {
      description: {
        story: "\`overflow='scroll'\` caps the desktop list to the viewport (minus \`offset\`) and scrolls it inside itself, so a long topic list no longer runs off the bottom of the screen. As the scroll-spy moves the active topic past either edge of that list, the list scrolls just far enough to keep it visible - smoothly, unless the user prefers reduced motion. The default, \`overflow='fit'\`, lets the list grow as tall as it needs to."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const C=["Main","WithScrollSpy","WithScrollOverflow"];export{i as Main,a as WithScrollOverflow,r as WithScrollSpy,C as __namedExportsOrder,A as default};
//# sourceMappingURL=SideNav.stories-BH-Mvzub.js.map
