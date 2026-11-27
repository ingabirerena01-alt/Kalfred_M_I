import { ArrowRight } from 'lucide-react'
import { CONTACT_EMAIL } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="bg-cream pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand px-8 py-16 sm:px-16 lg:px-20 lg:py-20">
          {/* Decorative rings */}
          <div className="pointer-events-none absolute -right-24 -top-48 h-[520px] w-[520px] rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-28 h-[330px] w-[330px] rounded-full bg-brand" />

          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75">
                Ready when you are
              </p>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
                Let’s move your business forward.
              </h2>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">
                Talk to Kalfred about your next shipment, clearing requirement, or logistics
                challenge.
              </p>
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Logistics%20Enquiry`}
              className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white px-8 py-4 text-[15px] font-bold text-ink shadow-xl shadow-black/10 transition hover:-translate-y-0.5 lg:self-center"
            >
              Send an enquiry
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
