'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { UserPlus, Loader2 } from 'lucide-react';

export default function Signup() {
    const router = useRouter();
    const { signup, isSigningUp, signupError } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSuccessMessage('');
        try {
            await signup({ username, email, password });
            setSuccessMessage('¡Cuenta creada con éxito! Redirigiendo al login...');
            // Redirigir al usuario al login después de 1.5 segundos
            setTimeout(() => {
                router.push('/login');
            }, 2500);
        } catch (err) {
            console.error('Error al registrar usuario:', err);
        }
    };

    return (
        <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-6">
            {/* Encabezado */}
            <div className="text-center space-y-2">
                <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-full mb-1">
                    <UserPlus className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Crear una cuenta</h1>
                <p className="text-sm text-gray-500">Ingresa tus datos para registrarte en la tienda</p>
            </div>
            {/* Mensajes de éxito / error */}
            {successMessage && (
                <div className="p-3 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-lg text-center border border-emerald-200">
                    {successMessage}
                </div>
            )}
            {signupError && (
                <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg text-center border border-red-200">
                    Ocurrió un error al intentar crear la cuenta. Intenta de nuevo.
                </div>
            )}
            {/* Formulario Principal */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                        Nombre de Usuario
                    </label>
                    <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="ej. maxif"
                        className="w-full px-3 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                </div>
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
                    disabled={isSigningUp}
                    className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-medium text-sm rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                    {isSigningUp ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Registrando...</span>
                        </>
                    ) : (
                        <span>Registrarse</span>
                    )}
                </button>
            </form>
            {/* Footer del Formulario */}
            <div className="text-center text-xs text-gray-500 border-t border-gray-100 pt-4">
                ¿Ya tienes una cuenta?{' '}
                <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
                    Iniciar sesión
                </Link>
            </div>
        </div>
    );
}