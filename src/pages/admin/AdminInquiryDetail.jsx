import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import {
    ArrowLeft,
    Calendar,
    User,
    Package,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Info,
    TrendingUp
} from 'lucide-react';
import Button from '../../components/common/Button';

const AdminInquiryDetail = () => {
    const { inquiryId } = useParams();
    const navigate = useNavigate();
    const [inquiry, setInquiry] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const fetchInquiryDetails = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/inquiries/admin/${inquiryId}`);
            // Fix: Backend returns { inquiry, riskAnalysis }
            setInquiry(response.data.data);
        } catch (error) {
            console.error('Error fetching inquiry details:', error);
            toast.error('Failed to load inquiry details');
            navigate('/admin/inquiries');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInquiryDetails();
    }, [inquiryId]);

    const handleStatusUpdate = async (status) => {
        try {
            setUpdating(true);
            await api.patch(`/inquiries/admin/${inquiryId}`, { status });
            toast.success(`Inquiry marked as ${status.toLowerCase()}`);
            fetchInquiryDetails();
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update inquiry status');
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!inquiry) return null;

    const risk = inquiry.riskAnalysis || {};
    const isHighRisk = risk.stockAvailable === false;

    return (
        <div className="pb-12">
            <button
                onClick={() => navigate('/admin/inquiries')}
                className="flex items-center text-gray-500 hover:text-gray-700 mb-6 transition-colors"
            >
                <ArrowLeft size={18} className="mr-2" />
                Back to Inquiries
            </button>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Details */}
                <div className="flex-1 space-y-8">
                    {/* Header Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
                        <div className="flex flex-wrap justify-between items-start gap-4">
                            <div>
                                <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">Inquiry ID: #{inquiry.inquiry._id.slice(-8).toUpperCase()}</span>
                                <h1 className="text-3xl font-extrabold text-gray-900 mt-1">Bulk Order Request</h1>
                                <div className="flex items-center mt-3 text-gray-500 text-sm">
                                    <Calendar size={16} className="mr-2" />
                                    <span>Submitted on {new Date(inquiry.inquiry.createdAt).toLocaleString()}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${inquiry.inquiry.status === 'APPROVED' ? 'bg-green-100 text-green-700 border-green-200' :
                                    inquiry.inquiry.status === 'REJECTED' ? 'bg-red-100 text-red-700 border-red-200' :
                                        inquiry.inquiry.status === 'REVIEWING' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                            'bg-yellow-100 text-yellow-700 border-yellow-200'
                                    }`}>
                                    {inquiry.inquiry.status}
                                </span>
                                <div className="mt-2 text-2xl font-black text-gray-900">
                                    ₹{Number(inquiry.inquiry.totalAmount || 0).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center">
                            <Package className="text-primary-600 mr-2" size={20} />
                            <h2 className="text-lg font-bold text-gray-800">Order Items</h2>
                        </div>
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Product</th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">Quantity</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase">Price</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {inquiry.inquiry.items.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900">{item.product?.name || item.productName || 'Product Deleted'}</div>
                                            <div className="text-xs text-gray-500 capitalize">{item.product?.brand} | {item.product?.category?.name}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-800 border border-gray-200">
                                                {Number(item.totalItemQuantity || 0)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm text-gray-600">₹{Number(item.price || 0).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right text-sm font-bold text-gray-900">₹{(Number(item.price || 0) * Number(item.totalItemQuantity || 0)).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50">
                                <tr>
                                    <td colSpan="3" className="px-6 py-4 text-right text-sm font-bold text-gray-500">Grand Total:</td>
                                    <td className="px-6 py-4 text-right text-lg font-black text-primary-700">₹{Number(inquiry.inquiry.totalAmount || 0).toLocaleString()}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Sidebar Info & Risk Analysis */}
                <div className="w-full lg:w-96 space-y-6">
                    {/* Dealer Info */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center mb-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                                <User size={20} />
                            </div>
                            <h3 className="font-bold text-gray-800">Dealer Information</h3>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-black tracking-widest">Business Name</p>
                                <p className="text-sm font-bold text-gray-900">{inquiry.inquiry.user?.businessName || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-black tracking-widest">Contact Person</p>
                                <p className="text-sm font-medium text-gray-900">{inquiry.inquiry.user?.fullName || inquiry.inquiry.user?.name}</p>
                                <p className="text-xs text-gray-500">{inquiry.inquiry.user?.email}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-black tracking-widest">Location</p>
                                <p className="text-sm font-medium text-gray-900">{inquiry.inquiry.user?.city}, {inquiry.inquiry.user?.state}</p>
                            </div>
                        </div>
                    </div>

                    {/* Risk Analysis Card */}
                    <div className={`rounded-2xl shadow-sm border p-6 ${isHighRisk ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'
                        }`}>
                        <div className="flex items-center mb-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${isHighRisk ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                                }`}>
                                {isHighRisk ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                            </div>
                            <h3 className={`font-bold ${isHighRisk ? 'text-red-800' : 'text-green-800'}`}>Inventory Risk Analysis</h3>
                        </div>

                        <div className="space-y-4">
                            {isHighRisk ? (
                                <div className="p-3 bg-white border border-red-200 rounded-xl">
                                    <div className="flex items-start text-red-700">
                                        <AlertTriangle size={16} className="mt-0.5 mr-2 flex-shrink-0" />
                                        <p className="text-xs font-bold leading-relaxed">
                                            {risk.message || "Insufficient stock to fulfill this request along with other pending inquiries."}
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-3 bg-white border border-green-200 rounded-xl">
                                    <div className="flex items-start text-green-700">
                                        <CheckCircle size={16} className="mt-0.5 mr-2 flex-shrink-0" />
                                        <p className="text-xs font-bold leading-relaxed">
                                            Stock is sufficient to fulfill this request.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white p-3 rounded-xl border border-gray-100">
                                    <p className="text-[10px] text-gray-500 uppercase font-black">Stock Required</p>
                                    <p className="text-lg font-black text-gray-900">
                                        {Number(risk.totalRequired || inquiry.inquiry.totalOrderQuantity || 0)}
                                    </p>
                                </div>
                                <div className="bg-white p-3 rounded-xl border border-gray-100">
                                    <p className="text-[10px] text-gray-500 uppercase font-black">Available Net</p>
                                    <p className={`text-lg font-black ${isHighRisk ? 'text-red-600' : 'text-green-600'}`}>
                                        {risk.availableBeforeRequest || '--'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Admin Actions */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                            <TrendingUp size={18} className="mr-2 text-primary-600" />
                            Manage Inquiry
                        </h3>
                        <div className="space-y-3">
                            <Button
                                variant="primary"
                                className="w-full justify-center py-3 font-bold"
                                onClick={() => handleStatusUpdate('APPROVED')}
                                disabled={updating || inquiry.inquiry.status === 'APPROVED'}
                            >
                                <CheckCircle size={18} className="mr-2" />
                                Approve Order
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-center py-3 font-bold text-blue-600 border-blue-200 hover:bg-blue-50"
                                onClick={() => handleStatusUpdate('REVIEWING')}
                                disabled={updating || inquiry.inquiry.status === 'REVIEWING'}
                            >
                                <Info size={18} className="mr-2" />
                                Mark for Review
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-center py-3 font-bold text-red-600 border-red-200 hover:bg-red-50"
                                onClick={() => handleStatusUpdate('REJECTED')}
                                disabled={updating || inquiry.inquiry.status === 'REJECTED'}
                            >
                                <XCircle size={18} className="mr-2" />
                                Reject Inquiry
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminInquiryDetail;
