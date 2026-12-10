import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Mail, Quote } from "lucide-react";
import products from "../data/products";
import shopProducts from "../data/shopProducts";

const categories = [
  { name: "Apparel", image: shopProducts[2].image1 },
  { name: "Accessories", image: shopProducts[0].image1 },
  { name: "Leather Goods", image: products[5].image1 },
  { name: "Objects", image: shopProducts[3].image1 },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const featured = products.slice(0, 4);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="overflow-hidden">
      <section className="relative mx-auto w-full min-h-[620px] overflow-hidden bg-[#e8ede8] lg:w-[calc(100%-48px)] lg:max-w-[1480px] lg:min-h-[700px] lg:rounded-2xl">
        <img src={shopProducts[2].image1} alt="Verdant Blazer collection" className="absolute inset-0 h-full w-full object-cover object-[68%_35%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-6 lg:min-h-[700px] lg:px-8">
          <div className="max-w-xl text-white">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-white/80">The New Collection</p>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-[82px]">Quiet luxury,<br />made distinct.</h1>
            <p className="mt-7 max-w-md text-base leading-7 text-white/85 sm:text-lg">Modern essentials crafted with considered materials and uncompromising detail.</p>
            <Link to="/shop" className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#006C49] hover:text-white">Shop the collection<ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="mb-10 flex items-end justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">Shop by category</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">The considered edit</h2></div>
          <Link to="/shop" className="hidden items-center gap-2 text-sm font-semibold text-[#006C49] sm:flex">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link key={category.name} to="/shop" className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100"><img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="mt-4 flex items-center justify-between"><h3 className="text-lg font-semibold">{category.name}</h3><ArrowRight size={17} className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#006C49]" /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f5f6f3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">Bestsellers</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Pieces to keep</h2></div>
            <div className="hidden gap-2 sm:flex"><button aria-label="Previous products" className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white"><ChevronLeft size={18} /></button><button aria-label="Next products" className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white"><ChevronRight size={18} /></button></div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white"><img src={product.image1} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gray-400">{product.category}</p><h3 className="mt-2 font-semibold">{product.name}</h3><p className="mt-2 text-[#006C49]">${product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[5/4] overflow-hidden rounded-3xl"><img src={shopProducts[3].image1} alt="Santal home collection" className="h-full w-full object-cover" /></div>
          <div className="lg:max-w-lg"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">Limited release</p><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">The ritual of home</h2><p className="mt-6 leading-7 text-gray-600">Objects shaped for slower mornings and thoughtfully designed spaces. Natural materials, precise forms, enduring character.</p><Link to="/shop" className="mt-8 inline-flex items-center gap-3 border-b border-black pb-2 text-sm font-semibold">Explore the edit <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="border-y border-gray-100">
        <div className="mx-auto grid max-w-7xl divide-y divide-gray-100 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {[["Exceptional craftsmanship", "Made with enduring materials and exacting attention to detail."], ["Complimentary delivery", "On all orders over $200, with careful packaging."], ["Personal service", "Expert support for styling, sizing, and care."]].map(([title, copy]) => (
            <div key={title} className="py-10 md:px-8 first:pl-0 last:pr-0"><h3 className="font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-gray-500">{copy}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 text-center lg:px-8">
        <Quote size={28} className="mx-auto text-[#006C49]" />
        <blockquote className="mx-auto mt-6 max-w-3xl text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">“LUXE has perfected the art of the modern essential—beautifully made, quietly expressive, and unmistakably considered.”</blockquote>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">The Design Review</p>
      </section>

      <section className="w-full bg-[#12382d] text-white">
        <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-8 px-6 py-14 md:flex-row lg:px-10">
          <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">LUXE journal</p><h2 className="mt-3 text-3xl font-semibold">Private previews, new arrivals.</h2></div>
          {subscribed ? <p className="rounded-full bg-white/10 px-6 py-4 text-sm font-semibold">You are on the list.</p> : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md rounded-full bg-white p-1.5">
              <Mail size={18} className="ml-4 self-center text-gray-400" /><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email address" className="min-w-0 flex-1 px-3 text-sm text-black outline-none" /><button className="rounded-full bg-[#006C49] px-5 py-3 text-sm font-semibold">Subscribe</button>
            </form>
          )}
        </div>
      </section>

      <footer className="w-full bg-[#0a1e18] text-white">
        <div className="mx-auto max-w-[1480px] px-6 py-12 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div><p className="text-2xl font-bold tracking-[0.28em]">LUXE</p><p className="mt-4 max-w-xs text-sm leading-6 text-white/55">Objects of lasting beauty for a considered life.</p></div>
            {[["Shop", ["New arrivals", "Apparel", "Accessories", "Objects"]], ["Service", ["Contact", "Delivery", "Returns", "Care"]], ["Company", ["Our story", "Journal", "Sustainability", "Legal"]]].map(([title, links]) => (
              <div key={title}><h3 className="text-sm font-semibold">{title}</h3><div className="mt-4 space-y-3">{links.map((link) => <Link key={link} to="/shop" className="block text-sm text-white/55 hover:text-white">{link}</Link>)}</div></div>
            ))}
          </div>
          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">© 2026 LUXE. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
