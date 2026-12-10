import { OrderInfoUI } from '@ui';
import type { Meta, StoryObj } from '@storybook/react';
import { storybookBun, storybookFilling } from './ingredients';

const meta = {
  title: 'Example/OrderInfo',
  component: OrderInfoUI,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' }
} satisfies Meta<typeof OrderInfoUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultOrderInfo: Story = {
  args: {
    orderInfo: {
      ingredientsInfo: {
        [storybookBun._id]: { ...storybookBun, count: 2 },
        [storybookFilling._id]: { ...storybookFilling, count: 1 }
      },
      date: new Date('2026-12-06T09:00:00Z'),
      total: 2934,
      _id: 'example-order',
      status: 'done',
      name: 'Краторный бургер',
      createdAt: '2026-12-06T09:00:00Z',
      updatedAt: '2026-12-06T10:00:00Z',
      number: 48126,
      ingredients: [storybookBun._id, storybookFilling._id, storybookBun._id]
    }
  }
};
