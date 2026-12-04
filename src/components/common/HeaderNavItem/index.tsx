import { Box, ButtonBase, SxProps, Theme, Typography, styled } from '@mui/material'
import React, { forwardRef } from 'react'

import { CaretDownIcon, CaretUpIcon } from '@/assets/icons/phosphorIcons'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export interface HeaderNavItemProps {
  label: string
  isCurrent?: boolean
  isOpen?: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  submenuId?: string
  ariaLabel?: string
  showDropdown?: boolean
  sx?: SxProps<Theme>
}

interface StyledButtonProps {
  $isHovering: boolean
  $isOpen: boolean
}

const StyledButton = styled(ButtonBase)<StyledButtonProps>(
  ({ $isHovering, $isOpen }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacingRoleBasedTokens['space-8'],
    paddingX: spacingRoleBasedTokens['space-8'],
    paddingY: spacingRoleBasedTokens['space-16'],
    backgroundColor:
      $isHovering || $isOpen ? colorTokens['surface-sunken'] : 'transparent',
    border: 'none',
    borderRadius: 0,
    minHeight: '54px',
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'background-color 150ms, border 150ms, color 150ms',
    position: 'relative',
    font: 'inherit',
    '&:hover': { backgroundColor: colorTokens['surface-sunken'] },
    '&:focus-visible': {
      outline: 'none',
      border: `${spacingRoleBasedTokens['space-2']} solid ${colorTokens['border-focus']}`,
    },
  }),
)

interface StyledLabelProps {
  $isCurrent: boolean
  $isOpen: boolean
  $isHovering: boolean
}

const StyledLabel = styled(Typography)<StyledLabelProps>(({
  $isCurrent,
  $isOpen,
  $isHovering,
}) => {
  let color = colorTokens['text-default'] as string
  if ($isCurrent) {
    color = colorTokens['control-selected']
  } else if ($isHovering || $isOpen) {
    color = colorTokens['text-link-hover']
  }

  return {
    color,
    fontFamily: typographyTokens['font-family'],
    fontSize: typographyTokens['font-size-body-regular'],
    fontWeight: typographyTokens['font-weight-regular'],
    lineHeight: typographyTokens['line-height-body-regular'],
    letterSpacing: 0,
    margin: 0,
    padding: 0,
  }
})

const ActiveIndicator = styled(Box)<{ $visible: boolean }>(({ $visible }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '2px',
  backgroundColor: colorTokens['control-selected'],
  opacity: $visible ? 1 : 0,
  transition: 'opacity 150ms ease-in-out',
  pointerEvents: 'none',
}))

const HeaderNavItem = forwardRef<HTMLButtonElement, HeaderNavItemProps>(
  (
    {
      label,
      isCurrent = false,
      isOpen = false,
      onClick,
      submenuId,
      ariaLabel,
      showDropdown = true,
      sx,
    },
    ref,
  ) => {
    const [isHovering, setIsHovering] = React.useState(false)

    return (
      <StyledButton
        $isHovering={isHovering}
        $isOpen={isOpen}
        {...(isCurrent && { 'aria-current': 'page' })}
        {...(submenuId && {
          'aria-expanded': isOpen ? 'true' : 'false',
          'aria-controls': submenuId,
        })}
        aria-label={ariaLabel || label}
        ref={ref}
        title={label}
        onClick={onClick}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        sx={sx}
      >
        <StyledLabel $isCurrent={isCurrent} $isOpen={isOpen} $isHovering={isHovering}>
          {label}
        </StyledLabel>

        {showDropdown &&
          submenuId &&
          (isOpen ? (
            <CaretUpIcon aria-hidden='true' size={16} style={{ flexShrink: 0 }} />
          ) : (
            <CaretDownIcon aria-hidden='true' size={16} style={{ flexShrink: 0 }} />
          ))}

        <ActiveIndicator $visible={isCurrent} />
      </StyledButton>
    )
  },
)

HeaderNavItem.displayName = 'HeaderNavItem'

export default HeaderNavItem
