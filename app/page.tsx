import {
  FaPhoneAlt,
  FaSms,
  FaTruck,
  FaHome,
  FaTree,
  FaWarehouse,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import { MdKitchen } from "react-icons/md";

const phone = "479-287-2522";

const services = [
  {
    title: "Household Junk",
    text: "Old furniture, boxes, clutter, and general junk you need gone.",
    icon: FaHome,
  },
  {
    title: "Yard Debris",
    text: "Branches, brush, cleanup piles, and outdoor messes hauled away.",
    icon: FaTree,
  },
  {
    title: "Appliance Removal",
    text: "Fridges, washers, dryers, and other heavy stuff you don’t want to move.",
    icon: MdKitchen,
  },
  {
    title: "Garage Cleanouts",
    text: "Clean out the garage, shed, storage room, or leftover junk pile.",
    icon: FaWarehouse,
  },
];

const steps = [
  "Call or text for a quote",
  "Send a picture or explain the job",
  "We show up and haul it off",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#213b25] text-[#fff4dc]">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#162818]/85 backdrop-blur">
        <div className="container flex h-20 items-center justify-between">
          <a href="#" className="leading-none">
            <div className="display-font text-3xl text-[#f2b449]">
              Santiago&apos;s
            </div>
            <div className="-mt-1 text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Junk Removal
            </div>
          </a>

          <a href={`tel:${phone}`} className="btn-primary hidden sm:inline-flex">
            <FaPhoneAlt className="mr-2" />
            Call {phone}
          </a>

          <a
            href={`tel:${phone}`}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#d85a16] sm:hidden"
            aria-label="Call Santiago's Junk Removal"
          >
            <FaPhoneAlt />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#d85a16_0%,transparent_34%),linear-gradient(180deg,#213b25_0%,#162818_100%)] opacity-90" />
        <div className="absolute left-0 top-36 -z-10 h-72 w-72 rounded-full bg-[#f2b449]/20 blur-3xl" />
        <div className="absolute bottom-20 right-0 -z-10 h-72 w-72 rounded-full bg-[#d85a16]/20 blur-3xl" />

        <div className="container grid gap-12 pb-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-[#f2b449]/40 bg-black/20 px-4 py-2 text-sm font-bold text-[#f2b449]">
              Serving the Ozarks
            </div>

            <h1 className="max-w-3xl text-6xl leading-[0.9] text-white sm:text-7xl lg:text-8xl">
              Junk Removal Made Simple.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#d7c59e]">
              Fast, affordable junk removal for household junk, yard debris,
              appliance removal, garage cleanouts, and more.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${phone}`} className="btn-primary">
                <FaPhoneAlt className="mr-2" />
                Call Today
              </a>

              <a href={`sms:${phone}`} className="btn-secondary">
                <FaSms className="mr-2" />
                Text For Free Quote
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold text-white/75">
              <span className="rounded-full bg-white/10 px-4 py-2">
                Household Junk
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Yard Debris
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Appliance Removal
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-[#d85a16]/25 blur-2xl" />
            <div className="relative rounded-[2rem] border border-[#f2b449]/35 bg-[#162818] p-3 shadow-2xl">
              <img
                src="/images/flier.jpg"
                alt="Santiago's Junk Removal flyer"
                className="h-auto w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#fff4dc] py-24 text-[#162818]">
        <div className="container">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-[0.25em] text-[#d85a16]">
              What We Haul
            </p>
            <h2 className="mt-3 text-5xl leading-none sm:text-6xl">
              Get the junk gone without making it complicated.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-3xl border border-[#162818]/10 bg-white p-6 shadow-sm"
                >
                  <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#213b25] text-[#f2b449]">
                    <Icon className="text-2xl" />
                  </div>

                  <h3 className="text-3xl">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-black/65">
                    {service.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative bg-[#162818] py-24">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-[#f2b449]">
              Easy Process
            </p>
            <h2 className="mt-3 text-5xl leading-none sm:text-6xl">
              Call. Quote. Hauled off.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-[#d7c59e]">
              No long forms, no runaround, no overbuilt process. Just reach out,
              get a price, and get your space cleaned up.
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <div className="display-font grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#d85a16] text-3xl text-white">
                  {index + 1}
                </div>
                <p className="text-xl font-bold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-[#213b25] py-24">
        <div className="container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="rounded-[2rem] border border-[#f2b449]/25 bg-black/20 p-8">
            <FaTruck className="text-5xl text-[#f2b449]" />
            <h2 className="mt-6 text-5xl leading-none">
              Local junk removal with a simple promise.
            </h2>
            <p className="mt-5 leading-8 text-[#d7c59e]">
              Show up, give fair pricing, do the job right, and leave the place
              better than we found it.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Free quotes",
              "Fast turnaround",
              "Fair upfront pricing",
              "Locally owned",
              "No hassle cleanup",
              "Call or text anytime",
            ].map((item) => (
              <div key={item} className="card flex items-center gap-4">
                <FaCheckCircle className="shrink-0 text-xl text-[#f2b449]" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#fff4dc] py-24 text-[#162818]">
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#d85a16]/20 blur-3xl" />
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#213b25]/20 blur-3xl" />

        <div className="container relative text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-[#d85a16]">
            Ready To Clean It Up?
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-6xl leading-[0.9] sm:text-7xl">
            Need junk gone? Let&apos;s get it handled.
          </h2>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={`tel:${phone}`} className="btn-primary">
              <FaPhoneAlt className="mr-2" />
              Call {phone}
            </a>

            <a
              href={`sms:${phone}`}
              className="inline-flex items-center justify-center rounded-full border border-[#162818]/20 px-7 py-4 font-bold text-[#162818] transition hover:bg-[#162818]/5"
            >
              <FaArrowRight className="mr-2" />
              Text For Free Quote
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#162818] py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <div className="display-font text-3xl text-[#f2b449]">
              Santiago&apos;s Junk Removal
            </div>
            <p className="text-sm text-white/60">Serving the Ozarks</p>
          </div>

          <a href={`tel:${phone}`} className="font-bold text-white">
            {phone}
          </a>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 sm:hidden">
        <a href={`tel:${phone}`} className="btn-primary w-full">
          <FaPhoneAlt className="mr-2" />
          Call For Free Quote
        </a>
      </div>
    </main>
  );
}