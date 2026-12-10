import { IngredientDetailsUI } from '@ui';
import type { Meta, StoryObj } from '@storybook/react';
import { storybookBun } from './ingredients';

const meta = {
  title: 'Example/IngredientDetails',
  component: IngredientDetailsUI,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen'
  }
} satisfies Meta<typeof IngredientDetailsUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultIngredientDetails: Story = {
  args: {
    ingredientData: storybookBun
  }
};
