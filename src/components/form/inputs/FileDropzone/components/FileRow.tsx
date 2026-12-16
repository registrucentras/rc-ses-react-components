import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { forwardRef } from 'react'

import { FileIcon, TrashIcon } from '@/assets/icons/phosphorIcons'
import RcSesButton from '@/components/common/Button'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

interface FileRowProps {
  fileName: string
  /** "PDF, 245 KB" for an added file, the reason for a rejected one. */
  detail: string
  rejected?: boolean
  disabled?: boolean
  removeLabel: string
  removeAriaLabel: string
  onRemove: () => void
}

/** `tabIndex={-1}`: rows receive focus after a removal but stay out of the Tab order. */
const FileRow = forwardRef<HTMLDivElement, FileRowProps>(
  (
    {
      fileName,
      detail,
      rejected = false,
      disabled = false,
      removeLabel,
      removeAriaLabel,
      onRemove,
    },
    ref,
  ) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

    const textColor = colorTokens['text-default']
    const detailColor = rejected
      ? colorTokens['status-error-text']
      : colorTokens['text-secondary']

    return (
      <Stack
        ref={ref}
        role='listitem'
        tabIndex={-1}
        direction='row'
        sx={{
          alignItems: 'flex-start',
          gap: spacingRoleBasedTokens['space-12'],
          padding: `${spacingRoleBasedTokens['space-8']} ${spacingRoleBasedTokens['space-12']}`,
          '&:focus-visible': {
            outline: `2px solid ${colorTokens['border-focus']}`,
            outlineOffset: '-2px',
          },
          '&:focus:not(:focus-visible)': { outline: 'none' },
          ...(rejected && {
            border: `1px solid ${colorTokens['status-error-border']}`,
          }),
          // A disabled row is faded as a whole, keeping its normal colors.
          ...(disabled && { opacity: 0.5 }),
        }}
      >
        <Box sx={{ display: 'flex', flexShrink: 0 }}>
          <FileIcon size={24} color={textColor} aria-hidden />
        </Box>

        <Stack
          sx={{
            flexGrow: 1,
            minWidth: 0,
            gap: rejected
              ? spacingRoleBasedTokens['space-4']
              : spacingRoleBasedTokens['space-8'],
            pt: spacingRoleBasedTokens['space-2'],
          }}
        >
          <Typography
            sx={{
              fontSize: typographyTokens['font-size-heading-h5'],
              fontWeight: typographyTokens['font-weight-heading-h5'],
              lineHeight: typographyTokens['line-height-heading-h5'],
              color: textColor,
              overflowWrap: 'anywhere',
            }}
          >
            {fileName}
          </Typography>
          <Typography
            sx={{
              fontSize: typographyTokens['font-size-body-small'],
              fontWeight: typographyTokens['font-weight-body-small'],
              lineHeight: typographyTokens['line-height-body-small'],
              color: detailColor,
            }}
          >
            {detail}
          </Typography>
        </Stack>

        <RcSesButton
          variant='link'
          startIcon={<TrashIcon size={20} aria-hidden />}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onRemove()
          }}
          aria-label={removeAriaLabel}
          disabled={disabled}
          sx={{
            flexShrink: 0,
            '&.Mui-disabled': { color: colorTokens['action-link-text'] },
            ...(isMobile
              ? {
                  minWidth: 44,
                  width: 44,
                  height: 44,
                  padding: 0,
                  '.MuiButton-startIcon': { margin: 0 },
                }
              : { minWidth: 24, minHeight: 24 }),
          }}
        >
          {isMobile ? null : removeLabel}
        </RcSesButton>
      </Stack>
    )
  },
)

FileRow.displayName = 'FileRow'

export default FileRow
