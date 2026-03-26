import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { useAppStore } from '../store/useAppStore';

export const StockCharts = () => {
    const { stock } = useAppStore();

    const data = [
        { name: 'Raw Stone', value: stock.rawStone, color: '#94a3b8' }, // Slate 400
        { name: 'M-Sand', value: stock.mSand, color: '#f97316' }, // Orange 500
        { name: 'P-Sand', value: stock.pSand, color: '#eab308' }, // Yellow 500
        { name: 'Aggregates', value: stock.aggregates, color: '#3b82f6' }, // Blue 500
    ];

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-96 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6">Stock Analysis</h3>
            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis
                            dataKey="name"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                            cursor={{ fill: '#1e293b' }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
