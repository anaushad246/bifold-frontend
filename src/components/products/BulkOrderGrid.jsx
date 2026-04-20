import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';
import toast from 'react-hot-toast';
import { getImageUrl } from '../../utils/imageHelper';

const BulkOrderGrid = ({ product }) => {
    // variants: [{ colorName, colorHex, stock, images }]
    // product.moq

    // State to track quantities: { "ColorName": 5, ... }
    const [quantities, setQuantities] = useState({});
    const { addToCart } = useCart();

    const handleQuantityChange = (colorName, value) => {
        const qty = parseInt(value) || 0;
        if (qty < 0) return;

        // Find variant to check max stock (optional UX, usually just disable submit or show error)
        // Here we just update state
        setQuantities(prev => ({
            ...prev,
            [colorName]: qty
        }));
    };

    const totalQty = Object.values(quantities).reduce((a, b) => a + b, 0);
    const isMoqMet = totalQty >= (product.moq || 1);

    const handleAddToCart = () => {
        if (!isMoqMet) {
            toast.error(`Minimum Order Quantity is ${product.moq || 1}. You have ${totalQty}.`);
            return;
        }

        const selection = Object.entries(quantities)
            .filter(([_, qty]) => qty > 0)
            .map(([colorName, quantity]) => ({ colorName, quantity }));

        if (selection.length === 0) {
            toast.error("Please select at least one item");
            return;
        }

        addToCart(product, selection);
        toast.success("Added to Inquiry Cart");
        setQuantities({}); // Optional: clear grid after add
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Bulk Order Configuration</h3>
                <div className="text-sm font-medium text-gray-500">
                    MOQ: <span className="font-bold text-gray-900">{product.moq || 1} pcs</span> (Mix & Match)
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Variant
                            </th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Stock Status
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                                Quantity
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {product.variants.map((variant) => {
                            const isOutOfStock = variant.stock <= 0;

                            return (
                                <tr key={variant.colorName} className={isOutOfStock ? "bg-gray-50 opacity-60" : ""}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {/* Tiny Thumbnail */}
                                            <div className="h-10 w-10 flex-shrink-0">
                                                {variant.images && variant.images.length > 0 ? (
                                                    <img className="h-10 w-10 rounded-full object-cover border" src={getImageUrl(variant.images[0])} alt="" />
                                                ) : (
                                                    <div
                                                        className="h-10 w-10 rounded-full border shadow-sm"
                                                        style={{ backgroundColor: variant.colorHex || '#eee' }}
                                                    />
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{variant.colorName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        {isOutOfStock ? (
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                                Out of Stock
                                            </span>
                                        ) : (
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                {variant.stock} Available
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <input
                                            type="number"
                                            min="0"
                                            disabled={isOutOfStock}
                                            value={quantities[variant.colorName] || ''}
                                            onChange={(e) => handleQuantityChange(variant.colorName, e.target.value)}
                                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                                            placeholder="0"
                                        />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="mb-4 sm:mb-0">
                    <span className="text-gray-600 mr-2">Total Selected:</span>
                    <span className={`text-2xl font-bold ${isMoqMet ? 'text-green-600' : 'text-red-600'}`}>
                        {totalQty} pcs
                    </span>
                    {!isMoqMet && (
                        <p className="text-xs text-red-500 mt-1">Add {(product.moq || 1) - totalQty} more to verify</p>
                    )}
                </div>

                <Button
                    onClick={handleAddToCart}
                    disabled={totalQty === 0 || !isMoqMet}
                    variant={isMoqMet ? 'primary' : 'secondary'}
                    className="w-full sm:w-auto"
                >
                    Add to Inquiry Cart
                </Button>
            </div>
        </div>
    );
};

BulkOrderGrid.propTypes = {
    product: PropTypes.shape({
        moq: PropTypes.number,
        variants: PropTypes.arrayOf(PropTypes.shape({
            colorName: PropTypes.string.isRequired,
            colorHex: PropTypes.string,
            stock: PropTypes.number,
            images: PropTypes.arrayOf(PropTypes.string)
        })).isRequired
    }).isRequired
};

export default BulkOrderGrid;
