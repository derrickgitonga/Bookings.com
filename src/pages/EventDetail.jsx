import { useParams, Link } from 'react-router-dom';

const EventDetail = () => {
    const { id } = useParams();

    return (
        <div className="tour-detail-page">
            <div className="container">
                <h1>Event Detail - {id}</h1>
                <p>Detailed event information coming soon...</p>
                <Link to="/events" className="btn btn-primary">Back to Events</Link>
            </div>
        </div>
    );
};

export default EventDetail;
