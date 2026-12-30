import { ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, test, vi } from 'vitest'

import theme from '@/theme/light'

import RcSesFileDropzone from '.'

interface FormModel {
  fileDropzone: File[]
}

type WrapperProps = Partial<React.ComponentProps<typeof RcSesFileDropzone>> & {
  defaultFiles?: File[]
  onValue?: (files: File[]) => void
  withReset?: boolean
}

const TestWrapper = ({
  defaultFiles = [],
  onValue,
  withReset = false,
  ...props
}: WrapperProps) => {
  const { control, reset } = useForm<FormModel>({
    mode: 'all',
    defaultValues: { fileDropzone: defaultFiles },
  })
  const value = useWatch({ control, name: 'fileDropzone' })
  onValue?.(value)

  return (
    <ThemeProvider theme={theme}>
      <RcSesFileDropzone
        id='dropzone'
        name='fileDropzone'
        control={control}
        label='Dokumentas'
        {...props}
      />
      {withReset && (
        <button type='button' onClick={() => reset()}>
          Reset
        </button>
      )}
    </ThemeProvider>
  )
}

const pdf = (name: string, content = 'content') =>
  new File([content], name, { type: 'application/pdf' })

/** Selects files through the hidden input, as the file dialog would. */
const selectFiles = (container: HTMLElement, files: File[]) => {
  const input = container.querySelector('input[type="file"]') as HTMLInputElement
  Object.defineProperty(input, 'files', { value: files, configurable: true })
  fireEvent.change(input)
}

const getUploadArea = () => screen.getByRole('button', { name: /Nutempkite/ })
const getFileList = () => screen.getByRole('list', { name: 'Įkelti failai' })

describe('RcSesFileDropzone', () => {
  describe('Rendering', () => {
    test('renders label, description and the default hint', () => {
      render(<TestWrapper description='Įkelkite dokumentą.' />)
      expect(screen.getByText('Dokumentas')).toBeInTheDocument()
      expect(screen.getByText('Įkelkite dokumentą.')).toBeInTheDocument()
      expect(getUploadArea()).toHaveTextContent(
        'Nutempkite failus čia arba įkelkite iš kompiuterio',
      )
    })

    test('uses the singular hint when maxFiles = 1', () => {
      render(<TestWrapper slotProps={{ dropzone: { maxFiles: 1 } }} />)
      expect(getUploadArea()).toHaveTextContent(
        'Nutempkite failą čia arba įkelkite iš kompiuterio',
      )
    })

    test('renders a custom hint and constraints', () => {
      render(
        <TestWrapper
          hint='Įkelkite sutartį'
          slotProps={{ wrapper: { constraints: 'Maks. 5 MB.' } }}
        />,
      )
      expect(screen.getByText('Įkelkite sutartį')).toBeInTheDocument()
      expect(screen.getByText('Maks. 5 MB.')).toBeInTheDocument()
    })

    test('upload area is a button named by the label and hint', () => {
      render(<TestWrapper />)
      expect(getUploadArea()).toHaveAccessibleName(
        expect.stringContaining('Dokumentas') as string,
      )
    })

    test('disabled field disables the input and the upload area', () => {
      const { container } = render(<TestWrapper disabled />)
      expect(container.querySelector('input[type="file"]')).toBeDisabled()
      expect(getUploadArea()).toHaveAttribute('aria-disabled', 'true')
    })
  })

  describe('Adding files', () => {
    test('keeps earlier files and appends new ones to the end', async () => {
      const { container } = render(<TestWrapper defaultFiles={[pdf('a.pdf')]} />)

      selectFiles(container, [pdf('b.pdf', 'bb')])
      await waitFor(() => expect(screen.getByText('b.pdf')).toBeInTheDocument())

      selectFiles(container, [pdf('c.pdf', 'ccc')])
      await waitFor(() => expect(screen.getByText('c.pdf')).toBeInTheDocument())

      const rows = within(getFileList()).getAllByRole('listitem')
      expect(rows.map((row) => row.textContent)).toEqual([
        expect.stringContaining('a.pdf'),
        expect.stringContaining('b.pdf'),
        expect.stringContaining('c.pdf'),
      ])
    })

    test("calls the consumer's onDrop without replacing the component's handling", async () => {
      const onDrop = vi.fn()
      const { container } = render(
        <TestWrapper
          defaultFiles={[pdf('a.pdf')]}
          slotProps={{ dropzone: { onDrop } }}
        />,
      )

      selectFiles(container, [pdf('b.pdf', 'bb')])

      await waitFor(() => expect(onDrop).toHaveBeenCalledTimes(1))
      expect(screen.getByText('a.pdf')).toBeInTheDocument()
      expect(screen.getByText('b.pdf')).toBeInTheDocument()
    })

    test("passes only the added files to the consumer's onDrop", async () => {
      const onDrop = vi.fn()
      const { container } = render(
        <TestWrapper
          defaultFiles={[pdf('a.pdf')]}
          slotProps={{ dropzone: { maxFiles: 2, onDrop } }}
        />,
      )

      selectFiles(container, [pdf('a.pdf'), pdf('b.pdf', 'bb'), pdf('c.pdf', 'ccc')])

      await waitFor(() => expect(onDrop).toHaveBeenCalledTimes(1))
      const [added, rejections] = onDrop.mock.calls[0]
      expect(added.map((file: File) => file.name)).toEqual(['b.pdf'])
      expect(rejections).toEqual([
        expect.objectContaining({
          file: expect.objectContaining({ name: 'c.pdf' }),
          errors: [expect.objectContaining({ code: 'too-many-files' })],
        }),
      ])
    })

    test('announces added files to screen readers', async () => {
      const { container } = render(<TestWrapper />)
      selectFiles(container, [pdf('a.pdf')])
      await waitFor(() =>
        expect(screen.getByRole('status')).toHaveTextContent('Įkeltas failas a.pdf.'),
      )
    })

    test('shows file type and a readable size', () => {
      const big = new File([new Uint8Array(1.1 * 1024 * 1024)], 'scan.jpg', {
        type: 'image/jpeg',
      })
      const noMime = new File(['x'.repeat(2048)], 'notes.adoc')
      render(<TestWrapper defaultFiles={[big, noMime]} />)
      expect(screen.getByText('JPG, 1,1 MB')).toBeInTheDocument()
      expect(screen.getByText('ADOC, 2 KB')).toBeInTheDocument()
    })
  })

  describe('File limit', () => {
    test('counts the limit across uploads and rejects what does not fit', async () => {
      const onValue = vi.fn()
      const { container } = render(
        <TestWrapper
          defaultFiles={[pdf('a.pdf'), pdf('b.pdf', 'bb')]}
          slotProps={{ dropzone: { maxFiles: 3 } }}
          onValue={onValue}
        />,
      )

      selectFiles(container, [pdf('c.pdf', 'ccc'), pdf('d.pdf', 'dddd')])

      await waitFor(() => expect(screen.getByText('c.pdf')).toBeInTheDocument())
      expect(onValue).toHaveBeenLastCalledWith([
        expect.objectContaining({ name: 'a.pdf' }),
        expect.objectContaining({ name: 'b.pdf' }),
        expect.objectContaining({ name: 'c.pdf' }),
      ])
      expect(
        screen.getByText('Nepridėtas: pasiektas didžiausias failų skaičius (3).'),
      ).toBeInTheDocument()
      expect(getUploadArea()).toHaveAttribute('aria-disabled', 'true')
      expect(
        screen.getByText(
          'Pasiektas didžiausias failų skaičius (3). Norėdami įkelti kitą, pašalinkite vieną iš failų.',
        ),
      ).toBeInTheDocument()
    })

    test('files stay removable at the limit, which re-enables the upload area', async () => {
      render(
        <TestWrapper
          defaultFiles={[pdf('a.pdf'), pdf('b.pdf', 'bb')]}
          slotProps={{ dropzone: { maxFiles: 2 } }}
        />,
      )
      expect(getUploadArea()).toHaveAttribute('aria-disabled', 'true')

      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti a.pdf' }))

      await waitFor(() => expect(getUploadArea()).not.toHaveAttribute('aria-disabled'))
      expect(screen.getByText('Įkelta 1 iš 2 failų.')).toBeInTheDocument()
    })
  })

  describe('Counter', () => {
    test.each([
      [5, [], 'Galite įkelti iki 5 failų.'],
      [21, [], 'Galite įkelti iki 21 failo.'],
      [12, [pdf('a.pdf'), pdf('b.pdf', 'bb')], 'Įkelta 2 iš 12 failų.'],
      [21, [pdf('a.pdf'), pdf('b.pdf', 'bb')], 'Įkelta 2 iš 21 failo.'],
      [3, [pdf('a.pdf')], 'Įkelta 1 iš 3 failų.'],
    ])('maxFiles=%i with %#: picks the right word form', (maxFiles, files, text) => {
      render(<TestWrapper defaultFiles={files} slotProps={{ dropzone: { maxFiles } }} />)
      expect(screen.getByText(text)).toBeInTheDocument()
    })

    test('is not shown without maxFiles', () => {
      render(<TestWrapper defaultFiles={[pdf('a.pdf')]} />)
      expect(screen.queryByText(/failų|failo/)).not.toBeInTheDocument()
    })

    test('is not shown when maxFiles = 1', () => {
      render(<TestWrapper slotProps={{ dropzone: { maxFiles: 1 } }} />)
      expect(screen.queryByText(/Galite įkelti/)).not.toBeInTheDocument()
    })
  })

  describe('Single file (maxFiles = 1)', () => {
    test('hides the upload area after upload and shows it again after removal', async () => {
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxFiles: 1 } }} />,
      )

      selectFiles(container, [pdf('sutartis.pdf')])
      await waitFor(() => expect(screen.getByText('sutartis.pdf')).toBeInTheDocument())
      expect(container.querySelector('input[type="file"]')).not.toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti sutartis.pdf' }))

      await waitFor(() => expect(getUploadArea()).toBeInTheDocument())
      await waitFor(() => expect(getUploadArea()).toHaveFocus())
    })
  })

  describe('Rejected files', () => {
    test('shows a localized reason for a file that is too large', async () => {
      const onValue = vi.fn()
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxSize: 1024 } }} onValue={onValue} />,
      )

      selectFiles(container, [pdf('didelis.pdf', 'x'.repeat(2048))])

      expect(
        await screen.findByText('Failas per didelis (2 KB). Maks. 1 KB.'),
      ).toBeInTheDocument()
      expect(onValue).toHaveBeenLastCalledWith([])
    })

    test('shows allowed types for a file of the wrong type', async () => {
      const { container } = render(
        <TestWrapper
          slotProps={{ dropzone: { accept: { 'application/pdf': ['.pdf'] } } }}
        />,
      )

      selectFiles(container, [new File(['x'], 'skenas.tiff', { type: 'image/tiff' })])

      expect(
        await screen.findByText('Netinkamas formatas. Leidžiami: pdf.'),
      ).toBeInTheDocument()
    })

    test('does not put the field into an error state', async () => {
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxSize: 1 } }} />,
      )
      selectFiles(container, [pdf('a.pdf')])
      await screen.findByText(/Failas per didelis/)
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    test('can be removed', async () => {
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxSize: 1 } }} />,
      )
      selectFiles(container, [pdf('a.pdf')])
      await screen.findByText(/Failas per didelis/)

      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti a.pdf' }))

      await waitFor(() =>
        expect(screen.queryByText(/Failas per didelis/)).not.toBeInTheDocument(),
      )
    })
  })

  describe('Duplicate files', () => {
    test('are not added and a message is shown below the list', async () => {
      const { container } = render(<TestWrapper defaultFiles={[pdf('a.pdf')]} />)

      selectFiles(container, [pdf('a.pdf')])

      const message = 'Failas „a.pdf“ jau įkeltas, todėl antrą kartą nepridėtas.'
      await waitFor(() => expect(screen.getAllByText(message).length).toBeGreaterThan(0))
      expect(within(getFileList()).getAllByRole('listitem')).toHaveLength(1)
    })

    test('within one selection are added once', async () => {
      const { container } = render(<TestWrapper />)
      selectFiles(container, [pdf('a.pdf'), pdf('a.pdf')])
      await waitFor(() =>
        expect(within(getFileList()).getAllByRole('listitem')).toHaveLength(1),
      )
    })
  })

  describe('Removal and focus', () => {
    const threeFiles = () => [pdf('a.pdf'), pdf('b.pdf', 'bb'), pdf('c.pdf', 'ccc')]

    test('remove button has an aria-label with the file name', () => {
      render(<TestWrapper defaultFiles={[pdf('Įgaliojimas.pdf')]} />)
      expect(
        screen.getByRole('button', { name: 'Pašalinti Įgaliojimas.pdf' }),
      ).toBeInTheDocument()
    })

    test('moves focus to the next row', async () => {
      render(<TestWrapper defaultFiles={threeFiles()} />)
      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti b.pdf' }))
      await waitFor(() => expect(document.activeElement).toHaveTextContent('c.pdf'))
    })

    test('moves focus to the previous row when the last one is removed', async () => {
      render(<TestWrapper defaultFiles={threeFiles()} />)
      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti c.pdf' }))
      await waitFor(() => expect(document.activeElement).toHaveTextContent('b.pdf'))
    })

    test('moves focus to the upload area when the list is empty', async () => {
      render(<TestWrapper defaultFiles={[pdf('a.pdf')]} />)
      fireEvent.click(screen.getByRole('button', { name: 'Pašalinti a.pdf' }))
      await waitFor(() => expect(getUploadArea()).toHaveFocus())
      expect(screen.getByRole('status')).toHaveTextContent('Failas a.pdf pašalintas.')
    })

    test('moves focus to the last file when the last rejected row is removed at the limit', async () => {
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxFiles: 2 } }} />,
      )
      selectFiles(container, [pdf('a.pdf'), pdf('b.pdf', 'bb'), pdf('c.pdf', 'ccc')])

      fireEvent.click(await screen.findByRole('button', { name: 'Pašalinti c.pdf' }))

      await waitFor(() => expect(document.activeElement).toHaveTextContent('b.pdf'))
    })

    test('moves focus to the file when the upload area is hidden (maxFiles = 1)', async () => {
      const { container } = render(
        <TestWrapper slotProps={{ dropzone: { maxFiles: 1 } }} />,
      )
      selectFiles(container, [pdf('a.pdf'), pdf('b.pdf', 'bb')])

      fireEvent.click(await screen.findByRole('button', { name: 'Pašalinti b.pdf' }))

      await waitFor(() => expect(document.activeElement).toHaveTextContent('a.pdf'))
    })
  })

  describe('Reset', () => {
    test('clears rejected rows and duplicate messages', async () => {
      const { container } = render(
        <TestWrapper withReset slotProps={{ dropzone: { maxFiles: 2 } }} />,
      )
      selectFiles(container, [
        pdf('a.pdf'),
        pdf('a.pdf'),
        pdf('b.pdf', 'bb'),
        pdf('c.pdf', 'ccc'),
      ])
      await screen.findByRole('button', { name: 'Pašalinti c.pdf' })
      const duplicateMessage = 'Failas „a.pdf“ jau įkeltas, todėl antrą kartą nepridėtas.'
      const visibleMessages = () =>
        screen
          .queryAllByText(duplicateMessage)
          .filter((element) => !element.closest('[role="status"]'))
      expect(visibleMessages()).toHaveLength(1)

      fireEvent.click(screen.getByRole('button', { name: 'Reset' }))

      await waitFor(() =>
        expect(
          screen.queryByRole('list', { name: 'Įkelti failai' }),
        ).not.toBeInTheDocument(),
      )
      expect(visibleMessages()).toHaveLength(0)
    })

    describe('with an empty string as the default value', () => {
      // `reset()` sets '' over '', so the value alone does not show the reset.
      const StringDefaultWrapper = ({
        onSubmitted,
        resetOnSubmit = true,
      }: {
        onSubmitted?: () => void
        resetOnSubmit?: boolean
      }) => {
        const { control, handleSubmit, reset } = useForm<{ file: File[] | '' }>({
          defaultValues: { file: '' },
        })

        return (
          <ThemeProvider theme={theme}>
            <form
              onSubmit={handleSubmit(() => {
                if (resetOnSubmit) reset()
                onSubmitted?.()
              })}
            >
              <RcSesFileDropzone
                id='dropzone'
                name='file'
                control={control}
                label='Dokumentas'
                slotProps={{ dropzone: { maxSize: 1 } }}
              />
              <button type='submit'>Submit</button>
            </form>
          </ThemeProvider>
        )
      }

      const rejectionMessage = /Failas per didelis/

      test('clears a rejected row when the form is reset after a submit', async () => {
        const { container } = render(<StringDefaultWrapper />)
        selectFiles(container, [pdf('didelis.pdf')])
        await screen.findByText(rejectionMessage)

        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        await waitFor(() =>
          expect(screen.queryByText(rejectionMessage)).not.toBeInTheDocument(),
        )
      })

      test('keeps a rejected row after a submit without a reset', async () => {
        const onSubmitted = vi.fn()
        const { container } = render(
          <StringDefaultWrapper onSubmitted={onSubmitted} resetOnSubmit={false} />,
        )
        selectFiles(container, [pdf('didelis.pdf')])
        await screen.findByText(rejectionMessage)

        fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

        await waitFor(() => expect(onSubmitted).toHaveBeenCalled())
        expect(screen.getByText(rejectionMessage)).toBeInTheDocument()
      })
    })
  })

  describe('Field validation', () => {
    test('shows the field error', () => {
      render(<TestWrapper errors={{ message: 'Įkelkite dokumentą', type: 'required' }} />)
      expect(screen.getByRole('alert')).toHaveTextContent('Įkelkite dokumentą')
    })

    test('marks the upload area invalid only when there is an error', () => {
      const { rerender } = render(<TestWrapper />)
      expect(getUploadArea()).not.toHaveAttribute('aria-invalid')

      rerender(<TestWrapper errors={{ type: 'required' }} />)
      expect(getUploadArea()).toHaveAttribute('aria-invalid', 'true')
    })

    test('shows the default required message', () => {
      render(<TestWrapper errors={{ type: 'required' }} />)
      expect(screen.getByRole('alert')).toHaveTextContent('Įkelkite bent vieną dokumentą')
    })

    test('marks required fields', () => {
      render(<TestWrapper rules={{ required: true }} />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    test('passes accept to the input', () => {
      const { container } = render(
        <TestWrapper
          slotProps={{ dropzone: { accept: { 'application/pdf': ['.pdf'] } } }}
        />,
      )
      const input = container.querySelector('input[type="file"]') as HTMLInputElement
      expect(input.accept).toContain('.pdf')
    })
  })
})
