import { X, AlertTriangle, Info, HelpCircle } from 'lucide-react';

export default function ConfirmModal({ 
    show, 
    onClose, 
    onConfirm, 
    title = 'Apakah Anda yakin?', 
    message = 'Tindakan ini tidak dapat dibatalkan.', 
    confirmText = 'Ya, Hapus', 
    cancelText = 'Batal',
    type = 'danger',
    loading = false
}) {
    if (!show) return null;

    const config = {
        danger: {
            icon: AlertTriangle,
            color: 'text-rose-400',
            bg: 'bg-rose-500/15',
            btn: 'btn-danger',
        },
        warning: {
            icon: AlertTriangle,
            color: 'text-amber-400',
            bg: 'bg-amber-500/15',
            btn: 'bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-500/20 px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95',
        },
        info: {
            icon: Info,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/15',
            btn: 'btn-primary',
        }
    };

    const { icon: Icon, color, bg, btn } = config[type] || config.danger;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" 
                onClick={!loading ? onClose : undefined} 
            />
            
            <div className="relative w-full max-w-sm bg-slate-900 rounded-2xl border border-slate-800/60 shadow-2xl p-6 animate-scale-in">
                {!loading && (
                    <button 
                        onClick={onClose} 
                        className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-all"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-5 animate-bounce-subtle`}>
                    <Icon className={`w-8 h-8 ${color}`} />
                </div>

                <h2 className="text-xl font-extrabold text-white text-center mb-2">{title}</h2>
                <p className="text-sm text-slate-400 text-center mb-8 px-2 leading-relaxed">
                    {message}
                </p>

                <div className="flex flex-col gap-3">
                    <button 
                        onClick={onConfirm} 
                        disabled={loading}
                        className={`${btn} w-full py-3`}
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Memproses...
                            </span>
                        ) : confirmText}
                    </button>
                    {!loading && (
                        <button 
                            onClick={onClose} 
                            className="text-sm font-bold text-slate-500 hover:text-white py-2 transition-colors"
                        >
                            {cancelText}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
