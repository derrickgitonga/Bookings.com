import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Staycations.css';

const Staycations = () => {
    const [searchQuery, setSearchQuery] = useState({
        location: '',
        checkIn: '',
        checkOut: '',
        guests: 1
    });

    const sampleStaycations = [
        {
            _id: '1',
            name: 'Luxury Beach Villa',
            type: 'villa',
            location: { city: 'Zanzibar', country: 'Tanzania' },
            rating: 4.9,
            reviewCount: 87,
            pricePerNight: 280,
            capacity: 6,
            bedrooms: 3,
            bathrooms: 2,
            amenities: ['Pool', 'Beach Access', 'WiFi', 'Kitchen']
        },
        {
            _id: '2',
            name: 'Mountain Cabin Retreat',
            type: 'cabin',
            location: { city: 'Nanyuki', country: 'Kenya' },
            rating: 4.7,
            reviewCount: 64,
            pricePerNight: 150,
            capacity: 4,
            bedrooms: 2,
            bathrooms: 1,
            amenities: ['Fireplace', 'Mountain View', 'WiFi', 'Parking']
        },
        {
            _id: '3',
            name: 'Lake View Cottage',
            type: 'cottage',
            location: { city: 'Kigali', country: 'Rwanda' },
            rating: 4.8,
            reviewCount: 92,
            pricePerNight: 120,
            capacity: 4,
            bedrooms: 2,
            bathrooms: 2,
            amenities: ['Lake View', 'Garden', 'WiFi', 'BBQ']
        },
        {
            _id: '4',
            name: 'Safari Resort Suite',
            type: 'resort',
            location: { city: 'Maasai Mara', country: 'Kenya' },
            rating: 5.0,
            reviewCount: 156,
            pricePerNight: 450,
            capacity: 2,
            bedrooms: 1,
            bathrooms: 1,
            amenities: ['Safari Tours', 'Spa', 'Restaurant', 'WiFi']
        },
        {
            _id: '5',
            name: 'City Center Apartment',
            type: 'apartment',
            location: { city: 'Kampala', country: 'Uganda' },
            rating: 4.6,
            reviewCount: 73,
            pricePerNight: 85,
            capacity: 3,
            bedrooms: 1,
            bathrooms: 1,
            amenities: ['WiFi', 'Parking', 'Kitchen', 'City View']
        },
        {
            _id: '6',
            name: 'Countryside Villa',
            type: 'villa',
            location: { city: 'Arusha', country: 'Tanzania' },
            rating: 4.8,
            reviewCount: 104,
            pricePerNight: 220,
            capacity: 8,
            bedrooms: 4,
            bathrooms: 3,
            amenities: ['Pool', 'Garden', 'WiFi', 'Parking']
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
    };

    return (
        <div className="staycations-page">
            <section className="search-section">
                <div className="container">
                    <h1 className="search-title">Discover Unique Staycations</h1>
                    <form className="search-form" onSubmit={handleSearch}>
                        <div className="search-inputs">
                            <div className="search-input-group">
                                <label>📍 Location</label>
                                <input
                                    type="text"
                                    placeholder="Where do you want to stay?"
                                    value={searchQuery.location}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, location: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>📅 Check-in</label>
                                <input
                                    type="date"
                                    value={searchQuery.checkIn}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, checkIn: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>📅 Check-out</label>
                                <input
                                    type="date"
                                    value={searchQuery.checkOut}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, checkOut: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>👥 Guests</label>
                                <select
                                    value={searchQuery.guests}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, guests: e.target.value })}
                                >
                                    <option value="1">1 Guest</option>
                                    <option value="2">2 Guests</option>
                                    <option value="4">4 Guests</option>
                                    <option value="6">6+ Guests</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-search">
                            Search Staycations
                        </button>
                    </form>
                </div>
            </section>

            <section className="section results-section">
                <div className="container">
                    <div className="results-header">
                        <h2>{sampleStaycations.length} Properties Found</h2>
                        <select className="sort-select">
                            <option>Sort by: Recommended</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Rating: High to Low</option>
                        </select>
                    </div>

                    <div className="staycations-grid">
                        {sampleStaycations.map(stay => (
                            <Link to={`/staycations/${stay._id}`} key={stay._id} className="staycation-card">
                                <div className="staycation-image"></div>
                                <div className="staycation-content">
                                    <div className="staycation-header">
                                        <span className="property-type">{stay.type}</span>
                                        <div className="rating-badge">{stay.rating} ⭐</div>
                                    </div>
                                    <h3 className="staycation-name">{stay.name}</h3>
                                    <p className="staycation-location">
                                        📍 {stay.location.city}, {stay.location.country}
                                    </p>
                                    <div className="staycation-details">
                                        <span>🛏️ {stay.bedrooms} beds</span>
                                        <span>🚿 {stay.bathrooms} baths</span>
                                        <span>👥 {stay.capacity} guests</span>
                                    </div>
                                    <div className="staycation-amenities">
                                        {stay.amenities.slice(0, 3).map((amenity, idx) => (
                                            <span key={idx}>{amenity}</span>
                                        ))}
                                    </div>
                                    <div className="staycation-footer">
                                        <div className="staycation-price">
                                            <span className="price-amount">${stay.pricePerNight}</span>
                                            <span className="price-period">/night</span>
                                        </div>
                                        <span className="review-count">{stay.reviewCount} reviews</span>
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

export default Staycations;
