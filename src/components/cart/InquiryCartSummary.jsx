import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import InquiryForm from './InquiryForm';
import { getImageUrl } from '../../utils/imageHelper';

const InquiryCartSummary = () => {
    const { cartItems, clearCart } = useCart();
    const { user } = useAuth();
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmitInquiry = async (formData) => {
        if (cartItems.length === 0) return;
        setSubmitting(true);
        try {
            const itemsPayload = cartItems.map(item => ({
                product: item.product._id,
                variants: item.variants
            }));

            await api.post('/inquiries', {
                items: itemsPayload,
                adminNotes: `
Customer Note: ${formData.adminNotes}
---
Snapshot Details Provided:
Business: ${formData.businessName}
Contact: ${formData.contactName}
Phone: ${formData.phone}
Email: ${formData.email}
GST: ${formData.gstNumber}
Internal Ref Location: ${formData.city}, ${formData.state}
`
            });

            clearCart();
            alert("Inquiry submitted successfully! Our team will contact you.");
            navigate('/');
        } catch (error) {
            console.error(error);
            alert("Failed to submit inquiry. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (cartItems.length === 0) {
        return <div className="text-center p-8 text-gray-500">Your inquiry cart is empty.</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Review Inquiry Items</h2>

                <div className="space-y-6">
                    {cartItems.map((item, index) => (
                        <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center space-x-4">
                                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                        <img src={getImageUrl(item.product.mainImage)} alt={item.product.name} className="h-full w-full object-cover object-center" />
                                    </div>
                                    <h3 className="font-semibold text-lg text-gray-800">{item.product.name}</h3>
                                </div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-md text-sm ml-20">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {item.variants.map(v => (
                                        <div key={v.colorName} className="flex flex-col">
                                            <span className="text-xs text-gray-500 uppercase tracking-wide">{v.colorName}</span>
                                            <span className="font-medium text-gray-900">{v.quantity} pcs</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <InquiryForm
                onSubmit={handleSubmitInquiry}
                submitting={submitting}
                userDetails={user}
            />

            <p className="mt-8 text-xs text-center text-gray-400">
                * By submitting this form, you request a wholesale quote. No payment is required at this stage.
            </p>
        </div>
    );
};

export default InquiryCartSummary;
