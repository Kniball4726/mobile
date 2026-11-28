import { LoginResponse } from '../../types/domain.types';
import { request } from './client';

export const AuthApi = {
  login(email: string, password: string): Promise<LoginResponse> {
    return request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  refresh(
    userId: string,
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return request<{ accessToken: string; refreshToken: string }>(
      '/auth/refresh',
      {
        method: 'POST',
        body: JSON.stringify({ userId, refreshToken }),
      },
    );
  },

  logout(token: string): Promise<{ loggedOut: boolean }> {
    return request<{ loggedOut: boolean }>(
      '/auth/logout',
      { method: 'POST' },
      token,
    );
  },

  changePassword(
    token: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<{ updated: boolean; accessToken: string; refreshToken: string }> {
    return request<{
      updated: boolean;
      accessToken: string;
      refreshToken: string;
    }>(
      '/auth/change-password',
      {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      },
      token,
    );
  },
};
