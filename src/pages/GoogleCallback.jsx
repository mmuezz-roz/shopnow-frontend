import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import useAuthStore from '../store/authStore';

const GoogleCallback = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { googleLogin, getMe } = useAuthStore();

    useEffect(() => {
        const handleGoogleAuth = async () => {
            const token = searchParams.get('token');
            const error = searchParams.get('error');

            if (error) {
                toast.error('Google authentication failed');
                navigate('/login');
                return;
            }

            if (token) {
                googleLogin(token);
                await getMe();
                toast.success('Login successful!');
                navigate('/');
            } else {
                toast.error('Authentication failed');
                navigate('/login');
            }
        };

        handleGoogleAuth();
    }, [searchParams, googleLogin, getMe, navigate]);

    return (
        <div className="loading-container" style={{ minHeight: '60vh' }}>
            <div className="spinner"></div>
            <p style={{ marginTop: '1rem', color: 'var(--gray)' }}>
                Completing authentication...
            </p>
        </div>
    );
};

export default GoogleCallback;
