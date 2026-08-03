export interface Rating {
    rate: number,
    count: number,
}

export interface Product {
    id: number;
    name: string;        // Cambió de title a name
    price: number;
    description: string;
    category: string;
    stock: number;       // Campo agregado en la DB
    image?: string;      // Opcional por si no viene del back
}

export interface CartItem extends Product {
    quantity: number;
}