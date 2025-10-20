import { configureStore } from "@reduxjs/toolkit";
import dashboardSlice from "../pages/dashboard/dashboardSlice/dashboardSlice";


export const workspaceStore = configureStore({
    reducer: {
        editor: dashboardSlice,
    },
});

export type RootState = ReturnType<typeof workspaceStore.getState>;
export type AppDispatch = typeof workspaceStore.dispatch;