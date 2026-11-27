import { steps } from '../data'
import { Eyebrow } from './ui'

export default function Process() {
  return (
    <section id="process" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow center>How it works</Eyebrow>
          <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[64px]">
            A clearer path for every shipment.
          </h2>
        </div>

        <div className="relative mt-16 grid gap-5 md:grid-cols-3">
          {/* Dashed connector between cards */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden border-t border-dashed border-brand/50 md:block" />

          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-3xl border border-ink/10 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(11,44,66,0.35)]"
            >
              <span className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-ink text-sm font-bold text-white ring-[6px] ring-cream">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
