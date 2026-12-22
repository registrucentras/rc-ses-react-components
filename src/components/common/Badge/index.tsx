import { Box } from '@mui/material'
import { useTranslation } from 'react-i18next'

import { CircleFilledIcon, CloseIcon } from '@/assets/icons/phosphorIcons'
import { borderTokens } from '@/theme/borderTokens'
import { colorPrimitiveVars, colorTokens } from '@/theme/colorTokens'
import { sizeTokens } from '@/theme/sizeTokens'
import { spacingTokens } from '@/theme/spacingTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export type RcSesBadgeProps = {
  label: string
  showIcon?: boolean
  icon?: React.ReactNode
} & (
  | {
      variant: 'error-count'
      size: 'small'
      showClose?: never
      onClose?: never
    }
  | {
      variant: 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'brand'
      size: 'small' | 'regular'
      showClose?: boolean
      onClose?: () => void
    }
)

interface VariantStyle {
  border: string
  background: string
  iconColor: string
  color: string
}

const errorStyle: VariantStyle = {
  border: colorTokens['status-error-border'],
  background: colorTokens['status-error-bg'],
  iconColor: colorTokens['status-error-icon'],
  color: colorTokens['status-error-text'],
}

const variantStyles: Record<RcSesBadgeProps['variant'], VariantStyle> = {
  neutral: {
    border: colorTokens['border-default'],
    background: colorTokens['surface-base'],
    iconColor: colorTokens['text-default'],
    color: colorTokens['text-default'],
  },
  success: {
    border: colorTokens['status-success-border'],
    background: colorTokens['status-success-bg'],
    iconColor: colorTokens['status-success-icon'],
    color: colorTokens['status-success-text'],
  },
  warning: {
    border: colorTokens['status-warning-border'],
    background: colorTokens['status-warning-bg'],
    iconColor: colorTokens['status-warning-icon'],
    color: colorTokens['status-warning-text'],
  },
  error: errorStyle,
  'error-count': errorStyle,
  info: {
    border: colorTokens['status-info-border'],
    background: colorTokens['status-info-bg'],
    iconColor: colorTokens['status-info-icon'],
    color: colorTokens['status-info-text'],
  },
  brand: {
    border: colorPrimitiveVars.cyans[500],
    background: colorTokens['action-primary-bg'],
    iconColor: colorTokens['action-primary-text'],
    color: colorTokens['action-primary-text'],
  },
}

interface SizeStyle {
  height: string
  padding: string
  fontSize: string
  lineHeight: string
}

const sizeStyles: Record<RcSesBadgeProps['size'], SizeStyle> = {
  small: {
    height: '1.625rem',
    padding: `${spacingTokens['spacing-aliases-badge-padding-y-small']} ${spacingTokens['spacing-aliases-badge-padding-x-small']}`,
    fontSize: typographyTokens['font-size-body-caption'],
    lineHeight: typographyTokens['line-height-body-caption'],
  },
  regular: {
    height: '2.125rem',
    padding: `${spacingTokens['spacing-aliases-badge-padding-y-regular']} ${spacingTokens['spacing-aliases-badge-padding-x-regular']}`,
    fontSize: typographyTokens['font-size-body-regular'],
    lineHeight: typographyTokens['line-height-body-regular'],
  },
}

function RcSesBadge(props: RcSesBadgeProps) {
  const {
    label,
    variant,
    size,
    showIcon = true,
    icon,
    showClose = false,
    onClose,
  } = props
  const { t } = useTranslation('input', { keyPrefix: 'components.RcSesBadge' })

  const variantStyle = variantStyles[variant]
  const sizeStyle = sizeStyles[size]

  const isCountVariant = variant.endsWith('-count')

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    verticalAlign: 'baseline',
    gap: isCountVariant ? 0 : spacingTokens['spacing-aliases-badge-icon-text-gap'],
    maxWidth: '100%',
    borderRadius: borderTokens['radius-pill'],
    border: `${borderTokens['border-default']} solid ${variantStyle.border}`,
    background: variantStyle.background,
    color: variantStyle.color,
    ...sizeStyle,
    ...(isCountVariant && {
      width: '1.625rem',
      height: '1.625rem',
      padding: 0,
      flexDirection: 'column',
    }),
  }

  return (
    <Box sx={baseStyle}>
      {showIcon &&
        !isCountVariant &&
        (icon ? (
          <Box
            aria-hidden
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: sizeTokens['icon-size-badge'],
              height: sizeTokens['icon-size-badge'],
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        ) : (
          <CircleFilledIcon
            size={14}
            fillColor={variantStyle.iconColor}
            aria-hidden
            focusable={false}
            style={{
              flexShrink: 0,
              width: sizeTokens['icon-size-badge'],
              height: sizeTokens['icon-size-badge'],
            }}
          />
        ))}
      <Box
        component='span'
        {...(!isCountVariant && { title: label })}
        {...(isCountVariant && { 'aria-hidden': true })}
        sx={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: 0,
        }}
      >
        {label}
      </Box>
      {showClose && (
        <Box
          component='button'
          type='button'
          onClick={onClose}
          aria-label={t('aria.close', { label })}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            minWidth: 16,
            minHeight: 16,
            padding: 0,
            border: 'none',
            background: 'none',
            cursor: onClose ? 'pointer' : 'default',
            opacity: 0.6,
            '&:hover': { opacity: 1 },
          }}
        >
          <CloseIcon
            size={14}
            fillColor={variantStyle.iconColor}
            aria-hidden
            focusable={false}
            style={{
              flexShrink: 0,
              width: sizeTokens['icon-size-badge'],
              height: sizeTokens['icon-size-badge'],
            }}
          />
        </Box>
      )}
    </Box>
  )
}

export default RcSesBadge
