import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import ConfirmModal from '@/Components/ConfirmModal';
import { User, Lock, AlertTriangle, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export default function Edit({ mustVerifyEmail, status }) {
    const [showResetModal, setShowResetModal] = useState(false);
    const [isResetting, setIsResetting] = useState(false);

    const handleReset = () => {
        setIsResetting(true);
        router.delete(route('transactions.reset'), {
            onSuccess: () => {
                setShowResetModal(false);
                setIsResetting(false);
            },
            onFinish: () => setIsResetting(false),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Profile" />

            <div className="space-y-6 pb-12">
                {/* Page Header */}
                <div className="animate-fade-up">
                    <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
                    <p className="text-sm text-slate-500 mt-1">Kelola profil dan keamanan akunmu</p>
                </div>

                <div className="card p-5 sm:p-8 animate-fade-up delay-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center">
                            <User className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                            <h2 className="text-base font-semibold text-white">Informasi Profil</h2>
                            <p className="text-xs text-slate-500">Perbarui nama dan email akunmu</p>
                        </div>
                    </div>
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="max-w-xl"
                    />
                </div>

                <div className="card p-5 sm:p-8 animate-fade-up delay-200">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                            <Lock className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <h2 className="text-base font-semibold text-white">Ubah Password</h2>
                            <p className="text-xs text-slate-500">Gunakan password yang kuat dan unik</p>
                        </div>
                    </div>
                    <UpdatePasswordForm className="max-w-xl" />
                </div>

                {/* Reset Transactions */}
                <div className="card p-5 sm:p-8 border-rose-500/20 animate-fade-up delay-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center">
                                <RefreshCw className="w-5 h-5 text-rose-400" />
                            </div>
                            <div>
                                <h2 className="text-base font-semibold text-white">Reset Transaksi</h2>
                                <p className="text-xs text-slate-500">Hapus semua riwayat transaksi Anda</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setShowResetModal(true)}
                            className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-300 border border-rose-500/20 whitespace-nowrap"
                        >
                            Reset Semua Data
                        </button>
                    </div>
                </div>

                <div className="card p-5 sm:p-8 border-rose-500/20 animate-fade-up delay-[400ms]">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-rose-400" />
                        </div>
                        <div>
                            <h2 className="text-base font-semibold text-white">Hapus Akun</h2>
                            <p className="text-xs text-slate-500">Tindakan ini tidak dapat dibatalkan</p>
                        </div>
                    </div>
                    <DeleteUserForm className="max-w-xl" />
                </div>
            </div>

            <ConfirmModal 
                show={showResetModal}
                onClose={() => setShowResetModal(false)}
                onConfirm={handleReset}
                loading={isResetting}
                title="Reset Semua Transaksi?"
                message="Tindakan ini akan menghapus seluruh riwayat transaksi Anda secara permanen. Data yang sudah dihapus tidak dapat dikembalikan."
                confirmText="Ya, Reset Sekarang"
            />
        </AuthenticatedLayout>
    );
}
