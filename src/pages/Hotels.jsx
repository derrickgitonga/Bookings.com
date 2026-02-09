import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Hotels.css';

const Hotels = () => {
    const [hotels, setHotels] = useState([]);
    const [searchQuery, setSearchQuery] = useState({
        city: '',
        checkIn: '',
        checkOut: '',
        guests: 1
    });
    const [filters, setFilters] = useState({
        minPrice: '',
        maxPrice: '',
        rating: ''
    });

    useEffect(() => {
        fetchHotels();
    }, []);

    const fetchHotels = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/hotels');
            const data = await response.json();
            setHotels(data);
        } catch (error) {
            console.error('Error fetching hotels:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchHotels();
    };

    const sampleHotels = hotels.length === 0 ? [
        {
            _id: '1',
            name: 'Serena Hotel Nairobi',
            location: { city: 'Nairobi', country: 'Kenya' },
            rating: 4.5,
            reviewCount: 245,
            pricePerNight: 150,
            amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop'
        },
        {
            _id: '2',
            name: 'Kigali Marriott Hotel',
            location: { city: 'Kigali', country: 'Rwanda' },
            rating: 4.8,
            reviewCount: 189,
            pricePerNight: 180,
            amenities: ['WiFi', 'Gym', 'Restaurant', 'Bar'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop'
        },
        {
            _id: '3',
            name: 'Lake Victoria Hotel',
            location: { city: 'Kampala', country: 'Uganda' },
            rating: 4.3,
            reviewCount: 156,
            pricePerNight: 120,
            amenities: ['WiFi', 'Pool', 'Restaurant'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop'
        },
        {
            _id: '4',
            name: 'Zanzibar Beach Resort',
            location: { city: 'Zanzibar', country: 'Tanzania' },
            rating: 4.7,
            reviewCount: 312,
            pricePerNight: 200,
            amenities: ['WiFi', 'Beach', 'Pool', 'Spa', 'Restaurant'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop'
        },
        {
            _id: '5',
            name: 'Addis Sheraton Hotel',
            location: { city: 'Addis Ababa', country: 'Ethiopia' },
            rating: 4.4,
            reviewCount: 198,
            pricePerNight: 140,
            amenities: ['WiFi', 'Gym', 'Pool', 'Restaurant'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop'
        },
        {
            _id: '6',
            name: 'Mombasa Beach Hotel',
            location: { city: 'Mombasa', country: 'Kenya' },
            rating: 4.6,
            reviewCount: 224,
            pricePerNight: 165,
            amenities: ['WiFi', 'Beach', 'Pool', 'Restaurant'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop'
        },
        {
            _id: '7',
            name: 'Radisson Blu Nairobi',
            location: { city: 'Nairobi', country: 'Kenya' },
            rating: 4.6,
            reviewCount: 178,
            pricePerNight: 160,
            amenities: ['WiFi', 'Gym', 'Pool', 'Restaurant', 'Bar'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop'
        },
        {
            _id: '8',
            name: 'Kilimanjaro Crane Hotel',
            location: { city: 'Dar es Salaam', country: 'Tanzania' },
            rating: 4.5,
            reviewCount: 192,
            pricePerNight: 135,
            amenities: ['WiFi', 'Pool', 'Restaurant', 'Spa'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&h=400&fit=crop'
        },
        {
            _id: '9',
            name: 'Kampala Serena Hotel',
            location: { city: 'Kampala', country: 'Uganda' },
            rating: 4.7,
            reviewCount: 213,
            pricePerNight: 155,
            amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop'
        },
        {
            _id: '10',
            name: 'Kigali Serena Hotel',
            location: { city: 'Kigali', country: 'Rwanda' },
            rating: 4.8,
            reviewCount: 165,
            pricePerNight: 175,
            amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop'
        },
        {
            _id: '11',
            name: 'Arusha Coffee Lodge',
            location: { city: 'Arusha', country: 'Tanzania' },
            rating: 4.9,
            reviewCount: 287,
            pricePerNight: 220,
            amenities: ['WiFi', 'Restaurant', 'Garden', 'Bar'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&h=400&fit=crop'
        },
        {
            _id: '12',
            name: 'Hilton Addis Ababa',
            location: { city: 'Addis Ababa', country: 'Ethiopia' },
            rating: 4.5,
            reviewCount: 234,
            pricePerNight: 165,
            amenities: ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1495365200479-c4ed1d35e1aa?w=600&h=400&fit=crop'
        },
        {
            _id: '13',
            name: 'Diani Reef Beach Resort',
            location: { city: 'Diani Beach', country: 'Kenya' },
            rating: 4.7,
            reviewCount: 298,
            pricePerNight: 190,
            amenities: ['Beach', 'Pool', 'WiFi', 'Spa', 'Restaurant'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=600&h=400&fit=crop'
        },
        {
            _id: '14',
            name: 'Lake Kivu Serena',
            location: { city: 'Gisenyi', country: 'Rwanda' },
            rating: 4.8,
            reviewCount: 176,
            pricePerNight: 185,
            amenities: ['Lake View', 'Pool', 'WiFi', 'Restaurant'],
            featured: true,
            image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop'
        },
        {
            _id: '15',
            name: 'Protea Hotel Kampala',
            location: { city: 'Kampala', country: 'Uganda' },
            rating: 4.4,
            reviewCount: 145,
            pricePerNight: 110,
            amenities: ['WiFi', 'Pool', 'Restaurant', 'Bar'],
            featured: false,
            image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop'
        }
    ] : hotels;

    return (
        <div className="hotels-page">
            <section className="search-section">
                <div className="container">
                    <h1 className="search-title">Find Your Perfect Stay</h1>
                    <form className="search-form" onSubmit={handleSearch}>
                        <div className="search-inputs">
                            <div className="search-input-group">
                                <label>📍 Destination</label>
                                <input
                                    type="text"
                                    placeholder="Where are you going?"
                                    value={searchQuery.city}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, city: e.target.value })}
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
                                    <option value="3">3 Guests</option>
                                    <option value="4">4+ Guests</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-search">
                            Search Hotels
                        </button>
                    </form>
                </div>
            </section>

            <section className="section results-section">
                <div className="container">
                    <div className="results-layout">
                        <aside className="filters-sidebar">
                            <h3>Filter Results</h3>
                            <div className="filter-group">
                                <h4>Price Range</h4>
                                <input
                                    type="number"
                                    placeholder="Min Price"
                                    value={filters.minPrice}
                                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Max Price"
                                    value={filters.maxPrice}
                                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                                />
                            </div>
                            <div className="filter-group">
                                <h4>Star Rating</h4>
                                {[5, 4, 3].map(rating => (
                                    <label key={rating} className="filter-checkbox">
                                        <input type="checkbox" />
                                        <span>{'⭐'.repeat(rating)} & up</span>
                                    </label>
                                ))}
                            </div>
                            <div className="filter-group">
                                <h4>Amenities</h4>
                                {['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym'].map(amenity => (
                                    <label key={amenity} className="filter-checkbox">
                                        <input type="checkbox" />
                                        <span>{amenity}</span>
                                    </label>
                                ))}
                            </div>
                        </aside>

                        <div className="hotels-results">
                            <div className="results-header">
                                <h2>{sampleHotels.length} Hotels Found</h2>
                                <select className="sort-select">
                                    <option>Sort by: Recommended</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Rating: High to Low</option>
                                </select>
                            </div>

                            <div className="hotels-list">
                                {sampleHotels.map(hotel => (
                                    <Link to={`/hotels/${hotel._id}`} key={hotel._id} className="hotel-card">
                                        <div
                                            className="hotel-image"
                                            style={{ backgroundImage: `url(${hotel.image})` }}
                                        ></div>
                                        <div className="hotel-details">
                                            <div className="hotel-header">
                                                <div>
                                                    <h3 className="hotel-name">{hotel.name}</h3>
                                                    <p className="hotel-location">
                                                        📍 {hotel.location.city}, {hotel.location.country}
                                                    </p>
                                                </div>
                                                <div className="hotel-rating">
                                                    <div className="rating-badge">{hotel.rating}</div>
                                                    <span className="rating-text">Excellent</span>
                                                    <span className="review-count">{hotel.reviewCount} reviews</span>
                                                </div>
                                            </div>
                                            <div className="hotel-amenities">
                                                {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                                                    <span key={idx} className="amenity-badge">{amenity}</span>
                                                ))}
                                            </div>
                                            <div className="hotel-footer">
                                                <div className="hotel-price">
                                                    <span className="price-label">From</span>
                                                    <span className="price-amount">${hotel.pricePerNight}</span>
                                                    <span className="price-period">/night</span>
                                                </div>
                                                <button className="btn btn-primary">View Availability</button>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hotels;
