"use client";

import productsData from '@/data/productos.json';
import { Product } from '@/types';
import { useUIStore } from "@/store/useUIStore";
import ProductCard from '@/components/products/ProductCard';

const products = productsData as Product[];

export default function Home() {
  const { searchQuery, selectedCategory, viewMode } = useUIStore();

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Encabezado del Catálogo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catálogo de Productos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Mostrando {filteredProducts.length} productos
          </p>
        </div>
      </div>
      {/* Si no hay productos que coincidan con los filtros */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500 text-lg">No se encontraron productos que coincidan con la búsqueda.</p>
        </div>
      ) : (
        /* Grilla o Lista dinámica según viewMode */
        <div
          className={
            viewMode === 'grid'
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              : "flex flex-col gap-4"
          }
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
