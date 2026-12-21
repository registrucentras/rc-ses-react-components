import{l as f,j as r}from"./iframe-7lWiXD2i.js";import{R as S}from"./index-oyVUCFfX.js";import{R as y}from"./index-BdCX2jxo.js";import{R as a}from"./index-R8QTHCgg.js";import{S as u}from"./Stack-CgXTUs5E.js";import{B as h}from"./Box-CxqtqsDV.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./useTheme-Bkb3bGfN.js";import"./index-Drh_0Jbi.js";import"./getThemeProps-DjY8eyAD.js";import"./Button-2kF-YA8M.js";import"./memoTheme-DwptK3EV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DFPl5-yB.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./CircularProgress-DAxMe3FF.js";import"./Alert-B9vEHmCQ.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./createSvgIcon-BZti-8UV.js";import"./Close-bI4Jbe5E.js";import"./IconButton-CyhFIYqu.js";import"./Paper-BmjCScSB.js";import"./index-MYrpKwlV.js";import"./normalizeSx-D6lPFjTb.js";import"./Typography-BCnZs1h1.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";const{fn:k}=__STORYBOOK_MODULE_TEST__,rr={title:"Molecules/EmptyState",component:a,tags:["autodocs"],parameters:{docs:{description:{component:"Replaces absent content after loading finishes. Use sx/minHeight to reserve the same space as the list or table. Set announce for warning/error responses to user actions; neutral/info remain plain content. Compose validationError with an Inline Alert below. Compact omits the hint; showAction=false prevents duplicate actions."}}},args:{title:"Kol kas nieko nėra",description:"Paaiškinkite, kodėl turinio nėra ir ką daryti toliau.",hint:"Patarimas: trumpa užuomina, kaip greičiau gauti rezultatą.",action:{label:"Kaip ieškoti?",onClick:k()}},argTypes:{type:{control:"select",options:["neutral","info","warning","error"]},size:{control:"select",options:["regular","compact"]},headingLevel:{control:"select",options:[1,2,3,4,5,6]}}},s={},o={args:{size:"compact"}},n={render:t=>r.jsx(u,{spacing:3,children:["neutral","info","warning","error"].map(e=>r.jsxs(h,{sx:{display:"grid",alignItems:"start",gridTemplateColumns:{xs:"1fr",md:"2fr 1fr"},gap:3},children:[r.jsx(a,{...t,type:e}),r.jsx(a,{...t,type:e,size:"compact"})]},e))})},c={args:{showAction:!1}},p={args:{hint:void 0}},l={render:t=>r.jsxs(u,{spacing:2,children:[r.jsx(a,{...t,title:"Pridėkite bent vieną dalyvį",description:"Dalyvių sąrašas tuščias.",validationError:!0,"aria-describedby":"participants-error",action:{label:"Pridėti dalyvį",onClick:k()}}),r.jsx(S,{id:"participants-error",severity:"error",children:"Privaloma pridėti bent vieną dalyvį."})]})},m={render:function(e){const[i,g]=f.useState(!1);return r.jsxs(u,{spacing:2,children:[r.jsx(y,{onClick:()=>g(!0),children:"Įkelti sąrašą"}),r.jsx(a,{...e,type:i?"error":"neutral",announce:i,title:i?"Nepavyko įkelti sąrašo":e.title,description:i?"Bandykite dar kartą.":e.description,showAction:!1})]})}},d={args:{title:"Pagal pasirinktus paieškos kriterijus ir papildomus filtrus rezultatų nerasta",description:"Pakeiskite paieškos kriterijus arba pašalinkite pasirinktus filtrus ir bandykite ieškoti dar kartą. IlgaNepertraukiamaReikšmėKuriNeturėtųSukeltiHorizontalausSlinkimo".repeat(2)}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
//# sourceMappingURL=EmptyState.stories-CkNBKbG1.js.map
