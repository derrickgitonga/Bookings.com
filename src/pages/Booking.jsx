import { useParams, useNavigate } from 'react-router-dom';
import './Auth.css';

const Booking = () => {
    const { type, id } = useParams();
    const navigate = useNavigate();

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card card">
                    <h1 className="auth-title">Complete Your Booking</h1>
                    <p className="auth-subtitle">Booking {type} - ID: {id}</p>

                    <form className="auth-form">
                        <div className="input-group">
                            <label className="input-label">Full Name</label>
                            <input type="text" className="input-field" placeholder="John Doe" required />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Email</label>
                            <input type="email" className="input-field" placeholder="your@email.com" required />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Phone</label>
                            <input type="tel" className="input-field" placeholder="+1 234 567 8900" required />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Number of Participants</label>
                            <input type="number" className="input-field" min="1" defaultValue="1" required />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Special Requests</label>
                            <textarea className="input-field" rows="4" placeholder="Any special requirements..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">
                            Confirm Booking
                        </button>
                        <button type="button" onClick={() => navigate(-1)} className="btn btn-outline btn-block">
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Booking;
