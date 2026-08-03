'use client';

import { useState, useEffect, SubmitEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useUser';
import { useAuth } from '@/hooks/useAuth';
import { User, Save, Trash2, RotateCcw, Loader2, AlertTriangle } from 'lucide-react';

export default function ProfilePage() {
    const router = useRouter();
    const { user, isLoadingUser, updateProfile, isUpdatingProfile, deleteAccount, isDeletingAccount } = useUser();
    const { logout } = useAuth();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Cargar los datos del usuario cuando termina de cargar useUser()
    useEffect(() => {
        if (user) {
            setUsername(user.username || '');
            setEmail(user.email || '');
        }
    }, [user]);

    // Si los datos en el form son diferentes a los originales de la DB
    const isFormDirty = user && (username !== user.username || email !== user.email);

    // Resetear el formulario a los datos originales
    const handleReset = () => {
        if (user) {
            setUsername(user.username);
            setEmail(user.email);
        }
        setSuccessMessage('');
        setErrorMessage('');
    };

    // Guardar cambios del perfil (PATCH)
    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        try {
            await updateProfile({ username, email });
            setSuccessMessage('¡Perfil actualizado con éxito!');
        } catch (err) {
            console.error('Error al actualizar perfil:', err);
            setErrorMessage('No se pudo actualizar el perfil. Revisa los datos.');
        }
    };

    // Eliminar cuenta (DELETE)
    const handleDeleteAccount = async () => {
        const confirmDelete = window.confirm(
            '¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.'
        );

        if (!confirmDelete) return;

        try {
            await deleteAccount();
            await logout(); // Limpia la cookie HTTP-Only en el back y la caché
            router.push('/');
        } catch (err) {
            console.error('Error al eliminar la cuenta:', err);
            alert('Error al intentar eliminar la cuenta.');
        }
    };

    if (isLoadingUser) {
        return (
            <div className="max-w-2xl mx-auto my-12 py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-gray-200 shadow-sm">
                <Loader2 className="w-8 h-8 animate-spin text-gray-700" />
                <p className="text-sm font-medium text-gray-500">Cargando perfil de usuario...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="max-w-md mx-auto my-12 p-6 bg-white rounded-2xl border border-gray-200 text-center space-y-4">
                <p className="text-gray-600 font-medium">Debes iniciar sesión para ver tu perfil.</p>
                <button
                    onClick={() => router.push('/login')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
                >
                    Ir a Iniciar Sesión
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto my-8 space-y-8">
            {/* Encabezado */}
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                    <User className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
                    <p className="text-sm text-gray-500">Gestiona la información de tu cuenta</p>
                </div>
            </div>

            {/* Formulario Principal de Datos */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Información Personal</h2>

                {successMessage && (
                    <div className="p-3 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-lg border border-emerald-200">
                        {successMessage}
                    </div>
                )}

                {errorMessage && (
                    <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg border border-red-200">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                            Nombre de Usuario
                        </label>
                        <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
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
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm text-gray-900"
                        />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                        {isFormDirty && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span>Restablecer</span>
                            </button>
                        )}

                        <button
                            type="submit"
                            disabled={!isFormDirty || isUpdatingProfile}
                            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                            {isUpdatingProfile ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Guardando...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    <span>Guardar cambios</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Zona de Peligro: Eliminar Cuenta */}
            <div className="bg-red-50/50 p-6 rounded-2xl border border-red-200 space-y-4">
                <div className="flex items-center gap-2 text-red-700 font-semibold">
                    <AlertTriangle className="w-5 h-5" />
                    <h3>Zona de Peligro</h3>
                </div>
                <p className="text-sm text-gray-600">
                    Al eliminar tu cuenta, tu usuario será desactivado permanentemente. Esta acción no se puede deshacer.
                </p>

                <button
                    onClick={handleDeleteAccount}
                    disabled={isDeletingAccount}
                    className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                    {isDeletingAccount ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Eliminando...</span>
                        </>
                    ) : (
                        <>
                            <Trash2 className="w-4 h-4" />
                            <span>Eliminar mi cuenta</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
