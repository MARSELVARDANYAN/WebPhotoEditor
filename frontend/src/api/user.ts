import api from "./index";

export const getUser = (id: string) => api.get(`/user/${id}`);

export const updateUser = (data: any) => api.put("/user/:id", data);

export const deleteUser = () => api.delete("/user/:id");

