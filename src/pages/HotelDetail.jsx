import { useParams } from 'react-router-dom';

const HotelDetail = () => {
    const { id } = useParams();

    return (
        <div className="hotel-detail-page">
            <div className="container">
                <h1>Hotel Detail - {id}</h1>
                <p>Hotel details will be displayed here</p>
            </div>
        </div>
    );
};

export default HotelDetail;
