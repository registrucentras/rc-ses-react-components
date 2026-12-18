import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import { Trans, useTranslation } from 'react-i18next'

import { UploadSimpleIcon } from '@/assets/icons/phosphorIcons'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

import { type StateType, getFileDropzoneSx } from '../utils/getFileDropzoneSx'

interface DropzoneAreaProps {
  /** From react-dropzone's `getRootProps`, including its `ref`. */
  rootProps: React.HTMLAttributes<HTMLElement>
  inputProps: React.InputHTMLAttributes<HTMLInputElement>
  hintId: string
  constraintsId: string
  /** Custom hint; when omitted, the default "Nutempkite failą čia arba įkelkite…" text. */
  hint?: React.ReactNode
  constraints?: string
  state: StateType
  hasError: boolean
  isSingleFile: boolean
}

function DropzoneArea({
  rootProps,
  inputProps,
  hintId,
  constraintsId,
  hint,
  constraints,
  state,
  hasError,
  isSingleFile,
}: DropzoneAreaProps) {
  const { t } = useTranslation('input', { keyPrefix: 'components.RcSesFileDropzone' })
  const isDisabled = state === 'Disabled'
  const isDragOver = state === 'Drag-over'
  const number = isSingleFile ? 'singular' : 'plural'

  const renderHint = () => {
    if (isDragOver) return t(`dragOverHint.${number}`)
    if (hint) return hint
    return (
      <Trans
        t={t}
        i18nKey={`hint.${number}`}
        components={{
          1: (
            <Box
              component='span'
              sx={
                isDisabled
                  ? undefined
                  : { color: colorTokens['text-link'], textDecoration: 'underline' }
              }
            />
          ),
        }}
      />
    )
  }

  return (
    <Box {...rootProps} sx={getFileDropzoneSx(state, hasError)}>
      <input {...inputProps} />
      <Stack
        direction='row'
        sx={{ alignItems: 'center', gap: spacingRoleBasedTokens['space-16'] }}
      >
        <Box
          aria-hidden
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            borderRadius: 'var(--rc-radius-10, 10px)',
            backgroundColor:
              isDragOver || isDisabled ? 'transparent' : colorTokens['surface-sunken'],
            flexShrink: 0,
          }}
        >
          <UploadSimpleIcon
            size={24}
            color={
              isDisabled ? colorTokens['text-disabled'] : colorTokens['text-default']
            }
          />
        </Box>
        <Stack sx={{ gap: spacingRoleBasedTokens['space-4'], flexGrow: 1, minWidth: 0 }}>
          <Typography
            id={hintId}
            component='span'
            sx={{
              color: isDisabled
                ? colorTokens['text-disabled']
                : colorTokens['text-default'],
              fontSize: typographyTokens['font-size-body-regular'],
              fontWeight: typographyTokens['font-weight-body-regular'],
              lineHeight: typographyTokens['line-height-body-regular'],
            }}
          >
            {renderHint()}
          </Typography>
          {constraints && (
            <Typography
              id={constraintsId}
              component='span'
              sx={{
                color: isDisabled
                  ? colorTokens['text-disabled']
                  : colorTokens['text-secondary'],
                fontSize: typographyTokens['font-size-body-caption'],
                fontWeight: typographyTokens['font-weight-body-caption'],
                lineHeight: typographyTokens['line-height-body-caption'],
              }}
            >
              {constraints}
            </Typography>
          )}
        </Stack>
      </Stack>
    </Box>
  )
}

export default DropzoneArea
