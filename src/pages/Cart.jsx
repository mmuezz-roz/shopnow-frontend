import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiShoppingBag, FiTruck, FiShield } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import useCartStore from '../store/cartStore';
import './Cart.css';

const Cart = () => {
    const navigate = useNavigate();
    const { cart, loading, updateCartItem, removeFromCart, getCartTotal } = useCartStore();
    const cartItems = cart?.items || [];

    const handleUpdateQuantity = async (id, qty) => {
        try {
            await updateCartItem(id, qty);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error updating quantity');
        }
    };

    const handleRemove = async (id) => {
        try {
            await removeFromCart(id);
            toast.success('Item removed from cart');
        } catch (error) {
            toast.error('Error removing item');
        }
    };

    if (loading) return (
        <div className="loading-container">
            <div className="spinner"></div>
        </div>
    );

    if (cartItems.length === 0) return (
        <div className="cart-empty-state container">
            <div className="empty-card">
                <div className="empty-icon-circle">
                    <FiShoppingBag size={48} />
                </div>
                <h1>Your Shopping Bag is Empty</h1>
                <p>Seems like you haven't discovered our latest collections yet.</p>
                <Link to="/products" className="btn btn-primary btn-lg">
                    Discover Products
                </Link>
            </div>
        </div>
    );

    return (
        <div className="cart-page">
            <div className="container">
                <header className="cart-header">
                    <h1 className="cart-title">Your Shopping Bag</h1>
                    <span className="cart-subtitle">{cartItems.length} items ready for checkout</span>
                </header>

                <div className="cart-grid-layout">
                    {/* Items Section */}
                    <div className="cart-items-column">
                        <div className="cart-items-header desktop-only">
                            <span>Product</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span>Total</span>
                        </div>

                        <div className="items-list">
                            {cartItems.map((item) => (
                                <div key={item._id} className="cart-item-row">
                                    <div className="item-main-info">
                                        <div className="item-thumbnail">
                                            <img src={item.product.images[0]?.url} alt={item.product.name} />
                                        </div>
                                        <div className="item-name-group">
                                            <Link to={`/products/${item.product._id}`} className="item-name">
                                                {item.product.name}
                                            </Link>
                                            <span className="item-sku">SKU: {item.product.sku}</span>
                                            <button
                                                className="item-remove-link"
                                                onClick={() => handleRemove(item._id)}
                                            >
                                                <FiTrash2 /> Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="item-price-col">
                                        <span className="mobile-only info-label">Price:</span>
                                        ${item.product.price.toFixed(2)}
                                    </div>

                                    <div className="item-qty-col">
                                        <div className="qty-picker-small">
                                            <button
                                                onClick={() => handleUpdateQuantity(item._id, Math.max(1, item.quantity - 1))}
                                                disabled={item.quantity <= 1}
                                            >
                                                <FiMinus />
                                            </button>
                                            <span className="qty-display">{item.quantity}</span>
                                            <button
                                                onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                                disabled={item.quantity >= item.product.stock}
                                            >
                                                <FiPlus />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="item-total-col">
                                        <span className="mobile-only info-label">Total:</span>
                                        ${(item.product.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link to="/products" className="back-to-shop-btn">
                            <FiArrowLeft /> Back to Shop
                        </Link>
                    </div>

                    {/* Summary Sidebar */}
                    <aside className="cart-summary-sidebar">
                        <div className="summary-box">
                            <h3 className="summary-title">Order Summary</h3>

                            <div className="summary-details">
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Standard Shipping</span>
                                    <span className="success-text">FREE</span>
                                </div>
                                <div className="summary-row">
                                    <span>Estimated tax</span>
                                    <span>Calculated at checkout</span>
                                </div>
                            </div>

                            <div className="summary-total-row">
                                <span>Grand Total</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>

                            <button
                                className="btn btn-primary btn-lg checkout-full-btn"
                                onClick={() => navigate('/checkout')}
                            >
                                Secure Checkout
                            </button>

                            <div className="security-badges">
                                <div className="badge-item">
                                    <FiShield /> Certified Secure
                                </div>
                                <div className="badge-item">
                                    <FiTruck /> Global Express
                                </div>
                            </div>
                        </div>

                        <div className="promo-code-box">
                            <p>Have a promo code?</p>
                            <div className="input-group-mini">
                                <input type="text" placeholder="CODE15" className="form-input" />
                                <button className="btn btn-outline">Apply</button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Cart;
