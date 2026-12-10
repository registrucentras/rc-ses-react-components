import { Box, Link, LinkProps } from '@mui/material'
import { JSXElementConstructor, forwardRef, useState } from 'react'

import IconProps from '@/assets/IconProps'
import IconWithSquareBackground from '@/components/common/IconWithSquareBackground'
import normalizeSx from '@/components/utils/normalizeSx'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import '@/theme/tokens.css'
import { typographyTokens } from '@/theme/typographyTokens'

export interface LinkTileProps extends Omit<
  LinkProps,
  'children' | 'component' | 'href' | 'aria-label' | 'aria-labelledby'
> {
  href: string
  label: string
  Icon: JSXElementConstructor<IconProps>
  current?: boolean
}

const RcSesLinkTile = forwardRef<HTMLAnchorElement, LinkTileProps>(
  (
    {
      href,
      label,
      Icon,
      current = false,
      sx,
      target,
      rel,
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel,
      'aria-current': ariaCurrent,
      ...props
    },
    ref,
  ) => {
    const [touchPressed, setTouchPressed] = useState(false)
    const isCurrent = current || ariaCurrent === 'page'

    return (
      <Link
        {...props}
        ref={ref}
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-current={isCurrent ? 'page' : ariaCurrent}
        data-touch-pressed={touchPressed || undefined}
        onTouchStart={(event) => {
          setTouchPressed(true)
          onTouchStart?.(event)
        }}
        onTouchMove={(event) => {
          setTouchPressed(false)
          onTouchMove?.(event)
        }}
        onTouchEnd={(event) => {
          setTouchPressed(false)
          onTouchEnd?.(event)
        }}
        onTouchCancel={(event) => {
          setTouchPressed(false)
          onTouchCancel?.(event)
        }}
        underline='none'
        sx={[
          {
            position: 'relative',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            minWidth: 0,
            minHeight: '8.75rem',
            paddingBlock: spacingRoleBasedTokens['space-20'],
            paddingInline: spacingRoleBasedTokens['space-12'],
            gap: spacingRoleBasedTokens['space-12'],
            border: `${borderTokens['stroke-1']} solid ${isCurrent ? colorTokens['border-focus'] : colorTokens['border-subtle']}`,
            borderRadius: borderTokens['radius-16'],
            backgroundColor: isCurrent
              ? colorTokens['surface-brand-subtle']
              : colorTokens['surface-base'],
            boxShadow: isCurrent
              ? `inset 0 0 0 ${borderTokens['stroke-1']} ${colorTokens['border-focus']}`
              : 'none',
            color: colorTokens['text-default'],
            textDecoration: 'none',
            textAlign: 'center',
            whiteSpace: 'normal',
            overflowWrap: 'anywhere',
            cursor: 'pointer',
            fontFamily: typographyTokens['font-family'],
            fontSize: typographyTokens['font-size-body-large'],
            fontWeight: typographyTokens['font-weight-body-large'],
            lineHeight: typographyTokens['line-height-body-large'],
            letterSpacing: typographyTokens['letter-spacing-body-large'],
            '&:hover, &:active, &[data-touch-pressed="true"]': {
              backgroundColor: isCurrent
                ? colorTokens['surface-brand-subtle']
                : colorTokens['surface-sunken'],
              borderColor: isCurrent ? colorTokens['border-focus'] : 'transparent',
              textDecoration: 'none',
            },
            '&:focus-visible': {
              outline: `${borderTokens['border-focus']} solid ${colorTokens['border-focus']}`,
              outlineOffset: 0,
              borderColor: isCurrent ? colorTokens['border-focus'] : 'transparent',
              backgroundColor: isCurrent
                ? colorTokens['surface-brand-subtle']
                : colorTokens['surface-base'],
            },
          },
          ...normalizeSx(sx),
        ]}
      >
        <Box aria-hidden='true' sx={{ display: 'inline-flex', flexShrink: 0 }}>
          <IconWithSquareBackground Icon={Icon} size={40} variant='cyan' />
        </Box>
        <Box component='span' sx={{ width: '100%', minWidth: 0, whiteSpace: 'pre-line' }}>
          {label}
        </Box>
      </Link>
    )
  },
)

RcSesLinkTile.displayName = 'RcSesLinkTile'

export default RcSesLinkTile
