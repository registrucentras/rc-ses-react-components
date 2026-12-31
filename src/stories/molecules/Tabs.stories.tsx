import { Meta, StoryObj } from '@storybook/react-vite'
import { useId, useState } from 'react'

import RcSesTab from '@/components/common/Tabs/Tab'
import RcSesTabPanel from '@/components/common/Tabs/TabPanel'
import RcSesTabs, { RcSesTabsProps } from '@/components/common/Tabs/Tabs'
import TabsTokenPreview from '@/components/storybook/TabsTokenPreview'

const orders = [
  { label: 'Visi', count: 125 },
  { label: 'Juodraščiai', count: 5 },
  { label: 'Vykdomi', count: 10, 'aria-label': 'Vykdomi, 10 užsakymų' },
  { label: 'Atšaukti', count: 0 },
  { label: 'Archyvas', count: null },
  { label: 'Neprieinami', count: 3, disabled: true },
]

function Orders({
  size,
  title = 'Mano užsakymai',
}: Pick<RcSesTabsProps, 'size'> & { title?: string }) {
  const idPrefix = useId()
  const [value, setValue] = useState(0)
  return (
    <>
      <RcSesTabs
        size={size}
        value={value}
        onChange={(_, next) => setValue(next)}
        aria-label={title}
      >
        {orders.map((tab) => (
          <RcSesTab key={tab.label} idPrefix={idPrefix} {...tab} />
        ))}
      </RcSesTabs>
      {orders.map(({ label, count }, index) => (
        <RcSesTabPanel idPrefix={idPrefix} key={label} activeTab={value} index={index}>
          <p>{count === 0 ? 'Užsakymų nėra.' : label}</p>
        </RcSesTabPanel>
      ))}
    </>
  )
}

const meta: Meta<typeof RcSesTabs> = {
  title: 'Molecules/Tabs',
  component: RcSesTabs,
  tags: ['autodocs'],
  argTypes: { size: { control: 'radio', options: ['regular', 'compact'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Omit count or pass null until known. Zero remains selectable. Use aria-label for a custom spoken label. Match panel index to tab value (defaults to position). For multiple sets, pass the same unique idPrefix to each tab and panel in a set.',
      },
    },
  },
  render: ({ size }) => <Orders size={size} />,
}
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { args: { size: 'regular' } }
export const Compact: Story = { args: { size: 'compact' } }
export const MultipleGroups: Story = {
  render: () => (
    <>
      <Orders size='regular' />
      <Orders size='compact' title='Įmonės užsakymai' />
    </>
  ),
}

export const TokenBindings = { render: () => <TabsTokenPreview /> }
export const TokenOverrides = { render: () => <TabsTokenPreview overrides /> }

export const WithIcons: Story = {
  render: function Icons() {
    const idPrefix = useId()
    const [value, setValue] = useState(0)
    const items = [
      { label: 'Home', icon: '★' },
      { label: 'Settings', icon: '⚙' },
    ]
    return (
      <>
        <RcSesTabs value={value} onChange={(_, next) => setValue(next)}>
          {items.map((item) => (
            <RcSesTab
              key={item.label}
              idPrefix={idPrefix}
              {...item}
              iconPosition='start'
            />
          ))}
        </RcSesTabs>
        {items.map(({ label }, index) => (
          <RcSesTabPanel key={label} idPrefix={idPrefix} activeTab={value} index={index}>
            {label}
          </RcSesTabPanel>
        ))}
      </>
    )
  },
}
