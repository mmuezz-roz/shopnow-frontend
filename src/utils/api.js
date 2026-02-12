
// Mock API service to replace backend calls for frontend-only mode
const mockProducts = [
    // Electronics
    {
        _id: '1',
        name: 'Premium Leather Smart Watch',
        description: 'Elegant smartwatch with genuine leather strap and 2-day battery life.',
        price: 199.99,
        compareAtPrice: 249.99,
        images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat1', name: 'Electronics' },
        rating: 4.5,
        numReviews: 12,
        stock: 10,
        createdAt: new Date().toISOString()
    },
    {
        _id: '3',
        name: 'Noise Cancelling Headphones',
        description: 'Active noise cancelling headphones for immersive sound experience.',
        price: 299.00,
        compareAtPrice: 349.00,
        images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat1', name: 'Electronics' },
        rating: 4.9,
        numReviews: 120,
        stock: 5,
        createdAt: new Date().toISOString()
    },
    {
        _id: '7',
        name: 'Wireless Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with tactile switches.',
        price: 129.99,
        compareAtPrice: 159.99,
        images: [{ url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat1', name: 'Electronics' },
        rating: 4.8,
        numReviews: 67,
        stock: 20,
        createdAt: new Date(Date.now() - 172800000).toISOString()
    },
    {
        _id: '8',
        name: 'Crystal Clear Audio Speakers',
        description: 'High-fidelity audio speakers for your home studio or desk setup.',
        price: 149.99,
        compareAtPrice: 199.99,
        images: [
            { url: '/images/Speaker.jpg' },
            { url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600' }
        ],
        category: { _id: 'cat1', name: 'Electronics' },
        rating: 4.7,
        numReviews: 34,
        stock: 15,
        createdAt: new Date().toISOString()
    },

    // Clothing
    {
        _id: '2',
        name: 'Organic Cotton T-Shirt',
        description: 'Sustainable organic cotton t-shirt with a comfortable fit.',
        price: 34.50,
        compareAtPrice: 0,
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat2', name: 'Clothing' },
        rating: 4.8,
        numReviews: 45,
        stock: 25,
        createdAt: new Date().toISOString()
    },
    {
        _id: '9',
        name: 'Premium Denim Collection',
        description: 'Selected premium denim items for a timeless look.',
        price: 75.00,
        compareAtPrice: 110.00,
        images: [{ url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat2', name: 'Clothing' },
        rating: 4.6,
        numReviews: 22,
        stock: 18,
        createdAt: new Date().toISOString()
    },
    {
        _id: '15',
        name: 'Summer Breeze Dress',
        description: 'Lightweight and stylish dress for sunny days.',
        price: 59.00,
        compareAtPrice: 79.00,
        images: [{ url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat2', name: 'Clothing' },
        rating: 4.7,
        numReviews: 12,
        stock: 30,
        createdAt: new Date().toISOString()
    },

    // Accessories
    {
        _id: '4',
        name: 'Minimalist Backpack',
        description: 'Water-resistant backpack perfect for daily commute and travel.',
        price: 89.99,
        compareAtPrice: 119.99,
        images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat3', name: 'Accessories' },
        rating: 4.6,
        numReviews: 28,
        stock: 15,
        createdAt: new Date().toISOString()
    },
    {
        _id: '5',
        name: 'Designer Sunglasses',
        description: 'UV protection sunglasses with a classic frame design.',
        price: 150.00,
        compareAtPrice: 0,
        images: [{ url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat3', name: 'Accessories' },
        rating: 4.7,
        numReviews: 33,
        stock: 8,
        createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
        _id: '16',
        name: 'Pure Leather Belt',
        description: 'Handcrafted leather belt with metallic buckle.',
        price: 35.00,
        compareAtPrice: 45.00,
        images: [
            { url: '/images/closeup-belt.jpg' },
            { url: 'https://images.unsplash.com/photo-1553531580-652231dae097?auto=format&fit=crop&q=80&w=600' }
        ],
        category: { _id: 'cat3', name: 'Accessories' },
        rating: 4.5,
        numReviews: 54,
        stock: 40,
        createdAt: new Date().toISOString()
    },

    // Home & Living
    {
        _id: '6',
        name: 'Modern Accent Chair',
        description: 'Comfortable and stylish accent chair for your living room.',
        price: 245.00,
        compareAtPrice: 295.00,
        images: [{ url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat4', name: 'Home & Living' },
        rating: 4.4,
        numReviews: 18,
        stock: 12,
        createdAt: new Date().toISOString()
    },
    {
        _id: '12',
        name: 'Minimalist Shelf Decor',
        description: 'A set of minimalist decorative items for your shelves.',
        price: 45.00,
        compareAtPrice: 55.00,
        images: [{ url: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat4', name: 'Home & Living' },
        rating: 4.7,
        numReviews: 24,
        stock: 18,
        createdAt: new Date().toISOString()
    },
    {
        _id: '17',
        name: 'Aromatic Candle Set',
        description: 'Long-lasting aromatic candles for a relaxing atmosphere.',
        price: 29.00,
        compareAtPrice: 0,
        images: [{ url: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=600' }],
        category: { _id: 'cat4', name: 'Home & Living' },
        rating: 4.8,
        numReviews: 67,
        stock: 50,
        createdAt: new Date().toISOString()
    }
];

const mockCategories = [
    {
        _id: 'cat1',
        name: 'Electronics',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
        description: 'Latest gadgets and devices'
    },
    {
        _id: 'cat2',
        name: 'Clothing',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600',
        description: 'Fashion for everyone'
    },
    {
        _id: 'cat3',
        name: 'Accessories',
        image: '/images/flat-lay-empty-notebook-cellphone-woman-s-accessories-black-concept-top-view-isolated-white-background.jpg',
        description: 'Complete your look'
    },
    {
        _id: 'cat4',
        name: 'Home & Living',
        image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=600',
        description: 'Decor for your space'
    }
];

// Mock API implementation
const api = {
    get: async (url) => {
        console.log(`[Mock API] GET request to: ${url}`);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 300));

        // Products Endpoint
        if (url.includes('/products')) {
            // Check for specific product ID
            // e.g., /products/123
            const idMatch = url.match(/\/products\/([^?]+)/);
            if (idMatch && !url.includes('?')) {
                const id = idMatch[1];
                const product = mockProducts.find(p => p._id === id);
                if (product) {
                    return { data: { product } };
                }
                throw { response: { status: 404, data: { message: 'Product not found' } } };
            }

            // Parse query parameters
            const urlObj = new URL(url, 'http://localhost');
            const search = urlObj.searchParams.get('search')?.toLowerCase() || '';
            const category = urlObj.searchParams.get('category') || '';
            const sort = urlObj.searchParams.get('sort') || '-createdAt';
            const featured = urlObj.searchParams.get('featured') === 'true';
            const limit = parseInt(urlObj.searchParams.get('limit')) || 0;

            let filteredProducts = [...mockProducts];

            // Filter by search
            if (search) {
                filteredProducts = filteredProducts.filter(p =>
                    p.name.toLowerCase().includes(search) ||
                    p.description.toLowerCase().includes(search)
                );
            }

            // Filter by category
            if (category) {
                filteredProducts = filteredProducts.filter(p => p.category._id === category);
            }

            // Filter by featured
            if (featured) {
                // In our mock, let's consider products with rating > 4.6 as featured
                filteredProducts = filteredProducts.filter(p => p.rating >= 4.6);
            }

            // Sort products
            filteredProducts.sort((a, b) => {
                if (sort === 'price') return a.price - b.price;
                if (sort === '-price') return b.price - a.price;
                if (sort === '-rating') return b.rating - a.rating;
                if (sort === '-createdAt') return new Date(b.createdAt) - new Date(a.createdAt);
                return 0;
            });

            // Apply limit
            if (limit > 0) {
                filteredProducts = filteredProducts.slice(0, limit);
            }

            // Return filtered and sorted products
            return { data: { products: filteredProducts } };
        }

        // Categories Endpoint
        if (url.includes('/categories')) {
            return { data: { categories: mockCategories } };
        }

        // Auth Me Endpoint
        if (url.includes('/auth/me')) {
            const token = localStorage.getItem('token');
            if (token === 'mock-token-123') {
                return {
                    data: {
                        user: {
                            _id: 'user1',
                            name: 'Demo User',
                            email: 'demo@example.com',
                            role: 'user',
                            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
                        }
                    }
                };
            }
            throw { response: { status: 401, data: { message: 'Not authenticated' } } };
        }

        // Default empty response
        return { data: {} };
    },

    post: async (url, body) => {
        console.log(`[Mock API] POST request to: ${url}`, body);
        await new Promise(resolve => setTimeout(resolve, 300));

        if (url.includes('/auth/login') || url.includes('/auth/register')) {
            return {
                data: {
                    token: 'mock-token-123',
                    user: {
                        _id: 'user1',
                        name: 'Demo User',
                        email: body.email || 'demo@example.com',
                        role: 'user',
                        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
                    }
                }
            };
        }

        return { data: { message: 'Success', ...body } };
    },

    put: async (url, body) => {
        console.log(`[Mock API] PUT request to: ${url}`, body);
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { message: 'Updated', ...body } };
    },

    delete: async (url) => {
        console.log(`[Mock API] DELETE request to: ${url}`);
        await new Promise(resolve => setTimeout(resolve, 300));
        return { data: { message: 'Deleted' } };
    }
};

export default api;
