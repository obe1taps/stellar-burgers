import type { Preview } from '@storybook/react-webpack5';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from '../src/services/store';
import '../src/index.css';

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } }
  },
  decorators: [
    (Story) => (
      <Provider store={store}>
        <MemoryRouter>
          <div style={{ padding: 20 }}>
            <Story />
          </div>
          <div id='modals' />
        </MemoryRouter>
      </Provider>
    )
  ]
};

export default preview;
