import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, TrendingUp, Lightbulb, Activity } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const RISK_CONFIG = {
  Low:    { color: 'var(--gp-success)', bg: 'var(--gp-success-bg)', border: 'color-mix(in srgb, var(--gp-success) 45%, transparent)', icon: CheckCircle,   label: 'Low Risk' },
  Medium: { color: 'var(--gp-warning)', bg: 'var(--gp-warning-bg)', border: 'color-mix(in srgb, var(--gp-warning) 45%, transparent)', icon: AlertTriangle, label: 'Medium Risk' },
  High:   { color: 'var(--gp-danger)', bg: 'var(--gp-danger-bg)', border: 'color-mix(in srgb, var(--gp-danger) 45%, transparent)', icon: AlertTriangle, label: 'High Risk' },
};

export default function AIInsightCard({ insights, loading }) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <div className="gp-card p-8">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--gp-primary-bg)' }}>
            <TrendingUp size={24} color="var(--gp-primary)" />
          </div>
          <div className="space-y-2 w-full max-w-md">
            {[80, 60, 70].map((w, i) => (
              <div key={i} className="h-3 rounded-full animate-pulse" style={{ width: `${w}%`, background: 'var(--gp-surface-2)' }} />
            ))}
          </div>
          <p className="text-sm font-medium" style={{ color: 'var(--gp-text-muted)' }}>{t("Analyzing your academic profile…")}</p>
        </div>
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="gp-card p-8 text-center">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: 'var(--gp-primary-bg)' }}>
          <TrendingUp size={28} color="var(--gp-primary)" />
        </div>
        <p className="font-semibold text-sm mb-1" style={{ color: 'var(--gp-text)' }}>{t("No Analysis Yet")}</p>
        <p className="text-xs" style={{ color: 'var(--gp-text-muted)' }}>
          {t("Run AI Analysis to get personalized academic insights and recommendations.")}
        </p>
      </div>
    );
  }

  const risk = RISK_CONFIG[insights.riskLevel] || RISK_CONFIG.Low;
  const RiskIcon = risk.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="gp-card overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between"
          style={{ background: 'var(--gp-primary)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'color-mix(in srgb, var(--gp-on-primary) 15%, transparent)' }}>
              <TrendingUp size={20} color="var(--gp-on-primary)" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--gp-on-primary)' }}>{t("AI Academic Analysis")}</p>
              <p className="text-xs" style={{ color: 'color-mix(in srgb, var(--gp-on-primary) 70%, transparent)' }}>{t("Powered by Academic Intelligence Engine")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold self-start sm:self-auto"
            style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
            <RiskIcon size={12} />
            {t(risk.label)}
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Stats Row - BUG FIX: grid-cols-3 was too cramped on small mobile */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: t('Status'), value: insights.status ? t(insights.status) : insights.status, icon: Activity, color: 'var(--gp-primary)', bg: 'var(--gp-primary-bg)' },
              { label: t('Required GPA'), value: insights.requiredGPA?.toFixed(2) || '—', icon: TrendingUp, color: 'var(--gp-success)', bg: 'var(--gp-success-bg)' },
              { label: t('Risk Level'), value: insights.riskLevel ? t(insights.riskLevel) : insights.riskLevel, icon: RiskIcon, color: risk.color, bg: risk.bg },
            ].map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="rounded-xl p-2 sm:p-3 text-center" style={{ background: bg }}>
                <Icon size={14} color={color} className="mx-auto mb-1" />
                <p className="text-xs font-semibold truncate" style={{ color }}>{value}</p>
                <p className="text-[11px] sm:text-xs mt-0.5" style={{ color: 'var(--gp-text-muted)' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Verdict */}
          <div className="rounded-xl p-4" style={{ background: 'var(--gp-surface-2)' }}>
            <p className="text-xs font-semibold mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--gp-text)' }}>
              <CheckCircle size={13} color="var(--gp-primary)" /> {t('Verdict')}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--gp-text)' }}>{insights.verdict}</p>
          </div>

          {/* Weak Areas */}
          {insights.weakAreas?.length > 0 && (
            <div>
              <p className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--gp-text)' }}>
                <AlertTriangle size={13} color="var(--gp-warning)" /> {t('Weak Areas')}
              </p>
              <div className="flex flex-wrap gap-2">
                {insights.weakAreas.map((area, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: 'var(--gp-warning-bg)', color: 'var(--gp-warning)' }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {insights.suggestions?.length > 0 && (
            <div>
              <p className="text-xs font-semibold mb-2 flex items-center gap-1.5" style={{ color: 'var(--gp-text)' }}>
                <Lightbulb size={13} color="var(--gp-primary)" /> {t('Recommendations')}
              </p>
              <div className="space-y-2">
                {insights.suggestions.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: 'var(--gp-text)' }}
                  >
                    <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold mt-0.5"
                      style={{ background: 'var(--gp-primary-bg)', color: 'var(--gp-primary)' }}>
                      {i + 1}
                    </span>
                    {s}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
