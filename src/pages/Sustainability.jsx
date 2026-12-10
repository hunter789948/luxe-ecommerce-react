import { Link } from "react-router-dom";
import { ArrowRight, Leaf, PackageCheck, Recycle, Sprout } from "lucide-react";
import shopProducts from "../data/shopProducts";

export default function Sustainability() {
  return (
    <div className="w-full">
      <section className="relative mx-auto w-full min-h-[620px] overflow-hidden bg-[#dfe8df] lg:w-[calc(100%-48px)] lg:max-w-[1480px] lg:min-h-[680px] lg:rounded-2xl">
        <img src={shopProducts[3].image1} alt="Artisanal home objects" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10251e]/90 via-[#10251e]/45 to-transparent" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-6 lg:min-h-[680px] lg:px-10">
          <div className="max-w-xl text-white"><p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/70">Responsibility at LUXE</p><h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-[76px]">Made for now.<br />Designed to endure.</h1><p className="mt-7 max-w-md leading-7 text-white/80">We make fewer, better things—from traceable materials, by skilled hands, for a life beyond seasons.</p><a href="#commitments" className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#12382d]">Our commitments <ArrowRight size={18} /></a></div>
        </div>
      </section>
      <section id="commitments" className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">Our approach</p><h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Progress, measured in lasting choices.</h2></div><div className="grid gap-8 sm:grid-cols-2">
          {[
            [Leaf, "Considered materials", "We prioritize certified, recycled, and responsibly sourced materials across every collection."],
            [PackageCheck, "Made with purpose", "Our partners are selected for exceptional craft, fair practices, and consistent working standards."],
            [Recycle, "Designed for circularity", "Repair, reuse, and recycling guidance help extend the life of every LUXE piece."],
            [Sprout, "Lower-impact operations", "We are reducing packaging, emissions, and waste through measurable annual targets."],
          ].map(([Icon, title, copy]) => <div key={title} className="border-t border-gray-200 pt-6"><Icon size={22} className="text-[#006C49]" /><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-gray-600">{copy}</p></div>)}
        </div></div>
      </section>
      <section className="w-full bg-[#12382d] text-white"><div className="mx-auto grid max-w-[1480px] px-6 md:grid-cols-3 lg:px-10">{[["78%", "Lower-impact materials"], ["100%", "FSC-certified paper packaging"], ["24 mo.", "Complimentary repairs"]].map(([value, label]) => <div key={label} className="border-b border-white/10 py-12 md:border-b-0 md:border-r md:px-10 md:last:border-r-0"><p className="text-5xl font-semibold">{value}</p><p className="mt-3 text-sm text-white/65">{label}</p></div>)}</div></section>
      <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28"><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"><div className="aspect-[5/4] overflow-hidden rounded-3xl"><img src={shopProducts[2].image1} alt="Responsible tailoring" className="h-full w-full object-cover" /></div><div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">The LUXE standard</p><h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Quality is the most sustainable form of luxury.</h2><p className="mt-6 leading-7 text-gray-600">Each piece begins with material, construction, and provenance. We publish clear standards and work with our makers to improve them every season.</p><Link to="/shop" className="mt-8 inline-flex items-center gap-3 border-b border-black pb-2 text-sm font-semibold">Discover enduring pieces <ArrowRight size={17} /></Link></div></div></section>
    </div>
  );
}
