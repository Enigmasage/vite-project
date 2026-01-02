import api from './api';

export const authService = {
    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    getToken: () => {
        return localStorage.getItem('token');
    },

    verifyToken: async () => {
        const response = await api.get('/auth/verify');
        return response.data;
    }
};

export const productService = {
    getAll: async (params = {}) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    create: async (productData) => {
        const response = await api.post('/products', productData);
        return response.data;
    },

    update: async (id, productData) => {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    },

    getCategories: async () => {
        const response = await api.get('/products/meta/categories');
        return response.data;
    }
};

export const cartService = {
    get: async () => {
        const response = await api.get('/cart');
        return response.data;
    },

    add: async (productId, quantity = 1) => {
        const response = await api.post('/cart/add', { productId, quantity });
        return response.data;
    },

    update: async (productId, quantity) => {
        const response = await api.put('/cart/update', { productId, quantity });
        return response.data;
    },

    remove: async (productId) => {
        const response = await api.delete(`/cart/remove/${productId}`);
        return response.data;
    },

    clear: async () => {
        const response = await api.delete('/cart/clear');
        return response.data;
    }
};

export const orderService = {
    create: async (orderData) => {
        const response = await api.post('/orders', orderData);
        return response.data;
    },

    getCustomerOrders: async () => {
        const response = await api.get('/orders/customer');
        return response.data;
    },

    getSellerOrders: async () => {
        const response = await api.get('/orders/seller');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/orders/${id}`);
        return response.data;
    },

    updateItemStatus: async (orderId, productId, status) => {
        const response = await api.put(`/orders/${orderId}/item/${productId}/status`, { status });
        return response.data;
    },

    requestExchange: async (orderId, productId, reason) => {
        const response = await api.post(`/orders/${orderId}/item/${productId}/exchange`, { reason });
        return response.data;
    }
};

export const paymentService = {
    createRazorpayOrder: async (amount, orderId) => {
        const response = await api.post('/payments/create-order', { amount, orderId });
        return response.data;
    },

    verifyPayment: async (paymentData) => {
        const response = await api.post('/payments/verify', paymentData);
        return response.data;
    },

    getByOrderNumber: async (orderNumber) => {
        const response = await api.get(`/payments/order/${orderNumber}`);
        return response.data;
    }
};

export const artisanService = {
    getAll: async () => {
        const response = await api.get('/artisans');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/artisans/${id}`);
        return response.data;
    },

    create: async (artisanData) => {
        const response = await api.post('/artisans', artisanData);
        return response.data;
    },

    update: async (id, artisanData) => {
        const response = await api.put(`/artisans/${id}`, artisanData);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/artisans/${id}`);
        return response.data;
    }
};

export const uploadService = {
    uploadSingle: async (file) => {
        const formData = new FormData();
        formData.append('image', file);
        const response = await api.post('/upload/single', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    uploadMultiple: async (files) => {
        const formData = new FormData();
        files.forEach(file => formData.append('images', file));
        const response = await api.post('/upload/multiple', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    }
};
