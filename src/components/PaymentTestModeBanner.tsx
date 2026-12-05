import { getPaddleEnvironment } from "@/lib/paddle";
import { useCustomer } from "@/i18n/LanguageProvider";

export function PaymentTestModeBanner() {
  const p = useCustomer().purchase;
  if (getPaddleEnvironment() !== "sandbox") return null;

  return (
    <div className="w-full border-b border-orange-300 bg-orange-100 px-4 py-2 text-center text-sm text-orange-800">
      {p.testMode}{" "}
      <a
        href="https://docs.lovable.dev/features/payments#test-and-live-environments"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline"
      >
        {p.readMore}
      </a>
    </div>
  );
}
