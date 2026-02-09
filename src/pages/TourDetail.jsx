import { useParams, Link } from 'react-router-dom';
import './TourDetail.css';

const TourDetail = () => {
    const { id } = useParams();

    return (
        <div className="tour-detail-page">
            <div className="container">
                <h1>Tour Detail  - {id}</h1>
                <p>Detailed tour information coming soon...</p>
                <Link to="/tours" className="btn btn-primary">Back to Tours</Link>
            </div>
        </div>
    );
};

export default TourDetail;
