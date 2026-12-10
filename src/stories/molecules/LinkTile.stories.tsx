import { Box, Stack, Typography } from '@mui/material'
import {
  ChatIcon,
  ChatsIcon,
  HouseLineIcon,
  ShieldWarningIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'

import createIcon from '@/assets/icons/createIcon'
import { ArrowRightIcon, InfoIcon } from '@/assets/icons/phosphorIcons'
import RcSesButton from '@/components/common/Button'
import RcSesLinkTile from '@/components/common/LinkTile'
import { typographyTokens } from '@/theme/typographyTokens'

const House = createIcon(HouseLineIcon)
const Chats = createIcon(ChatsIcon)
const Chat = createIcon(ChatIcon)
const ShieldWarning = createIcon(ShieldWarningIcon)

const meta = {
  title: 'Molecules/LinkTile',
  component: RcSesLinkTile,
  tags: ['autodocs'],
  args: { href: '#faq', label: 'D.U.K.', Icon: House, onClick: fn() },
  argTypes: { Icon: { control: false }, current: { control: 'boolean' } },
  parameters: {
    docs: {
      description: {
        component:
          'One native anchor covers the entire tile. The label supplies its accessible name; Icon-tile 40 is decorative. Use current=true (or aria-current="page") for the current page. Hover and touch press use Surface/sunken; keyboard focus outlines the entire tile, including Current. Text wraps and the 140px minimum height grows with content. Parent layouts control column count and equal row heights.',
      },
    },
  },
} satisfies Meta<typeof RcSesLinkTile>

export default meta
type Story = StoryObj<typeof meta>

export const Rest: Story = {
  render: (args) => <RcSesLinkTile {...args} sx={{ width: 165 }} />,
}
export const Current: Story = {
  args: { current: true },
  render: (args) => <RcSesLinkTile {...args} sx={{ width: 165 }} />,
}
export const LongLabel: Story = {
  args: {
    label:
      'Pranešti apie pastebėtas informacijos ir asmens duomenų saugumo spragas bei gauti papildomą informaciją',
  },
  render: (args) => <RcSesLinkTile {...args} sx={{ width: 165 }} />,
}
export const States: Story = {
  render: (args) => (
    <Stack direction='row' useFlexGap sx={{ flexWrap: 'wrap', gap: 3, p: 1 }}>
      <Box>
        <Typography variant='caption'>Rest</Typography>
        <RcSesLinkTile {...args} sx={{ width: 165 }} />
      </Box>
      <Box>
        <Typography variant='caption'>Hover preview</Typography>
        <RcSesLinkTile
          {...args}
          sx={{
            width: 165,
            backgroundColor: 'var(--rc-color-surface-sunken)',
            borderColor: 'transparent',
          }}
        />
      </Box>
      <Box>
        <Typography variant='caption'>Focus preview</Typography>
        <RcSesLinkTile
          {...args}
          sx={{
            width: 165,
            outline: 'var(--rc-border-focus) solid var(--rc-color-border-focus)',
            borderColor: 'transparent',
          }}
        />
      </Box>
      <Box>
        <Typography variant='caption'>Current</Typography>
        <RcSesLinkTile {...args} current sx={{ width: 165 }} />
      </Box>
    </Stack>
  ),
}

export const MobileHelp: Story = {
  tags: ['viewport-375'],
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Box
      component='nav'
      aria-label='Pagalbos nuorodos'
      sx={{ maxWidth: 375, mx: 'auto', backgroundColor: 'var(--rc-color-surface-base)' }}
    >
      <Typography
        component='h2'
        sx={{
          px: 2,
          py: 3,
          fontFamily: typographyTokens['font-family'],
          fontSize: typographyTokens['font-size-heading-h2'],
          lineHeight: typographyTokens['line-height-heading-h2'],
          fontWeight: typographyTokens['font-weight-heading-h2'],
          letterSpacing: typographyTokens['letter-spacing-heading-h2'],
        }}
      >
        Pagalba
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gridAutoRows: 'minmax(150px, auto)',
          gap: '12px',
          px: '16px',
          py: '8px',
        }}
      >
        <RcSesLinkTile href='#faq' label={'D.U.K.\n\n'} Icon={Chats} />
        <RcSesLinkTile href='#assistant' label='Virtualus asistentas' Icon={Chat} />
        <RcSesLinkTile
          href='#appointment'
          label={'Registruotis\nvizitui'}
          Icon={InfoIcon}
        />
        <RcSesLinkTile
          href='#security'
          label='Pranešti apie saugumo spragas'
          Icon={ShieldWarning}
        />
      </Box>
      <Box sx={{ pl: '20px', py: '4px' }}>
        <RcSesButton
          component='a'
          href='#help'
          variant='link'
          endIcon={<ArrowRightIcon aria-hidden='true' />}
          sx={{ maxWidth: '100%', whiteSpace: 'normal', textAlign: 'left' }}
        >
          Visa Pagalbos centro informacija
        </RcSesButton>
      </Box>
    </Box>
  ),
}
