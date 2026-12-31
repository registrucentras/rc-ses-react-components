import { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'

import RcSesTab from '@/components/common/Tabs/Tab'
import RcSesTabPanel from '@/components/common/Tabs/TabPanel'
import RcSesTabs from '@/components/common/Tabs/Tabs'

const meta: Meta<typeof RcSesTab> = {
  title: 'Atoms/Tab',
  component: RcSesTab,
  tags: ['autodocs'],
  render: function Example(args) {
    const idPrefix = useId()
    return (
      <>
        <RcSesTabs value={0}>
          <RcSesTab {...args} idPrefix={idPrefix} value={0} />
        </RcSesTabs>
        <RcSesTabPanel idPrefix={idPrefix} index={0} activeTab={0}>
          {args.label}
        </RcSesTabPanel>
      </>
    )
  },
  argTypes: {
    count: { control: 'number' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { args: { label: 'Visi' } }
export const WithCount: Story = { args: { label: 'Vykdomi', count: 10 } }
export const Disabled: Story = { args: { label: 'Archyvas', count: 3, disabled: true } }

export const WithIcon: Story = {
  args: { label: 'Home', icon: <span aria-hidden>★</span>, iconPosition: 'start' },
}
