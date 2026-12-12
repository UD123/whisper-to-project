import { useState } from "react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageProvider";
import { INTERESTS, submitEvaluationRequest, type Interest } from "@/lib/evaluation-form";

export function DemoForm() {
  const t = useT();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  return (
    <section id="evaluation" className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="max-w-2xl">
          <span className="mono-label text-primary">{t.demo.eyebrow}</span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {t.demo.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.demo.subtitle}</p>
        </div>

        <div className="mt-12 max-w-3xl rounded-xl border border-border bg-background">
          <form
            className="grid gap-5 p-6 sm:grid-cols-2 md:p-8"
            onSubmit={async (e) => {
              e.preventDefault();
              if (sending) return;
              const form = e.currentTarget;
              const f = new FormData(form);
              const get = (k: string) => String(f.get(k) ?? "");
              setSending(true);
              try {
                await submitEvaluationRequest({
                  name: get("name"),
                  email: get("email"),
                  interest: get("interest") as Interest,
                  company: get("company"),
                  application: get("application"),
                  notes: get("notes"),
                });
                form.reset();
                setSent(true);
                toast.success(t.demo.toastTitle, { description: t.demo.toastDesc });
              } catch {
                setSent(false);
                toast.error(t.demo.errorTitle, { description: t.demo.errorDesc });
              } finally {
                setSending(false);
              }
            }}
          >
            <Field label={t.demo.name} name="name" placeholder={t.demo.namePlaceholder} />
            <Field
              label={t.demo.email}
              name="email"
              type="email"
              placeholder={t.demo.emailPlaceholder}
            />
            <Field label={t.demo.company} name="company" placeholder={t.demo.companyPlaceholder} />
            <label className="flex flex-col gap-2">
              <span className="mono-label text-muted-foreground">{t.demo.application}</span>
              <select
                name="application"
                required
                defaultValue=""
                className="h-11 rounded-md border border-border bg-card px-3 text-sm transition-colors duration-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              >
                <option value="" disabled>
                  {t.demo.applicationPlaceholder}
                </option>
                {t.demo.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="mono-label text-muted-foreground">{t.demo.interest}</span>
              <select name="interest" required defaultValue="" className="h-11 rounded-md border border-border bg-card px-3 text-sm transition-colors duration-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15">
                <option value="" disabled>
                  {t.demo.interestPlaceholder}
                </option>
                {INTERESTS.map((v) => (
                  <option key={v} value={v}>
                    {t.demo.interestOptions[v]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="mono-label text-muted-foreground">{t.demo.notes}</span>
              <textarea
                name="notes"
                rows={4}
                maxLength={2000}
                placeholder={t.demo.notesPlaceholder}
                className="rounded-md border border-border bg-card px-3 py-2.5 text-sm transition-colors duration-200 outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </label>

            <button
              type="submit"
              disabled={sending}
              className="sm:col-span-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-all duration-200 hover:opacity-90 hover:shadow-[0_10px_28px_-12px_var(--foreground)]"
            >
              {sending ? t.demo.sending : sent ? t.demo.submitted : t.demo.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="mono-label text-muted-foreground">{label}</span>
      <input
        required
        maxLength={type === "email" ? 255 : 150}
        name={name}
        type={type}
        placeholder={placeholder}
        className="h-11 rounded-md border border-border bg-card px-3 text-sm transition-colors duration-200 outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </label>
  );
}
