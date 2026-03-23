import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            <div className="space-y-6 pt-4">
                {/* Header */}
                <div className="text-center lg:text-left">
                    <h2 className="text-2xl font-bold text-white mb-2">Selamat Datang! 👋</h2>
                    <p className="text-sm text-slate-400">Masuk ke akun FinanceApp kamu</p>
                </div>

                {status && (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
                        <Sparkles className="w-4 h-4 inline mr-2" />
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="label-dark">Email</label>
                        <div className="relative group mt-1.5">
                            <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 z-10 transition-colors duration-200 ${
                                focusedField === 'email' ? 'text-indigo-400' : 'text-slate-500'
                            }`} />
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField(null)}
                                className="input-dark pl-11"
                                placeholder="nama@email.com"
                                autoComplete="username"
                            />
                        </div>
                        {errors.email && (
                            <p className="mt-2 text-sm text-rose-400">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="label-dark">Password</label>
                        <div className="relative group mt-1.5">
                            <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 z-10 transition-colors duration-200 ${
                                focusedField === 'password' ? 'text-indigo-400' : 'text-slate-500'
                            }`} />
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                onFocus={() => setFocusedField('password')}
                                onBlur={() => setFocusedField(null)}
                                className="input-dark pl-11 pr-11"
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="mt-2 text-sm text-rose-400">{errors.password}</p>
                        )}
                    </div>

                    {/* Remember & Forgot */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer group">
                             <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-950"
                            />
                            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Ingat saya</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                                Lupa password?
                            </Link>
                        )}
                    </div>

                    {/* Submit */}
                    <button type="submit" disabled={processing} className="btn-primary w-full group py-3">
                        {processing ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Memproses...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                Masuk
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        )}
                    </button>
                </form>

                {/* Divider */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-800" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                        <span className="bg-slate-950 px-4 text-slate-500">atau</span>
                    </div>
                </div>

                {/* Register link */}
                <p className="text-center text-sm text-slate-400">
                    Belum punya akun?{' '}
                    <Link
                        href={route('register')}
                        className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                    >
                        Daftar Sekarang
                    </Link>
                </p>
            </div>
        </GuestLayout>
    );
}
