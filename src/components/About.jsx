import { Check } from "lucide-react";
import { highlights } from "../data";
import { Eyebrow } from "./ui";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream py-24 sm:py-32"
    >
      {/* Decorative ring */}
      <div className="pointer-events-none absolute -right-40 -top-24 h-130 w-130 rounded-full border border-ink/10" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col justify-center lg:pr-16">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[64px]">
            One partner.
            <br />
            Every mile.
          </h2>
        </div>

        <div className="lg:border-l lg:border-ink/15 lg:pl-16">
          <p className="text-2xl font-medium leading-snug text-ink sm:text-[26px]">
            Kalfred Multi-Investment Ltd delivers practical logistics solutions
            for businesses navigating ports, customs, roads, and borders.
          </p>
          <p className="mt-7 text-base leading-[1.75] text-ink/65 sm:text-[17px]">
            We bring critical services under one roof, helping clients reduce
            complexity and keep cargo moving. Our approach is grounded in
            responsiveness, careful coordination, and a simple promise: every
            shipment matters.
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10">
                  <Check className="h-3.5 w-3.5 text-brand" strokeWidth={2.5} />
                </span>
                <span className="text-[15px] font-semibold leading-snug text-ink">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
