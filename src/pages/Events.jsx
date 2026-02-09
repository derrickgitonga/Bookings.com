import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Events.css';

const Events = () => {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/events');
            const data = await response.json();
            setEvents(data);
        } catch (error) {
            console.error('Error fetching events:', error);
        }
    };

    const sampleEvents = events.length === 0 ? [
        {
            _id: '1',
            title: 'Weekend Hike - Karura Forest',
            date: '2024-03-15',
            location: 'Nairobi, Kenya',
            difficulty: 'Easy',
            participants: 25,
            price: 35,
            image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop',
            description: 'Relaxing forest hike perfect for beginners'
        },
        {
            _id: '2',
            title: 'Mount Longonot Day Trip',
            date: '2024-03-20',
            location: 'Naivasha, Kenya',
            difficulty: 'Moderate',
            participants: 30,
            price: 55,
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
            description: 'Crater rim hike with stunning views'
        },
        {
            _id: '3',
            title: 'Hell\'s Gate Cycling',
            date: '2024-03-22',
            location: 'Naivasha, Kenya',
            difficulty: 'Easy',
            participants: 20,
            price: 45,
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
            description: 'Cycle through spectacular gorges'
        },
        {
            _id: '4',
            title: 'Lake Naivasha Boat & Hike',
            date: '2024-03-25',
            location: 'Naivasha, Kenya',
            difficulty: 'Easy',
            participants: 18,
            price: 65,
            image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=400&fit=crop',
            description: 'Boat safari followed by Crescent Island walk'
        },
        {
            _id: '5',
            title: 'Ngong Hills Trek',
            date: '2024-03-28',
            location: 'Nairobi, Kenya',
            difficulty: 'Moderate',
            participants: 28,
            price: 40,
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
            description: 'Challenging ridge walk with panoramic views'
        },
        {
            _id: '6',
            title: 'Aberdare Forest Adventure',
            date: '2024-04-05',
            location: 'Nyeri, Kenya',
            difficulty: 'Moderate',
            participants: 22,
            price: 75,
            image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
            description: 'Waterfall hikes and wildlife spotting'
        },
        {
            _id: '7',
            title: 'Menengai Crater Exploration',
            date: '2024-04-10',
            location: 'Nakuru, Kenya',
            difficulty: 'Moderate',
            participants: 24,
            price: 50,
            image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&h=400&fit=crop',
            description: 'Second largest volcanic caldera in Africa'
        },
        {
            _id: '8',
            title: 'Chania Falls Day Trip',
            date: '2024-04-12',
            location: 'Thika, Kenya',
            difficulty: 'Easy',
            participants: 20,
            price: 38,
            image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&h=400&fit=crop',
            description: 'Beautiful waterfall hike and picnic'
        },
        {
            _id: '9',
            title: 'Kereita Forest Zip-lining',
            date: '2024-04-18',
            location: 'Limuru, Kenya',
            difficulty: 'Easy',
            participants: 15,
            price: 85,
            image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600&h=400&fit=crop',
            description: 'Thrilling canopy zip-line adventure'
        },
        {
            _id: '10',
            title: 'Mount Kenya Day Hike',
            date: '2024-04-22',
            location: 'Nanyuki, Kenya',
            difficulty: 'Challenging',
            participants: 16,
            price: 95,
            image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600&h=400&fit=crop',
            description: 'Experience Africa\'s second highest peak'
        }
    ] : events;

    return (
        <div className="events-page">
            <section className="events-hero">
                <div className="events-hero-bg"></div>
                <div className="container">
                    <h1>Weekly Events</h1>
                    <p>Join our community for exciting outdoor adventures</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="events-intro">
                        <h2>Upcoming Adventures</h2>
                        <p>Every weekend we organize group hikes, cycling trips, and outdoor activities. Perfect for meeting fellow adventurers and exploring new destinations!</p>
                    </div>

                    <div className="events-grid">
                        {sampleEvents.map(event => (
                            <Link to={`/events/${event._id}`} key={event._id} className="event-card card">
                                <div
                                    className="event-image"
                                    style={{ backgroundImage: `url(${event.image})` }}
                                >
                                    <div className="event-date-badge">
                                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>
                                <div className="event-content">
                                    <h3>{event.title}</h3>
                                    <p className="event-location">📍 {event.location}</p>
                                    <p className="event-description">{event.description}</p>
                                    <div className="event-meta">
                                        <span className={`difficulty-tag ${event.difficulty.toLowerCase()}`}>
                                            {event.difficulty}
                                        </span>
                                        <span>👥 {event.participants} spots</span>
                                    </div>
                                    <div className="event-footer">
                                        <div className="event-price">
                                            <span className="price-amount">${event.price}</span>
                                        </div>
                                        <button className="btn btn-primary btn-sm">Join Event</button>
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
