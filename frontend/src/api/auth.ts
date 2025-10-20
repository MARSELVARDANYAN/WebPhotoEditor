import api from "./index";
type LoginData = {
    email: string;
    password: string;
}

type RegisterData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

type ResetPasswordData = {
    newPassword: string;
    confirmPassword: string;    
}

export const login = (data: LoginData) => api.post("/auth/login", data);

export const registeration = (data: RegisterData) => api.post("/auth/register", data);

export const logout = () => api.post("/auth/logout");

export const forgotPassword = async (email: string) => api.post("/auth/forgot-password", {email});

export const resetPasswordData = async (data: ResetPasswordData, token: string) => api.post("/auth/reset-password", {data, token}); 