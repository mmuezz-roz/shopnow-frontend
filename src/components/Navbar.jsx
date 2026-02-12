import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiSearch, FiMenu, FiX, FiShoppingCart, FiLogOut } from 'react-icons/fi';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, logout } = useAuthStore();
    const { cart } = useCartStore();
    const cartItems = cart?.items || [];

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${searchQuery}`);
            setSearchQuery('');
            setIsMenuOpen(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    SH<span className="logo-accent">OP</span>NOW
                </Link>

                {/* Desktop Search */}
                <form className="navbar-search desktop-only" onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit"><FiSearch /></button>
                </form>

                {/* Navigation Links */}
                <div className="navbar-links desktop-only">
                    <Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>Shop</Link>
                    <Link to="/categories" className={location.pathname === '/categories' ? 'active' : ''}>Categories</Link>
                </div>

                {/* Actions */}
                <div className="navbar-actions">
                    <Link to="/cart" className="cart-link">
                        <FiShoppingCart />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>

                    {isAuthenticated ? (
                        <div className="user-dropdown-container">
                            <button className="user-toggle">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="user-avatar" />
                                ) : (
                                    <FiUser />
                                )}
                                <span className="desktop-only">{user?.name}</span>
                            </button>
                            <div className="user-dropdown">
                                <Link to="/profile">My Profile</Link>
                                <Link to="/orders">My Orders</Link>
                                <button onClick={handleLogout} className="logout-btn">
                                    <FiLogOut /> Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="login-link desktop-only">
                            <FiUser /> Sign In
                        </Link>
                    )}

                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                <form className="mobile-search" onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit"><FiSearch /></button>
                </form>
                <Link to="/products" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                <Link to="/categories" onClick={() => setIsMenuOpen(false)}>Categories</Link>
                {!isAuthenticated ? (
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
                ) : (
                    <>
                        <Link to="/profile" onClick={() => setIsMenuOpen(false)}>My Profile</Link>
                        <Link to="/orders" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                        <button onClick={handleLogout} className="mobile-logout">Logout</button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
