import { Box, ButtonBase, SxProps, Theme } from '@mui/material'
import {
  ElementType,
  ForwardedRef,
  HTMLAttributes,
  JSXElementConstructor,
  MouseEventHandler,
  forwardRef,
  useState,
} from 'react'

import IconProps from '@/assets/IconProps'
import normalizeSx from '@/components/utils/normalizeSx'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import '@/theme/tokens.css'
import { typographyTokens } from '@/theme/typographyTokens'

type CommonProps = Omit<
  HTMLAttributes<HTMLElement>,
  | 'children'
  | 'role'
  | 'onClick'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-current'
  | 'aria-expanded'
> & {
  label: string
  Icon: JSXElementConstructor<IconProps>
  /** Optional explicit filled version; otherwise Icon receives weight="fill". */
  IconActive?: JSXElementConstructor<IconProps>
  sx?: SxProps<Theme>
}

export type BottomNavItemProps = CommonProps &
  (
    | {
        href: string
        /** Receives anchor props, including href. Router adapters should forward the ref. */
        linkComponent?: ElementType
        current?: boolean
        expanded?: never
        target?: string
        rel?: string
        onClick?: MouseEventHandler<HTMLAnchorElement>
      }
    | {
        href?: never
        linkComponent?: never
        current?: never
        expanded: boolean
        target?: never
        rel?: never
        onClick: MouseEventHandler<HTMLButtonElement>
      }
  )

const RcSesBottomNavItem = forwardRef<
  HTMLAnchorElement | HTMLButtonElement,
  BottomNavItemProps
>((props, ref) => {
  const {
    label,
    Icon,
    IconActive,
    href,
    linkComponent,
    current,
    expanded,
    target,
    rel,
    sx,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
    ...rest
  } = props
  const [touchPressed, setTouchPressed] = useState(false)
  const active = href !== undefined ? !!current : expanded
  const DisplayIcon = active && IconActive ? IconActive : Icon
  const shared = {
    ...rest,
    'data-touch-pressed': touchPressed || undefined,
    onTouchStart: (event: React.TouchEvent<HTMLElement>) => {
      setTouchPressed(true)
      onTouchStart?.(event)
    },
    onTouchMove: (event: React.TouchEvent<HTMLElement>) => {
      setTouchPressed(false)
      onTouchMove?.(event)
    },
    onTouchEnd: (event: React.TouchEvent<HTMLElement>) => {
      setTouchPressed(false)
      onTouchEnd?.(event)
    },
    onTouchCancel: (event: React.TouchEvent<HTMLElement>) => {
      setTouchPressed(false)
      onTouchCancel?.(event)
    },
    sx: [
      {
        display: 'flex',
        flexDirection: 'column',
        flex: '1 1 0',
        alignSelf: 'stretch',
        width: '100%',
        minWidth: '44px',
        minHeight: '62px',
        boxSizing: 'border-box',
        paddingBlock: spacingRoleBasedTokens['space-6'],
        paddingInline: spacingRoleBasedTokens['space-12'],
        gap: spacingRoleBasedTokens['space-2'],
        border: 0,
        borderRadius: 0,
        backgroundColor: colorTokens['surface-base'],
        color: active ? colorTokens['text-link'] : colorTokens['text-secondary'],
        boxShadow: active
          ? `inset 0 ${borderTokens['stroke-1']} 0 ${colorTokens['border-focus']}`
          : 'none',
        textDecoration: 'none',
        textAlign: 'center',
        fontFamily: typographyTokens['font-family'],
        fontSize: typographyTokens['font-size-body-micro'],
        lineHeight: typographyTokens['line-height-body-micro'],
        fontWeight: typographyTokens['font-weight-body-micro'],
        letterSpacing: typographyTokens['letter-spacing-body-micro'],
        '&:hover, &:active, &[data-touch-pressed="true"]': {
          backgroundColor: colorTokens['surface-sunken'],
          textDecoration: 'none',
        },
        '&:focus-visible, &.Mui-focusVisible': {
          outline: `${borderTokens['border-focus']} solid ${colorTokens['border-focus']}`,
          outlineOffset: `calc(-1 * ${borderTokens['border-focus']})`,
        },
      },
      ...normalizeSx(sx),
    ] as SxProps<Theme>,
  }
  const content = (
    <>
      <Box
        component='span'
        aria-hidden='true'
        sx={{
          display: 'flex',
          flexShrink: 0,
          paddingBlock: spacingRoleBasedTokens['space-2'],
          paddingInline: spacingRoleBasedTokens['space-4'],
        }}
      >
        <DisplayIcon
          weight={active ? 'fill' : 'regular'}
          fillColor='currentColor'
          focusable='false'
          size={20}
        />
      </Box>
      <Box
        component='span'
        sx={{
          boxSizing: 'border-box',
          // Let labels use the item's inline padding without changing the hit area.
          width: `calc(100% + ${spacingRoleBasedTokens['space-12']} * 2)`,
          marginInline: `calc(-1 * ${spacingRoleBasedTokens['space-12']})`,
          paddingInline: spacingRoleBasedTokens['space-2'],
          minWidth: 0,
          whiteSpace: 'normal',
          overflowWrap: 'break-word',
        }}
      >
        {label}
      </Box>
    </>
  )

  if (props.href !== undefined)
    return (
      <ButtonBase
        {...shared}
        component={linkComponent ?? 'a'}
        ref={ref}
        href={props.href}
        onClick={props.onClick}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-current={current ? 'page' : undefined}
      >
        {content}
      </ButtonBase>
    )
  return (
    <ButtonBase
      {...shared}
      component='button'
      type='button'
      ref={ref as ForwardedRef<HTMLButtonElement>}
      onClick={props.onClick}
      aria-expanded={expanded}
    >
      {content}
    </ButtonBase>
  )
})

RcSesBottomNavItem.displayName = 'RcSesBottomNavItem'
export default RcSesBottomNavItem
