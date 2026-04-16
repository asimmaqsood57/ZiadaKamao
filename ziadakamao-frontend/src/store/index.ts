import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi';
import { authReducer } from './slices/auth.slice';
import { onboardingReducer } from './slices/onboarding.slice';

// Import all injected API endpoints so they register
import './api/authApi';
import './api/usersApi';
import './api/onboardingApi';
import './api/recommendationsApi';
import './api/tasksApi';
import './api/incomeApi';
import './api/streaksApi';
import './api/shareCardApi';
import './api/communityApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboarding: onboardingReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
