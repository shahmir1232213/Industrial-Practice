import { axiosInstance } from '.';

const login = async (payload: any) =>
  await axiosInstance.post('/session', payload);

const logout = async () => await axiosInstance.delete('/session');

export { login, logout };
