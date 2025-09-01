import api from '@/api'; // Your axios instance
import { ChangePasswordDto } from '@/types/auth.types';

// Types for request/response DTOs
export interface RegisterDto {
  email: string;
  password: string;
  name?: string;
  // Add other fields as needed based on your backend RegisterDto
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponseDto {
  accessToken: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  // Add other user fields as needed
}

class AuthService {
  /**
   * Register a new user
   */
  async register(registerData: RegisterDto): Promise<AuthResponseDto> {
    try {
      const response = await api.post('/auth/register', registerData);
      return response.data;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

    async changePassword(changePasswordData: ChangePasswordDto): Promise<{ message: string }> {
    const response = await api.patch('/auth/change-password', changePasswordData);
    return response.data;
  }

  /**
   * Login user - tokens will be set as httpOnly cookies automatically
   */
  async login(loginData: LoginDto): Promise<AuthResponseDto> {
    try {
      const response = await api.post('/auth/login', loginData);
      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  /**
   * Refresh access token using httpOnly refresh token cookie
   */
  async refreshToken(): Promise<AuthResponseDto> {
    try {
      const response = await api.post('/auth/refresh');
      return response.data;
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  }

  /**
   * Logout user - clears httpOnly cookies
   */
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }

  /**
   * Check if user is authenticated by making a test request
   * Since tokens are in httpOnly cookies, we can't check them directly
   */
  async checkAuth(): Promise<boolean> {
    try {
      // You might want to create a /auth/me endpoint on your backend
      // or use any protected endpoint to verify authentication
      await api.get('/auth/me'); // Assuming you have this endpoint
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get current user info (requires a /auth/me endpoint on backend)
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }
}

// Create and export a singleton instance
export const authService = new AuthService();

// Export the class as well in case you need to create multiple instances
export default AuthService;