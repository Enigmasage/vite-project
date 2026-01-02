import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
    const { id } = useParams();
    return (
        <div className="section">
            <div className="container-custom">
                <h1 className="heading-decorative mb-8">Product Details</h1>
                <p className="text-lg text-neutral-700">Product ID: {id}</p>
            </div>
        </div>
    );
};

export default ProductDetail;
