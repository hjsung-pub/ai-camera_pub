import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppRouter } from './routes/AppRouter';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppStateProvider } from './store/AppStateContext';
import '@styles/global.scss';
const queryClient = new QueryClient();
// 진입점에서 전역 상태 Provider를 감싸 어디서든 일정/페이지 상태를 공유합니다.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AppStateProvider>
        <AppRouter />
      </AppStateProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
