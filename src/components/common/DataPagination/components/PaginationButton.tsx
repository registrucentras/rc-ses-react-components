import { Box, Button, ButtonProps } from '@mui/material'

import normalizeSx from '@/components/utils/normalizeSx'
import { borderTokens } from '@/theme/borderTokens'
import { colorPrimitiveVars, colorTokens } from '@/theme/colorTokens'
import { sizeTokens } from '@/theme/sizeTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

interface PaginationButtonProps extends ButtonProps {
  label: string
  icon: React.ReactNode
  iconPosition?: 'start' | 'end'
  hideLabelOnMobile?: boolean
}

const baseButtonSx = {
  '&&': {
    minWidth: 40,
    height: 40,
    px: spacingRoleBasedTokens['space-10'],
    borderRadius: borderTokens['radius-button'],
    fontSize: typographyTokens['font-size-body-small'],
    lineHeight: typographyTokens['line-height-body-small'],
    fontWeight: typographyTokens['font-weight-body-small'],
    textTransform: 'none',
    backgroundColor: 'transparent',
    color: colorPrimitiveVars.neutrals[800],
    display: 'flex',
    alignItems: 'center',
    gap: spacingRoleBasedTokens['space-8'],
    '& > svg': {
      width: sizeTokens['icon-size-inline'],
      height: sizeTokens['icon-size-inline'],
      flexShrink: 0,
    },
    '&:hover': {
      backgroundColor: colorPrimitiveVars.neutrals[200],
      color: colorTokens['text-default'],
    },
    '&:active, &.Mui-selected': {
      backgroundColor: colorPrimitiveVars.neutrals[300],
      color: colorTokens['text-default'],
    },
    '&.Mui-focusVisible': {
      backgroundColor: colorPrimitiveVars.neutrals[50],
      border: `${borderTokens['border-focus']} solid ${colorPrimitiveVars.neutrals[950]}`,
      boxShadow: 'none',
      color: colorTokens['text-default'],
    },
    '&.Mui-disabled': {
      backgroundColor: colorPrimitiveVars.neutrals[100],
      color: colorTokens['text-disabled'],
    },
  },
}

const PaginationButton = ({
  label,
  icon,
  iconPosition = 'start',
  hideLabelOnMobile = true,
  sx,
  ...props
}: PaginationButtonProps) => (
  <Button
    type='button'
    variant='text'
    color='inherit'
    disableRipple
    aria-label={label}
    aria-disabled={props.disabled || undefined}
    {...props}
    sx={[baseButtonSx, ...normalizeSx(sx)]}
  >
    {iconPosition === 'start' && icon}

    <Box
      component='span'
      sx={{ display: hideLabelOnMobile ? { xs: 'none', md: 'block' } : 'block' }}
    >
      {label}
    </Box>

    {iconPosition === 'end' && icon}
  </Button>
)

export default PaginationButton
