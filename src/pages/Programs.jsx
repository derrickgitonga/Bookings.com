import { Link } from 'react-router-dom';
import '../pages/Tours.css';

const Programs = () => {
    const programs = [
        {
            _id: '1',
            title: 'Beginner Hiking Basics',
            category: 'Beginner',
            duration: '4 Weeks',
            price: 299,
            description: 'Perfect introduction to hiking for complete beginners'
        },
        {
            _id: '2',
            title: 'Advanced Mountain Techniques',
            category: 'Advanced',
            duration: '8 Weeks',
            price: 599,
            description: 'Master technical skills for challenging mountain environments'
        },
        {
            _id: '3',
            title: 'Navigation & Survival',
            category: 'Intermediate',
            duration: '6 Weeks',
            price: 449,
            description: 'Learn essential wilderness navigation and survival skills'
        }
    ];

    return (
        <div className="tours-page">
            <section className="page-hero">
                <div className="overlay"></div>
                <div className="container page-hero-content">
                    <h1 className="page-title">Training Programs</h1>
                    <p className="page-subtitle">Develop your skills from beginner to expert level</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid grid-3 tours-grid">
                        {programs.map((program) => (
                            <Link to={`/programs/${program._id}`} key={program._id} className="tour-card card">
                                <div className="tour-image-wrapper">
                                    <div className="tour-card-image"></div>
                                    <div className="difficulty-badge badge-primary">{program.category}</div>
                                </div>
                                <div className="card-content">
                                    <h3 className="tour-title">{program.title}</h3>
                                    <div className="tour-meta">
                                        <span className="tour-duration">🕐 {program.duration}</span>
                                    </div>
                                    <p className="tour-description">{program.description}</p>
                                    <div className="tour-footer">
                                        <div className="tour-price">
                                            <span className="price-from">from</span>
                                            <span className="price- amount">${program.price}</span>
                                        </div>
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
