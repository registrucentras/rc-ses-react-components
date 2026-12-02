import { Stack } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'

import RcSesAvatar from '@/components/common/Avatar'

const meta = {
  title: 'Atoms/Avatar',
  component: RcSesAvatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['person', 'company'],
    },
    name: { control: 'text' },
    showIndicator: { control: 'boolean' },
  },
  args: {
    type: 'person',
    name: 'Jonas Petraitis',
    showIndicator: false,
  },
} satisfies Meta<typeof RcSesAvatar>

export default meta
type Story = StoryObj<typeof meta>

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack spacing={2}>
      <Stack direction='row' spacing={1}>
        <RcSesAvatar type='person' name='Viktoras Petraitis Tests' />
        <RcSesAvatar type='person' name='Viktoras Petraitis' showIndicator />
        <RcSesAvatar type='person' name='viktor' />
      </Stack>
      <Stack direction='row' spacing={1}>
        <RcSesAvatar type='company' name='Kilo' />
        <RcSesAvatar type='company' name='RC' showIndicator />
      </Stack>
    </Stack>
  ),
}
