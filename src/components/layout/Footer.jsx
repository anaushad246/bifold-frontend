import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Column 1: Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">BIFOLD</h2>
                        <p className="mb-4 text-sm leading-relaxed">
                            Premium wholesale bags, luggage, and accessories direct from manufacturer.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/" className="hover:text-white transition-colors">Wholesale Catalog</Link></li>
                            <li><Link to="/checkout" className="hover:text-white transition-colors">Bulk Inquiry</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Retail Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Retail Channels</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="https://amazon.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Buy on Amazon</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Buy on Flipkart</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Other Marketplaces</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <Mail size={16} className="mr-2 mt-1 flex-shrink-0" />
                                <span>wholesale@bifold.com</span>
                            </li>
                            <li className="flex items-start">
                                <Phone size={16} className="mr-2 mt-1 flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-start">
                                <MapPin size={16} className="mr-2 mt-1 flex-shrink-0" />
                                <span>Mumbai, India</span>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} BIFOLD. All rights reserved. | Wholesale Bags & Luggage Manufacturer.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
