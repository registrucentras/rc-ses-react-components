import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import Tab from './Tab'
import TabPanel from './TabPanel'
import Tabs from './Tabs'
import TabsWrapper from './TabsWrapper'

describe('Tabs', () => {
  it('keeps the original wrapper, implicit indexes and panel IDs without new props', () => {
    render(
      <TabsWrapper heading='Orders'>
        <Tabs value={0}>
          <Tab label='All' />
        </Tabs>
        <TabPanel activeTab={0} index={0}>
          Results
        </TabPanel>
      </TabsWrapper>,
    )
    const tab = screen.getByRole('tab', { name: 'All' })
    const panel = screen.getByRole('tabpanel', { name: 'All' })
    expect(panel.id).toBe('rc-ses-tab-panel-0')
    expect(tab.id).toBe('rc-ses-tab--0')
    expect(tab).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveTextContent('Results')
  })
  it('forwards legacy icons, custom IDs, values and fullWidth', () => {
    const change = vi.fn()
    render(
      <Tabs value='one' variant='fullWidth' onChange={change}>
        <Tab value='one' label='One' />
        <Tab
          value='two'
          id='custom'
          aria-controls='details'
          label={<span>Two</span>}
          icon={<svg data-testid='icon' />}
          iconPosition='top'
        />
      </Tabs>,
    )
    const tab = screen.getByRole('tab', { name: 'Two' })
    expect(tab).toHaveClass('MuiTab-fullWidth')
    expect(tab).toContainElement(screen.getByTestId('icon'))
    expect(tab).toHaveAttribute('id', 'custom')
    expect(tab).toHaveAttribute('aria-controls', 'details')
    fireEvent.click(tab)
    expect(change).toHaveBeenCalledWith(expect.anything(), 'two')
  })
  it('links string values to focusable panels and hides inactive content', () => {
    render(
      <>
        <Tabs value='active'>
          <Tab label='Orders' value='active' />
          <Tab label='Archive' value='archive' />
        </Tabs>
        <TabPanel activeTab='active' index='active'>
          Current orders
        </TabPanel>
        <TabPanel activeTab='active' index='archive'>
          Old orders
        </TabPanel>
      </>,
    )
    const panel = screen.getByRole('tabpanel', { name: 'Orders' })
    expect(panel).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: 'Orders' })).toHaveAttribute(
      'aria-controls',
      panel.id,
    )
    expect(screen.queryByText('Old orders')).not.toBeInTheDocument()
  })

  it('updates the count without a live region and respects custom labels', () => {
    const view = (count?: number | null, name?: string) => (
      <Tabs value={0}>
        <Tab label='Orders' count={count} aria-label={name} />
      </Tabs>
    )
    const { rerender, container } = render(view())
    const tab = screen.getByRole('tab')
    expect(tab).toHaveAccessibleName('Orders')
    rerender(view(null))
    expect(tab).toHaveTextContent(/^Orders$/)
    rerender(view(125))
    expect(tab).toHaveAccessibleName('Orders, 125')
    expect(screen.getByText('125')).toBeVisible()
    expect(container.querySelector('[aria-live], [role=status]')).toBeNull()
    rerender(view(10, 'Orders, 10 items'))
    expect(tab).toHaveAccessibleName('Orders, 10 items')
  })

  it('keeps the count inside the tab without adding a focus target', () => {
    render(
      <Tabs value={0} size='compact'>
        <Tab label='Orders' count={0} />
      </Tabs>,
    )
    const tab = screen.getByRole('tab', { name: 'Orders, 0' })
    expect(tab).toContainElement(screen.getByText('0'))
    expect(tab.querySelector('button, a, [tabindex]')).toBeNull()
  })

  it('keeps zero selectable and connects each group to its own panel', () => {
    const change = vi.fn()
    render(
      <>
        {[1, 2].map((key) => (
          <TabsWrapper key={key}>
            <Tabs value={0} onChange={change}>
              <Tab idPrefix={String(key)} label='All' />
              <Tab idPrefix={String(key)} label='Empty' count={0} />
              <Tab idPrefix={String(key)} label='Disabled' count={3} disabled />
            </Tabs>
            <TabPanel idPrefix={String(key)} activeTab={0} index={1}>
              Empty
            </TabPanel>
          </TabsWrapper>
        ))}
      </>,
    )
    const tabs = screen.getAllByRole('tab', { name: 'Empty, 0' })
    expect(tabs[0].id).not.toBe(tabs[1].id)
    tabs.forEach((tab) => {
      expect(document.getElementById(tab.getAttribute('aria-controls')!)).toHaveAttribute(
        'aria-labelledby',
        tab.id,
      )
    })
    fireEvent.click(tabs[0])
    expect(change).toHaveBeenCalledWith(expect.anything(), 1)
    expect(screen.getAllByRole('tab', { name: 'Disabled, 3' })[0]).toBeDisabled()
  })
})
