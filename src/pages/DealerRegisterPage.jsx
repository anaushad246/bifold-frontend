import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { CheckCircle, Building2, User, Mail, Lock, Phone, MapPin, FileCheck } from 'lucide-react';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const DealerRegisterPage = () => {
    const { register } = useAuth();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        businessName: '',
        gstNumber: '',
        city: '',
        state: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.businessName || !formData.city || !formData.state) {
            toast.error("Please fill in all required fields");
            return;
        }

        try {
            setLoading(true);
            await register(formData);
            setIsSubmitted(true);
            toast.success("Application submitted successfully!");
        } catch (error) {
            console.error("Registration error:", error);
            const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-8 lg:p-12 text-center border border-gray-100 animate-in fade-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="text-green-500" size={40} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-4">Application Submitted!</h2>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        Our team will review your business details and notify you via email once your dealer account is approved.
                    </p>
                    <Link to="/">
                        <Button variant="primary" className="w-full py-4 rounded-xl font-bold">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 flex items-center justify-center">
            <div className="max-w-2xl w-full">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Become a Bifold Dealer</h1>
                    <p className="mt-3 text-lg text-gray-600">Submit your business details for wholesale access.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
                    <form onSubmit={handleSubmit} className="p-8 lg:p-10 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Details Section */}
                            <div className="md:col-span-2">
                                <h3 className="text-sm font-black text-primary-600 uppercase tracking-widest mb-4 flex items-center">
                                    <User size={16} className="mr-2" />
                                    Personal Details
                                </h3>
                            </div>

                            <Input
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />

                            <Input
                                label="Email Address"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="name@company.com"
                                required
                            />

                            <Input
                                label="Password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a strong password"
                                required
                            />

                            <Input
                                label="Phone Number"
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="10-digit mobile number"
                                required
                            />

                            {/* Business Details Section */}
                            <div className="md:col-span-2 pt-4">
                                <h3 className="text-sm font-black text-primary-600 uppercase tracking-widest mb-4 flex items-center">
                                    <Building2 size={16} className="mr-2" />
                                    Business Details
                                </h3>
                            </div>

                            <div className="md:col-span-2">
                                <Input
                                    label="Business Name"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleChange}
                                    placeholder="Enter your registered business name"
                                    required
                                />
                            </div>

                            <Input
                                label="GST Number (Optional)"
                                name="gstNumber"
                                value={formData.gstNumber}
                                onChange={handleChange}
                                placeholder="22AAAAA0000A1Z5"
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="City"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="City"
                                    required
                                />
                                <Input
                                    label="State"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="State"
                                    required
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary-100"
                                loading={loading}
                            >
                                <FileCheck className="mr-2" size={20} />
                                Submit Application
                            </Button>
                        </div>

                        <p className="text-center text-sm text-gray-500 mt-6">
                            Already have a dealer account?{' '}
                            <Link to="/login" className="text-primary-600 font-bold hover:underline">
                                Log in here
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DealerRegisterPage;
