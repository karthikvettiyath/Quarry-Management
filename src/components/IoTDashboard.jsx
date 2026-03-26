import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Activity, AlertTriangle, CheckCircle, Power } from 'lucide-react';

const MachineNode = ({ machine, onToggle }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]';
            case 'idle': return 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]';
            case 'error': return 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse';
            case 'stopped': return 'bg-slate-700';
            default: return 'bg-slate-700';
        }
    };

    return (
        <div className="relative group">
            {/* Connection Line (Left) unless first item */}
            <div className="absolute top-1/2 -left-8 w-8 h-1 bg-slate-700 -z-10" />

            <div className={`
                w-48 p-4 rounded-xl border border-slate-800 bg-slate-900 
                flex flex-col items-center space-y-3 transition-all duration-300
                hover:border-slate-600 hover:-translate-y-1
            `}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 ${getStatusColor(machine.status)}`}>
                    {machine.type === 'crusher' && 'C'}
                    {machine.type === 'screen' && 'S'}
                    {machine.type === 'conveyor' && 'CV'}
                </div>

                <div className="text-center">
                    <p className="font-bold text-white text-sm">{machine.name}</p>
                    <p className={`text-xs font-mono uppercase mt-1 ${machine.status === 'active' ? 'text-green-400' :
                            machine.status === 'error' ? 'text-red-400' : 'text-slate-400'
                        }`}>
                        {machine.status}
                    </p>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                        className={`h-full transition-all duration-1000 ${machine.status === 'active' ? 'bg-green-500' : 'bg-slate-700'
                            }`}
                        style={{ width: `${machine.efficiency}%` }}
                    />
                </div>

                <button
                    onClick={() => onToggle(machine.id)}
                    className="flex items-center space-x-2 text-xs text-slate-400 hover:text-white transition-colors"
                >
                    <Power size={12} />
                    <span>{machine.status === 'stopped' ? 'Start' : 'Stop'}</span>
                </button>
            </div>
            {/* Connection Line (Right) unless last item - handled by container grid/flex */}
        </div>
    );
};

export const IoTDashboard = () => {
    const { machines, toggleMachine } = useAppStore();

    // Group machines to visualize flow? Or just list them for now.
    // Let's assume a linear flow for visualization simplicity: Conveyor -> Crusher 1 -> Crusher 2 -> Screen

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 overflow-x-auto">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Activity className="text-orange-500" />
                    Live Plant Diagram
                </h3>
                <div className="flex gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Active</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Idle</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Error</span>
                </div>
            </div>

            <div className="flex items-center gap-8 min-w-max pb-4 px-4">
                {/* Visual "Input" */}
                <div className="text-center opacity-50">
                    <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center mx-auto mb-2 border border-slate-700">
                        <span className="text-2xl">🪨</span>
                    </div>
                    <p className="text-xs">Raw Stone</p>
                </div>

                {/* Machines Chain */}
                {machines.map((machine, index) => (
                    <React.Fragment key={machine.id}>
                        <div className="h-1 w-8 bg-slate-700"></div> {/* Connector */}
                        <MachineNode machine={machine} onToggle={toggleMachine} />
                    </React.Fragment>
                ))}

                {/* Visual "Output" */}
                <div className="h-1 w-8 bg-slate-700"></div>
                <div className="text-center opacity-50">
                    <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center mx-auto mb-2 border border-slate-700">
                        <span className="text-2xl">🏗️</span>
                    </div>
                    <p className="text-xs">Product</p>
                </div>
            </div>
        </div>
    );
};
