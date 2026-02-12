import { Navigation } from "@/components/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Navigation />

      {/* ─── HERO ─── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-dark/40 via-background to-background" />

        {/* Decorative floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[15%] right-[10%] w-24 h-24 rounded-full border border-gold/10 animate-float opacity-40" />
          <div className="absolute top-[20%] right-[12%] w-16 h-16 rounded-full border border-gold/5 animate-float-reverse opacity-30" />
          <div className="absolute bottom-[20%] left-[8%] w-32 h-32 rounded-full bg-gold/[0.03] animate-float-reverse" />
          <div className="absolute top-[40%] left-[15%] w-2 h-2 rounded-full bg-gold/20 animate-float" />
          <div className="absolute top-[30%] right-[25%] w-1.5 h-1.5 rounded-full bg-gold/15 animate-float-reverse" />
          <div className="absolute bottom-[35%] right-[15%] w-2.5 h-2.5 rounded-full bg-gold/10 animate-float" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 text-center">
          {/* Overline */}
          <p
            className="text-[11px] uppercase tracking-[0.3em] text-gold/70 mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s", animationFillMode: "both" }}
          >
            Premium Curated Experiences
          </p>

          {/* Brand name */}
          <h1
            className="font-serif text-[clamp(72px,15vw,160px)] leading-[0.9] tracking-[-0.03em] text-cream mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.4s", animationFillMode: "both" }}
          >
            mully
          </h1>

          {/* Gold line */}
          <div
            className="gold-line w-24 mx-auto mb-8 animate-fade-in"
            style={{ animationDelay: "0.7s", animationFillMode: "both" }}
          />

          {/* Tagline */}
          <p
            className="font-serif text-[clamp(20px,3vw,32px)] leading-[1.3] text-cream/80 max-w-2xl mx-auto mb-10 animate-fade-in-up"
            style={{ animationDelay: "0.8s", animationFillMode: "both" }}
          >
            Curated gift boxes for
            <span className="gold-shimmer"> unforgettable </span>
            golf outings
          </p>

          {/* CTA */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "1.1s", animationFillMode: "both" }}
          >
            <a href="#contact" className="btn-primary">
              <span>Plan Your Event</span>
            </a>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in"
            style={{ animationDelay: "1.6s", animationFillMode: "both" }}
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-muted to-transparent" />
          </div>
        </div>
      </section>

      {/* ─── THE EXPERIENCE ─── */}
      <section id="experience" className="py-28 md:py-40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <ScrollReveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">
                The Experience
              </p>
            </ScrollReveal>

            <ScrollReveal delay={1}>
              <h2 className="font-serif text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.02em] text-cream mb-8">
                Every great round deserves a{" "}
                <span className="text-gold">great gift</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <p className="text-lg md:text-xl leading-[1.6] text-muted mb-8">
                Mully takes the hassle out of event gifting. We design and
                deliver premium, personalized gift boxes that make your golf
                outing feel like a major&mdash;from first tee to 19th hole.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={3}>
              <p className="text-lg md:text-xl leading-[1.6] text-muted">
                Whether you&apos;re hosting a corporate invitational, a charity
                tournament, or a weekend with your crew, we curate every detail
                so your guests walk away with more than just a scorecard.
              </p>
            </ScrollReveal>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {[
              { number: "500+", label: "Events Curated" },
              { number: "25K+", label: "Boxes Delivered" },
              { number: "100%", label: "Customizable" },
              { number: "4.9", label: "Avg. Rating" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="text-center py-8 border border-border rounded-sm">
                  <div className="font-serif text-3xl md:text-4xl text-gold mb-2 number-step">
                    {stat.number}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-muted">
                    {stat.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="gold-line max-w-[200px] mx-auto" />

      {/* ─── WHAT'S INSIDE ─── */}
      <section id="inside" className="py-28 md:py-40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6 text-center">
              What&apos;s Inside
            </p>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <h2 className="font-serif text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] text-cream mb-6 text-center">
              Thoughtfully curated,
              <br className="hidden md:block" /> down to the last detail
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <p className="text-lg text-muted text-center max-w-2xl mx-auto mb-16">
              Every box is a carefully assembled collection of premium items,
              branded to your event and built to impress.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                ),
                title: "Premium Golf Gear",
                description:
                  "Tour-quality balls, custom tees, divot tools, and ball markers engraved for your event.",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                ),
                title: "Branded Merchandise",
                description:
                  "Custom embroidered towels, caps, headcovers, and apparel with your event logo.",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                ),
                title: "Gourmet Snacks",
                description:
                  "Artisan trail mix, premium jerky, energy bites, and hand-picked treats for the course.",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                ),
                title: "On-Course Essentials",
                description:
                  "Sunscreen, lip balm, cooling towels, and everything your guests need between holes.",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                  </svg>
                ),
                title: "Custom Packaging",
                description:
                  "Beautifully designed boxes with your event branding, colors, and a personal welcome note.",
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ),
                title: "Surprise Upgrades",
                description:
                  "Seasonal additions, local specialties, and premium extras that elevate every unboxing.",
              },
            ].map((item, i) => (
              <ScrollReveal
                key={item.title}
                delay={Math.min(i + 1, 6) as 1 | 2 | 3 | 4 | 5 | 6}
              >
                <div className="card-hover p-8 border border-border rounded-sm bg-surface h-full">
                  <div className="text-gold mb-5">{item.icon}</div>
                  <h3 className="font-serif text-xl text-cream mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-muted">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="gold-line max-w-[200px] mx-auto" />

      {/* ─── HOW IT WORKS ─── */}
      <section id="process" className="py-28 md:py-40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6 text-center">
              How It Works
            </p>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <h2 className="font-serif text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] text-cream mb-16 text-center">
              Three steps to the <span className="text-gold">perfect</span>{" "}
              outing
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: "01",
                title: "Tell Us About Your Event",
                description:
                  "Share the details\u2014date, guest count, vibe, budget. We\u2019ll take it from there.",
              },
              {
                step: "02",
                title: "We Curate Your Boxes",
                description:
                  "Our team designs a custom collection tailored to your event, complete with your branding.",
              },
              {
                step: "03",
                title: "Delivered. Ready to Impress.",
                description:
                  "Boxes arrive at your venue, perfectly packed and ready to make an impression on every guest.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={(i + 1) as 1 | 2 | 3}>
                <div className="relative text-center md:text-left">
                  <div className="font-serif text-[80px] md:text-[96px] leading-none text-gold/[0.08] absolute -top-4 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 select-none">
                    {item.step}
                  </div>
                  <div className="relative pt-12">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-gold/30 mb-6">
                      <span className="text-[13px] font-medium text-gold">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-cream mb-4">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={4}>
            <div className="text-center mt-16">
              <a href="#contact" className="btn-primary">
                <span>Start Planning</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="gold-line max-w-[200px] mx-auto" />

      {/* ─── PACKAGES ─── */}
      <section id="packages" className="py-28 md:py-40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6 text-center">
              Packages
            </p>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <h2 className="font-serif text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] text-cream mb-6 text-center">
              A box for every budget
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <p className="text-lg text-muted text-center max-w-2xl mx-auto mb-16">
              Every package is fully customizable. Prices vary based on quantity
              and personalization&mdash;tell us about your event and we&apos;ll
              build the perfect option.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "The Birdie",
                price: "From $45",
                unit: "per box",
                description:
                  "The essentials, elevated. A tight collection of premium golf accessories and snacks your guests will love.",
                features: [
                  "Premium golf balls",
                  "Custom tees & ball marker",
                  "Artisan snack selection",
                  "Event-branded packaging",
                ],
                highlight: false,
              },
              {
                name: "The Eagle",
                price: "From $85",
                unit: "per box",
                description:
                  "Our most popular tier. A full spread of gear, snacks, and branded merchandise that sets the tone.",
                features: [
                  "Everything in Birdie",
                  "Embroidered golf towel",
                  "Branded cap or visor",
                  "Premium beverage selection",
                  "Divot tool & accessories",
                ],
                highlight: true,
              },
              {
                name: "The Albatross",
                price: "From $125",
                unit: "per box",
                description:
                  "The full experience. A luxury box with top-shelf gear, custom apparel, and premium extras.",
                features: [
                  "Everything in Eagle",
                  "Custom polo or quarter-zip",
                  "Premium headcover",
                  "Curated spirits or wine",
                  "Keepsake box & card",
                  "White-glove delivery",
                ],
                highlight: false,
              },
            ].map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={(i + 1) as 1 | 2 | 3}>
                <div
                  className={`card-hover relative p-8 md:p-10 border rounded-sm h-full flex flex-col ${
                    pkg.highlight
                      ? "border-gold/40 bg-gold/[0.04]"
                      : "border-border bg-surface"
                  }`}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-3 left-8 bg-gold text-background text-[10px] uppercase tracking-[0.15em] font-medium px-3 py-1">
                      Most Popular
                    </div>
                  )}

                  <h3 className="font-serif text-2xl text-cream mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-serif text-3xl text-gold">
                      {pkg.price}
                    </span>
                    <span className="text-[13px] text-muted">{pkg.unit}</span>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-muted mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-gold mt-0.5 shrink-0"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span className="text-[14px] text-cream/80">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a href="#contact" className="btn-primary text-[12px] text-center">
                    <span>Get a Quote</span>
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="gold-line max-w-[200px] mx-auto" />

      {/* ─── TESTIMONIAL ─── */}
      <section className="py-28 md:py-40">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gold/20 mx-auto mb-8"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <blockquote className="font-serif text-[clamp(24px,4vw,40px)] leading-[1.2] tracking-[-0.02em] text-cream mb-8">
              Mully made our tournament feel like a PGA event. Every guest was
              blown away by the quality and attention to detail.
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <div>
              <p className="text-cream font-medium">David Chen</p>
              <p className="text-[13px] text-muted mt-1">
                Director of Events, Ridgemont Country Club
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── DIVIDER ─── */}
      <div className="gold-line max-w-[200px] mx-auto" />

      {/* ─── CTA / CONTACT FORM ─── */}
      <section id="contact" className="py-28 md:py-40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left copy */}
            <div>
              <ScrollReveal>
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">
                  Get Started
                </p>
              </ScrollReveal>

              <ScrollReveal delay={1}>
                <h2 className="font-serif text-[clamp(36px,5vw,56px)] leading-[1.05] tracking-[-0.02em] text-cream mb-8">
                  Let&apos;s make your outing{" "}
                  <span className="text-gold">unforgettable</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={2}>
                <p className="text-lg leading-[1.6] text-muted mb-8">
                  Tell us about your event and we&apos;ll put together
                  personalized package options designed specifically for your
                  group. No commitment&mdash;just great options.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={3}>
                <div className="space-y-4">
                  {[
                    "Fully customized to your event & budget",
                    "Free design mockup with your branding",
                    "Personalized options within 24 hours",
                    "No minimums, no commitments",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-gold shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-[15px] text-cream/80">{item}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right form */}
            <ScrollReveal delay={2}>
              <div className="p-8 md:p-10 border border-border rounded-sm bg-surface">
                <h3 className="font-serif text-2xl text-cream mb-6">
                  Tell us about your event
                </h3>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-border py-12">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <span className="font-serif text-xl text-cream">mully</span>
              <span className="text-[12px] text-muted">
                Premium curated gift boxes for golf outings
              </span>
            </div>
            <div className="flex items-center gap-6 text-[12px] text-muted">
              <a
                href="#experience"
                className="hover:text-cream transition-colors"
              >
                Experience
              </a>
              <a href="#inside" className="hover:text-cream transition-colors">
                Inside
              </a>
              <a href="#process" className="hover:text-cream transition-colors">
                Process
              </a>
              <a
                href="#packages"
                className="hover:text-cream transition-colors"
              >
                Packages
              </a>
              <a href="#contact" className="hover:text-cream transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="gold-line mt-8 mb-8" />
          <p className="text-[11px] text-muted/60 text-center">
            &copy; 2026 Mully. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
