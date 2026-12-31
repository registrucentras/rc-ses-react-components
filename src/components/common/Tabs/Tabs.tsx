import { Tabs, TabsProps, tabsClasses, useForkRef } from '@mui/material'
import { forwardRef, useEffect, useRef } from 'react'

export type RcSesTabsProps = TabsProps & { size?: 'regular' | 'compact' }

function keepTabVisible(scroller: HTMLElement) {
  const selected =
    scroller.querySelector('[role="tab"]:focus') ??
    scroller.querySelector('[role="tab"][aria-selected="true"]')
  if (!selected) return

  const tab = selected.getBoundingClientRect()
  const view = scroller.getBoundingClientRect()
  const inset =
    Number.parseFloat(getComputedStyle(scroller).scrollPaddingInlineStart) || 0
  if (tab.left < view.left + inset)
    scroller.scrollLeft -= Math.ceil(view.left + inset - tab.left)
  else if (tab.right > view.right - inset)
    scroller.scrollLeft += Math.ceil(tab.right - view.right + inset)
}

const RcSesTabs = forwardRef<HTMLDivElement, RcSesTabsProps>(
  ({ size = 'regular', variant, scrollButtons, ...props }, ref) => {
    const root = useRef<HTMLDivElement>(null)
    const rootRef = useForkRef(root, ref)
    const horizontal = props.orientation !== 'vertical'
    const layout = variant ?? (horizontal && !props.centered ? 'scrollable' : 'standard')

    useEffect(() => {
      if (
        !horizontal ||
        layout !== 'scrollable' ||
        typeof ResizeObserver === 'undefined'
      ) {
        return undefined
      }

      const scroller = root.current?.querySelector<HTMLElement>(
        `.${tabsClasses.scroller}`,
      )
      if (!scroller) return undefined

      const revealTab = () => keepTabVisible(scroller)
      const observer = new ResizeObserver(revealTab)
      observer.observe(scroller)
      scroller.addEventListener('focusin', revealTab)
      return () => {
        observer.disconnect()
        scroller.removeEventListener('focusin', revealTab)
      }
    }, [layout, horizontal])

    return (
      <Tabs
        {...props}
        ref={rootRef}
        data-rc-tabs-size={size}
        variant={layout}
        scrollButtons={scrollButtons ?? (variant ? 'auto' : false)}
      />
    )
  },
)

RcSesTabs.displayName = 'RcSesTabs'

export default RcSesTabs
