import React from 'react';
import { useParams } from 'react-router-dom';

const ArtisanDetail = () => {
    const { id } = useParams();
    return (
        <div className="section">
            <div className="container-custom">
                <h1 className="heading-decorative mb-8">Artisan Profile</h1>
                <p className="text-lg text-neutral-700">Artisan ID: {id}</p>
            </div>
        </div>
    );
};

export default ArtisanDetail;
