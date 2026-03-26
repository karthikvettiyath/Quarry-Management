import { create } from 'zustand'

export const useAppStore = create((set) => ({
    userRole: 'admin', // default for dev testing
    setUserRole: (role) => set({ userRole: role }),

    // Machines Data (Mock)
    machines: [
        { id: 1, name: 'Primary Jaw Crusher', status: 'active', efficiency: 92, type: 'crusher' },
        { id: 2, name: 'Secondary Cone Crusher', status: 'active', efficiency: 88, type: 'crusher' },
        { id: 3, name: 'Vibrating Screen A', status: 'idle', efficiency: 0, type: 'screen' },
        { id: 4, name: 'Conveyor Belt Main', status: 'active', efficiency: 100, type: 'conveyor' },
        { id: 5, name: 'Vibrating Screen B', status: 'error', efficiency: 0, type: 'screen' },
    ],
    toggleMachine: (id) => set((state) => ({
        machines: state.machines.map(m =>
            m.id === id ? { ...m, status: m.status === 'active' ? 'stopped' : m.status === 'stopped' ? 'active' : 'active' } : m
        )
    })),

    // Stock Data (Mock in Tons)
    stock: {
        rawStone: 1500,
        mSand: 320,
        pSand: 180,
        aggregates: 450
    },
    updateStock: (type, amount) => set((state) => ({
        stock: { ...state.stock, [type]: state.stock[type] + amount }
    })),

    // Production Log
    logs: [
        { id: 1, type: 'Production', message: 'M-Sand Lot #402 produced', timestamp: '10:00 AM' },
        { id: 2, type: 'Alert', message: 'Screen B reported vibration error', timestamp: '10:15 AM' },
    ],
    addLog: (log) => set((state) => ({ logs: [{ ...log, id: Date.now(), timestamp: new Date().toLocaleTimeString() }, ...state.logs] })),

    // Users (Mock)
    users: [
        { id: 1, name: 'John Doe', role: 'operator', status: 'active' },
        { id: 2, name: 'Transport Co.', role: 'transport', status: 'active' },
        { id: 3, name: 'Admin User', role: 'admin', status: 'active' },
    ],
    addUser: (user) => set((state) => ({ users: [...state.users, { ...user, id: Date.now() }] })),
    removeUser: (id) => set((state) => ({ users: state.users.filter(u => u.id !== id) })),

    // Orders (Mock)
    orders: [
        { id: 'ORD-001', client: 'ABC Construction', item: 'M-Sand', quantity: 20, status: 'pending', date: '2026-02-04' },
        { id: 'ORD-002', client: 'City Builders', item: 'Aggregates', quantity: 15, status: 'dispatched', date: '2026-02-03' },
        { id: 'ORD-003', client: 'Metro Corp', item: 'P-Sand', quantity: 50, status: 'pending', date: '2026-02-05' },
    ],
    addOrder: (order) => set((state) => ({ orders: [...state.orders, { ...order, id: `ORD-${Date.now()}`, status: 'pending', date: new Date().toISOString().split('T')[0] }] })),
    updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
    })),
}))
