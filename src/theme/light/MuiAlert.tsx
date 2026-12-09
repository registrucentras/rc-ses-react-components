import { Components, createTheme } from '@mui/material'

import {
  CheckCircleFillIcon,
  CloseIcon,
  InfoFillIcon,
  WarningCircleIcon,
  WarningFillIcon,
} from '@/assets/icons/phosphorIcons'

import { borderTokens } from '../borderTokens'
import { colorTokens } from '../colorTokens'
import palette from '../palette'
import { sizeTokens } from '../sizeTokens'
import { spacingRoleBasedTokens } from '../spacingRoleBasedTokens'
import { typographyTokens } from '../typographyTokens'

const { breakpoints } = createTheme()

const MuiAlert: Components['MuiAlert'] = {
  defaultProps: {
    elevation: 0,
    iconMapping: {
      grey: <InfoFillIcon weight='regular' aria-hidden />,
      error: <WarningCircleIcon weight='regular' aria-hidden />,
      info: <InfoFillIcon weight='regular' aria-hidden />,
      success: <CheckCircleFillIcon weight='regular' aria-hidden />,
      warning: <WarningFillIcon weight='regular' aria-hidden />,
    },
    slots: {
      closeIcon: CloseIcon,
    },
    variant: 'outlined',
  },
  styleOverrides: {
    root: {
      flexWrap: 'wrap',
      marginBottom: spacingRoleBasedTokens['space-24'],
      padding: '.75rem .75rem .75rem .5rem',

      [breakpoints.up('sm')]: {
        alignItems: 'center',
        flexWrap: 'nowrap',
        padding: '.75rem 1rem',
      },

      '.MuiAlert-icon svg': {
        height: '1.125rem',
        width: '1.125rem',

        [breakpoints.up('sm')]: {
          height: '1.5rem',
          width: '1.5rem',
        },
      },
    },

    action: {
      flex: '0 1 100%',
      marginLeft: '1.625rem',
      marginRight: 0,
      padding: '1rem 0 0 0',

      [breakpoints.up('sm')]: {
        flex: '0 1 auto',
        marginLeft: 'auto',
        padding: '0 0 0 1rem',
      },
    },

    icon: {
      alignSelf: 'flex-start',
      marginRight: '.5rem',
      paddingBottom: 0,
      paddingTop: 0,

      [breakpoints.up('sm')]: {
        marginRight: '.75rem',
      },
    },

    message: {
      flexGrow: 1,
      minWidth: 0,
      overflowY: 'hidden',

      [breakpoints.down('sm')]: {
        flex: '1 1 0',
        padding: 0,
      },

      a: {
        color: 'inherit',
      },
    },

    standard: {
      borderRadius: 0,
      borderLeftStyle: 'solid',
      borderLeftWidth: 3,
      fontWeight: typographyTokens['font-weight-light'],
      fontSize: '.9375rem',
      lineHeight: '1.125rem',
      padding: '1rem 1.5rem 1rem 1.25rem',

      [breakpoints.up('md')]: {
        fontSize: '1.0625rem',
        lineHeight: '1.5rem',
        padding: '1rem 1.875rem 1rem 1.5rem',
      },

      '.MuiAlert-icon': {
        display: 'none',
      },

      '.MuiAlert-message': {
        fontWeight: typographyTokens['font-weight-light'],
        padding: 0,

        a: {
          color: 'inherit',
          fontWeight: typographyTokens['font-weight-medium'],
        },
      },

      // v9 removed the combined standard<Severity> keys in favour of composing
      // the base variant class with the colour class, so these move inside.
      '&.MuiAlert-colorGrey': {
        backgroundColor: palette.grey['50'],
        borderLeftColor: palette.grey['500'],
        color: palette.grey['900'],
      },
      '&.MuiAlert-colorError': {
        backgroundColor: palette.error['50'],
        borderLeftColor: palette.error['500'],
        color: palette.error['900'],
      },
      '&.MuiAlert-colorInfo': {
        backgroundColor: palette.primary['50'],
        borderLeftColor: palette.primary['300'],
        color: palette.primary['900'],
      },
      '&.MuiAlert-colorSuccess': {
        backgroundColor: palette.secondary['50'],
        borderLeftColor: palette.secondary['500'],
        color: palette.secondary['900'],
      },
      '&.MuiAlert-colorWarning': {
        backgroundColor: palette.warning['50'],
        borderLeftColor: palette.warning['300'],
      },
    },

    filled: {
      fontSize: '.8125rem',
      fontWeight: typographyTokens['font-weight-body-caption'],

      [breakpoints.up('md')]: {
        fontSize: '.875rem',
      },

      '.MuiAlert-message': {
        lineHeight: '1rem',
        padding: '0',

        [breakpoints.up('sm')]: {
          lineHeight: '1.25rem',
          padding: '.125rem 0',
        },

        a: {
          fontWeight: typographyTokens['font-weight-semibold'],
        },
      },

      // Was filled<Severity>; see the note on standard above.
      '&.MuiAlert-colorGrey': {
        backgroundColor: palette.grey['600'],
        borderColor: palette.grey['600'],
        color: 'white',
      },
      '&.MuiAlert-colorError': {
        backgroundColor: palette.error['600'],
        borderColor: palette.error['600'],
      },
      '&.MuiAlert-colorInfo': {
        backgroundColor: palette.primary['600'],
        borderColor: palette.primary['600'],
      },
      '&.MuiAlert-colorSuccess': {
        backgroundColor: palette.secondary['700'],
        borderColor: palette.secondary['700'],
      },
      '&.MuiAlert-colorWarning': {
        backgroundColor: palette.warning['300'],
        borderColor: palette.warning['300'],
      },
    },

    outlined: {
      fontSize: typographyTokens['font-size-body-small'],
      lineHeight: typographyTokens['line-height-body-small'],
      fontWeight: typographyTokens['font-weight-body-small'],
      flexWrap: 'nowrap',
      alignItems: 'center',
      gap: spacingRoleBasedTokens['space-12'],
      padding: `${spacingRoleBasedTokens['space-12']} ${spacingRoleBasedTokens['space-16']}`,
      borderRadius: borderTokens['radius-8'],
      borderWidth: borderTokens['stroke-1'],
      borderStyle: 'solid',
      color: colorTokens['text-default'],

      '.MuiAlert-icon svg': {
        width: sizeTokens['icon-size-20'],
        height: sizeTokens['icon-size-20'],
      },
      '.MuiAlert-icon': {
        alignSelf: 'flex-start',
        margin: 0,
        padding: 0,
        opacity: 1,
      },
      '.MuiAlert-message': {
        lineHeight: 'inherit',
        padding: 0,
        a: { fontWeight: typographyTokens['font-weight-semibold'] },
      },
      '&.MuiAlert-colorGrey': {
        backgroundColor: colorTokens['surface-sunken'],
        borderColor: colorTokens['border-subtle'],
        '.MuiAlert-icon': { color: colorTokens['text-secondary'] },
      },
      ...Object.fromEntries(
        (['error', 'info', 'success', 'warning'] as const).map((severity) => [
          `&.MuiAlert-color${severity[0].toUpperCase()}${severity.slice(1)}`,
          {
            backgroundColor: colorTokens[`status-${severity}-bg`],
            borderColor: colorTokens[`status-${severity}-border`],
            color: colorTokens[`status-${severity}-text`],
            '.MuiAlert-icon': { color: colorTokens[`status-${severity}-icon`] },
          },
        ]),
      ),
    },
  },
}

export default MuiAlert
