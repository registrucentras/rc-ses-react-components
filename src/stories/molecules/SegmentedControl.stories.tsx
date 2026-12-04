import type { Meta, StoryObj } from '@storybook/react-vite'
import { CSSProperties, useState } from 'react'
import { fn, within } from 'storybook/test'

import { ArrowRightIcon, ListIcon, UserIcon } from '@/assets/icons/phosphorIcons'
import RcSesSegmentedControl, {
  type RcSesSegmentOption,
} from '@/components/common/SegmentedControl'

const meta = {
  title: 'Molecules/SegmentedControl',
  component: RcSesSegmentedControl,
  args: { options: [], value: '', onChange: fn() },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Options support leftIcon and rightIcon component slots. With label, icons are decorative. For an icon-only segment omit label, provide exactly one icon slot and the required aria-label. Existing text-only options remain valid. Segments divide the available width equally; their labels wrap. Keyboard focus adds Focus-ring/default to both selected and unselected segments.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: false,
      description: 'Array of options to display',
    },
    value: {
      control: 'text',
      description: 'Currently selected option ID',
    },
    onChange: {
      control: false,
      description: 'Callback when selection changes',
    },
    size: {
      control: 'radio',
      options: ['small', 'regular'],
      description: 'Size of the segmented control',
    },
    role: {
      control: 'radio',
      options: ['radiogroup', 'tablist'],
      description: 'ARIA role for accessibility',
    },
    disableBg: {
      control: 'boolean',
      description: 'Disable container background',
    },
  },
} satisfies Meta<typeof RcSesSegmentedControl>

export default meta

type Story = StoryObj<typeof meta>

function IconExample({
  position = 'left',
  size = 'regular',
}: {
  position?: 'left' | 'right' | 'only'
  size?: 'small' | 'regular'
}) {
  const [value, setValue] = useState('person')
  const options: RcSesSegmentOption[] = [
    { id: 'person', label: 'Asmuo', Icon: UserIcon },
    { id: 'list', label: 'Įrašų sąrašas', Icon: ListIcon },
    { id: 'next', label: 'Toliau', Icon: ArrowRightIcon },
  ].map(({ id, label, Icon }) => {
    if (position === 'only') return { id, 'aria-label': label, leftIcon: Icon }
    if (position === 'right') return { id, label, rightIcon: Icon }
    return { id, label, leftIcon: Icon }
  })
  return (
    <div style={{ width: 560, maxWidth: 'calc(100vw - 32px)' }}>
      <RcSesSegmentedControl
        options={options}
        value={value}
        onChange={setValue}
        size={size}
        ariaLabel='Rodinio pasirinkimas'
      />
    </div>
  )
}

export const IconsLeft: Story = { render: () => <IconExample /> }
export const IconsRight: Story = { render: () => <IconExample position='right' /> }
export const IconOnly: Story = { render: () => <IconExample position='only' /> }
export const IconsSmall: Story = { render: () => <IconExample size='small' /> }
export const IconOnlySmall: Story = {
  render: () => <IconExample position='only' size='small' />,
}
export const SelectedFocus: Story = {
  render: () => <IconExample />,
  play: ({ canvasElement }) => {
    within(canvasElement).getAllByRole('radio')[0].focus()
  },
}
export const IconsDisabled: Story = {
  render: () => (
    <div style={{ width: 500, maxWidth: 'calc(100vw - 32px)' }}>
      <RcSesSegmentedControl
        options={[
          {
            id: 'selected',
            label: 'Selected disabled',
            leftIcon: UserIcon,
            disabled: true,
          },
          { id: 'disabled', label: 'Disabled', rightIcon: ListIcon, disabled: true },
        ]}
        value='selected'
        onChange={() => {}}
      />
    </div>
  ),
}

const DefaultComponent = ({
  options,
  value: initialValue,
  onChange,
  size,
  role,
  disableBg,
}: any) => {
  const [value, setValue] = useState(initialValue)
  return (
    <div style={{ width: 'min(560px, calc(100vw - 32px))', maxWidth: '100%' }}>
      <RcSesSegmentedControl
        options={options}
        value={value}
        onChange={(newValue) => {
          setValue(newValue)
          onChange?.(newValue)
        }}
        size={size}
        role={role}
        disableBg={disableBg}
      />
    </div>
  )
}

export const Default = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
      { id: '3', label: 'Advokatas' },
    ],
    value: '1',
    onChange: () => {},
    size: 'regular' as const,
    role: 'radiogroup' as const,
    disableBg: false,
  },
  render: ({ options, value: initialValue, onChange, size, role, disableBg }: any) => (
    <DefaultComponent
      options={options}
      value={initialValue}
      onChange={onChange}
      size={size}
      role={role}
      disableBg={disableBg}
    />
  ),
} as const

export const TokenBindings = {
  ...Default,
  args: {
    ...Default.args,
    options: [
      { id: '1', label: 'Selected' },
      { id: '2', label: 'Available' },
      { id: '3', label: 'Disabled', disabled: true },
    ],
  },
}

export const TokenOverrides = {
  ...TokenBindings,
  render: (args: any) => (
    <div
      style={
        {
          '--rc-color-text-link': '#008561',
          '--rc-color-surface-brand-subtle': '#dcf4fc',
        } as CSSProperties
      }
    >
      <DefaultComponent {...args} />
    </div>
  ),
}

export const SelectedDisabled = {
  ...Default,
  args: {
    ...Default.args,
    options: [
      { id: '1', label: 'Locked selection', disabled: true },
      { id: '2', label: 'Unavailable', disabled: true },
    ],
  },
}

export const SelectedDisabledSmall = {
  ...SelectedDisabled,
  args: { ...SelectedDisabled.args, size: 'small' as const },
}

export const LongLabelsNarrow = {
  ...Default,
  args: {
    ...Default.args,
    options: [
      { id: '1', label: 'Fizinis asmuo, veikiantis savo vardu' },
      { id: '2', label: 'Juridinio asmens įgaliotas atstovas' },
      { id: '3', label: 'Kitas pareiškėjas' },
    ],
  },
  render: (args: any) => (
    <div style={{ width: 295, maxWidth: '100%' }}>
      <DefaultComponent {...args} />
    </div>
  ),
}

export const RegularTwoOptions = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
    ],
    value: '1',
    size: 'regular',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`,
      },
    },
  },
} as const

export const RegularFourOptions = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
      { id: '3', label: 'Advokatas' },
      { id: '4', label: 'Labai ilgas tekstas, netelpantis į vieną eilutę' },
    ],
    value: '1',
    size: 'regular',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Labai ilgas tekstas, netelpantis į vieną eilutę' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`,
      },
    },
  },
}

export const RegularWithDisabled = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo (Disabled)', disabled: true },
      { id: '3', label: 'Advokatas' },
    ],
    value: '1',
    size: 'regular',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
/>`,
      },
    },
  },
}

export const SmallTwoOptions = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
    ],
    value: '1',
    size: 'small',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`,
      },
    },
  },
} as const

export const SmallFourOptions = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
      { id: '3', label: 'Advokatas' },
      { id: '4', label: 'Kita' },
    ],
    value: '1',
    size: 'small',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
    { id: '4', label: 'Kita' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`,
      },
    },
  },
}

export const SmallWithDisabled = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo (Disabled)', disabled: true },
      { id: '3', label: 'Advokatas' },
    ],
    value: '1',
    size: 'small',
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo', disabled: true },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="small"
/>`,
      },
    },
  },
}

export const RegularNoBackground = {
  args: {
    options: [
      { id: '1', label: 'Fizinis asmuo' },
      { id: '2', label: 'Juridinis asmuo' },
      { id: '3', label: 'Advokatas' },
    ],
    value: '1',
    size: 'regular',
    disableBg: true,
  },
  render: (args: any) => <DefaultComponent {...args} />,
  parameters: {
    docs: {
      source: {
        code: `const [value, setValue] = useState('1');

<RcSesSegmentedControl
  options={[
    { id: '1', label: 'Fizinis asmuo' },
    { id: '2', label: 'Juridinis asmuo' },
    { id: '3', label: 'Advokatas' },
  ]}
  value={value}
  onChange={(newValue) => setValue(newValue)}
  size="regular"
  disableBg
/>`,
      },
    },
  },
}
