import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'HQ-26W Water-Cooled Laser Welder | 1500W-3000W | Built-in 16L Chiller',
  description:
    'HQ-26W water-cooled fiber laser welding machine. 1500W/2000W/3000W power options, built-in 16L Hanli chiller, double-side welding to 15mm, Raycus/BWT source, SUP23T welding gun.',
};

const tiers = [
  {
    name: 'HQ-26W 1500W',
    tag: 'ENTRY',
    power: '1500W',
    plates: 'Thin sheets up to 4mm',
    materials: 'Aluminum & copper up to 3mm',
    fit: 'Kitchenware, hardware, light fabrication',
    popular: false,
  },
  {
    name: 'HQ-26W 2000W',
    tag: 'BALANCED',
    power: '2000W',
    plates: 'Medium plate up to 5mm',
    materials: 'Steel, aluminum & copper',
    fit: 'Job shops and general fabrication',
    popular: true,
  },
  {
    name: 'HQ-26W 3000W',
    tag: 'HEAVY DUTY',
    power: '3000W',
    plates: 'Single-side up to 8mm · double-side to 15mm',
    materials: 'Carbon steel, stainless, aluminum alloys',
    fit: 'Industrial manufacturing, thick plate',
    popular: false,
  },
];

const specs = [
  { label: 'Series', value: 'HQ-26W Water-Cooled' },
  { label: 'Laser Power Options', value: '1500W / 2000W / 3000W' },
  { label: 'Laser Source', value: 'Raycus / BWT Fiber Laser' },
  { label: 'Wavelength', value: '1064nm' },
  { label: 'Cooling Method', value: 'Built-in 16L industrial chiller (Hanli)' },
  { label: 'Max Weld Thickness', value: '15mm (double-side, 3000W)' },
  { label: 'Welding Gun', value: 'SUP23T (wire feed + cleaning ready)' },
  { label: 'Controller', value: 'SUP32C' },
  { label: 'Water/Oil Separator', value: 'SMC AC20D-02G-D' },
  { label: 'Wire Feeder', value: 'Automatic, integrated' },
  { label: 'Fiber Cable Length', value: '10m' },
  { label: 'Alarm System', value: '24V tri-color tower light with buzzer' },
  { label: 'Weld Seam', value: 'Smooth, no grinding required' },
  { label: 'Power Supply', value: '220V / 50-60Hz' },
];

const highlights = [
  {
    title: 'Dissimilar Metal Welding Specialist',
    desc: 'Stainless to carbon steel, aluminum to steel, copper to steel — weld unlike material pairs in a single pass. Laser pulse control minimizes brittle intermetallic layers for strong, porosity-free joints, a capability arc welding struggles to deliver.',
  },
  {
    title: 'Built-in 16L Hanli Chiller',
    desc: 'Industrial-grade water cooling integrated into the machine delivers stable beam quality and continuous-duty welding without temperature drift.',
  },
  {
    title: 'Up to 3000W · 15mm Double-Side',
    desc: 'The 3000W tier handles single-side welds to 8mm and double-side welds up to 15mm, covering heavy structural and thick-plate work.',
  },
  {
    title: 'SUP23T 3-in-1 Gun',
    desc: 'Welding, wire feeding and cleaning-ready gun paired with the SUP32C controller for precise, repeatable parameter control.',
  },
  {
    title: 'Raycus / BWT Laser Source',
    desc: 'Proven fiber sources with long diode life and a stable, high-quality beam for consistent penetration across materials.',
  },
  {
    title: 'Clean Air, Stable Optics',
    desc: 'SMC AC20D-02G-D water/oil separator keeps the gas path clean, protecting the optics and extending service intervals.',
  },
  {
    title: 'Weld & Go, No Grinding',
    desc: 'Smooth, consistent seams with minimal heat-affected zone remove most post-weld grinding and cut labor per part.',
  },
];

const configurations = [
  '16L Hanli industrial chiller',
  'SUP32C controller',
  'SMC water/oil separator',
  'Tri-color alarm tower with buzzer',
  'Automatic wire feeder',
  '10m fiber cable',
  'SUP23T welding gun',
  'Full accessory & tool kit',
];

const applications = [
  'Sheet Metal Fabrication',
  'Kitchenware & Sinks',
  'Advertising & Signs',
  'Hardware Products',
  'Auto Parts',
  'Furniture & Frames',
  'Medical Equipment',
  'Aerospace Components',
];

export default function HQ26WPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-grid relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A2740] border border-[#3B82F6]/30 rounded-sm mb-6">
                <span className="w-2 h-2 bg-[#3B82F6] rounded-full" />
                <span className="text-[#3B82F6] text-sm font-medium">PREMIUM PERFORMANCE</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4">
                HQ-26W
                <br />
                <span className="gradient-text">Water-Cooled</span>
                <br />
                Laser Welder
              </h1>
              <p className="text-2xl text-[#00D4FF] font-semibold mb-6">
                Continuous-Duty Power. Up to 15mm.
              </p>
              <p className="text-[#CBD5E1] text-lg leading-relaxed mb-8">
                The HQ-26W pairs a built-in 16L Hanli industrial chiller with 1500W–3000W fiber
                power for sustained, high-penetration welding. Smooth seams, stable optics and
                heavy-duty cooling for demanding fabrication floors.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  Get a Quote
                </Link>
                <a href="#specs" className="btn-outline">
                  View Specs
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-[#162032] border border-[#1E3A5F] rounded-sm overflow-hidden flex items-center justify-center p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/products/hq26w-water-cooled-welder.jpg"
                  alt="HQ-26W Water-Cooled Laser Welder"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#00D4FF]/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Power Tiers */}
      <section className="py-20 bg-[#0F1B2D] border-y border-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-8 bg-[#3B82F6]" />
            <h2 className="text-2xl font-bold text-white">Choose Your Power</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`bg-[#0A1628] border rounded-sm p-8 card-hover flex flex-col ${
                  tier.popular ? 'border-[#3B82F6] glow-blue' : 'border-[#1E3A5F]'
                }`}
              >
                {tier.popular && (
                  <div className="text-[#3B82F6] text-xs font-bold uppercase mb-4 tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] mb-3">
                  {tier.tag}
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{tier.name}</h3>
                <div className="text-4xl font-black text-[#3B82F6] mb-6 font-mono">{tier.power}</div>
                <div className="space-y-4 text-sm flex-1">
                  <div>
                    <div className="text-[#94A3B8] mb-1">Plate Capacity</div>
                    <div className="text-white">{tier.plates}</div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8] mb-1">Materials</div>
                    <div className="text-white">{tier.materials}</div>
                  </div>
                  <div>
                    <div className="text-[#94A3B8] mb-1">Best For</div>
                    <div className="text-[#CBD5E1]">{tier.fit}</div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className={`block text-center mt-8 py-3 rounded-sm font-semibold text-sm transition-colors ${
                    tier.popular
                      ? 'bg-[#3B82F6] text-white hover:bg-[#2563EB]'
                      : 'border border-[#2A4A6B] text-white hover:border-[#3B82F6] hover:text-[#3B82F6]'
                  }`}
                >
                  Request Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs & Highlights */}
      <section id="specs" className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-8 bg-[#00D4FF]" />
            <h2 className="text-2xl font-bold text-white">Technical Specifications</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-[#162032] border border-[#1E3A5F] rounded-sm overflow-hidden">
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((s) => (
                    <tr key={s.label}>
                      <td className="text-white font-medium">{s.label}</td>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Key Highlights</h3>
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 bg-[#162032] border border-[#1E3A5F] rounded-sm p-5"
                >
                  <div className="w-10 h-10 bg-[#1A2740] border border-[#3B82F6]/20 rounded-sm flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5 text-[#3B82F6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                    <p className="text-[#94A3B8] text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Standard Configuration */}
      <section className="py-20 bg-[#0F1B2D] border-y border-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-8 bg-[#3B82F6]" />
            <h2 className="text-2xl font-bold text-white">Standard Configuration</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {configurations.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-[#162032] border border-[#1E3A5F] rounded-sm p-5 card-hover"
              >
                <svg
                  className="w-5 h-5 text-[#00D4FF] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm text-[#CBD5E1]">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 bg-[#162032] border border-[#1E3A5F] rounded-sm p-8">
            <div className="flex items-center gap-3">
              <span className="text-5xl font-black gradient-text font-mono">15mm</span>
              <span className="text-[#94A3B8] text-sm max-w-[140px]">
                Double-side welding on the 3000W model
              </span>
            </div>
            <div className="hidden lg:block w-px h-16 bg-[#1E3A5F]" />
            <div className="flex items-center gap-3">
              <span className="text-5xl font-black text-[#3B82F6] font-mono">16L</span>
              <span className="text-[#94A3B8] text-sm max-w-[160px]">
                Built-in Hanli industrial chiller for all-day duty
              </span>
            </div>
            <div className="hidden lg:block w-px h-16 bg-[#1E3A5F]" />
            <div className="flex items-center gap-3">
              <span className="text-5xl font-black text-[#00D4FF] font-mono">0</span>
              <span className="text-[#94A3B8] text-sm max-w-[160px]">
                Grinding — smooth, consistent seams as welded
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-8 bg-[#3B82F6]" />
            <h2 className="text-2xl font-bold text-white">Applications</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {applications.map((app) => (
              <div
                key={app}
                className="bg-[#162032] border border-[#1E3A5F] rounded-sm p-6 text-center card-hover"
              >
                <div className="w-12 h-12 mx-auto mb-3 bg-[#1A2740] rounded-sm flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium text-[#94A3B8]">{app}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/20 via-transparent to-[#3B82F6]/10" />
        <div className="absolute inset-0 bg-grid" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Heavy plate? Meet the <span className="gradient-text">HQ-26W</span>.
          </h2>
          <p className="text-[#CBD5E1] text-lg mb-10">
            Tell us your material and thickness. Our engineers will recommend the right power tier
            and configuration for your shop.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-10 py-4">
              Request a Quote
            </Link>
            <a href="https://wa.me/8618953316699" className="btn-outline text-base px-10 py-4">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
