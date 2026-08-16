import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface LoginPayload {
    data: {
        email: string;
        password: string;
        device_id: string;
        fcm_token: string;
    };
}

const initialState = {
    isAuthenticated: false,
    loginErrMsg: '',
    isLoginLoading: false,
    isButtonLoading: false,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {
        loginRequest: (
            state,
            _: PayloadAction<LoginPayload>,
        ): void => {
            state.loginErrMsg = '';
            state.isButtonLoading = true;
            state.isLoginLoading = true;
        },

        loginResponse: (state): void => {
            state.isButtonLoading = false;
            state.isLoginLoading = false;
            state.isAuthenticated = true;
        },

        setIsLoginLoading: (
            state,
            action: PayloadAction<boolean>,
        ): void => {
            state.isLoginLoading = action.payload;
        },

        setLoginErrMsg: (
            state,
            action: PayloadAction<string>,
        ): void => {
            state.loginErrMsg = action.payload;
            state.isButtonLoading = false;
            state.isLoginLoading = false;
        },
    },
});

export const {
    loginRequest,
    loginResponse,
    setIsLoginLoading,
    setLoginErrMsg,
} = authSlice.actions;

export type AuthState = ReturnType<typeof authSlice.reducer>;

export default authSlice.reducer;