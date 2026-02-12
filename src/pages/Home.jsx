import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTruck, FiShield, FiHeadphones, FiArrowRight } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import api from '../utils/api';
import './Home.css';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    api.get('/products?featured=true&limit=8'),
                    api.get('/categories'),
                ]);
                setFeaturedProducts(productsRes.data.products);
                setCategories(categoriesRes.data.categories.slice(0, 6));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <span className="hero-subtitle">New Collection 2026</span>
                        <h1 className="hero-title">
                            Summer Essence <br />
                            <span className="text-primary">New Arrivals</span>
                        </h1>
                        <p className="hero-description">
                            Explore our curated selection of high-quality products designed for your lifestyle. Up to 50% off on selected items.
                        </p>
                        <div className="hero-actions">
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Shop Collection <FiArrowRight />
                            </Link>
                            <Link to="/products?sort=-rating" className="btn btn-outline btn-lg">
                                View Trends
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="hero-image-main">
                            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" alt="New Collection" />
                        </div>
                        <div className="hero-badge-float">
                            <div className="badge-inner">
                                <span className="badge-title">Special Offer</span>
                                <span className="badge-value">50% OFF</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands/Features Bar */}
            <div className="trust-bar">
                <div className="container">
                    <div className="trust-grid">
                        <div className="trust-item">
                            <FiTruck className="trust-icon" />
                            <div className="trust-text">
                                <h4>Free Delivery</h4>
                                <p>On orders over $100</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <FiShield className="trust-icon" />
                            <div className="trust-text">
                                <h4>Money Guarantee</h4>
                                <p>30-day money back</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <FiHeadphones className="trust-icon" />
                            <div className="trust-text">
                                <h4>24/7 Support</h4>
                                <p>Dedicated assistance</p>
                            </div>
                        </div>
                        <div className="trust-item">
                            <FiShoppingBag className="trust-icon" />
                            <div className="trust-text">
                                <h4>Secure Payment</h4>
                                <p>Safe & encrypted</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Popular Categories */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Shop by Category</h2>
                        <Link to="/products" className="section-link">Explore All</Link>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="categories-grid">
                            {categories.map((category) => (
                                <Link
                                    key={category._id}
                                    to={`/products?category=${category._id}`}
                                    className="category-card"
                                >
                                    <div className="category-image">
                                        <img src={category.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'} alt={category.name} />
                                    </div>
                                    <div className="category-info">
                                        <h3>{category.name}</h3>
                                        <p>{category.description || 'Modern essentials'}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Products */}
            <section className="section bg-light">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Must-Have Picks</h2>
                        <Link to="/products" className="section-link">View All</Link>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {featuredProducts.map((product) => (
                                <Link
                                    key={product._id}
                                    to={`/products/${product._id}`}
                                    className="product-card"
                                >
                                    <div className="product-image">
                                        {product.compareAtPrice > 0 && (
                                            <span className="product-badge">Hot Sale</span>
                                        )}
                                        <img
                                            src={product.images[0]?.url || 'https://via.placeholder.com/300'}
                                            alt={product.name}
                                        />
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-name">{product.name}</h3>
                                        <div className="product-rating">
                                            {'⭐'.repeat(Math.round(product.rating))}
                                            <span>({product.numReviews})</span>
                                        </div>
                                        <div className="product-price">
                                            <span className="price-current">${product.price.toFixed(2)}</span>
                                            {product.compareAtPrice > 0 && (
                                                <span className="price-original">${product.compareAtPrice.toFixed(2)}</span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Newsletter/Promo */}
            <section className="section newsletter-section">
                <div className="container text-center">
                    <div className="newsletter-box">
                        <h2 className="section-title">Early Access Only</h2>
                        <p className="mb-lg">Sign up to our newsletter and get 15% off your first luxury purchase.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email address" className="form-input" />
                            <button type="submit" className="btn btn-primary">Subscribe Now</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
