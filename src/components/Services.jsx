import { ArrowRight, Truck } from 'lucide-react'
import { services } from '../data'
import { Eyebrow } from './ui'

function ServiceCard({ service, index }) {
  const Icon = service.icon
  return (
    <article
      className={`group relative flex flex-col border-b border-r border-white/10 p-8 transition-colors hover:bg-white/[0.03] sm:p-9 ${
        service.wide ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white">
          <Icon className="h-6 w-6" strokeWidth={1.8} />
        </span>
        <span className="text-xs font-bold tracking-[0.3em] text-white/40">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-14 text-xl font-bold leading-snug text-white">{service.title}</h3>
      <p className={`mt-4 text-[15px] leading-relaxed text-white/60 ${service.wide ? 'max-w-xl' : ''}`}>
        {service.description}
      </p>

      <a
        href="#contact"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand opacity-0 transition group-hover:opacity-100 focus:opacity-100"
      >
        Enquire
        <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-navy py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow light>What we do</Eyebrow>
            <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px]">
              Built to keep
              <br />
              business moving.
            </h2>
          </div>
          <p className="max-w-md text-[17px] leading-[1.75] text-white/60 lg:mb-2">
            From the moment your cargo arrives to the moment it reaches its destination, we
            coordinate the details that matter.
          </p>
        </div>

        <div className="mt-16 grid border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}

          {/* Highlight / CTA tile */}
          <div className="flex min-h-[340px] flex-col justify-between bg-brand p-8 sm:p-9">
            <Truck className="h-9 w-9 text-white" strokeWidth={1.8} />
            <div>
              <p className="text-2xl font-bold leading-tight text-white">
                Not sure what your cargo needs?
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3"
              >
                Let’s map the route
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
