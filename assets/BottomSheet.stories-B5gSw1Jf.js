import{j as e,l}from"./iframe-C5R3U-8B.js";import{R as v}from"./index-8lo5TyFh.js";import{R as c}from"./index-BzfnlUXg.js";import{T as A}from"./Typography-CgcmE32-.js";import{u as L}from"./index-CS3GON2n.js";import{L as C}from"./List-YxVu39LO.js";import{L as j,a as T}from"./ListItemText-Bx4PEuoP.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D5gNidxT.js";import"./CircularProgress-B6Z9mjEW.js";import"./memoTheme-AOs7G4vv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTranslation-DhrSLWuU.js";import"./index-CKJJQwnS.js";import"./Button-C2iMcqxo.js";import"./ButtonBase-B_K4jlCJ.js";import"./useTheme-V0wUaFY2.js";import"./useTimeout-6YnIwqbM.js";import"./useReducedMotion-fmdUZ850.js";import"./useForkRef-EO7EpDhD.js";import"./usePrefersReducedMotion-DXLr86f4.js";import"./Dialog-1wPiAJP2.js";import"./useSlot-DKrtZuH9.js";import"./mergeSlotProps-A5dmf43I.js";import"./Modal-BbSBiSXR.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-DNJdhxtS.js";import"./index-B859gwH-.js";import"./index-CN3VVkGX.js";import"./getReactElementRef-CLhPSJMk.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-g2OHnAT6.js";import"./Transition-Bfj3lP0I.js";import"./Paper-CdZ38tG2.js";import"./Box-DMecdq0k.js";import"./Slide-CrHSwHNM.js";import"./debounce-Be36O1Ab.js";import"./getThemeProps-3GnsVDIp.js";import"./listItemButtonClasses-DOfbY2LE.js";import"./listItemTextClasses-CbyehWdQ.js";const Ae={component:c,title:"Organisms/BottomSheet",parameters:{layout:"centered",docs:{description:{component:'A standalone sheet-as-modal, unrelated to RcSesDialog/RcSesModal: optional title, a free-form content slot, and up to two labeled action buttons. There is no desktop presentation - "inherits the Modal contract" only means scrim + focus trap + Esc while the sheet is open. See the Composition story for how a consumer decides when to show it versus rendering the same content inline.'}},viewport:{options:{mobile375:{name:"Mobile 375",styles:{height:"900px",width:"375px"}}}}},tags:["autodocs","no-snapshot"]},n=["Vilniaus padalinys","Kauno padalinys","Klaipėdos padalinys","Šiaulių padalinys","Panevėžio padalinys"];function p({branches:t,onSelect:r}){return e.jsx(C,{disablePadding:!0,children:t.map((o,s)=>e.jsx(j,{onClick:()=>r(o),children:e.jsx(T,{primary:o})},`${o}-${s}`))})}function d(t){const{longContent:r,...o}=t,[s,a]=l.useState(!1),i=r?[...n,...n,...n]:n;return e.jsxs(e.Fragment,{children:[e.jsx(v,{onClick:()=>a(!0),variant:"contained",children:"Pasirinkti padalinį"}),e.jsx(c,{title:"Pasirinkite padalinį",...o,open:s,onClose:()=>a(!1),children:e.jsx(p,{branches:i,onSelect:()=>a(!1)})})]})}const m={render:t=>e.jsx(d,{...t})},h={render:()=>e.jsx(c,{open:!0,onClose:()=>{},title:"Token bindings",primaryActionLabel:"Apply",secondaryActionLabel:"Cancel",children:e.jsx(A,{children:"Bottom sheet content"})}),parameters:{docs:{description:{story:"Sheet spacing, handle geometry, surface and heading-h3 typography follow the Figma shell using DS tokens. The upward shadow has no matching effect token. Action layout, dismissal and accessibility behavior are unchanged."}}}},u={render:()=>e.jsx("div",{style:{"--rc-color-border-default":"#0079ad","--rc-radius-modal":"1.5rem","--rc-space-16":"2rem"},children:e.jsx(c,{open:!0,onClose:()=>{},title:"Token overrides",disablePortal:!0,children:e.jsx(A,{children:"Scoped CSS tokens also reach the sheet with disablePortal."})})})},g={render:t=>e.jsx(d,{...t}),args:{primaryActionLabel:"Taikyti",secondaryActionLabel:"Atšaukti"},parameters:{docs:{description:{story:"Up to two labeled buttons - both optional, and independent of each other."}}}},y={render:t=>e.jsx(d,{...t,title:void 0}),parameters:{docs:{description:{story:"The header itself is optional: with no `title` and no `showBack`, only the handle and content render."}}}},b={render:t=>e.jsx(d,{...t}),args:{size:"md"},parameters:{docs:{description:{story:'`size="md"` caps and centers the sheet width instead of the `sm` full-bleed default - the consumer picks this based on where the sheet is used, the component never infers it from the viewport.'}}}},S={render:t=>e.jsx(d,{...t,longContent:!0}),parameters:{docs:{description:{story:"A long list scrolls inside the content slot; the handle, header and footer stay put."}}}},k={render:t=>e.jsx(d,{...t}),args:{disableBackdropClose:!0},parameters:{docs:{description:{story:"Tapping the backdrop no longer closes the sheet. Esc and the drag handle still do."}}}};function D(){const[t,r]=l.useState(!1),[o,s]=l.useState(null),a=()=>{r(!1),s(null)};return e.jsxs(e.Fragment,{children:[e.jsx(v,{onClick:()=>r(!0),variant:"contained",children:"Pasirinkti padalinį"}),e.jsx(c,{open:t,onClose:a,title:o||"Pasirinkite padalinį",showBack:!!o,onBack:()=>s(null),children:o?e.jsx(A,{variant:"body1",children:"Adresas, darbo laikas ir kontaktai."}):e.jsx(p,{branches:n,onSelect:s})})]})}const f={render:()=>e.jsx(D,{}),parameters:{docs:{description:{story:'`showBack` is for a multi-step sheet: selecting a branch drills into a detail step, and "Atgal" returns to the list without closing the sheet.'}}}};function P(){const t=L("(max-width:599.95px)"),[r,o]=l.useState(!1),[s,a]=l.useState(null);return t?e.jsxs(e.Fragment,{children:[e.jsx(v,{onClick:()=>o(!0),variant:"outlined",children:s??"Pasirinkti padalinį"}),e.jsx(c,{open:r,onClose:()=>o(!1),title:"Pasirinkite padalinį",children:e.jsx(p,{branches:n,onSelect:i=>{a(i),o(!1)}})})]}):e.jsx(C,{disablePadding:!0,sx:{width:360},children:n.map(i=>e.jsx(j,{selected:i===s,onClick:()=>a(i),children:e.jsx(T,{primary:i})},i))})}const w={render:()=>e.jsx(P,{}),tags:["!no-snapshot"],parameters:{docs:{description:{story:'How a consumer composes this: desktop renders the branch list inline (no overlay at all); resize below 600px and the same picker becomes a "Pasirinkti padalinį" trigger that opens the sheet. There is no desktop version of the sheet itself - the switch happens at the page-composition level, not inside the component.'}}}},x={render:()=>e.jsx(c,{open:!0,onClose:()=>{},title:"Pasirinkite padalinį",primaryActionLabel:"Taikyti",secondaryActionLabel:"Atšaukti",children:e.jsx(p,{branches:n,onSelect:()=>{}})}),tags:["viewport-375","!autodocs","!no-snapshot"],globals:{viewport:{value:"mobile375"}}},B={render:()=>e.jsx(c,{open:!0,onClose:()=>{},title:"Pasirinkite padalinį",primaryActionLabel:"Taikyti",primaryActionDisabled:!0,secondaryActionLabel:"Atšaukti",secondaryActionDisabled:!0,children:e.jsx(p,{branches:n,onSelect:()=>{}})}),tags:["viewport-375","!autodocs","!no-snapshot"],globals:{viewport:{value:"mobile375"}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} />
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <RcSesBottomSheet open onClose={() => undefined} title='Token bindings' primaryActionLabel='Apply' secondaryActionLabel='Cancel'>
      <Typography>Bottom sheet content</Typography>
    </RcSesBottomSheet>,
  parameters: {
    docs: {
      description: {
        story: 'Sheet spacing, handle geometry, surface and heading-h3 typography follow the Figma shell using DS tokens. The upward shadow has no matching effect token. Action layout, dismissal and accessibility behavior are unchanged.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    '--rc-color-border-default': '#0079ad',
    '--rc-radius-modal': '1.5rem',
    '--rc-space-16': '2rem'
  } as CSSProperties}>
      <RcSesBottomSheet open onClose={() => undefined} title='Token overrides' disablePortal>
        <Typography>
          Scoped CSS tokens also reach the sheet with disablePortal.
        </Typography>
      </RcSesBottomSheet>
    </div>
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} />,
  args: {
    primaryActionLabel: 'Taikyti',
    secondaryActionLabel: 'Atšaukti'
  },
  parameters: {
    docs: {
      description: {
        story: 'Up to two labeled buttons - both optional, and independent of each other.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} title={undefined} />,
  parameters: {
    docs: {
      description: {
        story: 'The header itself is optional: with no \`title\` and no \`showBack\`, only the handle and content render.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} />,
  args: {
    size: 'md'
  },
  parameters: {
    docs: {
      description: {
        story: '\`size="md"\` caps and centers the sheet width instead of the \`sm\` full-bleed ' + 'default - the consumer picks this based on where the sheet is used, the component ' + 'never infers it from the viewport.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} longContent />,
  parameters: {
    docs: {
      description: {
        story: 'A long list scrolls inside the content slot; the handle, header and footer stay put.'
      }
    }
  }
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <BottomSheetDemo {...args} />,
  args: {
    disableBackdropClose: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Tapping the backdrop no longer closes the sheet. Esc and the drag handle still do.'
      }
    }
  }
}`,...k.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <WithBackDemo />,
  parameters: {
    docs: {
      description: {
        story: '\`showBack\` is for a multi-step sheet: selecting a branch drills into a detail step, ' + 'and "Atgal" returns to the list without closing the sheet.'
      }
    }
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <CompositionDemo />,
  tags: ['!no-snapshot'],
  parameters: {
    docs: {
      description: {
        story: 'How a consumer composes this: desktop renders the branch list inline (no overlay ' + 'at all); resize below 600px and the same picker becomes a "Pasirinkti padalinį" ' + 'trigger that opens the sheet. There is no desktop version of the sheet itself - the ' + 'switch happens at the page-composition level, not inside the component.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <RcSesBottomSheet open onClose={() => undefined} title='Pasirinkite padalinį' primaryActionLabel='Taikyti' secondaryActionLabel='Atšaukti'>
      <BranchList branches={BRANCHES} onSelect={() => undefined} />
    </RcSesBottomSheet>,
  tags: ['viewport-375', '!autodocs', '!no-snapshot'],
  globals: {
    viewport: {
      value: 'mobile375'
    }
  }
}`,...x.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <RcSesBottomSheet open onClose={() => undefined} title='Pasirinkite padalinį' primaryActionLabel='Taikyti' primaryActionDisabled secondaryActionLabel='Atšaukti' secondaryActionDisabled>
      <BranchList branches={BRANCHES} onSelect={() => undefined} />
    </RcSesBottomSheet>,
  tags: ['viewport-375', '!autodocs', '!no-snapshot'],
  globals: {
    viewport: {
      value: 'mobile375'
    }
  }
}`,...B.parameters?.docs?.source}}};const Ce=["Default","TokenBindings","TokenOverrides","WithActions","WithoutTitle","MediumWidth","ScrollableContent","WithoutBackdropClose","WithBack","Composition","OpenMobileViewport","DisabledActionsMobileViewport"];export{w as Composition,m as Default,B as DisabledActionsMobileViewport,b as MediumWidth,x as OpenMobileViewport,S as ScrollableContent,h as TokenBindings,u as TokenOverrides,g as WithActions,f as WithBack,k as WithoutBackdropClose,y as WithoutTitle,Ce as __namedExportsOrder,Ae as default};
//# sourceMappingURL=BottomSheet.stories-B5gSw1Jf.js.map
