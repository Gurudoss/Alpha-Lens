import { useState } from 'react';
import { ArrowRight, Mail, Lock, AlertCircle,Eye,EyeOff } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/lib/auth';
import {
  isStrongPassword,
  isValidEmail,
  PASSWORD_REQUIREMENT_MESSAGE,
} from '@/lib/passwordPolicy';
import { useRouter } from '@/lib/router';

export function SignupPage() {
  const { navigate } = useRouter();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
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
      await signUp(email, password, confirmPassword);
      navigate({ name: 'login' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to create account. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
  setError('Google login is disabled in local demo mode.');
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
              Start researching smarter.
            </h1>
            <p className="mt-2 text-sm text-ink-500">
              Create your account to get started.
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
              <label className="mb-1.5 block text-sm font-medium text-ink-700">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field pl-11"
                />
              </div>
            </div>

          
{/* Password */}
<div>
  <label className="mb-1.5 block text-sm font-medium text-ink-700">
    Password
  </label>

  <div className="relative">
    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />

    <input
      type={showPassword ? 'text' : 'password'}
      required
      minLength={8}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Use a strong password"
      className="input-field pl-11 pr-11"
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

{/* Confirm Password */}
<div>
  <label className="mb-1.5 block text-sm font-medium text-ink-700">
    Confirm Password
  </label>

  <div className="relative">
    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />

    <input
      type={showConfirm ? 'text' : 'password'}
      required
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      placeholder="Re-enter password"
      className="input-field pl-11 pr-11"
    />

    <button
      type="button"
      onClick={() => setShowConfirm((value) => !value)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-900"
      aria-label={
        showConfirm
          ? 'Hide confirm password'
          : 'Show confirm password'
      }
    >
      {showConfirm ? (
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
              {loading ? 'Creating account...' : 'Continue'}
              {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-ink-200" />
            <span className="text-xs text-ink-400">or</span>
            <div className="h-px flex-1 bg-ink-200" />
          </div>

          <button
            onClick={handleGoogle}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-700 transition-all hover:bg-ink-50"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-ink-500">
            Already have an account?{' '}
            <button onClick={() => navigate({ name: 'login' })} className="font-medium text-ink-900 hover:underline">
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
