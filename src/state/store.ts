import { configureStore } from "@reduxjs/toolkit";
import authModalReducer from "./Slices/authModalSlice";
import tokenSlice from "./Slices/tokenSlice";
import adminPageSlice from "./Slices/adminPageSlice";
import classIdSlice from "./Slices/ClassIdSlice";
import ErrorNotificationSlice from "./Slices/ErrorNotificationSlice";
import SuccessNotificationSlice from "./Slices/SuccessNotificationSlice";
import categoryFilterSlice from "./Slices/categoryFilterSlice";
import changePasswordSlice from "./Slices/changePasswordSlice";

export const store = configureStore({
  reducer: {
    authModal: authModalReducer,
    token: tokenSlice,
    adminPageState: adminPageSlice,
    classId: classIdSlice,
    error: ErrorNotificationSlice,
    success: SuccessNotificationSlice,
    category: categoryFilterSlice,
    passwordModal: changePasswordSlice,
  },
});

// 1. Извлекаем тип всего состояния хранилища
export type RootState = ReturnType<typeof store.getState>;

// 2. Извлекаем тип метода dispatch (понадобится для асинхронных экшенов)
export type AppDispatch = typeof store.dispatch;
