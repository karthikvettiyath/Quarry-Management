import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Truck, Settings, Users, Activity, Menu, X, LogOut } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const SidebarItem = ({ to, icon: Icon, label, onClick, end }) => (
    <NavLink
        to={to}
        onClick={onClick}
        end={end}
        className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                ? 'bg-orange-500 text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`
        }
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </NavLink>
);

export const DashboardLayout = ({ role }) => {
    const [isSidebarOpen, setSidebarOpen] = React.useState(true);
    const location = useLocation();
    const { userRole, setUserRole } = useAppStore();

    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

    const getNavItems = () => {
        switch (role) {
            case 'admin':
                return [
                    { to: '/admin', icon: LayoutDashboard, label: 'Overview', end: true },
                    { to: '/admin/production', icon: Activity, label: 'Production' },
                    { to: '/admin/dispatch', icon: Truck, label: 'Dispatch' },
                    { to: '/admin/users', icon: Users, label: 'Users' },
                ];
            case 'operator':
                return [
                    { to: '/operator', icon: Activity, label: 'Machine Control', end: true },
                    { to: '/operator/logs', icon: LayoutDashboard, label: 'Logs' },
                ];
            case 'transport':
                return [
                    { to: '/transport', icon: Truck, label: 'Orders', end: true },
                    { to: '/transport/history', icon: Activity, label: 'History' },
                ];
            default:
                return [];
        }
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:relative lg:translate-x-0`}
            >
                <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold tracking-wider text-white">
                        QUARRY<span className="text-orange-500">LINK</span>
                    </h1>
                    <button onClick={toggleSidebar} className="lg:hidden text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex flex-col px-4 py-6 space-y-2">
                    {getNavItems().map((item) => (
                        <SidebarItem key={item.to} {...item} />
                    ))}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
                    <div className="flex items-center space-x-3 mb-4 px-2">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">
                            {role[0].toUpperCase()}
                        </div>
                        <div>
                            <p className="text-sm font-medium capitalize">{role}</p>
                            <p className="text-xs text-slate-500">Online</p>
                        </div>
                    </div>
                    <NavLink to="/" className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:text-red-400 rounded-lg transition-colors">
                        <LogOut size={18} />
                        <span className="text-sm">Logout</span>
                    </NavLink>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                <header className="flex items-center justify-between h-16 px-6 bg-slate-900 border-b border-slate-800 lg:hidden">
                    <button onClick={toggleSidebar} className="text-slate-200">
                        <Menu size={24} />
                    </button>
                    <span className="text-lg font-bold text-slate-100 capitalize">{role} Portal</span>
                    <div className="w-6" /> {/* Spacer */}
                </header>

                <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
