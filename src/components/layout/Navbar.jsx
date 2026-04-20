import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-blue-900">BIFOLD</Link>

                    <div className="flex items-center space-x-6">
                        <Link to="/" className="text-gray-700 hover:text-blue-900">Home</Link>

                        {user ? (
                            <>
                                {user.role === 'DEALER' && user.accountStatus === 'APPROVED' && (
                                    <Link to="/checkout" className="text-gray-700 hover:text-blue-900 font-medium relative">
                                        Inquiry Cart
                                        {cartItems.length > 0 && (
                                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                                {cartItems.length}
                                            </span>
                                        )}
                                    </Link>
                                )}
                                <span className="text-sm text-gray-500">Hi, {user.fullName}</span>
                                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
                                <Link to="/register" className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition">Register as Dealer</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
