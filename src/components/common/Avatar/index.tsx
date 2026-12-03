import { Box, Avatar as MuiAvatar } from '@mui/material'
import { BriefcaseIcon } from '@phosphor-icons/react'
import { memo } from 'react'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { sizeTokens } from '@/theme/sizeTokens'
import { typographyTokens } from '@/theme/typographyTokens'

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0]?.toLocaleUpperCase() ?? '')
    .join('')

export type AvatarProps = {
  showIndicator?: boolean
  indicatorLabel?: string
} & ({ type: 'person'; name: string } | { type: 'company'; name?: string })

function RcSesAvatar({ type, name, showIndicator = false, indicatorLabel }: AvatarProps) {
  const isCompany = type === 'company'
  const label = [name, showIndicator && indicatorLabel].filter(Boolean).join(', ')

  return (
    <Box
      className='Avatar-wrapper'
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      sx={{
        position: 'relative',
        display: 'inline-flex',
        width: sizeTokens['icon-size-32'],
        height: sizeTokens['icon-size-32'],
        flexShrink: 0,
      }}
    >
      <MuiAvatar
        className='Avatar-root'
        variant='circular'
        aria-hidden
        sx={{
          width: '100%',
          height: '100%',
          bgcolor: colorTokens['surface-brand-subtle'],
          color: colorTokens['text-default'],
          fontSize: typographyTokens['font-size-body-caption'],
          lineHeight: typographyTokens['line-height-body-caption'],
          fontWeight: typographyTokens['font-weight-body-caption'],
          '& svg': {
            width: sizeTokens['icon-size-16'],
            height: sizeTokens['icon-size-16'],
          },
        }}
      >
        {isCompany ? <BriefcaseIcon /> : getInitials(name)}
      </MuiAvatar>

      {showIndicator && (
        <Box
          component='span'
          className='Avatar-badge'
          aria-hidden
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: sizeTokens['icon-size-10'],
            height: sizeTokens['icon-size-10'],
            borderRadius: borderTokens['radius-pill'],
            bgcolor: colorTokens['status-error-border'],
            boxShadow: `0 0 0 ${borderTokens['stroke-2']} ${colorTokens['surface-base']}`,
          }}
        />
      )}
    </Box>
  )
}

export default memo(RcSesAvatar)
