import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import TransactionFormModal from '@/Components/TransactionFormModal';
import EmptyState from '@/Components/EmptyState';
import ConfirmModal from '@/Components/ConfirmModal';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { formatCurrency, formatDateShort, MONTHS, getYearOptions } from '@/utils/helpers';
import {
    Plus,
    Search,
    ArrowUpRight,
    ArrowDownRight,
    Pencil,
    Trash2,
    Filter,
    ChevronLeft,
    ChevronRight,
    ArrowLeftRight,
    X,
} from 'lucide-react';

export default function Index({ transactions, categories, filters }) {
    const [showModal, setShowModal] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [search, setSearch] = useState(filters?.search || '');
    const [deleteId, setDeleteId] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const data = transactions?.data || [];
    const links = transactions?.links || [];
    const meta = transactions?.meta || {};

    const handleFilter = (key, value) => {
        const params = { ...filters, [key]: value };
        if (!value) delete params[key];
        router.get(route('transactions.index'), params, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        handleFilter('search', search);
    };

    const clearFilters = () => {
        setSearch('');
        router.get(route('transactions.index'), {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleEdit = (transaction) => {
        setEditingTransaction(transaction);
        setShowModal(true);
    };

    const confirmDelete = (id) => {
        setDeleteId(id);
    };

    const handleDelete = () => {
        setIsDeleting(true);
        router.delete(route('transactions.destroy', deleteId), {
            onSuccess: () => {
                setDeleteId(null);
                setIsDeleting(false);
            },
            onFinish: () => setIsDeleting(false),
            preserveScroll: true
        });
    };

    const hasFilters = filters?.month || filters?.year || filters?.type || filters?.search;

    return (
        <AuthenticatedLayout>
            <Head title="Transaksi" />

            <div className="space-y-5">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-up">
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Transaksi</h1>
                        <p className="text-sm text-slate-500 mt-1">Kelola semua transaksi keuangan</p>
                    </div>
                    <button
                        onClick={() => {
                            setEditingTransaction(null);
                            setShowModal(true);
                        }}
                        className="btn-primary"
                    >
                        <Plus className="w-4 h-4" />
                        Tambah Transaksi
                    </button>
                </div>

                {/* Filters */}
                <div className="card p-4 animate-fade-up delay-100">
                    <div className="flex items-center gap-2 mb-3">
                        <Filter className="w-4 h-4 text-slate-500" />
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filter</span>
                        {hasFilters && (
                            <button
                                onClick={clearFilters}
                                className="ml-auto text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 transition-colors"
                            >
                                <X className="w-3 h-3" />
                                Reset
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                        <select
                            value={filters?.month || ''}
                            onChange={(e) => handleFilter('month', e.target.value)}
                            className="select-dark text-xs"
                        >
                            <option value="">Semua Bulan</option>
                            {MONTHS.map((m) => (
                                <option key={m.value} value={m.value}>{m.label}</option>
                            ))}
                        </select>

                        <select
                            value={filters?.year || ''}
                            onChange={(e) => handleFilter('year', e.target.value)}
                            className="select-dark text-xs"
                        >
                            <option value="">Semua Tahun</option>
                            {getYearOptions().map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>

                        <select
                            value={filters?.type || ''}
                            onChange={(e) => handleFilter('type', e.target.value)}
                            className="select-dark text-xs"
                        >
                            <option value="">Semua Tipe</option>
                            <option value="income">Pemasukan</option>
                            <option value="expense">Pengeluaran</option>
                        </select>

                        <form onSubmit={handleSearch} className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari..."
                                className="input-dark pl-9 text-xs"
                            />
                        </form>
                    </div>
                </div>

                {/* Transaction List */}
                {data.length === 0 ? (
                    <div className="animate-fade-up delay-200">
                        <EmptyState
                            icon={ArrowLeftRight}
                            title={hasFilters ? 'Tidak ditemukan' : 'Belum ada transaksi'}
                            message={hasFilters
                                ? 'Coba ubah kriteria pencarian.'
                                : 'Mulai catat keuanganmu sekarang!'
                            }
                            action={
                                !hasFilters && (
                                    <button
                                        onClick={() => {
                                            setEditingTransaction(null);
                                            setShowModal(true);
                                        }}
                                        className="btn-primary"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Tambah Transaksi
                                    </button>
                                )
                            }
                        />
                    </div>
                ) : (
                    <div className="animate-fade-up delay-200">
                        {/* Desktop Table */}
                        <div className="hidden md:block card overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-slate-800/60">
                                            <th className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Tanggal</th>
                                            <th className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Deskripsi</th>
                                            <th className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Kategori</th>
                                            <th className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Tipe</th>
                                            <th className="text-right text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Jumlah</th>
                                            <th className="text-right text-[10px] font-bold text-slate-500 uppercase tracking-wider px-5 py-3">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800/30">
                                        {data.map((t, i) => (
                                            <tr
                                                key={t.id}
                                                className="hover:bg-slate-800/30 transition-all duration-300 animate-fade-up"
                                                style={{ animationDelay: `${0.2 + i * 0.03}s` }}
                                            >
                                                <td className="px-5 py-3.5 text-sm text-slate-400 whitespace-nowrap">
                                                    {formatDateShort(t.date)}
                                                </td>
                                                <td className="px-5 py-3.5">
                                                    <p className="text-sm font-medium text-white truncate max-w-xs">
                                                        {t.description || '-'}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-3.5 text-sm text-slate-400">
                                                    {t.category.name}
                                                </td>
                                                <td className="px-5 py-3.5">
                                                    <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                                                        {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3.5 text-right">
                                                    <span className={`text-sm font-bold tabular-nums ${
                                                        t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                                    }`}>
                                                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3.5 text-right">
                                                    <div className="flex items-center justify-end gap-1">
                                                        <button
                                                            onClick={() => handleEdit(t)}
                                                            className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all duration-300"
                                                        >
                                                            <Pencil className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={() => confirmDelete(t.id)}
                                                            className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-300"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {meta.last_page > 1 && (
                                <div className="flex items-center justify-between px-5 py-3 border-t border-slate-800/60">
                                    <p className="text-xs text-slate-500">
                                        {meta.from}-{meta.to} dari {meta.total}
                                    </p>
                                    <div className="flex items-center gap-1">
                                        {links.map((link, index) => {
                                            if (index === 0) return (
                                                <button key="prev" onClick={() => link.url && router.get(link.url)} disabled={!link.url}
                                                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-800 disabled:opacity-30 transition-colors">
                                                    <ChevronLeft className="w-4 h-4" />
                                                </button>
                                            );
                                            if (index === links.length - 1) return (
                                                <button key="next" onClick={() => link.url && router.get(link.url)} disabled={!link.url}
                                                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-800 disabled:opacity-30 transition-colors">
                                                    <ChevronRight className="w-4 h-4" />
                                                </button>
                                            );
                                            return (
                                                <button key={index} onClick={() => link.url && router.get(link.url)}
                                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                                                        link.active ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-800'
                                                    }`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Card List */}
                        <div className="md:hidden space-y-2.5">
                            {data.map((t, i) => (
                                <div
                                    key={t.id}
                                    className="card p-4 animate-fade-up"
                                    style={{ animationDelay: `${0.2 + i * 0.04}s` }}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                            t.type === 'income' ? 'bg-emerald-500/15' : 'bg-rose-500/15'
                                        }`}>
                                            {t.type === 'income' ? (
                                                <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                                            ) : (
                                                <ArrowDownRight className="w-5 h-5 text-rose-400" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="text-sm font-semibold text-white">
                                                        {t.description || t.category.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500 mt-0.5">
                                                        {t.category.name} • {formatDateShort(t.date)}
                                                    </p>
                                                </div>
                                                <span className={`text-sm font-bold tabular-nums whitespace-nowrap ${
                                                    t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                                }`}>
                                                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-2.5">
                                                <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                                                    {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                                                </span>
                                                <div className="ml-auto flex items-center gap-1">
                                                    <button
                                                        onClick={() => handleEdit(t)}
                                                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all duration-200"
                                                    >
                                                        <Pencil className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => confirmDelete(t.id)}
                                                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <TransactionFormModal
                show={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingTransaction(null);
                }}
                categories={categories}
                transaction={editingTransaction}
            />

            <ConfirmModal
                show={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                loading={isDeleting}
                title="Hapus Transaksi?"
                message="Data transaksi ini akan dihapus secara permanen."
                confirmText="Ya, Hapus"
            />
        </AuthenticatedLayout>
    );
}
