import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Check, Leaf, Package, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="bg-[#132E24] text-[#FAF7F2] py-16 sm:py-24 grain-overlay">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3D8BE]">
              About WellHealth Pharma &amp; Wellness
            </p>
            <h1 className="font-display text-[44px] sm:text-[64px] leading-[1.0] font-normal">
              Modern nutrition designed as a <span className="editorial-italic text-[#F3D8BE]">refreshing daily ritual.</span>
            </h1>
            <p className="text-[16px] leading-relaxed text-[#FAF7F2]/75 max-w-2xl">
              From L-Glutathione &amp; Collagen to raw Apple Cider Vinegar with the Mother, our effervescent formulations turn daily nutritional habits into crisp, sugar-free glasses you actually enjoy drinking.
            </p>
          </div>
        </div>
      </section>

      {/* Story Split */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#132E24]/10 aspect-[4/3] bg-[#E6DDD0]">
              <img
                src="/images/studio/brand-story.jpg"
                alt="Morning botanical table with glowing effervescent drink"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
              Why Effervescent
            </p>
            <h2 className="font-display text-[36px] sm:text-[46px] leading-[1.05] text-[#132E24]">
              Because consistency matters more than <span className="editorial-italic">complexity.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5A615D]">
              Half-finished pill bottles and pungent liquid vinegars gather dust in kitchens. Effervescent tablets dissolve cleanly in water within 60 seconds, pairing pleasant natural flavours with portable moisture-lock tubes.
            </p>
            <ul className="space-y-2.5 text-sm text-[#1E2220] pt-2">
              {[
                'Zero added sugar across all 7 WellHealth formulas',
                'Moisture-lock 20-tablet tubes built for travel and desks',
                'Honest ingredient labelling with zero invented health claims',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#E06319] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ritual Band */}
      <section
        id="ritual"
        className="bg-[#F3EDE2] border-y border-[#132E24]/10 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
              60-Second Daily Fizz
            </p>
            <h2 className="mt-2 font-display text-[36px] sm:text-[48px] leading-[1.04] text-[#132E24]">
              Drop. Fizz. Sip.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Package,
                step: '01',
                title: 'Drop 1 Tablet',
                body: 'Place one tablet into 200ml cold or room-temperature water (250ml for Electrofizz).',
              },
              {
                icon: Droplets,
                step: '02',
                title: 'Wait 45–60 Seconds',
                body: 'Watch the effervescent matrix dissolve completely into a clear, sparkling botanical pour.',
              },
              {
                icon: Leaf,
                step: '03',
                title: 'Enjoy Fresh Daily',
                body: 'Follow the label timing for your chosen formula — morning, pre-meal, workout, or evening calm.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-[#132E24]/10 bg-[#FAF7F2] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-[#E06319]">{item.step}</span>
                  <item.icon className="h-5 w-5 text-[#132E24]" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-[#132E24]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A615D]">{item.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#132E24]/12 bg-[#FAF7F2] p-6 text-xs leading-relaxed text-[#5A615D]">
            <strong className="text-[#132E24]">Note for Client Confirmation:</strong>{' '}
            The existing staging storefront references GMP &amp; ISO certified manufacturing. Please attach official certificate details, FSSAI licence number, corporate address, and customer care contacts before public launch.
          </div>

          <div className="mt-10">
            <Link to="/shop">
              <Button size="lg">
                Explore All 7 Formulas <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
