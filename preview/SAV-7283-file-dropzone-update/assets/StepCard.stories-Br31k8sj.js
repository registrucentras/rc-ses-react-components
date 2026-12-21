import{j as e,l as f}from"./iframe-7lWiXD2i.js";import{b as k}from"./index-DbiC5k5i.js";import{R as o}from"./index-B2XVMv-w.js";import{F as s}from"./FieldView-DkzX9_GN.js";import{F as i}from"./Fields-DElq_x_g.js";import{B as j}from"./Button-2kF-YA8M.js";import{B as v}from"./Box-CxqtqsDV.js";import{T as R}from"./Typography-BCnZs1h1.js";import{T as F}from"./TextField-96PWwiqW.js";import"./preload-helper-PPVm8Dsz.js";import"./Stack-CgXTUs5E.js";import"./styled-BGEgGxm2.js";import"./useThemeProps-CDclY6i1.js";import"./getThemeProps-DjY8eyAD.js";import"./memoTheme-DwptK3EV.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./index-CsAshzA_.js";import"./useTranslation-BfEVYQbB.js";import"./index-CGToZ6nV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DFPl5-yB.js";import"./useTheme-Bkb3bGfN.js";import"./useTimeout-DBwI-pr5.js";import"./useReducedMotion-BYDjxVYa.js";import"./useForkRef-CxNZNaDZ.js";import"./CircularProgress-DAxMe3FF.js";import"./useSlot-CwY3Vz7D.js";import"./mergeSlotProps-lq-Pz4qL.js";import"./Select-wfiLz4Yo.js";import"./useSlotProps-xV_5OLAQ.js";import"./Popover-CWYO_SY1.js";import"./mergeSlotProps-C5EVgz_m.js";import"./ownerDocument-DW-IO8s5.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Grow-BnUQkD5y.js";import"./Transition-DqIkzNgY.js";import"./getReactElementRef-DteGbJyB.js";import"./Modal-DR5vJOZC.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./Portal-C1tnavTF.js";import"./index-H6pVJWi3.js";import"./index-BxONQDbl.js";import"./setRef-CQn2LYBI.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Fade-BwiiSgiK.js";import"./Paper-BmjCScSB.js";import"./MenuList-V5lBOOVe.js";import"./useRovingTabIndex-Ci4KlzYr.js";import"./List-DteIXPqE.js";import"./OutlinedInput-C9ZF8CZj.js";import"./useFormControl-CTcxbUqO.js";import"./FormControl-D6o1J7p5.js";import"./isMuiElement-Dcw9ywgQ.js";import"./useControlled-DNYCFTrl.js";import"./createSvgIcon-BZti-8UV.js";import"./FormLabel-Dks4Xkox.js";import"./FormHelperText-Dwsk1a8Q.js";const r=3,Ue={title:"Molecules/StepCard",component:o,tags:["autodocs"],parameters:{viewport:{options:{mobile375:{name:"Mobile 375",styles:{height:"900px",width:"375px"}}}}},args:{title:"Antraštės tekstas",description:"Papildomas aprašymo tekstas"}},a=()=>e.jsx(v,{sx:{alignItems:"center",backgroundColor:"grey.100",border:"1px dashed",borderColor:"grey.300",borderRadius:1,display:"flex",height:140,justifyContent:"center",width:"100%"},children:e.jsx(R,{variant:"body2",children:"Turinys (Body slot)"})});function V(t){const[c,n]=f.useState(0);return e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:c,stepCount:r,onNext:()=>n(p=>Math.min(p+1,r-1)),onBack:()=>n(p=>Math.max(p-1,0)),onCancel:()=>n(0),children:e.jsx(a,{})})})})}const d={render:t=>e.jsx(V,{...t})},l={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:0,stepCount:r,children:e.jsx(a,{})})})})},m={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:1,stepCount:r,children:e.jsx(a,{})})})})},u={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:r-1,stepCount:r,totalPrice:"4,01 €",children:e.jsx(a,{})})})})},S={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:1,stepCount:r,footer:e.jsxs(k,{align:"between",children:[e.jsx(j,{variant:"contained",color:"grey",children:"Išsaugoti juodraštį"}),e.jsx(j,{variant:"contained",children:"Pateikti peržiūrai"})]}),children:e.jsx(a,{})})})})};function A(t){const[c,n]=f.useState(0),[p,b]=f.useState(!1),T=c===r-1,g=`step-${c}-form`,y=w=>{w.preventDefault(),b(!0),setTimeout(()=>{b(!1),n(P=>Math.min(P+1,r-1))},1500)};return e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:c,stepCount:r,totalPrice:"4,01 €",onBack:()=>n(w=>Math.max(w-1,0)),actions:{next:{form:g,loading:p,...T?{label:"Pateikti",icon:null}:{}},back:{disabled:p},cancel:!1},children:e.jsxs(v,{component:"form",id:g,onSubmit:y,sx:{display:"flex",flexDirection:"column",gap:2},children:[e.jsx(F,{label:"Vardas",size:"small",fullWidth:!0,required:!0}),e.jsx(F,{label:"Pavardė",size:"small",fullWidth:!0,required:!0})]},g)})})})}const h={render:t=>e.jsx(A,{...t})},x={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:r-1,stepCount:r,totalPriceLabel:"Suma (2 × 5,00 €)",totalPrice:"10,00 €",actions:{next:{label:"Patvirtinti",icon:null}},children:e.jsx(a,{})})})})},C={render:t=>e.jsx(i,{children:e.jsx(s,{children:e.jsx(o,{...t,activeStep:r-1,stepCount:r,totalPrice:"4,01 €",children:e.jsx(a,{})})})}),tags:["viewport-375","!autodocs"],globals:{viewport:{value:"mobile375"}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <StepCardDemo {...args} />
}`,...d.parameters?.docs?.source},description:{story:"Interactive wizard: walks through Atšaukti/Tęsti → Atgal/Tęsti → Atgal/Į krepšelį.",...d.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={0} stepCount={STEP_COUNT}>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>
}`,...l.parameters?.docs?.source},description:{story:"First step → footer shows `Atšaukti` + `Tęsti`.",...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={1} stepCount={STEP_COUNT}>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>
}`,...m.parameters?.docs?.source},description:{story:"Middle step → footer shows `Atgal` + `Tęsti`.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={STEP_COUNT - 1} stepCount={STEP_COUNT} totalPrice='4,01 €'>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>
}`,...u.parameters?.docs?.source},description:{story:"Last step → footer shows `Atgal` + `Suma be PVM` total + `Pridėti į krepšelį`.",...u.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={1} stepCount={STEP_COUNT} footer={<RcSesCardFooter align='between'>
              <Button variant='contained' color='grey'>
                Išsaugoti juodraštį
              </Button>
              <Button variant='contained'>Pateikti peržiūrai</Button>
            </RcSesCardFooter>}>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>
}`,...S.parameters?.docs?.source},description:{story:"Custom footer → the `footer` prop replaces the default step-position row\nentirely. Use when a step needs bespoke actions.",...S.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <FormSubmitDemo {...args} />
}`,...h.parameters?.docs?.source},description:{story:"Form wizard without payments. Each step owns its `<form>`, and\n`actions.next.form` makes the CTA that form's submit button, so Enter in a\nfield submits too. No `Atšaukti` on the first step (`cancel: false`); the\nlast step is `Pateikti` with no cart icon, next to the total price.",...h.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={STEP_COUNT - 1} stepCount={STEP_COUNT} totalPriceLabel='Suma (2 × 5,00 €)' totalPrice='10,00 €' actions={{
        next: {
          label: 'Patvirtinti',
          icon: null
        }
      }}>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>
}`,...x.parameters?.docs?.source},description:{story:"Last step with a custom CTA → `actions.next = { label: 'Pateikti', icon: null }`\nswaps the cart CTA for a neutral one in flows without a basket; the price\nsummary stays.",...x.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesStepCard {...args} activeStep={STEP_COUNT - 1} stepCount={STEP_COUNT} totalPrice='4,01 €'>
          <DemoContent />
        </RcSesStepCard>
      </FieldView>
    </Fields>,
  // Two separate mechanisms, deliberately: the tag sets Playwright's browser
  // width for the visual baseline, the global sets the canvas iframe width for
  // anyone reviewing in Storybook. Docs pages render stories inline at the
  // container's width, where neither applies, so this one is kept out of the
  // docs page rather than showing a desktop card under a mobile heading.
  tags: ['viewport-375', '!autodocs'],
  globals: {
    viewport: {
      value: 'mobile375'
    }
  }
}`,...C.parameters?.docs?.source},description:{story:`Last-step footer pinned at a 375px viewport - the trailing CTA + price
summary stack above the leading button and the price row goes inline, per
the mobile Figma spec.`,...C.parameters?.docs?.description}}};const Le=["Default","FirstStep","MiddleStep","LastStep","CustomFooter","FormSubmit","LastStepCustomCTA","MobileViewport"];export{S as CustomFooter,d as Default,l as FirstStep,h as FormSubmit,u as LastStep,x as LastStepCustomCTA,m as MiddleStep,C as MobileViewport,Le as __namedExportsOrder,Ue as default};
//# sourceMappingURL=StepCard.stories-Br31k8sj.js.map
