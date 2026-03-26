import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { IoTDashboard } from '../components/IoTDashboard';
import { StockCharts } from '../components/StockCharts';
import { Power } from 'lucide-react';

// Stats Card Component
const StatCard = ({ label, value, unit, trend }) => (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <p className="text-slate-400 text-sm mb-1">{label}</p>
        <div className="flex items-end space-x-2">
            <span className="text-3xl font-bold text-white">{value}</span>
            <span className="text-slate-500 mb-1">{unit}</span>
        </div>
        {trend && (
            <div className={`text-xs mt-2 ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {trend > 0 ? '+' : ''}{trend}% from yesterday
            </div>
        )}
    </div>
);

export const AdminDashboard = () => {
    const { stock, machines } = useAppStore();
    const activeMachines = machines.filter(m => m.status === 'active').length;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Total Production (Today)" value="1,240" unit="tons" trend={12} />
                <StatCard label="Active Machinery" value={`${activeMachines}/${machines.length}`} unit="units" />
                <StatCard label="M-Sand Stock" value={stock.mSand} unit="tons" />
                <StatCard label="P-Sand Stock" value={stock.pSand} unit="tons" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
                {/* IoT Dashboard - Full Width */}
                <IoTDashboard />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Stock Analysis */}
                <StockCharts />

                {/* Recent Activity / Production Log */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-96 overflow-y-auto">
                    <h3 className="text-lg font-bold text-white mb-4">Recent Alerts & Logs</h3>
                    <div className="space-y-4">
                        {[
                            { time: '10:42 AM', msg: 'Conveyor Belt Main started', type: 'info' },
                            { time: '10:15 AM', msg: 'Vibrating Screen B error cleared', type: 'success' },
                            { time: '09:30 AM', msg: 'Primary Jaw Crusher efficiency drop (85%)', type: 'warning' },
                            { time: '08:00 AM', msg: 'Shift A Started', type: 'info' },
                            { time: '07:45 AM', msg: 'System check complete', type: 'success' },
                        ].map((log, i) => (
                            <div key={i} className="flex items-start space-x-3 text-sm pb-3 border-b border-slate-800 last:border-0 border-opacity-50">
                                <span className="text-slate-500 font-mono whitespace-nowrap">{log.time}</span>
                                <span className={log.type === 'error' ? 'text-red-400' : log.type === 'warning' ? 'text-yellow-400' : 'text-slate-300'}>
                                    {log.msg}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const OperatorInterface = () => {
    const { machines, toggleMachine } = useAppStore();

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Operator Console</h2>
                <div className="bg-slate-800 px-4 py-2 rounded-lg text-slate-300">
                    Shift: <span className="text-white font-bold">Morning (A)</span>
                </div>
            </div>

            <section>
                <h3 className="text-xl font-bold text-slate-400 mb-4">Machine Controls</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {machines.map(machine => (
                        <div
                            key={machine.id}
                            onClick={() => toggleMachine(machine.id)}
                            className={`
                                p-6 rounded-xl border-2 cursor-pointer transition-all active:scale-95 select-none
                                flex items-center justify-between
                                ${machine.status === 'active'
                                    ? 'bg-green-900/20 border-green-500/50 hover:bg-green-900/30'
                                    : machine.status === 'error'
                                        ? 'bg-red-900/20 border-red-500 hover:bg-red-900/30'
                                        : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'
                                }
                            `}
                        >
                            <div>
                                <h4 className="font-bold text-lg text-white">{machine.name}</h4>
                                <p className={`uppercase font-mono text-sm mt-1 ${machine.status === 'active' ? 'text-green-400' : 'text-slate-400'
                                    }`}>{machine.status}</p>
                            </div>
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${machine.status === 'active' ? 'border-green-500 bg-green-500 text-black' : 'border-slate-600 bg-slate-800 text-slate-400'
                                }`}>
                                <Power size={24} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 className="text-xl font-bold text-slate-400 mb-4">Production Log</h3>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-slate-400 mb-2">Material Type</label>
                                <select className="w-full bg-slate-800 border-slate-700 text-white rounded-lg p-3 focus:outline-none focus:border-orange-500">
                                    <option>M-Sand</option>
                                    <option>P-Sand</option>
                                    <option>Aggregates (20mm)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-slate-400 mb-2">Quantity (Tons)</label>
                                <input type="number" className="w-full bg-slate-800 border-slate-700 text-white rounded-lg p-3 focus:outline-none focus:border-orange-500" placeholder="0" />
                            </div>
                        </div>
                        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-lg transition-colors">
                            LOG OUTPUT
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export const TransportPortal = () => {
    const { orders } = useAppStore();

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Logistics Portal</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    + New Material Request
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Orders */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-slate-400 font-bold uppercase text-sm tracking-wider">Active Orders</h3>
                    {orders.map(order => (
                        <div key={order.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                            <div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-orange-500 font-bold">{order.id}</span>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                            order.status === 'dispatched' ? 'bg-green-500/10 text-green-500' :
                                                'bg-slate-700 text-slate-300'
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                                <h4 className="text-white font-medium mt-1">{order.item} - {order.quantity} Tons</h4>
                                <p className="text-sm text-slate-500">{order.client}</p>
                            </div>
                            <div className="text-right">
                                <button className="text-sm text-blue-400 hover:text-blue-300">Track</button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Status / Weather / Timeline */}
                <div className="space-y-6">
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                        <h3 className="text-white font-bold mb-4">Gate Status</h3>
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-slate-400">Entry Gate</span>
                            <span className="text-green-500 font-bold">Open</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-400">Weighbridge</span>
                            <span className="text-green-500 font-bold">Active</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
