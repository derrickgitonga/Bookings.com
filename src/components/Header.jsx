import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <nav className="nav">
                <div className="container nav-container">
                    <Link to="/" className="logo">
                        <span className="logo-icon">🏔️</span>
                        <span className="logo-text">Adventure Trails</span>
                    </Link>

                    <button
                        className="menu-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <li><Link to="/tours" onClick={() => setIsMenuOpen(false)}>Tours</Link></li>
                        <li><Link to="/hotels" onClick={() => setIsMenuOpen(false)}>Hotels</Link></li>
                        <li><Link to="/flights" onClick={() => setIsMenuOpen(false)}>Flights</Link></li>
                        <li><Link to="/staycations" onClick={() => setIsMenuOpen(false)}>Staycations</Link></li>
                        <li><Link to="/programs" onClick={() => setIsMenuOpen(false)}>Academy</Link></li>
                        <li><Link to="/events" onClick={() => setIsMenuOpen(false)}>Events</Link></li>

                        {isAuthenticated ? (
                            <>
                                <li><Link to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link></li>
                                <li>
                                    <button onClick={handleLogout} className="btn-text">
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link></li>
                                <li>
                                    <Link
                                        to="/register"
                                        className="btn btn-primary btn-sm"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Sign Up
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
