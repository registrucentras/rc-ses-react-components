import{j as e}from"./iframe-u1OROjgQ.js";import{u as S}from"./index.esm-CC87DF2K.js";import{R as v}from"./index-B6RUBE03.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-rMWlpaWz.js";import"./index-Cu3lX1RO.js";import"./Box-BNDJplq5.js";import"./generateUtilityClasses-DGi4yQgU.js";import"./Stack-CW5p-NdA.js";import"./styled-CySMdRx5.js";import"./useThemeProps-oMxXPMDo.js";import"./getThemeProps-CaaNM7SA.js";import"./memoTheme-N2XVcqMb.js";import"./Typography-D2UMz4Tv.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./index-C7mbEebW.js";import"./index-BEgyFBvi.js";import"./CircularProgress-U4K1R0dv.js";import"./utils-CDc0CroC.js";import"./Button-DD1N0XcR.js";import"./ButtonBase-a-IwyRNG.js";import"./useTheme-ChoWiPhJ.js";import"./useTimeout-CnfiO5Qp.js";import"./useReducedMotion-DEn7kluD.js";import"./useForkRef-CtIpewId.js";import"./index-D518i3LZ.js";import"./v4-Dnyct6Ft.js";const{expect:z,fireEvent:R,within:D}=__STORYBOOK_MODULE_TEST__,ae={title:"Organisms/FileDropzone",component:v,argTypes:{control:{table:{disable:!0}},errors:{table:{disable:!0}},rules:{table:{disable:!0}},name:{table:{disable:!0}},id:{table:{disable:!0}},forceState:{table:{disable:!0}}},tags:["autodocs"],parameters:{docs:{description:{component:"File upload with the Dropzone layout. New files are appended to the list, the limit (`slotProps.dropzone.maxFiles`) is counted across all uploads, rejected and duplicate files are reported without blocking the form."}}}},P={"application/pdf":[".pdf"],"image/jpeg":[".jpg"],"image/png":[".png"],"application/vnd.openxmlformats-officedocument.wordprocessingml.document":[".docx"],"text/asciidoc":[".adoc"]},_=5*1024*1024,n=(o,a,s=245*1024)=>new File([new Uint8Array(s)],o,{type:a}),t=()=>n("Įgaliojimas_2026-10-27.pdf","application/pdf"),F=()=>n("Asmens_dokumentas.jpg","image/jpeg",1.1*1024*1024),x=()=>n("Registro_israsas.pdf","application/pdf",310*1024);function r(o){const{defaultFiles:a=[],slotProps:s,...k}=o,{control:j}=S({mode:"all",defaultValues:{fileDropzone:a}});return e.jsx(v,{id:"dropzone",name:"fileDropzone",control:j,label:"Dokumentas",description:"Įkelkite dokumentą, patvirtinantį atstovavimą.",...k,slotProps:{...s,dropzone:{accept:P,maxSize:_,...s?.dropzone},wrapper:{constraints:"Maks. 5 MB. Leidžiami tipai: pdf, jpg, png, docx, adoc.",...s?.wrapper}}})}const w=(o,a)=>{const s=o.querySelector('input[type="file"]');Object.defineProperty(s,"files",{value:a,configurable:!0}),R.change(s)},i={render:()=>e.jsx(r,{}),parameters:{docs:{description:{story:"Empty upload area with a dashed border."}}}},d={render:()=>e.jsx(r,{forceState:"Hover",defaultFiles:[t()]}),parameters:{docs:{description:{story:"Hover: the border turns blue."}}}},p={render:()=>e.jsx(r,{forceState:"Drag-over",defaultFiles:[t()]}),parameters:{docs:{description:{story:'A file is dragged over the area: light blue background, "Paleiskite failus čia".'}}}},l={render:()=>e.jsx(r,{forceState:"Focus",defaultFiles:[t()]}),parameters:{docs:{description:{story:"Keyboard focus: 2px solid blue border (`:focus-visible`)."}}}},c={render:()=>e.jsx(r,{disabled:!0,defaultFiles:[t()]}),parameters:{docs:{description:{story:"Disabled field: nothing can be added or removed."}}}},m={render:()=>e.jsx(r,{rules:{required:!0},errors:{type:"required"}}),parameters:{docs:{description:{story:"Field validation error, e.g. the field is required and there are no valid files. Rejected files alone never put the field into this state."}}}},u={render:()=>e.jsx(r,{defaultFiles:[t(),F(),x()]}),parameters:{docs:{description:{story:"Files are appended to the end of the list; the upload area stays visible above it."}}}},f={render:()=>e.jsx(r,{defaultFiles:[t(),F(),x()],slotProps:{dropzone:{maxFiles:5}}}),parameters:{docs:{description:{story:'With `maxFiles` > 1 the counter shows "Įkelta 3 iš 5 failų."'}}}},h={render:()=>e.jsx(r,{defaultFiles:[t(),F()],slotProps:{dropzone:{maxFiles:2}}}),parameters:{docs:{description:{story:"At the limit the upload area stays visible but inactive. Files stay removable; removing one re-enables the area."}}}},y={render:()=>e.jsx(r,{label:"Pirkimo sutartis",description:"Įkelkite vieną failą: maks. 5 MB, pdf arba jpg.",defaultFiles:[n("Pirkimo_sutartis.pdf","application/pdf",1.2*1024*1024)],slotProps:{dropzone:{maxFiles:1}}}),parameters:{docs:{description:{story:"`maxFiles` = 1: no counter, singular texts. The upload area is replaced by the file row and comes back when the file is removed."}}}},g={render:()=>e.jsx(r,{defaultFiles:[t()]}),play:async({canvasElement:o})=>{w(o,[n("Skenuotas_dokumentas.tiff","image/tiff"),n("Nuosavybes_dokumentai.pdf","application/pdf",12*1024*1024)]);const a=D(o);await z(await a.findByText("Failas per didelis (12 MB). Maks. 5 MB.")).toBeInTheDocument()},parameters:{docs:{story:{autoplay:!0},description:{story:'A file of the wrong type or too large is shown as an error row with the reason and only "Pašalinti". It is not added to the form value.'}}}},b={render:()=>e.jsx(r,{defaultFiles:[t(),F()],slotProps:{dropzone:{maxFiles:5}}}),play:async({canvasElement:o})=>{w(o,[t()]);const a=D(o);await z((await a.findAllByText(/jau įkeltas, todėl antrą kartą nepridėtas/)).length).toBeGreaterThan(0)},parameters:{docs:{story:{autoplay:!0},description:{story:"A file with the same name and size is not added again; a message under the list explains why."}}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender />,
  parameters: {
    docs: {
      description: {
        story: 'Empty upload area with a dashed border.'
      }
    }
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender forceState='Hover' defaultFiles={[authorisation()]} />,
  parameters: {
    docs: {
      description: {
        story: 'Hover: the border turns blue.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender forceState='Drag-over' defaultFiles={[authorisation()]} />,
  parameters: {
    docs: {
      description: {
        story: 'A file is dragged over the area: light blue background, "Paleiskite failus čia".'
      }
    }
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender forceState='Focus' defaultFiles={[authorisation()]} />,
  parameters: {
    docs: {
      description: {
        story: 'Keyboard focus: 2px solid blue border (\`:focus-visible\`).'
      }
    }
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender disabled defaultFiles={[authorisation()]} />,
  parameters: {
    docs: {
      description: {
        story: 'Disabled field: nothing can be added or removed.'
      }
    }
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender rules={{
    required: true
  }} errors={{
    type: 'required'
  }} />,
  parameters: {
    docs: {
      description: {
        story: 'Field validation error, e.g. the field is required and there are no valid files. ' + 'Rejected files alone never put the field into this state.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender defaultFiles={[authorisation(), identity(), extract()]} />,
  parameters: {
    docs: {
      description: {
        story: 'Files are appended to the end of the list; the upload area stays visible above it.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender defaultFiles={[authorisation(), identity(), extract()]} slotProps={{
    dropzone: {
      maxFiles: 5
    }
  }} />,
  parameters: {
    docs: {
      description: {
        story: 'With \`maxFiles\` > 1 the counter shows "Įkelta 3 iš 5 failų."'
      }
    }
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender defaultFiles={[authorisation(), identity()]} slotProps={{
    dropzone: {
      maxFiles: 2
    }
  }} />,
  parameters: {
    docs: {
      description: {
        story: 'At the limit the upload area stays visible but inactive. Files stay removable; ' + 'removing one re-enables the area.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender label='Pirkimo sutartis' description='Įkelkite vieną failą: maks. 5 MB, pdf arba jpg.' defaultFiles={[file('Pirkimo_sutartis.pdf', 'application/pdf', 1.2 * 1024 * 1024)]} slotProps={{
    dropzone: {
      maxFiles: 1
    }
  }} />,
  parameters: {
    docs: {
      description: {
        story: '\`maxFiles\` = 1: no counter, singular texts. The upload area is replaced by the ' + 'file row and comes back when the file is removed.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender defaultFiles={[authorisation()]} />,
  play: async ({
    canvasElement
  }) => {
    selectFiles(canvasElement, [file('Skenuotas_dokumentas.tiff', 'image/tiff'), file('Nuosavybes_dokumentai.pdf', 'application/pdf', 12 * 1024 * 1024)]);
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('Failas per didelis (12 MB). Maks. 5 MB.')).toBeInTheDocument();
  },
  parameters: {
    docs: {
      story: {
        autoplay: true
      },
      description: {
        story: 'A file of the wrong type or too large is shown as an error row with the reason ' + 'and only "Pašalinti". It is not added to the form value.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <DropzoneRender defaultFiles={[authorisation(), identity()]} slotProps={{
    dropzone: {
      maxFiles: 5
    }
  }} />,
  play: async ({
    canvasElement
  }) => {
    selectFiles(canvasElement, [authorisation()]);
    const canvas = within(canvasElement);
    await expect((await canvas.findAllByText(/jau įkeltas, todėl antrą kartą nepridėtas/)).length).toBeGreaterThan(0);
  },
  parameters: {
    docs: {
      story: {
        autoplay: true
      },
      description: {
        story: 'A file with the same name and size is not added again; a message under the ' + 'list explains why.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}};const se=["DropzoneRest","DropzoneHover","DropzoneDragOver","DropzoneFocus","DropzoneDisabled","DropzoneError","DropzoneWithFiles","DropzoneWithCounter","DropzoneLimitReached","DropzoneSingleFile","DropzoneWithRejectedFiles","DropzoneDuplicateFile"];export{c as DropzoneDisabled,p as DropzoneDragOver,b as DropzoneDuplicateFile,m as DropzoneError,l as DropzoneFocus,d as DropzoneHover,h as DropzoneLimitReached,i as DropzoneRest,y as DropzoneSingleFile,f as DropzoneWithCounter,u as DropzoneWithFiles,g as DropzoneWithRejectedFiles,se as __namedExportsOrder,ae as default};
//# sourceMappingURL=FileDropzone.stories-C2S3obzb.js.map
