import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getFavorites } from '../utils/storage';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    const favCount = user ? getFavorites(user.email).length : 0;

    const handleLogout = () => {
        logout();
        toast('Đã đăng xuất', 'info');
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                ▶ <span>YT</span>MINI
            </Link>

            <div className="nav-right">
                {user ? (
                    <>
                        <Link to="/favorites" className="nav-btn ghost">
                            ♥ <span>Yêu thích</span>
                            {favCount > 0 && <span className="tab-badge">{favCount}</span>}
                        </Link>
                        <div className="user-badge">
                            <div className="avatar">{user.email[0].toUpperCase()}</div>
                            <span>{user.email.split('@')[0]}</span>
                        </div>
                        <button className="nav-btn" onClick={handleLogout}>
                            Đăng xuất
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-btn">
                            Đăng nhập
                        </Link>
                        <Link to="/register" className="nav-btn primary">
                            Đăng ký
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;