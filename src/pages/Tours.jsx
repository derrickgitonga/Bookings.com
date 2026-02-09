import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Tours.css';

const Tours = () => {
    const [tours, setTours] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchTours();
    }, []);

    const fetchTours = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/tours');
            const data = await response.json();
            setTours(data);
        } catch (error) {
            console.error('Error fetching tours:', error);
        }
    };

    const sampleTours = tours.length === 0 ? [
        {
            _id: '1',
            title: 'Mount Kilimanjaro Summit',
            location: 'Tanzania',
            duration: '7 Days',
            difficulty: 'Challenging',
            price: 1850,
            rating: 4.9,
            reviewCount: 234,
            image: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=600&h=400&fit=crop',
            description: 'Conquer Africa\'s highest peak'
        },
        {
            _id: '2',
            title: 'Rwenzori Mountains Trek',
            location: 'Uganda',
            duration: '9 Days',
            difficulty: 'Expert',
            price: 2200,
            rating: 4.8,
            reviewCount: 156,
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
            description: 'Explore the mystical Mountains of the Moon'
        },
        {
            _id: '3',
            title: 'Mount Kenya Circuit',
            location: 'Kenya',
            duration: '5 Days',
            difficulty: 'Moderate',
            price: 1200,
            rating: 4.7,
            reviewCount: 189,
            image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600&h=400&fit=crop',
            description: 'Trek through diverse ecosystems'
        },
        {
            _id: '4',
            title: 'Simien Mountains Adventure',
            location: 'Ethiopia',
            duration: '6 Days',
            difficulty: 'Moderate',
            price: 1450,
            rating: 4.8,
            reviewCount: 201,
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
            description: 'Dramatic landscapes and unique wildlife'
        },
        {
            _id: '5',
            title: 'Virunga Volcanoes Trek',
            location: 'Rwanda',
            duration: '4 Days',
            difficulty: 'Moderate',
            price: 1600,
            rating: 5.0,
            reviewCount: 167,
            image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop',
            description: 'Trek volcanic peaks and see mountain gorillas'
        },
        {
            _id: '6',
            title: 'Bale Mountains Wildlife',
            location: 'Ethiopia',
            duration: '5 Days',
            difficulty: 'Easy',
            price: 980,
            rating: 4.6,
            reviewCount: 143,
            image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600&h=400&fit=crop',
            description: 'Africa\'s largest afro-alpine habitat'
        },
        {
            _id: '7',
            title: 'Serengeti Safari Trek',
            location: 'Tanzania',
            duration: '6 Days',
            difficulty: 'Easy',
            price: 2100,
            rating: 4.9,
            reviewCount: 298,
            image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop',
            description: 'Walking safari through the Serengeti'
        },
        {
            _id: '8',
            title: 'Maasai Mara Experience',
            location: 'Kenya',
            duration: '4 Days',
            difficulty: 'Easy',
            price: 1750,
            rating: 4.8,
            reviewCount: 267,
            image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop',
            description: 'Wildlife viewing in the Mara'
        },
        {
            _id: '9',
            title: 'Lake Turkana Adventure',
            location: 'Kenya',
            duration: '7 Days',
            difficulty: 'Moderate',
            price: 1550,
            rating: 4.7,
            reviewCount: 112,
            image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=400&fit=crop',
            description: 'Discover the Jade Sea'
        },
        {
            _id: '10',
            title: 'Ngorongoro Crater Safari',
            location: 'Tanzania',
            duration: '3 Days',
            difficulty: 'Easy',
            price: 1350,
            rating: 4.9,
            reviewCount: 321,
            image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&h=400&fit=crop',
            description: 'World\'s largest intact caldera'
        },
        {
            _id: '11',
            title: 'Nyungwe Forest Canopy',
            location: 'Rwanda',
            duration: '3 Days',
            difficulty: 'Easy',
            price: 890,
            rating: 4.7,
            reviewCount: 156,
            image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
            description: 'Canopy walk and primate tracking'
        },
        {
            _id: '12',
            title: 'Lake Victoria Islands',
            location: 'Uganda',
            duration: '5 Days',
            difficulty: 'Easy',
            price: 1100,
            rating: 4.6,
            reviewCount: 98,
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
            description: 'Island hopping adventure'
        }
    ] : tours;

    const filteredTours = sampleTours.filter(tour => {
        const matchesFilter = filter === 'all' || tour.difficulty.toLowerCase() === filter;
        const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tour.location.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="tours-page">
            <section className="tours-hero">
                <div className="tours-hero-bg"></div>
                <div className="container">
                    <h1>Adventure Tours</h1>
                    <p>Explore East Africa's most spectacular destinations</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="tours-controls">
                        <div className="search-box-tours">
                            <input
                                type="text"
                                placeholder="Search tours..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                All Tours
                            </button>
                            <button
                                className={`filter-btn ${filter === 'easy' ? 'active' : ''}`}
                                onClick={() => setFilter('easy')}
                            >
                                Easy
                            </button>
                            <button
                                className={`filter-btn ${filter === 'moderate' ? 'active' : ''}`}
                                onClick={() => setFilter('moderate')}
                            >
                                Moderate
                            </button>
                            <button
                                className={`filter-btn ${filter === 'challenging' ? 'active' : ''}`}
                                onClick={() => setFilter('challenging')}
                            >
                                Challenging
                            </button>
                            <button
                                className={`filter-btn ${filter === 'expert' ? 'active' : ''}`}
                                onClick={() => setFilter('expert')}
                            >
                                Expert
                            </button>
                        </div>
                    </div>

                    <div className="tours-grid">
                        {filteredTours.map(tour => (
                            <Link to={`/tours/${tour._id}`} key={tour._id} className="tour-card card">
                                <div
                                    className="tour-image-main"
                                    style={{ backgroundImage: `url(${tour.image})` }}
                                >
                                    <span className={`difficulty-badge ${tour.difficulty.toLowerCase()}`}>
                                        {tour.difficulty}
                                    </span>
                                </div>
                                <div className="tour-content-main">
                                    <h3>{tour.title}</h3>
                                    <p className="tour-location-main">📍 {tour.location}</p>
                                    <p className="tour-description-main">{tour.description}</p>
                                    <div className="tour-meta-main">
                                        <span>⏱️ {tour.duration}</span>
                                        <span>⭐ {tour.rating} ({tour.reviewCount})</span>
                                    </div>
                                    <div className="tour-footer-main">
                                        <div className="tour-price-main">
                                            <span className="price-label">From</span>
                                            <span className="price-amount">${tour.price}</span>
                                        </div>
                                        <button className="btn btn-primary btn-sm">View Details</button>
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

export default Tours;
