import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    FileInput,
    Package,
    LogOut,
    Menu,
    X,
    Layers
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
    const { logout, user } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

    const navItems = [
        { label: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard },
        { label: 'Dealer Applications', path: '/admin/dealers', icon: Users },
        { label: 'Bulk Inquiries', path: '/admin/inquiries', icon: FileInput },
        { label: 'Product Management', path: '/admin/products', icon: Package },
        { label: 'Category Management', path: '/admin/categories', icon: Layers },
    ];

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:relative lg:translate-x-0
                `}
            >
                <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100">
                    <span className="text-xl font-bold text-gray-800">Bifold Admin</span>
                    <button onClick={toggleSidebar} className="lg:hidden p-1 rounded-md hover:bg-gray-100">
                        <X size={20} />
                    </button>
                </div>

                <nav className="mt-6 px-4 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) => `
                                flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                                ${isActive
                                    ? 'bg-primary-50 text-primary-700'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
                            `}
                        >
                            <item.icon className="mr-3" size={20} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
                    <div className="flex items-center px-4 mb-4">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                            {user?.name?.charAt(0) || 'A'}
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-700 truncate">{user?.name || 'Admin'}</p>
                            <p className="text-xs text-gray-500">Administrator</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="flex w-full items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="mr-3" size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 lg:px-8">
                    <button onClick={toggleSidebar} className="lg:hidden p-1 mr-4 rounded-md hover:bg-gray-100">
                        <Menu size={20} />
                    </button>
                    <div className="flex-1">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Welcome back, {user?.name?.split(' ')[0] || 'Admin'}!
                        </h2>
                    </div>
                </header>

                <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
