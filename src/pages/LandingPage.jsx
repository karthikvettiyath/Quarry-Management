import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HardHat, Truck } from 'lucide-react';

const RoleCard = ({ to, icon: Icon, title, description, color }) => (
    <Link
        to={to}
        className="group relative flex flex-col items-center p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:border-orange-500/50 hover:bg-slate-800/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer"
    >
        <div className={`p-4 rounded-full bg-slate-800 ${color} group-hover:bg-slate-700 transition-colors mb-4`}>
            <Icon size={40} className="text-current" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-center text-sm">{description}</p>

        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl" />
    </Link>
);

export const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center mb-16 relative z-10">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
                    QUARRY<span className="text-orange-500">LINK</span>
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                    Smart Quarry Automation & Material Management System.
                    <br />Select your role to proceed.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full relative z-10">
                <RoleCard
                    to="/admin"
                    icon={ShieldCheck}
                    title="Admin"
                    description="Command Center. Monitor IoT dashboard, manage users, and track production."
                    color="text-red-400"
                />
                <RoleCard
                    to="/operator"
                    icon={HardHat}
                    title="Operator"
                    description="On-ground Machinery. Log production inputs and monitor equipment status."
                    color="text-yellow-400"
                />
                <RoleCard
                    to="/transport"
                    icon={Truck}
                    title="Transport"
                    description="Logistics & Delivery. Request materials and track orders."
                    color="text-blue-400"
                />
            </div>
        </div>
    );
};
