import { motion } from 'framer-motion'
import { useAppContext } from '../../context/AppContext.jsx'

const AboutSection = () => {
  const { t } = useAppContext()
  const stats = t('about.stats') || []
  const hasStats = Array.isArray(stats) && stats.length > 0

  return (
    <section id="about" className="mx-auto w-full max-w-6xl">
      <motion.div
        className={hasStats ? 'card-surface grid gap-10 lg:grid-cols-[1.2fr_0.8fr]' : 'card-surface space-y-6'}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
            {t('about.eyebrow')}
          </p>
          <h2 className="section-title">{t('about.title')}</h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">{t('about.body')}</p>
        </div>
        {hasStats && (
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-100/80 bg-white/70 p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/5"
              >
                <p className="text-3xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  )
}

export default AboutSection
