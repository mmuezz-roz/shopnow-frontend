import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../utils/api';

const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            loading: false,
            error: null,

            // Register
            register: async (userData) => {
                set({ loading: true, error: null });
                try {
                    const { data } = await api.post('/auth/register', userData);
                    localStorage.setItem('token', data.token);
                    set({
                        user: data.user,
                        token: data.token,
                        isAuthenticated: true,
                        loading: false,
                    });
                    return data;
                } catch (error) {
                    const message = error.response?.data?.message || 'Registration failed';
                    set({ error: message, loading: false });
                    throw new Error(message);
                }
            },

            // Login
            login: async (credentials) => {
                set({ loading: true, error: null });
                try {
                    const { data } = await api.post('/auth/login', credentials);
                    localStorage.setItem('token', data.token);
                    set({
                        user: data.user,
                        token: data.token,
                        isAuthenticated: true,
                        loading: false,
                    });
                    return data;
                } catch (error) {
                    const message = error.response?.data?.message || 'Login failed';
                    set({ error: message, loading: false });
                    throw new Error(message);
                }
            },

            // Google Login
            googleLogin: (token) => {
                localStorage.setItem('token', token);
                set({ token, isAuthenticated: true });
            },

            // Get current user
            getMe: async () => {
                try {
                    const { data } = await api.get('/auth/me');
                    set({ user: data.user, isAuthenticated: true });
                } catch (error) {
                    set({ user: null, token: null, isAuthenticated: false });
                    localStorage.removeItem('token');
                }
            },

            // Update profile
            updateProfile: async (profileData) => {
                set({ loading: true, error: null });
                try {
                    const { data } = await api.put('/auth/profile', profileData);
                    set({ user: data.user, loading: false });
                    return data;
                } catch (error) {
                    const message = error.response?.data?.message || 'Update failed';
                    set({ error: message, loading: false });
                    throw new Error(message);
                }
            },

            // Logout
            logout: () => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            // Clear error
            clearError: () => set({ error: null }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                token: state.token,
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

export default useAuthStore;
