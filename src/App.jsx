import { useState } from 'react'
import './App.css'

const menuSections = [
  {
    title: 'Signature Plates',
    items: [
      { name: 'Green Coconut Masala Dosa', description: 'Crispy rice dosa with coconut chutney & potato masala', price: '₹249' },
      { name: 'Kerala Style Fish Curry', description: 'Spicy coconut curry served with red rice', price: '₹369' },
      { name: 'Paneer Chettinad', description: 'Creamy paneer in a rich south Indian spice blend', price: '₹299' },
    ],
  },
  {
    title: 'Tiffin Favorites',
    items: [
      { name: 'Idli Platter', description: 'Soft idli with sambar, chutneys, and podi', price: '₹179' },
      { name: 'Medu Vada Trio', description: 'Golden lentil vadas with coconut chutney', price: '₹189' },
      { name: 'Egg Curry Set', description: 'Classic curry with fluffy appam', price: '₹259' },
    ],
  },
  {
    title: 'Signature Beverages',
    items: [
      { name: 'Filter Coffee', description: 'Strong decoction coffee with fresh milk', price: '₹99' },
      { name: 'Kesar Badam Milk', description: 'Silky almond milk with saffron notes', price: '₹129' },
      { name: 'Tender Coconut Cooler', description: 'Refreshing coconut water with mint and lime', price: '₹119' },
    ],
  },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1529692236671-f1f1ef0dc8e8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1481931715705-36f1a7e12716?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
]

const testimonials = [
  {
    name: 'Priya Menon',
    role: 'Mumbai Food Blogger',
    quote: 'Green Coconut’s coastal dishes are rich, balanced and beautifully plated. This is the launch website I’d book instantly.',
  },
  {
    name: 'Rahul Sharma',
    role: 'Food Event Organizer',
    quote: 'The premium styling, menu content and chef story make this a standout site for any new restaurant.',
  },
  {
    name: 'Anjali Rao',
    role: 'Culinary Enthusiast',
    quote: 'The website feels polished, trustworthy, and perfect for drawing in guests who want an elevated South Indian experience.',
  },
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-emerald-300">Green Coconut</span>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Premium South Indian Dining</h1>
          </div>

          <nav className="hidden gap-8 text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#chef" className="transition hover:text-white">Chef</a>
            <a href="#menu" className="transition hover:text-white">Menu</a>
            <a href="#testimonials" className="transition hover:text-white">Testimonials</a>
            <a href="#gallery" className="transition hover:text-white">Gallery</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" className="md:hidden rounded-full border border-slate-700 bg-slate-900/80 p-3 text-slate-200 transition hover:border-emerald-400/30 hover:text-white" aria-label="Open navigation" onClick={() => setMobileMenuOpen((prev) => !prev)}>
              <span className="block h-0.5 w-6 bg-current"></span>
              <span className="mt-1 block h-0.5 w-6 bg-current"></span>
              <span className="mt-1 block h-0.5 w-6 bg-current"></span>
            </button>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="hidden rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 md:inline-flex">
              Book a Table
            </a>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="space-y-4 border-t border-slate-800 bg-slate-950/98 px-6 py-5 text-lg text-slate-100">
              <a href="#about" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#chef" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>Chef</a>
              <a href="#menu" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>Menu</a>
              <a href="#testimonials" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
              <a href="#gallery" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
              <a href="#contact" className="block transition hover:text-white" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">Book a Table</a>
            </div>
          </div>
        )}
      </header>

      <main className="space-y-24">
        <section className="relative overflow-hidden px-6 pt-12 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-sm sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl space-y-8 animate-fade-in">
              <span className="inline-flex items-center gap-3 rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-emerald-200">
                Authentic South Indian Cuisine</span>
              <div className="space-y-6">
                <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Experience premium South Indian flavors in every bite.</h2>
                <p className="max-w-xl text-lg leading-8 text-slate-300">Green Coconut serves chef-crafted coastal classics, modern tiffin favorites and indulgent sips in an elegant setting designed to delight food lovers.</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="#menu" className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">See Our Menu</a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500">Reserve a Table</a>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:mt-0 sm:grid-cols-2">
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/90 shadow-xl shadow-slate-950/20">
                <img src={galleryImages[0]} alt="South Indian dish" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/90 shadow-xl shadow-slate-950/20">
                  <img src={galleryImages[1]} alt="Indian dining" className="h-56 w-full object-cover transition duration-500 hover:scale-105" />
                </div>
                <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/90 shadow-xl shadow-slate-950/20">
                  <img src={galleryImages[2]} alt="Gourmet food" className="h-56 w-full object-cover transition duration-500 hover:scale-105" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">About Green Coconut</p>
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">A premium launch experience for your South Indian restaurant.</h3>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">From carefully selected ingredients to signature spice blends, our menu showcases coastal Kerala and classic Tamil flavors in a refined dining experience. Ideal for marketing, launches, or creating a strong online presence.</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-emerald-400/10 p-8 text-slate-100 shadow-xl shadow-slate-950/15">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-200">What we serve</p>
                <ul className="mt-8 space-y-4 text-slate-200">
                  <li className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">Premium menus with authentic South Indian recipes.</li>
                  <li className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">High-impact website content, gallery, contact, and reservation CTA.</li>
                  <li className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">Designed to attract customers and deliver a polished brand image.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="chef" className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Meet our chef</p>
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Chef Vijay Raval brings South Indian flavors to life.</h3>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">With years of culinary expertise in Kerala and Tamil Nadu cuisine, Chef Vijay combines authentic spices, fresh coconut ingredients, and elegant presentation for a remarkable dining experience.</p>
                <div className="space-y-4 text-slate-300">
                  <p className="font-semibold text-white">Chef Vijay Raval</p>
                  <p>Founder & Head Chef</p>
                  <p>Specializes in coastal seafood curries, dosa innovations, and premium festival dishes with a modern twist.</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-slate-950/20">
                <img src="https://images.unsplash.com/photo-1528716321684-34cf20e4f0d0?auto=format&fit=crop&w=1200&q=80" alt="Chef Vijay Raval" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid gap-6 lg:grid-cols-[0.9fr_0.7fr] lg:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Menu Preview</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Delicious items made for sharing and savoring.</h3>
              </div>
              <p className="text-slate-300">Our curated menu blends beloved tiffin staples with premium coastal dishes and indulgent beverages, creating an irresistible dining story.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {menuSections.map((section) => (
                <div key={section.title} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
                  <h4 className="text-xl font-semibold text-white">{section.title}</h4>
                  <div className="mt-6 space-y-6">
                    {section.items.map((item) => (
                      <div key={item.name} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-emerald-400/30 hover:bg-slate-900/95">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h5 className="text-lg font-semibold text-white">{item.name}</h5>
                            <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                          </div>
                          <span className="mt-1 text-sm font-semibold text-emerald-300">{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-emerald-400/10 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_0.6fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Why choose us</p>
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">A premium food experience with every detail covered.</h3>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">Our launch-ready website content, strong visuals and authentic menu details create credibility and excitement. Perfect for attracting customers, social shares, and early bookings.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-slate-950/80 p-6 text-slate-200 shadow-lg shadow-slate-950/20">
                  <h4 className="text-xl font-semibold text-white">Authentic Menu</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-400">Traditional recipes, fresh coconut-based sauces and premium presentation.</p>
                </div>
                <div className="rounded-[1.75rem] bg-slate-950/80 p-6 text-slate-200 shadow-lg shadow-slate-950/20">
                  <h4 className="text-xl font-semibold text-white">Launch Ready</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-400">Static website design built to convert visitors into customers quickly.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Testimonials</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">What customers say about the Green Coconut experience.</h3>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 text-slate-200 shadow-xl shadow-slate-950/20">
                  <p className="text-lg leading-8 text-slate-300">“{item.quote}”</p>
                  <div className="mt-6 space-y-1 text-sm text-slate-400">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p>{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Gallery</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">A visual taste of our signature dining experience.</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryImages.map((src, index) => (
                <div key={index} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-slate-950/20">
                  <img src={src} alt={`Restaurant gallery ${index + 1}`} className="h-64 w-full object-cover transition duration-500 hover:scale-105" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 sm:px-8 lg:px-10 pb-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_0.95fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Contact</p>
              <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Ready to launch your restaurant presence?</h3>
              <p className="max-w-xl text-lg leading-8 text-slate-300">Reach out for domain setup, hosting support, menu updates, and a premium website that brings customers in.</p>
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/20">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Visit Us</p>
                <p className="mt-4 text-lg font-semibold text-white">Green Coconut</p>
                <p className="mt-3 text-slate-300">123 Coconut Lane, Food Street, Chennai, India</p>
                <p className="mt-3 text-slate-300">Phone: +91 98765 43210</p>
                <p className="mt-3 text-slate-300">WhatsApp: <a href="https://wa.me/919876543210" className="text-emerald-300 hover:text-emerald-200">+91 98765 43210</a></p>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">Message on WhatsApp</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-slate-950/30">
              <iframe title="Google Maps" className="h-full min-h-[420px] w-full border-0" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3906.805838191617!2d77.59456661516018!3d12.971598590858976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670dd21bb65%3A0xbf198528e2b55fcc!2sBangalore!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950/95 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Green Coconut — Authentic South Indian Food</p>
          <p>© 2026 Green Coconut. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
