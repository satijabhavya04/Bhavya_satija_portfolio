import { services } from '../data.js'

export default function Services() {
  return (
    <section id="about" className="section-shell border-t border-line py-0">
      <div className="section-label mb-5">What I Do</div>
      <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-6">
        {services.map(({ title, description, Icon }) => (
          <article key={title} className="service-col">
            <Icon className="mb-6 text-accent" size={42} strokeWidth={1.45} />
            <h3 className="text-base font-extrabold">{title}</h3>
            <p className="mt-3 text-sm leading-5 text-muted">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
