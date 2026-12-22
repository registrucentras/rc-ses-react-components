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
  counter?: string
  helper?: string
  duplicateNames: string[]
  errors?: { message?: string; type?: string }
  disabled?: boolean
}

const captionSx = {
  fontSize: typographyTokens['font-size-body-caption'],
  lineHeight: typographyTokens['line-height-body-caption'],
}

/** `count` is the number the plural form follows ("iki 21 failo", "iki 5 failų"). */
function DropzoneFooter({
  counterId,
  errorId,
  maxFiles,
  fileCount,
  counter,
  helper,
  duplicateNames,
  errors,
  disabled = false,
}: DropzoneFooterProps) {
  const { t } = useTranslation('input', { keyPrefix: 'components.RcSesFileDropzone' })
  const textSx = {
    ...captionSx,
    color: disabled ? colorTokens['text-disabled'] : colorTokens['text-secondary'],
  }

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
        <Typography id={counterId} sx={textSx}>
          {counterText}
        </Typography>
      )}

      {duplicateNames.map((fileName) => (
        <Typography key={fileName} sx={textSx}>
          {t('duplicateFile', { fileName })}
        </Typography>
      ))}

      {helper && <Typography sx={textSx}>{helper}</Typography>}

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
