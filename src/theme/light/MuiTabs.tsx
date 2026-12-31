import { Components } from '@mui/material'

import { borderTokens } from '../borderTokens'
import { colorTokens } from '../colorTokens'
import { spacingRoleBasedTokens } from '../spacingRoleBasedTokens'

const MuiTabs: Components['MuiTabs'] = {
  styleOverrides: {
    root: {
      minHeight: 0,
      minWidth: 0,
      '--rc-tabs-gap': spacingRoleBasedTokens['space-32'],
      '&[data-rc-tabs-size="compact"]': {
        '--rc-tabs-gap': spacingRoleBasedTokens['space-24'],
      },
    },
    scroller: {
      // Leave room below the divider for the outer focus ring.
      paddingBottom: borderTokens['stroke-2'],
      scrollPaddingInline: borderTokens['stroke-2'],
      '&.MuiTabs-scrollableX .MuiTabs-list': { width: 'max-content' },
    },
    list: {
      // Reserve space for the outer focus ring inside the scroll viewport.
      boxSizing: 'border-box',
      paddingInline: borderTokens['stroke-2'],
      paddingTop: borderTokens['stroke-2'],
      minWidth: '100%',
      variants: [{ props: { variant: 'fullWidth' }, style: { columnGap: 0 } }],
      columnGap: 'var(--rc-tabs-gap)',
      borderBottom: `${borderTokens['stroke-1']} solid ${colorTokens['border-subtle']}`,
    },
    indicator: { display: 'none' },
  },
}

export default MuiTabs
