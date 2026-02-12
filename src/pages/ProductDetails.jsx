import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiPlus, FiMinus, FiShoppingCart, FiStar, FiChevronRight, FiHeart } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCartStore();
    const { isAuthenticated } = useAuthStore();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            try {
                const productRes = await api.get(`/products/${id}`);
                setProduct(productRes.data.product);

                // Fetch related products from the same category
                if (productRes.data.product.category?._id) {
                    const relatedRes = await api.get(`/products?category=${productRes.data.product.category._id}&limit=4`);
                    setRelatedProducts(relatedRes.data.products.filter(p => p._id !== id));
                }
            } catch (error) {
                toast.error('Product not found');
                navigate('/products');
            } finally {
                setLoading(false);
            }
        };
        fetchProductData();
        window.scrollTo(0, 0);
    }, [id, navigate]);

    const handleAddToCart = async () => {
        try {
            await addToCart(product, quantity);
            toast.success('Successfully added to cart!');
        } catch (error) {
            toast.error(error.message || 'Failed to add item');
        }
    };

    if (loading) return (
        <div className="loading-container">
            <div className="spinner"></div>
        </div>
    );

    if (!product) return (
        <div className="container text-center py-xl">
            <h2>Product not found</h2>
            <Link to="/products" className="btn btn-primary mt-md">Back to Shop</Link>
        </div>
    );

    return (
        <div className="product-details-page">
            <div className="container">
                {/* Breadcrumbs */}
                <nav className="breadcrumbs">
                    <Link to="/">Home</Link>
                    <FiChevronRight />
                    <Link to="/products">Shop</Link>
                    <FiChevronRight />
                    <Link to={`/products?category=${product.category?._id}`}>{product.category?.name}</Link>
                    <FiChevronRight />
                    <span>{product.name}</span>
                </nav>

                <div className="product-details-grid">
                    {/* Left: Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image-wrapper">
                            <img src={product.images[activeImage]?.url} alt={product.name} className="fade-in" />
                            {product.compareAtPrice > product.price && (
                                <span className="sale-pill">SALE</span>
                            )}
                        </div>
                        {product.images.length > 1 && (
                            <div className="thumbnail-grid">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        className={`thumb-btn ${activeImage === idx ? 'active' : ''}`}
                                        onClick={() => setActiveImage(idx)}
                                    >
                                        <img src={img.url} alt={`${product.name} ${idx + 1}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Product Info */}
                    <div className="product-core-info">
                        <div className="brand-label">Premium Collection</div>
                        <h1 className="product-main-title">{product.name}</h1>

                        <div className="info-row ratings-row">
                            <div className="star-rating">
                                {[...Array(5)].map((_, i) => (
                                    <FiStar key={i} className={i < Math.round(product.rating) ? 'star filled' : 'star'} />
                                ))}
                                <span className="rating-count">({product.numReviews} Reviews)</span>
                            </div>
                            <div className="stock-pill">
                                <span className={`status-dot ${product.stock > 0 ? 'online' : 'offline'}`}></span>
                                {product.stock > 0 ? `In Stock` : 'Out of Stock'}
                            </div>
                        </div>

                        <div className="price-tag-large">
                            <span className="current">${product.price.toFixed(2)}</span>
                            {product.compareAtPrice > 0 && (
                                <span className="original">${product.compareAtPrice.toFixed(2)}</span>
                            )}
                        </div>

                        <p className="description-text">{product.description}</p>

                        {product.stock > 0 ? (
                            <div className="purchase-controls">
                                <div className="quantity-box">
                                    <span className="control-label">Quantity</span>
                                    <div className="quantity-input-group">
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="qty-btn">
                                            <FiMinus />
                                        </button>
                                        <span className="qty-val">{quantity}</span>
                                        <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="qty-btn">
                                            <FiPlus />
                                        </button>
                                    </div>
                                </div>

                                <div className="action-buttons-group">
                                    <button
                                        className="btn btn-primary btn-lg add-cart-btn"
                                        onClick={handleAddToCart}
                                    >
                                        <FiShoppingCart /> Add to Cart
                                    </button>
                                    <button className="wishlist-btn" title="Add to Wishlist">
                                        <FiHeart />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="out-of-stock-notice">
                                This product is currently unavailable. Check back later!
                            </div>
                        )}

                        <div className="product-trust-tags">
                            <div className="trust-tag">
                                <span className="icon">✓</span> Free Shipping on orders $100+
                            </div>
                            <div className="trust-tag">
                                <span className="icon">✓</span> 30-Day Easy Returns
                            </div>
                        </div>

                        <div className="product-specs-lite">
                            <div className="spec-row">
                                <span className="spec-label">SKU:</span>
                                <span className="spec-value">{product.sku}</span>
                            </div>
                            <div className="spec-row">
                                <span className="spec-label">Tags:</span>
                                <span className="spec-value">{product.tags?.join(', ')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products Section */}
                {relatedProducts.length > 0 && (
                    <div className="related-section mt-3xl">
                        <div className="section-header">
                            <h2 className="section-title">You May Also Like</h2>
                            <Link to="/products" className="section-link">View All</Link>
                        </div>
                        <div className="products-grid">
                            {relatedProducts.map((p) => (
                                <Link key={p._id} to={`/products/${p._id}`} className="product-card">
                                    <div className="product-image">
                                        <img src={p.images[0]?.url} alt={p.name} />
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-name">{p.name}</h3>
                                        <div className="product-price">
                                            <span className="price-current">${p.price.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
