import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import HeaderNavItem from '@/components/common/HeaderNavItem'
import MenuPanel from '@/components/common/MenuPanel'
import { borderTokens } from '@/theme/borderTokens'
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
          'A header navigation item component for menu bars and navigation headers. Renders as a button with optional dropdown indicator. Automatically handles hover and focus states, while parent controls semantic state via isCurrent and isOpen props. Includes full accessibility support (aria-current, aria-expanded, aria-controls).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    label: { control: 'text' },
    isCurrent: { control: 'boolean' },
    isOpen: { control: 'boolean' },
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
    const [isOpen, setIsOpen] = React.useState(false)

    return (
      <div>
        <HeaderNavItem {...args} isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
        {isOpen && (
          <MenuPanel borderLess id={args.submenuId}>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Submenu content would appear here
            </div>
          </MenuPanel>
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
    const [isOpen, setIsOpen] = React.useState(false)

    return (
      <HeaderNavItem
        {...args}
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        showDropdown={false}
      />
    )
  },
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
            border: `${borderTokens['stroke-1']} solid ${colorTokens['border-subtle']}`,
            borderRadius: borderTokens['radius-8'],
            overflow: 'visible',
            padding: `0 ${spacingRoleBasedTokens['space-8']}`,
          }}
        >
          <HeaderNavItem
            label='Pradžia'
            submenuId='start-menu'
            isCurrent={currentIndex === 0}
            isOpen={openIndex === 0}
            showDropdown={false}
            onClick={() => {
              setCurrentIndex(0)
              setOpenIndex(null)
            }}
          />
          <HeaderNavItem
            label='Naujienos'
            isCurrent={currentIndex === 1}
            submenuId='news-menu'
            isOpen={openIndex === 1}
            onClick={() => {
              setCurrentIndex(1)
              setOpenIndex(openIndex === 1 ? null : 1)
            }}
          />
          <HeaderNavItem
            label='Apie mus'
            isCurrent={currentIndex === 2}
            submenuId='about-menu'
            isOpen={openIndex === 2}
            onClick={() => {
              setCurrentIndex(2)
              setOpenIndex(openIndex === 2 ? null : 2)
            }}
          />
        </div>

        {openIndex === 1 && (
          <MenuPanel borderLess id='news-menu'>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Naujausi straipsniai
            </div>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>Archyvas</div>
          </MenuPanel>
        )}
        {openIndex === 2 && (
          <MenuPanel borderLess id='about-menu'>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Apie organizaciją
            </div>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>Kontaktai</div>
            <div style={{ padding: spacingRoleBasedTokens['space-12'] }}>
              Dažnai užduodami klausimai
            </div>
          </MenuPanel>
        )}
      </div>
    )
  },
}
