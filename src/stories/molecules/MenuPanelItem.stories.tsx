import { Box, Paper } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'

import { EnvelopeSimpleIcon } from '@/assets/icons/phosphorIcons'
import MenuPanelItem from '@/components/common/MenuPanelItem'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

const meta: Meta<typeof MenuPanelItem> = {
  component: MenuPanelItem,
  title: 'Molecules/MenuPanelItem',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text',
    },
    isCurrent: {
      control: 'boolean',
      description: 'Whether the item is current/active',
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler',
    },
    leading: {
      control: false,
      description: 'Leading icon or element (decorative)',
    },
    count: {
      control: 'number',
      description: 'Badge count number',
    },
    showCount: {
      control: 'boolean',
      description: 'Whether to show the count badge',
    },
    description: {
      control: 'text',
      description: 'Description text (second line)',
    },
    showDescription: {
      control: 'boolean',
      description: 'Whether to show the description',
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
    count: 5,
    showCount: true,
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Prisijungti',
    description: 'Savitarna / Gyventojams, įmonėms ir organizacijoms',
    showDescription: true,
  },
}

export const Current: Story = {
  args: {
    label: 'Pradžia',
    isCurrent: true,
  },
}

export const CurrentWithCount: Story = {
  args: {
    label: 'Žinutės',
    leading: <EnvelopeSimpleIcon size={20} />,
    count: 2,
    showCount: true,
    isCurrent: true,
  },
}

export const InMenuPanel: Story = {
  render: () => (
    <Paper sx={{ width: 320 }}>
      <MenuPanelItem label='Pradžia' />
      <MenuPanelItem
        label='Žinutės'
        leading={<EnvelopeSimpleIcon size={20} />}
        count={3}
        showCount
      />
      <MenuPanelItem
        label='Prisijungti'
        description='Savitarna / Gyventojams, įmonėms ir organizacijoms'
        showDescription
      />
      <MenuPanelItem label='Nustatymai' isCurrent />
    </Paper>
  ),
}

export const States: Story = {
  render: () => (
    <Box
      sx={{
        width: 320,
        display: 'flex',
        flexDirection: 'column',
        gap: spacingRoleBasedTokens['space-16'],
      }}
    >
      <Box>
        <Box
          sx={{ mb: spacingRoleBasedTokens['space-8'], fontSize: 12, fontWeight: 600 }}
        >
          Rest State
        </Box>
        <Paper>
          <MenuPanelItem label='Profilis' />
        </Paper>
      </Box>

      <Box>
        <Box
          sx={{ mb: spacingRoleBasedTokens['space-8'], fontSize: 12, fontWeight: 600 }}
        >
          Current State
        </Box>
        <Paper>
          <MenuPanelItem label='Profilis' isCurrent />
        </Paper>
      </Box>

      <Box>
        <Box
          sx={{ mb: spacingRoleBasedTokens['space-8'], fontSize: 12, fontWeight: 600 }}
        >
          With Badge
        </Box>
        <Paper>
          <MenuPanelItem
            label='Žinutės'
            leading={<EnvelopeSimpleIcon size={20} />}
            count={5}
            showCount
          />
        </Paper>
      </Box>

      <Box>
        <Box
          sx={{ mb: spacingRoleBasedTokens['space-8'], fontSize: 12, fontWeight: 600 }}
        >
          With Description
        </Box>
        <Paper>
          <MenuPanelItem
            label='Prisijungti'
            description='Savitarna / Gyventojams, įmonėms ir organizacijoms'
            showDescription
          />
        </Paper>
      </Box>
    </Box>
  ),
}
