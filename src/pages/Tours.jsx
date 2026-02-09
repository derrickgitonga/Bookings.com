import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Tours.css';

const Tours = () => {
    const [tours, setTours] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const mockTours = [
            {
                _id: '1',
                title: 'Mount Kilimanjaro Summit',
                location: 'Tanzania',
                duration: '7 Days',
                difficulty: 'Challenging',
                price: 2500,
                images: ['mountain1.jpg'],
                description: 'Conquer Africa\'s highest peak with our expert guides',
                rating: 4.9,
                reviewCount: 156,
                featured: true
            },
            {
                _id: '2',
                title: 'Rwenzori Mountains Trek',
                location: 'Uganda',
                duration: '9 Days',
                difficulty: 'Expert',
                price: 3200,
                images: ['mountain2.jpg'],
                description: 'Experience the mystical Mountains of the Moon',
                rating: 4.8,
                reviewCount: 98,
                featured: true
            },
            {
                _id: '3',
                title: 'Great Rift Valley Hike',
                location: 'Kenya',
                duration: '3 Days',
                difficulty: 'Moderate',
                price: 650,
                images: ['valley.jpg'],
                description: 'Explore the geological wonder of East Africa',
                rating: 4.7,
                reviewCount: 203,
                featured: false
            },
            {
                _id: '4',
                title: 'Aberdare Ranges Explorer',
                location: 'Kenya',
                duration: '4 Days',
                difficulty: 'Moderate',
                price: 890,
                images: ['forest.jpg'],
                description: 'Trek through pristine montane forests and waterfalls',
                rating: 4.8,
                reviewCount: 134,
                featured: false
            },
            {
                _id: '5',
                title: 'Mount Kenya Circuit',
                location: 'Kenya',
                duration: '6 Days',
                difficulty: 'Challenging',
                price: 1850,
                images: ['kenya.jpg'],
                description: 'Circle the second-highest mountain in Africa',
                rating: 4.9,
                reviewCount: 187,
                featured: true
            },
            {
                _id: '6',
                title: 'Mau Forest Adventure',
                location: 'Kenya',
                duration: '2 Days',
                difficulty: 'Easy',
                price: 420,
                images: ['forest2.jpg'],
                description: 'Family-friendly nature walk through indigenous forest',
                rating: 4.6,
                reviewCount: 89,
                featured: false
            }
        ];
        setTours(mockTours);
        setLoading(false);
    }, []);

    const filteredTours = filter === 'all'
        ? tours
        : tours.filter(tour => tour.difficulty.toLowerCase() === filter.toLowerCase());

    const getDifficultyColor = (difficulty) => {
        const colors = {
            'Easy': 'success',
            'Moderate': 'warning',
            'Challenging': 'accent',
            'Expert': 'primary'
        };
        return colors[difficulty] || 'primary';
    };

    if (loading) {
        return (
            <div className="tours-page">
                <div className="container">
                    <div className="loading">Loading amazing adventures...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="tours-page">
            <section className="page-hero">
                <div className="overlay"></div>
                <div className="container page-hero-content">
                    <h1 className="page-title">Discover Epic Tours</h1>
                    <p className="page-subtitle">
                        Embark on unforgettable journeys across East Africa's most stunning landscapes
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="filter-bar">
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

                    <div className="grid grid-3 tours-grid">
                        {filteredTours.map((tour) => (
                            <Link to={`/tours/${tour._id}`} key={tour._id} className="tour-card card">
                                <div className="tour-image-wrapper">
                                    <div className="tour-card-image"></div>
                                    {tour.featured && (
                                        <div className="featured-badge">
                                            <span>⭐ Featured</span>
                                        </div>
                                    )}
                                    <div className={`difficulty-badge badge-${getDifficultyColor(tour.difficulty)}`}>
                                        {tour.difficulty}
                                    </div>
                                </div>
                                <div className="card-content">
                                    <h3 className="tour-title">{tour.title}</h3>
                                    <div className="tour-meta">
                                        <span className="tour-location">📍 {tour.location}</span>
                                        <span className="tour-duration">🕐 {tour.duration}</span>
                                    </div>
                                    <p className="tour-description">{tour.description}</p>
                                    <div className="tour-footer">
                                        <div className="tour-rating">
                                            <span className="rating-stars">⭐ {tour.rating}</span>
                                            <span className="rating-count">({tour.reviewCount})</span>
                                        </div>
                                        <div className="tour-price">
                                            <span className="price-from">from</span>
                                            <span className="price-amount">${tour.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredTours.length === 0 && (
                        <div className="no-results">
                            <h3>No tours found</h3>
                            <p>Try adjusting your filters to see more options</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Tours;
