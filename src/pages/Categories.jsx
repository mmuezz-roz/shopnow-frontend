import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './Categories.css';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await api.get('/categories');
                setCategories(data.categories);
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="categories-page">
            <div className="container">
                <header className="categories-header">
                    <h1 className="page-title">Shop by Category</h1>
                    <p className="page-subtitle">Discover our collections curated for every style and need.</p>
                </header>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <div className="categories-grid-full">
                        {categories.map((category) => (
                            <Link
                                key={category._id}
                                to={`/products?category=${category._id}`}
                                className="category-card-large"
                            >
                                <div className="category-overlay"></div>
                                <img src={category.image} alt={category.name} />
                                <div className="category-content">
                                    <h2>{category.name}</h2>
                                    <p>{category.description}</p>
                                    <span className="explore-btn">Explore Collection</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Categories;
