import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getDashboardLink = () => {
        if (!user) return '/login';
        switch (user.role) {
            case 'admin':
                return '/admin/dashboard';
            case 'seller':
                return '/seller/dashboard';
            case 'customer':
                return '/customer/dashboard';
            default:
                return '/';
        }
    };

    return (
        <header className="bg-white shadow-soft sticky top-0 z-40">
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-heritage rounded-full flex items-center justify-center">
                            <span className="text-white font-display text-2xl">B</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-display font-bold text-primary-700">
                                BanaCrafts
                            </h1>
                            <p className="text-xs text-neutral-600">Handmade with Love</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/products" className="text-neutral-700 hover:text-primary-700 font-medium transition-colors">
                            Products
                        </Link>
                        <Link to="/artisans" className="text-neutral-700 hover:text-primary-700 font-medium transition-colors">
                            Artisans
                        </Link>
                        <Link to="/awareness" className="text-neutral-700 hover:text-primary-700 font-medium transition-colors">
                            Our Story
                        </Link>
                        <Link to="/about" className="text-neutral-700 hover:text-primary-700 font-medium transition-colors">
                            About
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        {user && user.role === 'customer' && (
                            <Link to="/customer/cart" className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                                <FiShoppingCart className="w-6 h-6 text-neutral-700" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary-700 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        )}

                        {user ? (
                            <div className="relative group">
                                <button className="flex items-center gap-2 p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                                    <FiUser className="w-6 h-6 text-neutral-700" />
                                    <span className="hidden md:block text-neutral-700 font-medium">
                                        {user.name}
                                    </span>
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-soft-lg border border-neutral-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                                    <Link
                                        to={getDashboardLink()}
                                        className="block px-4 py-3 text-neutral-700 hover:bg-neutral-50 transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-3 text-neutral-700 hover:bg-neutral-50 transition-colors border-t border-neutral-200"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="btn btn-ghost">
                                    Login
                                </Link>
                                <Link to="/register" className="btn btn-primary">
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                        >
                            {mobileMenuOpen ? (
                                <FiX className="w-6 h-6" />
                            ) : (
                                <FiMenu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-neutral-200">
                        <nav className="flex flex-col gap-2">
                            <Link
                                to="/products"
                                className="px-4 py-3 text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Products
                            </Link>
                            <Link
                                to="/artisans"
                                className="px-4 py-3 text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Artisans
                            </Link>
                            <Link
                                to="/awareness"
                                className="px-4 py-3 text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Our Story
                            </Link>
                            <Link
                                to="/about"
                                className="px-4 py-3 text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
