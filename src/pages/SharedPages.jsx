import React from 'react';
import { useAppStore } from '../store/useAppStore';

export const DailyLogs = () => {
    const { logs } = useAppStore();

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white">Daily Logs</h2>
            <div className="bg-slate-900 border border-slate-800 text-white shadow-xl overflow-hidden rounded-xl">
                <div className="divide-y divide-slate-800">
                    {logs.map((log) => (
                        <div key={log.id} className={`p-4 flex items-center space-x-4 hover:bg-slate-800/50 transition-colors border-l-4 ${log.type === 'Alert' ? 'border-red-500 bg-red-500/5' :
                                log.type === 'Production' ? 'border-green-500' : 'border-slate-500'
                            }`}>
                            <span className="text-slate-400 font-mono text-sm min-w-[80px]">{log.timestamp}</span>
                            <div className="flex-1">
                                <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded mr-2 ${log.type === 'Alert' ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-300'
                                    }`}>
                                    {log.type}
                                </span>
                                <span className="text-slate-200">{log.message}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const OrderHistory = () => {
    const { orders } = useAppStore();
    // In a real app, filter for current user
    const userOrders = orders;

    return (
        <div className="space-y-6 text-white text-center">
            <h2 className="text-2xl font-bold">Your Order History</h2>
            <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-xl">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-950 text-slate-200 uppercase font-bold sticky top-0">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Item</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {userOrders.map(order => (
                            <tr key={order.id} className="hover:bg-slate-800/50 transition-colors">
                                <td className="p-4 font-mono text-orange-400">{order.id}</td>
                                <td className="p-4 font-medium text-white">{order.item}</td>
                                <td className="p-4">{order.quantity} Tons</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'dispatched' ? 'bg-green-500/10 text-green-500' :
                                            order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                                'bg-red-500/10 text-red-500'
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4">{order.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
