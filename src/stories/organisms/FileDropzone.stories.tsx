import { Meta, StoryObj } from '@storybook/react-vite'
import { useForm } from 'react-hook-form'
import { expect, fireEvent, within } from 'storybook/test'

import RcSesFileDropzone from '@/components/form/inputs/FileDropzone'

interface FormModel {
  fileDropzone: File[]
}

const meta: Meta<typeof RcSesFileDropzone> = {
  title: 'Organisms/FileDropzone',
  component: RcSesFileDropzone,
  argTypes: {
    control: { table: { disable: true } },
    errors: { table: { disable: true } },
    rules: { table: { disable: true } },
    name: { table: { disable: true } },
    id: { table: { disable: true } },
    forceState: { table: { disable: true } },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'File upload with the Dropzone layout. New files are appended to the list, ' +
          'the limit (`slotProps.dropzone.maxFiles`) is counted across all uploads, ' +
          'rejected and duplicate files are reported without blocking the form.',
      },
    },
  },
}

export default meta

type Story = StoryObj<typeof RcSesFileDropzone>

const ACCEPT = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg'],
  'image/png': ['.png'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/asciidoc': ['.adoc'],
}
const MAX_SIZE = 5 * 1024 * 1024

const file = (name: string, type: string, bytes = 245 * 1024) =>
  new File([new Uint8Array(bytes)], name, { type })

const authorisation = () => file('Įgaliojimas_2026-10-27.pdf', 'application/pdf')
const identity = () => file('Asmens_dokumentas.jpg', 'image/jpeg', 1.1 * 1024 * 1024)
const extract = () => file('Registro_israsas.pdf', 'application/pdf', 310 * 1024)

function DropzoneRender(
  props: React.ComponentProps<typeof RcSesFileDropzone> & { defaultFiles?: File[] },
) {
  const { defaultFiles = [], slotProps, ...restProps } = props
  const { control } = useForm<FormModel>({
    mode: 'all',
    defaultValues: { fileDropzone: defaultFiles },
  })

  return (
    <RcSesFileDropzone
      id='dropzone'
      name='fileDropzone'
      control={control}
      label='Dokumentas'
      description='Įkelkite dokumentą, patvirtinantį atstovavimą.'
      {...restProps}
      slotProps={{
        ...slotProps,
        dropzone: { accept: ACCEPT, maxSize: MAX_SIZE, ...slotProps?.dropzone },
        wrapper: {
          constraints: 'Maks. 5 MB. Leidžiami tipai: pdf, jpg, png, docx, adoc.',
          ...slotProps?.wrapper,
        },
      }}
    />
  )
}

/** Selects files through the hidden input, as the file dialog would. */
const selectFiles = (canvasElement: HTMLElement, files: File[]) => {
  const input = canvasElement.querySelector('input[type="file"]') as HTMLInputElement
  Object.defineProperty(input, 'files', { value: files, configurable: true })
  fireEvent.change(input)
}

export const DropzoneRest: Story = {
  render: () => <DropzoneRender />,
  parameters: {
    docs: { description: { story: 'Empty upload area with a dashed border.' } },
  },
}

export const DropzoneHover: Story = {
  render: () => <DropzoneRender forceState='Hover' defaultFiles={[authorisation()]} />,
  parameters: {
    docs: { description: { story: 'Hover: the border turns blue.' } },
  },
}

export const DropzoneDragOver: Story = {
  render: () => (
    <DropzoneRender forceState='Drag-over' defaultFiles={[authorisation()]} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A file is dragged over the area: light blue background, "Paleiskite failus čia".',
      },
    },
  },
}

export const DropzoneFocus: Story = {
  render: () => <DropzoneRender forceState='Focus' defaultFiles={[authorisation()]} />,
  parameters: {
    docs: {
      description: { story: 'Keyboard focus: 2px solid blue border (`:focus-visible`).' },
    },
  },
}

export const DropzoneDisabled: Story = {
  render: () => <DropzoneRender disabled defaultFiles={[authorisation()]} />,
  parameters: {
    docs: { description: { story: 'Disabled field: nothing can be added or removed.' } },
  },
}

export const DropzoneError: Story = {
  render: () => (
    <DropzoneRender rules={{ required: true }} errors={{ type: 'required' }} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Field validation error, e.g. the field is required and there are no valid files. ' +
          'Rejected files alone never put the field into this state.',
      },
    },
  },
}

export const DropzoneWithFiles: Story = {
  render: () => (
    <DropzoneRender defaultFiles={[authorisation(), identity(), extract()]} />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Files are appended to the end of the list; the upload area stays visible above it.',
      },
    },
  },
}

export const DropzoneWithCounter: Story = {
  render: () => (
    <DropzoneRender
      defaultFiles={[authorisation(), identity(), extract()]}
      slotProps={{ dropzone: { maxFiles: 5 } }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'With `maxFiles` > 1 the counter shows "Įkelta 3 iš 5 failų."',
      },
    },
  },
}

export const DropzoneLimitReached: Story = {
  render: () => (
    <DropzoneRender
      defaultFiles={[authorisation(), identity()]}
      slotProps={{ dropzone: { maxFiles: 2 } }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'At the limit the upload area stays visible but inactive. Files stay removable; ' +
          'removing one re-enables the area.',
      },
    },
  },
}

export const DropzoneSingleFile: Story = {
  render: () => (
    <DropzoneRender
      label='Pirkimo sutartis'
      description='Įkelkite vieną failą: maks. 5 MB, pdf arba jpg.'
      defaultFiles={[file('Pirkimo_sutartis.pdf', 'application/pdf', 1.2 * 1024 * 1024)]}
      slotProps={{ dropzone: { maxFiles: 1 } }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`maxFiles` = 1: no counter, singular texts. The upload area is replaced by the ' +
          'file row and comes back when the file is removed.',
      },
    },
  },
}

export const DropzoneWithRejectedFiles: Story = {
  render: () => <DropzoneRender defaultFiles={[authorisation()]} />,
  play: async ({ canvasElement }) => {
    selectFiles(canvasElement, [
      file('Skenuotas_dokumentas.tiff', 'image/tiff'),
      file('Nuosavybes_dokumentai.pdf', 'application/pdf', 12 * 1024 * 1024),
    ])
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByText('Failas per didelis (12 MB). Maks. 5 MB.'),
    ).toBeInTheDocument()
  },
  parameters: {
    docs: {
      story: { autoplay: true },
      description: {
        story:
          'A file of the wrong type or too large is shown as an error row with the reason ' +
          'and only "Pašalinti". It is not added to the form value.',
      },
    },
  },
}

export const DropzoneDuplicateFile: Story = {
  render: () => (
    <DropzoneRender
      defaultFiles={[authorisation(), identity()]}
      slotProps={{ dropzone: { maxFiles: 5 } }}
    />
  ),
  play: async ({ canvasElement }) => {
    selectFiles(canvasElement, [authorisation()])
    const canvas = within(canvasElement)
    await expect(
      (await canvas.findAllByText(/jau įkeltas, todėl antrą kartą nepridėtas/)).length,
    ).toBeGreaterThan(0)
  },
  parameters: {
    docs: {
      story: { autoplay: true },
      description: {
        story:
          'A file with the same name and size is not added again; a message under the ' +
          'list explains why.',
      },
    },
  },
}
