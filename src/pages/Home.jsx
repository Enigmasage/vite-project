import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiHeart } from 'react-icons/fi';
import { productService, artisanService } from '../services';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [featuredArtisans, setFeaturedArtisans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, artisansRes] = await Promise.all([
                    productService.getAll({ limit: 4 }),
                    artisanService.getAll()
                ]);
                setFeaturedProducts(productsRes.products || []);
                setFeaturedArtisans((artisansRes.artisans || []).slice(0, 4));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="bg-neutral-50">
            {/* Hero Section */}
            <section className="relative bg-gradient-heritage text-white overflow-hidden">
                <div className="absolute inset-0 bg-pattern opacity-10"></div>
                <div className="container-custom py-24 md:py-32 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="font-display text-5xl md:text-7xl mb-6 animate-fade-in">
                            Threads of Tradition,
                            <br />
                            <span className="text-accent-400">Woven with Love</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-neutral-100 mb-8 leading-relaxed">
                            Discover handcrafted treasures created by the talented women artisans of Banasthali Vidyapith
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/products" className="btn btn-accent">
                                Explore Products
                                <FiArrowRight />
                            </Link>
                            <Link to="/artisans" className="btn bg-white/10 hover:bg-white/20 text-white border-2 border-white/30">
                                Meet Our Artisans
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="heading-decorative mb-6">
                                Empowering Women Through Craft
                            </h2>
                            <p className="text-lg text-neutral-700 mb-4">
                                BanaCrafts is more than just a marketplace—it's a movement to empower women artisans of Banasthali Vidyapith through sustainable handmade products.
                            </p>
                            <p className="text-lg text-neutral-700 mb-6">
                                Every purchase you make directly supports these talented artisans, helping preserve Indian cultural heritage while promoting women's economic independence.
                            </p>
                            <Link to="/awareness" className="btn btn-outline">
                                Read Our Story
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="card text-center">
                                <div className="text-4xl font-display font-bold text-primary-700 mb-2">500+</div>
                                <p className="text-neutral-600">Handcrafted Products</p>
                            </div>
                            <div className="card text-center">
                                <div className="text-4xl font-display font-bold text-primary-700 mb-2">50+</div>
                                <p className="text-neutral-600">Skilled Artisans</p>
                            </div>
                            <div className="card text-center">
                                <div className="text-4xl font-display font-bold text-primary-700 mb-2">1000+</div>
                                <p className="text-neutral-600">Happy Customers</p>
                            </div>
                            <div className="card text-center">
                                <div className="text-4xl font-display font-bold text-primary-700 mb-2">100%</div>
                                <p className="text-neutral-600">Handmade</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="heading-decorative">Featured Products</h2>
                        <Link to="/products" className="btn btn-ghost">
                            View All
                            <FiArrowRight />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="product-grid">
                            {featuredProducts.map((product) => (
                                <Link
                                    key={product._id}
                                    to={`/products/${product._id}`}
                                    className="card-product group"
                                >
                                    <div className="aspect-square overflow-hidden bg-neutral-100">
                                        <img
                                            src={product.mainImage}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-serif font-semibold text-lg text-neutral-900 mb-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-bold text-primary-700">
                                                ₹{product.price}
                                            </span>
                                            <button className="p-2 hover:bg-primary-50 rounded-full transition-colors">
                                                <FiHeart className="w-5 h-5 text-primary-700" />
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Featured Artisans */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="heading-decorative">Meet Our Artisans</h2>
                        <Link to="/artisans" className="btn btn-ghost">
                            View All
                            <FiArrowRight />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredArtisans.map((artisan) => (
                                <Link
                                    key={artisan._id}
                                    to={`/artisans/${artisan._id}`}
                                    className="artisan-card group"
                                >
                                    <img
                                        src={artisan.profileImage?.url}
                                        alt={artisan.name}
                                        className="w-full h-80 object-cover"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                                        <h3 className="text-white font-serif text-2xl font-semibold mb-1">
                                            {artisan.name}
                                        </h3>
                                        <p className="text-neutral-200 text-sm">
                                            {artisan.specialization}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-gradient-heritage text-white">
                <div className="container-custom text-center">
                    <h2 className="font-display text-4xl md:text-5xl mb-6">
                        Support Women Artisans Today
                    </h2>
                    <p className="text-xl text-neutral-100 mb-8 max-w-2xl mx-auto">
                        Every purchase makes a difference. Join us in preserving cultural heritage and empowering women.
                    </p>
                    <Link to="/products" className="btn btn-accent btn-lg">
                        Start Shopping
                        <FiArrowRight />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
