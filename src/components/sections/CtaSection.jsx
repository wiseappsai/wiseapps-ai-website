import { motion } from 'framer-motion'
import { useAppContext } from '../../context/AppContext.jsx'

const CtaSection = () => {
  const { t } = useAppContext()

  return (
    <section id="contact" className="mx-auto w-full max-w-5xl">
      <motion.div
        className="relative overflow-hidden rounded-[40px] border border-white/70 bg-gradient-to-r from-brand-blue via-brand-pink to-brand-blue p-10 text-white shadow-soft dark:border-white/10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)] opacity-50" />
        <div className="relative space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">{t('cta.eyebrow')}</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{t('cta.title')}</h2>
          <p className="max-w-2xl text-base text-white/80">{t('cta.body')}</p>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:hello@wiseapps.ai" className="btn-gradient border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white">
              {t('cta.primaryCta')}
            </a>
            <a
              href="mailto:talent@wiseapps.ai"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t('cta.secondaryCta')}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default CtaSection
