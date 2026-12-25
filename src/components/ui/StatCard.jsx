import { motion } from 'framer-motion';
import { useLanguage } from "../../hooks/useLanguage";

export default function StatCard({
  icon, label, value = 0, suffix = '',
  decimals = 0, color = 'var(--gp-primary)', bg = 'var(--gp-primary-bg)', delay = 0,
}) {
  const { t } = useLanguage();
  const safeValue = Number.isFinite(value) ? value : 0;
  const formatted = decimals > 0 ? safeValue.toFixed(decimals) : Math.round(safeValue);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="gp-card p-5 flex items-center gap-4"
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg, color }}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--gp-text-muted)' }}>{t(label)}</p>
        <p className="gp-tabular-nums text-2xl font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--gp-text)' }}>
          {formatted}{suffix}
        </p>
      </div>
    </motion.div>
  );
}
