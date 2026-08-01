import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Columna 1: Info de Marca */}
                    <div>
                        <Link href="/" className="text-xl font-bold text-white tracking-tight">
                            Mi<span className="text-indigo-400">Tienda</span>
                        </Link>
                        <p className="mt-2 text-sm text-gray-400 max-w-sm">
                            Tu tienda de comercio electrónico ficticia construida con Next.js,
                            TypeScript, Tailwind CSS y Zustand.
                        </p>
                    </div>

                    {/* Columna 2: Enlaces Rápidos */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Navegación
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="/" className="hover:text-white transition-colors">
                                    Inicio / Productos
                                </Link>
                            </li>
                            <li>
                                <Link href="/carrito" className="hover:text-white transition-colors">
                                    Mi Carrito
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Columna 3: Proyecto / Aprendizaje */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            Proyecto
                        </h3>
                        <p className="mt-4 text-sm text-gray-400">
                            Desarrollado estrictamente Frontend para el aprendizaje de la arquitectura moderna de React & Next.js.
                        </p>
                    </div>

                </div>

                {/* Barra Inferior (Copyright) */}
                <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
                    <p>© {currentYear} MiTienda. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
