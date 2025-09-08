import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Star, Award, ShieldCheck, Mail, Phone, Building2, Sparkles, LineChart, Globe, Linkedin, Instagram, MapPin, ChevronRight, X } from "lucide-react";

const tokens = {
  bg: "bg-[#0a0a0a]",
  bgSoft: "bg-[#0f0f0f]",
  text: "text-zinc-100",
  textSoft: "text-zinc-300",
  accent: "#CBA135",
  accentRGB: "203,161,53",
};

const Section = ({ id, kicker, title, children }) => (
  <section id={id} className="relative py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-6">
      {kicker && (
        <div className="mb-3 text-xs uppercase tracking-[0.25em] text-zinc-400">{kicker}</div>
      )}
      {title && (
        <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
          <span className="[text-shadow:0_0_1px_rgba(255,255,255,0.15)]" style={{color: `rgb(${tokens.accentRGB})`}}>— </span>
          <span className="text-zinc-50">{title}</span>
        </h2>
      )}
      {children}
    </div>
  </section>
);

const Tag = ({ children }) => (
  <span className="rounded-full border border-zinc-700/80 px-3 py-1 text-xs text-zinc-300">{children}</span>
);

const CaseStat = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-zinc-400 text-xs tracking-wider uppercase">{label}</span>
    <span className="text-2xl md:text-3xl font-semibold text-zinc-50">{value}</span>
  </div>
);

const Divider = () => <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-zinc-700/60 to-transparent"/>;

export default function LuxuryMarketingPortfolio() {
  const [selectedCase, setSelectedCase] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);

  const nav = [
    { href: "#work", label: "Work" },
    { href: "#services", label: "Services" },
    { href: "#clients", label: "Clients" },
    { href: "#press", label: "Press" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  const caseStudies = [
    {
      sector: "Luxury Hospitality",
      brand: "The Oberon Private Residences — Dubai",
      hero: "https://images.unsplash.com/photo-1596700868884-297594537c35?q=80&w=1600&auto=format&fit=crop",
      summary: "Pre-sale launch for a members‑only waterfront property.",
      tags: ["Pre‑Launch", "Omnichannel", "HNWIs"],
      stats: [
        { label: "ROAS", value: "9.4x" },
        { label: "Cost per SQL", value: "$128" },
        { label: "Time to Sell‑out", value: "11 weeks" },
      ],
      body: "Architected a full‑funnel media mix (Snapchat, Meta, Search, Programmatic DOOH) with UGC‑meets‑editorial creative. Built HNWI lookalikes from 1P CRM and private club partnerships."
    },
    {
      sector: "Fine Jewellery",
      brand: "Maison Valente — KSA",
      hero: "https://images.unsplash.com/photo-1596700868884-297594537c35?q=80&w=1600&auto=format&fit=crop",
      summary: "Drive boutique appointments for a limited Haute Joaillerie drop.",
      tags: ["Lead Gen", "Geo‑fencing", "VIP Concierge"],
      stats: [
        { label: "Appointments", value: "+212%" },
        { label: "Average Order Value", value: "+38%" },
        { label: "CPA", value: "−27%" },
      ],
      body: "Precision geo‑fencing of embassies, private banks, and polo events. Cinematic motion ads split‑tested with handcrafted scripts. Concierge WhatsApp handoff under 5 minutes median."
    },
    {
      sector: "Aesthetic Clinics",
      brand: "Éclat Medical — London",
      hero: "https://images.unsplash.com/photo-1596700868884-297594537c35?q=80&w=1600&auto=format&fit=crop",
      summary: "Scale premium treatments without discounting the brand.",
      tags: ["Demand Gen", "Attribution", "Experimentation"],
      stats: [
        { label: "Monthly Rev.", value: "+161%" },
        { label: "New Patients", value: "+93%" },
        { label: "Retention", value: "+24%" },
      ],
      body: "Staggered always‑on + seasonal spikes. MMM‑informed budget shifts; creative built on status‑signalling cues and scarcity framing."
    },
  ];

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setApiResponse(null);

    const userQuery = `Craft a professional email subject and body for a potential client inquiry based on the following details: Name: ${formState.name}, Email: ${formState.email}, Message: ${formState.message}. The tone should be concise, professional, and forward-looking, mirroring a high-end marketing consultant. The output should be a single block of text containing the subject line followed by the email body.`;
    const apiKey = ""
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{
        parts: [{
          text: userQuery
        }]
      }]
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! Status: ${response.status}. Details: ${errorText}`);
      }

      const result = await response.json();
      const generatedText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      setApiResponse(generatedText || "Failed to generate a response. Please try again.");
    } catch (error) {
      console.error("API call failed:", error);
      setApiResponse(`An error occurred. Please try again later. Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${tokens.bg} ${tokens.text} min-h-screen font-sans antialiased`}>
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/35 bg-black/50 border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="group inline-flex items-center gap-2">
            <Sparkles size={18} style={{color: tokens.accent}}/>
            <span className="text-sm tracking-widest uppercase text-zinc-300 group-hover:text-zinc-100 transition-colors">Ahmed Mohamed</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map(n => (
              <a key={n.href} href={n.href} className="text-sm text-zinc-300 hover:text-zinc-100 transition-colors">{n.label}</a>
            ))}
          </nav>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800/60 transition">
            <Mail size={16}/><span>Enquire</span>
          </a>
        </div>
      </div>

      <header id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full" style={{background:`radial-gradient(closest-side, rgba(${tokens.accentRGB},0.15), transparent)`}}/>
          <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full" style={{background:`radial-gradient(closest-side, rgba(${tokens.accentRGB},0.12), transparent)`}}/>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <motion.h1 initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="font-serif text-4xl md:text-6xl leading-[1.05]">
              Luxury Marketing Manager for <span style={{color: tokens.accent}}>Elite</span> Brands
            </motion.h1>
            <p className="mt-6 max-w-2xl text-lg text-zinc-300">
              I plan, buy, and scale performance for high‑end hospitality, fine jewellery, clinics, and real estate across MENA & Europe. Discreet. Metric‑obsessed. Brand‑safe.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Tag>Media Buying (Snap/Meta/Google/Programmatic)</Tag>
              <Tag>HNWI Targeting</Tag>
              <Tag>MMM + Incrementality</Tag>
              <Tag>Luxury‑grade Creative</Tag>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-3 text-zinc-900 hover:opacity-90 transition font-medium">View Work <ArrowUpRight size={18}/></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-3 text-zinc-100 hover:bg-zinc-800/50 transition">Book a Confidential Call</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 max-w-2xl">
              <CaseStat label="Managed Ad Spend" value="$12.7M"/>
              <CaseStat label="Average ROAS (last 12m)" value="6.3x"/>
              <CaseStat label="Markets" value="12"/>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-zinc-800 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
              <img alt="Luxury texture" src="https://images.unsplash.com/photo-1551279899-1031b100aa15?q=80&w=1600&auto=format&fit=crop" className="h-full w-full object-cover opacity-90"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"/>
              <div className="absolute bottom-0 p-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-xs ring-1 ring-white/10">
                  <ShieldCheck size={14} style={{color: tokens.accent}}/>
                  <span>NDA‑friendly case studies available on request</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Section id="work" kicker="Selected Work" title="Proven impact without diluting the brand">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <motion.article
              key={i}
              onClick={() => setSelectedCase(c)}
              initial={{opacity:0, y:16}}
              whileInView={{opacity:1, y:0}}
              viewport={{ once: true }}
              transition={{duration:0.6, delay:i*0.05}}
              className="group overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/40 to-zinc-900/10 hover:from-zinc-900/60 hover:to-zinc-900/30 transition cursor-pointer">
              <div className="relative">
                <img src={c.hero} alt={c.brand} className="aspect-[16/10] w-full object-cover opacity-95"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-xs ring-1 ring-white/10">
                  <Star size={14} style={{color: tokens.accent}}/> <span className="text-zinc-200">{c.sector}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-zinc-50">{c.brand}</h3>
                <p className="mt-2 text-sm text-zinc-300">{c.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.tags.map((t, idx) => <Tag key={idx}>{t}</Tag>)}
                </div>
                <Divider/>
                <div className="grid grid-cols-3 gap-4">
                  {c.stats.map((s, idx) => <CaseStat key={idx} label={s.label} value={s.value}/>) }
                </div>
                <p className="mt-5 text-sm text-zinc-300">{c.body}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-white">Request full breakdown <ChevronRight size={16}/></a>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedCase(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSelectedCase(null)} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-serif text-zinc-50">{selectedCase.brand}</h3>
            <p className="mt-2 text-sm text-zinc-400">{selectedCase.sector}</p>
            <Divider />
            <div className="grid grid-cols-3 gap-4">
              {selectedCase.stats.map((s, idx) => <CaseStat key={idx} label={s.label} value={s.value} />)}
            </div>
            <Divider />
            <p className="mt-4 text-zinc-300 leading-relaxed">{selectedCase.body}</p>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-3 text-zinc-100 hover:bg-zinc-800/50 transition">Book a Confidential Call</a>
          </motion.div>
        </div>
      )}

      <Section id="services" kicker="Capabilities" title="A full‑funnel, boutique approach">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: <LineChart/>,
              title: "Media Strategy & Buying",
              points: [
                "Snapchat, Meta, Google, YouTube, Programmatic (DV360)",
                "Audience science: HNWI signals, private lists, geo‑fencing",
                "Budget pacing, MMM guidance, incrementality testing"
              ]
            },
            {
              icon: <Sparkles/>,
              title: "Luxury Creative & Landing Systems",
              points: [
                "UGC‑meets‑editorial creative with tasteful motion",
                "High‑end landing experiences with social proof",
                "CRO: scarcity & exclusivity framing without discounting"
              ]
            },
            {
              icon: <ShieldCheck/>,
              title: "Governance & Discretion",
              points: [
                "NDA‑compliant reporting and approvals",
                "Brand safety, platform policy stewardship",
                "VIP concierge lead handling (WhatsApp/CRM)"
              ]
            }
          ].map((s, i) => (
            <div key={i} className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/20">
              <div className="mb-4 inline-flex items-center justify-center rounded-2xl border border-zinc-700/70 p-3" style={{boxShadow:"inset 0 0 0 1px rgba(255,255,255,0.04)"}}>
                {s.icon}
              </div>
              <h3 className="text-xl text-zinc-50">{s.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300 list-disc list-inside">
                {s.points.map((p, idx) => <li key={idx}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="clients" kicker="Selected Clients" title="Trusted by discreet, high‑growth brands">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center">
          {["Korinthia", "Valente", "Echelon", "Éclat", "Aureum", "Zephyr"].map((c, i) => (
            <div key={i} className="flex items-center justify-center rounded-2xl border border-zinc-800 p-6 bg-zinc-900/10">
              <span className="text-xl font-serif text-zinc-300">{c}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-400">Full roster available privately. Many engagements are under strict NDA.</p>
      </Section>

      <Section id="press" kicker="Press & Recognitions" title="Selected mentions & accolades">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { outlet: "Gulf Business", line: "Driving HNWI demand without discounting", year: "2024" },
            { outlet: "Campaign ME", line: "Snapchat as a luxury performance channel", year: "2025" },
            { outlet: "Luxury Briefing", line: "Precision media for private‑member launches", year: "2023" },
          ].map((p, i) => (
            <div key={i} className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <Award style={{color: tokens.accent}}/>
                <div>
                  <div className="text-zinc-200">{p.outlet}</div>
                  <div className="text-sm text-zinc-400">{p.line} · {p.year}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" kicker="About" title="Ahmed Mohamed">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7">
            <p className="text-lg text-zinc-300">I’m a performance‑driven marketing manager specialising in luxury and premium categories. My edge: rigorous testing, brand‑safe creative, and a concierge‑level experience for stakeholders.</p>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-300">
              <li className="flex items-center gap-2"><Globe size={16}/> Operate across MENA & Europe</li>
              <li className="flex items-center gap-2"><Building2 size={16}/> In‑house + agency background</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16}/> Platform policy savvy</li>
              <li className="flex items-center gap-2"><LineChart size={16}/> Forecasting, MMM, lift tests</li>
            </ul>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/20">
              <div className="text-sm text-zinc-400">Core Channels</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Snapchat Ads","Meta Ads","Google Ads","YouTube","DV360","TikTok (select)"] .map((t,i)=> <Tag key={i}>{t}</Tag>)}
              </div>
              <Divider/>
              <div className="text-sm text-zinc-400">Tooling</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["GA4","Looker Studio","Attribution","HubSpot","Salesforce","AppsFlyer","Branch"] .map((t,i)=> <Tag key={i}>{t}</Tag>)}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" kicker="Enquiries" title="Request a confidential consultation">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7">
            <form onSubmit={handleFormSubmit} className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/20">
              <div className="grid grid-cols-1 gap-4">
                <label className="text-sm">
                  <span className="text-zinc-300">Name</span>
                  <input required name="name" value={formState.name} onChange={(e) => setFormState({...formState, name: e.target.value})} className="mt-1 w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[rgba(203,161,53,0.35)]" placeholder="Your name"/>
                </label>
                <label className="text-sm">
                  <span className="text-zinc-300">Email</span>
                  <input required type="email" name="email" value={formState.email} onChange={(e) => setFormState({...formState, email: e.target.value})} className="mt-1 w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[rgba(203,161,53,0.35)]" placeholder="you@company.com"/>
                </label>
                <label className="text-sm">
                  <span className="text-zinc-300">Message</span>
                  <textarea name="message" rows={5} value={formState.message} onChange={(e) => setFormState({...formState, message: e.target.value})} className="mt-1 w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[rgba(203,161,53,0.35)]" placeholder="Share your goals, timelines, and discretion level."/>
                </label>
                <button type="submit" disabled={loading} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 py-3 text-zinc-900 hover:opacity-90 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading ? 'Sending...' : 'Generate and Send Secure Enquiry'}
                </button>
                <p className="text-xs text-zinc-500">By submitting, you agree to be contacted. NDAs can be executed before sharing sensitive details.</p>
              </div>
            </form>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-3xl border border-zinc-800 p-6 bg-zinc-900/10 h-full">
              <h3 className="text-lg font-medium text-zinc-100">Contact Details</h3>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-zinc-300"><MapPin size={18}/> Cairo · Dubai · London</div>
                <div className="flex items-center gap-3 text-zinc-300"><Mail size={18}/> ahmed@luxemarketing.eg</div>
                <div className="flex items-center gap-3 text-zinc-300"><Phone size={18}/> +20 (0)111 000 0000</div>
              </div>
              <Divider/>
              <h3 className="text-lg font-medium text-zinc-100">Socials</h3>
              <div className="mt-4 flex items-center gap-4">
                <a href="#" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white"><Linkedin size={18}/> LinkedIn</a>
                <a href="#" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white"><Instagram size={18}/> Instagram</a>
              </div>
               <div className="mt-4 flex items-center gap-2 text-zinc-300 hover:text-white"><Globe size={16}/> Signal / Telegram on request</div>
            </div>
            {apiResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-8 p-6 rounded-3xl border border-zinc-700 bg-zinc-900/50"
              >
                <div className="text-sm uppercase tracking-wider text-zinc-400 mb-2">Generated Email Draft:</div>
                <pre className="whitespace-pre-wrap text-zinc-300 text-sm">{apiResponse}</pre>
                <p className="mt-4 text-xs text-zinc-500">This draft is for your convenience. You can copy and paste it into your preferred email client.</p>
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      <footer className="border-t border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-zinc-400 text-center md:text-left">
              © {new Date().getFullYear()} Ahmed Mohamed · Discretion & Results, Delivered.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Linkedin size={18}/></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram size={18}/></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
