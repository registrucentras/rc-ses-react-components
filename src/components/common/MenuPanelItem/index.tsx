import { Box, ButtonBase, SxProps, Theme, Typography, styled } from '@mui/material'
import React, { forwardRef } from 'react'

import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export interface MenuPanelItemProps {
  label: string
  isCurrent?: boolean
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  ariaLabel?: string
  leading?: React.ReactNode
  count?: number
  showCount?: boolean
  description?: string
  showDescription?: boolean
  sx?: SxProps<Theme>
}

interface StyledButtonProps {
  $isHovering: boolean
}

const StyledButton = styled(ButtonBase)<StyledButtonProps>(({ $isHovering }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  justifyContent: 'center',
  gap: spacingRoleBasedTokens['space-8'],
  paddingX: spacingRoleBasedTokens['space-16'],
  paddingY: spacingRoleBasedTokens['space-16'],
  width: '100%',
  minHeight: '54px',
  backgroundColor: $isHovering ? colorTokens['surface-sunken'] : 'transparent',
  border: 'none',
  borderRadius: 0,
  cursor: 'pointer',
  textDecoration: 'none',
  color: 'inherit',
  transition: 'background-color 150ms, border 150ms, color 150ms',
  position: 'relative',
  textAlign: 'left',
  font: 'inherit',
  '&:hover': { backgroundColor: colorTokens['surface-sunken'] },
  '&:focus-visible': {
    outline: 'none',
    border: `${spacingRoleBasedTokens['space-2']} solid ${colorTokens['border-focus']}`,
  },
}))

const ContentWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacingRoleBasedTokens['space-16'],
  width: '100%',
  minHeight: '32px',
})

interface StyledLabelProps {
  $isCurrent: boolean
  $isHovering: boolean
}

const StyledLabel = styled(Typography)<StyledLabelProps>(({
  $isCurrent,
  $isHovering,
}) => {
  let color = colorTokens['text-default'] as string
  if ($isCurrent) {
    color = colorTokens['control-selected']
  } else if ($isHovering) {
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
    flex: 1,
    wordBreak: 'break-word',
  }
})

const StyledDescription = styled(Typography)<{
  $isCurrent: boolean
  $isHovering: boolean
}>(({ $isCurrent, $isHovering }) => {
  let color = colorTokens['text-secondary'] as string
  if ($isCurrent) {
    color = colorTokens['control-selected']
  } else if ($isHovering) {
    color = colorTokens['text-link-hover']
  }

  return {
    color,
    fontFamily: typographyTokens['font-family'],
    fontSize: typographyTokens['font-size-body-small'],
    fontWeight: typographyTokens['font-weight-regular'],
    lineHeight: typographyTokens['line-height-body-small'],
    letterSpacing: 0,
    margin: 0,
    padding: 0,
    width: '100%',
    wordBreak: 'break-word',
  }
})

const Badge = styled(Box)(
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '20px',
    height: '20px',
    paddingX: spacingRoleBasedTokens['space-6'],
    backgroundColor: colorTokens['status-error-bg'],
    color: colorTokens['text-inverse'],
    borderRadius: '10px',
    fontFamily: typographyTokens['font-family'],
    fontSize: typographyTokens['font-size-body-small'],
    fontWeight: typographyTokens['font-weight-semibold'],
    lineHeight: '1',
    marginLeft: spacingRoleBasedTokens['space-4'],
    flexShrink: 0,
  },
  ({ theme }) => ({
    [theme.breakpoints.down('sm')]: {
      minWidth: '18px',
      height: '18px',
      paddingX: spacingRoleBasedTokens['space-4'],
    },
  }),
)

const ActiveIndicator = styled(Box)<{ $visible: boolean }>(({ $visible }) => ({
  position: 'absolute',
  left: 0,
  top: 0,
  bottom: 0,
  width: '2px',
  backgroundColor: colorTokens['control-selected'],
  opacity: $visible ? 1 : 0,
  transition: 'opacity 150ms ease-in-out',
  pointerEvents: 'none',
}))

const MenuPanelItem = forwardRef<HTMLButtonElement, MenuPanelItemProps>(
  (
    {
      label,
      isCurrent = false,
      onClick,
      ariaLabel,
      leading,
      count,
      showCount = false,
      description,
      showDescription = false,
      sx,
    },
    ref,
  ) => {
    const [isHovering, setIsHovering] = React.useState(false)

    const accessibleLabel =
      ariaLabel || (showCount && count ? `${label}, ${count} neperskaitytos` : label)

    return (
      <StyledButton
        $isHovering={isHovering}
        {...(isCurrent && { 'aria-current': 'page' })}
        aria-label={accessibleLabel}
        ref={ref}
        title={label}
        onClick={onClick}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        sx={sx}
      >
        <ContentWrapper>
          {leading && <Box sx={{ flexShrink: 0 }}>{leading}</Box>}

          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacingRoleBasedTokens['space-8'],
            }}
          >
            <StyledLabel $isCurrent={isCurrent} $isHovering={isHovering}>
              {label}
            </StyledLabel>

            {showCount && count !== undefined && count > 0 && (
              <Badge aria-hidden='true'>{count > 99 ? '99+' : count}</Badge>
            )}
          </Box>
        </ContentWrapper>

        {showDescription && description && (
          <StyledDescription $isCurrent={isCurrent} $isHovering={isHovering}>
            {description}
          </StyledDescription>
        )}

        <ActiveIndicator $visible={isCurrent} />
      </StyledButton>
    )
  },
)

MenuPanelItem.displayName = 'MenuPanelItem'

export default MenuPanelItem
