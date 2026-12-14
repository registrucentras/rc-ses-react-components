import { Components } from '@mui/material'

import { colorTokens } from '@/theme/colorTokens'

import { typographyTokens } from '../typographyTokens'

const MuiTooltip: Components['MuiTooltip'] = {
  styleOverrides: {
    tooltip: {
      backgroundColor: colorTokens['surface-inverse-subtle'],
      color: colorTokens['text-inverse'],
      maxWidth: 480,
      padding: '12px 16px',
      fontSize: '.875rem',
      fontWeight: typographyTokens['font-weight-body-small'],
      lineHeight: 1.5,
      borderRadius: '8px',
      boxShadow: 'none',
      filter: 'drop-shadow(0 6px 24px rgba(0, 0, 0, 0.16))',

      '@keyframes rcses-tooltip': {
        from: { transform: 'translate3d(0, var(--rcses-tooltip-shift, 6px), 0)' },
        to: { transform: 'none' },
      },

      '@media (prefers-reduced-motion: no-preference)': {
        animation: 'rcses-tooltip 160ms ease-out',
      },

      '[data-popper-placement*="bottom"] &': {
        '--rcses-tooltip-shift': '-6px',
      },
    },

    arrow: {
      color: colorTokens['surface-inverse-subtle'],
      fontSize: '1rem',
    },
  },
}

export default MuiTooltip
