import { Stack, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { colorTokens } from '@/theme/colorTokens'
import { typographyTokens } from '@/theme/typographyTokens'

interface DropzoneFooterProps {
  counterId: string
  errorId: string
  maxFiles?: number
  fileCount: number
  /** Replaces the built-in counter text. */
  counter?: string
  helper?: string
  duplicateNames: string[]
  errors?: { message?: string; type?: string }
}

const captionSx = {
  fontSize: typographyTokens['font-size-body-caption'],
  lineHeight: typographyTokens['line-height-body-caption'],
}

/**
 * The counter is shown only when `maxFiles` is greater than 1. The word form of
 * "failas" follows the number (`count`), so i18next picks "iki 21 failo" but
 * "iki 5 failų". It stays grey at the limit: reaching it is not an error.
 */
function DropzoneFooter({
  counterId,
  errorId,
  maxFiles,
  fileCount,
  counter,
  helper,
  duplicateNames,
  errors,
}: DropzoneFooterProps) {
  const { t } = useTranslation('input', { keyPrefix: 'components.RcSesFileDropzone' })

  const counterText = (() => {
    if (!maxFiles || maxFiles <= 1) return null
    if (counter) return counter
    if (fileCount >= maxFiles) return t('counterLimitReached', { maxFiles })
    if (fileCount === 0) return t('counterEmpty', { count: maxFiles })
    return t('counterProgress', { count: maxFiles, fileCount })
  })()

  const errorText = errors
    ? errors.message || (errors.type === 'required' ? t('errors.fieldRequired') : '')
    : ''

  if (!counterText && !helper && duplicateNames.length === 0 && !errorText) return null

  return (
    <Stack>
      {counterText && (
        <Typography
          id={counterId}
          sx={{ ...captionSx, color: colorTokens['text-secondary'] }}
        >
          {counterText}
        </Typography>
      )}

      {duplicateNames.map((fileName) => (
        <Typography
          key={fileName}
          sx={{ ...captionSx, color: colorTokens['text-secondary'] }}
        >
          {t('duplicateFile', { fileName })}
        </Typography>
      ))}

      {helper && (
        <Typography sx={{ ...captionSx, color: colorTokens['text-secondary'] }}>
          {helper}
        </Typography>
      )}

      {errorText && (
        <Typography
          id={errorId}
          role='alert'
          sx={{ ...captionSx, color: colorTokens['status-error-text'] }}
        >
          {errorText}
        </Typography>
      )}
    </Stack>
  )
}

export default DropzoneFooter
