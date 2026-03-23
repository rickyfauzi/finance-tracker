import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Toast from '@/Components/Toast';
import Dropdown from '@/Components/Dropdown';
import {
    LayoutDashboard,
    ArrowLeftRight,
    User,
    Menu,
    X,
    LogOut,
    Wallet,
    Settings,
} from 'lucide-react';

const navItems = [
    { label: 'Dashboard', href: 'dashboard', icon: LayoutDashboard },
    { label: 'Transaksi', href: 'transactions.index', icon: ArrowLeftRight },
];

export default function AuthenticatedLayout({ children }) {
    const { auth, flash } = usePage().props;
    const user = auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (flash.success) {
            setToast({ message: flash.success, type: 'success' });
        } else if (flash.error) {
            setToast({ message: flash.error, type: 'error' });
        } else if (flash.message) {
            setToast({ message: flash.message, type: 'info' });
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-slate-950">
            {/* ===== MOBILE OVERLAY ===== */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ===== DESKTOP SIDEBAR ===== */}
            <aside
                className={`fixed top-0 left-0 z-50 h-full w-[260px] bg-slate-950 border-r border-slate-800/50 transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } hidden lg:block`}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-800/50">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-pulse-glow">
                        <Wallet className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <span className="text-base font-bold text-gradient">FinanceApp</span>
                        <p className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">Personal Tracker</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="px-3 py-6 space-y-1">
                    <p className="px-3 mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
                        Menu Utama
                    </p>
                    {navItems.map((item) => {
                        const isActive = route().current(item.href);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={route(item.href)}
                                className={`group flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                                    isActive
                                        ? 'bg-gradient-to-r from-indigo-500/15 to-violet-500/10 text-white border border-indigo-500/20 shadow-lg shadow-indigo-500/10'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`}
                            >
                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${
                                    isActive
                                        ? 'bg-indigo-500/20 text-indigo-400'
                                        : 'bg-slate-800/50 text-slate-500 group-hover:bg-slate-700/50 group-hover:text-slate-300'
                                }`}>
                                    <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.5 : 1.5} />
                                </div>
                                {item.label}
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User section at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-slate-800/50">
                    <Dropdown>
                        <Dropdown.Trigger>
                            <button className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-left hover:bg-slate-800/50 transition-all duration-300 group">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-500/20">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                </div>
                                <Settings className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:rotate-90 transition-all duration-500" />
                            </button>
                        </Dropdown.Trigger>
                        <Dropdown.Content align="left" contentClasses="py-1 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 backdrop-blur-xl">
                            <Dropdown.Link href={route('profile.edit')}>
                                Profile
                            </Dropdown.Link>
                            <Dropdown.Link href={route('logout')} method="post" as="button">
                                Logout
                            </Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </div>
            </aside>

            {/* ===== DESKTOP MAIN CONTENT ===== */}
            <div className="hidden lg:block lg:pl-[260px] min-h-screen">
                {/* Top bar */}
                <header className="sticky top-0 z-30 flex items-center gap-4 px-8 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
                    <div className="flex-1" />
                    <div className="flex items-center gap-3 text-sm">
                        <span className="text-slate-500">Selamat datang,</span>
                        <span className="font-semibold text-white">{user.name}</span>
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>

            {/* ===== MOBILE APP LAYOUT ===== */}
            <div className="lg:hidden min-h-screen pb-20">
                {/* Mobile header */}
                <header className="sticky top-0 z-30 flex items-center gap-3 px-4 h-14 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/30">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Wallet className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-bold text-gradient">FinanceApp</span>
                    <div className="flex-1" />
                    <Dropdown>
                        <Dropdown.Trigger>
                            <button className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform">
                                {user.name.charAt(0).toUpperCase()}
                            </button>
                        </Dropdown.Trigger>
                        <Dropdown.Content align="right" contentClasses="py-1 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 backdrop-blur-xl min-w-[160px]">
                            <div className="px-4 py-2 border-b border-slate-800/50">
                                <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            </div>
                            <Dropdown.Link href={route('profile.edit')} className="flex items-center gap-2 text-slate-300">
                                <Settings className="w-4 h-4" />
                                Settings
                            </Dropdown.Link>
                            <Dropdown.Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 text-rose-400">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </header>

                {/* Mobile page content */}
                <main className="px-4 py-4">
                    {children}
                </main>

                {/* ===== MOBILE BOTTOM TAB BAR ===== */}
                <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-2xl border-t border-slate-800/50 pb-safe">
                    <div className="flex items-center justify-around px-2 h-16">
                        {navItems.map((item) => {
                            const isActive = route().current(item.href);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={route(item.href)}
                                    className={`flex flex-col items-center justify-center gap-1 w-16 py-1 rounded-xl transition-all duration-300 ${
                                        isActive ? '' : 'opacity-50'
                                    }`}
                                >
                                    <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                                        isActive
                                            ? 'bg-indigo-500/20'
                                            : ''
                                    }`}>
                                        <Icon
                                            className={`w-5 h-5 transition-all duration-300 ${
                                                isActive ? 'text-indigo-400' : 'text-slate-400'
                                            }`}
                                            strokeWidth={isActive ? 2.5 : 1.5}
                                        />
                                        {isActive && (
                                            <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-400" />
                                        )}
                                    </div>
                                    <span className={`text-[10px] font-semibold tracking-wide transition-colors duration-300 ${
                                        isActive ? 'text-indigo-400' : 'text-slate-500'
                                    }`}>
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            </div>
            {/* ===== OVERLAYS ===== */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}
