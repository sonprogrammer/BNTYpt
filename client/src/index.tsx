import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { RecoilRoot } from 'recoil'
import './assets/styles/fonts.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import { AxiosInterceptor } from './components/AxiosInterceptor';
import { SocketConnection } from './utils/SocketConnection';
import { showUpdateNotice } from './components/UpdateNoticeComponent';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
const queryClient = new QueryClient()

root.render(
  <QueryClientProvider client={queryClient}>
    <RecoilRoot>
      <BrowserRouter>
        <Toaster
          position="top-center"
          reverseOrder={false}
          containerStyle={{ top: 'calc(16px + env(safe-area-inset-top))' }}
          toastOptions={{
            style: {
              background: 'var(--raised)',
              color: 'var(--text)',
              borderRadius: 8,
              boxShadow: 'none',
            },
            success: { iconTheme: { primary: 'var(--ok)', secondary: 'var(--bg)' } },
            error: { iconTheme: { primary: 'var(--accent)', secondary: 'var(--bg)' } },
          }}
        />
        <SocketConnection />
        <AxiosInterceptor>
          <App />
        </AxiosInterceptor>
      </BrowserRouter>
    </RecoilRoot>
  </QueryClientProvider>
);

serviceWorkerRegistration.register({ onUpdate: showUpdateNotice });



reportWebVitals();

