import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Layers, GitMerge } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Products | HQ Laser - Focused Laser Solutions',
  description: 'HQ Laser core laser solutions: handheld welding, compact cleaning, and desktop marking. Precision mold cleaning, thin-sheet welding and dissimilar metal joining — focused products, practical engineering.',
};

const coreProducts = [
  {
    number: '01',
    name: 'Air-Cooled Laser Welder',
    subtitle: 'HQ26-A · Handheld & Compact',
    desc: 'Lightweight, plug-and-play handheld welding with built-in air cooling. Fast, clean welds for everyday metal fabrication.',
    image: '/images/products/hq26a-air-cooled-welder.webp',
    href: '/products/hq26a',
    features: ['Air-Cooled Technology', '1000W - 2000W', 'Portable Design', 'No Chiller Required'],
  },
  {
    number: '02',
    name: 'Water-Cooled Laser Welder',
    subtitle: 'HQ-26W · 1500W - 3000W Heavy-Duty',
    desc: 'Built-in 16L Hanli chiller for continuous duty, with up to 3000W power and double-side welding to 15mm.',
    image: '/images/products/hq26w-water-cooled-welder.jpg',
    href: '/products/hq26w',
    features: ['16L Hanli Chiller', '1500W - 3000W', 'Up to 15mm Weld', 'Smooth, No Grinding'],
  },
  {
    number: '03',
    name: 'Laser Marking',
    subtitle: 'Desktop & Fiber Laser Marking',
    desc: 'Compact marking solutions for precision identification, branding and traceability.',
    image: '/images/products/laser-marking-machine.png',
    href: '/contact',
    features: ['Fiber / UV / CO2', 'High Precision', 'Compact Design', 'Easy Integration'],
  },
  {
    number: '04',
    name: 'Laser Cleaning',
    subtitle: 'Compact Laser Cleaning',
    desc: 'Non-contact cleaning solutions for rust, paint, oil and surface preparation.',
    image: '/images/products/pulse-laser-cleaner.jpg',
    href: '/products/pulse-cleaning',
    features: ['Non-Contact', '100W - 500W', 'No Chemicals', 'Air-Cooled'],
  },
  {
    number: '05',
    name: 'Nitrogen Generator',
    subtitle: 'HQ-N · Portable PSA Nitrogen System',
    desc: 'Replace expensive argon with on-site 99.999% purity nitrogen. One unit feeds one or two handheld laser welders.',
    image: '/images/products/hq-n2-nitrogen-generator.jpg',
    href: '/products/nitrogen-generator',
    features: ['99.999% Purity', 'Feeds 1-2 Welders', 'Plug & Play', 'Payback in 2-3 Months'],
  },
];

const signatureCapabilities = [
  {
    number: '01',
    icon: ShieldCheck,
    tag: 'PRECISION CLEANING',
    title: 'Precision Mold Cleaning',
    highlight: 'No Surface Damage',
    desc: 'Pulsed laser energy strips rust, paint, oil and release agents from precision molds without touching the substrate. No chemicals, no abrasives — optics-grade surfaces stay intact.',
    points: ['<1mm cleaning precision', 'No substrate damage', '9 cleaning modes'],
    href: '/products/pulse-cleaning',
    accent: '#00D4FF',
    stat: { value: '<1mm', label: 'Cleaning Precision' },
  },
  {
    number: '02',
    icon: Layers,
    tag: 'PRECISION WELDING',
    title: 'Thin-Sheet Precision Welding',
    highlight: 'No Burn-Through',
    desc: 'Handheld laser welding from 0.5mm sheet metal with stable, low-distortion seams. Precise heat control keeps thin stainless and aluminum flat, clean and warp-free.',
    points: ['0.5mm min. sheet', 'Low heat input', 'No grinding finish'],
    href: '/products/hq26a',
    accent: '#3B82F6',
    stat: { value: '0.5mm', label: 'Thin-Sheet Capable' },
  },
  {
    number: '03',
    icon: GitMerge,
    tag: 'MATERIAL JOINING',
    title: 'Dissimilar Metal Welding',
    highlight: 'One-Pass Joining',
    desc: 'Weld different metals in a single pass — steel to stainless, aluminum to steel, copper to steel. Laser heat control reduces brittle intermetallic layers for solid, repeatable joints.',
    points: ['Steel ⇄ stainless', 'Aluminum ⇄ steel', 'Copper ⇄ steel'],
    href: '/products/hq26w',
    accent: '#3B82F6',
    stat: { value: 'Single', label: 'Pass Joining' },
  },
];

const applications = [
  { name: 'Precision Mold Cleaning', desc: 'Injection & die-cast molds cleaned without damaging ground surfaces.' },
  { name: 'Thin-Sheet Welding', desc: '0.5mm+ stainless, aluminum and galvanized sheet — clean, flat welds.' },
  { name: 'Dissimilar Metal Joining', desc: 'Steel-to-stainless, aluminum-to-steel and other material pairs in one pass.' },
  { name: 'Metal Fabrication', desc: 'Stainless steel, carbon steel, aluminum and more.' },
  { name: 'Sheet Metal', desc: 'Cabinets, enclosures, panels and components.' },
  { name: 'Hardware', desc: 'Metal parts, tools and hardware products.' },
  { name: 'Automotive Parts', desc: 'Welding, marking and surface preparation.' },
  { name: 'General Manufacturing', desc: 'Flexible solutions for different production environments.' },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-grid relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              Laser Solutions for <span className="gradient-text">Demanding Applications</span>
            </h1>
            <p className="text-lg text-[#CBD5E1] leading-relaxed">
              Precision mold cleaning without surface damage. Thin-sheet welding without burn-through.
              Dissimilar metal joining in one pass. We concentrate on handheld welders, compact cleaners,
              and desktop markers — products where design and user experience matter most.
            </p>
          </div>
        </div>
      </section>

      {/* Signature Capabilities */}
      <section className="py-24 bg-[#0F1B2D] border-y border-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs text-[#00D4FF] font-semibold uppercase tracking-widest mb-4">Signature Capabilities</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Three Applications. <span className="gradient-text">Real Results.</span>
            </h2>
            <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
              Applications where laser precision matters most — and where our machines deliver measurable advantages over conventional methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatureCapabilities.map((cap) => (
              <div key={cap.number} className="card-hover group relative bg-[#162032] border border-[#1E3A5F] rounded-sm p-8 flex flex-col overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(to right, ${cap.accent}, #00D4FF)` }} />
                <div className="text-6xl font-black text-[#3B82F6]/10 absolute top-6 right-6">{cap.number}</div>
                <div className="w-12 h-12 mb-6 bg-[#1A2740] border border-[#3B82F6]/20 rounded-sm flex items-center justify-center">
                  <cap.icon className="w-6 h-6" style={{ color: cap.accent }} />
                </div>
                <div className="text-xs text-[#00D4FF] font-semibold uppercase tracking-wider mb-2">{cap.tag}</div>
                <h3 className="text-xl font-bold text-white mb-1">{cap.title}</h3>
                <p className="text-[#3B82F6] font-semibold mb-4">{cap.highlight}</p>
                <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 flex-1">{cap.desc}</p>

                <div className="border-t border-[#1E3A5F] pt-6 mb-6">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-2xl font-black text-white font-mono" style={{ color: cap.accent }}>{cap.stat.value}</span>
                    <span className="text-xs text-[#94A3B8] uppercase tracking-wide">{cap.stat.label}</span>
                  </div>
                  <ul className="space-y-2">
                    {cap.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-[#CBD5E1] text-sm">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: cap.accent }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={cap.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: cap.accent }}
                >
                  Explore Solution
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Products */}
      <section className="py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Focused Products. <span className="gradient-text">Practical Engineering.</span>
            </h2>
            <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
              We focus on a selected range of laser equipment designed for specific manufacturing applications.
            </p>
          </div>

          <div className="space-y-16">
            {coreProducts.map((product) => (
              <div key={product.number} className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className="bg-[#162032] border border-[#1E3A5F] rounded-sm overflow-hidden aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-8"
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="text-6xl font-black text-[#3B82F6]/10 mb-4">{product.number}</div>
                  <h3 className="text-3xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-[#3B82F6] font-semibold mb-4">{product.subtitle}</p>
                  <p className="text-[#CBD5E1] text-lg leading-relaxed mb-6">{product.desc}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#3B82F6] rounded-full" />
                        <span className="text-[#94A3B8] text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 text-[#3B82F6] font-semibold hover:text-[#00D4FF] transition-colors"
                  >
                    Explore {product.name}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-24 bg-[#0F1B2D] border-y border-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built Around Your <span className="gradient-text">Application</span>
            </h2>
            <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
              From small workshops to industrial production, our machines are designed for real manufacturing needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app) => (
              <div key={app.name} className="bg-[#162032] border border-[#1E3A5F] rounded-sm p-8 card-hover">
                <h3 className="text-lg font-bold text-white mb-3">{app.name}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{app.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary">
              Tell Us About Your Application
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0A1628]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need a Custom Configuration?
          </h2>
          <p className="text-[#CBD5E1] text-lg mb-10 max-w-2xl mx-auto">
            We support custom configurations, private labeling, and small-batch orders.
            Tell us your requirements and we'll build around your needs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Discuss Your Project
            </Link>
            <a href="https://wa.me/8618953316699" target="_blank" rel="noopener noreferrer" className="btn-outline">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
