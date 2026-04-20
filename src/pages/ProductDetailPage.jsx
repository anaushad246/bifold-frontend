import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import BulkOrderGrid from '../components/products/BulkOrderGrid';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { getImageUrl } from '../utils/imageHelper';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [activeImage, setActiveImage] = useState('');
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const handleImageError = (e) => {
        e.target.src = 'https://placehold.co/400x400?text=No+Image';
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const { data } = await api.get(`/products/${productId}`);
                setProduct(data.data);
                setActiveImage(data.data.mainImage);
            } catch (error) {
                console.error("Failed to load product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [productId]);

    if (loading) return <div className="flex justify-center py-20"><Loader size="lg" /></div>;
    if (!product) return <div className="text-center py-20 text-red-500">Product not found</div>;

    const canOrder = (user?.role === 'DEALER' && user?.accountStatus === 'APPROVED') || user?.role === 'ADMIN';

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="inline-flex items-center text-gray-600 hover:text-blue-900 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Catalog
            </Link>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Left: Images */}
                <div className="w-full lg:w-1/2">
                    <div className="aspect-w-4 aspect-h-3 mb-4 bg-gray-100 rounded-lg overflow-hidden border">
                        <img
                            src={getImageUrl(activeImage || product.mainImage)}
                            alt={product.name}
                            onError={handleImageError}
                            className="w-full h-full object-contain object-center transition-transform hover:scale-105 duration-500"
                        />
                    </div>
                    {/* Thumbnail Gallery */}
                    <div className="flex space-x-2 overflow-x-auto pb-2">
                        {/* Always show main image first */}
                        <button
                            onClick={() => setActiveImage(product.mainImage)}
                            className={`flex-shrink-0 w-20 h-20 rounded-md border-2 overflow-hidden ${activeImage === product.mainImage ? 'border-blue-600' : 'border-transparent'}`}
                        >
                            <img src={getImageUrl(product.mainImage)} alt="Main" onError={handleImageError} className="w-full h-full object-cover" />
                        </button>

                        {/* Variant images */}
                        {product.variants.flatMap(v => v.images).map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImage(img)}
                                className={`flex-shrink-0 w-20 h-20 rounded-md border-2 overflow-hidden ${activeImage === img ? 'border-blue-600' : 'border-transparent'}`}
                            >
                                <img src={getImageUrl(img)} alt={`Variant ${idx}`} onError={handleImageError} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Info & Ordering */}
                <div className="w-full lg:w-1/2">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                        <p className="text-sm text-gray-500 uppercase tracking-wide mb-4">{product.category.name}</p>
                        <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

                        {canOrder ? (
                            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
                                <div className="flex items-center mb-1">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                    <span className="font-semibold text-green-800">Wholesale Pricing Unlocked</span>
                                </div>
                                <div className="flex items-end">
                                    <span className="text-3xl font-bold text-gray-900">₹{product.basePrice}</span>
                                    <span className="text-sm text-gray-500 ml-2 mb-1">/ unit (Base Price)</span>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">Final price may vary based on quantity slabs.</div>
                            </div>
                        ) : (
                            <div className="bg-blue-50 p-6 rounded-lg text-blue-900 border border-blue-100 mb-6">
                                <h3 className="font-bold text-lg mb-2">Wholesale Access Only</h3>
                                <p className="text-sm mb-4">Login as an Approved Dealer to verify your business and unlock wholesale pricing.</p>
                                {!user && (
                                    <Link to="/login" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
                                        Login to View Prices
                                    </Link>
                                )}
                                {user && user.accountStatus === 'PENDING' && (
                                    <div className="text-yellow-600 font-medium">Your account is currently under review.</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Bulk Order Grid - The Heart of the App */}
                    {canOrder && (
                        <div className="mt-8">
                            <BulkOrderGrid product={product} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
