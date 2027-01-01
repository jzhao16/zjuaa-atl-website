"use client";

import { FormEvent, useState } from "react";
import { DraftBadge } from "@/components/DraftBadge";
import { PageHero } from "@/components/PageHero";
import { association, isSampleMode } from "@/lib/config";
import { submitInquiry } from "@/lib/directory";
import { useLanguage } from "@/lib/i18n/context";

export default function JoinPage() {
  const { locale, tx } = useLanguage();
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    if (!name || !email) {
      setError(tx("required"));
      setStatus("error");
      return;
    }
    setStatus("saving");
    setError("");
    try {
      await submitInquiry({
        name,
        email,
        classYear: String(form.get("classYear") || "").trim(),
        college: String(form.get("college") || "").trim(),
        city: String(form.get("city") || "").trim(),
        message: String(form.get("message") || "").trim(),
        locale,
      });
      setStatus("ok");
      formElement.reset();
    } catch {
      setStatus("error");
      setError(tx("formError"));
    }
  }

  return (
    <div>
      <PageHero title={tx("joinTitle")} lead={tx("joinLead")} />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-zju-navy">
              {tx("publicChannels")}
            </h2>
            <DraftBadge />
          </div>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-zju-muted">{tx("emailLabel")}</dt>
              <dd className="mt-1">
                <a
                  className="font-medium text-zju-blue underline"
                  href={`mailto:${association.email}`}
                >
                  {association.email}
                </a>
              </dd>
              <p className="mt-1 text-sm text-zju-muted">{tx("emailNote")}</p>
            </div>
            <div>
              <dt className="text-sm text-zju-muted">{tx("wechatLabel")}</dt>
              <dd className="mt-1 leading-7">{tx("wechatBody")}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">{tx("formTitle")}</h2>
          <p className="mt-2 text-sm leading-6 text-zju-muted">{tx("formLead")}</p>
          <form className="mt-4 space-y-3" onSubmit={(event) => void onSubmit(event)}>
            <label className="block text-sm">
              {tx("fieldName")}
              <input
                name="name"
                maxLength={80}
                required
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              {tx("fieldEmail")}
              <input
                name="email"
                type="email"
                maxLength={120}
                required
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              {tx("fieldClassYear")}
              <input
                name="classYear"
                maxLength={16}
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              {tx("fieldCollege")}
              <input
                name="college"
                maxLength={80}
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              {tx("fieldCity")}
              <input
                name="city"
                maxLength={80}
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              {tx("fieldMessage")}
              <textarea
                name="message"
                maxLength={2000}
                rows={4}
                className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
              />
            </label>
            <button
              type="submit"
              disabled={status === "saving"}
              className="rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            >
              {status === "saving" ? tx("submitting") : tx("submit")}
            </button>
            {status === "ok" ? (
              <p className="text-sm text-green-800">
                {isSampleMode() ? tx("formSuccess") : tx("formSuccessLive")}
              </p>
            ) : null}
            {status === "error" ? (
              <p className="text-sm text-red-700">{error}</p>
            ) : null}
          </form>
        </section>
      </div>
    </div>
  );
}
