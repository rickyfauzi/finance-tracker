import { useForm } from '@inertiajs/react';
import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function TransactionFormModal({
    show,
    onClose,
    categories = {},
    transaction = null,
}) {
    const isEditing = !!transaction;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        amount: transaction?.amount || '',
        type: transaction?.type || 'expense',
        category_id: transaction?.category_id || '',
        date: transaction?.date || new Date().toISOString().split('T')[0],
        description: transaction?.description || '',
    });

    useEffect(() => {
        if (transaction) {
            setData({
                amount: transaction.amount || '',
                type: transaction.type || 'expense',
                category_id: transaction.category_id || '',
                date: transaction.date || new Date().toISOString().split('T')[0],
                description: transaction.description || '',
            });
        } else {
            reset();
            setData('date', new Date().toISOString().split('T')[0]);
        }
    }, [transaction, show]);

    const filteredCategories = categories[data.type] || [];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditing) {
            put(route('transactions.update', transaction.id), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        } else {
            post(route('transactions.store'), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal - slides up on mobile, scales in on desktop */}
            <div className="relative w-full sm:max-w-lg bg-slate-900 rounded-t-3xl sm:rounded-2xl border-t sm:border border-slate-800/60 shadow-2xl animate-slide-up sm:animate-scale-in">
                {/* Handle bar (mobile) */}
                <div className="flex justify-center pt-3 sm:hidden">
                    <div className="w-10 h-1 rounded-full bg-slate-700" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60">
                    <h3 className="text-lg font-bold text-white">
                        {isEditing ? 'Edit Transaksi' : 'Tambah Transaksi'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-slate-500 hover:text-white hover:bg-slate-800 transition-all duration-300"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Type Toggle */}
                    <div>
                        <label className="label-dark">Tipe Transaksi</label>
                        <div className="flex rounded-xl bg-slate-800/80 p-1 border border-slate-700/50">
                            <button
                                type="button"
                                onClick={() => setData({ ...data, type: 'income', category_id: '' })}
                                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
                                    data.type === 'income'
                                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                                        : 'text-slate-500 hover:text-slate-300'
                                }`}
                            >
                                Pemasukan
                            </button>
                            <button
                                type="button"
                                onClick={() => setData({ ...data, type: 'expense', category_id: '' })}
                                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
                                    data.type === 'expense'
                                        ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
                                        : 'text-slate-500 hover:text-slate-300'
                                }`}
                            >
                                Pengeluaran
                            </button>
                        </div>
                        {errors.type && <p className="mt-2 text-sm text-rose-400 animate-slide-down">{errors.type}</p>}
                    </div>

                    {/* Amount */}
                    <div>
                        <label htmlFor="amount" className="label-dark">Jumlah (Rp)</label>
                        <input
                            id="amount"
                            type="number"
                            step="1"
                            min="1"
                            value={data.amount}
                            onChange={(e) => setData('amount', e.target.value)}
                            className="input-dark text-lg font-bold"
                            placeholder="0"
                        />
                        {errors.amount && <p className="mt-2 text-sm text-rose-400 animate-slide-down">{errors.amount}</p>}
                    </div>

                    {/* Category */}
                    <div>
                        <label htmlFor="category" className="label-dark">Kategori</label>
                        <select
                            id="category"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="select-dark"
                        >
                            <option value="">Pilih kategori...</option>
                            {filteredCategories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.category_id && <p className="mt-2 text-sm text-rose-400 animate-slide-down">{errors.category_id}</p>}
                    </div>

                    {/* Date */}
                    <div>
                        <label htmlFor="date" className="label-dark">Tanggal</label>
                        <input
                            id="date"
                            type="date"
                            value={data.date}
                            onChange={(e) => setData('date', e.target.value)}
                            className="input-dark"
                        />
                        {errors.date && <p className="mt-2 text-sm text-rose-400 animate-slide-down">{errors.date}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="label-dark">Deskripsi (Opsional)</label>
                        <input
                            id="description"
                            type="text"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="input-dark"
                            placeholder="Catatan singkat..."
                            maxLength={255}
                        />
                        {errors.description && <p className="mt-2 text-sm text-rose-400 animate-slide-down">{errors.description}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                        <button type="button" onClick={onClose} className="btn-secondary flex-1">
                            Batal
                        </button>
                        <button type="submit" disabled={processing} className="btn-primary flex-1">
                            {processing ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Menyimpan...
                                </div>
                            ) : (
                                isEditing ? 'Perbarui' : 'Simpan'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
