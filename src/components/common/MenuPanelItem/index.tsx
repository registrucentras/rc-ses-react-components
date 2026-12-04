import { Box, ButtonBase, SxProps, Theme, Typography, styled } from '@mui/material'
import React, { forwardRef } from 'react'

import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export interface MenuPanelItemProps {
  label: string
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  href?: string
  ariaLabel?: string
  leading?: React.ReactNode
  trailing?: React.ReactNode
  sx?: SxProps<Theme>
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
    outline: 'none',
    border: `${spacingRoleBasedTokens['space-2']} solid ${colorTokens['border-focus']}`,
  },
} as const

const StyledButton = styled(ButtonBase)(sharedItemStyles)

const StyledLink = styled('a')({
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
  minHeight: '32px',
})

const StyledLabel = styled(Typography)({
  color: colorTokens['text-default'],
  fontSize: typographyTokens['font-size-body-regular'],
  fontWeight: typographyTokens['font-weight-regular'],
  lineHeight: typographyTokens['line-height-body-regular'],
  margin: 0,
  padding: 0,
})

const MenuPanelItem = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  MenuPanelItemProps
>(({ label, onClick, href, ariaLabel, leading, trailing, sx }, ref) => {
  const accessibleLabel = ariaLabel || label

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

      <StyledLabel>{label}</StyledLabel>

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

  if (href) {
    return (
      <StyledLink
        href={href}
        aria-label={accessibleLabel}
        ref={ref as React.Ref<HTMLAnchorElement>}
        title={label}
        onClick={onClick}
        sx={sx}
      >
        {content}
      </StyledLink>
    )
  }

  return (
    <StyledButton
      aria-label={accessibleLabel}
      ref={ref as React.Ref<HTMLButtonElement>}
      title={label}
      onClick={onClick}
      sx={sx}
    >
      {content}
    </StyledButton>
  )
})

export default MenuPanelItem
