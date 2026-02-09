import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroSlides = [
        {
            title: "Discover East Africa's Hidden Trails",
            subtitle: "Embark on unforgettable adventures through breathtaking landscapes",
            cta: "Book Your Adventure",
            bgGradient: "linear-gradient(135deg, #2d5016, #5d7c4a)"
        },
        {
            title: "Conquer Majestic Peaks",
            subtitle: "Challenge yourself on Africa's most iconic mountain ranges",
            cta: "Explore Mountain Tours",
            bgGradient: "linear-gradient(135deg, #4a7c9e, #2c5f7e)"
        },
        {
            title: "Experience Authentic Culture",
            subtitle: "Connect with local communities and immerse in rich traditions",
            cta: "View Cultural Trips",
            bgGradient: "linear-gradient(135deg, #6b4423, #c9a876)"
        },
        {
            title: "Trek Through Wild Landscapes",
            subtitle: "Witness stunning wildlife and pristine natural wonders",
            cta: "Start Your Journey",
            bgGradient: "linear-gradient(135deg, #2d5016, #4a7c9e)"
        },
        {
            title: "Join Our Adventure Community",
            subtitle: "Connect with fellow explorers and create lasting memories",
            cta: "Explore Tours",
            bgGradient: "linear-gradient(135deg, #5d7c4a, #6b4423)"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    };

    const tours = [
        {
            title: "Mount Kilimanjaro",
            location: "Tanzania",
            description: "Summit Africa's highest peak and stand on top of the continent",
            duration: "7 Days",
            difficulty: "Challenging"
        },
        {
            title: "Rwenzori Mountains",
            location: "Uganda",
            description: "Explore the mystical Mountains of the Moon with stunning glaciers",
            duration: "9 Days",
            difficulty: "Expert"
        },
        {
            title: "Mount Kenya Circuit",
            location: "Kenya",
            description: "Trek through diverse ecosystems and pristine alpine lakes",
            duration: "5 Days",
            difficulty: "Moderate"
        },
        {
            title: "Simien Mountains",
            location: "Ethiopia",
            description: "Discover dramatic landscapes and unique wildlife encounters",
            duration: "6 Days",
            difficulty: "Moderate"
        },
        {
            title: "Virunga Volcanoes",
            location: "Rwanda",
            description: "Trek volcanic peaks and encounter mountain gorillas",
            duration: "4 Days",
            difficulty: "Moderate"
        },
        {
            title: "Bale Mountains",
            location: "Ethiopia",
            description: "Experience rare wildlife in Africa's largest afro-alpine habitat",
            duration: "5 Days",
            difficulty: "Easy"
        }
    ];

    const values = [
        {
            icon: "🎯",
            title: "Experienced Guides",
            description: "Our certified guides have years of expertise and local knowledge to ensure your safety and enjoyment"
        },
        {
            icon: "🛡️",
            title: "Safety First",
            description: "We maintain the highest safety standards with 7:1 ratio and paramedics on every expedition"
        },
        {
            icon: "👥",
            title: "Small Groups",
            description: "Intimate group sizes for personalized attention and minimal environmental impact"
        },
        {
            icon: "🌿",
            title: "Eco-Friendly",
            description: "Committed to sustainable tourism and preserving the natural beauty of our destinations"
        }
    ];

    const testimonials = [
        {
            name: "Sarah Mitchell",
            location: "United States",
            text: "The Kilimanjaro trek was the adventure of a lifetime! The guides were amazing and the views were absolutely breathtaking. Highly recommend Mamba Hikers!",
            rating: 5
        },
        {
            name: "James O'Brien",
            location: "Ireland",
            text: "Professional, safe, and incredibly well-organized. The cultural experiences were just as memorable as the hiking. Can't wait to book my next adventure!",
            rating: 5
        },
        {
            name: "Priya Sharma",
            location: "India",
            text: "Outstanding service from start to finish. The small group size made it feel personal and the eco-friendly approach aligned perfectly with my values.",
            rating: 5
        }
    ];

    const stats = [
        { value: "5000+", label: "Happy Adventurers" },
        { value: "50+", label: "Destinations" },
        { value: "15+", label: "Years Experience" },
        { value: "98%", label: "Satisfaction Rate" }
    ];

    return (
        <div className="home">
            <section className="hero-carousel">
                <div className="slides-container">
                    {heroSlides.map((slide, index) => (
                        <div
                            key={index}
                            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                            style={{ background: slide.bgGradient }}
                        >
                            <div className="hero-overlay"></div>
                            <div className="container hero-content">
                                <h1 className="hero-title">{slide.title}</h1>
                                <p className="hero-subtitle">{slide.subtitle}</p>
                                <div className="hero-actions">
                                    <Link to="/tours" className="btn btn-primary btn-lg">
                                        {slide.cta}
                                    </Link>
                                    <Link to="/contact" className="btn btn-outline btn-lg">
                                        Contact Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="carousel-control prev" onClick={prevSlide}>
                    ‹
                </button>
                <button className="carousel-control next" onClick={nextSlide}>
                    ›
                </button>

                <div className="carousel-indicators">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        />
                    ))}
                </div>
            </section>

            <section className="section about-section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content">
                            <h2 className="about-title">Welcome to Mamba Hikers</h2>
                            <p className="about-text">
                                For over 15years, we've been leading adventurers through East Africa's most spectacular
                                landscapes. Our passion for the outdoors and commitment to sustainable tourism drives
                                everything we do.
                            </p>
                            <p className="about-text">
                                We believe in creating transformative experiences that connect people with nature while
                                respecting local communities and preserving the environment for future generations.
                            </p>
                            <div className="stats-grid">
                                {stats.map((stat, index) => (
                                    <div key={index} className="stat-item">
                                        <div className="stat-value">{stat.value}</div>
                                        <div className="stat-label">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="about-image">
                            <div className="image-placeholder"></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section tours-section">
                <div className="container">
                    <h2 className="section-title">Featured Destinations</h2>
                    <p className="section-subtitle">
                        Explore our handpicked selection of East Africa's most spectacular hiking adventures
                    </p>
                    <div className="tours-grid">
                        {tours.map((tour, index) => (
                            <Link to="/tours" key={index} className="tour-card card">
                                <div className="tour-image"></div>
                                <div className="tour-content">
                                    <h3 className="tour-title">{tour.title}</h3>
                                    <p className="tour-location">📍 {tour.location}</p>
                                    <p className="tour-description">{tour.description}</p>
                                    <div className="tour-meta">
                                        <span className="tour-duration">⏱️ {tour.duration}</span>
                                        <span className={`tour-difficulty ${tour.difficulty.toLowerCase()}`}>
                                            {tour.difficulty}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section values-section">
                <div className="container">
                    <h2 className="section-title">Why Choose Mamba Hikers</h2>
                    <p className="section-subtitle">
                        We're committed to providing exceptional experiences with the highest standards
                    </p>
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-icon">{value.icon}</div>
                                <h3 className="value-title">{value.title}</h3>
                                <p className="value-description">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section testimonials-section">
                <div className="container">
                    <h2 className="section-title">What Our Adventurers Say</h2>
                    <p className="section-subtitle">
                        Don't just take our word for it - hear from those who've experienced the adventure
                    </p>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="testimonial-card card">
                                <div className="testimonial-stars">
                                    {'⭐'.repeat(testimonial.rating)}
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar"></div>
                                    <div className="author-info">
                                        <p className="author-name">{testimonial.name}</p>
                                        <p className="author-location">{testimonial.location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <h2 className="cta-title">Ready to Start Your Adventure?</h2>
                    <p className="cta-subtitle">
                        Join thousands of adventurers who have discovered the magic of East Africa with us
                    </p>
                    <div className="cta-actions">
                        <Link to="/tours" className="btn btn-primary btn-lg">
                            Explore All Tours
                        </Link>
                        <Link to="/contact" className="btn btn-accent btn-lg">
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
