import { ArrowRight } from 'lucide-react'
import { stats } from '../data'
import { Eyebrow } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-deep">
      {/* Background photo — put your image at /public/hero.jpg */}
      <img
        src="/hero.jpg"
        alt="Container truck operating at a busy shipping port"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      {/* Navy fade from the left so text stays readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/70 via-transparent to-navy-deep/40" />

      <div className="mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-5 pb-40 pt-40 sm:px-8 lg:pb-32">
        <div className="max-w-2xl">
          <Eyebrow>Logistics without limits</Eyebrow>

          <h1 className="mt-6 text-[52px] font-extrabold leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl lg:text-[84px]">
            Your cargo.
            <span className="block text-brand">Our commitment.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
            Reliable clearing, haulage, and cross-border logistics built to move your business
            forward—safely, efficiently, and with total visibility.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-[15px] font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Explore our services
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center rounded-full border border-white/30 px-7 py-4 text-[15px] font-semibold text-white transition hover:border-white hover:bg-white/5"
            >
              Why Kalfred
            </a>
          </div>
        </div>
      </div>

      {/* Stats panel */}
      <div className="absolute bottom-0 right-0 grid w-full grid-cols-3 border-t border-white/10 bg-navy/85 backdrop-blur-sm sm:w-auto sm:border-l">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-6 py-7 sm:w-[143px] sm:px-8 lg:w-[180px] ${i > 0 ? 'border-l border-white/10' : ''}`}
          >
            <p className="text-2xl font-extrabold text-brand">{stat.value}</p>
            <p className="mt-2 text-xs font-medium uppercase leading-snug tracking-[0.15em] text-white/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
