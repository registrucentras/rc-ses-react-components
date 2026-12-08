import{j as e,l as A}from"./iframe-C-Fd-M_m.js";import{R as k}from"./index-B0538x6q.js";import{B as y}from"./Button-DtRx034O.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B_mZmMM-.js";import"./Dialog-BkbaTPTX.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./useTheme-BieAo1UN.js";import"./memoTheme-CpCKK-BX.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useForkRef-R8RY5zBT.js";import"./Modal-B5BpN-MM.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./getScrollbarSize-CaCM53D3.js";import"./useReducedMotion-Dz929R_b.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./getReactElementRef-DX4u3RdD.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-aFM4RTJX.js";import"./Transition-BCb3mLHW.js";import"./utils-CDc0CroC.js";import"./Paper-DB2_ANIX.js";import"./DialogTitle--fetQlxH.js";import"./dialogTitleClasses-BUJMfYqj.js";import"./Typography-BlrK4ln0.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./DialogContent-CNz0eCgf.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./ButtonBase-DJbDG128.js";import"./useTimeout-CbUXN1uK.js";import"./CircularProgress-C4yBQEKV.js";const tr={component:k,title:"Organisms/Modal",parameters:{layout:"centered"},tags:["autodocs"]};function s(a){const[f,t]=A.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(y,{onClick:()=>t(!0),variant:"contained",children:"Open Modal"}),e.jsx(k,{...a,open:f,onClose:()=>t(!1),onPrimaryAction:()=>t(!1),onSecondaryAction:()=>t(!1)})]})}const n={render:a=>e.jsx(s,{...a}),args:{title:"Ar tikrai norite pašalinti?",message:"Aprašymo tekstas.",variant:"destructive",secondaryActionLabel:"Atšaukti",showIcon:!0,primaryActionLabel:"Pašalinti"}},o={render:a=>e.jsx(s,{...a}),args:{title:"Ar tikrai norite tęsti?",message:"Aprašymo tekstas.",variant:"confirm",showIcon:!0,secondaryActionLabel:"Atšaukti",primaryActionLabel:"Tęsti"}},i={render:a=>e.jsx(s,{...a}),args:{title:"Pavyko!",message:"Aprašymo tekstas.",variant:"success",showIcon:!0,primaryActionLabel:"Uždaryti"}},c={render:a=>e.jsx(s,{...a}),args:{title:"Informacija",message:"Aprašymo tekstas.",variant:"info",showIcon:!0,primaryActionLabel:"Suprantu"}},p={render:a=>e.jsx(s,{...a}),args:{title:"Ar tikrai norite pašalinti?",message:"Aprašymo tekstas.",variant:"destructive",showIcon:!1,secondaryActionLabel:"Atšaukti",primaryActionLabel:"Pašalinti"}},r={render:a=>e.jsx(k,{...a}),tags:["snapshot-fullpage"],args:{open:!0,title:"Ar tikrai norite tęsti?",message:"Aprašymo tekstas. Pakeisk šį turinį per slot override.",variant:"confirm",showIcon:!0,secondaryActionLabel:"Atšaukti",primaryActionLabel:"Tęsti"}},m={...r,tags:["snapshot-fullpage"],args:{...r.args,variant:"destructive"}},l={...r,tags:["snapshot-fullpage"],args:{...r.args,variant:"success",primaryActionLabel:"Uždaryti"}},d={...r,tags:["snapshot-fullpage"],args:{...r.args,variant:"info",primaryActionLabel:"Suprantu"}},u={...r,tags:["snapshot-fullpage","viewport-390"]},g={...r,tags:["snapshot-fullpage"],args:{...r.args,sx:{"--rc-color-surface-base":"#fff8ed","--rc-color-border-default":"#986b22","--rc-radius-modal":"24px","--rc-color-status-info-icon":"#986b22"}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <ModalDemo {...args} />,
  args: {
    title: 'Ar tikrai norite pašalinti?',
    message: 'Aprašymo tekstas.',
    variant: 'destructive',
    secondaryActionLabel: 'Atšaukti',
    showIcon: true,
    primaryActionLabel: 'Pašalinti'
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <ModalDemo {...args} />,
  args: {
    title: 'Ar tikrai norite tęsti?',
    message: 'Aprašymo tekstas.',
    variant: 'confirm',
    showIcon: true,
    secondaryActionLabel: 'Atšaukti',
    primaryActionLabel: 'Tęsti'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <ModalDemo {...args} />,
  args: {
    title: 'Pavyko!',
    message: 'Aprašymo tekstas.',
    variant: 'success',
    showIcon: true,
    primaryActionLabel: 'Uždaryti'
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <ModalDemo {...args} />,
  args: {
    title: 'Informacija',
    message: 'Aprašymo tekstas.',
    variant: 'info',
    showIcon: true,
    primaryActionLabel: 'Suprantu'
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <ModalDemo {...args} />,
  args: {
    title: 'Ar tikrai norite pašalinti?',
    message: 'Aprašymo tekstas.',
    variant: 'destructive',
    showIcon: false,
    secondaryActionLabel: 'Atšaukti',
    primaryActionLabel: 'Pašalinti'
  }
}`,...p.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <RcSesModal {...args} />,
  // The modal portals out of an otherwise empty root, which the snapshot spec can check before it mounts.
  tags: ['snapshot-fullpage'],
  args: {
    open: true,
    title: 'Ar tikrai norite tęsti?',
    message: 'Aprašymo tekstas. Pakeisk šį turinį per slot override.',
    variant: 'confirm',
    showIcon: true,
    secondaryActionLabel: 'Atšaukti',
    primaryActionLabel: 'Tęsti'
  }
}`,...r.parameters?.docs?.source},description:{story:"Open previews ensure the modal itself is included in visual regression tests.",...r.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  tags: ['snapshot-fullpage'],
  args: {
    ...TokenBindings.args,
    variant: 'destructive'
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  tags: ['snapshot-fullpage'],
  args: {
    ...TokenBindings.args,
    variant: 'success',
    primaryActionLabel: 'Uždaryti'
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  tags: ['snapshot-fullpage'],
  args: {
    ...TokenBindings.args,
    variant: 'info',
    primaryActionLabel: 'Suprantu'
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  tags: ['snapshot-fullpage', 'viewport-390']
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...TokenBindings,
  tags: ['snapshot-fullpage'],
  args: {
    ...TokenBindings.args,
    sx: {
      '--rc-color-surface-base': '#fff8ed',
      '--rc-color-border-default': '#986b22',
      '--rc-radius-modal': '24px',
      '--rc-color-status-info-icon': '#986b22'
    }
  }
}`,...g.parameters?.docs?.source}}};const nr=["Destructive","Confirm","Success","Info","WithoutIcon","TokenBindings","DestructiveTokenBindings","SuccessTokenBindings","InfoTokenBindings","MobileTokenBindings","TokenOverrides"];export{o as Confirm,n as Destructive,m as DestructiveTokenBindings,c as Info,d as InfoTokenBindings,u as MobileTokenBindings,i as Success,l as SuccessTokenBindings,r as TokenBindings,g as TokenOverrides,p as WithoutIcon,nr as __namedExportsOrder,tr as default};
//# sourceMappingURL=Modal.stories-AtR990DK.js.map
