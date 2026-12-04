import { Box, Button as MuiButton } from '@mui/material'
import React, { useCallback, useMemo } from 'react'

import IconProps from '@/assets/IconProps'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { effectTokens } from '@/theme/effectTokens'
import { sizeTokens } from '@/theme/sizeTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { spacingTokens } from '@/theme/spacingTokens'
import { typographyTokens } from '@/theme/typographyTokens'

const SIZE_STYLES: Record<'small' | 'regular', React.CSSProperties> = {
  small: {
    width: 'auto',
    maxWidth: '100%',
    minHeight: spacingRoleBasedTokens['space-36'],
    padding: `calc(${spacingRoleBasedTokens['space-8']} - ${borderTokens['border-focus']}) calc(${spacingRoleBasedTokens['space-16']} - ${borderTokens['border-focus']})`,
    fontSize: typographyTokens['font-size-button-compact'],
    lineHeight: typographyTokens['line-height-button-compact'],
  },
  regular: {
    width: 'auto',
    maxWidth: '100%',
    minHeight: '44px',
    padding: `calc(${spacingRoleBasedTokens['space-12']} - ${borderTokens['border-focus']}) calc(${spacingRoleBasedTokens['space-20']} - ${borderTokens['border-focus']})`,
    fontSize: typographyTokens['font-size-button-regular'],
    lineHeight: typographyTokens['line-height-button-regular'],
  },
}

type SegmentIcon = React.JSXElementConstructor<IconProps>

interface SegmentOptionBase {
  id: string
  disabled?: boolean
  panelId?: string
}

export type RcSesSegmentOption = SegmentOptionBase &
  (
    | {
        label: string
        leftIcon?: SegmentIcon
        rightIcon?: SegmentIcon
        'aria-label'?: never
      }
    | {
        label?: never
        'aria-label': string
        leftIcon: SegmentIcon
        rightIcon?: never
      }
    | {
        label?: never
        'aria-label': string
        leftIcon?: never
        rightIcon: SegmentIcon
      }
  )

export interface RcSesSegmentButtonProps {
  option: RcSesSegmentOption
  isSelected: boolean
  isFocused: boolean
  size: 'small' | 'regular'
  ariaRole: 'tab' | 'radio'
  onClick: (optionId: string) => void
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void
  onFocus: () => void
}

const RcSesSegmentButton = React.forwardRef<HTMLButtonElement, RcSesSegmentButtonProps>(
  (
    { option, isSelected, isFocused, size, ariaRole, onClick, onKeyDown, onFocus },
    ref,
  ) => {
    const isDisabled = option.disabled
    const sizeStyles = SIZE_STYLES[size]

    const textColor = useMemo(() => {
      if (isDisabled)
        return isSelected ? colorTokens['text-secondary'] : colorTokens['text-disabled']
      if (isSelected) return colorTokens['text-default']
      return colorTokens['text-link']
    }, [isDisabled, isSelected])

    const buttonStyles = useMemo(
      () => ({
        flex: '1 1 0',
        minWidth: '0',
        height: 'auto',
        wordBreak: 'break-word',
        fontFamily: '"Public Sans", sans-serif',
        border: `${borderTokens['border-focus']} solid ${
          isSelected
            ? colorTokens[isDisabled ? 'control-disabled-selected' : 'border-focus']
            : 'transparent'
        }`,

        backgroundColor: isSelected ? colorTokens['surface-brand-subtle'] : 'transparent',

        color: textColor,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        fontWeight: typographyTokens['font-weight-button-regular'],
        borderRadius: borderTokens['radius-button'],
        transition: 'all 150ms ease-in-out',
        whiteSpace: 'normal',
        ...sizeStyles,
      }),
      [sizeStyles, isDisabled, isSelected, textColor],
    )

    const handleClick = useCallback(() => {
      onClick(option.id)
    }, [option.id, onClick])

    const renderIcon = (Icon: SegmentIcon) => (
      <Box component='span' aria-hidden='true' sx={{ display: 'flex', flexShrink: 0 }}>
        <Icon
          fillColor='currentColor'
          focusable='false'
          style={{
            width: sizeTokens[size === 'small' ? 'icon-size-16' : 'icon-size-20'],
            height: sizeTokens[size === 'small' ? 'icon-size-16' : 'icon-size-20'],
          }}
        />
      </Box>
    )

    return (
      <MuiButton
        ref={ref}
        variant='text'
        type='button'
        onClick={handleClick}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        disabled={isDisabled}
        role={ariaRole}
        aria-checked={ariaRole === 'radio' ? isSelected : undefined}
        aria-selected={ariaRole === 'tab' ? isSelected : undefined}
        aria-controls={option.panelId}
        aria-label={option['aria-label']}
        tabIndex={isFocused && !isDisabled ? 0 : -1}
        sx={{
          '&&': {
            ...buttonStyles,
            gap: spacingTokens['spacing-aliases-stack-tight'],
            '&:hover, &:active': {
              color: textColor,
              backgroundColor: isSelected
                ? colorTokens['surface-brand-subtle']
                : colorTokens['surface-base'],
            },
            '&:focus-visible, &.Mui-focusVisible': {
              boxShadow: effectTokens['focus-ring-default'],
              color: textColor,
            },
            '&.Mui-disabled': {
              color: textColor,
              backgroundColor: isSelected
                ? colorTokens['surface-brand-subtle']
                : 'transparent',
            },
          },
        }}
      >
        {option.leftIcon && renderIcon(option.leftIcon)}
        {option.label !== undefined && (
          <Box component='span' sx={{ flex: '1 1 0', minWidth: 0 }}>
            {option.label}
          </Box>
        )}
        {option.rightIcon && renderIcon(option.rightIcon)}
      </MuiButton>
    )
  },
)

export default RcSesSegmentButton
