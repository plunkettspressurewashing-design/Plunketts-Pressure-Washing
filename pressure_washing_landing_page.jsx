import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, Star, CheckCircle2, Send, Shield, ArrowRight, Images, ClipboardList, MapPin, Mail, Clock } from "lucide-react";

// ========= CONFIG =========
// Replace with your real Getform endpoint URL (supports file uploads + email notifications)
const GETFORM_ENDPOINT = "https://getform.io/f/your-endpoint-id"; // TODO: paste your actual endpoint URL here
// ==========================

// Helper: smooth scroll
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Basic input component
const Field = ({ label, required, children, hint }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {hint && <p className="text-xs text-gray-500">{hint}</p>}
  </div>
);

const Badge = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur px-3 py-1 shadow-sm ring-1 ring-black/5">
    <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const Stat = ({ number, label }) => (
  <div className="text-center p-4 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
    <div className="text-3xl font-extrabold tracking-tight text-blue-700">{number}</div>
    <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
  </div>
);

const ServiceCard = ({ title, desc, icon: Icon }) => (
  <motion.div whileHover={{ y: -4 }} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900"><Icon className="h-5 w-5 text-blue-700 dark:text-blue-300"/></div>
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
  </motion.div>
);

const ReviewCard = ({ name, text, rating = 5 }) => (
  <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5 h-full flex flex-col">
    <div className="flex items-center gap-2 text-amber-500 mb-3">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
    <p className="text-gray-700 dark:text-gray-300 flex-1">“{text}”</p>
    <div className="mt-4 text-sm font-medium">— {name}</div>
  </div>
);

const GalleryItem = ({ src, alt }) => (
  <div className="relative rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 aspect-video">
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);

export default function PressureWashingLandingPage() {
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "",
    describe: "",
    date: "",
    time: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ ok: false, msg: "" });

  const onFileChange = (e) => {
    const list = Array.from(e.target.files || []);
    setFiles(list.slice(0, 8)); // limit to 8 images
  };

  const valid = useMemo(() => {
    return form.name && form.phone && form.service && form.describe && form.consent;
  }, [form]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!valid || submitting) return;
    setSubmitting(true);
    setStatus({ ok: false, msg: "" });

    try {
      const fd = new FormData();
      fd.append("Company", "Punkett's Pressure Washing");
      fd.append("Name", form.name);
      fd.append("Phone", form.phone);
      fd.append("Email", form.email);
      fd.append("Address", form.address);
      fd.append("Service", form.service);
      fd.append("Preferred Date", form.date || "(not set)");
      fd.append("Preferred Time", form.time || "(not set)");
      fd.append("Description", form.describe);
      files.forEach((f, i) => fd.append(`Photos_${i+1}`, f));

      const res = await fetch(GETFORM_ENDPOINT, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error(`Submission failed (${res.status})`);
      setStatus({ ok: true, msg: "Thanks! We received your request and will respond shortly." });
      setForm({ name: "", phone: "", email: "", address: "", service: "", describe: "", date: "", time: "", consent: false });
      setFiles([]);
    } catch (err) {
      setStatus({ ok: false, msg: err.message || "Something went wrong. Please call or email us." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-zinc-950 dark:to-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 dark:bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-700 text-white grid place-items-center font-bold">PW</div>
            <div>
              <div className="font-extrabold tracking-tight">Punkett's Pressure Washing</div>
              <div className="text-xs text-gray-500 -mt-1">Professional Pressure Washing</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => scrollToId("services")} className="hover:opacity-70">Services</button>
            <button onClick={() => scrollToId("gallery")} className="hover:opacity-70">Photos</button>
            <button onClick={() => scrollToId("reviews")} className="hover:opacity-70">Reviews</button>
            <button onClick={() => scrollToId("estimate")} className="hover:opacity-70">Free Estimate</button>
          </nav>
          <a href="tel:+19376385948" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800">
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Restore your curb appeal in one visit.
            </motion.h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Licensed & insured pressure washing for homes and businesses. Driveways, siding, decks, roofs—done safely and spotless.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => scrollToId("estimate")} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-blue-700 text-white hover:bg-blue-800">
                Get a Free Estimate <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => scrollToId("services")} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold ring-1 ring-blue-200 bg-white hover:bg-blue-50">
                Explore Services
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Badge icon={Shield} text="Licensed & Insured" />
              <Badge icon={CheckCircle2} text="Satisfaction Guaranteed" />
              <Badge icon={Clock} text="Fast Scheduling" />
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden shadow-sm ring-1 ring-black/5">
                <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1600047508005-9423b2260d83?q=80&w=1200&auto=format&fit=crop" alt="Pressure washing driveway"/>
              </div>
              <div className="rounded-3xl overflow-hidden shadow-sm ring-1 ring-black/5">
                <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1593419528753-0a0b67b2a8f8?q=80&w=1200&auto=format&fit=crop" alt="Cleaning siding"/>
              </div>
              <div className="col-span-2 rounded-3xl overflow-hidden shadow-sm ring-1 ring-black/5">
                <img className="w-full h-64 object-cover" src="https://images.unsplash.com/photo-1600047508385-2a1d8cb12d29?q=80&w=1600&auto=format&fit=crop" alt="Before and after"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 pb-8 -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Stat number="1,200+" label="Homes washed" />
          <Stat number="4.9/5" label="Average rating" />
          <Stat number="24–48 hrs" label="Typical turnaround" />
          <Stat number="$0" label="Free estimates" />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Services</h2>
            <p className="text-gray-600 dark:text-gray-400">Soft wash & high-pressure options tailored to each surface.</p>
          </div>
          <button onClick={() => scrollToId("estimate")} className="hidden md:inline-flex items-center gap-2 rounded-xl px-5 py-2 font-semibold bg-blue-700 text-white hover:bg-blue-800">
            Request Estimate <ClipboardList className="h-4 w-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ServiceCard icon={Images} title="House & Siding Wash" desc="Low-pressure soft wash removes algae and grime without damaging paint or siding." />
          <ServiceCard icon={Images} title="Driveways & Walkways" desc="Deep clean concrete, pavers, and aggregate for a bright, like-new finish." />
          <ServiceCard icon={Images} title="Decks & Fences" desc="Restore wood and composite surfaces; prep for staining and sealing." />
          <ServiceCard icon={Images} title="Roofs (Soft Wash)" desc="Treat and rinse shingles to eliminate moss, mold, and black streaks safely." />
          <ServiceCard icon={Images} title="Commercial Properties" desc="Storefronts, lots, and dumpster pads with flexible off-hours scheduling." />
          <ServiceCard icon={Images} title="Gutters & More" desc="Exterior gutters, patios, pool decks, play sets—ask about custom projects." />
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Project Photos</h2>
            <p className="text-gray-600 dark:text-gray-400">Before & after highlights. We’ll add your results next.</p>
          </div>
          <div className="text-sm text-gray-500">Room for plenty of photos—expand as you grow.</div>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1612157777902-5382bc6e864b?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1523419409543-05aece90a44e?q=80&w=1600&auto=format&fit=crop",
          ].map((src, i) => (
            <GalleryItem key={i} src={src} alt={`Gallery ${i+1}`} />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Customer Reviews</h2>
            <p className="text-gray-600 dark:text-gray-400">Real feedback from local homeowners & businesses.</p>
          </div>
          <div className="text-sm text-gray-500">Plug in Google reviews later if you’d like.</div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <ReviewCard name="Ashley R." text="They brought our driveway back to life in under two hours. Professional, friendly, and super careful around the landscaping." />
          <ReviewCard name="Luis M." text="Great communication and fair price. House wash and gutters look brand new. Highly recommend!" />
          <ReviewCard name="Dana K." text="On-time, insured, and the results were better than we expected. Will book again for the deck before summer." />
        </div>
      </section>

      {/* Estimate Form (posts to Getform) */}
      <section id="estimate" className="mx-auto max-w-3xl px-4 py-16">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Get a Free Estimate</h2>
          <p className="text-gray-600 dark:text-gray-400">Send us details and photos—we’ll reply with pricing and scheduling options.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-sm ring-1 ring-black/5">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full name" required>
              <input value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Jane Smith" required />
            </Field>
            <Field label="Phone" required>
              <input value={form.phone} onChange={(e)=>setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="(937) 638-5948" required />
            </Field>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Email">
              <input value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="you@example.com" />
            </Field>
            <Field label="Service address">
              <input value={form.address} onChange={(e)=>setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="123 Main St, City" />
            </Field>
          </div>
          <Field label="What do you need cleaned?" required>
            <select value={form.service} onChange={(e)=>setForm({ ...form, service: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" required>
              <option value="">Select a service…</option>
              <option>House / Siding Wash</option>
              <option>Driveway / Walkways</option>
              <option>Deck / Fence</option>
              <option>Roof (Soft Wash)</option>
              <option>Commercial Property</option>
              <option>Other</option>
            </select>
          </Field>
          <Field label="Describe the project" required hint="Include square footage or approximate dimensions if possible.">
            <textarea value={form.describe} onChange={(e)=>setForm({ ...form, describe: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="e.g., 2-story vinyl siding with small deck and 2-car driveway" required />
          </Field>

          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Preferred date">
              <input type="date" value={form.date} onChange={(e)=>setForm({ ...form, date: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </Field>
            <Field label="Preferred time">
              <input type="time" value={form.time} onChange={(e)=>setForm({ ...form, time: e.target.value })} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </Field>
            <Field label="Upload photos">
              <input type="file" multiple accept="image/*" onChange={onFileChange} className="w-full rounded-xl border border-blue-200 px-3 py-2 bg-transparent" />
            </Field>
          </div>

          {files.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {files.map((file, i) => (
                <div key={i} className="aspect-video rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 ring-1 ring-black/5">
                  <img src={URL.createObjectURL(file)} alt={file.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={form.consent} onChange={(e)=>setForm({ ...form, consent: e.target.checked })} className="mt-1" />
            <span>I agree to receive texts/emails about my estimate and understand this form does not confirm an appointment.</span>
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={!valid || submitting} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-blue-700 text-white disabled:opacity-50">
              <Send className="h-4 w-4" /> {submitting ? "Sending…" : "Request Estimate"}
            </button>
            <div className="text-xs text-gray-500 flex items-center gap-2"><Shield className="h-4 w-4"/> Your photos remain private—used only for estimating.</div>
          </div>

          {status.msg && (
            <div className={`text-sm rounded-xl px-4 py-3 ${status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
              {status.msg}
            </div>
          )}

          <div className="text-xs text-gray-500">
            Tip: Replace the GETFORM endpoint in the code with your own (supports file uploads + email notifications). Or ask me to switch to a custom Next.js API with Resend + S3.
          </div>
        </form>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">FAQ</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
            <h4 className="font-semibold">Are you insured?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Yes—fully licensed and insured. Certificates available on request.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
            <h4 className="font-semibold">Do you use soft wash?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Absolutely. We match pressure and detergents to the surface for a safe, spotless clean.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
            <h4 className="font-semibold">How fast can you schedule?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Most jobs happen within 24–48 hours after approval, weather permitting.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-black/5">
            <h4 className="font-semibold">What areas do you serve?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Greater metro area within ~30 miles. Ask about travel for larger jobs.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5">
        <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-extrabold text-lg">Punkett's Pressure Washing</div>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Professional pressure washing for residential & commercial properties.</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> <a href="tel:+19376385948">(937) 638-5948</a></div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> <a href="mailto:plunkettspressurewashing@gmail.com">plunkettspressurewashing@gmail.com</a></div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> Your City, ST</div>
            <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/> Mon–Sat · 8am–6pm</div>
          </div>
          <div className="space-y-2">
            <div className="font-semibold">Quick Links</div>
            <button onClick={() => scrollToId("services")} className="block hover:underline">Services</button>
            <button onClick={() => scrollToId("gallery")} className="block hover:underline">Photos</button>
            <button onClick={() => scrollToId("reviews")} className="block hover:underline">Reviews</button>
            <button onClick={() => scrollToId("estimate")} className="block hover:underline">Free Estimate</button>
          </div>
        </div>
        <div className="text-xs text-center py-4 text-gray-500">© {new Date().getFullYear()} Punkett's Pressure Washing. All rights reserved.</div>
      </footer>

      {/* Mobile CTA */}
      <a href="tel:+19376385948" className="fixed md:hidden bottom-4 right-4 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold bg-blue-700 text-white shadow-lg">
        <Phone className="h-4 w-4"/> Call for Quote
      </a>
    </div>
  );
}
