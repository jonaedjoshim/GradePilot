import { useEffect, useState } from "react";
import {
  Cloud,
  CloudOff,
  LoaderCircle,
  CheckCircle2,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

const STATUS_CONFIG = {
  checking: {
    label: "Checking cloud...",
    icon: LoaderCircle,
    color: "var(--gp-text-muted)",
  },
  saving: {
    label: "Saving...",
    icon: LoaderCircle,
    color: "var(--gp-primary)",
  },
  saved: {
    label: "Saved to cloud",
    icon: CheckCircle2,
    color: "var(--gp-success)",
  },
  offline: {
    label: "Cloud offline - retry",
    icon: CloudOff,
    color: "var(--gp-warning)",
    actionable: true,
  },
  pending: {
    label: "Sync paused - review",
    icon: Cloud,
    color: "var(--gp-text-muted)",
    actionable: true,
  },
  error: {
    label: "Save failed - retry",
    icon: TriangleAlert,
    color: "var(--gp-danger)",
    actionable: true,
  },
};

export default function AcademicSyncStatus({ status, onAction }) {
  const { t } = useLanguage();

  // "Saved" is a success confirmation, not permanent chrome: show it briefly
  // after each save, then hide. Saving/checking and the actionable
  // offline/error/pending states stay until they resolve.
  const [previousStatus, setPreviousStatus] = useState(status);
  const [savedVisible, setSavedVisible] = useState(status === "saved");

  if (previousStatus !== status) {
    setPreviousStatus(status);
    setSavedVisible(status === "saved");
  }

  useEffect(() => {
    if (status !== "saved") return undefined;

    const timer = window.setTimeout(() => setSavedVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  if (status === "saved" && !savedVisible) {
    return null;
  }

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = config.icon;
  const busy = status === "checking" || status === "saving";
  const actionable = Boolean(onAction) && Boolean(config.actionable);

  const content = (
    <>
      <Icon size={14} className={busy ? "animate-spin" : ""} />

      {t(config.label)}

      {actionable && <RefreshCw size={11} />}
    </>
  );

  const className =
    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium";

  const style = {
    background: "var(--gp-surface)",
    borderColor: "var(--gp-border)",
    color: config.color,
  };

  if (actionable) {
    return (
      <button
        type="button"
        onClick={onAction}
        title={t("Open cloud sync options")}
        className={`${className} cursor-pointer transition-opacity hover:opacity-80`}
        style={style}
      >
        {content}
      </button>
    );
  }

  return (
    <div role="status" className={className} style={style}>
      {content}
    </div>
  );
}
