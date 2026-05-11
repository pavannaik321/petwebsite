"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, Phone, Star, Scissors, Home, Car, Heart,
  CheckCircle, ChevronDown, MessageCircle, Award, Shield,
  Sparkles, Calendar, Truck, Bath
} from "lucide-react";

/* ─── Animation Variants ───────────────────────────────── */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } }
};

/* ─── Data ─────────────────────────────────────────────── */
const SERVICES = [
  {
    title: "Dog Grooming",
    icon: <Scissors size={40} className="text-[var(--color-primary)]" />,
    emoji: "✂️",
    desc: "Full spa treatment — bath, trim, blow-dry, nail clip, ear cleaning & a spritz of that good-dog perfume. Your pup walks out like a celebrity!",
    perks: ["Breed-specific cuts", "Medicated shampoos", "De-shedding treatment", "Paw balm & cologne"],
    color: "bg-white"
  },
  {
    title: "Dog Boarding",
    icon: <Home size={40} className="text-[var(--color-accent-yellow)]" />,
    emoji: "🏠",
    desc: "Safe, comfortable boarding with playtime, meals & all the belly rubs they deserve. We treat your dog like family while you're away!",
    perks: ["24/7 supervision", "Playtime & walks", "Meals included", "Daily photo updates"],
    color: "bg-white"
  },
  {
    title: "Pickup & Drop",
    icon: <Car size={40} className="text-[var(--color-accent)]" />,
    emoji: "🚗",
    desc: "Too busy to drive? We come to your doorstep! Our pet-friendly pickup & drop service covers all areas in Visakhapatnam.",
    perks: ["Covers all of Vizag", "Safe pet vehicle", "On-time guarantee", "Real-time updates"],
    color: "bg-white"
  }
];

const PACKAGES = [
  {
    name: "Basic Bath",
    price: "₹299",
    emoji: "🛁",
    color: "bg-[var(--color-accent)]",
    textColor: "text-[var(--color-secondary)]",
    popular: false,
    items: [
      "Premium Bath & Blow Dry",
      "Basic Brush & Detangle",
      "Nail Trimming",
      "Ear Cleaning",
      "Cologne Spray"
    ]
  },
  {
    name: "Full Groom",
    price: "₹599",
    emoji: "✂️",
    color: "bg-[var(--color-primary)]",
    textColor: "text-white",
    popular: true,
    items: [
      "Everything in Basic Bath",
      "Full Breed-Specific Haircut",
      "De-shedding Treatment",
      "Paw Pad Moisturizer",
      "Bandana or Bow"
    ]
  },
  {
    name: "Royal Spa",
    price: "₹999",
    emoji: "👑",
    color: "bg-[var(--color-secondary)]",
    textColor: "text-white",
    popular: false,
    items: [
      "Everything in Full Groom",
      "Teeth Brushing",
      "Deep Conditioning Mask",
      "Paw Massage & Balm",
      "Blueberry Facial"
    ]
  }
];

const STEPS = [
  { step: "01", icon: <Calendar size={36} />, title: "Book Appointment", desc: "Call or WhatsApp us to schedule your preferred date & time. Same-day slots often available!" },
  { step: "02", icon: <Truck size={36} />, title: "We Pick Up", desc: "Our friendly team arrives at your doorstep in our pet-safe vehicle — stress-free for you and your pup." },
  { step: "03", icon: <Bath size={36} />, title: "Pampering Time", desc: "Your furry star gets the full spa treatment by our experienced, breed-trained groomers." },
  { step: "04", icon: <Heart size={36} fill="currentColor" />, title: "Happy Drop-Off", desc: "Your dog is returned smelling amazing, looking gorgeous, and tail wagging at full speed! 🐾" }
];

const REVIEWS = [
  {
    name: "Priya Rao",
    pet: "Golden Retriever — Oreo",
    rating: 5,
    text: "Absolutely love this place! Oreo comes back looking like a show dog every single time. The team is so gentle and patient. 8 years in business shows — they know exactly what they're doing!",
    avatar: "🧑‍🦰",
    location: "Gajuwaka, Vizag"
  },
  {
    name: "Kiran Kumar",
    pet: "Labrador — Bruno",
    rating: 5,
    text: "Tried 3 groomers in Vizag before finding Infinity. These guys are on another level. Bruno actually gets EXCITED to go! Their pickup & drop service is a lifesaver for my work schedule.",
    avatar: "👨",
    location: "MVP Colony, Vizag"
  },
  {
    name: "Sravani Devi",
    pet: "Pomeranian — Fluffy",
    rating: 5,
    text: "Fluffy has anxiety around strangers but the Infinity team handled her with so much care. She came back calm and looking like a cotton ball princess ☁️. Highly recommend the Royal Spa!",
    avatar: "👩",
    location: "Steel Plant, Vizag"
  },
  {
    name: "Venkat Reddy",
    pet: "German Shepherd — Rocky",
    rating: 5,
    text: "Left Rocky for boarding during our Hyderabad trip. They sent daily photos and updates — it felt like Rocky was at a dog hotel! The whole family trusts Infinity completely.",
    avatar: "🧔",
    location: "Dwaraka Nagar, Vizag"
  },
  {
    name: "Ananya Singh",
    pet: "Toy Poodle — Mochi",
    rating: 5,
    text: "Near Fish Market might sound funny for a pet salon but step inside and it's immaculate! Mochi's haircut was perfect. The staff recognized her breed needs right away. 10/10!",
    avatar: "👧",
    location: "Rushikonda, Vizag"
  }
];

const FAQS = [
  {
    q: "What dog breeds do you groom?",
    a: "We groom all breeds — from tiny Chihuahuas and Pomeranians to large breeds like German Shepherds, Labradors, and Golden Retrievers. Our groomers are trained in breed-specific styling techniques."
  },
  {
    q: "How long does a grooming session take?",
    a: "A Basic Bath typically takes 1–1.5 hours. A Full Groom takes 2–3 hours depending on the breed, coat condition, and size of your dog. We'll give you an accurate time estimate when you book."
  },
  {
    q: "Is the pickup & drop service available across Visakhapatnam?",
    a: "Yes! We cover most areas including MVP Colony, Gajuwaka, Steel Plant, Dwaraka Nagar, Rushikonda, Madhurawada, Seethammadhara, and all nearby localities. Call us to confirm your area."
  },
  {
    q: "Do you accept dogs with health conditions or anxiety?",
    a: "Absolutely. Our groomers are trained to handle anxious, elderly, and special-needs dogs with extra care and patience. Please mention any health conditions or behavioral notes when you book."
  },
  {
    q: "What are your boarding charges?",
    a: "Boarding is charged per night and varies by dog size. Small dogs start from ₹350/night, medium breeds ₹500/night, and large breeds ₹700/night. All meals, walks, and playtime are included."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, UPI (GPay, PhonePe, Paytm), and bank transfers. Payment is collected after the service is completed to your satisfaction."
  }
];

/* ─── Sub-components ───────────────────────────────────── */
function Badge({ children, className = "" }) {
  return (
    <motion.span whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }} className={`inline-block font-bold px-4 py-1.5 rounded-full border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] text-sm tracking-wide uppercase mb-4 cursor-pointer ${className}`}>
      {children}
    </motion.span>
  );
}

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={16} fill="#FF8811" className="text-[var(--color-primary)]" />
      ))}
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border-2 border-[var(--color-secondary)] overflow-hidden shadow-[4px_4px_0_var(--color-secondary)]">
      <button
        className="w-full flex justify-between items-center p-6 text-left font-bold text-[var(--color-secondary)] text-lg hover:bg-[var(--color-bg-alt)] transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span>{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={22} className="text-[var(--color-primary)] flex-shrink-0 ml-4" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-6 text-[var(--color-secondary)]/80 font-medium leading-relaxed border-t-2 border-[var(--color-secondary)]/20 pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const phrases = ["Warming up the clippers...", "Preparing the treats...", "Ready for paw-fection!"];

  useEffect(() => {
    // 1. Force the browser to NOT restore scroll position on reload
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // 2. Instantly scroll to the absolute top of the page
    window.scrollTo(0, 0);

    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Switch phrases to keep user engaged
    const phraseTimer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1 < phrases.length ? prev + 1 : prev));
    }, 900);

    const timer = setTimeout(() => {
      clearInterval(phraseTimer);
      setLoading(false);
    }, 2800);
    
    return () => {
      clearTimeout(timer);
      clearInterval(phraseTimer);
    };
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex"
          exit={{ opacity: 0, transition: { duration: 0.8, delay: 1 } }}
        >
          {/* Left Curtain */}
          <motion.div
            className="w-1/2 h-full relative border-r-2 border-[var(--color-secondary)]/20 shadow-[20px_0_50px_rgba(0,0,0,0.15)] overflow-hidden"
            style={{ background: 'radial-gradient(circle at top left, var(--color-primary), #E67A0F)' }}
            initial={{ x: 0 }}
            exit={{ x: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
          >
            {/* Soft overlay pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)]" style={{ backgroundSize: '24px 24px' }}></div>
          </motion.div>
          {/* Right Curtain */}
          <motion.div
            className="w-1/2 h-full relative border-l-2 border-[var(--color-secondary)]/20 shadow-[-20px_0_50px_rgba(0,0,0,0.15)] overflow-hidden"
            style={{ background: 'radial-gradient(circle at bottom right, var(--color-primary), #E67A0F)' }}
            initial={{ x: 0 }}
            exit={{ x: "100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)]" style={{ backgroundSize: '24px 24px' }}></div>
          </motion.div>
          
          {/* Center Loader Content */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 pointer-events-none"
            exit={{ opacity: 0, scale: 1.5, transition: { duration: 0.8, ease: "easeInOut" } }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-7xl md:text-8xl mb-6 drop-shadow-[0_10px_20px_rgba(57,47,90,0.5)] text-white"
            >
              🐾
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-display drop-shadow-[0_5px_15px_rgba(57,47,90,0.5)] tracking-wider">Infinity</h1>
            
            {/* Animated Loading Phrases */}
            <div className="h-8 mt-6 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm md:text-lg font-bold tracking-widest uppercase opacity-90 drop-shadow-md text-[var(--color-accent-yellow)] text-center px-4"
                >
                  {phrases[phraseIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
            
            {/* Loading Bar */}
            <div className="w-64 md:w-80 h-2 bg-white/20 rounded-full mt-6 overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-[var(--color-accent-yellow)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.8, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main Page ────────────────────────────────────────── */
export default function HomePage() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait until the loading curtain is fully open before triggering page animations
    const timer = setTimeout(() => setIsReady(true), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[var(--color-bg-cream)] min-h-screen">
      <LoadingScreen />

      {/* ══════════════════════════════════════════════
          ANNOUNCEMENT BAR
      ══════════════════════════════════════════════ */}
      <div className="bg-[var(--color-secondary)] text-white text-center py-2.5 text-sm font-bold tracking-wide">
        🐾 Opens 8:00 AM · MIG 449, PM Palem, Near Fish Market, Visakhapatnam · 8 Glorious Years of Happy Tails! 🐾
      </div>

      {/* ══════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════ */}
      <motion.nav 
        initial={{ y: -100 }} 
        animate={isReady ? { y: 0 } : { y: -100 }} 
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b-2 border-[var(--color-secondary)]/10 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-display text-[var(--color-primary)]">Infinity</span>
            <div className="hidden sm:flex flex-col leading-none ml-1">
              <span className="text-xs font-bold text-[var(--color-secondary)] uppercase tracking-widest">Dog Grooming</span>
              <span className="text-[10px] text-[var(--color-secondary)]/60 font-medium">Visakhapatnam</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-7 font-bold text-[var(--color-secondary)]">
            {["Services", "Packages", "About", "Gallery", "Reviews", "FAQ", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className="hover:text-[var(--color-primary)] transition-colors text-sm">
                {item}
              </a>
            ))}
          </div>
          <motion.a href="#contact"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="bg-[var(--color-primary)] text-white px-5 py-2.5 rounded-full font-bold shadow-[4px_4px_0_var(--color-secondary)] hover:shadow-[6px_6px_0_var(--color-secondary)] transition-shadow duration-300 text-sm whitespace-nowrap">
            Book Now 🐾
          </motion.a>
        </div>
      </motion.nav>

      {/* ══════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════ */}
      <section className="relative pt-16 pb-24 lg:pt-28 lg:pb-36 overflow-hidden clip-slant bg-white">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-[var(--color-accent-yellow)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-40 right-40 w-[400px] h-[400px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-[500px] h-[500px] bg-[var(--color-accent)] rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-4000" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Hero Text */}
            <motion.div initial="hidden" animate={isReady ? "visible" : "hidden"} variants={staggerContainer}
              className="text-center lg:text-left pt-8">
              <motion.div variants={fadeInUp}>
                <Badge className="bg-[var(--color-bg-alt)] text-[var(--color-primary)]">
                  ✦ Vizag&apos;s Favourite Pet Spa Since 2016 ✦
                </Badge>
              </motion.div>
              <motion.h1 variants={fadeInUp}
                className="text-6xl sm:text-7xl lg:text-8xl font-display text-[var(--color-secondary)] leading-[1.05] mb-6">
                Where Pets Feel{" "}
                <span className="text-[var(--color-primary)]">Paw-fect!</span>
              </motion.h1>
              <motion.p variants={fadeInUp}
                className="text-lg md:text-xl text-[var(--color-secondary)]/80 mb-4 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Premium grooming, cozy boarding &amp; stress-free pickup/drop.
                Your furry best friend deserves the royal treatment! 🛁
              </motion.p>
              <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
                <StarRow count={5} />
                <span className="font-bold text-[var(--color-secondary)]">4.9</span>
                <span className="text-[var(--color-secondary)]/60 font-medium">· 500+ Happy Pets</span>
              </motion.div>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.a href="#contact"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="bg-[var(--color-secondary)] text-white text-lg px-8 py-4 rounded-full font-bold shadow-[0_8px_30px_rgba(57,47,90,0.3)] hover:shadow-[0_8px_30px_rgba(57,47,90,0.5)] transition-shadow duration-300 flex items-center justify-center gap-2">
                  Book Appointment <Heart fill="currentColor" size={18} className="text-[var(--color-primary)]" />
                </motion.a>
                <motion.a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="bg-green-500 text-white text-lg px-8 py-4 rounded-full font-bold shadow-[0_8px_30px_rgba(34,197,94,0.3)] hover:shadow-[0_8px_30px_rgba(34,197,94,0.5)] transition-shadow duration-300 flex items-center justify-center gap-2">
                  <MessageCircle size={20} /> WhatsApp Us
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4, y: 40 }}
              animate={isReady ? { opacity: 1, scale: 1, rotate: 0, y: 0 } : { opacity: 0, scale: 0.85, rotate: -4, y: 40 }}
              transition={{ duration: 0.9, type: "spring", bounce: 0.35, delay: 0.2 }}
              className="relative mt-10 lg:mt-0">
              <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                <div className="absolute inset-0 bg-[var(--color-primary)] rounded-[3rem] rotate-6 scale-105 opacity-20" />
                <div className="absolute inset-0 bg-[var(--color-accent-yellow)] rounded-[3rem] -rotate-3 scale-105 opacity-40" />
                <div className="relative w-full h-full rounded-[3rem] overflow-hidden border-8 border-white shadow-[12px_12px_0px_0px_rgba(57,47,90,0.15)] bg-[var(--color-bg-alt)]">
                  <Image src="/images/homeimage.png" alt="Happy dogs at Infinity Dog Grooming"
                    fill className="object-cover hover:scale-105 transition-transform duration-700" priority />
                </div>
                {/* Floating star badge */}
                <motion.div animate={{ y: [-10, 10, -10] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 lg:-right-10 bg-white p-4 rounded-2xl border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] z-20">
                  <StarRow count={5} />
                  <p className="text-sm font-bold text-[var(--color-secondary)] mt-1">500+ Happy Pets</p>
                </motion.div>
                {/* Floating paw */}
                <motion.div animate={{ y: [10, -10, 10] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 bg-[var(--color-primary)] p-4 rounded-full border-4 border-white shadow-xl flex items-center justify-center w-20 h-20 z-20">
                  <span className="text-4xl text-white">🐾</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════════════ */}
      <section className="bg-[var(--color-secondary)] py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { num: "8+", label: "Years in Business", icon: "🏆" },
            { num: "500+", label: "Happy Pets Groomed", icon: "🐶" },
            { num: "4.9★", label: "Average Rating", icon: "⭐" },
            { num: "3", label: "Premium Services", icon: "✨" }
          ].map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-1">
              <span className="text-3xl">{s.icon}</span>
              <span className="text-4xl md:text-5xl font-display text-[var(--color-primary)]">{s.num}</span>
              <span className="text-sm font-bold text-white/70 uppercase tracking-wide">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SERVICES
      ══════════════════════════════════════════════ */}
      <section id="services" className="py-24 px-6 bg-[var(--color-bg-cream)] relative overflow-hidden">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
          className="absolute bottom-0 left-[-20px] md:left-0 lg:-ml-10 z-20 pointer-events-none opacity-40 md:opacity-90">
          <Image src="/images/pngwing.com-2.png" alt="" width={250} height={300}
            className="w-[140px] md:w-[220px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-accent)] text-[var(--color-secondary)]">What We Do</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4 drop-shadow-sm">
              Our Pawsome Services
            </h2>
            <p className="text-[var(--color-secondary)]/70 font-medium max-w-xl mx-auto">
              From a quick bath to a full spa day — we have everything your furry friend needs!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { delay: idx * 0.15, duration: 0.6 } } }}
                whileHover={{ y: -10 }}
                className={`${service.color} p-8 rounded-3xl card-shadow transition-transform duration-300 relative overflow-hidden group`}>
                <div className="absolute -right-6 -top-6 w-28 h-28 bg-[var(--color-bg-alt)] rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
                <div className="bg-[var(--color-bg-alt)] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] relative z-10">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-display text-[var(--color-secondary)] mb-3 relative z-10">{service.title}</h3>
                <p className="text-[var(--color-secondary)]/75 font-medium leading-relaxed mb-5 relative z-10">{service.desc}</p>
                <ul className="space-y-2 relative z-10">
                  {service.perks.map((perk, pi) => (
                    <li key={pi} className="flex items-center gap-2 text-sm font-bold text-[var(--color-secondary)]">
                      <CheckCircle size={16} className="text-[var(--color-primary)] flex-shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-[var(--color-bg-alt)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-primary)] text-white">The Process</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-secondary)] mb-4">
              How It Works 🐾
            </h2>
            <p className="text-[var(--color-secondary)]/70 font-medium max-w-xl mx-auto">
              Getting your dog groomed has never been easier. Just 4 simple steps!
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative text-center">
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-[var(--color-secondary)]/20 border-t-2 border-dashed border-[var(--color-secondary)]/30 z-0" />
                )}
                <div className="bg-white rounded-3xl p-8 card-shadow relative z-10 h-full">
                  <div className="bg-[var(--color-primary)] text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)]">
                    {step.icon}
                  </div>
                  <div className="text-5xl font-display text-[var(--color-secondary)]/10 mb-2">{step.step}</div>
                  <h4 className="text-2xl font-display text-[var(--color-secondary)] mb-3">{step.title}</h4>
                  <p className="text-[var(--color-secondary)]/70 font-medium text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          GROOMING PACKAGES
      ══════════════════════════════════════════════ */}
      <section id="packages" className="py-24 px-6 bg-[var(--color-bg-cream)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden text-[var(--color-secondary)]">
          {[
            { top: "8%",  left: "5%",  rot: "-15deg" },
            { top: "22%", left: "28%", rot: "10deg"  },
            { top: "5%",  left: "55%", rot: "-5deg"  },
            { top: "18%", left: "80%", rot: "18deg"  },
            { top: "40%", left: "12%", rot: "-12deg" },
            { top: "45%", left: "42%", rot: "7deg"   },
            { top: "38%", left: "70%", rot: "-18deg" },
            { top: "35%", left: "92%", rot: "14deg"  },
            { top: "62%", left: "3%",  rot: "20deg"  },
            { top: "68%", left: "30%", rot: "-8deg"  },
            { top: "60%", left: "60%", rot: "15deg"  },
            { top: "72%", left: "85%", rot: "-3deg"  },
            { top: "85%", left: "15%", rot: "11deg"  },
            { top: "88%", left: "48%", rot: "-16deg" },
            { top: "90%", left: "75%", rot: "5deg"   },
          ].map((p, i) => (
            <span key={i} className="absolute text-8xl"
              style={{ top: p.top, left: p.left, transform: `rotate(${p.rot})` }}>🐾</span>
          ))}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-accent-yellow)] text-[var(--color-secondary)]">Pricing</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4">
              Grooming Packages 💅
            </h2>
            <p className="text-[var(--color-secondary)]/70 font-medium max-w-xl mx-auto">
              Transparent pricing, no surprises. Choose the perfect package for your pup!
              <br />
              <span className="text-xs text-[var(--color-secondary)]/50">(Pricing may vary by breed size. Call for exact quote.)</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {PACKAGES.map((pkg, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className={`${pkg.color} ${pkg.textColor} rounded-3xl p-8 card-shadow transition-transform duration-300 relative overflow-hidden`}>
                {pkg.popular && (
                  <div className="absolute top-4 right-4 bg-[var(--color-accent-yellow)] text-[var(--color-secondary)] text-xs font-bold px-3 py-1 rounded-full border-2 border-[var(--color-secondary)] shadow-[2px_2px_0_var(--color-secondary)]">
                    ⭐ Most Popular
                  </div>
                )}
                <div className="text-5xl mb-4">{pkg.emoji}</div>
                <h3 className="text-3xl font-display mb-2">{pkg.name}</h3>
                <div className="text-5xl font-display mb-6">
                  {pkg.price}
                  <span className="text-lg opacity-70 font-sans ml-1">onwards</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.items.map((item, ii) => (
                    <li key={ii} className="flex items-center gap-2 font-medium text-sm">
                      <CheckCircle size={16} className={pkg.popular ? "text-[var(--color-accent-yellow)]" : "text-[var(--color-primary)]"} />
                      {item}
                    </li>
                  ))}
                </ul>
                <motion.a href="#contact"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className={`block text-center py-3.5 px-6 rounded-full font-bold border-2 border-current transition-colors ${pkg.popular ? "bg-white text-[var(--color-primary)]" : "bg-white/20 hover:bg-white/30"}`}>
                  Book This Package
                </motion.a>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-[var(--color-secondary)]/60 font-medium mt-8 text-sm">
            🐕 Large breeds may have additional charges · 📞 Call for custom packages &amp; combo deals
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          ABOUT
      ══════════════════════════════════════════════ */}
      <section id="about" className="py-24 px-6 bg-[var(--color-primary)] clip-slant text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute inset-0 bg-[var(--color-secondary)] rounded-3xl rotate-3 scale-[1.02]" />
            <div className="relative border-4 border-[var(--color-secondary)] rounded-3xl overflow-hidden bg-white shadow-xl">
              <Image src="/images/Adobe Express - file.png" alt="Dogs at Infinity Dog Grooming"
                width={800} height={600} className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[var(--color-accent-yellow)] text-[var(--color-secondary)] w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 border-[var(--color-secondary)] shadow-xl rotate-12 z-10">
              <span className="text-5xl font-display leading-none">8+</span>
              <span className="font-bold text-xs leading-tight text-center">Years of<br />Love!</span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <Badge className="bg-white text-[var(--color-primary)]">Our Story</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-white mb-6 drop-shadow-md">
              Visakhapatnam&apos;s Trusted Groomers
            </h2>
            <div className="space-y-5 text-lg font-medium text-white/90">
              <p>
                Since <strong>2016</strong>, Infinity Dog Grooming has been Visakhapatnam&apos;s
                go-to spot for pampering your four-legged family members. Located near the
                Fish Market in Pothimallayapalem, we&apos;ve built our reputation on love,
                care, and a whole lot of tail-wagging. 🐾
              </p>
              <p>
                From fluffy Pomeranians to big bold Labradors and German Shepherds —
                every dog is treated like royalty. Our experienced groomers are trained
                in breed-specific techniques, so your dog always leaves looking
                (and smelling) absolutely pawsome! 😄
              </p>
              <p>
                We also offer <strong>dog boarding</strong> for when you&apos;re travelling,
                and a <strong>convenient pickup &amp; drop</strong> service covering
                all areas of Vizag — because your time matters too!
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {["All Breeds Welcome", "Trained Groomers", "Pet-Safe Products", "Stress-Free Environment", "Daily Updates (Boarding)"].map((f, i) => (
                <motion.span 
                  key={f} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="bg-white/20 border border-white/40 text-white text-sm font-bold px-4 py-1.5 rounded-full"
                >
                  ✓ {f}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          GALLERY
      ══════════════════════════════════════════════ */}
      <section id="gallery" className="py-24 px-6 bg-[var(--color-bg-cream)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-accent-yellow)] text-[var(--color-secondary)]">Our Furry Clients</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4">
              The Happy Pack 🐶
            </h2>
            <p className="text-[var(--color-secondary)]/70 font-medium">
              Look at these absolutely ridiculous &amp; adorable faces. We love every single one of them! 😂
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {[
              { src: "/images/Adobe Express - file-3.png", span: "col-span-2 row-span-2", h: "h-[340px]" },
              { src: "/images/Adobe Express - file-4.png", span: "", h: "h-[160px]" },
              { src: "/images/pngwing.com-2.png", span: "", h: "h-[160px]" },
              { src: "/images/8603032.png", span: "", h: "h-[220px]" },
              { src: "/images/8630668.png", span: "", h: "h-[220px]" },
              { src: "/images/8631137.png", span: "", h: "h-[220px]" },
              { src: "/images/Adobe Express - file-5.png", span: "col-span-2", h: "h-[220px]" }
            ].map((img, idx) => (
              <motion.div key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? 1.5 : -1.5 }}
                className={`relative ${img.span} ${img.h} rounded-3xl overflow-hidden card-shadow bg-white cursor-pointer`}>
                <Image src={img.src} alt="Happy dog" fill className="object-cover" />
                <div className="absolute inset-0 bg-[var(--color-secondary)] opacity-0 hover:opacity-10 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════ */}
      <section id="reviews" className="py-24 px-6 bg-[var(--color-secondary)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none text-white">
          {[
            { top: "5%",  left: "10%" },
            { top: "15%", left: "40%" },
            { top: "8%",  left: "72%" },
            { top: "30%", left: "88%" },
            { top: "45%", left: "25%" },
            { top: "50%", left: "60%" },
            { top: "62%", left: "5%"  },
            { top: "70%", left: "48%" },
            { top: "78%", left: "80%" },
            { top: "88%", left: "20%" },
            { top: "92%", left: "55%" },
            { top: "95%", left: "90%" },
          ].map((p, i) => (
            <span key={i} className="absolute text-7xl" style={{ top: p.top, left: p.left }}>🐾</span>
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-primary)] text-white">What Pet Parents Say</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-white mb-4">
              Woof-tastic Reviews! ⭐
            </h2>
            <p className="text-white/70 font-medium">
              Don&apos;t take our word for it — hear it from the Vizag pet parent community!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-7 card-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--color-bg-alt)] flex items-center justify-center text-3xl border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] flex-shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[var(--color-secondary)]">{review.name}</h4>
                    <p className="text-xs text-[var(--color-primary)] font-bold">{review.pet}</p>
                    <p className="text-xs text-[var(--color-secondary)]/50 font-medium">{review.location}</p>
                  </div>
                </div>
                <StarRow count={review.rating} />
                <p className="text-[var(--color-secondary)]/80 font-medium leading-relaxed mt-3 text-sm">
                  &ldquo;{review.text}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>

          {/* Overall rating summary */}
          <div className="mt-12 bg-white/10 backdrop-blur rounded-3xl p-8 text-center border border-white/20">
            <div className="text-7xl font-display text-[var(--color-primary)] mb-2">4.9</div>
            <StarRow count={5} />
            <p className="text-white/80 font-bold mt-2">Based on 500+ pet parent reviews across Visakhapatnam</p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-[var(--color-bg-cream)] relative overflow-hidden">
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1 }}
          className="absolute bottom-0 right-[-10px] md:right-0 lg:right-16 z-0 pointer-events-none opacity-40 md:opacity-90">
          <Image src="/images/pngwing.com.png" alt="" width={300} height={400}
            className="w-[180px] md:w-[300px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-primary)] text-white">Why Us?</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-secondary)] mb-4">
              We Speak Woof! 🐶
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "8+ Years Experience", desc: "Since 2016, we've groomed hundreds of Vizag dogs. We know every breed, coat type, and doggy personality.", icon: "🏆" },
              { title: "Pet-First Approach", desc: "Every dog is handled with patience and love. We never rush, never force, and always watch for signs of stress.", icon: "❤️" },
              { title: "Safe Products Only", desc: "We use vet-approved, pet-safe shampoos, conditioners, and grooming products. No harsh chemicals, ever.", icon: "🛡️" },
              { title: "Cozy Boarding", desc: "Our boarding facility is clean, comfortable, and supervised 24/7. Your dog gets walks, playtime, and meals.", icon: "🏡" },
              { title: "Doorstep Service", desc: "Our pickup & drop covers all of Visakhapatnam — Gajuwaka to Rushikonda! No need to travel.", icon: "🚗" },
              { title: "Transparent Pricing", desc: "No hidden charges, no surprises. You get a quote before we start, and we stick to it. Promise.", icon: "💯" }
            ].map((item, idx) => (
              <motion.div key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-3xl card-shadow flex gap-4 items-start">
                <span className="text-4xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h4 className="text-xl font-display text-[var(--color-primary)] mb-2">{item.title}</h4>
                  <p className="text-[var(--color-secondary)]/75 font-medium text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FAQ
      ══════════════════════════════════════════════ */}
      <section id="faq" className="py-24 px-6 bg-[var(--color-bg-alt)]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[var(--color-accent)] text-[var(--color-secondary)]">Got Questions?</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-secondary)] mb-4">
              FAQ 🐾
            </h2>
            <p className="text-[var(--color-secondary)]/70 font-medium">
              Everything you need to know before bringing your pup in!
            </p>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}>
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════ */}
      <section id="contact" className="py-24 px-6 bg-[var(--color-bg-cream)] relative border-t-4 border-[var(--color-secondary)] overflow-hidden">
        <motion.div
          initial={{ y: 50, rotate: -15, opacity: 0 }}
          whileInView={{ y: 0, rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1 }}
          className="absolute top-0 right-[-10px] md:right-0 z-20 pointer-events-none opacity-60 md:opacity-100">
          <Image src="/images/cat123.png" alt="" width={180} height={250}
            className="w-[120px] md:w-[160px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="max-w-6xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 card-shadow relative z-10">
          <div className="text-center mb-12">
            <Badge className="bg-[var(--color-primary)] text-white">Get In Touch</Badge>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4">
              Book Your Appointment! 🐕
            </h2>
            <p className="text-lg text-[var(--color-secondary)]/75 font-medium">
              We can&apos;t wait to meet your furry friend. Reach out today!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-7"
            >
              {[
                {
                  icon: <MapPin className="text-[var(--color-primary)]" size={28} />,
                  title: "Our Address",
                  content: "MIG 449, PM Palem, Near Fish Market,\nPothimallayapalem, Visakhapatnam – 530041,\nAndhra Pradesh"
                },
                {
                  icon: <Clock className="text-[var(--color-accent-yellow)]" size={28} />,
                  title: "Opening Hours",
                  content: "Opens at 8:00 AM · 7 Days a Week\n(Including Sundays & Holidays)"
                },
                {
                  icon: <Award className="text-[var(--color-accent)]" size={28} />,
                  title: "8 Years in Business",
                  content: "Established 2016 · Trusted by hundreds\nof Visakhapatnam pet families"
                },
                {
                  icon: <Shield className="text-[var(--color-secondary)]" size={28} />,
                  title: "Services Offered",
                  content: "✂️ Dog Grooming  ·  🏠 Dog Boarding\n🚗 Pickup & Drop  ·  🛁 Spa Packages"
                }
              ].map((info, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="bg-[var(--color-bg-cream)] p-3.5 rounded-2xl border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-display text-[var(--color-secondary)] mb-1">{info.title}</h4>
                    <p className="text-[var(--color-secondary)]/75 font-medium text-sm leading-relaxed whitespace-pre-line">
                      {info.content}
                    </p>
                  </div>
                </div>
              ))}

              {/* Google Maps embed */}
              <div className="rounded-2xl overflow-hidden border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] mt-2">
                <iframe
                  title="Infinity Dog Grooming Location"
                  src="https://maps.google.com/maps?q=MIG+449+PM+Palem+Pothimallayapalem+Visakhapatnam&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-5"
            >
              <div className="bg-[var(--color-primary)] p-8 rounded-3xl border-4 border-[var(--color-secondary)] shadow-[8px_8px_0_var(--color-secondary)] text-white text-center flex flex-col justify-center flex-1">
                <div className="text-6xl mb-4">🐾</div>
                <h3 className="text-4xl font-display mb-2">Ready to Pamper?</h3>
                <p className="text-white/80 font-medium mb-6 text-sm">
                  Call or WhatsApp us to book your slot. Walk-ins welcome!
                </p>
                <div className="space-y-3">
                  <motion.a href="tel:+919876543210"
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center gap-2 bg-white text-[var(--color-primary)] text-xl font-bold py-4 px-8 rounded-full border-4 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] hover:shadow-[6px_6px_0_var(--color-secondary)] transition-shadow">
                    <Phone size={22} /> Call Now
                  </motion.a>
                  <motion.a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center gap-2 bg-green-500 text-white text-xl font-bold py-4 px-8 rounded-full border-4 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] hover:shadow-[6px_6px_0_var(--color-secondary)] transition-shadow">
                    <MessageCircle size={22} /> WhatsApp
                  </motion.a>
                </div>
              </div>

              {/* Business hours card */}
              <div className="bg-[var(--color-bg-alt)] p-6 rounded-3xl border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)]">
                <h4 className="text-xl font-display text-[var(--color-secondary)] mb-4 flex items-center gap-2">
                  <Clock size={20} className="text-[var(--color-primary)]" /> Business Hours
                </h4>
                <div className="space-y-2">
                  {[
                    { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
                    { day: "Saturday", time: "8:00 AM – 7:00 PM" },
                    { day: "Sunday", time: "8:00 AM – 6:00 PM" },
                    { day: "Public Holidays", time: "8:00 AM – 5:00 PM" }
                  ].map((h, i) => (
                    <div key={i} className="flex justify-between text-sm font-medium">
                      <span className="text-[var(--color-secondary)]/70">{h.day}</span>
                      <span className="font-bold text-[var(--color-secondary)]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="bg-[var(--color-secondary)] text-white">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-4xl font-display text-[var(--color-primary)] mb-2">Infinity</div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4">Dog Grooming · Visakhapatnam</div>
            <p className="text-sm text-white/70 font-medium leading-relaxed">
              Vizag&apos;s trusted pet grooming studio since 2016. Serving your furry family with love, care, and a whole lot of tail wags. 🐾
            </p>
            <div className="flex gap-3 mt-5">
              {["FB", "IG", "YT"].map((s) => (
                <motion.div key={s} whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center font-bold text-sm hover:bg-[var(--color-primary)] transition-colors cursor-pointer">
                  {s}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-[var(--color-primary)] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Services", "Packages", "About", "Gallery", "Reviews", "FAQ", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`}
                    className="text-white/70 hover:text-[var(--color-primary)] transition-colors font-medium text-sm">
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl text-[var(--color-primary)] mb-4">Find Us</h4>
            <div className="space-y-3 text-sm text-white/75 font-medium">
              <div className="flex gap-2 items-start">
                <MapPin size={16} className="text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                <span>MIG 449, PM Palem, Near Fish Market, Pothimallayapalem, Visakhapatnam – 530041, AP</span>
              </div>
              <div className="flex gap-2 items-center">
                <Clock size={16} className="text-[var(--color-primary)] flex-shrink-0" />
                <span>Opens 8:00 AM · 7 Days a Week</span>
              </div>
              <div className="flex gap-2 items-center">
                <Award size={16} className="text-[var(--color-primary)] flex-shrink-0" />
                <span>8+ Years in Business · Est. 2016</span>
              </div>
              <div className="flex gap-2 items-center">
                <Sparkles size={16} className="text-[var(--color-primary)] flex-shrink-0" />
                <span>Grooming · Boarding · Pickup & Drop</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-center text-sm text-white/50 font-medium flex flex-col items-center gap-1.5">
          <span>© {new Date().getFullYear()} Infinity Dog Grooming, Visakhapatnam. All tail wags reserved. 🐾</span>
          <span className="text-white/40 text-xs font-bold tracking-wider">Designed & Developed by Nthbuild</span>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════
          FLOATING WHATSAPP BUTTON
      ══════════════════════════════════════════════ */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[100] group"
      >
        {/* Pulsing ring */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-60"></div>
        
        {/* Main button */}
        <div className="relative bg-[#25D366] text-white p-4 lg:p-5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.6)] border-2 border-white flex items-center justify-center overflow-visible">
          <MessageCircle size={32} className="lg:w-9 lg:h-9" />
          
          {/* Hover Tooltip */}
          <span className="absolute right-full mr-4 bg-white text-[#25D366] font-bold px-4 py-2 rounded-2xl shadow-[4px_4px_0_rgba(37,211,102,0.2)] text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-[#25D366]/20">
            Chat with us! 🐾
          </span>
        </div>
      </motion.a>

    </div>
  );
}
