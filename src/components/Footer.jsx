import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-column">
                            <h3 className="footer-title">ShopNow</h3>
                            <p className="footer-description">
                                Your premier online shopping destination. Discover amazing products at unbeatable prices.
                            </p>
                            <div className="footer-social">
                                <a href="#" className="social-link" aria-label="Facebook">
                                    <FiFacebook />
                                </a>
                                <a href="#" className="social-link" aria-label="Twitter">
                                    <FiTwitter />
                                </a>
                                <a href="#" className="social-link" aria-label="Instagram">
                                    <FiInstagram />
                                </a>
                                <a href="#" className="social-link" aria-label="LinkedIn">
                                    <FiLinkedin />
                                </a>
                            </div>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Quick Links</h4>
                            <ul className="footer-links">
                                <li><Link to="/products">Products</Link></li>
                                <li><Link to="/categories">Categories</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Customer Service</h4>
                            <ul className="footer-links">
                                <li><Link to="/faq">FAQ</Link></li>
                                <li><Link to="/shipping">Shipping Info</Link></li>
                                <li><Link to="/returns">Returns</Link></li>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Contact Us</h4>
                            <ul className="footer-contact">
                                <li>
                                    <FiMail />
                                    <span>support@shopnow.com</span>
                                </li>
                                <li>
                                    <FiPhone />
                                    <span>+1 (555) 123-4567</span>
                                </li>
                                <li>
                                    <FiMapPin />
                                    <span>123 Shopping St, NY 10001</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {new Date().getFullYear()} ShopNow. All rights reserved.</p>
                        <div className="footer-bottom-links">
                            <Link to="/terms">Terms of Service</Link>
                            <span>•</span>
                            <Link to="/privacy">Privacy Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
