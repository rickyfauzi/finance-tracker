import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const InputField = ({ 
    id, 
    label, 
    icon: Icon, 
    type = 'text', 
    placeholder, 
    value, 
    onChange, 
    error, 
    autoComplete, 
    isPassword = false,
    focusedField,
    setFocusedField,
    showPassword,
    setShowPassword
}) => (
    <div>
        <label htmlFor={id} className="label-dark">{label}</label>
        <div className="relative group mt-1.5">
            <Icon className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 z-10 transition-colors duration-200 ${
                focusedField === id ? 'text-indigo-400' : 'text-slate-500'
            }`} />
            <input
                id={id}
                type={isPassword ? (showPassword ? 'text' : 'password') : type}
                value={value}
                onChange={onChange}
                onFocus={() => setFocusedField(id)}
                onBlur={() => setFocusedField(null)}
                className={`input-dark pl-11 ${isPassword ? 'pr-11' : ''}`}
                placeholder={placeholder}
                autoComplete={autoComplete}
            />
            {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
            )}
        </div>
        {error && (
            <p className="mt-2 text-sm text-rose-400">{error}</p>
        )}
    </div>
);

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="space-y-6 pt-4">
                {/* Header */}
                <div className="text-center lg:text-left">
                    <h2 className="text-2xl font-bold text-white mb-2">Buat Akun Baru 🚀</h2>
                    <p className="text-sm text-slate-400">Mulai kelola keuanganmu sekarang</p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <InputField
                        id="name"
                        label="Nama Lengkap"
                        icon={Mail} 
                        placeholder="Nama kamu"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        autoComplete="name"
                        focusedField={focusedField}
                        setFocusedField={setFocusedField}
                    />

                    <InputField
                        id="email"
                        label="Email"
                        icon={Mail}
                        type="email"
                        placeholder="nama@email.com"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        error={errors.email}
                        autoComplete="username"
                        focusedField={focusedField}
                        setFocusedField={setFocusedField}
                    />

                    <InputField
                        id="password"
                        label="Password"
                        icon={Lock}
                        placeholder="Min. 8 karakter"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        error={errors.password}
                        autoComplete="new-password"
                        isPassword
                        focusedField={focusedField}
                        setFocusedField={setFocusedField}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                    />

                    <InputField
                        id="password_confirmation"
                        label="Konfirmasi Password"
                        icon={Lock}
                        placeholder="Ketik ulang password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        error={errors.password_confirmation}
                        autoComplete="new-password"
                        isPassword
                        focusedField={focusedField}
                        setFocusedField={setFocusedField}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                    />

                    {/* Password strength indicator */}
                    {data.password && (
                        <div className="space-y-2">
                            <div className="flex gap-1">
                                {[1, 2, 3, 4].map((level) => {
                                    const strength = data.password.length >= 12 ? 4 : data.password.length >= 10 ? 3 : data.password.length >= 8 ? 2 : 1;
                                    const colors = ['bg-rose-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'];
                                    return (
                                        <div
                                            key={level}
                                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                                                level <= strength ? colors[strength - 1] : 'bg-slate-800'
                                            }`}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Submit */}
                    <button type="submit" disabled={processing} className="btn-primary w-full group mt-2 py-3">
                        {processing ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Memproses...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                Daftar Sekarang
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

                {/* Login link */}
                <p className="text-center text-sm text-slate-400">
                    Sudah punya akun?{' '}
                    <Link
                        href={route('login')}
                        className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors"
                    >
                        Masuk di sini
                    </Link>
                </p>
            </div>
        </GuestLayout>
    );
}
