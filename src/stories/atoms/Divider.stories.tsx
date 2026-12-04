import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import RcSesButton from '@/components/common/Button'
import RcSesDivider from '@/components/common/Divider'
import RcSesBottomSheet from '@/components/overlays/BottomSheet'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'

const meta = {
  title: 'Atoms/Divider',
  component: RcSesDivider,
  tags: ['autodocs'],
  args: { inset: 'none' },
  argTypes: {
    inset: { control: 'select', options: ['none', 16] },
    role: { control: 'select', options: [undefined, 'separator'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Horizontal Divider: a 16px frame with a 1px Border/subtle line positioned 8px from its top. Inset 16 adds 16px at both inline edges. Decorative by default (aria-hidden); pass role="separator" to divide meaningful groups. In ordinary lists, use component="li" for decorative dividers. Place semantic dividers between separate lists to distinguish meaningful groups without breaking list semantics. Insert between row groups in Menu-panel or in Bottom-sheet children, rather than adding separators between every row. Parent containers control additional section spacing.',
      },
    },
  },
} satisfies Meta<typeof RcSesDivider>

export default meta
type Story = StoryObj<typeof meta>

export const None: Story = {}
export const Inset16: Story = { args: { inset: 16 } }
export const Semantic: Story = {
  args: { role: 'separator', inset: 16, 'aria-label': 'Paskyros ir seanso veiksmai' },
}
export const Variants: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 320 }}>
      <Box>
        <Typography variant='caption'>Inset None</Typography>
        <RcSesDivider />
      </Box>
      <Box>
        <Typography variant='caption'>Inset 16</Typography>
        <RcSesDivider inset={16} />
      </Box>
    </Stack>
  ),
}

function AccountGroups() {
  return (
    <Box>
      <List disablePadding aria-label='Paskyros veiksmai'>
        {['Mano duomenys', 'Nustatymai'].map((label) => (
          <ListItem key={label} disablePadding>
            <ListItemButton
              component='a'
              href='#account'
              onClick={(event) => event.preventDefault()}
            >
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <RcSesDivider inset={16} role='separator' aria-label='Seanso veiksmai' />
      <List disablePadding aria-label='Seanso veiksmai'>
        <ListItem disablePadding>
          <ListItemButton
            component='a'
            href='#logout'
            onClick={(event) => event.preventDefault()}
          >
            <ListItemText primary='Atsijungti' />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  )
}

export const MenuPanel: Story = {
  render: () => (
    <Box
      component='nav'
      aria-label='Paskyros meniu'
      sx={{
        maxWidth: 320,
        border: `${borderTokens['stroke-1']} solid ${colorTokens['border-subtle']}`,
        borderRadius: borderTokens['radius-subcard'],
        backgroundColor: colorTokens['surface-base'],
      }}
    >
      <AccountGroups />
    </Box>
  ),
}

export const BottomSheet: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <RcSesButton onClick={() => setOpen(true)}>
          Atidaryti paskyros veiksmus
        </RcSesButton>
        <RcSesBottomSheet
          open={open}
          title='Paskyros veiksmai'
          onClose={() => setOpen(false)}
        >
          <AccountGroups />
        </RcSesBottomSheet>
      </>
    )
  },
  tags: ['viewport-375'],
}
