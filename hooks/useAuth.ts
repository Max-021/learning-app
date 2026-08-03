import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export interface LoginPayload {
    email?: string;
    username?: string;
    password: string;
}

export interface SignupPayload {
    username: string;
    email: string;
    password: string;
}

export const useAuth = () => {
    const queryClient = useQueryClient();

    // 1. Mutation para Login
    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginPayload) => {
            const { data } = await api.post('/auth/login', credentials);
            return data;
        },
        onSuccess: () => {
            // Invalida cualquier query dependiente del usuario para refrescar la app
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    // 2. Mutation para Signup
    const signupMutation = useMutation({
        mutationFn: async (userData: SignupPayload) => {
            const { data } = await api.post('/auth/signup', userData);
            return data;
        },
    });

    // 3. Mutation para Logout
    const logoutMutation = useMutation({
        mutationFn: async () => {
            const { data } = await api.post('/auth/logout');
            return data;
        },
        onSuccess: () => {
            // Limpiamos la caché del usuario al cerrar sesión
            queryClient.clear();
        },
    });

    return {
        login: loginMutation.mutateAsync,
        isLoggingIn: loginMutation.isPending,
        loginError: loginMutation.error,

        signup: signupMutation.mutateAsync,
        isSigningUp: signupMutation.isPending,
        signupError: signupMutation.error,

        logout: logoutMutation.mutateAsync,
        isLoggingOut: logoutMutation.isPending,
    };
};

export const useUser = () => {
    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const { data } = await api.get('/users/me');
                return data;
            } catch (error) {
                return null; // Si da 401 Unauthorized, no hay sesión activa
            }
        },
        retry: false, // No reintentar si da 401
        staleTime: 1000 * 60 * 15, // Mantener en caché durante 15 min
    });
};
