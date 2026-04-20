import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, Box, ChevronRight } from 'lucide-react'; // Import icons
import { getImageUrl } from '../../utils/imageHelper';

const ProductCard = ({ product }) => {
    // Calculate colors available
    const colorCount = product.variants ? product.variants.length : 0;

    const handleImageError = (e) => {
        e.target.src = 'https://placehold.co/400x400?text=No+Image';
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 group flex flex-col h-full">
            {/* Image Section */}
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-slate-50 relative">
                <img
                    src={getImageUrl(product.mainImage)}
                    alt={product.name}
                    onError={handleImageError}
                    className="h-72 w-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest uppercase text-slate-800 shadow-sm border border-white/50">
                    Wholesale
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2 gap-2">
                        <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-primary-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                    </div>
                    <p className="inline-block px-2.5 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black tracking-wider uppercase mb-6 italic">{product.category?.name || "Manufacturing Hub"}</p>

                    <div className="flex flex-wrap items-center gap-3 mb-8">
                        <div className="flex items-center bg-primary-50 text-primary-700 px-3 py-1.5 rounded-xl border border-primary-100 group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-all duration-500">
                            <Palette className="w-3.5 h-3.5 mr-2" />
                            <span className="text-xs font-black">{colorCount}+ Options</span>
                        </div>
                        <div className="flex items-center bg-slate-50 text-slate-600 px-3 py-1.5 rounded-xl border border-slate-200">
                            <Box className="w-3.5 h-3.5 mr-2" />
                            <span className="text-xs font-black uppercase tracking-tighter">MOQ: {product.moq} pc</span>
                        </div>
                    </div>
                </div>

                <Link
                    to={`/product/${product._id}`}
                    className="flex items-center justify-center w-full bg-slate-900 text-white text-center font-black py-4 rounded-xl hover:bg-primary-600 transition-all duration-300 shadow-xl shadow-slate-200 group/btn"
                >
                    View Engineering Details
                    <ChevronRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
