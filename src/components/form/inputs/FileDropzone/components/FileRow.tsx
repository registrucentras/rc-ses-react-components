import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React, { forwardRef } from 'react'

import { FileIcon, TrashIcon } from '@/assets/icons/phosphorIcons'
import RcSesButton from '@/components/common/Button'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

interface FileRowProps {
  fileName: string
  /** Second line: "PDF, 245 KB" for an added file, the reason for a rejected one. */
  detail: string
  /** A file that was not added: red border and reason, only "Pašalinti". */
  rejected?: boolean
  disabled?: boolean
  removeLabel: string
  removeAriaLabel: string
  onRemove: () => void
}

/**
 * One row of the file list. Rows are focus targets after a removal, hence
 * `tabIndex={-1}`: reachable by script, not added to the Tab order.
 *
 * The remove action is at least 24 × 24 px; on mobile it is icon-only at 44 × 44 px.
 */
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

    const textColor = disabled
      ? colorTokens['text-disabled']
      : colorTokens['text-default']
    const detailColor = (() => {
      if (disabled) return colorTokens['text-disabled']
      if (rejected) return colorTokens['status-error-text']
      return colorTokens['text-secondary']
    })()

    return (
      <Stack
        ref={ref}
        role='listitem'
        tabIndex={-1}
        direction='row'
        sx={{
          alignItems: 'center',
          gap: spacingRoleBasedTokens['space-12'],
          padding: `${spacingRoleBasedTokens['space-8']} ${spacingRoleBasedTokens['space-12']}`,
          '&:focus-visible': {
            outline: `2px solid ${colorTokens['border-focus']}`,
            outlineOffset: '-2px',
          },
          '&:focus:not(:focus-visible)': { outline: 'none' },
          ...(rejected && {
            borderRadius: borderTokens['radius-8'],
            border: `1px solid ${colorTokens['status-error-border']}`,
          }),
        }}
      >
        <Box sx={{ display: 'flex', alignSelf: 'flex-start', flexShrink: 0 }}>
          <FileIcon size={24} color={textColor} aria-hidden />
        </Box>

        <Stack sx={{ flexGrow: 1, minWidth: 0, gap: spacingRoleBasedTokens['space-4'] }}>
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
