import { Box, Typography } from '@mui/material'
import { Meta, StoryObj } from '@storybook/react-vite'
import { Fragment } from 'react'

import { CheckIcon, ClockIcon } from '@/assets/icons/phosphorIcons'
import RcSesBadge, { RcSesBadgeProps } from '@/components/common/Badge'
import FieldPreview from '@/components/storybook/FieldPreview'
import FieldView from '@/components/storybook/FieldView'
import Fields from '@/components/storybook/Fields'
import PreviewTitle from '@/components/storybook/PreviewTitle'
import { typographyTokens } from '@/theme/typographyTokens'

const variants: ('neutral' | 'success' | 'warning' | 'error' | 'info' | 'brand')[] = [
  'neutral',
  'success',
  'warning',
  'error',
  'info',
  'brand',
]

const sizes: RcSesBadgeProps['size'][] = ['small', 'regular']

const meta: Meta<typeof RcSesBadge> = {
  title: 'Atoms/Badge',
  component: RcSesBadge,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof RcSesBadge>

// ---------------------------------------------------------------------------
// Main (interactive / configurable via Controls panel)
// ---------------------------------------------------------------------------

export const Main: Story = {
  render: (args) => (
    <Fields>
      <FieldView>
        <RcSesBadge {...args} />
      </FieldView>
    </Fields>
  ),
  args: {
    label: 'Dabartinė',
    variant: 'success',
    size: 'regular',
    showIcon: true,
    showClose: false,
  },
}

// ---------------------------------------------------------------------------
// Matrix — all 6 Type x 2 Size x show icon x show close combinations
// ---------------------------------------------------------------------------

const combos: { key: string; label: string; showIcon: boolean; showClose: boolean }[] = [
  { key: 'icon', label: 'Icon', showIcon: true, showClose: false },
  { key: 'close', label: 'Close', showIcon: false, showClose: true },
  { key: 'both', label: 'Icon + Close', showIcon: true, showClose: true },
  { key: 'plain', label: 'Plain', showIcon: false, showClose: false },
]

export const AllCombinations: Story = {
  render: () => (
    <>
      <PreviewTitle>
        6 types × 2 sizes × show icon × show close = 48 variants
      </PreviewTitle>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '90px 70px repeat(4, 1fr)',
          rowGap: 1.5,
          columnGap: 2,
          alignItems: 'center',
          maxWidth: 720,
        }}
      >
        <Box />
        <Box />
        {combos.map((combo) => (
          <Typography
            key={combo.key}
            align='center'
            variant='body2'
            sx={{
              color: 'text.secondary',
            }}
          >
            {combo.label}
          </Typography>
        ))}
        {variants.map((variant) =>
          sizes.map((size, sizeIndex) => (
            <Fragment key={`${variant}-${size}`}>
              {sizeIndex === 0 && (
                <Typography
                  variant='body2'
                  sx={{
                    fontWeight: typographyTokens['font-weight-semibold'],
                    gridRow: 'span 2',
                  }}
                >
                  {variant}
                </Typography>
              )}
              <Typography
                variant='body2'
                sx={{
                  color: 'text.secondary',
                }}
              >
                {size}
              </Typography>
              {combos.map((combo) => (
                <Box
                  key={combo.key}
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <RcSesBadge
                    label='Label'
                    variant={variant}
                    size={size}
                    showIcon={combo.showIcon}
                    showClose={combo.showClose}
                    onClose={combo.showClose ? () => {} : undefined}
                  />
                </Box>
              ))}
            </Fragment>
          )),
        )}
      </Box>
    </>
  ),
}

// ---------------------------------------------------------------------------
// Custom Icon
// ---------------------------------------------------------------------------

export const WithCustomIcon: Story = {
  render: () => (
    <Fields>
      <FieldView>
        <PreviewTitle>With custom icon (Clock)</PreviewTitle>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {variants.map((variant) => (
            <RcSesBadge
              key={variant}
              label={variant}
              variant={variant}
              size='regular'
              icon={<ClockIcon />}
            />
          ))}
        </Box>
      </FieldView>
      <FieldPreview>
        <PreviewTitle>With custom icon (Check)</PreviewTitle>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {variants.map((variant) => (
            <RcSesBadge
              key={variant}
              label={variant}
              variant={variant}
              size='regular'
              icon={<CheckIcon />}
            />
          ))}
        </Box>
      </FieldPreview>
    </Fields>
  ),
}

// ---------------------------------------------------------------------------
// Error Count Variant (26×26px round)
// ---------------------------------------------------------------------------

export const ErrorCount: Story = {
  render: () => (
    <Fields>
      <FieldView>
        <PreviewTitle>error-count: 26×26px Round with Label</PreviewTitle>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <RcSesBadge label='9+' variant='error-count' size='small' />
        </Box>
      </FieldView>
    </Fields>
  ),
}

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------

export const LongLabel: Story = {
  render: () => (
    <Fields>
      <FieldView>
        <PreviewTitle>
          truncated in a constrained container (hover/focus for full text)
        </PreviewTitle>
        <Box sx={{ maxWidth: 160 }}>
          <RcSesBadge
            label='Labai ilgas būsenos pavadinimas, kuris netelpa'
            variant='info'
            size='regular'
            showClose
            onClose={() => {}}
          />
        </Box>
      </FieldView>
      <FieldPreview>
        <PreviewTitle>grows freely when space allows</PreviewTitle>
        <RcSesBadge
          label='Labai ilgas būsenos pavadinimas, kuris netelpa'
          variant='info'
          size='regular'
        />
      </FieldPreview>
    </Fields>
  ),
}

export const BaselineAlignment: Story = {
  render: () => (
    <FieldView>
      <Typography variant='body1' component='p'>
        Įrašo būsena: <RcSesBadge label='Dabartinė' variant='success' size='small' />{' '}
        greta teksto eilutėje.
      </Typography>
    </FieldView>
  ),
}
