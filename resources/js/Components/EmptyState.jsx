import { Wallet } from 'lucide-react';

export default function EmptyState({
    title = 'Belum ada data',
    message = 'Mulai tambahkan transaksi pertamamu!',
    icon: Icon = Wallet,
    action,
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 animate-float">
                <Icon className="w-10 h-10 text-indigo-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-slate-500 text-center max-w-sm mb-6">{message}</p>
            {action && action}
        </div>
    );
}
