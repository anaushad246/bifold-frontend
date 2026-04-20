import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';
import { Check, X, Clock, MapPin, Phone, Building } from 'lucide-react';
import Button from '../../components/common/Button';

const AdminDealers = () => {
    const [dealers, setDealers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDealers = async () => {
        try {
            setLoading(true);
            const response = await api.get('/users/admin/dealers');
            setDealers(response.data.data);
        } catch (error) {
            console.error('Error fetching dealers:', error);
            toast.error('Failed to load dealer applications');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDealers();
    }, []);

    const handleStatusUpdate = async (userId, status) => {
        try {
            await api.patch(`/users/admin/dealers/${userId}/status`, { status });
            toast.success(`Dealer ${status.toLowerCase()} successfully`);
            fetchDealers(); // Refresh list
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update dealer status');
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'APPROVED':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'REJECTED':
                return 'bg-red-100 text-red-700 border-red-200';
            case 'PENDING':
            default:
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Dealer Applications</h1>
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                    {dealers.length} Applications
                </span>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Business Info</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact Details</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {dealers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                                        No dealer applications found.
                                    </td>
                                </tr>
                            ) : (
                                dealers.map((dealer) => (
                                    <tr key={dealer._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                                    <Building size={20} />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-gray-900">{dealer.businessName || dealer.fullName}</div>
                                                    <div className="text-xs text-gray-500">Joined: {new Date(dealer.createdAt).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 flex items-center">
                                                <Phone size={14} className="mr-2 text-gray-400" />
                                                {dealer.phoneNumber || 'N/A'}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">{dealer.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 flex items-center">
                                                <MapPin size={14} className="mr-2 text-gray-400" />
                                                {dealer.city || 'N/A'}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">{dealer.state || ''}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusStyle(dealer.accountStatus)}`}>
                                                {dealer.accountStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            {dealer.accountStatus === 'PENDING' ? (
                                                <>
                                                    <button
                                                        onClick={() => handleStatusUpdate(dealer._id, 'APPROVED')}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(dealer._id, 'REJECTED')}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Reject"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </>
                                            ) : (
                                                <span className="text-xs text-gray-400 italic">No action needed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDealers;
