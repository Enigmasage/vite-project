import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-neutral-900 text-neutral-300">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* About */}
                    <div>
                        <h3 className="text-white font-display text-2xl mb-4">BanaCrafts</h3>
                        <p className="text-sm leading-relaxed mb-4">
                            Empowering women artisans of Banasthali Vidyapith through handmade crafts that celebrate Indian cultural heritage.
                        </p>
                        <p className="text-xs text-accent-400 italic">
                            Handmade with Love
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products" className="text-sm hover:text-accent-400 transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/artisans" className="text-sm hover:text-accent-400 transition-colors">
                                    Artisans
                                </Link>
                            </li>
                            <li>
                                <Link to="/awareness" className="text-sm hover:text-accent-400 transition-colors">
                                    Our Story
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-sm hover:text-accent-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Customer Service</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/login" className="text-sm hover:text-accent-400 transition-colors">
                                    My Account
                                </Link>
                            </li>
                            <li>
                                <Link to="/customer/orders" className="text-sm hover:text-accent-400 transition-colors">
                                    Track Order
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-accent-400 transition-colors">
                                    Return Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm hover:text-accent-400 transition-colors">
                                    FAQs
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="w-5 h-5 text-accent-400 flex-shrink-0 mt-1" />
                                <span className="text-sm">
                                    Banasthali Vidyapith<br />
                                    Rajasthan, India
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="w-5 h-5 text-accent-400 flex-shrink-0" />
                                <a href="mailto:info@banacrafts.com" className="text-sm hover:text-accent-400 transition-colors">
                                    info@banacrafts.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="w-5 h-5 text-accent-400 flex-shrink-0" />
                                <a href="tel:+911234567890" className="text-sm hover:text-accent-400 transition-colors">
                                    +91 123 456 7890
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-neutral-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-neutral-400">
                            © {new Date().getFullYear()} BanaCrafts. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <a href="#" className="text-sm text-neutral-400 hover:text-accent-400 transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-sm text-neutral-400 hover:text-accent-400 transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
