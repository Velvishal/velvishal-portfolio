import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, Lock, Shield } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg(
        'Supabase environment variables are missing. Configure .env and restart the server.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setErrorMsg(error.message || 'Invalid credentials.');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pcb-grid-bg flex min-h-screen flex-col items-center justify-center bg-[#0A0A0C] px-4 py-12 text-[#EAE8E1]">
      <div className="w-full max-w-md rounded-xl border border-[rgba(201,168,76,0.24)] bg-[#121215] p-6 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[rgba(201,168,76,0.14)] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] text-[#C9A84C]">
              <Shield className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A84C]">
                RESTRICTED_ACCESS
              </p>
              <h1 className="font-display text-lg font-bold tracking-wide text-[#F6F1E5]">
                VELVISHAL // ADMIN
              </h1>
            </div>
          </div>

          <Lock className="h-4 w-4 text-[#96948C]" strokeWidth={1.8} />
        </div>

        <p className="text-sm text-[#96948C]">
          Sign in with your authorized Supabase administrator account to manage
          projects, conferences, internships, and documents.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-400/35 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#C2BEB4]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="velvishalofficial@gmail.com"
              className="min-h-[44px] w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#EAE8E1] placeholder-[#96948C]/50 focus:border-[#E2C779] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[#C2BEB4]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="min-h-[44px] w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#EAE8E1] placeholder-[#96948C]/50 focus:border-[#E2C779] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2.5 font-display text-sm font-semibold text-[#0A0A0C] shadow-[0_6px_24px_-6px_rgba(201,168,76,0.4)] transition-colors duration-250 hover:bg-[#E2C779] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In to Console</span>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-[rgba(201,168,76,0.14)] pt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#96948C] transition-colors hover:text-[#E2C779]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
