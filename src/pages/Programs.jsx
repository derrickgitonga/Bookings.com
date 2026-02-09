import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Programs.css';

const Programs = () => {
    const [programs, setPrograms] = useState([]);

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/programs');
            const data = await response.json();
            setPrograms(data);
        } catch (error) {
            console.error('Error fetching programs:', error);
        }
    };

    const samplePrograms = programs.length === 0 ? [
        {
            _id: '1',
            title: 'Beginner Hiking Fundamentals',
            duration: '4 Weeks',
            level: 'Beginner',
            price: 350,
            spots: 15,
            image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop',
            description: 'Learn essential hiking skills and techniques'
        },
        {
            _id: '2',
            title: 'Advanced Mountain Training',
            duration: '6 Weeks',
            level: 'Advanced',
            price: 650,
            spots: 10,
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
            description: 'Master technical mountain skills'
        },
        {
            _id: '3',
            title: 'Wilderness Navigation',
            duration: '3 Weeks',
            level: 'Intermediate',
            price: 450,
            spots: 12,
            image: 'https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=600&h=400&fit=crop',
            description: 'Expert map reading and compass skills'
        },
        {
            _id: '4',
            title: 'Altitude Acclimatization',
            duration: '5 Weeks',
            level: 'Advanced',
            price: 550,
            spots: 8,
            image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600&h=400&fit=crop',
            description: 'Prepare for high-altitude expeditions'
        },
        {
            _id: '5',
            title: 'Wilderness First Aid',
            duration: '2 Weeks',
            level: 'All Levels',
            price: 280,
            spots: 20,
            image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
            description: 'Emergency medical training for outdoor adventures'
        },
        {
            _id: '6',
            title: 'Rock Climbing Basics',
            duration: '4 Weeks',
            level: 'Beginner',
            price: 420,
            spots: 10,
            image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=600&h=400&fit=crop',
            description: 'Introduction to rock climbing techniques'
        },
        {
            _id: '7',
            title: 'Expedition Planning',
            duration: '3 Weeks',
            level: 'Intermediate',
            price: 380,
            spots: 15,
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
            description: 'Learn to plan and execute major expeditions'
        },
        {
            _id: '8',
            title: 'Winter Mountaineering',
            duration: '6 Weeks',
            level: 'Expert',
            price: 750,
            spots: 6,
            image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&h=400&fit=crop',
            description: 'Advanced winter climbing techniques'
        }
    ] : programs;

    return (
        <div className="programs-page">
            <section className="programs-hero">
                <div className="programs-hero-bg"></div>
                <div className="container">
                    <h1>Hiking Academy Programs</h1>
                    <p>Professional training for outdoor enthusiasts of all levels</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="programs-intro">
                        <h2>Build Your Skills</h2>
                        <p>Our comprehensive training programs are designed to help you develop essential outdoor skills, from beginner fundamentals to advanced expedition techniques. Learn from experienced guides and certified instructors.</p>
                    </div>

                    <div className="programs-grid">
                        {samplePrograms.map(program => (
                            <Link to={`/programs/${program._id}`} key={program._id} className="program-card card">
                                <div
                                    className="program-image"
                                    style={{ backgroundImage: `url(${program.image})` }}
                                >
                                    <span className="level-badge">{program.level}</span>
                                </div>
                                <div className="program-content">
                                    <h3>{program.title}</h3>
                                    <p className="program-description">{program.description}</p>
                                    <div className="program-meta">
                                        <span>⏱️ {program.duration}</span>
                                        <span>👥 {program.spots} spots</span>
                                    </div>
                                    <div className="program-footer">
                                        <div className="program-price">
                                            <span className="price-amount">${program.price}</span>
                                        </div>
                                        <button className="btn btn-primary btn-sm">Enroll Now</button>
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

export default Programs;
