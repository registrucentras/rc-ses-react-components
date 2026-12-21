import{l as f,j as r}from"./iframe-CUH4-vPc.js";import{R as S}from"./index-CHjsBdVs.js";import{R as y}from"./index-nvT3NVQK.js";import{R as a}from"./index-BQikr6r-.js";import{S as u}from"./Stack-DNyeGmI8.js";import{B as h}from"./Box-BcG2932j.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-wHV2JB1q.js";import"./index-DhJI-CEg.js";import"./useTheme-KGzLz_j5.js";import"./index-CT8V6N1j.js";import"./getThemeProps-Dghs2kSw.js";import"./Button-XHq9wHMG.js";import"./memoTheme-Bg3EzcWI.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-Cc90dGkI.js";import"./useTimeout-CVlIIPhp.js";import"./useReducedMotion-DYYR4bbv.js";import"./useForkRef-XPczw0Vf.js";import"./CircularProgress-CaGJelDB.js";import"./Alert-CpJUDGCa.js";import"./useSlot-5X2pUg1v.js";import"./mergeSlotProps-B-r2pQns.js";import"./createSvgIcon-Dnt3192c.js";import"./Close-BSVsPqY0.js";import"./IconButton-9yEuVDJ2.js";import"./Paper-BRHv91O_.js";import"./index-1OUc21L_.js";import"./normalizeSx-D6lPFjTb.js";import"./Typography-crAqGmWf.js";import"./styled-MQeVjdhV.js";import"./useThemeProps-tRdDchnY.js";const{fn:k}=__STORYBOOK_MODULE_TEST__,rr={title:"Molecules/EmptyState",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"Replaces absent content after loading finishes. Use sx/minHeight to reserve the same space as the list or table. Set announce for warning/error responses to user actions; neutral/info remain plain content. Compose validationError with an Inline Alert below. Compact omits the hint; showAction=false prevents duplicate actions."}}},args:{title:"Kol kas nieko nėra",description:"Paaiškinkite, kodėl turinio nėra ir ką daryti toliau.",hint:"Patarimas: trumpa užuomina, kaip greičiau gauti rezultatą.",action:{label:"Kaip ieškoti?",onClick:k()}},argTypes:{type:{control:"select",options:["neutral","info","warning","error"]},size:{control:"select",options:["regular","compact"]},headingLevel:{control:"select",options:[1,2,3,4,5,6]}}},s={},o={args:{size:"compact"}},n={render:t=>r.jsx(u,{spacing:3,children:["neutral","info","warning","error"].map(e=>r.jsxs(h,{sx:{display:"grid",alignItems:"start",gridTemplateColumns:{xs:"1fr",md:"2fr 1fr"},gap:3},children:[r.jsx(a,{...t,type:e}),r.jsx(a,{...t,type:e,size:"compact"})]},e))})},c={args:{showAction:!1}},p={args:{hint:void 0}},l={render:t=>r.jsxs(u,{spacing:2,children:[r.jsx(a,{...t,title:"Pridėkite bent vieną dalyvį",description:"Dalyvių sąrašas tuščias.",validationError:!0,"aria-describedby":"participants-error",action:{label:"Pridėti dalyvį",onClick:k()}}),r.jsx(S,{id:"participants-error",severity:"error",children:"Privaloma pridėti bent vieną dalyvį."})]})},m={render:function(e){const[i,g]=f.useState(!1);return r.jsxs(u,{spacing:2,children:[r.jsx(y,{onClick:()=>g(!0),children:"Įkelti sąrašą"}),r.jsx(a,{...e,type:i?"error":"neutral",announce:i,title:i?"Nepavyko įkelti sąrašo":e.title,description:i?"Bandykite dar kartą.":e.description,showAction:!1})]})}},d={args:{title:"Pagal pasirinktus paieškos kriterijus ir papildomus filtrus rezultatų nerasta",description:"Pakeiskite paieškos kriterijus arba pašalinkite pasirinktus filtrus ir bandykite ieškoti dar kartą. IlgaNepertraukiamaReikšmėKuriNeturėtųSukeltiHorizontalausSlinkimo".repeat(2)}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'compact'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={3}>
      {(['neutral', 'info', 'warning', 'error'] as const).map(type => <Box key={type} sx={{
      display: 'grid',
      alignItems: 'start',
      gridTemplateColumns: {
        xs: '1fr',
        md: '2fr 1fr'
      },
      gap: 3
    }}>
          <RcSesEmptyState {...args} type={type} />
          <RcSesEmptyState {...args} type={type} size='compact' />
        </Box>)}
    </Stack>
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    showAction: false
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    hint: undefined
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <Stack spacing={2}>
      <RcSesEmptyState {...args} title='Pridėkite bent vieną dalyvį' description='Dalyvių sąrašas tuščias.' validationError aria-describedby='participants-error' action={{
      label: 'Pridėti dalyvį',
      onClick: fn()
    }} />
      <RcSesAlert id='participants-error' severity='error'>
        Privaloma pridėti bent vieną dalyvį.
      </RcSesAlert>
    </Stack>
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [failed, setFailed] = useState(false);
    return <Stack spacing={2}>
        <RcSesButton onClick={() => setFailed(true)}>Įkelti sąrašą</RcSesButton>
        <RcSesEmptyState {...args} type={failed ? 'error' : 'neutral'} announce={failed} title={failed ? 'Nepavyko įkelti sąrašo' : args.title} description={failed ? 'Bandykite dar kartą.' : args.description} showAction={false} />
      </Stack>;
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Pagal pasirinktus paieškos kriterijus ir papildomus filtrus rezultatų nerasta',
    description: 'Pakeiskite paieškos kriterijus arba pašalinkite pasirinktus filtrus ir bandykite ieškoti dar kartą. IlgaNepertraukiamaReikšmėKuriNeturėtųSukeltiHorizontalausSlinkimo'.repeat(2)
  }
}`,...d.parameters?.docs?.source}}};const er=["Regular","Compact","AllTones","WithoutAction","WithoutHint","Validation","AfterUserAction","LongContent"];export{m as AfterUserAction,n as AllTones,o as Compact,d as LongContent,s as Regular,l as Validation,c as WithoutAction,p as WithoutHint,er as __namedExportsOrder,rr as default};
//# sourceMappingURL=EmptyState.stories-Dzrron1l.js.map
