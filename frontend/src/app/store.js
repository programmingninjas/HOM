import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice'
import profilesReducer from '../features/profiles/profileSlice'
import profileReducer from '../features/profile/profileSlice'

export const store = configureStore({
  reducer: {
    auth:authReducer,
    profiles:profilesReducer,
    profile:profileReducer
  },
});
