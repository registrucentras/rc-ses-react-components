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
    gap: spacingRoleBasedTokens['space-12'],
    paddingLeft: spacingRoleBasedTokens['space-8'],
    paddingRight: spacingRoleBasedTokens['space-8'],
    paddingTop: spacingRoleBasedTokens['space-16'],
    paddingBottom: spacingRoleBasedTokens['space-16'],
    backgroundColor:
      $isHovering || $isOpen ? colorTokens['surface-sunken'] : 'transparent',
    minHeight: '54px',
    cursor: 'pointer',
    transition: 'background-color 150ms',
    position: 'relative',
    '&:focus-visible': {
      outline: 'none',
      boxShadow: `inset 0 0 0 ${spacingRoleBasedTokens['space-2']} ${colorTokens['border-focus']}`,
    },
  }),
)

interface ItemColorState {
  label: string
  caret: string
}

const getStateColor = (
  isCurrent: boolean,
  isHovering: boolean,
  isOpen: boolean,
): ItemColorState => {
  if (isOpen) {
    return {
      label: colorTokens['text-default'],
      caret: colorTokens['text-default'],
    }
  }
  if (isCurrent) {
    return {
      label: colorTokens['control-selected'],
      caret: colorTokens['control-selected'],
    }
  }
  if (isHovering) {
    return {
      label: colorTokens['text-link-hover'],
      caret: colorTokens['text-link-hover'],
    }
  }
  return {
    label: colorTokens['text-default'],
    caret: colorTokens['text-default'],
  }
}

interface StyledLabelProps {
  $isCurrent: boolean
  $isHovering: boolean
  $isOpen: boolean
}

const StyledLabel = styled(Typography)<StyledLabelProps>(({
  $isCurrent,
  $isHovering,
  $isOpen,
}) => {
  const state = getStateColor($isCurrent, $isHovering, $isOpen)

  return {
    color: state.label,
    fontFamily: typographyTokens['font-family'],
    fontSize: typographyTokens['font-size-body-regular'],
    fontWeight: typographyTokens['font-weight-regular'],
    lineHeight: typographyTokens['line-height-body-regular'],
  }
})

const ActiveIndicator = styled(Box)<{ $visible: boolean }>(({ $visible }) => ({
  position: 'absolute',
  bottom: 0,
  width: '100%',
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
        <StyledLabel $isCurrent={isCurrent} $isHovering={isHovering} $isOpen={isOpen}>
          {label}
        </StyledLabel>

        {showDropdown &&
          submenuId &&
          (() => {
            const state = getStateColor(isCurrent, isHovering, isOpen)

            return isOpen ? (
              <CaretUpIcon aria-hidden='true' size={16} fillColor={state.caret} />
            ) : (
              <CaretDownIcon aria-hidden='true' size={16} fillColor={state.caret} />
            )
          })()}

        <ActiveIndicator $visible={isCurrent} />
      </StyledButton>
    )
  },
)

export default HeaderNavItem
