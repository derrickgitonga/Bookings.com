import { Link } from 'react-router-dom';
import '../pages/Tours.css';

const Events = () => {
    const events = [
        {
            _id: '1',
            title: 'Weekend Valley Hike',
            date: '2026-02-15',
            time: '6:00 AM',
            location: 'Great Rift Valley',
            category: 'Hike',
            difficulty: 'Moderate',
            price: 75,
            description: 'Join us for a breathtaking weekend hike'
        },
        {
            _id: '2',
            title: 'Community Trail Cleanup',
            date: '2026-02-22',
            time: '8:00 AM',
            location: 'Aberdare Forest',
            category: 'Community',
            difficulty: 'Easy',
            price: 0,
            description: 'Give back while enjoying nature'
        },
        {
            _id: '3',
            title: 'Navigation Workshop',
            date: '2026-03-01',
            time: '2:00 PM',
            location: 'Training Center',
            category: 'Workshop',
            difficulty: 'Easy',
            price: 50,
            description: 'Learn map and compass navigation'
        }
    ];

    return (
        <div className="tours-page">
            <section className="page-hero">
                <div className="overlay"></div>
                <div className="container page-hero-content">
                    <h1 className="page-title">Upcoming Events</h1>
                    <p className="page-subtitle">Join our community for regular hiking events and workshops</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid grid-3 tours-grid">
                        {events.map((event) => (
                            <Link to={`/events/${event._id}`} key={event._id} className="tour-card card">
                                <div className="tour-image-wrapper">
                                    <div className="tour-card-image"></div>
                                    <div className="difficulty-badge badge-success">{event.category}</div>
                                </div>
                                <div className="card-content">
                                    <h3 className="tour-title">{event.title}</h3>
                                    <div className="tour-meta">
                                        <span className="tour-location">📍 {event.location}</span>
                                        <span className="tour-duration">📅 {new Date(event.date).toLocaleDateString()}</span>
                                    </div>
                                    <p className="tour-description">{event.description}</p>
                                    <div className="tour-footer">
                                        <div className="tour-rating">
                                            <span className="rating-stars">{event.time}</span>
                                        </div>
                                        <div className="tour-price">
                                            <span className="price-amount">{event.price === 0 ? 'Free' : `$${event.price}`}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
