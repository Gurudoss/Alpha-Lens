import { useState } from 'react';
import { ArrowRight, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { resetPassword } from '@/lib/api';
import {
  isStrongPassword,
  PASSWORD_REQUIREMENT_MESSAGE,
} from '@/lib/passwordPolicy';
import { useRouter } from '@/lib/router';

interface ResetPasswordPageProps {
  token: string;
}

export function ResetPasswordPage({ token }: ResetPasswordPageProps) {
  const { navigate } = useRouter();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setError('');

    if (!token) {
      setError('Invalid or expired reset link.');
      return;
    }

    if (!password) {
      setError('Password is required.');
      return;
    }

    if (!isStrongPassword(password)) {
      setError(PASSWORD_REQUIREMENT_MESSAGE);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await resetPassword({
        token,
        password,
        confirmPassword,
      });

      navigate({ name: 'login' });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reset password. Please try again.';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <header className="mx-auto w-full max-w-6xl px-5 py-5">
        <button onClick={() => navigate({ name: 'landing' })}>
          <Logo size="sm" />
        </button>
      </header>

      <div className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900">
              Reset your password.
            </h1>

            <p className="mt-2 text-sm text-ink-500">
              Create a new password for your Alpha-Lens account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-error-500/30 bg-error-500/5 px-3.5 py-3 text-sm text-error-600">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">
                New Password
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="New password"
                  className="input-field pl-11 pr-11"
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-900"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <Eye size={18} />
                  ) : (
                    <EyeOff size={18} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">
                Confirm Password
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm new password"
                  className="input-field pl-11 pr-11"
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((value) => !value)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-900"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showConfirmPassword ? (
                    <Eye size={18} />
                  ) : (
                    <EyeOff size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-ink-800 hover:shadow-lift disabled:opacity-60"
            >
              {loading ? 'Resetting...' : 'Reset Password'}

              {!loading && (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ name: 'login' })}
              className="w-full text-sm text-ink-500 hover:text-ink-900 hover:underline"
            >
              Back to Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}