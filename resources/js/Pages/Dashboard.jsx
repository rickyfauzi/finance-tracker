import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import MonthlyChart from '@/Components/MonthlyChart';
import CategoryDoughnutChart from '@/Components/CategoryDoughnutChart';
import EmptyState from '@/Components/EmptyState';
import { Head, Link } from '@inertiajs/react';
import { formatCurrency, formatDateShort } from '@/utils/helpers';
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
    ArrowRight,
    BarChart3,
    PieChart,
    Plus,
} from 'lucide-react';

export default function Dashboard({ summary, monthlyData, categoryBreakdown, recentTransactions }) {
    const hasTransactions = recentTransactions && recentTransactions.length > 0;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="space-y-6">
                {/* Page Header */}
                <div className="animate-fade-up">
                    <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
                    <p className="text-sm text-slate-500 mt-1">Ringkasan keuangan Anda</p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Total Balance */}
                    <div className="card p-5 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-500 animate-fade-up delay-100">
                        <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 opacity-50">
                            <div className="w-full h-full rounded-full bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
                        </div>
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                    <Wallet className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Saldo</span>
                            </div>
                            <p className={`text-2xl font-extrabold tracking-tight ${summary.totalBalance >= 0 ? 'text-white' : 'text-rose-400'}`}>
                                {formatCurrency(summary.totalBalance)}
                            </p>
                        </div>
                    </div>

                    {/* Total Income */}
                    <div className="card p-5 relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500 animate-fade-up delay-200">
                        <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 opacity-50">
                            <div className="w-full h-full rounded-full bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
                        </div>
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                                    <TrendingUp className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pemasukan</span>
                            </div>
                            <p className="text-2xl font-extrabold text-emerald-400 tracking-tight">
                                {formatCurrency(summary.totalIncome)}
                            </p>
                        </div>
                    </div>

                    {/* Total Expenses */}
                    <div className="card p-5 relative overflow-hidden group hover:border-rose-500/30 transition-all duration-500 animate-fade-up delay-300">
                        <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 opacity-50">
                            <div className="w-full h-full rounded-full bg-rose-500/10 group-hover:bg-rose-500/20 transition-colors duration-500"></div>
                        </div>
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center shadow-lg shadow-rose-500/20">
                                    <TrendingDown className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pengeluaran</span>
                            </div>
                            <p className="text-2xl font-extrabold text-rose-400 tracking-tight">
                                {formatCurrency(summary.totalExpense)}
                            </p>
                        </div>
                    </div>
                </div>

                {!hasTransactions ? (
                    <div className="animate-fade-up delay-400">
                        <EmptyState
                            title="Belum ada transaksi"
                            message="Tambahkan transaksi pertamamu untuk melihat ringkasan keuangan di dashboard ini."
                            action={
                                <Link href={route('transactions.index')} className="btn-primary">
                                    <Plus className="w-4 h-4" />
                                    Tambah Transaksi
                                </Link>
                            }
                        />
                    </div>
                ) : (
                    <>
                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Monthly Chart */}
                            <div className="lg:col-span-2 card p-5 animate-fade-up delay-400">
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
                                        <BarChart3 className="w-4 h-4 text-indigo-400" />
                                    </div>
                                    <h2 className="text-sm font-semibold text-white">Pemasukan vs Pengeluaran</h2>
                                </div>
                                <MonthlyChart data={monthlyData} />
                            </div>

                            {/* Category Doughnut */}
                            <div className="card p-5 animate-fade-up delay-500">
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center">
                                        <PieChart className="w-4 h-4 text-violet-400" />
                                    </div>
                                    <h2 className="text-sm font-semibold text-white">Per Kategori</h2>
                                </div>
                                <CategoryDoughnutChart data={categoryBreakdown} />
                            </div>
                        </div>

                        {/* Recent Transactions */}
                        <div className="card overflow-hidden animate-fade-up delay-600">
                            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                                <h2 className="text-sm font-semibold text-white">Transaksi Terakhir</h2>
                                <Link
                                    href={route('transactions.index')}
                                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors duration-200"
                                >
                                    Lihat Semua
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                            <div className="divide-y divide-slate-800/40">
                                {recentTransactions.map((t, i) => (
                                    <div
                                        key={t.id}
                                        className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-800/30 transition-all duration-300 animate-fade-up"
                                        style={{ animationDelay: `${0.6 + i * 0.05}s` }}
                                    >
                                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                            t.type === 'income' ? 'bg-emerald-500/15' : 'bg-rose-500/15'
                                        }`}>
                                            {t.type === 'income' ? (
                                                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                                            ) : (
                                                <ArrowDownRight className="w-4 h-4 text-rose-400" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-white truncate">
                                                {t.description || t.category.name}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-0.5">
                                                {t.category.name} • {formatDateShort(t.date)}
                                            </p>
                                        </div>
                                        <span className={`text-sm font-bold tabular-nums ${
                                            t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                        }`}>
                                            {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
