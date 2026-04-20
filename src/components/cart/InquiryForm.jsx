import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { Check } from 'lucide-react';
import toast from 'react-hot-toast';

const InquiryForm = ({ onSubmit, submitting, userDetails }) => {
    // Initialize form with user details if available
    const [formData, setFormData] = useState({
        businessName: userDetails?.businessName || '',
        contactName: userDetails?.fullName || '',
        phone: userDetails?.phoneNumber || '',
        email: userDetails?.email || '',
        gstNumber: userDetails?.gstNumber || '',
        city: userDetails?.city || '',
        state: userDetails?.state || '',
        adminNotes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const isFormValid = formData.businessName && formData.contactName && formData.phone && formData.email && formData.city && formData.state;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isFormValid) {
            toast.error("Please fill all required business details.");
            return;
        }
        onSubmit(formData);
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 mt-8">
            <div className="mb-6 border-b pb-4">
                <h3 className="text-xl font-bold text-gray-900">Submit Bulk Inquiry</h3>
                <p className="text-sm text-gray-500 mt-1">Fill in your business details to receive a customized quote.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Business Name"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="Enter your registered business name"
                        required
                    />

                    <Input
                        label="Contact Person Name"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                    />

                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="official@business.com"
                        required
                    />

                    <Input
                        label="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        required
                    />

                    <Input
                        label="GST Number (Optional)"
                        name="gstNumber"
                        value={formData.gstNumber}
                        onChange={handleChange}
                        placeholder="Regular / Composition"
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="City"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Mumbai"
                            required
                        />
                        <Input
                            label="State"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            placeholder="Maharashtra"
                            required
                        />
                    </div>
                </div>

                <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes / Special Instructions</label>
                    <textarea
                        className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                        rows="3"
                        name="adminNotes"
                        value={formData.adminNotes}
                        onChange={handleChange}
                        placeholder="E.g., Preferred transporter, urgent delivery date..."
                    ></textarea>
                </div>

                <div className="mt-8">
                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full py-3 flex justify-center items-center text-lg"
                        loading={submitting}
                        disabled={submitting}
                    >
                        {!submitting && <Check className="w-5 h-5 mr-2" />}
                        {submitting ? 'Submitting Request...' : 'Submit Inquiry'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default InquiryForm;
