import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  Menu, 
  X, 
  CheckCircle, 
  Star, 
  Clock, 
  MapPin, 
  Award,
  AlertTriangle,
  Droplets,
  Flame,
  Search,
  Wrench,
  Bath,
  ArrowDownUp,
  MessageSquare,
  ChevronDown,
  LayoutDashboard,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/ui/animated-hero";
import { Testimonials } from "@/components/TestimonialsSection";
import { HeroScrollSection } from "@/components/HeroScrollSection";

const SERVICES = [
  {
    title: "Emergency Plumbing",
    icon: AlertTriangle,
    desc: "Burst pipes or massive leaks? We're on the way 24/7 to save your home from water damage."
  },
  {
    title: "Drain Cleaning",
    icon: Droplets,
    desc: "Restoring flow to your sinks and showers with professional-grade hydro-jetting and clearing tools."
  },
  {
    title: "Water Heaters",
    icon: Flame,
    desc: "Expert repair and installation for traditional tanks and modern tankless hot water systems."
  },
  {
    title: "Leak Detection",
    icon: Search,
    desc: "Using advanced sonic and thermal tech to find hidden leaks behind walls or under concrete slabs."
  },
  {
    title: "Toilet Repair",
    icon: LayoutDashboard,
    desc: "Fixing leaks, constant running, or full installation of modern high-efficiency toilets."
  },
  {
    title: "Pipe Repiping",
    icon: Wrench,
    desc: "Upgrading old, corroded cast iron or copper pipes to modern, durable PEX plumbing systems."
  },
  {
    title: "Kitchen & Bath",
    icon: Bath,
    desc: "Complete fixture upgrades and lines for your kitchen or bathroom renovation projects."
  },
  {
    title: "Sewer Line Services",
    icon: ArrowDownUp,
    desc: "Comprehensive main line repair, root intrusion clearing, and video pipe inspections."
  }
];

const REVIEWS = [
  { name: "Robert M.", location: "Sebring, FL", text: "Had a burst pipe at 3 AM. They were here in 40 minutes and fixed it perfectly. Fair price for emergency service!" },
  { name: "Sarah G.", location: "Lake Placid, FL", text: "The most professional plumbers I've dealt with. They replaced our water heater and cleaned up everything. Highly recommend." },
  { name: "David K.", location: "Avon Park, FL", text: "Fair pricing and very honest. Found the leak quickly and gave us options. 5 stars all the way!" },
  { name: "Linda P.", location: "Sebring, FL", text: "Excellent customer service from start to finish. They explained exactly what was wrong and how they'd fix it." },
  { name: "Greg W.", location: "Wauchula, FL", text: "Fast response and quality work. Used them for a kitchen remodel and couldn't be happier with the results." }
];

const FAQS = [
  { q: "Do you offer emergency plumbing services?", a: "Yes, we provide 24/7 emergency services. No matter the time or day, we have technicians on standby to help you." },
  { q: "How quickly can you arrive?", a: "For emergencies in Sebring, we aim for a sub-60 minute arrival. Non-emergencies are typically handled same-day." },
  { q: "Are you licensed and insured?", a: "Absolutely. We are fully licensed by the state (Plumbing Contractor: 0001047) and carry comprehensive insurance." },
  { q: "Do you provide free estimates?", a: "Yes, we provide free, no-obligation estimates for all major repairs and installations." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards, cash, and personal checks. Financing options are available for larger projects." },
  { q: "Do you guarantee your work?", a: "We stand behind every job with a 100% satisfaction guarantee and warranties on both parts and labor." }
];

const CITIES = ["Sebring", "Avon Park", "Lake Placid", "Wauchula", "Arcadia", "Clewiston", "Moore Haven", "Venus", "Lorida", "Highlands County"];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md py-2 shadow-lg" : "bg-transparent py-4"}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isScrolled ? "bg-navy text-white" : "bg-white text-navy"}`}>
              <Droplets className="w-6 h-6" />
            </div>
            <div className={`flex flex-col ${isScrolled ? "text-navy" : "text-white"}`}>
              <span className="font-black text-lg leading-none uppercase">All Service Plumbing</span>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">of Central FL Inc.</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <a href="tel:+18639915702" className={`text-xl font-black ${isScrolled ? "text-navy" : "text-white"} hover:text-orange transition-colors`}>
                863-991-5702
              </a>
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${isScrolled ? "text-gray-500" : "text-white/60"}`}>Open 24/7 Service</span>
            </div>
            <Button className="bg-orange hover:bg-orange-dark text-white font-bold px-6" asChild>
              <a href="#quote">Call Now</a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className={`lg:hidden p-2 ${isScrolled ? "text-navy" : "text-white"}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-40 bg-white p-8 flex flex-col gap-8 lg:hidden"
          >
            <div className="flex justify-between items-center">
              <span className="font-black text-2xl text-navy">MENU</span>
              <button onClick={() => setIsMenuOpen(false)}><X className="w-8 h-8 text-navy" /></button>
            </div>
            <nav className="flex flex-col gap-6 text-2xl font-bold text-navy">
              <a href="#" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="#quote" onClick={() => setIsMenuOpen(false)}>Free Quote</a>
            </nav>
            <div className="mt-auto flex flex-col gap-4">
              <a href="tel:+18639915702" className="text-3xl font-black text-orange text-center">863-991-5702</a>
              <Button size="lg" className="w-full bg-navy text-white h-16 text-xl">Request Service</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Scroll Animation Section */}
        <HeroScrollSection />

        {/* Trust Bar */}
        <section className="bg-gray-50 border-y border-gray-200 py-6 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-between items-center gap-6">
              {[
                { icon: CheckCircle, text: "Licensed & Insured" },
                { icon: Star, text: "4.9 Google Rating" },
                { icon: Clock, text: "24/7 Emergency Service" },
                { icon: MapPin, text: "Serving Central Florida" },
                { icon: Award, text: "323 Five-Star Reviews" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-navy whitespace-nowrap">
                  <item.icon className="w-5 h-5 text-orange" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-navy mb-6 uppercase tracking-tighter">Our Expert Services</h2>
              <p className="text-xl text-gray-600 font-medium">From minor leaks to full-scale sewer replacements, our master plumbers deliver precision work every time.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((svc, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-orange/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange/10 transition-colors">
                    <svc.icon className="w-7 h-7 text-navy group-hover:text-orange transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{svc.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{svc.desc}</p>
                  <a href="#quote" className="inline-flex items-center gap-2 text-xs font-black uppercase text-orange hover:gap-4 transition-all">
                    Learn More <ChevronDown className="w-4 h-4 -rotate-90" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-navy text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-orange/5 -skew-x-12 transform translate-x-1/2" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16 px-4">
              <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Why Choose All Service?</h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">We've built our reputation on honesty, speed, and мастер-level plumbing skill throughout Highlands County.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { title: "24/7 Availability", icon: Clock, desc: "Day or night, we're always ready to handle your plumbing emergencies." },
                { title: "Fast Response", icon: MapPin, desc: "We arrive quickly when you need us most, minimizing water damage." },
                { title: "Upfront Pricing", icon: Award, desc: "No surprises. Honest quotes and flat-rate pricing before we start any work." },
                { title: "Locally Trusted", icon: Users, desc: "Proudly serving Central Florida families with a 4.9-star average rating." }
              ].map((item, i) => (
                <div key={i} className="text-center group">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange transition-colors duration-500">
                    <item.icon className="w-10 h-10 text-orange group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <Testimonials />

        {/* Lead Capture Form */}
        <section id="quote" className="py-24 bg-orange text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">Get a Free Estimate Today</h2>
                <p className="text-white/80 text-xl mb-8 font-medium">Have an urgent repair or planning a remodel? Fill out the form and our dispatcher will call you within 15 minutes.</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                    <Phone className="w-8 h-8 text-white" />
                    <div>
                      <p className="text-white/60 font-bold text-sm uppercase">Direct Emergency Line</p>
                      <p className="text-2xl font-black">863-991-5702</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-navy">
                {formStatus === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-3xl font-black mb-2">Request Sent!</h3>
                    <p className="text-gray-500 font-bold">We will call you in just a few minutes.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">Full Name</label>
                        <input type="text" required placeholder="John Doe" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange focus:ring-2 focus:ring-orange/20 transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-gray-400">Phone Number</label>
                        <input type="tel" required placeholder="863-xxx-xxxx" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange focus:ring-2 focus:ring-orange/20 transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400">Email Address</label>
                      <input type="email" required placeholder="john@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange focus:ring-2 focus:ring-orange/20 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400">Service Needed</label>
                      <select required className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange transition-all">
                        <option value="">Select a Service...</option>
                        {SERVICES.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400">Message</label>
                      <textarea placeholder="Tell us about your issue..." className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 h-32 outline-none focus:border-orange transition-all resize-none"></textarea>
                    </div>
                    <Button type="submit" disabled={formStatus === "submitting"} className="w-full bg-navy hover:bg-black text-white h-16 text-lg font-bold">
                      {formStatus === "submitting" ? "Sending..." : "Request My Free Quote"}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Service Area */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <h2 className="text-4xl md:text-5xl font-black text-navy mb-6 uppercase tracking-tighter">We Come to You</h2>
                <p className="text-xl text-gray-600 mb-8 font-medium">Serving All of Central Florida with professional, rapid-response plumbing. No drive is too far for your peace of mind.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {CITIES.map((city, i) => (
                    <div key={i} className="flex items-center gap-2 font-bold text-navy hover:text-orange transition-colors cursor-default">
                      <div className="w-1.5 h-1.5 bg-orange rounded-full" />
                      {city}
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-gray-100 rounded-[3rem] h-[400px] w-full flex items-center justify-center relative overflow-hidden group shadow-2xl shadow-navy/10">
                  <img src="https://images.unsplash.com/photo-1581244276891-8bc602d33454?auto=format&fit=crop&q=80&w=800" alt="Plumbing Service Truck" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-navy/40 flex flex-col items-center justify-center p-8 text-center text-white backdrop-blur-[2px]">
                    <MapPin className="w-16 h-16 text-orange mb-6" />
                    <span className="text-3xl font-black uppercase tracking-tighter">CENTRAL FLORIDA'S<br/>#1 PLUMBING TEAM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-navy uppercase tracking-tighter">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all hover:shadow-md">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full px-8 py-6 flex justify-between items-center text-left"
                  >
                    <span className="text-lg font-bold text-navy">{faq.q}</span>
                    <ChevronDown className={`w-6 h-6 text-orange transition-transform duration-300 ${activeFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-6 text-gray-500 font-medium leading-relaxed border-t border-gray-50 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="flex flex-col gap-6">
              <a href="#" className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white text-navy">
                  <Droplets className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-lg leading-none uppercase">All Service Plumbing</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">of Central FL Inc.</span>
                </div>
              </a>
              <p className="text-white/50 text-sm leading-relaxed">
                Master Plumbers dedicated to solving the toughest plumbing challenges in Central Florida since 2010. Licensed, insured, and locally owned.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-black uppercase mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-orange rounded-full" />
                Quick Links
              </h4>
              <ul className="space-y-4 text-white/60 font-bold">
                <li><a href="#" className="hover:text-orange hover:pl-2 transition-all">Home</a></li>
                <li><a href="#services" className="hover:text-orange hover:pl-2 transition-all">Our Services</a></li>
                <li><a href="#reviews" className="hover:text-orange hover:pl-2 transition-all">Reviews</a></li>
                <li><a href="#quote" className="hover:text-orange hover:pl-2 transition-all">Get a Quote</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-black uppercase mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-orange rounded-full" />
                Plumbing Services
              </h4>
              <ul className="space-y-4 text-white/60 font-bold">
                <li><a href="#services" className="hover:text-orange hover:pl-2 transition-all">Emergency Repairs</a></li>
                <li><a href="#services" className="hover:text-orange hover:pl-2 transition-all">Water Heaters</a></li>
                <li><a href="#services" className="hover:text-orange hover:pl-2 transition-all">Drain Cleaning</a></li>
                <li><a href="#services" className="hover:text-orange hover:pl-2 transition-all">Leak Detection</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-black uppercase mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-orange rounded-full" />
                Get In Touch
              </h4>
              <div className="space-y-4 text-white/60 font-medium">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-orange flex-shrink-0" />
                  <span>4305 Grand Concourse,<br/>Sebring, FL 33875</span>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-orange flex-shrink-0" />
                  <a href="tel:+18639915702" className="text-xl font-black text-white">863-991-5702</a>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-orange flex-shrink-0" />
                  <span>Open 24 Hours / 7 Days a Week</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 text-center text-white/30 text-xs font-bold uppercase tracking-widest">
            © 2025 All Service Plumbing of Central Florida, Inc. | Licensed & Insured | All Rights Reserved
          </div>
        </div>
      </footer>

      {/* Floating Call Button */}
      <motion.a 
        href="tel:+18639915702"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 lg:hidden w-16 h-16 bg-orange text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce"
      >
        <Phone className="w-8 h-8" />
      </motion.a>
    </div>
  );
}
