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
            amenities: ['Pool', 'Beach Access', 'WiFi', 'Kitchen'],
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop'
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
            amenities: ['Fireplace', 'Mountain View', 'WiFi', 'Parking'],
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'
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
            amenities: ['Lake View', 'Garden', 'WiFi', 'BBQ'],
            image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600&h=400&fit=crop'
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
            amenities: ['Safari Tours', 'Spa', 'Restaurant', 'WiFi'],
            image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop'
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
            amenities: ['WiFi', 'Parking', 'Kitchen', 'City View'],
            image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop'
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
            amenities: ['Pool', 'Garden', 'WiFi', 'Parking'],
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop'
        },
        {
            _id: '7',
            name: 'Lakeside Bungalow',
            type: 'bungalow',
            location: { city: 'Naivasha', country: 'Kenya' },
            rating: 4.7,
            reviewCount: 89,
            pricePerNight: 135,
            capacity: 4,
            bedrooms: 2,
            bathrooms: 2,
            amenities: ['Lake View', 'BBQ', 'WiFi', 'Kayaks'],
            image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop'
        },
        {
            _id: '8',
            name: 'Tropical Garden House',
            type: 'house',
            location: { city: 'Mombasa', country: 'Kenya' },
            rating: 4.6,
            reviewCount: 76,
            pricePerNight: 165,
            capacity: 6,
            bedrooms: 3,
            bathrooms: 2,
            amenities: ['Garden', 'Pool', 'WiFi', 'Kitchen'],
            image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&h=400&fit=crop'
        },
        {
            _id: '9',
            name: 'Modern Loft Apartment',
            type: 'apartment',
            location: { city: 'Nairobi', country: 'Kenya' },
            rating: 4.5,
            reviewCount: 112,
            pricePerNight: 95,
            capacity: 2,
            bedrooms: 1,
            bathrooms: 1,
            amenities: ['WiFi', 'Parking', 'Gym', 'City View'],
            image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&h=400&fit=crop'
        },
        {
            _id: '10',
            name: 'Hilltop Retreat Villa',
            type: 'villa',
            location: { city: 'Kigali', country: 'Rwanda' },
            rating: 4.9,
            reviewCount: 134,
            pricePerNight: 250,
            capacity: 8,
            bedrooms: 4,
            bathrooms: 3,
            amenities: ['Pool', 'City View', 'WiFi', 'Garden'],
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
        },
        {
            _id: '11',
            name: 'Beachfront Penthouse',
            type: 'penthouse',
            location: { city: 'Dar es Salaam', country: 'Tanzania' },
            rating: 4.8,
            reviewCount: 98,
            pricePerNight: 320,
            capacity: 4,
            bedrooms: 2,
            bathrooms: 2,
            amenities: ['Ocean View', 'WiFi', 'Balcony', 'Pool'],
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop'
        },
        {
            _id: '12',
            name: 'Forest Edge Cabin',
            type: 'cabin',
            location: { city: 'Nyeri', country: 'Kenya' },
            rating: 4.7,
            reviewCount: 67,
            pricePerNight: 110,
            capacity: 3,
            bedrooms: 1,
            bathrooms: 1,
            amenities: ['Forest View', 'Fireplace', 'WiFi', 'Hiking'],
            image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=600&h=400&fit=crop'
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
                                <div
                                    className="staycation-image"
                                    style={{ backgroundImage: `url(${stay.image})` }}
                                ></div>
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
