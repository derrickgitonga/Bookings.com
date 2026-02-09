import { useAuth } from '../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';
import './Auth.css';

const Profile = () => {
    const { user, isAuthenticated, logout } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card card">
                    <h1 className="auth-title">My Profile</h1>

                    <div className="profile-info">
                        <div className="profile-item">
                            <strong>Name:</strong>
                            <span>{user?.name}</span>
                        </div>
                        <div className="profile-item">
                            <strong>Email:</strong>
                            <span>{user?.email}</span>
                        </div>
                        <div className="profile-item">
                            <strong>Role:</strong>
                            <span>{user?.role}</span>
                        </div>
                    </div>

                    <div className="profile-actions">
                        <Link to="/tours" className="btn btn-primary btn-block">
                            Browse Tours
                        </Link>
                        <button onClick={logout} className="btn btn-outline btn-block">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
