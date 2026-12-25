import { useLanguage } from "../hooks/useLanguage";

function Block({ className = "", style = {} }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl ${className}`}
      style={{ background: "var(--gp-surface-2)", ...style }}
    />
  );
}

/**
 * Generic page-shaped placeholder shown while a lazy route chunk loads,
 * so first paint is a content-shaped skeleton instead of a spinner.
 */
export default function PageSkeleton() {
  const { t } = useLanguage();

  return (
    <div role="status" aria-label={t("Loading page")} className="space-y-6">
      <span className="sr-only">{t("Loading…")}</span>

      <div className="space-y-3">
        <Block style={{ height: 28, width: "min(320px, 60%)" }} />
        <Block style={{ height: 14, width: "min(480px, 80%)" }} />
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((index) => (
          <Block key={index} style={{ height: 104 }} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Block style={{ height: 280 }} />
        <Block style={{ height: 280 }} />
      </div>

      <Block style={{ height: 180 }} />
    </div>
  );
}
