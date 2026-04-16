'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';
import { store } from '@/store';
import { hydrateAuth, hydrateAuthFromStorage } from '@/store/slices/auth.slice';

function HydrateAuth() {
  useEffect(() => {
    store.dispatch(hydrateAuth(hydrateAuthFromStorage()));
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <HydrateAuth />
      {children}
      <Toaster richColors position="top-center" />
    </Provider>
  );
}
