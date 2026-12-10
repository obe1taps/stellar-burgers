import { OrderCardUI } from '@ui';
import type { Meta, StoryObj } from '@storybook/react';
import { storybookBun, storybookFilling } from './ingredients';

const meta = {
  title: 'Example/OrderCard',
  component: OrderCardUI,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' }
} satisfies Meta<typeof OrderCardUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultOrderCard: Story = {
  args: {
    orderInfo: {
      ingredientsInfo: [storybookBun, storybookFilling, storybookBun],
      ingredientsToShow: [storybookBun, storybookFilling, storybookBun],
      remains: 0,
      total: 2934,
      date: new Date('2026-12-06T09:00:00Z'),
      _id: 'example-order',
      status: 'done',
      name: 'Краторный бургер',
      createdAt: '2026-12-06T09:00:00Z',
      updatedAt: '2026-12-06T10:00:00Z',
      number: 48126,
      ingredients: [storybookBun._id, storybookFilling._id, storybookBun._id]
    },
    maxIngredients: 6,
    showStatus: true,
    locationState: {
      background: {
        hash: '',
        key: 'example',
        pathname: '/feed',
        search: '',
        state: null
      }
    }
  }
};
