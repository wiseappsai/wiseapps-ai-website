import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppContext } from '../context/AppContext.jsx'
import NeuralField from './NeuralField.jsx'

const Hero = () => {
  const { t } = useAppContext()

  return (
    <section id="hero" className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
      <motion.div
        className="flex-1 space-y-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-pink" />
          {t('hero.eyebrow')}
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">{t('hero.body')}</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/#work" className="btn-gradient text-sm">
            {t('hero.primaryCta')}
          </Link>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-200/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/20 dark:text-slate-100 dark:hover:border-white/40"
          >
            {t('hero.secondaryCta')}
          </Link>
        </div>
      </motion.div>
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <NeuralField />
      </motion.div>
    </section>
  )
}

export default Hero
