export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Premium Cotton T-Shirt',
        description: 'High-quality cotton t-shirt, comfortable and stylish.',
        price: 1,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dCUyMHNoaXJ0fGVufDB8fDB8fHww',
    },
    {
        id: '2',
        name: 'Slim Fit Jeans',
        description: 'Classic blue denim jeans with a modern slim fit.',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8amVhbnN8ZW58MHx8MHx8fDA%3D',
    },
    {
        id: '3',
        name: 'Running Shoes',
        description: 'Lightweight running shoes for optimal performance.',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D',
    },
];
