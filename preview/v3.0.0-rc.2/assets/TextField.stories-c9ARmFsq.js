import{j as e,a1 as M,a2 as z,E,i as W,T as N,l as B}from"./iframe-C-Fd-M_m.js";import{u as G}from"./index.esm-Ci1zKIZ2.js";import{R as r}from"./TextField-qM-Mjin0.js";import{R as U}from"./index-FACuGfKT.js";import{F as C}from"./FieldPreviewRow-8fvuvrwK.js";import{F as J}from"./FieldView-C_5zmAU2.js";import{F as _}from"./Fields-qU7KTFrT.js";import{P as K}from"./PreviewTitle-CQ7_bdwt.js";import{c as H}from"./tokenTheme-CQXE6nuh.js";import{S as t}from"./Stack-CKTRY4qp.js";import{I as i}from"./InputAdornment-CZoFBDdX.js";import{B as L}from"./Box-Yi6vzhaX.js";import{B as D}from"./Button-DtRx034O.js";import{T as p}from"./TextField-D-qVZLTI.js";import{A as Q}from"./Autocomplete-B-Zoc4GH.js";import{T as X}from"./Typography-BlrK4ln0.js";import"./preload-helper-PPVm8Dsz.js";import"./index-hENl8mNB.js";import"./useTranslation-CuYNLml4.js";import"./index-DAzBN04a.js";import"./useForkRef-R8RY5zBT.js";import"./IconButton-DaCKArrb.js";import"./memoTheme-CpCKK-BX.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./utils-CDc0CroC.js";import"./ButtonBase-DJbDG128.js";import"./useTheme-BieAo1UN.js";import"./useTimeout-CbUXN1uK.js";import"./useReducedMotion-Dz929R_b.js";import"./CircularProgress-C4yBQEKV.js";import"./Tooltip-D4muc2y_.js";import"./useSlot-Zn_xhsXN.js";import"./mergeSlotProps-pmSjKoBz.js";import"./useControlled-DE_L-6Ia.js";import"./getReactElementRef-DX4u3RdD.js";import"./Grow-j7myhTuB.js";import"./Transition-BCb3mLHW.js";import"./Popper-Dz3nLSNx.js";import"./ownerDocument-DW-IO8s5.js";import"./Portal-BYhGiib4.js";import"./index-Bs37wIra.js";import"./index-Do2Qzzax.js";import"./setRef-CQn2LYBI.js";import"./useSlotProps-DhrsEKDI.js";import"./Fade-aFM4RTJX.js";import"./normalizeSx-D6lPFjTb.js";import"./index-BF1rM3La.js";import"./index-DJkux0-p.js";import"./getThemeProps-15BgsnDa.js";import"./FormControl-CfbKUpgv.js";import"./useFormControl-CSuRDAIk.js";import"./isMuiElement-D0G9hrum.js";import"./FormLabel-BBCNCOrL.js";import"./FormHelperText-D0jZBTV3.js";import"./styled-CTxVMJhI.js";import"./useThemeProps-BqePo_CT.js";import"./Select-C6yPziVm.js";import"./Popover-KceFR5uz.js";import"./mergeSlotProps-DENK4OlO.js";import"./ownerWindow-HkKU3E4x.js";import"./debounce-Be36O1Ab.js";import"./Modal-B5BpN-MM.js";import"./getScrollbarSize-CaCM53D3.js";import"./createChainedFunction-BO_9K8Jh.js";import"./getActiveElement-BQgAPKnO.js";import"./contains-DSD8CO72.js";import"./Paper-DB2_ANIX.js";import"./MenuList-CsDjzeTo.js";import"./useRovingTabIndex-BCbm9dul.js";import"./List-DcH8nNgK.js";import"./OutlinedInput-Bt3DPjAC.js";import"./createSvgIcon-BuGuSEiL.js";import"./Close-CsjwRU0i.js";import"./Chip-BGwyE6HQ.js";const jr={title:"Atoms/TextField",component:r,tags:["autodocs"],parameters:{docs:{description:{component:"Field presets use RcSesFormControlWrapper for labels, required markers and supporting text. The default side label from sm up is retained; set slotProps.wrapper.labelOnTop for a top label. The unified Input v2 label anatomy is deferred to the shared-wrapper follow-up."}}}},Y=H(),d={tags:["no-snapshot"],render:()=>e.jsx(t,{spacing:3,children:[["legacy",W],["tokens",Y]].map(([a,n])=>e.jsxs(N,{theme:n,children:[e.jsx(p,{label:`${a} rest`}),e.jsx(p,{label:`${a} error`,error:!0}),e.jsx(p,{label:`${a} disabled`,disabled:!0}),e.jsx(Q,{options:["Pirmas","Antras"],renderInput:l=>e.jsx(p,{...l,label:`${a} autocomplete`})})]},a))})},Z=a=>{const{slotProps:n,disabled:l,label:V}=a;return`
  import RcSesTextField from '@/components/form/inputs/TextField'

  const MyComponent = () => (
    <RcSesTextField label="${V}" slotProps=${n.wrapper.labelOnTop?"{{ wrapper: { labelOnTop: true } }}":"{{ wrapper: { labelOnTop: false} }}"} disabled="${l}" />
  );`},u={render:a=>e.jsxs(_,{children:[e.jsx(J,{children:e.jsx(r,{...a})}),e.jsxs(C,{children:[e.jsx(K,{children:"State previews label on side"}),e.jsx(r,{label:"Label"}),e.jsx(r,{errors:{message:"Klaidos pranešimas",type:"required"},label:"Label"}),e.jsx(r,{disabled:!0,label:"Label"})]}),e.jsxs(C,{children:[e.jsx(K,{children:"State previews label on top"}),e.jsx(r,{slotProps:{wrapper:{labelOnTop:!0}},label:"Label"}),e.jsx(r,{slotProps:{wrapper:{labelOnTop:!0}},errors:{message:"Klaidos pranešimas",type:"required"},label:"Label"}),e.jsx(r,{slotProps:{wrapper:{labelOnTop:!0}},disabled:!0,label:"Label"})]})]}),args:{label:"label",disabled:!1,multiline:!0,slotProps:{wrapper:{labelOnTop:!1}}},parameters:{docs:{source:{type:"dynamic",transform:(a,n)=>Z(n.args)}}}},c={render:()=>e.jsxs(t,{spacing:3,sx:{maxWidth:600},children:[e.jsx(r,{label:"Tuščias laukas",slotProps:{wrapper:{labelOnTop:!0,description:"Pagalbinis tekstas"},field:{placeholder:"Tekstas"}}}),e.jsx(r,{label:"Užpildytas laukas",slotProps:{wrapper:{labelOnTop:!0},field:{defaultValue:"Įvesta reikšmė"}}}),e.jsx(r,{label:"Išjungtas laukas",disabled:!0,slotProps:{wrapper:{labelOnTop:!0,description:"Pagalbinis tekstas"},field:{placeholder:"Tekstas"}}}),e.jsx(r,{label:"Klaida ir error hover",errors:{type:"required",message:"Įveskite reikšmę"},slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"Užveskite pelę arba sufokusuokite"}}}),e.jsx(r,{label:"Išjungtas laukas su klaida",disabled:!0,errors:{type:"required",message:"Įveskite reikšmę"},slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"Tekstas"}}}),e.jsx(r,{label:"Tik skaitymui",slotProps:{wrapper:{labelOnTop:!0},field:{defaultValue:"Tik skaitymui",slotProps:{input:{readOnly:!0}}}}})]})},m={render:()=>e.jsxs(t,{spacing:3,sx:{maxWidth:600},children:[e.jsx(r,{label:"Paieška",slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"Ieškoti paslaugų",slotProps:{input:{startAdornment:e.jsx(i,{position:"start",children:e.jsx(M,{"aria-hidden":!0})})}}}}}),e.jsx(r,{label:"Telefonas",slotProps:{wrapper:{labelOnTop:!0},field:{type:"tel",placeholder:"600 00000",slotProps:{input:{startAdornment:e.jsx(i,{position:"start",children:"+370"})}}}}}),e.jsx(r,{label:"Suma",slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"12,00",slotProps:{input:{endAdornment:e.jsx(i,{position:"end",children:"€"})},htmlInput:{inputMode:"decimal"}}}}}),e.jsx(r,{label:"Leading / trailing",slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"Tekstas su ikonomis",slotProps:{input:{startAdornment:e.jsx(i,{position:"start",children:e.jsx(M,{"aria-hidden":!0})}),endAdornment:e.jsx(i,{position:"end",children:e.jsx(z,{"aria-hidden":!0})})}}}}})]})},b={args:{label:"Suteikiamų teisių aprašymas",multiline:!0,slotProps:{wrapper:{labelOnTop:!0,description:"Pagalbinis tekstas"},field:{rows:4,placeholder:"Pvz., atstovauti VMI, pateikti prašymus ir gauti dokumentus"}}}},x={render:()=>e.jsxs(t,{spacing:3,sx:{maxWidth:600},children:[e.jsx(r,{label:"Custom input",slotProps:{wrapper:{labelOnTop:!0},field:{slotProps:{input:{sx:{"& .MuiInputBase-input":{fontSize:"20px",padding:"4px 8px"}}}}}}}),e.jsx(r,{label:"Callback input",slotProps:{wrapper:{labelOnTop:!0},field:{slotProps:{input:()=>({sx:[{"& .MuiInputBase-input":{fontSize:"18px"}},a=>({"& .MuiInputBase-input":{fontSize:"24px",padding:a.spacing(1)}})]})}}}})]})},k={render:()=>e.jsx(t,{spacing:3,sx:{maxWidth:600},children:["small","large"].map(a=>e.jsx("div",{role:"group","aria-label":`Loading ${a}`,children:e.jsx(r,{label:`Kraunama (${a})`,slotProps:{wrapper:{labelOnTop:!0},field:{placeholder:"Ieškoma…",slotProps:{htmlInput:{"aria-busy":!0},input:{endAdornment:e.jsx(i,{position:"end",children:e.jsx(U,{size:a})})}}}}})},a))})},o={label:"Antraštė",required:!0,placeholder:"Tekstas",helperText:"Pagalbinis tekstas",explainer:"Papildomas lauko paaiškinimas."},s=[a=>e.jsx(L,{sx:{width:560,maxWidth:"100%"},children:e.jsx(a,{})})],g={args:o,decorators:s},T={args:{...o,errorText:"Įveskite reikšmę"},decorators:s},S={args:{...o,readOnly:!0,defaultValue:"Galima pažymėti ir kopijuoti"},decorators:s},f={args:{...o,disabled:!0,defaultValue:"Tekstas"},decorators:s},h={args:{...o,required:!1},decorators:s},P={args:{...o,loading:!0},decorators:s},j={args:{...o,preset:"password",label:"Slaptažodis",defaultValue:"Slaptas123!"},decorators:s},w={args:{...o,preset:"phone",label:"Telefonas",defaultValue:"600 00000"},decorators:s},y={args:{...o,preset:"number",label:"Suma",suffix:"€",defaultValue:"12,00"},decorators:s},v={args:{...o,preset:"search",label:"Paieška",defaultValue:"Registrai"},decorators:s},F={decorators:s,render:()=>e.jsxs(t,{spacing:3,children:[e.jsx(r,{label:"Vardas, pavardė",required:!0,defaultValue:"Jonas Jonaitis",helperText:"Kaip nurodyta dokumentuose"}),e.jsx(r,{preset:"search",required:!0,placeholder:"Ieškoti paslaugų",slotProps:{htmlInput:{"aria-label":"Paieška"}}}),e.jsx(r,{preset:"password",label:"Slaptažodis",required:!0,defaultValue:"Slaptas123!",helperText:"Mažiausiai 8 simboliai"}),e.jsx(r,{preset:"phone",label:"Telefonas",required:!0,defaultValue:"600 00000"}),e.jsx(r,{preset:"number",label:"Suma",required:!0,suffix:"€",defaultValue:"12,00"})]})},R={decorators:s,render:()=>e.jsxs(t,{spacing:3,children:[e.jsx(r,{label:"El. paštas",required:!0,leading:e.jsx(E,{size:20,"aria-hidden":!0}),type:"email"}),e.jsx(r,{label:"Svoris",preset:"number",required:!0,suffix:"kg"}),e.jsx(r,{label:"Kodas",required:!0,prefix:"LT"}),e.jsx(r,{label:"Ilga etiketė, kuri prireikus laužoma ir neturi būti nukirsta",required:!0,defaultValue:"Labai ilga įmonės pavadinimo reikšmė ".repeat(8)})]})},I={decorators:s,render:()=>e.jsxs(t,{spacing:3,children:[e.jsx(r,{label:"Tuščias laukas",required:!0,placeholder:"Tekstas",helperText:"Pagalbinis tekstas",explainer:"Lauko paaiškinimas"}),e.jsx(r,{label:"Užpildytas laukas",required:!0,defaultValue:"Įvesta reikšmė"}),e.jsx(r,{label:"Klaida",required:!0,errorText:"Įveskite reikšmę",helperText:"Pagalbinis tekstas lieka matomas kartu su klaida"}),e.jsx(r,{label:"Tik skaitymui",readOnly:!0,required:!0,defaultValue:"Galima fokusuoti ir kopijuoti"}),e.jsx(r,{label:"Išjungtas laukas",disabled:!0,required:!0,defaultValue:"Tekstas",helperText:"Pagalbinis tekstas"}),e.jsx(r,{label:"Kraunama",loading:!0,required:!0}),e.jsx(r,{label:"Papildomas laukas"})]})};function ee(){const[a,n]=B.useState("Registrai");return e.jsxs(t,{spacing:2,children:[e.jsx(r,{preset:"search",label:"Paieška",required:!0,value:a,onChange:l=>n(l.target.value)}),e.jsx(L,{component:"output","aria-label":"Reikšmė",children:a||"Tuščia"}),e.jsx(D,{onClick:()=>n("Atkurta"),children:"Atkurti"})]})}const O={decorators:s,render:()=>e.jsx(ee,{})};function re(){const{register:a,handleSubmit:n,formState:{errors:l}}=G({defaultValues:{companyCode:"",companyName:"",address:"",search:""},mode:"onSubmit",reValidateMode:"onSubmit"}),[V,$]=B.useState(!1);return e.jsxs(t,{component:"form",noValidate:!0,spacing:2,onSubmit:n(()=>$(!0)),children:[e.jsx(X,{variant:"body2",children:"Privalomi laukai pažymėti žvaigždute (*)."}),e.jsx(r,{...a("companyCode",{required:"Įveskite įmonės kodą"}),label:"Įmonės kodas",required:!0,helperText:"Įveskite įmonės kodą iš registro",errorText:l.companyCode?.message}),e.jsx(r,{...a("companyName",{required:"Įveskite pavadinimą"}),label:"Pavadinimas",required:!0,errorText:l.companyName?.message}),e.jsx(r,{...a("address"),label:"Buveinė"}),e.jsx(r,{...a("search"),preset:"search",label:"Papildoma paieška"}),e.jsx(D,{type:"submit",variant:"contained",children:"Tęsti"}),V&&e.jsx(L,{role:"status",children:"Duomenys pateikti"})]})}const q={decorators:s,render:()=>e.jsx(re,{})},A={decorators:s,render:()=>e.jsxs(t,{component:"form",spacing:2,children:[e.jsx(r,{preset:"search",label:"Paieška",required:!0,defaultValue:""}),e.jsx(D,{type:"reset",children:"Išvalyti formą"})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  tags: ['no-snapshot'],\n  render: () => <Stack spacing={3}>\n      {([['legacy', theme], ['tokens', tokenTheme]] as const).map(([name, activeTheme]) => <ThemeProvider key={name} theme={activeTheme}>\n          <TextField label={`${name} rest`} />\n          <TextField label={`${name} error`} error />\n          <TextField label={`${name} disabled`} disabled />\n          <Autocomplete options={['Pirmas', 'Antras']} renderInput={params => <TextField {...params} label={`${name} autocomplete`} />} />\n        </ThemeProvider>)}\n    </Stack>\n}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <Fields>
      <FieldView>
        <RcSesTextField {...args} />
      </FieldView>

      <FieldPreviewRow>
        <PreviewTitle>State previews label on side</PreviewTitle>
        <RcSesTextField label='Label' />
        <RcSesTextField errors={{
        message: 'Klaidos pranešimas',
        type: 'required'
      }} label='Label' />
        <RcSesTextField disabled label='Label' />
      </FieldPreviewRow>

      <FieldPreviewRow>
        <PreviewTitle>State previews label on top</PreviewTitle>
        <RcSesTextField slotProps={{
        wrapper: {
          labelOnTop: true
        }
      }} label='Label' />
        <RcSesTextField slotProps={{
        wrapper: {
          labelOnTop: true
        }
      }} errors={{
        message: 'Klaidos pranešimas',
        type: 'required'
      }} label='Label' />
        <RcSesTextField slotProps={{
        wrapper: {
          labelOnTop: true
        }
      }} disabled label='Label' />
      </FieldPreviewRow>
    </Fields>,
  args: {
    label: 'label',
    disabled: false,
    multiline: true,
    slotProps: {
      wrapper: {
        labelOnTop: false
      }
    }
  },
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (_code: string, storyContext: StoryContext) => codeBlock(storyContext.args)
      }
    }
  }
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3} sx={{
    maxWidth: 600
  }}>
      <RcSesTextField label='Tuščias laukas' slotProps={{
      wrapper: {
        labelOnTop: true,
        description: 'Pagalbinis tekstas'
      },
      field: {
        placeholder: 'Tekstas'
      }
    }} />
      <RcSesTextField label='Užpildytas laukas' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        defaultValue: 'Įvesta reikšmė'
      }
    }} />
      <RcSesTextField label='Išjungtas laukas' disabled slotProps={{
      wrapper: {
        labelOnTop: true,
        description: 'Pagalbinis tekstas'
      },
      field: {
        placeholder: 'Tekstas'
      }
    }} />
      <RcSesTextField label='Klaida ir error hover' errors={{
      type: 'required',
      message: 'Įveskite reikšmę'
    }} slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        placeholder: 'Užveskite pelę arba sufokusuokite'
      }
    }} />
      <RcSesTextField label='Išjungtas laukas su klaida' disabled errors={{
      type: 'required',
      message: 'Įveskite reikšmę'
    }} slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        placeholder: 'Tekstas'
      }
    }} />
      <RcSesTextField label='Tik skaitymui' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        defaultValue: 'Tik skaitymui',
        slotProps: {
          input: {
            readOnly: true
          }
        }
      }
    }} />
    </Stack>
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3} sx={{
    maxWidth: 600
  }}>
      <RcSesTextField label='Paieška' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        placeholder: 'Ieškoti paslaugų',
        slotProps: {
          input: {
            startAdornment: <InputAdornment position='start'>
                    <MagnifyingGlass aria-hidden />
                  </InputAdornment>
          }
        }
      }
    }} />
      <RcSesTextField label='Telefonas' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        type: 'tel',
        placeholder: '600 00000',
        slotProps: {
          input: {
            startAdornment: <InputAdornment position='start'>+370</InputAdornment>
          }
        }
      }
    }} />
      <RcSesTextField label='Suma' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        placeholder: '12,00',
        slotProps: {
          input: {
            endAdornment: <InputAdornment position='end'>€</InputAdornment>
          },
          htmlInput: {
            inputMode: 'decimal'
          }
        }
      }
    }} />
      <RcSesTextField label='Leading / trailing' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        placeholder: 'Tekstas su ikonomis',
        slotProps: {
          input: {
            startAdornment: <InputAdornment position='start'>
                    <MagnifyingGlass aria-hidden />
                  </InputAdornment>,
            endAdornment: <InputAdornment position='end'>
                    <Info aria-hidden />
                  </InputAdornment>
          }
        }
      }
    }} />
    </Stack>
}`,...m.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Suteikiamų teisių aprašymas',
    multiline: true,
    slotProps: {
      wrapper: {
        labelOnTop: true,
        description: 'Pagalbinis tekstas'
      },
      field: {
        rows: 4,
        placeholder: 'Pvz., atstovauti VMI, pateikti prašymus ir gauti dokumentus'
      }
    }
  }
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3} sx={{
    maxWidth: 600
  }}>
      <RcSesTextField label='Custom input' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        slotProps: {
          input: {
            sx: {
              '& .MuiInputBase-input': {
                fontSize: '20px',
                padding: '4px 8px'
              }
            }
          }
        }
      }
    }} />
      <RcSesTextField label='Callback input' slotProps={{
      wrapper: {
        labelOnTop: true
      },
      field: {
        slotProps: {
          input: () => ({
            sx: [{
              '& .MuiInputBase-input': {
                fontSize: '18px'
              }
            }, activeTheme => ({
              '& .MuiInputBase-input': {
                fontSize: '24px',
                padding: activeTheme.spacing(1)
              }
            })]
          })
        }
      }
    }} />
    </Stack>
}`,...x.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <Stack spacing={3} sx={{
    maxWidth: 600
  }}>
      {(['small', 'large'] as const).map(size => <div key={size} role='group' aria-label={\`Loading \${size}\`}>
          <RcSesTextField label={\`Kraunama (\${size})\`} slotProps={{
        wrapper: {
          labelOnTop: true
        },
        field: {
          placeholder: 'Ieškoma…',
          slotProps: {
            htmlInput: {
              'aria-busy': true
            },
            input: {
              endAdornment: <InputAdornment position='end'>
                        <RcSesLoadingSpinner size={size} />
                      </InputAdornment>
            }
          }
        }
      }} />
        </div>)}
    </Stack>
}`,...k.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: inputArgs,
  decorators: inputDecorators
}`,...g.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    errorText: 'Įveskite reikšmę'
  },
  decorators: inputDecorators
}`,...T.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    readOnly: true,
    defaultValue: 'Galima pažymėti ir kopijuoti'
  },
  decorators: inputDecorators
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    disabled: true,
    defaultValue: 'Tekstas'
  },
  decorators: inputDecorators
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    required: false
  },
  decorators: inputDecorators
}`,...h.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    loading: true
  },
  decorators: inputDecorators
}`,...P.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    preset: 'password',
    label: 'Slaptažodis',
    defaultValue: 'Slaptas123!'
  },
  decorators: inputDecorators
}`,...j.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    preset: 'phone',
    label: 'Telefonas',
    defaultValue: '600 00000'
  },
  decorators: inputDecorators
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    preset: 'number',
    label: 'Suma',
    suffix: '€',
    defaultValue: '12,00'
  },
  decorators: inputDecorators
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...inputArgs,
    preset: 'search',
    label: 'Paieška',
    defaultValue: 'Registrai'
  },
  decorators: inputDecorators
}`,...v.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <Stack spacing={3}>
      <RcSesTextField label='Vardas, pavardė' required defaultValue='Jonas Jonaitis' helperText='Kaip nurodyta dokumentuose' />
      <RcSesTextField preset='search' required placeholder='Ieškoti paslaugų' slotProps={{
      htmlInput: {
        'aria-label': 'Paieška'
      }
    }} />
      <RcSesTextField preset='password' label='Slaptažodis' required defaultValue='Slaptas123!' helperText='Mažiausiai 8 simboliai' />
      <RcSesTextField preset='phone' label='Telefonas' required defaultValue='600 00000' />
      <RcSesTextField preset='number' label='Suma' required suffix='€' defaultValue='12,00' />
    </Stack>
}`,...F.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <Stack spacing={3}>
      <RcSesTextField label='El. paštas' required leading={<EnvelopeSimpleIcon size={20} aria-hidden />} type='email' />
      <RcSesTextField label='Svoris' preset='number' required suffix='kg' />
      <RcSesTextField label='Kodas' required prefix='LT' />
      <RcSesTextField label='Ilga etiketė, kuri prireikus laužoma ir neturi būti nukirsta' required defaultValue={'Labai ilga įmonės pavadinimo reikšmė '.repeat(8)} />
    </Stack>
}`,...R.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <Stack spacing={3}>
      <RcSesTextField label='Tuščias laukas' required placeholder='Tekstas' helperText='Pagalbinis tekstas' explainer='Lauko paaiškinimas' />
      <RcSesTextField label='Užpildytas laukas' required defaultValue='Įvesta reikšmė' />
      <RcSesTextField label='Klaida' required errorText='Įveskite reikšmę' helperText='Pagalbinis tekstas lieka matomas kartu su klaida' />
      <RcSesTextField label='Tik skaitymui' readOnly required defaultValue='Galima fokusuoti ir kopijuoti' />
      <RcSesTextField label='Išjungtas laukas' disabled required defaultValue='Tekstas' helperText='Pagalbinis tekstas' />
      <RcSesTextField label='Kraunama' loading required />
      <RcSesTextField label='Papildomas laukas' />
    </Stack>
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <ControlledDemo />
}`,...O.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <FormDemo />
}`,...q.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: inputDecorators,
  render: () => <Stack component='form' spacing={2}>
      <RcSesTextField preset='search' label='Paieška' required defaultValue='' />
      <Button type='reset'>Išvalyti formą</Button>
    </Stack>
}`,...A.parameters?.docs?.source}}};const wr=["SharedInputStates","Main","TokenStates","Adornments","Multiline","InputStyleOverrides","Loading","Input","Error","ReadOnly","Disabled","Optional","LoadingState","Password","Phone","Number","Search","Presets","PresetAdornments","InputStates","Controlled","Form","NativeReset"];export{m as Adornments,O as Controlled,f as Disabled,T as Error,q as Form,g as Input,I as InputStates,x as InputStyleOverrides,k as Loading,P as LoadingState,u as Main,b as Multiline,A as NativeReset,y as Number,h as Optional,j as Password,w as Phone,R as PresetAdornments,F as Presets,S as ReadOnly,v as Search,d as SharedInputStates,c as TokenStates,wr as __namedExportsOrder,jr as default};
//# sourceMappingURL=TextField.stories-c9ARmFsq.js.map
