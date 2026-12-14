import type { IconButtonProps, PopperProps, TooltipProps } from '@mui/material'
import { Fade, IconButton, Tooltip } from '@mui/material'
import { useForkRef } from '@mui/material/utils'
import React from 'react'
import { useTranslation } from 'react-i18next'

import { QuestionIcon } from '@/assets/icons/phosphorIcons'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'
import { effectTokens } from '@/theme/effectTokens'
import { spacingTokens } from '@/theme/spacingTokens'
import { typographyTokens } from '@/theme/typographyTokens'

export type RcSesTooltipProps = {
  title: string
  placement?: TooltipProps['placement']
} & (
  | {
      /* overrides for default trigger button */
      slotProps?: { trigger?: Partial<IconButtonProps> }
      children?: never
    }
  | {
      slotProps?: never
      /* custom trigger replaces default button, but should forward ref and define a11y name */
      children: React.ReactElement
    }
)

// only one tooltip should be visible, no need for context for that
let closeCurrent: (() => void) | null = null

// MUI 9 removed Tooltip's PopperProps in favour of the `popper` slot.
const popperProps: Partial<PopperProps> = {
  popperOptions: {
    modifiers: [
      { name: 'arrow', options: { padding: 14 } },
      {
        name: 'offset',
        options: {
          offset: ({ placement }: { placement: string }) => {
            if (placement.endsWith('-end')) {
              return [11, -4]
            }

            if (placement.endsWith('-start')) {
              return [-11, -4]
            }

            return [0, -4]
          },
        },
      },
    ],
  },
}

/**
 * Controlled MUI Tooltip, ensures only one tooltip is visible and adds tap-to-dismiss to mobile
 * (ClickAwayListener doesn't work with bubble itself)
 */
function RcSesTooltip({
  title,
  placement = 'top',
  slotProps,
  children,
}: RcSesTooltipProps) {
  const { t } = useTranslation('common')

  const [open, setOpen] = React.useState(false)

  const triggerRef = React.useRef<HTMLElement>(null)

  // if children is used, child ref merge is needed
  const childRef = (
    children as (React.ReactElement & { ref?: React.Ref<HTMLElement> }) | undefined
  )?.ref

  const handleTriggerRef = useForkRef(triggerRef, childRef ?? null)

  const hide = React.useCallback(() => setOpen(false), [])

  const show = React.useCallback(() => {
    if (closeCurrent !== hide) {
      closeCurrent?.()
      closeCurrent = hide
    }

    setOpen(true)
  }, [hide])

  // on mobile: tap anywhere to dismiss
  React.useEffect(() => {
    if (!open) {
      return undefined
    }

    const onPointerDown = ({ target }: PointerEvent) => {
      const element = target instanceof Element ? target : null

      if (
        triggerRef.current?.contains(element) ||
        element?.closest('.MuiTooltip-popper')
      ) {
        return
      }

      hide()
    }

    document.addEventListener('pointerdown', onPointerDown)

    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, hide])

  // close tooltip on Esc key
  React.useEffect(() => {
    if (!open) {
      return undefined
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        hide()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, hide])

  React.useEffect(
    () => () => {
      if (closeCurrent === hide) {
        closeCurrent = null
      }
    },
    [hide],
  )

  const { sx: triggerSx, ...triggerProps } = slotProps?.trigger ?? {}

  const trigger = children ?? (
    <IconButton
      size='small'
      aria-label={t('components.Tooltip.trigger')}
      {...triggerProps}
      sx={[
        {
          p: 0.25,
          ml: 0.5,
          verticalAlign: 'text-bottom',
          color: colorTokens['text-secondary'],
          '&:hover, &.Mui-focusVisible': { color: colorTokens['text-link'] },
        },
        ...(Array.isArray(triggerSx) ? triggerSx : [triggerSx]),
      ]}
    >
      <QuestionIcon size={16} aria-hidden />
    </IconButton>
  )

  return (
    <Tooltip
      title={title}
      open={open}
      describeChild
      arrow
      placement={placement}
      leaveDelay={100}
      disableTouchListener
      slots={{ transition: Fade }}
      slotProps={{
        popper: popperProps,
        tooltip: {
          sx: {
            display: 'flex',
            alignItems: 'flex-start',
            backgroundColor: colorTokens['surface-inverse-subtle'],
            color: colorTokens['text-inverse'],
            boxShadow: effectTokens['elevation-md'],
            borderRadius: borderTokens['radius-8'],
            padding: spacingTokens['spacing-aliases-tooltip-padding'],
            maxWidth: spacingTokens['spacing-aliases-tooltip-max-width'],
            fontSize: typographyTokens['font-size-body-small'],
            fontWeight: typographyTokens['font-weight-body-small'],
            lineHeight: typographyTokens['line-height-body-small'],
          },
        },
        arrow: {
          sx: {
            '&::before': {
              backgroundColor: colorTokens['surface-inverse-subtle'],
            },
          },
        },
      }}
      onOpen={show}
      onClose={hide}
    >
      {/* same principle as in MUI Tooltip */}
      {React.cloneElement(trigger, {
        ref: handleTriggerRef,
        onClick: (event: React.MouseEvent) => {
          trigger.props.onClick?.(event)
          // Mobile: toggle (second click closes). Desktop: show on click (close via Esc/outside)
          const isMobile =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(hover: none)').matches
          if (isMobile) {
            if (open) {
              hide()
            } else {
              show()
            }
          } else {
            // Desktop: show tooltip on click
            show()
          }
        },
      })}
    </Tooltip>
  )
}

export default RcSesTooltip
