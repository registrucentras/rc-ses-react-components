import { Box, Button, MenuItem, MenuList } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import RcSesMenuPanel from '@/components/common/MenuPanel'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

const meta = {
  title: 'Molecules/MenuPanel',
  component: RcSesMenuPanel,
  parameters: {
    layout: 'padded',
    viewport: { defaultViewport: 'ipad' },
    docs: {
      description: {
        component:
          'A flexible dropdown panel container with consistent elevation and surface styling. Supports custom role attributes for accessibility and sizing via the sx prop. Can render as borderless.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    borderLess: {
      control: 'boolean',
      description: 'If true, removes border, shadow, border-radius, and background color',
    },
    role: {
      control: 'radio',
      options: ['menu', 'listbox'],
      description: 'Semantic role for accessibility',
    },
  },
} satisfies Meta<typeof RcSesMenuPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: null, testId: 'menu-panel' },
  render: () => {
    const [isOpen, setIsOpen] = useState(true)
    const [selected, setSelected] = useState<string | null>(null)

    const menuItems = ['Profile', 'Settings', 'Help']

    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacingRoleBasedTokens['space-4'],
          alignItems: 'flex-end',
        }}
      >
        <Button
          variant='contained'
          onClick={() => setIsOpen(!isOpen)}
          sx={{ width: 'fit-content' }}
        >
          {isOpen ? 'Close' : 'Open'} Menu
        </Button>
        {isOpen && (
          <RcSesMenuPanel testId='menu-panel' sx={{ width: '349px' }}>
            <MenuList>
              {menuItems.map((item) => (
                <MenuItem
                  key={item}
                  selected={selected === item}
                  onClick={() => setSelected(item)}
                >
                  {item}
                </MenuItem>
              ))}
            </MenuList>
          </RcSesMenuPanel>
        )}
      </Box>
    )
  },
}
