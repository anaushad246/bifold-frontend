import React, { useEffect, useState } from 'react';
import ProductCard from '../components/products/ProductCard';
import api from '../services/api';
import {
    ShoppingBag,
    Truck,
    CheckCircle,
    Shield,
    Palette,
    Lock,
    ChevronRight,
    ArrowUp,
    ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [prodRes, catRes] = await Promise.all([
                    api.get('/products'),
                    api.get('/products/categories')
                ]);
                setProducts(prodRes.data.data.products || prodRes.data.data);
                setCategories(catRes.data.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();

        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* 1. PREMIUM HERO SECTION */}
            <div className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
                {/* Background Pattern/Overlay */}
                <div className="absolute inset-0 z-0 opacity-40">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-slate-900 to-black"></div>
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center mix-blend-overlay"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center">
                    <div className="animate-fade-in-up">
                        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black tracking-[0.2em] uppercase text-primary-400 bg-primary-400/10 border border-primary-400/20 rounded-full">
                            Bifold Wholesale Platform
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
                            Elevating Global <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">Bag Manufacturing</span>
                        </h1>
                        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                            Direct manufacturing access for premium luggage & purses. Our factory-to-door ecosystem ensures competitive wholesale pricing with 18+ color options.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
                            <button
                                onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}
                                className="w-full sm:w-auto px-10 py-4 bg-primary-600 text-white rounded-xl font-black text-lg hover:bg-primary-500 transition-all duration-300 transform hover:scale-105 shadow-xl shadow-primary-900/40"
                            >
                                Explorer Wholesale Catalog
                            </button>
                            <a
                                href="https://amazon.in"
                                target="_blank"
                                rel="noreferrer"
                                className="w-full sm:w-auto px-10 py-4 backdrop-blur-md bg-white/5 border border-white/20 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center group"
                            >
                                Retail Buyers? Visit Amazon
                                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. VALUE PROPS (REFINED) */}
            <div className="bg-white py-16 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {[
                            { icon: ShoppingBag, title: "Bulk Ready", desc: "Instantly fulfill large inventory orders." },
                            { icon: Palette, title: "18+ Colors", desc: "Diverse palette for most product lines." },
                            { icon: Shield, title: "Direct Hub", desc: "No middleman, strictly factory-to-business." },
                            { icon: Truck, title: "Global Logics", desc: "Reliable shipping for high-volume cargo." }
                        ].map((prop, i) => (
                            <div key={i} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 mb-6 border border-primary-100 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                                    <prop.icon size={28} />
                                </div>
                                <h3 className="font-black text-slate-900 text-lg mb-2">{prop.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-[200px]">{prop.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. SHOP BY CATEGORY SECTION */}
            <section className="py-24 bg-gray-50 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
                        <div className="text-center md:text-left">
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
                            <p className="text-slate-500 mt-3 text-lg">Curated collections for specific wholesale needs.</p>
                        </div>
                        <button className="flex items-center text-primary-600 font-bold hover:text-primary-700 transition-colors group">
                            View All Categories
                            <div className="ml-2 w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                                <ChevronRight size={16} />
                            </div>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {categories.slice(0, 3).map((cat, idx) => (
                            <Link
                                key={cat._id}
                                to={`/catalog?category=${cat._id}`}
                                className="group relative h-[400px] rounded-3xl overflow-hidden shadow-lg"
                            >
                                <img
                                    src={cat.image || `https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800`}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    alt={cat.name}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <h3 className="text-2xl font-black text-white mb-2">{cat.name}</h3>
                                    <div className="flex items-center text-white/70 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        Explored Collection <ArrowRight size={16} className="ml-2" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. PRODUCT CATALOG */}
            <div id="catalog" className="container mx-auto px-4 py-24 grow">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 border-b border-slate-200 pb-10">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Wholesale Catalog</h2>
                        <p className="text-slate-500 mt-3 text-lg">Direct manufacturing inventory ready for dispatch.</p>
                    </div>
                    {!user && (
                        <div className="w-full md:w-auto bg-primary-50 border border-primary-100 px-6 py-4 rounded-2xl flex items-center justify-between gap-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary-600 mr-4 shadow-sm">
                                    <Lock size={20} />
                                </div>
                                <div>
                                    <p className="text-slate-900 font-bold text-sm">Prices are hidden</p>
                                    <p className="text-slate-500 text-xs">Login as a dealer to unlock wholesale pricing.</p>
                                </div>
                            </div>
                            <Link to="/login" className="bg-primary-600 text-white px-5 py-2 rounded-lg text-sm font-black hover:bg-primary-500 transition-colors whitespace-nowrap">
                                Login Now
                            </Link>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="animate-pulse">
                                <div className="bg-slate-200 h-64 rounded-3xl mb-4"></div>
                                <div className="bg-slate-200 h-6 w-3/4 rounded mb-2"></div>
                                <div className="bg-slate-200 h-4 w-1/2 rounded"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            {/* BACK TO TOP BUTTON */}
            {showBackToTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-10 right-10 w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary-900/40 hover:bg-primary-500 transition-all transform hover:scale-110 z-50 animate-in fade-in slide-in-from-bottom-4"
                >
                    <ArrowUp size={24} />
                </button>
            )}

            {/* SIMPLE FOOTER CALL TO ACTION (OPTIONAL BUT GOOD FOR POILISH) */}
            <div className="bg-slate-900 py-20 px-4 mt-20">
                <div className="container mx-auto text-center max-w-3xl">
                    <h2 className="text-3xl font-black text-white mb-6">Start Your Wholesale Partnership</h2>
                    <p className="text-slate-400 mb-10 text-lg">Join hundreds of retailers globally who trust Bifold for premium luggage and accessories starting from our manufacturing hub.</p>
                    <Link to="/register" className="inline-block px-12 py-4 bg-white text-slate-900 rounded-xl font-black text-lg hover:bg-slate-100 transition-colors">
                        Become a Partner
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
