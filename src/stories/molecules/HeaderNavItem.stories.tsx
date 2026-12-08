import { Box } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import HeaderNavItem from '@/components/common/HeaderNavItem'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'

const meta = {
  title: 'Molecules/HeaderNavItem',
  component: HeaderNavItem,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A header navigation item component for menu bars and navigation headers. Can render as a button with optional dropdown or as a link. Automatically handles hover and focus states, while parent controls semantic state via current and expanded props. Includes full accessibility support (aria-current, aria-expanded, aria-controls).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    label: { control: 'text' },
    current: { control: 'boolean' },
    expanded: { control: 'boolean' },
  },
} satisfies Meta<typeof HeaderNavItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Paslaugos',
    submenuId: 'paslaugos-submenu',
  },
  render: (args) => {
    const [expanded, setExpanded] = React.useState(false)

    return (
      <div>
        <HeaderNavItem
          {...args}
          expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        />
        {expanded && (
          <Box id={args.submenuId} sx={{ padding: spacingRoleBasedTokens['space-12'] }}>
            Submenu content would appear here
          </Box>
        )}
      </div>
    )
  },
}

export const WithoutDropdown: Story = {
  args: {
    label: 'Paslaugos',
  },
  render: (args) => {
    const [expanded, setExpanded] = React.useState(false)

    return (
      <HeaderNavItem
        {...args}
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        showDropdown={false}
      />
    )
  },
}
export const Hover: Story = {
  args: {
    label: 'Hover State',
    submenuId: 'menu-hover',
  },
  render: (args) => (
    <HeaderNavItem
      {...args}
      sx={{
        backgroundColor: colorTokens['surface-sunken'],
        '& .MuiTypography-root': {
          color: colorTokens['text-link-hover'],
        },
        '& svg': {
          fill: colorTokens['text-link-hover'],
        },
      }}
    />
  ),
}

export const Focus: Story = {
  args: {
    label: 'Focus State',
    submenuId: 'menu-focus',
  },
  render: (args) => {
    const ref = React.useRef<HTMLButtonElement>(null)

    React.useEffect(() => {
      ref.current?.focus()
    }, [])

    return (
      <Box sx={{ padding: spacingRoleBasedTokens['space-8'] }}>
        <HeaderNavItem {...args} ref={ref} />
      </Box>
    )
  },
}

export const Open: Story = {
  args: {
    label: 'Open State',
    submenuId: 'menu-open',
  },
  render: (args) => (
    <div>
      <HeaderNavItem {...args} expanded />
      <Box id={args.submenuId} sx={{ padding: spacingRoleBasedTokens['space-12'] }}>
        Submenu is visible
      </Box>
    </div>
  ),
}

export const CurrentState: Story = {
  args: {
    label: 'Current State',
    submenuId: 'menu-current',
  },
  render: (args) => <HeaderNavItem {...args} current />,
}

export const MultipleItems: Story = {
  args: {
    label: 'Navigation Item',
    submenuId: 'paslaugos-submenu',
  },
  render: () => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null)
    const [currentIndex, setCurrentIndex] = React.useState(1)

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: spacingRoleBasedTokens['space-4'],
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: spacingRoleBasedTokens['space-16'],
            padding: `0 ${spacingRoleBasedTokens['space-8']}`,
          }}
        >
          <HeaderNavItem
            label='Pradžia'
            submenuId='start-menu'
            current={currentIndex === 0}
            expanded={openIndex === 0}
            showDropdown={false}
            onClick={() => {
              setCurrentIndex(0)
              setOpenIndex(null)
            }}
          />
          <HeaderNavItem
            label='Naujienos'
            current={currentIndex === 1}
            submenuId='news-menu'
            expanded={openIndex === 1}
            onClick={() => {
              setCurrentIndex(1)
              setOpenIndex(openIndex === 1 ? null : 1)
            }}
          />
          <HeaderNavItem
            label='Apie mus'
            current={currentIndex === 2}
            submenuId='about-menu'
            expanded={openIndex === 2}
            onClick={() => {
              setCurrentIndex(2)
              setOpenIndex(openIndex === 2 ? null : 2)
            }}
          />
        </div>

        {openIndex === 1 && (
          <Box id='news-menu' sx={{ display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Naujausi straipsniai
            </Box>
            <Box sx={{ padding: spacingRoleBasedTokens['space-12'] }}>Archyvas</Box>
          </Box>
        )}
        {openIndex === 2 && (
          <Box id='about-menu' sx={{ display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Apie organizaciją
            </Box>
            <Box sx={{ padding: spacingRoleBasedTokens['space-12'] }}>Kontaktai</Box>
            <Box sx={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Dažnai užduodami klausimai
            </Box>
          </Box>
        )}
      </div>
    )
  },
}
