import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label htmlFor="name" className="label-dark">Nama</label>
                    <input
                        id="name"
                        className="input-dark"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoFocus
                        autoComplete="name"
                    />
                    {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="label-dark">Email</label>
                    <input
                        id="email"
                        type="email"
                        className="input-dark"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="text-sm text-amber-400">
                            Email belum diverifikasi.{' '}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="underline text-indigo-400 hover:text-indigo-300"
                            >
                                Kirim ulang link verifikasi.
                            </Link>
                        </p>
                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm font-medium text-emerald-400">
                                Link verifikasi baru telah dikirim.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? (
                            <span className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Menyimpan...
                            </span>
                        ) : 'Simpan'}
                    </button>
                    {recentlySuccessful && (
                        <p className="text-sm text-emerald-400 animate-fade-in">✓ Tersimpan</p>
                    )}
                </div>
            </form>
        </section>
    );
}
