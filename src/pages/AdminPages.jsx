import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Check, X, Trash2, Plus, User } from 'lucide-react';

export const ProductionAnalytics = () => {
    // Helper function to generate mock historical data
    const generateData = () => {
        return Array.from({ length: 7 }, (_, i) => ({
            day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
            mSand: Math.floor(Math.random() * 200) + 100,
            pSand: Math.floor(Math.random() * 150) + 50,
            agg: Math.floor(Math.random() * 300) + 100,
        }));
    };
    const data = generateData();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Production Analytics</h2>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <p className="text-slate-400 mb-4">Weekly Production Trends (Tons)</p>
                <div className="space-y-4">
                    {data.map((d, i) => (
                        <div key={i} className="flex items-center space-x-4">
                            <span className="w-10 text-slate-500 text-sm">{d.day}</span>
                            <div className="flex-1 flex h-4 rounded-full overflow-hidden bg-slate-800">
                                <div style={{ width: `${(d.mSand / 600) * 100}%` }} className="bg-orange-500 h-full" title={`M-Sand: ${d.mSand}`} />
                                <div style={{ width: `${(d.pSand / 600) * 100}%` }} className="bg-yellow-500 h-full" title={`P-Sand: ${d.pSand}`} />
                                <div style={{ width: `${(d.agg / 600) * 100}%` }} className="bg-blue-500 h-full" title={`Aggregates: ${d.agg}`} />
                            </div>
                            <span className="w-12 text-right text-slate-300 text-sm">{d.mSand + d.pSand + d.agg}</span>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center space-x-6 mt-6 text-sm">
                    <span className="flex items-center"><span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>M-Sand</span>
                    <span className="flex items-center"><span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>P-Sand</span>
                    <span className="flex items-center"><span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Aggregates</span>
                </div>
            </div>
        </div>
    );
};

export const DispatchManagement = () => {
    const { orders, updateOrderStatus } = useAppStore();
    const pendingOrders = orders.filter(o => o.status === 'pending');
    const processedOrders = orders.filter(o => o.status !== 'pending');

    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Dispatch Control</h2>

            {/* Pending Orders */}
            <section>
                <h3 className="text-lg font-bold text-orange-400 mb-4">Pending Approval ({pendingOrders.length})</h3>
                <div className="grid gap-4">
                    {pendingOrders.length === 0 && <p className="text-slate-500 italic">No pending orders.</p>}
                    {pendingOrders.map(order => (
                        <div key={order.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-slate-400">{order.id}</span>
                                    <span className="text-white font-bold">{order.client}</span>
                                </div>
                                <p className="text-sm text-slate-400 mt-1">
                                    Requested: <span className="text-white">{order.quantity} Tons</span> of <span className="text-orange-400">{order.item}</span>
                                </p>
                                <p className="text-xs text-slate-500 mt-1">{order.date}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => updateOrderStatus(order.id, 'dispatched')}
                                    className="flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-500 hover:bg-green-500/20 rounded-lg transition-colors border border-green-500/30"
                                >
                                    <Check size={18} /> Approve
                                </button>
                                <button
                                    onClick={() => updateOrderStatus(order.id, 'rejected')}
                                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/30"
                                >
                                    <X size={18} /> Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* History */}
            <section>
                <h3 className="text-lg font-bold text-slate-400 mb-4">Dispatch History</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-400">
                        <thead className="bg-slate-900 text-slate-200 uppercase font-bold">
                            <tr>
                                <th className="p-4 rounded-tl-lg">Order ID</th>
                                <th className="p-4">Client</th>
                                <th className="p-4">Item</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 rounded-tr-lg">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                            {processedOrders.map(order => (
                                <tr key={order.id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="p-4 font-mono">{order.id}</td>
                                    <td className="p-4 text-white font-medium">{order.client}</td>
                                    <td className="p-4">{order.quantity}t {order.item}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'dispatched' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                            }`}>
                                            {order.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-4">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export const UserAdministration = () => {
    const { users, addUser, removeUser } = useAppStore();
    const [isAdding, setIsAdding] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', role: 'operator' });

    const handleAdd = (e) => {
        e.preventDefault();
        addUser({ ...newUser, status: 'active' });
        setIsAdding(false);
        setNewUser({ name: '', role: 'operator' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">User Management</h2>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <Plus size={20} /> Add User
                </button>
            </div>

            {isAdding && (
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl animate-in fade-in slide-in-from-top-4">
                    <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="flex-1 w-full">
                            <label className="block text-slate-400 mb-2">Name</label>
                            <input
                                className="w-full bg-slate-800 border box-border border-slate-700 rounded-lg p-2 text-white"
                                value={newUser.name}
                                onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="w-full md:w-48">
                            <label className="block text-slate-400 mb-2">Role</label>
                            <select
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white"
                                value={newUser.role}
                                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                            >
                                <option value="admin">Admin</option>
                                <option value="operator">Operator</option>
                                <option value="transport">Transport</option>
                            </select>
                        </div>
                        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg">Save</button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map(user => (
                    <div key={user.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-slate-600 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                                <User size={20} />
                            </div>
                            <div>
                                <h4 className="text-white font-bold">{user.name}</h4>
                                <p className="text-xs text-slate-500 uppercase font-mono bg-slate-800 inline-block px-1.5 py-0.5 rounded mt-1">{user.role}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => removeUser(user.id)}
                            className="text-slate-600 hover:text-red-500 transition-colors p-2"
                            title="Remove User"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
