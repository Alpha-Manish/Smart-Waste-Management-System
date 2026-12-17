import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { isAuthorizedAdminEmail } from '../utils/auth';

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Please try again.';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [hasSession, setHasSession] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSession(Boolean(session));
    });

    supabase.auth.getSession()
      .then(({ data, error: sessionError }) => {
        if (!active) return;
        if (sessionError) {
          setError(sessionError.message);
          return;
        }
        setHasSession(Boolean(data.session));
      })
      .catch((sessionError: unknown) => {
        if (active) setError(getErrorMessage(sessionError));
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleRequestReset = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) throw resetError;
      setMessage('If an account exists for that email, a password reset link will be sent.');
    } catch (resetError: unknown) {
      setError(getErrorMessage(resetError));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      navigate(isAuthorizedAdminEmail(data.user?.email) ? '/admin' : '/citizen', { replace: true });
    } catch (updateError: unknown) {
      setError(getErrorMessage(updateError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6 rounded-xl bg-white p-8 shadow-lg">
        <div>
          <h1 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            {hasSession ? 'Set a new password' : 'Reset your password'}
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            {hasSession
              ? 'Choose a new password for your account.'
              : 'Enter the email address associated with your account.'}
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div role="status" className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-700">
            {message}
          </div>
        )}

        {hasSession ? (
          <form className="space-y-4" onSubmit={handleUpdatePassword}>
            <input
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
              placeholder="New password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <input
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:bg-emerald-400"
            >
              {loading ? 'Updating password...' : 'Update password'}
            </button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleRequestReset}>
            <input
              type="email"
              required
              autoComplete="email"
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 sm:text-sm"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:bg-emerald-400"
            >
              {loading ? 'Sending link...' : 'Send reset link'}
            </button>
          </form>
        )}

        <p className="text-center text-sm">
          <Link to="/login" className="font-medium text-emerald-600 hover:text-emerald-500">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
