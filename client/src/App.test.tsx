import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { RecoilRoot } from 'recoil';
import App from './App';

test('첫 화면에 로그인 폼이 보인다', async () => {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <RecoilRoot>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </RecoilRoot>
    </QueryClientProvider>
  );
  expect(await screen.findByRole('heading', { name: '로그인' })).toBeInTheDocument();
});
