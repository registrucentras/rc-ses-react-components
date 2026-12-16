import { Box, Stack } from '@mui/material'
import type { CSSProperties } from 'react'
import { useForm } from 'react-hook-form'

import FileUpload from '@/components/form/inputs/FileUpload'

export default function FileUploadTokenPreview({
  overrides = false,
}: {
  overrides?: boolean
}) {
  const { control } = useForm({
    defaultValues: {
      empty: null,
      disabled: null,
      error: null,
    },
  })
  return (
    <Stack
      spacing={2}
      sx={{ maxWidth: '700px' }}
      style={
        overrides
          ? ({
              '--rc-color-surface-base': '#fffaf0',
              '--rc-color-border-default': '#a56835',
              '--rc-color-border-focus': '#8b4513',
              '--rc-color-status-error-border': '#a02040',
              '--rc-radius-input': '12px',
            } as CSSProperties)
          : undefined
      }
    >
      {(['empty', 'disabled', 'error'] as const).map((name) => (
        <Box key={name}>
          <FileUpload
            id={`file-token-${name}`}
            name={name}
            control={control}
            label={`Document / ${name}`}
            disabled={name === 'disabled'}
            errors={
              name === 'error'
                ? { type: 'required', message: 'Upload a document' }
                : undefined
            }
            slotProps={{ wrapper: { labelOnTop: true, description: 'PDF, JPG or PNG' } }}
          />
        </Box>
      ))}
    </Stack>
  )
}
