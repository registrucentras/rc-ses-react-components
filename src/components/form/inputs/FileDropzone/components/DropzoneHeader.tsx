import { Box, Typography } from '@mui/material'
import React from 'react'

import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

interface DropzoneHeaderProps {
  inputId: string
  labelId: string
  descriptionId: string
  label?: React.ReactNode
  description?: React.ReactNode
  required?: boolean
  disabled?: boolean
}

function DropzoneHeader({
  inputId,
  labelId,
  descriptionId,
  label,
  description,
  required = false,
  disabled = false,
}: DropzoneHeaderProps) {
  if (!label && !description) return null

  return (
    <Box
      sx={{
        gap: spacingRoleBasedTokens['space-4'],
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {label && (
        <Typography
          component='label'
          id={labelId}
          htmlFor={inputId}
          sx={{
            fontSize: typographyTokens['font-size-body-regular'],
            lineHeight: typographyTokens['line-height-body-regular'],
            fontWeight: typographyTokens['font-weight-body-regular'],
            color: disabled ? colorTokens['text-disabled'] : colorTokens['text-default'],
          }}
        >
          {label}
          {required && (
            <span aria-hidden className='MuiFormLabel-asterisk'>
              *
            </span>
          )}
        </Typography>
      )}

      {description && (
        <Typography
          id={descriptionId}
          sx={{
            fontSize: typographyTokens['font-size-body-small'],
            lineHeight: typographyTokens['line-height-body-small'],
            color: disabled
              ? colorTokens['text-disabled']
              : colorTokens['text-secondary'],
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  )
}

export default DropzoneHeader
