import { useState } from 'react';
import './Flights.css';

const Flights = () => {
    const [searchQuery, setSearchQuery] = useState({
        from: '',
        to: '',
        departDate: '',
        returnDate: '',
        passengers: 1,
        class: 'economy'
    });

    const sampleFlights = [
        {
            _id: '1',
            airline: 'Kenya Airways',
            flightNumber: 'KQ101',
            departure: { city: 'Nairobi', airport: 'JKIA', time: '10:00 AM' },
            arrival: { city: 'Kigali', airport: 'KGL', time: '12:30 PM' },
            duration: '2h 30m',
            price: { economy: 250, business: 580 },
            stops: 0
        },
        {
            _id: '2',
            airline: 'RwandAir',
            flightNumber: 'WB205',
            departure: { city: 'Kigali', airport: 'KGL', time: '14:00 PM' },
            arrival: { city: 'Kampala', airport: 'EBB', time: '15:45 PM' },
            duration: '1h 45m',
            price: { economy: 180, business: 450 },
            stops: 0
        },
        {
            _id: '3',
            airline: 'Ethiopian Airlines',
            flightNumber: 'ET308',
            departure: { city: 'Addis Ababa', airport: 'ADD', time: '08:30 AM' },
            arrival: { city: 'Nairobi', airport: 'JKIA', time: '11:15 AM' },
            duration: '2h 45m',
            price: { economy: 300, business: 650 },
            stops: 0
        },
        {
            _id: '4',
            airline: 'Precision Air',
            flightNumber: 'PW412',
            departure: { city: 'Dar es Salaam', airport: 'DAR', time: '16:00 PM' },
            arrival: { city: 'Zanzibar', airport: 'ZNZ', time: '17:10 PM' },
            duration: '1h 10m',
            price: { economy: 120, business: 280 },
            stops: 0
        }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
    };

    return (
        <div className="flights-page">
            <section className="search-section">
                <div className="container">
                    <h1 className="search-title">Find Your Flight</h1>
                    <form className="search-form" onSubmit={handleSearch}>
                        <div className="search-inputs">
                            <div className="search-input-group">
                                <label>✈️ From</label>
                                <input
                                    type="text"
                                    placeholder="Departure city"
                                    value={searchQuery.from}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, from: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>🛬 To</label>
                                <input
                                    type="text"
                                    placeholder="Arrival city"
                                    value={searchQuery.to}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, to: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>📅 Departure</label>
                                <input
                                    type="date"
                                    value={searchQuery.departDate}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, departDate: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>📅 Return</label>
                                <input
                                    type="date"
                                    value={searchQuery.returnDate}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, returnDate: e.target.value })}
                                />
                            </div>
                            <div className="search-input-group">
                                <label>👥 Passengers</label>
                                <select
                                    value={searchQuery.passengers}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, passengers: e.target.value })}
                                >
                                    <option value="1">1 Passenger</option>
                                    <option value="2">2 Passengers</option>
                                    <option value="3">3 Passengers</option>
                                    <option value="4">4+ Passengers</option>
                                </select>
                            </div>
                            <div className="search-input-group">
                                <label>💺 Class</label>
                                <select
                                    value={searchQuery.class}
                                    onChange={(e) => setSearchQuery({ ...searchQuery, class: e.target.value })}
                                >
                                    <option value="economy">Economy</option>
                                    <option value="business">Business</option>
                                    <option value="first">First Class</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-search">
                            Search Flights
                        </button>
                    </form>
                </div>
            </section>

            <section className="section results-section">
                <div className="container">
                    <div className="results-header">
                        <h2>{sampleFlights.length} Flights Found</h2>
                        <select className="sort-select">
                            <option>Sort by: Recommended</option>
                            <option>Price: Low to High</option>
                            <option>Duration: Shortest First</option>
                            <option>Departure: Earliest First</option>
                        </select>
                    </div>

                    <div className="flights-list">
                        {sampleFlights.map(flight => (
                            <div key={flight._id} className="flight-card">
                                <div className="flight-header">
                                    <div className="airline-info">
                                        <div className="airline-logo"></div>
                                        <div>
                                            <h3 className="airline-name">{flight.airline}</h3>
                                            <p className="flight-number">{flight.flightNumber}</p>
                                        </div>
                                    </div>
                                    <div className="stops-badge">
                                        {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
                                    </div>
                                </div>

                                <div className="flight-route">
                                    <div className="flight-point">
                                        <div className="flight-time">{flight.departure.time}</div>
                                        <div className="flight-airport">{flight.departure.airport}</div>
                                        <div className="flight-city">{flight.departure.city}</div>
                                    </div>
                                    <div className="flight-duration">
                                        <div className="duration-line">
                                            <div className="duration-dot"></div>
                                            <div className="duration-bar"></div>
                                            <div className="duration-dot"></div>
                                        </div>
                                        <div className="duration-time">{flight.duration}</div>
                                    </div>
                                    <div className="flight-point">
                                        <div className="flight-time">{flight.arrival.time}</div>
                                        <div className="flight-airport">{flight.arrival.airport}</div>
                                        <div className="flight-city">{flight.arrival.city}</div>
                                    </div>
                                </div>

                                <div className="flight-footer">
                                    <div className="flight-price">
                                        <span className="price-label">From</span>
                                        <span className="price-amount">${flight.price[searchQuery.class]}</span>
                                        <span className="price-period">/person</span>
                                    </div>
                                    <button className="btn btn-primary">Select Flight</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Flights;
