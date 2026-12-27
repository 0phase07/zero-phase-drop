import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, Info } from "lucide-react";
import { Field } from "@/components/forms/Form";
import { accountRequest, passwordIssue } from "@/lib/account";
import { isEmail } from "@/lib/format";
import { usePageMeta } from "@/lib/usePageMeta";
import { MaskLines } from "@/motion/Reveal";

// Shared auth layout — cobalt poster panel + form. Shopify: templates/customers/*.liquid
function AuthShell({ lines, label, children, testId }) {
  return (
    <section className="grid min-h-[100svh] bg-[var(--paper)] pt-16 md:pt-[72px] lg:grid-cols-2" data-testid={testId}>
      <div className="relative overflow-hidden bg-[var(--cobalt)] px-[var(--pad)] py-8 text-white lg:py-16">
        <div className="halftone absolute inset-0 opacity-30" style={{ WebkitMaskImage: "linear-gradient(0deg,#000,transparent 70%)", maskImage: "linear-gradient(0deg,#000,transparent 70%)" }} />
        <p className="relative label text-white/80">/ Account — {label}</p>
        <MaskLines as="p" animateNow lines={lines} className="relative mt-4 display text-[13vw] lg:mt-24 lg:text-[7vw]" lineClassName={(i) => (i === 1 ? "outline-white" : "")} />
      </div>
      <div className="flex items-start justify-center px-[var(--pad)] py-10 lg:items-center lg:py-16"><div className="w-full max-w-md">{children}</div></div>
    </section>
  );
}

export function useAccountAction() {
  const [st, setSt] = useState({ s: "idle" });
  const run = async (action, payload) => {
    setSt({ s: "loading" });
    try { await accountRequest(action, payload); setSt({ s: "ok" }); } catch (e) { setSt({ s: "offline", t: e.message }); }
  };
  return { st, run };
}

export function OfflineNotice({ t, next, nextLabel, testId = "account-offline-notice" }) {
  return (
    <div role="status" className="mt-6 border border-[var(--cobalt)] bg-white p-4 text-sm" data-testid={testId}>
      <p className="flex items-start gap-2"><Info size={16} className="mt-0.5 shrink-0 text-[var(--cobalt)]" />{t}</p>
      {next && <Link to={next} className="mt-3 inline-block label text-[var(--cobalt)] link-u" data-testid={`${testId}-next`}>{nextLabel} →</Link>}
    </div>
  );
}

const Submit = ({ loading, children, testId }) => <button type="submit" disabled={loading} className="btn-solid mt-2 h-14 w-full" data-testid={testId}>{loading ? <Loader2 size={16} className="animate-spin" /> : children}</button>;

function PasswordInput({ value, onChange, invalid, testId, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input type={show ? "text" : "password"} className="field pr-10" value={value} onChange={onChange} aria-invalid={invalid} placeholder={placeholder} data-testid={testId} autoComplete="current-password" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-0 top-3 grid h-6 w-8 place-items-center text-black/60 hover:text-[var(--cobalt)]" data-testid={`${testId}-toggle`}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
    </div>
  );
}

export function Login() {
  usePageMeta("Login");
  const [v, setV] = useState({ email: "", password: "" });
  const [err, setErr] = useState({});
  const { st, run } = useAccountAction();
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!isEmail(v.email)) x.email = "Enter a valid email.";
    if (!v.password) x.password = "Enter your password.";
    setErr(x);
    if (!Object.keys(x).length) run("login", v);
  };
  return (
    <AuthShell lines={["SIGN", "IN"]} label="Login" testId="login-page">
      <h1 className="display text-4xl">Welcome back</h1>
      <p className="mt-2 text-sm text-black/60">Sign in to see orders, addresses and saved pieces.</p>
      <form noValidate onSubmit={submit} className="mt-8 space-y-6" data-testid="login-form">
        <Field label="Email" error={err.email}><input type="email" autoComplete="email" className="field" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!err.email} data-testid="login-email-input" /></Field>
        <Field label="Password" error={err.password}><PasswordInput value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} invalid={!!err.password} testId="login-password-input" /></Field>
        <div className="flex justify-end"><Link to="/account/forgot" className="label link-u" data-testid="login-forgot-link">Forgot password?</Link></div>
        <Submit loading={st.s === "loading"} testId="login-submit-button">Sign in</Submit>
      </form>
      {st.s === "offline" && <OfflineNotice t={st.t} next="/account" nextLabel="Preview My Account" />}
      <div className="mt-8 grid gap-3 border-t border-black/10 pt-6 sm:grid-cols-2">
        <Link to="/account/register" className="btn-ghost" data-testid="login-register-link">Create account</Link>
        <Link to="/checkout" className="btn-ghost" data-testid="login-guest-link">Guest checkout</Link>
      </div>
    </AuthShell>
  );
}

export function Register() {
  usePageMeta("Create account");
  const [v, setV] = useState({ first: "", last: "", email: "", password: "", confirm: "", terms: false });
  const [err, setErr] = useState({});
  const { st, run } = useAccountAction();
  const on = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!v.first.trim()) x.first = "Enter your first name.";
    if (!isEmail(v.email)) x.email = "Enter a valid email.";
    const p = passwordIssue(v.password);
    if (p) x.password = p;
    if (v.confirm !== v.password) x.confirm = "Passwords don’t match.";
    if (!v.terms) x.terms = "Please accept the terms.";
    setErr(x);
    if (!Object.keys(x).length) run("register", v);
  };
  return (
    <AuthShell lines={["JOIN", "0PHASE"]} label="Create account" testId="register-page">
      <h1 className="display text-4xl">Create account</h1>
      <form noValidate onSubmit={submit} className="mt-8 grid grid-cols-2 gap-6" data-testid="register-form">
        <Field label="First name" error={err.first}><input className="field" autoComplete="given-name" value={v.first} onChange={on("first")} aria-invalid={!!err.first} data-testid="register-first-input" /></Field>
        <Field label="Last name"><input className="field" autoComplete="family-name" value={v.last} onChange={on("last")} data-testid="register-last-input" /></Field>
        <Field label="Email" error={err.email} className="col-span-2"><input type="email" autoComplete="email" className="field" value={v.email} onChange={on("email")} aria-invalid={!!err.email} data-testid="register-email-input" /></Field>
        <Field label="Password" error={err.password} className="col-span-2"><PasswordInput value={v.password} onChange={on("password")} invalid={!!err.password} placeholder="8+ characters, letters & a number" testId="register-password-input" /></Field>
        <Field label="Confirm password" error={err.confirm} className="col-span-2"><PasswordInput value={v.confirm} onChange={on("confirm")} invalid={!!err.confirm} testId="register-confirm-input" /></Field>
        <label className="col-span-2 flex items-start gap-3 text-sm">
          <input type="checkbox" checked={v.terms} onChange={(e) => setV({ ...v, terms: e.target.checked })} className="mt-0.5 h-4 w-4 accent-[var(--cobalt)]" data-testid="register-terms-checkbox" />
          <span>I accept the <Link to="/terms" className="underline">terms</Link> and <Link to="/privacy" className="underline">privacy policy</Link>.{err.terms && <span role="alert" className="block text-xs text-[#d33]">{err.terms}</span>}</span>
        </label>
        <div className="col-span-2"><Submit loading={st.s === "loading"} testId="register-submit-button">Create account</Submit></div>
      </form>
      {st.s === "offline" && <OfflineNotice t={st.t} next={`/account/verify?email=${encodeURIComponent(v.email)}`} nextLabel="Preview email verification" />}
      <p className="mt-8 text-sm">Already have an account? <Link to="/account/login" className="underline" data-testid="register-login-link">Sign in</Link></p>
    </AuthShell>
  );
}

export function VerifyOtp() {
  usePageMeta("Verify email");
  const [params] = useSearchParams();
  const email = params.get("email") || "your email";
  const [code, setCode] = useState(Array(6).fill(""));
  const [err, setErr] = useState("");
  const [cool, setCool] = useState(30);
  const [resent, setResent] = useState(false);
  const refs = useRef([]);
  const { st, run } = useAccountAction();
  useEffect(() => { if (cool <= 0) return undefined; const t = setTimeout(() => setCool((c) => c - 1), 1000); return () => clearTimeout(t); }, [cool]);
  const set = (i, val) => {
    const d = val.replace(/\D/g, "");
    if (d.length > 1) { const arr = d.slice(0, 6).split(""); setCode([...arr, ...Array(6 - arr.length).fill("")]); refs.current[Math.min(arr.length, 5)]?.focus(); return; }
    const n = [...code]; n[i] = d; setCode(n);
    if (d && i < 5) refs.current[i + 1]?.focus();
  };
  const key = (i, e) => { if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus(); };
  const submit = (e) => { e.preventDefault(); if (code.join("").length !== 6) return setErr("Enter the 6-digit code."); setErr(""); run("verify", { email, code: code.join("") }); };
  return (
    <AuthShell lines={["CHECK", "INBOX"]} label="Verify email" testId="verify-page">
      <h1 className="display text-4xl">Verify your email</h1>
      <p className="mt-2 text-sm text-black/60">Enter the 6-digit code sent to <span className="font-medium text-[var(--ink)]">{email}</span>.</p>
      <form noValidate onSubmit={submit} className="mt-8" data-testid="verify-form">
        <div className="flex gap-2" role="group" aria-label="Verification code">
          {code.map((c, i) => <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={c} onChange={(e) => set(i, e.target.value)} onKeyDown={(e) => key(i, e)} aria-label={`Digit ${i + 1}`} className="h-14 w-full border border-black/20 bg-white text-center font-mono text-xl outline-none transition-colors focus:border-[var(--cobalt)]" data-testid={`otp-input-${i}`} />)}
        </div>
        {err && <p role="alert" className="mt-2 text-sm text-[#d33]" data-testid="otp-error">{err}</p>}
        <div className="mt-6"><Submit loading={st.s === "loading"} testId="verify-submit-button">Verify</Submit></div>
      </form>
      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="text-black/60">Didn’t get it?</span>
        <button type="button" disabled={cool > 0} onClick={() => { setCool(30); setResent(true); run("resend", { email }); }} className="label link-u disabled:opacity-40" data-testid="otp-resend-button">{cool > 0 ? `Resend in ${cool}s` : "Resend code"}</button>
      </div>
      {resent && st.s !== "loading" && st.s === "offline" && <p className="sr-only">Resend attempted</p>}
      {st.s === "offline" && <OfflineNotice t={`${st.t} No code was sent.`} next="/account" nextLabel="Preview My Account" />}
    </AuthShell>
  );
}

export function Forgot() {
  usePageMeta("Forgot password");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const { st, run } = useAccountAction();
  const submit = (e) => { e.preventDefault(); if (!isEmail(email)) return setErr("Enter a valid email."); setErr(""); run("recover", { email }); };
  return (
    <AuthShell lines={["RESET", "ACCESS"]} label="Forgot password" testId="forgot-page">
      <h1 className="display text-4xl">Forgot password</h1>
      <p className="mt-2 text-sm text-black/60">We’ll email you a link to reset it.</p>
      <form noValidate onSubmit={submit} className="mt-8 space-y-6" data-testid="forgot-form">
        <Field label="Email" error={err}><input type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} data-testid="forgot-email-input" /></Field>
        <Submit loading={st.s === "loading"} testId="forgot-submit-button">Send reset link</Submit>
      </form>
      {st.s === "offline" && <OfflineNotice t={`${st.t} No email was sent.`} next="/account/reset" nextLabel="Preview reset password" />}
      <p className="mt-8 text-sm"><Link to="/account/login" className="underline">Back to sign in</Link></p>
    </AuthShell>
  );
}

export function Reset() {
  usePageMeta("Reset password");
  const nav = useNavigate();
  const [v, setV] = useState({ password: "", confirm: "" });
  const [err, setErr] = useState({});
  const { st, run } = useAccountAction();
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    const p = passwordIssue(v.password);
    if (p) x.password = p;
    if (v.confirm !== v.password) x.confirm = "Passwords don’t match.";
    setErr(x);
    if (!Object.keys(x).length) run("reset", v);
  };
  return (
    <AuthShell lines={["NEW", "PASSWORD"]} label="Reset password" testId="reset-page">
      <h1 className="display text-4xl">Set a new password</h1>
      <form noValidate onSubmit={submit} className="mt-8 space-y-6" data-testid="reset-form">
        <Field label="New password" error={err.password}><PasswordInput value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} invalid={!!err.password} testId="reset-password-input" /></Field>
        <Field label="Confirm password" error={err.confirm}><PasswordInput value={v.confirm} onChange={(e) => setV({ ...v, confirm: e.target.value })} invalid={!!err.confirm} testId="reset-confirm-input" /></Field>
        <Submit loading={st.s === "loading"} testId="reset-submit-button">Update password</Submit>
      </form>
      {st.s === "offline" && <OfflineNotice t={st.t} />}
      <button type="button" onClick={() => nav("/account/login")} className="mt-8 text-sm underline">Back to sign in</button>
    </AuthShell>
  );
}
