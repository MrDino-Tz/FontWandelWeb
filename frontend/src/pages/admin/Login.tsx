import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../admin/auth';
import { ApiError } from '../../api';
import { asset } from '../../utils/base';

const fieldClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/15';

const labelClass = 'mb-1.5 block text-xs font-medium text-slate-600';

export default function Login() {
  const { login, isAuthed } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      if (await login(username, password)) {
        setError('');
        navigate('/fontadmin', { replace: true });
      } else {
        setError('Invalid username or password.');
      }
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Cannot reach the server. Is the backend running?',
      );
    } finally {
      setBusy(false);
    }
  };

  if (isAuthed) return <Navigate to="/fontadmin" replace />;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <Link
            to="/"
            aria-label="FontWandel home"
            className="rounded-lg bg-white p-2 ring-1 ring-slate-200 transition hover:ring-slate-300"
          >
            <img
              src={asset('/FW-LOGO.png')}
              alt="FontWandel Technologies Ltd"
              className="h-10 w-auto"
              width={58}
              height={40}
            />
          </Link>
          <h1 className="dm-sans mt-5 text-xl font-semibold text-slate-900">
            Sign in
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            FontWandel site admin
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {error && (
            <p
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200 ring-inset"
            >
              {error}
            </p>
          )}

          <form onSubmit={submit}>
            <label className="block">
              <span className={labelClass}>Username</span>
              <input
                className={fieldClass}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="Username"
                required
              />
            </label>

            <label className="mt-4 block">
              <span className={labelClass}>Password</span>
              <span className="relative block">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`${fieldClass} pr-12`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-xs font-medium text-slate-400 transition hover:text-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>

            <button
              type="submit"
              disabled={busy}
              className="mt-5 w-full rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-gold-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? 'Signing in…' : 'Log in'}
            </button>
          </form>
        </div>

        <Link
          to="/"
          className="mt-5 block text-center text-sm text-slate-500 transition hover:text-teal-700"
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
