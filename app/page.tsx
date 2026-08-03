"use client";

import { useUIStore } from "@/store/useUIStore";
import ProductCard from '@/components/products/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { searchQuery, selectedCategory, viewMode } = useUIStore();

  const categoryParam = selectedCategory === 'all' ? undefined : selectedCategory;
  const { data: products = [], isLoading, isError, error } = useProducts(categoryParam, searchQuery);



  return (
    <div className="space-y-6">
      {/* Encabezado del Catálogo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catálogo de Productos</h1>
          <p className="text-sm text-gray-500 mt-1">
            {isLoading ? 'Cargando...' : `Mostrando ${products.length} productos`}
          </p>
        </div>
      </div>
      {/* 1. Estado de Carga (Spinner) */}
      {isLoading && (
        <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-xl border border-gray-200">
          <Loader2 className="w-8 h-8 animate-spin text-gray-700" />
          <p className="text-sm font-medium text-gray-500">Cargando productos desde el servidor...</p>
        </div>
      )}
      {/* 2. Estado de Error */}
      {isError && (
        <div className="py-12 text-center bg-red-50 text-red-600 rounded-xl border border-red-200 p-4">
          <p className="font-semibold">Ocurrió un error al cargar los productos.</p>
          <p className="text-sm mt-1">{error?.message || 'Verifica que el servidor backend esté corriendo.'}</p>
        </div>
      )}
      {/* 3. Sin resultados */}
      {!isLoading && !isError && products.length === 0 && (
        <div className="py-16 text-center bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500 text-lg">No se encontraron productos que coincidan con la búsqueda.</p>
        </div>
      )}
      {/* 4. Lista de Productos */}
      {!isLoading && !isError && products.length > 0 && (
        <div
          className={
            viewMode === 'grid'
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
