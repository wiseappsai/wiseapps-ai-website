import { motion } from 'framer-motion'
import { useAppContext } from '../../context/AppContext.jsx'

const TeamSection = () => {
  const { t } = useAppContext()
  const members = t('team.members') || []

  return (
    <section id="team" className="mx-auto w-full max-w-6xl space-y-10">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
          {t('team.eyebrow')}
        </p>
        <h2 className="section-title max-w-3xl">{t('team.title')}</h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member, index) => (
          <motion.article
            key={member.name}
            className="rounded-3xl border border-white/70 bg-white/80 p-6 text-center shadow-soft dark:border-white/10 dark:bg-white/5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-2xl border border-white/60 shadow-lg">
              <img src={member.photo} alt={member.name} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{member.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-300">{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default TeamSection
