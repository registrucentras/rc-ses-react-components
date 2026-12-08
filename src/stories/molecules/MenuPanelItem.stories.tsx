import { Box } from '@mui/material'
import { GearFineIcon } from '@phosphor-icons/react'
import { ArrowsClockwiseIcon } from '@phosphor-icons/react/dist/ssr'
import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { EnvelopeSimpleIcon } from '@/assets/icons/phosphorIcons'
import Badge from '@/components/common/Badge'
import MenuPanel from '@/components/common/MenuPanel'
import MenuPanelItem from '@/components/common/MenuPanelItem'
import { colorTokens } from '@/library'

const meta: Meta<typeof MenuPanelItem> = {
  component: MenuPanelItem,
  title: 'Molecules/MenuPanelItem',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Menu item component that renders as a button or link. Displays a label with optional leading slot and trailing slot.',
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text',
    },
    description: {
      control: 'text',
      description: 'Optional description text',
    },
    href: {
      control: 'text',
      description: 'URL for link rendering (button if omitted)',
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler',
    },
    leading: {
      control: false,
      description: 'Leading icon or element',
    },
    trailing: {
      control: false,
      description: 'Trailing element (e.g., badge, counter)',
    },
    ariaLabel: {
      control: 'text',
      description: 'Custom aria-label',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Žinutės',
  },
}

export const WithIcon: Story = {
  args: {
    label: 'Žinutės',
    leading: <EnvelopeSimpleIcon size={20} />,
  },
}

export const WithCount: Story = {
  args: {
    label: 'Žinutės',
    leading: <EnvelopeSimpleIcon size={20} />,
    trailing: <Badge label='5' variant='error' size='small' showIcon={false} />,
  },
}

export const InsideMenuPanel: Story = {
  render: () => (
    <MenuPanel role='menu'>
      <MenuPanelItem
        label='Žinutės'
        leading={<EnvelopeSimpleIcon size={24} />}
        trailing={<Badge label='3' variant='brand' size='small' showIcon={false} />}
      />
      <MenuPanelItem label='Profilio nustatymai' leading={<GearFineIcon size={24} />} />
      <MenuPanelItem label='Atsijungti' leading={<ArrowsClockwiseIcon size={24} />} />
    </MenuPanel>
  ),
}

export const AsLink: Story = {
  args: {
    label: 'Žinutės',
    href: '/messages',
    leading: <EnvelopeSimpleIcon size={20} />,
    trailing: <Badge label='5' variant='error' size='small' showIcon={false} />,
  },
}

export const Hover: Story = {
  args: {
    label: 'Hover State',
    leading: <EnvelopeSimpleIcon size={20} />,
  },
  render: (args) => (
    <MenuPanelItem
      {...args}
      sx={{
        backgroundColor: colorTokens['surface-sunken'],
        color: colorTokens['text-link-hover'],
        '& .MuiTypography-root': {
          color: colorTokens['text-link-hover'],
        },
      }}
    />
  ),
}

export const Focus: Story = {
  args: {
    label: 'Focus State',
    leading: <EnvelopeSimpleIcon size={20} />,
  },
  render: (args) => {
    const ref = React.useRef<HTMLButtonElement>(null)

    React.useEffect(() => {
      ref.current?.focus()
    }, [])

    return (
      <Box sx={{ padding: 1 }}>
        <MenuPanelItem {...args} ref={ref} />
      </Box>
    )
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Savitarna',
    description: 'Gyventojams, įmonėms ir organizacijoms',
  },
}
