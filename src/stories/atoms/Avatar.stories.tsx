import { Stack } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'

import Avatar from '@/components/common/Avatar'

const meta = {
  title: 'Atoms/Avatar',
  component: Avatar,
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
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Stack spacing={2}>
      <Stack direction='row' spacing={1}>
        <Avatar type='person' name='Viktoras Petraitis Tests' />
        <Avatar type='person' name='Viktoras Petraitis' showIndicator />
        <Avatar type='person' name='viktor' />
      </Stack>
      <Stack direction='row' spacing={1}>
        <Avatar type='company' name='Kilo' />
        <Avatar type='company' name='RC' showIndicator />
      </Stack>
    </Stack>
  ),
}
