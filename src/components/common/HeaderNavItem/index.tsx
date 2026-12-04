import { Box, ButtonBase, SxProps, Theme, Typography, styled } from '@mui/material'
import React, { forwardRef } from 'react'

import { CaretDownIcon, CaretUpIcon } from '@/assets/icons/phosphorIcons'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export interface HeaderNavItemProps {
  label: string
  current?: boolean
  expanded?: boolean
  href?: string
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  submenuId?: string
  ariaLabel?: string
  showDropdown?: boolean
  sx?: SxProps<Theme>
  target?: string
  rel?: string
}

const StyledButton = styled(ButtonBase)({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacingRoleBasedTokens['space-12'],
  paddingLeft: spacingRoleBasedTokens['space-8'],
  paddingRight: spacingRoleBasedTokens['space-8'],
  paddingTop: spacingRoleBasedTokens['space-16'],
  paddingBottom: spacingRoleBasedTokens['space-16'],
  minHeight: '54px',
  cursor: 'pointer',
  transition: 'background-color 150ms',
  position: 'relative',
  border: 'none',
  textDecoration: 'none',
  '&:hover': {
    backgroundColor: colorTokens['surface-sunken'],
  },
  '&:focus-visible': {
    outline: 'none',
    boxShadow: `inset 0 0 0 ${spacingRoleBasedTokens['space-2']} ${colorTokens['border-focus']}`,
  },
})

interface ItemColorState {
  label: string
  caret: string
}

const getStateColor = (current: boolean, expanded: boolean): ItemColorState => {
  if (expanded) {
    return {
      label: colorTokens['text-default'],
      caret: colorTokens['text-default'],
    }
  }
  if (current) {
    return {
      label: colorTokens['control-selected'],
      caret: colorTokens['control-selected'],
    }
  }
  return {
    label: colorTokens['text-default'],
    caret: colorTokens['text-default'],
  }
}

const StyledLabel = styled(Typography)({
  fontFamily: typographyTokens['font-family'],
  fontSize: typographyTokens['font-size-body-regular'],
  fontWeight: typographyTokens['font-weight-regular'],
  lineHeight: typographyTokens['line-height-body-regular'],
})

const ActiveIndicator = styled(Box)({
  position: 'absolute',
  bottom: 0,
  width: '100%',
  height: '2px',
  backgroundColor: colorTokens['control-selected'],
  transition: 'opacity 150ms ease-in-out',
  pointerEvents: 'none',
})

const HeaderNavItem = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  HeaderNavItemProps
>(
  (
    {
      label,
      current = false,
      expanded = false,
      href,
      onClick,
      submenuId,
      ariaLabel,
      showDropdown = true,
      target,
      rel,
      sx,
    },
    ref,
  ) => {
    const isLink = !!href
    const state = getStateColor(current, expanded)

    const interactiveProps: Record<string, unknown> = isLink
      ? {
          href,
          target,
          rel: target === '_blank' ? rel || 'noopener noreferrer' : rel,
        }
      : {}

    const buttonSx: SxProps<Theme> = {
      backgroundColor: expanded ? colorTokens['surface-sunken'] : 'transparent',
      ...sx,
    }

    const labelSx: SxProps<Theme> = {
      color: state.label,
    }

    const indicatorSx: SxProps<Theme> = {
      opacity: current || expanded ? 1 : 0,
    }

    return (
      <StyledButton
        {...({
          as: isLink ? 'a' : 'button',
        } as any)}
        {...(isLink &&
          current && {
            'aria-current': 'page',
          })}
        {...(!isLink &&
          submenuId && {
            'aria-expanded': expanded ? 'true' : 'false',
            'aria-controls': submenuId,
          })}
        aria-label={ariaLabel || label}
        ref={ref as any}
        title={label}
        onClick={onClick}
        sx={buttonSx}
        {...interactiveProps}
      >
        <StyledLabel sx={labelSx}>{label}</StyledLabel>

        {showDropdown &&
          submenuId &&
          (expanded ? (
            <CaretUpIcon aria-hidden='true' size={16} fillColor={state.caret} />
          ) : (
            <CaretDownIcon aria-hidden='true' size={16} fillColor={state.caret} />
          ))}

        <ActiveIndicator sx={indicatorSx} />
      </StyledButton>
    )
  },
)

export default HeaderNavItem
