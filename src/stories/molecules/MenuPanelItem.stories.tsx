import { Box, styled } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { EnvelopeSimpleIcon } from '@/assets/icons/phosphorIcons'
import MenuPanelItem from '@/components/common/MenuPanelItem'
import { colorTokens } from '@/theme/colorTokens'
import { spacingRoleBasedTokens } from '@/theme/spacingRoleBasedTokens'
import { typographyTokens } from '@/theme/typographyTokens'

const Badge = styled(Box)({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '20px',
  height: '20px',
  paddingX: spacingRoleBasedTokens['space-6'],
  backgroundColor: colorTokens['status-error-bg'],
  color: colorTokens['text-inverse'],
  borderRadius: '10px',
  fontFamily: typographyTokens['font-family'],
  fontSize: typographyTokens['font-size-body-small'],
  fontWeight: typographyTokens['font-weight-semibold'],
  lineHeight: '1',
  flexShrink: 0,
})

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
    trailing: {
      control: false,
      description: 'Trailing element (e.g., badge, counter)',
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
    trailing: <Badge>5</Badge>,
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Prisijungti',
    description: 'Savitarna / Gyventojams, įmonėms ir organizacijoms',
    showDescription: true,
  },
}
