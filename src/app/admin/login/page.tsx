"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { loginAction } from "@/actions/admin";

export default function AdminLoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setLoading(true);
    const res = await loginAction(password);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError(true);
      setLoading(false);
    }
  };

  return (
    <div className="relative grid min-h-screen place-items-center px-4">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute top-4 end-4">
        <LanguageSwitcher />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-volt text-ink">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 14h18l1 3H2l1-3zM3 14c0-4.5 4-8 9-8s9 3.5 9 8" />
            </svg>
          </span>
          <h1 className="display mt-4 text-3xl text-bone">
            {t.common.brand} <span className="text-volt">{t.admin.title}</span>
          </h1>
          <p className="mt-1 text-sm text-muted">{t.admin.login}</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6">
          <label className="label">{t.admin.password}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`input ${error ? "border-red-500/60" : ""}`}
            placeholder="••••••••"
            autoFocus
          />
          {error && (
            <p className="mt-2 text-sm font-medium text-red-400">
              {t.admin.wrongPassword}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="btn-volt mt-5 w-full"
          >
            {loading ? t.admin.signingIn : t.admin.signIn}
          </button>
        </form>
      </div>
    </div>
  );
}
