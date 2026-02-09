import { useParams, Link } from 'react-router-dom';

const ProgramDetail = () => {
    const { id } = useParams();

    return (
        <div className="tour-detail-page">
            <div className="container">
                <h1>Program Detail - {id}</h1>
                <p>Detailed program information coming soon...</p>
                <Link to="/programs" className="btn btn-primary">Back to Programs</Link>
            </div>
        </div>
    );
};

export default ProgramDetail;
