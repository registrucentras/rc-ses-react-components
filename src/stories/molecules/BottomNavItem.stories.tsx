import { Box, Stack, Typography } from '@mui/material'
import {
  DotsThreeIcon,
  FolderSimpleUserIcon,
  HouseIcon,
  ListBulletsIcon,
  QuestionIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ComponentProps, forwardRef, useState } from 'react'
import { Link, MemoryRouter, useLocation } from 'react-router-dom'
import { fn } from 'storybook/test'

import createIcon from '@/assets/icons/createIcon'
import RcSesBottomNavItem from '@/components/common/BottomNavItem'
import { borderTokens } from '@/theme/borderTokens'
import { colorTokens } from '@/theme/colorTokens'

const House = createIcon(HouseIcon)
const Services = createIcon(ListBulletsIcon)
const Help = createIcon(QuestionIcon)
const More = createIcon(DotsThreeIcon)
const Account = createIcon(FolderSimpleUserIcon)

const meta = {
  title: 'Molecules/BottomNavItem',
  component: RcSesBottomNavItem,
  tags: ['autodocs'],
  args: { href: '#home', label: 'Pradžia', Icon: House },
  argTypes: {
    Icon: { control: false },
    IconActive: { control: false },
    linkComponent: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Only the item is exported; applications compose their own nav. With href, renders a native link by default; linkComponent accepts a ref-forwarding router adapter that receives href and other anchor props; current=true sets aria-current="page". Without href, expanded and onClick are required: renders a button, exposes aria-expanded, and shows Current while expanded. Pass aria-controls to associate the menu. Icon is decorative; active items render IconActive or the same Icon with weight="fill". All items use flex: 1 1 0, min-width: 44px and min-height: 62px. Use a flex row with stretch alignment; text wraps and rows grow instead of truncating labels. The Public/Private stories are local compositions, not a Bottom-nav library component.',
      },
    },
  },
} satisfies Meta<typeof RcSesBottomNavItem>

export default meta
type Story = StoryObj<typeof meta>

const RouterLinkAdapter = forwardRef<HTMLAnchorElement, ComponentProps<'a'>>(
  ({ href, ...props }, ref) => <Link {...props} ref={ref} to={href ?? '/'} />,
)
RouterLinkAdapter.displayName = 'RouterLinkAdapter'

function RouterNavigation() {
  const { pathname } = useLocation()
  return (
    <Stack spacing={2} sx={{ pt: 2 }}>
      <Typography role='status'>Puslapis: {pathname}</Typography>
      <Box
        component='nav'
        aria-label='Router navigation'
        sx={{ display: 'flex', width: '100%' }}
      >
        <RcSesBottomNavItem
          href='/home'
          linkComponent={RouterLinkAdapter}
          label='Pradžia'
          Icon={House}
          current={pathname === '/home'}
        />
        <RcSesBottomNavItem
          href='/help'
          linkComponent={RouterLinkAdapter}
          label='Pagalba'
          Icon={Help}
          current={pathname === '/help'}
        />
      </Box>
    </Stack>
  )
}

export const ClientSideRouting: Story = {
  render: () => (
    <MemoryRouter
      initialEntries={['/home']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <RouterNavigation />
    </MemoryRouter>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Pass linkComponent as a ref-forwarding adapter from href to your router link. The adapter receives anchor attributes, styles, handlers and ARIA state. Navigation here is handled by React Router without an onClick interception.',
      },
    },
  },
}

export const Rest: Story = {
  render: () => (
    <Box sx={{ width: 72 }}>
      <RcSesBottomNavItem href='#home' label='Pradžia' Icon={House} />
    </Box>
  ),
}
export const Current: Story = {
  render: () => (
    <Box sx={{ width: 72 }}>
      <RcSesBottomNavItem href='#home' label='Pradžia' Icon={House} current />
    </Box>
  ),
}
export const States: Story = {
  render: () => (
    <Stack direction='row' spacing={3}>
      {(['Rest', 'Hover', 'Focus', 'Current'] as const).map((state) => (
        <Box key={state} sx={{ width: 72 }}>
          <Typography variant='caption'>{state}</Typography>
          <RcSesBottomNavItem
            href='#home'
            label='Pradžia'
            Icon={House}
            current={state === 'Current'}
            sx={[
              state === 'Hover' && { backgroundColor: colorTokens['surface-sunken'] },
              state === 'Focus' && {
                outline: `${borderTokens['border-focus']} solid ${colorTokens['border-focus']}`,
                outlineOffset: '-2px',
              },
            ]}
          />
        </Box>
      ))}
    </Stack>
  ),
}

function LocalNavigation({
  privateVersion = false,
  long = false,
}: {
  privateVersion?: boolean
  long?: boolean
}) {
  const [page, setPage] = useState('home')
  const [menu, setMenu] = useState<string | null>(null)
  return (
    <Stack spacing={2} sx={{ pt: 2 }}>
      {menu && (
        <Box
          id={`menu-${menu}`}
          sx={{ p: 2, backgroundColor: colorTokens['surface-sunken'] }}
        >
          <Typography>{menu === 'services' ? 'Paslaugos' : 'Daugiau'}</Typography>
          <button type='button' onClick={() => setMenu(null)}>
            Uždaryti meniu
          </button>
        </Box>
      )}
      <Box
        component='nav'
        aria-label='Pagrindinė navigacija'
        sx={{
          display: 'flex',
          alignItems: 'stretch',
          width: '100%',
          backgroundColor: colorTokens['surface-base'],
        }}
      >
        <RcSesBottomNavItem
          href='#home'
          label='Pradžia'
          Icon={House}
          current={page === 'home' && menu === null}
          onClick={(event) => {
            event.preventDefault()
            setPage('home')
            setMenu(null)
          }}
        />
        <RcSesBottomNavItem
          label={long ? 'Paslaugos gyventojams ir organizacijoms' : 'Paslaugos'}
          Icon={Services}
          expanded={menu === 'services'}
          aria-controls={menu === 'services' ? 'menu-services' : undefined}
          onClick={() => setMenu(menu === 'services' ? null : 'services')}
        />
        <RcSesBottomNavItem
          href='#help'
          label='Pagalba'
          Icon={Help}
          current={page === 'help' && menu === null}
          onClick={(event) => {
            event.preventDefault()
            setPage('help')
            setMenu(null)
          }}
        />
        <RcSesBottomNavItem
          label='Daugiau'
          Icon={More}
          expanded={menu === 'more'}
          aria-controls={menu === 'more' ? 'menu-more' : undefined}
          onClick={() => setMenu(menu === 'more' ? null : 'more')}
        />
        {privateVersion && (
          <RcSesBottomNavItem
            href='#account'
            label='Mano RC'
            Icon={Account}
            current={page === 'account' && menu === null}
            onClick={(event) => {
              event.preventDefault()
              setPage('account')
              setMenu(null)
            }}
          />
        )}
      </Box>
    </Stack>
  )
}

export const Public: Story = {
  render: () => <LocalNavigation />,
  tags: ['viewport-375'],
  parameters: { layout: 'fullscreen' },
}
export const Private: Story = {
  render: () => <LocalNavigation privateVersion />,
  tags: ['viewport-375'],
  parameters: { layout: 'fullscreen' },
}
export const LongLabels: Story = {
  render: () => <LocalNavigation privateVersion long />,
  tags: ['viewport-320'],
  parameters: { layout: 'fullscreen' },
}
export const MenuButton: Story = {
  render: () => (
    <Box sx={{ width: 90 }}>
      <RcSesBottomNavItem
        label='Paslaugos'
        Icon={Services}
        expanded
        onClick={fn()}
        aria-controls='example-menu'
      />
      <Box id='example-menu'>Meniu turinys</Box>
    </Box>
  ),
}
