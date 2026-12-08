import { useAppContext } from '../../context/AppContext.jsx'

const ContactSection = () => {
  const { t } = useAppContext()
  const rows = t('contact.rows')

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface">
      <div className="wrap py-16 lg:py-20">
        <h2 id="contact-title" className="h2">
          {t('contact.title')}
        </h2>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
          {rows.map((row) => (
            <div key={row.email}>
              <dt className="text-[14px] text-muted">{row.label}</dt>
              <dd className="mt-1 text-[17px]">
                <a href={`mailto:${row.email}`} className="link">
                  {row.email}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default ContactSection
