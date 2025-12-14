import { motion } from 'framer-motion'
import { useAppContext } from '../../context/AppContext.jsx'

const ProjectsSection = () => {
  const { t } = useAppContext()
  const projects = t('projects.items') || []

  return (
    <section id="work" className="mx-auto w-full max-w-6xl space-y-10">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
          {t('projects.eyebrow')}
        </p>
        <h2 className="section-title max-w-3xl">{t('projects.title')}</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => {
          const Card = project.href ? motion.a : motion.article
          const linkProps = project.href
            ? { href: project.href, target: '_blank', rel: 'noreferrer', title: project.title }
            : {}

          return (
            <Card
              key={project.title}
              className="group block overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-soft transition duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              {...linkProps}
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 via-transparent to-brand-pink/30" />
                <span className="absolute left-6 top-6 inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow">
                  {project.badge}
                </span>
              </div>
              <div className="space-y-3 p-8">
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

export default ProjectsSection
