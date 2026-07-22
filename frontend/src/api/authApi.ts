import { axiosClient } from './axiosClient';
import type { User } from '../types';

interface LoginResponse {
  success: boolean;
  data: { token: string; user: User };
}

export const authApi = {
  async login(email: string, password: string): Promise<LoginResponse['data']> {
    const { data } = await axiosClient.post<LoginResponse>('/auth/login', { email, password });
    return data.data;
  },
  async logout(): Promise<void> {
    await axiosClient.post('/auth/logout');
  },
};  