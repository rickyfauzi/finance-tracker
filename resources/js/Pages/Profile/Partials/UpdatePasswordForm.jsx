import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }
                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <form onSubmit={updatePassword} className="space-y-5">
                <div>
                    <label htmlFor="current_password" className="label-dark">Password Saat Ini</label>
                    <input
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        type="password"
                        className="input-dark"
                        autoComplete="current-password"
                    />
                    {errors.current_password && <p className="mt-2 text-sm text-rose-400">{errors.current_password}</p>}
                </div>

                <div>
                    <label htmlFor="password" className="label-dark">Password Baru</label>
                    <input
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        type="password"
                        className="input-dark"
                        autoComplete="new-password"
                    />
                    {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password}</p>}
                </div>

                <div>
                    <label htmlFor="password_confirmation" className="label-dark">Konfirmasi Password</label>
                    <input
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        type="password"
                        className="input-dark"
                        autoComplete="new-password"
                    />
                    {errors.password_confirmation && <p className="mt-2 text-sm text-rose-400">{errors.password_confirmation}</p>}
                </div>

                <div className="flex items-center gap-4">
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? (
                            <span className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Menyimpan...
                            </span>
                        ) : 'Ubah Password'}
                    </button>
                    {recentlySuccessful && (
                        <p className="text-sm text-emerald-400 animate-fade-in">✓ Password diperbarui</p>
                    )}
                </div>
            </form>
        </section>
    );
}
