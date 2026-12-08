import { Box, ButtonBase, SxProps, Theme, Typography, styled } from '@mui/material'
import React, { forwardRef } from 'react'

import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export interface MenuPanelItemProps {
  label: string
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  href?: string
  ariaLabel?: string
  role?: string
  leading?: React.ReactNode
  trailing?: React.ReactNode
  description?: string
  sx?: SxProps<Theme>
  /**
   * Receives `href`, not `to`.
   * `({ href, ...rest }) => <RouterLink to={href} {...rest} />`.
   */
  linkComponent?: React.ElementType
}

const sharedItemStyles = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'center',
  paddingLeft: spacingRoleBasedTokens['space-8'],
  paddingRight: spacingRoleBasedTokens['space-8'],
  paddingTop: spacingRoleBasedTokens['space-16'],
  paddingBottom: spacingRoleBasedTokens['space-16'],
  width: '100%',
  minHeight: '54px',
  transition: 'background-color 150ms',
  '&:hover': {
    backgroundColor: colorTokens['surface-sunken'],
    color: colorTokens['text-link-hover'],
    '& .MuiTypography-root': {
      color: colorTokens['text-link-hover'],
    },
  },
  '&:focus-visible': {
    outline: `${borderTokens['stroke-2']} solid ${colorTokens['border-focus']}`,
    outlineOffset: borderTokens['stroke-2'],
  },
} as const

const StyledButton = styled(ButtonBase)({
  ...sharedItemStyles,
  textDecoration: 'none',
  color: 'inherit',
})

const ContentWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: spacingRoleBasedTokens['space-8'],
  width: '100%',
})

const TextWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'center',
  gap: spacingRoleBasedTokens['space-2'],
})

const StyledLabel = styled(Typography)({
  color: colorTokens['text-default'],
  fontSize: typographyTokens['font-size-body-regular'],
  fontWeight: typographyTokens['font-weight-regular'],
  lineHeight: typographyTokens['line-height-body-regular'],
  margin: 0,
  padding: 0,
})

const StyledDescription = styled(Typography)({
  color: colorTokens['text-secondary'],
  fontSize: typographyTokens['font-size-body-small'],
  fontWeight: typographyTokens['font-weight-body-small'],
  lineHeight: typographyTokens['line-height-body-small'],
  letterSpacing: typographyTokens['letter-spacing-body-small'],
})

const MenuPanelItem = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  MenuPanelItemProps
>(
  (
    {
      label,
      onClick,
      href,
      ariaLabel,
      role = 'menuitem',
      leading,
      trailing,
      description,
      sx,
      linkComponent,
    },
    ref,
  ) => {
    const content = (
      <ContentWrapper>
        {leading && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {leading}
          </Box>
        )}

        <TextWrapper>
          <StyledLabel>{label}</StyledLabel>
          {description && <StyledDescription>{description}</StyledDescription>}
        </TextWrapper>

        {trailing && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {trailing}
          </Box>
        )}
      </ContentWrapper>
    )

    return (
      <StyledButton
        {...({
          component: href ? linkComponent || 'a' : 'button',
        } as any)}
        type={href ? undefined : 'button'}
        href={href}
        {...(ariaLabel && { 'aria-label': ariaLabel })}
        ref={ref as any}
        onClick={onClick}
        role={role}
        sx={sx}
      >
        {content}
      </StyledButton>
    )
  },
)

export default MenuPanelItem
