import React from 'react';
import InquiryCartSummary from '../components/cart/InquiryCartSummary';

const InquiryCheckoutPage = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Review Inquiry</h1>
            <InquiryCartSummary />
        </div>
    );
};

export default InquiryCheckoutPage;
