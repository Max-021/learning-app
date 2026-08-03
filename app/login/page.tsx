'use client';

import { useState, SubmitEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { LogIn, Loader2 } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoggingIn, loginError } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();

        try {
            await login({ email, password });
            // Al iniciar sesión exitosamente, redirigimos al catálogo
            router.push('/');
        } catch (err) {
            console.error('Error al iniciar sesión:', err);
        }
    };

    return (
        <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-6">
            {/* Encabezado */}
            <div className="text-center space-y-2">
                <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-full mb-1">
                    <LogIn className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Iniciar Sesión</h1>
                <p className="text-sm text-gray-500">Ingresa tus credenciales para acceder a tu cuenta</p>
            </div>

            {/* Error de Login */}
            {loginError && (
                <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg text-center border border-red-200">
                    Credenciales incorrectas o el usuario no existe. Intenta de nuevo.
                </div>
            )}

            {/* Formulario Principal */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                        Correo Electrónico
                    </label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full px-3 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                        Contraseña
                    </label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-medium text-sm rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                    {isLoggingIn ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Ingresando...</span>
                        </>
                    ) : (
                        <span>Ingresar</span>
                    )}
                </button>
            </form>

            {/* Footer del Formulario */}
            <div className="text-center text-xs text-gray-500 border-t border-gray-100 pt-4">
                ¿No tienes una cuenta aún?{' '}
                <Link href="/signup" className="text-indigo-600 font-semibold hover:underline">
                    Crear cuenta
                </Link>
            </div>
        </div>
    );
}
