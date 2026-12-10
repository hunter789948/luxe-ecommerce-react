import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Heart, MapPin, Package, Settings, ShoppingBag, UserRound } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

const tabs = [
  { id: "overview", label: "Overview", icon: UserRound },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("overview");
  const { wishlistCount } = useWishlist();
  const { totalItems } = useCart();
  const guest = { name: "Amelia Hart", email: "amelia.hart@example.com" };

  return (
    <section className="min-h-[calc(100vh-80px)] w-full bg-[#f7f8f6] py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#006C49]">Guest account</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Welcome back, Amelia</h1></div>
          <span className="hidden rounded-full border border-[#006C49]/20 bg-[#006C49]/5 px-4 py-2 text-sm font-semibold text-[#006C49] sm:block">LUXE Prive Member</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-4">
            <div className="mb-4 flex items-center gap-3 border-b border-gray-100 px-2 pb-5 pt-2"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#12382d] text-lg font-semibold text-white">AH</div><div className="min-w-0"><p className="truncate font-semibold">{guest.name}</p><p className="truncate text-xs text-gray-500">{guest.email}</p></div></div>
            <nav className="space-y-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setActiveTab(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${activeTab === id ? "bg-[#006C49] text-white" : "text-gray-600 hover:bg-gray-50 hover:text-[#006C49]"}`}><Icon size={18} />{label}{id === "wishlist" && wishlistCount > 0 && <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-xs">{wishlistCount}</span>}</button>
              ))}
            </nav>
          </aside>

          <main className="space-y-6">
            {activeTab === "overview" && (
              <>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-gray-200 bg-white p-5"><Package size={20} className="text-[#006C49]" /><p className="mt-5 text-3xl font-semibold">3</p><p className="mt-1 text-sm text-gray-500">Active orders</p></div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-5"><Heart size={20} className="text-[#006C49]" /><p className="mt-5 text-3xl font-semibold">{wishlistCount}</p><p className="mt-1 text-sm text-gray-500">Saved pieces</p></div>
                  <div className="rounded-2xl border border-gray-200 bg-white p-5"><ShoppingBag size={20} className="text-[#006C49]" /><p className="mt-5 text-3xl font-semibold">{totalItems}</p><p className="mt-1 text-sm text-gray-500">Items in bag</p></div>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-6">
                  <div className="flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Recent order</p><h2 className="mt-2 text-xl font-semibold">Delivered</h2></div><Link to="/cart" className="text-sm font-semibold text-[#006C49]">View order</Link></div>
                  <div className="mt-6 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3"><div><p className="text-xs text-gray-400">Order number</p><p className="mt-1 font-semibold">LX-240831</p></div><div><p className="text-xs text-gray-400">Placed</p><p className="mt-1 font-semibold">August 31, 2026</p></div><div><p className="text-xs text-gray-400">Total</p><p className="mt-1 font-semibold">$1,315.00</p></div></div>
                </div>
                <div className="rounded-2xl bg-[#12382d] p-6 text-white"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Prive rewards</p><div className="mt-4 flex items-end justify-between"><div><p className="text-3xl font-semibold">1,840 points</p><p className="mt-2 text-sm text-white/65">160 points until your next private preview</p></div><div className="hidden h-20 w-20 rounded-full border-[7px] border-white/20 border-t-[#8fd6b6] sm:block" /></div></div>
              </>
            )}
            {activeTab === "orders" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6"><h2 className="text-xl font-semibold">Order history</h2>{[["LX-240831", "Heritage Cashmere Coat", "Delivered", "$850"], ["LX-240612", "Midnight Silk Slip Dress", "Delivered", "$320"], ["LX-240207", "Santal Home Set", "Delivered", "$180"]].map(([id, name, status, price]) => <div key={id} className="mt-5 flex items-center justify-between border-t border-gray-100 py-5"><div><p className="font-semibold">{name}</p><p className="mt-1 text-sm text-gray-400">{id} · {status}</p></div><div className="text-right"><p className="font-semibold">{price}</p><ChevronRight size={18} className="ml-auto mt-1 text-gray-400" /></div></div>)}</div>
            )}
            {activeTab === "wishlist" && <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center"><Heart size={30} className="mx-auto text-[#006C49]" /><h2 className="mt-4 text-2xl font-semibold">{wishlistCount} saved pieces</h2><Link to="/wishlist" className="mt-5 inline-flex rounded-full bg-[#006C49] px-6 py-3 text-sm font-semibold text-white">View wishlist</Link></div>}
            {activeTab === "addresses" && <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-gray-200 bg-white p-6"><div className="flex items-center justify-between"><h2 className="font-semibold">Home</h2><span className="rounded-full bg-[#006C49]/10 px-3 py-1 text-xs font-semibold text-[#006C49]">Default</span></div><p className="mt-5 text-sm leading-6 text-gray-600">Amelia Hart<br />18 Park Crescent<br />London, W1U 3PD<br />United Kingdom</p></div><button className="min-h-48 rounded-2xl border border-dashed border-gray-300 bg-white text-sm font-semibold text-[#006C49]">Add new address</button></div>}
            {activeTab === "settings" && <div className="rounded-2xl border border-gray-200 bg-white p-6"><h2 className="text-xl font-semibold">Account settings</h2><div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-medium">Full name<input defaultValue={guest.name} className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal" /></label><label className="text-sm font-medium">Email<input defaultValue={guest.email} type="email" className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal" /></label></div><button className="mt-6 rounded-full bg-[#006C49] px-6 py-3 text-sm font-semibold text-white">Save changes</button></div>}
          </main>
        </div>
      </div>
    </section>
  );
}
