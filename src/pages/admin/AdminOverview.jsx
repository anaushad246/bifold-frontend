import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Users, FileText, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminOverview = () => {
    const [stats, setStats] = useState({
        pendingDealers: 0,
        pendingInquiries: 0,
        totalDealers: 0,
        totalInquiries: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const [dealersRes, inquiriesRes] = await Promise.all([
                    api.get('/users/admin/dealers'),
                    api.get('/inquiries/admin/all')
                ]);

                const dealers = dealersRes.data.data;
                const inquiries = inquiriesRes.data.data;

                setStats({
                    pendingDealers: dealers.filter(d => d.role === 'USER' && !d.isRejected).length,
                    pendingInquiries: inquiries.filter(i => i.status === 'PENDING').length,
                    totalDealers: dealers.length,
                    totalInquiries: inquiries.length
                });
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        {
            label: 'Pending Dealers',
            value: stats.pendingDealers,
            icon: Users,
            color: 'text-amber-600',
            bg: 'bg-amber-50',
            link: '/admin/dealers',
            description: 'Awaiting approval'
        },
        {
            label: 'Pending Inquiries',
            value: stats.pendingInquiries,
            icon: FileText,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            link: '/admin/inquiries',
            description: 'Active bulk requests'
        },
        {
            label: 'Total Dealers',
            value: stats.totalDealers,
            icon: Users,
            color: 'text-green-600',
            bg: 'bg-green-50',
            link: '/admin/dealers',
            description: 'Approved partners'
        },
        {
            label: 'Total Inquiries',
            value: stats.totalInquiries,
            icon: FileText,
            color: 'text-purple-600',
            bg: 'bg-purple-50',
            link: '/admin/inquiries',
            description: 'Lifetime requests'
        }
    ];

    if (loading) {
        return (
            <div className="animate-pulse">
                <div className="h-8 w-48 bg-gray-200 rounded mb-8"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-32 bg-gray-100 rounded-2xl"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-8">System Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {statCards.map((card, idx) => (
                    <Link
                        key={idx}
                        to={card.link}
                        className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                    >
                        <div className="flex justify-between items-start">
                            <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                                <card.icon size={24} />
                            </div>
                            <ArrowRight size={16} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                        </div>
                        <div className="mt-4">
                            <h3 className="text-sm font-medium text-gray-500">{card.label}</h3>
                            <div className="flex items-baseline space-x-2">
                                <p className="text-2xl font-black text-gray-900">{card.value}</p>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{card.description}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 lg:p-12 text-white shadow-xl shadow-primary-100 relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-3xl font-extrabold mb-4">Quick Actions</h2>
                    <p className="text-primary-100 mb-8 text-lg">
                        Manage your wholesale operations efficiently. Review pending dealer applications and provide risk analysis for bulk inquiries.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/admin/products"
                            className="px-6 py-3 bg-white text-primary-700 rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-sm"
                        >
                            Manage Inventory
                        </Link>
                        <Link
                            to="/admin/dealers"
                            className="px-6 py-3 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-400 transition-colors"
                        >
                            Approve Dealers
                        </Link>
                    </div>
                </div>

                {/* Decorative element */}
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-0 right-0 -mb-12 -mr-12 w-96 h-96 bg-primary-400 rounded-full opacity-10 blur-3xl"></div>
            </div>
        </div>
    );
};

export default AdminOverview;
