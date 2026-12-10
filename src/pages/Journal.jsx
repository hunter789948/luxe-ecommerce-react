import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import shopProducts from "../data/shopProducts";
import products from "../data/products";

const stories = [
  { category: "Craft", title: "The hands behind the timeless blazer", date: "December 02, 2026", image: shopProducts[2].image1, excerpt: "Inside the atelier where traditional tailoring meets a quietly modern silhouette." },
  { category: "Materials", title: "Why Italian wool remains unmatched", date: "November 18, 2026", image: products[1].image1, excerpt: "A closer look at fiber, finish, and the qualities that give wool lasting character." },
  { category: "Interiors", title: "Objects for slower mornings", date: "November 06, 2026", image: shopProducts[3].image1, excerpt: "Curating a home with restraint, natural texture, and pieces made to age beautifully." },
  { category: "Design", title: "The enduring architecture of a leather tote", date: "October 24, 2026", image: products[5].image1, excerpt: "From proportion to construction: exploring the details that make a bag indispensable." },
  { category: "Perspectives", title: "A considered wardrobe in ten pieces", date: "October 10, 2026", image: products[0].image1, excerpt: "The permanent foundations of an elegant, versatile, and deeply personal wardrobe." },
  { category: "Studio Notes", title: "The color of quiet confidence", date: "September 28, 2026", image: shopProducts[0].image1, excerpt: "How restrained palettes create pieces that feel personal, modern, and enduring." },
];

export default function Journal() {
  const [query, setQuery] = useState("");
  const filtered = stories.filter((story) => `${story.category} ${story.title} ${story.excerpt}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <header className="w-full border-b border-gray-100"><div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#006C49]">The LUXE Journal</p><div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Stories of craft, character, and considered living.</h1><div className="relative w-full sm:w-72"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search stories" className="w-full rounded-full border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#006C49]" /></div></div></div></header>
      <section className="mx-auto w-full max-w-7xl px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
        {filtered.length ? <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{filtered.map((story, index) => <article key={story.title} className={index === 0 ? "md:col-span-2 lg:col-span-2" : ""}><Link to="/journal" className="group"><div className={`overflow-hidden rounded-2xl bg-gray-100 ${index === 0 ? "aspect-[16/8]" : "aspect-[5/4]"}`}><img src={story.image} alt={story.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div><div className="mt-5"><div className="flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#006C49]">{story.category}</p><p className="text-xs text-gray-400">{story.date}</p></div><h2 className={`${index === 0 ? "text-3xl" : "text-xl"} mt-3 font-semibold leading-tight`}>{story.title}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">{story.excerpt}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Read story <ArrowRight size={16} /></span></div></Link></article>)}</div> : <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center"><Search size={28} className="mx-auto text-gray-400" /><h2 className="mt-4 text-xl font-semibold">No stories found</h2><p className="mt-2 text-sm text-gray-500">Try another search term.</p></div>}
      </section>
    </div>
  );
}
