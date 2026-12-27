import { useState } from "react";
import { Loader2 } from "lucide-react";
import { postForm, errorMessage } from "@/lib/api";

// Minimal form state helper used by contact / returns forms.
export function useSubmit(path, validate) {
  const [st, setSt] = useState({ s: "idle", errors: {} });
  const submit = async (values) => {
    const errors = validate(values);
    if (Object.keys(errors).length) return setSt({ s: "invalid", errors });
    setSt({ s: "loading", errors: {} });
    try {
      const data = await postForm(path, values);
      setSt({ s: "ok", errors: {}, data });
    } catch (e) {
      setSt({ s: "error", errors: {}, t: errorMessage(e) });
    }
  };
  return { st, submit, reset: () => setSt({ s: "idle", errors: {} }) };
}

export function Field({ label, error, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="label text-current opacity-60">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs text-[#d33]">{error}</span>}
    </label>
  );
}

export function SubmitButton({ loading, children, testId }) {
  return <button type="submit" disabled={loading} className="btn-solid h-14 w-full md:w-auto md:px-10" data-testid={testId}>{loading ? <Loader2 size={16} className="animate-spin" /> : children}</button>;
}
