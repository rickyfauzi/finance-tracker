import { Link } from '@inertiajs/react';
import { Wallet } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-950 flex relative overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px] animate-blob" />
                <div className="absolute top-1/3 -right-20 w-72 h-72 bg-violet-600/20 rounded-full blur-[100px] animate-blob delay-200" />
                <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] animate-blob delay-500" />
                <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] animate-blob delay-700" />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Left side - branding (desktop only) */}
            <div className="hidden lg:flex flex-1 flex-col justify-center items-center p-12 relative">
                <div className="max-w-md text-center animate-fade-up">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30 mx-auto mb-8 animate-float">
                        <Wallet className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-extrabold mb-4 text-gradient animate-gradient bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">
                        FinanceApp
                    </h1>
                    <p className="text-lg text-slate-400 leading-relaxed mb-8">
                        Kelola keuangan pribadimu dengan mudah dan cerdas. Lacak pemasukan, pengeluaran, dan capai tujuan finansialmu.
                    </p>

                    {/* Feature pills */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {['Dashboard Interaktif', 'Chart Analytics', 'Multi Kategori', 'Format IDR'].map((feat, i) => (
                            <span
                                key={feat}
                                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 backdrop-blur-sm animate-fade-up"
                                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                            >
                                {feat}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Features list */}
                <div className="flex flex-wrap justify-center gap-3 animate-fade-up delay-300">
                    {['Pelacakan Cepat', 'Analisis Akurat', 'Keamanan Terjamin'].map((feat, i) => (
                        <div key={feat} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-400">
                            <div className="w-1 h-1 rounded-full bg-indigo-500" />
                            {feat}
                        </div>
                    ))}
                </div>
            </div>


            {/* Right side - form */}
            <div className="w-full lg:w-[480px] flex flex-col justify-center items-center p-6 sm:p-12 relative">
                {/* Mobile logo */}
                <div className="lg:hidden mb-8 text-center animate-fade-up">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30 mx-auto mb-4 animate-float">
                        <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-extrabold text-gradient">FinanceApp</h1>
                </div>

                <div className="w-full max-w-sm animate-scale-in delay-200">
                    {children}
                </div>
            </div>
        </div>
    );
}
