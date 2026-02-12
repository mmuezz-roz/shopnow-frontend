import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiFilter, FiSearch, FiSliders, FiGrid, FiList } from 'react-icons/fi';
import api from '../utils/api';
import './ProductList.css';

const ProductList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const query = searchParams.get('search') || '';
    const categoryId = searchParams.get('category') || '';
    const sort = searchParams.get('sort') || '-createdAt';

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const { data } = await api.get('/categories');
                setCategories(data.categories);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let url = `/products?search=${query}&sort=${sort}`;
                if (categoryId) url += `&category=${categoryId}`;

                const { data } = await api.get(url);
                setProducts(data.products);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
        window.scrollTo(0, 0);
    }, [query, categoryId, sort]);

    const handleCategoryChange = (id) => {
        const newParams = new URLSearchParams(searchParams);
        if (id) {
            newParams.set('category', id);
        } else {
            newParams.delete('category');
        }
        setSearchParams(newParams);
    };

    const handleSortChange = (e) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set('sort', e.target.value);
        setSearchParams(newParams);
    };

    return (
        <div className="product-list-page">
            <div className="container">
                <header className="list-page-header">
                    <h1 className="page-title">
                        {categoryId
                            ? categories.find(c => c._id === categoryId)?.name
                            : (sort === '-rating' ? 'Trending Now' : 'All Collections')
                        }
                    </h1>
                    <p className="page-subtitle">
                        {sort === '-rating'
                            ? 'Our most loved and highly-rated pieces, chosen by the community.'
                            : `Showing ${products.length} superior items curated for you`
                        }
                    </p>
                </header>

                <div className="list-layout">
                    {/* Sidebar */}
                    <aside className="list-sidebar">
                        <div className="sidebar-group">
                            <h3 className="sidebar-title"><FiFilter /> Categories</h3>
                            <div className="category-links-list">
                                <button
                                    className={`cat-link ${!categoryId ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange('')}
                                >
                                    All Products
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat._id}
                                        className={`cat-link ${categoryId === cat._id ? 'active' : ''}`}
                                        onClick={() => handleCategoryChange(cat._id)}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="sidebar-promo">
                            <div className="promo-inner">
                                <h3>VIP ACCESS</h3>
                                <p>Join our club for exclusive discounts and early drops.</p>
                                <Link to="/register" className="btn btn-primary btn-sm mt-sm">Join Now</Link>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="list-main-content">
                        <div className="list-toolbar">
                            <div className="toolbar-left">
                                <label className="sort-label">Sort By:</label>
                                <select
                                    className="toolbar-select"
                                    value={sort}
                                    onChange={handleSortChange}
                                >
                                    <option value="-createdAt">New Arrivals</option>
                                    <option value="price">Price: Low to High</option>
                                    <option value="-price">Price: High to Low</option>
                                    <option value="-rating">Highest Rated</option>
                                </select>
                            </div>

                            <div className="toolbar-right desktop-only">
                                <button className="view-mode-btn active"><FiGrid /></button>
                                <button className="view-mode-btn"><FiList /></button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="loading-container">
                                <div className="spinner"></div>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon"><FiSearch /></div>
                                <h3>No results found</h3>
                                <p>We couldn't find any products matching your current selection.</p>
                                <button
                                    className="btn btn-outline mt-md"
                                    onClick={() => setSearchParams({})}
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <div className="products-grid">
                                {products.map((product) => (
                                    <Link
                                        key={product._id}
                                        to={`/products/${product._id}`}
                                        className="product-card fade-in"
                                    >
                                        <div className="product-image">
                                            {product.compareAtPrice > product.price && (
                                                <span className="product-badge">SALE</span>
                                            )}
                                            {product.rating >= 4.8 && (
                                                <span className="product-badge trending">TRENDING</span>
                                            )}
                                            <img
                                                src={product.images[0]?.url || 'https://via.placeholder.com/300'}
                                                alt={product.name}
                                            />
                                        </div>
                                        <div className="product-info">
                                            <h3 className="product-name">{product.name}</h3>
                                            <div className="product-price">
                                                <span className="price-current">${product.price.toFixed(2)}</span>
                                                {product.compareAtPrice > 0 && (
                                                    <span className="price-original">${product.compareAtPrice.toFixed(2)}</span>
                                                )}
                                            </div>
                                            <div className="product-meta-small">
                                                {'⭐'.repeat(Math.round(product.rating))} {product.numReviews}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
