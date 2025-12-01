import { fn } from 'storybook/test';

import { Button } from './Button';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
export default {
  title: 'Example/Button',
  component: Button,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'danger', 'success', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
      description: 'Estado deshabilitado del botón',
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: {},
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary = {
  args: {
    variant: 'primary',
    label: 'Button',
  },
}

export const Secondary = {
  args: {
    variant: 'secondary',
    label: 'Button',
  },
}

export const Outline = {
  args: {
    variant: 'outline',
    label: 'Button',
  },
}

export const Danger = {
  args: {
    variant: 'danger',
    label: 'Button',
  },
}

export const Success = {
  args: {
    variant: 'success',
    label: 'Button',
  },
}

export const Ghost = {
  args: {
    variant: 'ghost',
    label: 'Button',
  },
}

export const Disabled = {
  args: {
    variant: 'primary',
    label: 'Button',
    disabled: true,
  },
}

export const Large = {
  args: {
    variant: 'primary',
    size: 'lg',
    label: 'Button',
  },
}

export const Small = {
  args: {
    variant: 'primary',
    size: 'sm',
    label: 'Button',
  },
}
export const Medium = {
  args: {
    variant: 'primary',
    size: 'md',
    label: 'Button',
  },
}

