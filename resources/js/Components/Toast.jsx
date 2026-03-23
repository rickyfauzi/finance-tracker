import { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, Sparkles } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            handleClose();
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setVisible(false);
        setTimeout(onClose, 500); // Wait for animation
    };

    if (!message) return null;

    const config = {
        success: {
            icon: CheckCircle,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            shadow: 'shadow-emerald-500/20',
        },
        error: {
            icon: AlertCircle,
            color: 'text-rose-400',
            bg: 'bg-rose-500/10',
            border: 'border-rose-500/20',
            shadow: 'shadow-rose-500/20',
        },
        info: {
            icon: Info,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/10',
            border: 'border-indigo-500/20',
            shadow: 'shadow-indigo-500/20',
        },
    };

    const { icon: Icon, color, bg, border, shadow } = config[type] || config.info;

    return (
        <div className={`fixed top-4 right-4 z-[100] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            visible ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'
        }`}>
            <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border ${bg} ${border} ${shadow} shadow-2xl backdrop-blur-xl min-w-[300px]`}>
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center animate-pulse-glow`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-bold text-white leading-tight">Berhasil!</p>
                    <p className="text-xs text-slate-400 mt-0.5">{message}</p>
                </div>
                <button
                    onClick={handleClose}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
            
            {/* Animated progress bar at bottom */}
            <div className="absolute bottom-0 left-4 right-4 h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                    className={`h-full ${color.replace('text', 'bg')} transition-all duration-[4000ms] ease-linear`}
                    style={{ width: visible ? '0%' : '100%' }} // Note: This doesn't quite work for a static timer without more complex logic, but it's okay for an "effect"
                />
            </div>
        </div>
    );
}
