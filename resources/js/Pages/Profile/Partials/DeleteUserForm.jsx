import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { Trash2, X } from 'lucide-react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => setConfirmingUserDeletion(true);

    const deleteUser = (e) => {
        e.preventDefault();
        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-4 ${className}`}>
            <p className="text-sm text-slate-400">
                Setelah akun dihapus, semua data dan transaksimu akan hilang secara permanen. Pastikan kamu sudah mengunduh data yang diperlukan.
            </p>

            <button onClick={confirmUserDeletion} className="btn-danger">
                <Trash2 className="w-4 h-4" />
                Hapus Akun
            </button>

            {confirmingUserDeletion && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={closeModal} />
                    <div className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800/60 shadow-2xl p-6 animate-scale-in">
                        <button onClick={closeModal} className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-all">
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-14 h-14 rounded-2xl bg-rose-500/15 flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="w-7 h-7 text-rose-400" />
                        </div>

                        <h2 className="text-lg font-bold text-white text-center mb-2">Hapus Akun?</h2>
                        <p className="text-sm text-slate-400 text-center mb-6">
                            Tindakan ini permanen. Masukkan password untuk konfirmasi.
                        </p>

                        <form onSubmit={deleteUser} className="space-y-4">
                            <div>
                                <label htmlFor="delete-password" className="label-dark">Password</label>
                                <input
                                    id="delete-password"
                                    type="password"
                                    ref={passwordInput}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="input-dark"
                                    placeholder="Masukkan password..."
                                    autoFocus
                                />
                                {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password}</p>}
                            </div>

                            <div className="flex items-center gap-3">
                                <button type="button" onClick={closeModal} className="btn-secondary flex-1">
                                    Batal
                                </button>
                                <button type="submit" disabled={processing} className="btn-danger flex-1">
                                    {processing ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Menghapus...
                                        </span>
                                    ) : 'Hapus Akun'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}
