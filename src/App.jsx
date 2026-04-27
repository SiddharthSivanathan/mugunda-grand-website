import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BedDouble,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Coffee,
  MapPin,
  Menu,
  Navigation,
  ParkingCircle,
  Phone,
  Soup,
  Star,
  UtensilsCrossed,
  Users,
  X,
  Wifi,
  Wind,
  CheckCircle2,
  PhoneCall,
  Printer,
  Smartphone,
  Dumbbell,
  Presentation,
  PawPrint,
  Waves,
  Utensils
} from 'lucide-react'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [activeImage, setActiveImage] = useState(0)

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Stay', href: '#stay' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
  ]

  const featureCards = [
    { icon: Star, title: 'Premium Ambience', text: 'Experience a luxurious atmosphere designed for comfort and peace.' },
    { icon: CheckCircle2, title: 'Hygienic Environment', text: 'Cleanliness is our top priority, ensuring a safe and pristine environment.' },
    { icon: UtensilsCrossed, title: 'Quality Food', text: 'Authentic flavors, crafted with premium ingredients by top chefs.' },
    { icon: BedDouble, title: 'Comfortable Stay', text: 'Plush bedding and top-tier room amenities for perfect rest.' },
  ]

  const offersData = [
    {
      title: 'UPTO 35% DISCOUNT',
      image: '/images/deluxe.png',
    },
    {
      title: 'WEDDING PACKAGES',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'WEEKEND PACKAGES',
      image: '/images/premium.png',
    }
  ]

  const rooms = [
    {
      name: 'Deluxe Room',
      description: 'A cozy, premium bedroom with warm lighting and deep emerald green accents, perfect for relaxation.',
      price: '$120 / Night',
      image: '/images/deluxe.png',
      features: ['AC', 'Free WiFi', 'Attached Bathroom', 'Room Service'],
    },
    {
      name: 'Premium Suite',
      description: 'Elegant decor with plush bedding, gold accents, and large windows offering beautiful views.',
      price: '$200 / Night',
      image: '/images/premium.png',
      features: ['AC', 'Free WiFi', 'Mini Bar', 'Premium Toiletries', 'Room Service'],
    },
    {
      name: 'Family Suite',
      description: 'Spacious interconnecting rooms designed for families, featuring modern furnishings and ultimate comfort.',
      price: '$350 / Night',
      image: '/images/family.png',
      features: ['AC', 'Free WiFi', '2 Bedrooms', 'Living Area', 'Room Service'],
    },
  ]

  const amenitiesList = [
    { icon: Printer, label: 'Business Services' },
    { icon: Smartphone, label: 'Digital Check-In' },
    { icon: Dumbbell, label: 'Fitness Center' },
    { icon: Coffee, label: 'Free Breakfast' },
    { icon: Wifi, label: 'Free Internet Access' },
    { icon: Presentation, label: 'Meeting Facilities' },
    { icon: ParkingCircle, label: 'Self Parking' },
    { icon: PawPrint, label: 'Pet Friendly' },
    { icon: Waves, label: 'Pool' },
    { icon: Utensils, label: 'Restaurant On-Site' },
  ]

  const menuCategories = [
    {
      title: 'Signature Dishes',
      description: 'Experience our world-famous, slow-cooked aromatic biryanis crafted with premium spices.',
      image: '/images/food_biryani.png',
      items: ['Mutton Biryani', 'Chicken Biryani'],
    },
    {
      title: 'Traditional Meals',
      description: 'Authentic unlimited South Indian meals served traditionally with a variety of rich curries.',
      image: '/images/food_meals.png',
      items: ['Veg Meals (Unlimited)', 'Non-Veg Meals'],
    },
    {
      title: 'Beverages & Sides',
      description: 'Refreshing drinks and delicious sides to perfectly round out your premium dining experience.',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
      items: ['Fresh Juices', 'Hot Coffee', 'Paneer Tikka', 'Ice Cream'],
    },
  ]

  const reviews = [
    {
      name: 'Michael T.',
      review: 'An absolute luxury experience. The rooms are spotless, and the dining is world-class.',
      rating: 5,
    },
    {
      name: 'Sarah W.',
      review: 'A perfect weekend getaway. The family suite was incredibly spacious and our children loved the food.',
      rating: 5,
    },
    {
      name: 'James H.',
      review: 'Premium ambiance without a doubt. Best highway stop I have ever made, highly recommended.',
      rating: 4,
    },
  ]

  const galleryImages = [
    '/images/hero.png',
    '/images/premium.png',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1596797038530-2c107aa2d9c5?auto=format&fit=crop&w=1200&q=80',
  ]

  const container = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut', staggerChildren: 0.1 },
    },
  }

  const child = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id)
          }
        })
      },
      { threshold: 0.35, rootMargin: '-100px 0px -40% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const prevImage = () =>
    setActiveImage((current) => (current === 0 ? galleryImages.length - 1 : current - 1))
  const nextImage = () =>
    setActiveImage((current) => (current === galleryImages.length - 1 ? 0 : current + 1))

  return (
    <div className="bg-brand-cream font-body text-brand-charcoal overflow-x-hidden relative">
      {/* Sticky Offers Tab */}
      <div className="fixed top-1/2 left-0 z-50 -translate-y-1/2">
        <a 
          href="#offers"
          className="bg-[#1f1f1f] hover:bg-[#2a2a2a] transition-colors text-white py-6 px-2 tracking-[0.2em] uppercase text-[11px] font-bold flex items-center justify-center cursor-pointer shadow-premium rounded-r-md"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          OFFERS
        </a>
      </div>

      {/* Navigation */}
      <header className="fixed inset-x-0 top-6 z-50 px-4 sm:px-6 transition-all duration-300 flex justify-center">
        <nav className="w-full max-w-6xl rounded-full border border-white/20 bg-white/75 backdrop-blur-xl shadow-premium">
          <div className="flex items-center justify-between px-6 py-4 sm:px-8">
            <a href="#home" className="font-display text-2xl font-semibold text-brand-green tracking-wide">
              Mugunda Grande
            </a>
            <button
              className="rounded-md p-2 text-brand-green md:hidden transition hover:bg-brand-green/10"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <ul className="hidden items-center gap-8 text-[12px] font-bold uppercase tracking-[0.15em] text-brand-green/80 md:flex">
              {navItems.map((item) => {
                const isActive = activeTab === item.href.replace('#', '')
                return (
                  <li key={item.name}>
                    <a 
                      href={item.href} 
                      className={`transition-colors duration-300 hover:text-brand-gold ${isActive ? 'text-brand-green border-b-2 border-brand-green pb-1' : ''}`}
                    >
                      {item.name}
                    </a>
                  </li>
                )
              })}
              <li className="ml-4">
                <a href="#stay" className="bg-brand-green text-white px-7 py-3 rounded-full hover:bg-[#1a3324] transition shadow-card text-[12px] tracking-[0.15em] font-semibold">
                  BOOK A STAY
                </a>
              </li>
            </ul>
          </div>
          {/* Mobile Menu */}
          {menuOpen && (
            <ul className="absolute left-0 right-0 top-[110%] space-y-4 rounded-2xl border border-white/20 bg-white/95 backdrop-blur-xl px-6 py-6 text-sm font-semibold uppercase tracking-widest text-brand-green md:hidden shadow-premium">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 hover:text-brand-gold border-b border-brand-green/10">
                    {item.name}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a href="#stay" onClick={() => setMenuOpen(false)} className="block text-center bg-brand-green text-white px-6 py-3.5 rounded-full hover:bg-[#1a3324] transition shadow-card">
                  BOOK A STAY
                </a>
              </li>
            </ul>
          )}
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-10">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-cream to-transparent z-10 pointer-events-none opacity-60" />
          <img
            src="/images/food_meals.png"
            alt="South Indian Luxury Stay and Dining Experience"
            className="absolute inset-0 h-full w-full object-cover transform scale-105 select-none brightness-[1.15]"
          />
          <div className="absolute inset-0 bg-heroOverlay opacity-50 backdrop-blur-[2px]" />
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative mx-auto w-full max-w-6xl px-6 text-center text-white z-20 mt-16"
          >
            <motion.div variants={child} className="mb-6 inline-flex items-center gap-4">
              <span className="h-[1px] w-12 bg-brand-gold/60"></span>
              <p className="font-semibold uppercase tracking-[0.3em] text-brand-gold text-xs sm:text-sm">
                A Touch of Elegance
              </p>
              <span className="h-[1px] w-12 bg-brand-gold/60"></span>
            </motion.div>
            <motion.h1 variants={child} className="font-display text-5xl leading-tight sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight drop-shadow-2xl">
              <span className="text-white italic pr-3 font-medium">Luxury Stay</span>
              <span className="text-brand-cream/80">&amp;</span> <br/>
              Authentic Dining
            </motion.h1>
            <motion.p variants={child} className="mt-8 mx-auto max-w-2xl text-[15px] sm:text-lg text-white/90 font-light leading-relaxed tracking-wide">
              Relax, dine, and experience comfort like never before. 
              Indulge in premium accommodations and savor world-class culinary masterpieces at Mugunda Grande.
            </motion.p>
            <motion.div variants={child} className="mt-12 flex flex-wrap justify-center gap-5 sm:gap-6">
              <a
                href="#menu"
                className="rounded-full bg-brand-gold px-10 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-[#3d2f21] transition hover:bg-[#ebd0b3] shadow-premium hover:-translate-y-1 transform duration-300"
              >
                Explore Menu
              </a>
              <a
                href="#stay"
                className="rounded-full border border-white/40 bg-white/5 backdrop-blur-md px-10 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-white hover:text-brand-green shadow-premium hover:-translate-y-1 transform duration-300"
              >
                Book a Stay
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* OFFERS SECTION */}
        <section id="offers" className="w-full bg-white py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center items-start">
              {offersData.map((offer, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="overflow-hidden bg-brand-cream aspect-[3/2] mb-6 shadow-sm border border-black/5">
                    <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="text-brand-charcoal font-light text-[14px] tracking-wide uppercase">{offer.title}</h3>
                </div>
              ))}
            </div>

            <div className="mt-28 text-center max-w-4xl mx-auto pt-6">
              <h2 className="font-display uppercase text-2xl md:text-[28px] font-bold tracking-wider text-black mb-1 relative inline-block pb-4">
                WHERE BUSINESS MEETS CONVENIENCE
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-black"></div>
              </h2>
              <p className="mt-8 font-light text-[#4a4a4a] text-[14px] leading-[1.8]">
                The Mugunda Grande, a new-age hotel destination, offers the optimal blend of comfort and convenience to its guests. Being one of the most coveted hotels, Mugunda Grande, with its modern amenities and world-class service, has made a name for itself in the hospitality industry.
              </p>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US (UPGRADED) */}
        <section className="bg-brand-cream/40 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featureCards.map((card) => (
                <div key={card.title} className="flex flex-col items-center text-center p-6 rounded-xl border border-brand-green/5 hover:shadow-card transition duration-300">
                  <div className="p-4 bg-brand-cream rounded-full mb-4">
                    <card.icon size={28} className="text-brand-gold" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-brand-green">{card.title}</h3>
                  <p className="mt-3 text-sm text-brand-charcoal/70 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROOM SERVICES (NEW) */}
        <section id="stay" className="bg-brand-green/5 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Rooms & Stay
              </p>
              <h2 className="mt-4 font-display text-4xl text-brand-green sm:text-5xl">
                Stay With Us
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-brand-charcoal/70">
                Experience unparalleled luxury and comfort in our meticulously designed rooms and suites, tailored to provide you with the perfect retreat.
              </p>
            </div>
            
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => (
                <article key={room.name} className="group overflow-hidden rounded-2xl bg-white shadow-card transition duration-500 hover:shadow-premium">
                  <div className="relative overflow-hidden aspect-[4/3] w-full">
                    <img 
                      src={room.image} 
                      alt={room.name} 
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                      <p className="text-sm font-semibold text-brand-green">{room.price}</p>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-semibold text-brand-green mb-3">{room.name}</h3>
                    <p className="text-sm text-brand-charcoal/70 mb-6 leading-relaxed line-clamp-2">
                      {room.description}
                    </p>
                    <ul className="mb-8 space-y-2 text-sm text-brand-charcoal font-medium">
                      {room.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-brand-gold" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <a href="#location" className="block text-center w-full rounded-full border border-brand-green py-3 text-sm font-semibold uppercase tracking-wider text-brand-green transition hover:bg-brand-green hover:text-white">
                      Check Availability
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ROOM DETAILS - WHY STAY WITH US */}
        <section className="bg-brand-green py-20 text-white">
          <div className="mx-auto max-w-7xl px-6 lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Why Stay With Us
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
                Designed for your ultimate comfort.
              </h2>
              <p className="mt-6 text-white/80 leading-relaxed font-light">
                Whether you are traveling for business, leisure, or a family vacation, our rooms are crafted to provide a serene and hygienic environment. We blend affordable luxury with top-tier amenities.
              </p>
              <ul className="mt-8 space-y-4 text-white/90">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold"/> Comfortable Rooms</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold"/> Clean & Hygienic</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold"/> Affordable Luxury</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brand-gold"/> Ideal for Travelers & Families</li>
              </ul>
            </div>
            <div className="mt-12 lg:mt-0 lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="/images/deluxe.png" alt="Deluxe Room" className="rounded-xl object-cover h-48 w-full shadow-lg" />
                <img src="/images/family.png" alt="Family Suite" className="rounded-xl object-cover h-48 w-full shadow-lg translate-y-8" />
              </div>
            </div>
          </div>
        </section>

        {/* AMENITIES SECTION */}
        <section className="bg-[#f2ece4] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-brand-green sm:text-5xl uppercase tracking-widest font-semibold bg-brand-green text-white inline-block px-8 py-3 rounded-sm">
                Amenities
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-y-10 gap-x-6 sm:grid-cols-3 lg:grid-cols-4 max-w-5xl mx-auto pl-4">
              {amenitiesList.map((amenity) => (
                <div key={amenity.label} className="flex items-center gap-4 hover:text-brand-gold transition-colors">
                  <amenity.icon size={26} className="text-brand-charcoal/80" strokeWidth={1.5} />
                  <span className="text-sm text-brand-charcoal/90">{amenity.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESTAURANT SECTION (UPGRADED) */}
        <section id="menu" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Authentic Dining
              </p>
              <h2 className="mt-4 font-display text-4xl text-brand-green sm:text-5xl">
                A Culinary Journey
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {menuCategories.map((category) => (
                <article
                  key={category.title}
                  className="group overflow-hidden rounded-2xl bg-white border border-brand-green/10 shadow-sm transition duration-500 hover:shadow-premium"
                >
                  <div className="relative overflow-hidden aspect-[4/3] w-full">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 bg-brand-cream/30 h-full">
                    <h3 className="font-display text-2xl font-semibold text-brand-green mb-3">{category.title}</h3>
                    <p className="text-sm text-brand-charcoal/70 mb-6 leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                    <ul className="space-y-3 text-brand-charcoal font-medium">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm">
                          <UtensilsCrossed size={14} className="text-brand-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY (ENHANCED) */}
        <section id="gallery" className="bg-brand-cream py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl text-brand-green sm:text-5xl">
                Gallery
              </h2>
              <p className="mt-4 text-brand-charcoal/70">A glimpse into our luxurious rooms and rich culinary experience.</p>
            </div>
            <div className="grid aspect-[2/1] gap-4 md:grid-cols-12 md:grid-rows-2">
              <div className="group relative overflow-hidden rounded-xl md:col-span-8 md:row-span-2">
                <img
                  src={galleryImages[0]}
                  alt="Gallery large"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-medium text-lg">Premium Ambience</p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-xl md:col-span-4 md:row-span-1">
                <img
                  src={galleryImages[1]}
                  alt="Gallery top right"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="group relative overflow-hidden rounded-xl md:col-span-4 md:row-span-1">
                <img
                  src={galleryImages[2]}
                  alt="Gallery bottom right"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS (UPGRADED) */}
        <section id="reviews" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-brand-green sm:text-5xl">
                Guest Reviews
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {reviews.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-2xl border border-brand-green/10 bg-brand-cream/30 p-8 hover:shadow-card transition"
                >
                  <div className="mb-6 flex gap-1 text-brand-gold">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={18} fill={index < testimonial.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <p className="text-brand-charcoal/80 leading-relaxed italic">"{testimonial.review}"</p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-brand-green flex items-center justify-center text-white font-display font-semibold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <p className="font-semibold text-brand-green">{testimonial.name}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ROOM CTA SECTION */}
        <section className="bg-brand-cream py-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="font-display text-3xl sm:text-4xl text-brand-green mb-8">
              Book Your Comfortable Stay Today
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:08438586868" className="flex items-center gap-2 rounded-full bg-brand-green px-8 py-3.5 text-[13px] font-semibold uppercase tracking-wider text-white transition hover:bg-brand-green/90 shadow-card">
                <PhoneCall size={16}/> Call Now
              </a>
              <a href="#location" className="rounded-full border border-brand-green px-8 py-3.5 text-[13px] font-semibold uppercase tracking-wider text-brand-green transition hover:bg-brand-green hover:text-white">
                Check Availability
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="location" className="bg-brand-green py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Reach Us</p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">Location & Contact</h2>
              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-brand-gold mt-1 flex-shrink-0" />
                  <p className="text-white/80 leading-relaxed">
                    289X+25J, Madurai Trichy Bypass Road, Trichy - Madurai Hwy, near CEOA School,
                    Melur, Madurai, Tamil Nadu 625106
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={24} className="text-brand-gold flex-shrink-0" />
                  <a href="tel:08438586868" className="text-white/80 transition hover:text-brand-gold text-lg">
                    +91 84385 86868
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Clock3 size={24} className="text-brand-gold flex-shrink-0" />
                  <p className="text-white/80">Open Daily: 7:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
              <iframe
                title="Mugunda Grande location map"
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                src="https://maps.google.com/maps?q=289X%2B25J%2C%20Madurai%20Trichy%20Bypass%20Road%2C%20Melur%2C%20Madurai&t=&z=13&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#15271d] py-12 text-white/70">
        <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-4 border-b border-white/10 pb-12 mb-8">
          <div className="md:col-span-2">
            <p className="font-display text-2xl text-white mb-4">Mugunda Grande</p>
            <p className="max-w-md leading-relaxed font-light text-sm">
              An elegant escape along the highway. Indulge in premium dining and luxurious rooms for a memorable journey.
            </p>
          </div>
          <div>
            <p className="font-semibold text-white uppercase tracking-wider text-sm mb-4">Quick Links</p>
            <ul className="space-y-2 text-sm font-light">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-brand-gold transition">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white uppercase tracking-wider text-sm mb-4">Contact Info</p>
            <ul className="space-y-2 text-sm font-light">
              <li>+91 84385 86868</li>
              <li>info@mugundagrande.com</li>
              <li>Madurai - Trichy Highway</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 text-center text-xs font-light tracking-wide">
          <p>© {new Date().getFullYear()} Mugunda Grande. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
