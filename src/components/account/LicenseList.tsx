import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { listMyLicenses, type MyLicense } from "@/utils/payments.functions";
import { useCustomer, useI18n } from "@/i18n/LanguageProvider";
import { LOCALE } from "@/i18n/lang";

const PRODUCT_NAMES: Record<string, string> = {
  pose6d_demo: "Demo",
  pose6d_objects: "Objects",
  pose6d_perpetual: "Perpetual",
};

function money(cents: number, currency: string, locale: string) {
  const zero = ["JPY", "KRW", "VND"].includes(currency.toUpperCase());
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(zero ? cents : cents / 100);
}

/** Lists the signed-in user's licenses. `waitForNew` polls until an order appears (after checkout). */
export function LicenseList({ waitForNew = false }: { waitForNew?: boolean }) {
  const l = useCustomer().licenses;
  const locale = LOCALE[useI18n().lang];
  const fetchLicenses = useServerFn(listMyLicenses);
  const [startedAt] = useState(() => Date.now());
  const { data, isLoading, error } = useQuery({
    queryKey: ["my-licenses"],
    queryFn: () => fetchLicenses(),
    refetchInterval: (q) => {
      if (!waitForNew) return false;
      const rows = (q.state.data ?? []) as MyLicense[];
      const fresh = rows.some((r) => new Date(r.created_at).getTime() >= startedAt - 10 * 60_000);
      return fresh || Date.now() - startedAt > 120_000 ? false : 3000;
    },
  });

  if (isLoading) return <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />;
  if (error) return <p className="text-sm text-destructive">{l.loadError}</p>;
  const rows = (data ?? []) as MyLicense[];
  if (!rows.length)
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        {waitForNew && <Loader2 className="h-4 w-4 animate-spin" />}
        {waitForNew ? l.confirming : l.none}
      </p>
    );

  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.id} className="rounded-lg border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold">
              Pose6D {PRODUCT_NAMES[r.product_id ?? ""] ?? r.product_id ?? l.fallbackName}
            </span>
            <span className="mono-label text-muted-foreground">
              {new Date(r.created_at).toLocaleDateString(locale)} · {money(r.amount_cents, r.currency, locale)} · {l.status[r.status] ?? r.status}
            </span>
          </div>
          <div className="mt-3 font-mono text-base tracking-wider">
            {r.license_key ? (
              r.license_key
            ) : r.status === "refunded" ? (
              <span className="text-sm text-muted-foreground">{l.revoked}</span>
            ) : r.status === "payment_failed" ? (
              <span className="text-sm text-destructive">{l.failed}</span>
            ) : (
              <span className="text-sm text-muted-foreground">{l.pending}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
