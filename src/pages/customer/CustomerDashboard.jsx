import React from 'react';

const CustomerDashboard = () => {
    return (
        <div className="section">
            <div className="container-custom">
                <h1 className="heading-decorative mb-8">Customer Dashboard</h1>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="dashboard-card">
                        <h3 className="font-semibold mb-2">Total Orders</h3>
                        <p className="text-3xl font-bold text-primary-700">0</p>
                    </div>
                    <div className="dashboard-card">
                        <h3 className="font-semibold mb-2">Wishlist Items</h3>
                        <p className="text-3xl font-bold text-primary-700">0</p>
                    </div>
                    <div className="dashboard-card">
                        <h3 className="font-semibold mb-2">Cart Items</h3>
                        <p className="text-3xl font-bold text-primary-700">0</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
