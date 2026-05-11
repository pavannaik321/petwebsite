"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Star, Scissors, Home, Car, Heart } from "lucide-react";

export default function HomePage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="bg-[var(--color-bg-cream)] min-h-screen">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[var(--color-secondary)] text-white text-center py-2 text-sm font-bold tracking-wide">
        🐾 Opens 8:00 AM · MIG 449, PM Palem, Visakhapatnam · 8 Years of Happy Tails! 🐾
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/80 border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-display text-[var(--color-primary)]">Infinity</span>
            <span className="text-xs font-bold text-[var(--color-secondary)] uppercase tracking-widest mt-1 hidden sm:block">Dog Grooming</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-bold text-[var(--color-secondary)]">
            {["Services", "About", "Gallery", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[var(--color-primary)] transition-colors">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-[var(--color-primary)]/50 hover:-translate-y-1 transition-all duration-300">
            Book Now 🐾
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-28 lg:pt-32 lg:pb-40 overflow-hidden clip-slant bg-white">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-[var(--color-accent-yellow)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[var(--color-primary)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-[var(--color-accent)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Hero Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left pt-10"
            >
              <motion.div variants={fadeInUp} className="inline-block bg-[var(--color-bg-alt)] text-[var(--color-primary)] font-bold px-5 py-2 rounded-full mb-6 border-2 border-[var(--color-primary)] shadow-[4px_4px_0_var(--color-primary)] uppercase tracking-wide text-sm">
                ✦ Vizag&apos;s Favourite Pet Spa ✦
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-6xl sm:text-7xl lg:text-8xl font-display text-[var(--color-secondary)] leading-[1.05] mb-6">
                Where Pets Feel <span className="text-[var(--color-primary)]">Paw-fect!</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[var(--color-secondary)]/80 mb-8 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Premium grooming, cozy boarding, and stress-free pickup & drop. Because your furry best friend deserves the royal treatment! 🛁
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#contact" className="bg-[var(--color-secondary)] text-white text-lg px-8 py-4 rounded-full font-bold shadow-[0_8px_30px_rgba(57,47,90,0.3)] hover:-translate-y-2 transition-transform duration-300 flex items-center justify-center gap-2">
                  Book an Appointment <Heart fill="currentColor" size={20} className="text-[var(--color-primary)]" />
                </a>
                <a href="#services" className="bg-white text-[var(--color-secondary)] border-2 border-[var(--color-secondary)] text-lg px-8 py-4 rounded-full font-bold hover:bg-[var(--color-bg-alt)] transition-colors duration-300 flex items-center justify-center">
                  Explore Services
                </a>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="relative mt-12 lg:mt-0"
            >
              <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                <div className="absolute inset-0 bg-[var(--color-primary)] rounded-[3rem] rotate-6 scale-105 opacity-20"></div>
                <div className="absolute inset-0 bg-[var(--color-accent-yellow)] rounded-[3rem] -rotate-3 scale-105 opacity-40"></div>

                <div className="relative w-full h-full rounded-[3rem] overflow-hidden border-8 border-white shadow-[12px_12px_0px_0px_rgba(57,47,90,0.15)] bg-[var(--color-bg-alt)]">
                  <Image
                    src="/images/homeimage.png"
                    alt="Happy Dog"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    priority
                  />
                </div>

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 lg:-right-10 bg-white p-4 rounded-2xl border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] z-20"
                >
                  <div className="flex gap-1 text-yellow-400">
                    <Star fill="currentColor" size={20} />
                    <Star fill="currentColor" size={20} />
                    <Star fill="currentColor" size={20} />
                    <Star fill="currentColor" size={20} />
                    <Star fill="currentColor" size={20} />
                  </div>
                  <p className="text-sm font-bold text-[var(--color-secondary)] mt-1">500+ Happy Pets</p>
                </motion.div>

                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 bg-[var(--color-primary)] p-4 rounded-full border-4 border-white shadow-xl flex items-center justify-center w-20 h-20 z-20"
                >
                  <span className="text-4xl">🐾</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 px-6 bg-[var(--color-bg-cream)] relative overflow-hidden">
        {/* Peeking Dog from Left */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", duration: 1.2, bounce: 0.5 }}
          className="absolute bottom-0 left-0 -ml-10 z-0 pointer-events-none opacity-30 md:opacity-100"
        >
          <Image src="/images/pngwing.com-2.png" alt="Peeking dog" width={250} height={300} className="w-[150px] md:w-[250px] h-auto object-contain drop-shadow-xl" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="bg-[var(--color-accent)] text-[var(--color-secondary)] font-bold px-4 py-1.5 rounded-full border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] text-sm tracking-wide uppercase inline-block mb-4">
              What We Do
            </span>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4 drop-shadow-sm">
              Our Pawsome Services
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Dog Grooming",
                icon: <Scissors size={40} className="text-[var(--color-primary)]" />,
                desc: "Full spa treatment — bath, trim, blow-dry, nail clip, ear cleaning & a spritz of good-dog perfume.",
                color: "bg-white"
              },
              {
                title: "Dog Boarding",
                icon: <Home size={40} className="text-[var(--color-accent-yellow)]" />,
                desc: "Safe, comfortable boarding with playtime, meals & all the belly rubs they deserve while you're away.",
                color: "bg-white"
              },
              {
                title: "Pickup & Drop",
                icon: <Car size={40} className="text-[var(--color-accent)]" />,
                desc: "Too busy to drive? We come to you! Pet-friendly pickup & drop means zero stress for you and your doggo.",
                color: "bg-white"
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className={`${service.color} p-8 rounded-3xl card-shadow transition-transform duration-300 relative overflow-hidden group`}
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-gray-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="bg-[var(--color-bg-alt)] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] relative z-10">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-display text-[var(--color-secondary)] mb-4 relative z-10">{service.title}</h3>
                <p className="text-[var(--color-secondary)]/80 font-medium leading-relaxed relative z-10">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 bg-[var(--color-primary)] clip-slant text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-[var(--color-secondary)] rounded-3xl rotate-3"></div>
            <div className="relative border-4 border-[var(--color-secondary)] rounded-3xl overflow-hidden bg-white">
              <Image
                src="/images/Adobe Express - file.png"
                alt="Dogs at Infinity Dog Grooming"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* 8 Years Badge */}
            <div className="absolute -bottom-8 -right-8 bg-[var(--color-accent-yellow)] text-[var(--color-secondary)] w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 border-[var(--color-secondary)] shadow-xl rotate-12">
              <span className="text-5xl font-display leading-none">8+</span>
              <span className="font-bold text-sm leading-tight text-center">Years of<br />Love!</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="bg-white text-[var(--color-primary)] font-bold px-4 py-1.5 rounded-full border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] text-sm tracking-wide uppercase inline-block mb-6">
              Our Story
            </span>
            <h2 className="text-5xl md:text-6xl font-display text-white mb-6 drop-shadow-md">
              Visakhapatnam&apos;s Trusted Groomers
            </h2>
            <div className="space-y-6 text-lg font-medium text-white/90">
              <p>
                Since 2016, <strong>Infinity Dog Grooming</strong> has been
                Visakhapatnam&apos;s go-to spot for pampering your four-legged
                family members. Located near the Fish Market in
                Pothimallayapalem, we&apos;ve built our reputation on love, care,
                and a whole lot of tail-wagging. 🐾
              </p>
              <p>
                From fluffy Pomeranians to big bold Labradors — every dog
                is treated like royalty. Our experienced groomers know your
                pet&apos;s breed and temperament, so they always leave looking
                (and smelling) pawsome! 😄
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-24 px-6 bg-[var(--color-bg-cream)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-[var(--color-accent-yellow)] text-[var(--color-secondary)] font-bold px-4 py-1.5 rounded-full border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] text-sm tracking-wide uppercase inline-block mb-4">
              Our Furry Clients
            </span>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4">
              The Happy Pack 🐶
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {[
              "/images/Adobe Express - file-3.png",
              "/images/Adobe Express - file-4.png",
              "/images/pngwing.com-2.png",
              "/images/8603032.png",
              "/images/8630668.png",
              "/images/8631137.png"
            ].map((src, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? 2 : -2 }}
                className={`relative rounded-3xl overflow-hidden card-shadow bg-white ${idx === 0 ? 'col-span-2 row-span-2' : ''} aspect-square`}
              >
                <Image
                  src={src}
                  alt="Happy dog"
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-24 px-6 bg-[var(--color-bg-cream)] relative overflow-hidden">
        {/* Peeking Dog */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", duration: 1 }}
          className="absolute bottom-0 right-0 lg:right-20 z-0 pointer-events-none opacity-40 md:opacity-100"
        >
          <Image src="/images/pngwing.com.png" alt="Peeking dog" width={300} height={400} className="w-[200px] md:w-[340px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="bg-[var(--color-primary)] text-white font-bold px-4 py-1.5 rounded-full border-2 border-[var(--color-secondary)] shadow-[3px_3px_0_var(--color-secondary)] text-sm tracking-wide uppercase inline-block mb-4">
              Why Us?
            </span>
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-secondary)] mb-4">
              We Speak Woof! 🐶
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Experienced Team", desc: "8+ years of hands-on experience with all breeds, big and small.", icon: "💯" },
              { title: "Pet-First Approach", desc: "We treat every dog like our own. Stress-free, gentle handling always.", icon: "❤️" },
              { title: "Cozy Boarding", desc: "Comfortable, clean stay with 24/7 supervision — no cage stress!", icon: "🏡" },
              { title: "Doorstep Service", desc: "Convenient pickup & drop — we come to your home in Vizag!", icon: "🚗" }
            ].map((item, idx) => (
              <motion.div key={idx} whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-3xl card-shadow flex gap-4 items-start">
                <span className="text-4xl">{item.icon}</span>
                <div>
                  <h4 className="text-2xl font-display text-[var(--color-primary)] mb-2">{item.title}</h4>
                  <p className="text-[var(--color-secondary)]/80 font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 bg-[var(--color-bg-alt)] relative border-t-4 border-[var(--color-secondary)] overflow-hidden">
        {/* Peeking Cat */}
        <motion.div 
          initial={{ y: 50, rotate: -20, opacity: 0 }}
          whileInView={{ y: 0, rotate: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", duration: 1 }}
          className="absolute top-10 right-0 z-0 pointer-events-none opacity-40 md:opacity-100"
        >
          <Image src="/images/cat123.png" alt="Peeking cat" width={200} height={250} className="w-[120px] md:w-[200px] h-auto object-contain drop-shadow-2xl" />
        </motion.div>

        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] p-8 md:p-16 card-shadow relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-display text-[var(--color-primary)] mb-4">
              Book Your Appointment!
            </h2>
            <p className="text-lg text-[var(--color-secondary)]/80 font-medium">
              We can't wait to meet your furry friend. Reach out to us today!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                {
                  icon: <MapPin className="text-[var(--color-primary)]" size={32} />,
                  title: "Address",
                  desc: "MIG 449, PM Palem, Near Fish Market, Visakhapatnam – 530041"
                },
                {
                  icon: <Clock className="text-[var(--color-accent-yellow)]" size={32} />,
                  title: "Opening Hours",
                  desc: "Opens at 8:00 AM · 7 Days a Week"
                },
                {
                  icon: <Phone className="text-[var(--color-accent)]" size={32} />,
                  title: "Call Us",
                  desc: "+91 98765 43210 (Demo Number)"
                }
              ].map((info, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="bg-[var(--color-bg-cream)] p-4 rounded-2xl border-2 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)]">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-display text-[var(--color-secondary)] mb-1">{info.title}</h4>
                    <p className="text-[var(--color-secondary)]/80 font-medium">{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[var(--color-primary)] p-8 rounded-3xl border-4 border-[var(--color-secondary)] shadow-[8px_8px_0_var(--color-secondary)] text-white text-center flex flex-col justify-center">
              <h3 className="text-4xl font-display mb-6">Ready to Pamper?</h3>
              <button className="bg-white text-[var(--color-primary)] text-xl font-bold py-4 px-8 rounded-full border-4 border-[var(--color-secondary)] shadow-[4px_4px_0_var(--color-secondary)] hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-secondary)] transition-all">
                Call Now
              </button>
              <div className="mt-8 flex justify-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[var(--color-secondary)] cursor-pointer hover:bg-[var(--color-accent-yellow)] transition-colors">
                  <span className="font-bold text-xl">IG</span>
                </div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[var(--color-secondary)] cursor-pointer hover:bg-[var(--color-accent)] transition-colors">
                  <span className="font-bold text-xl">FB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decorative Paw prints */}
        <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden flex flex-wrap gap-20 p-10">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="text-8xl rotate-12">🐾</span>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--color-secondary)] text-white py-8 text-center font-medium">
        <p>© {new Date().getFullYear()} Infinity Dog Grooming. All tail wags reserved. 🐾</p>
      </footer>
    </div>
  );
}
