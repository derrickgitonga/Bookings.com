import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const [activeTab, setActiveTab] = useState('hotels');
    const [searchData, setSearchData] = useState({
        destination: '',
        checkIn: '',
        checkOut: '',
        guests: 1
    });

    const popularDestinations = [
        {
            name: 'Nairobi',
            country: 'Kenya',
            properties: 450,
            image: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=600&h=400&fit=crop'
        },
        {
            name: 'Kigali',
            country: 'Rwanda',
            properties: 180,
            image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop'
        },
        {
            name: 'Kampala',
            country: 'Uganda',
            properties: 220,
            image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&h=400&fit=crop'
        },
        {
            name: 'Zanzibar',
            country: 'Tanzania',
            properties: 320,
            image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&h=400&fit=crop'
        },
        {
            name: 'Addis Ababa',
            country: 'Ethiopia',
            properties: 290,
            image: 'https://images.unsplash.com/photo-1563012443-395620e51ba1?w=600&h=400&fit=crop'
        },
        {
            name: 'Mombasa',
            country: 'Kenya',
            properties: 210,
            image: 'https://images.unsplash.com/photo-1590074072823-9890a7dab99c?w=600&h=400&fit=crop'
        }
    ];

    const features = [
        {
            icon: '💰',
            title: 'Best Price Guarantee',
            description: 'Find a lower price? We will refund the difference'
        },
        {
            icon: '🔒',
            title: 'Secure Booking',
            description: 'Your data is protected with 256-bit SSL encryption'
        },
        {
            icon: '📞',
            title: '24/7 Support',
            description: 'Get help anytime, anywhere with our dedicated team'
        },
        {
            icon: '⭐',
            title: 'Verified Reviews',
            description: 'Read honest reviews from real travelers'
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        if (activeTab === 'hotels') {
            window.location.href = '/hotels';
        } else if (activeTab === 'flights') {
            window.location.href = '/flights';
        } else if (activeTab === 'staycations') {
            window.location.href = '/staycations';
        } else if (activeTab === 'tours') {
            window.location.href = '/tours';
        }
    };

    return (
        <div className="home">
            <section className="hero-search">
                <div className="hero-bg"></div>
                <div className="hero-overlay"></div>
                <div className="container hero-container">
                    <h1 className="hero-title">Find your next adventure</h1>
                    <p className="hero-subtitle">
                        Search hotels, flights, tours, and vacation rentals for your next trip
                    </p>

                    <div className="search-box">
                        <div className="search-tabs">
                            <button
                                className={`search-tab ${activeTab === 'hotels' ? 'active' : ''}`}
                                onClick={() => setActiveTab('hotels')}
                            >
                                🏨 Hotels
                            </button>
                            <button
                                className={`search-tab ${activeTab === 'flights' ? 'active' : ''}`}
                                onClick={() => setActiveTab('flights')}
                            >
                                ✈️ Flights
                            </button>
                            <button
                                className={`search-tab ${activeTab === 'staycations' ? 'active' : ''}`}
                                onClick={() => setActiveTab('staycations')}
                            >
                                🏡 Staycations
                            </button>
                            <button
                                className={`search-tab ${activeTab === 'tours' ? 'active' : ''}`}
                                onClick={() => setActiveTab('tours')}
                            >
                                🏔️ Tours
                            </button>
                        </div>

                        <form className="search-form-main" onSubmit={handleSearch}>
                            <div className="search-inputs-main">
                                <div className="search-field">
                                    <label>Destination</label>
                                    <input
                                        type="text"
                                        placeholder="Where are you going?"
                                        value={searchData.destination}
                                        onChange={(e) => setSearchData({ ...searchData, destination: e.target.value })}
                                    />
                                </div>
                                <div className="search-field">
                                    <label>Check-in</label>
                                    <input
                                        type="date"
                                        value={searchData.checkIn}
                                        onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                                    />
                                </div>
                                <div className="search-field">
                                    <label>Check-out</label>
                                    <input
                                        type="date"
                                        value={searchData.checkOut}
                                        onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                                    />
                                </div>
                                <div className="search-field">
                                    <label>Guests</label>
                                    <select
                                        value={searchData.guests}
                                        onChange={(e) => setSearchData({ ...searchData, guests: e.target.value })}
                                    >
                                        <option value="1">1 adult</option>
                                        <option value="2">2 adults</option>
                                        <option value="3">3 adults</option>
                                        <option value="4">4+ adults</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="btn btn-accent btn-lg search-btn-main">
                                Search
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="section popular-section">
                <div className="container">
                    <h2 className="section-title">Popular Destinations</h2>
                    <div className="destinations-grid-home">
                        {popularDestinations.map((dest, index) => (
                            <Link to="/hotels" key={index} className="destination-card-home">
                                <div
                                    className="destination-image-home"
                                    style={{ backgroundImage: `url(${dest.image})` }}
                                ></div>
                                <div className="destination-info-home">
                                    <h3>{dest.name}</h3>
                                    <p>{dest.country}</p>
                                    <span className="property-count">{dest.properties} properties</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section features-section-home">
                <div className="container">
                    <h2 className="section-title">Why book with us?</h2>
                    <div className="grid grid-4">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card-home">
                                <div className="feature-icon-home">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section-home">
                <div className="container">
                    <div className="cta-content-home">
                        <h2>Get the best deals and tips delivered straight to your inbox</h2>
                        <p>Subscribe to our newsletter and never miss a deal</p>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email address" />
                            <button type="submit" className="btn btn-primary btn-lg">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
