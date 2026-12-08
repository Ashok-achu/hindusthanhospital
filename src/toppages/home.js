import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaHeartbeat, FaStethoscope, FaBaby, FaBone,
  FaCalendarAlt, FaUser, FaArrowRight, FaUserMd,
  FaAmbulance, FaMicroscope, FaHandHoldingHeart,
  FaBrain, FaLungs, FaProcedures, FaTooth,
  FaBed, FaTint, FaShieldAlt, FaTrophy,
  FaMedal, FaStar, FaCheckCircle, FaHospital,
  FaPills, FaWheelchair, FaPhoneAlt, FaEnvelope,
  FaChevronDown, FaChevronLeft, FaChevronRight,
  FaGem, FaCrown, FaAward, FaShoePrints,
  FaNotesMedical, FaHandHoldingMedical, FaRibbon,
  FaMale, FaFemale
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import doctorTeams from "../assets/Final/DSC03825.jpg";

import hero3 from "../assets/set1/hero3.png";
import icuImg from "../assets/set1/Icu_.jpg";
import why1 from "../assets/set1/NICU PHOTOTHERAPY.jpg";
import why2 from "../assets/set1/Radiology_(1).jpg";
import why3 from "../assets/set1/Radiology_(2).jpg";
import why4 from "../assets/set1/Icu_.jpg";
import doctorteam from "../assets/set1/doctor_team.png"
import healthcare from "../assets/hospital/1920_1080 Green removed.jpg";
import news1 from "../assets/set1/news1.jpg";
import news2 from "../assets/set1/news2.png";
import news3 from "../assets/set1/news3.jpg";
import hero1 from "../assets/set1/hero1.png";
import hero2 from "../assets/set1/hero2.png";
import hero4 from "../assets/set1/hero4.png";
import hero2Mobile from "../assets/set1/heromobile2.png";
import hero3Mobile from "../assets/set1/heromobile3.png";
import hero4Mobile from "../assets/set1/heromobile4.png";



/* ════════════════════════════════════════════════════════════
   DESIGN TOKENS (see global <style> block at the bottom for the
   CSS variables + @font-face imports these classes rely on)

   Ink      #0B1220  — primary text / dark section backgrounds
   Paper    #F8FAFC  — page background
   Wine     #9D174D → #E11D48 — primary accent / CTAs
   Teal     #0F766E  — trust / secondary accent
   Amber    #D97706  — tertiary accent, used sparingly (tier gold)
   Mist     #EEF2F6  — alternating section background

   Signature motif: a slow-drawing "vital pulse" (ECG) line used as
   a section divider and hero flourish — it's the one recurring,
   ownable element that ties every section back to "we watch over
   you," rather than a generic gradient blob.
═══════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   Animated Counter Hook
───────────────────────────────────────── */
function useCounter(target, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, shouldStart]);
  return count;
}

/* ─────────────────────────────────────────
   Signature element — Vital Pulse Divider
   A slow, looping ECG trace used between
   sections instead of a generic rule/blob.
───────────────────────────────────────── */
function PulseDivider({ tone = "light", className = "" }) {
  const stroke = tone === "light" ? "rgba(15,23,42,0.14)" : "rgba(255,255,255,0.14)";
  const accent = tone === "light" ? "#B61B1F" : "#D65A5A";
  return (
    <div className={`relative mx-auto h-8 w-full max-w-5xl overflow-hidden sm:h-10 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="h-full w-full">
        <path d="M0 30 H420 L455 30 L470 8 L490 52 L510 20 L525 30 H1200"
          fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M0 30 H420 L455 30 L470 8 L490 52 L510 20 L525 30 H1200"
          fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round"
          className="pulse-trace" />
      </svg>
    </div>
  );
}


/* ─────────────────────────────────────────
   Section Eyebrow — encodes "what kind of
   claim this section is making" (a fact,
   a promise, a proof point), not decoration.
   The short lead-line is always gold — a
   quiet "gilded seal" signature that recurs
   on every section regardless of tone.
───────────────────────────────────────── */
function Eyebrow({ children, tone = "wine" }) {
  const tones = {
    wine: "text-[#B61B1F]",
    teal: "text-[#0F2C6A]",
    light: "text-[#F3AEAE]",
  };
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="h-px w-8 sm:w-10 bg-[#C9962B]" />
      <span className={`font-display text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] sm:tracking-[0.32em] ${tones[tone]}`}>
        {children}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────
   Magnetic premium button
───────────────────────────────────────── */
function MagneticButton({ children, variant = "primary", className = "", ...props }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
    setPos({ x, y });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  const variants = {
    primary: "btn-wine text-white",
    ghost: "border border-white/25 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20",
    dark: "bg-ink text-white hover:bg-black",
    outline: "border-2 border-ink/10 bg-white text-ink hover:border-[#F3AEAE] hover:text-[#B61B1F]",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-tight shadow-lg transition-colors duration-300 sm:px-7 sm:py-3.5 sm:text-base ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/* ─────────────────────────────────────────
   Stat Card
───────────────────────────────────────── */
/* ─────────────────────────────────────────
   Stat Card — mirrors the "vital pulse" motif
   at card scale instead of a generic glass panel
───────────────────────────────────────── */
function StatCard({ icon, value, suffix, label, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCounter(value, 1800, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col items-center overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5 text-center text-white transition-colors duration-400 hover:border-[#C9962B]/40 sm:rounded-[1.5rem] sm:p-7"
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-base text-[#F3AEAE] transition-colors duration-400 group-hover:border-[#C9962B]/50 group-hover:text-[#EFDFB0] sm:h-12 sm:w-12 sm:text-lg">
        {icon}
      </div>

      <div className="font-display text-[clamp(1.6rem,6vw,2.6rem)] font-extrabold leading-none tracking-tight">
        {count.toLocaleString("en-IN")}<span className="ml-0.5 text-[#EFDFB0]">{suffix}</span>
      </div>

      {/* mini pulse trace — same signature line as PulseDivider, at card scale */}
      <svg viewBox="0 0 200 24" preserveAspectRatio="none" className="my-3 h-4 w-24" aria-hidden="true">
        <path d="M0 12 H72 L78 12 L82 3 L88 21 L94 8 L98 12 H200"
          fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <path d="M0 12 H72 L78 12 L82 3 L88 21 L94 8 L98 12 H200"
          fill="none" stroke="#B61B1F" strokeWidth="1.75" strokeLinecap="round"
          className="pulse-trace" style={{ animationDelay: `${delay}s` }} />
      </svg>

      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60 sm:text-sm sm:tracking-[0.2em]">
        {label}
      </p>
    </motion.div>
  );
}
/* ─────────────────────────────────────────
   Departments data (unchanged)
───────────────────────────────────────── */
const DEPARTMENTS = [
  { name: "Anaesthesiology", slug: "anaesthesiology", icon: <FaUserMd />, color: "#38BDF8", desc: "Perioperative care and pain management" },
  { name: "Cardiology", slug: "cardiology", icon: <FaHeartbeat />, color: "#FF4D5A", desc: "Advanced cardiac care and interventions" },
  { name: "Diabetology & General Medicine", slug: "diabetology-general-medicine", icon: <FaStethoscope />, color: "#FB923C", desc: "Diabetes and internal medicine specialists" },
  { name: "Emergency Care", slug: "emergency-care", icon: <FaAmbulance />, color: "#F43F5E", desc: "24/7 emergency and trauma services" },
  { name: "ENT & Head and Neck Surgery", slug: "ent", icon: <FaUserMd />, color: "#2DD4BF", desc: "Expert ENT and head-neck surgical care" },
  { name: "Neuroscience", slug: "neuro", icon: <FaBrain />, color: "#A78BFA", desc: "Neuro Surgery & Neurology divisions" },
  { name: "General & Laparoscopic Surgery", slug: "general-surgery", icon: <FaStethoscope />, color: "#60A5FA", desc: "Minimally invasive and general surgery" },
  { name: "Gastroenterology", slug: "gastroenterology", icon: <FaUserMd />, color: "#FBBF24", desc: "Digestive and gastrointestinal care" },
  { name: "Intensive Care Unit", slug: "icu", icon: <FaHandHoldingHeart />, color: "#22D3EE", desc: "Critical care and intensive monitoring" },
  { name: "Nephrology", slug: "nephrology", icon: <FaUserMd />, color: "#34D399", desc: "Kidney disease and renal care" },
  { name: "Obstetrics & Gynaecology", slug: "obgyn", icon: <FaBaby />, color: "#F472B6", desc: "Women's health and maternity care" },
  { name: "Orthopaedics", slug: "orthopaedics", icon: <FaBone />, color: "#FACC15", desc: "Bone, joint and trauma specialists" },
  { name: "Neonatology & Paediatrics", slug: "neonatology-paediatrics", icon: <FaBaby />, color: "#FDE047", desc: "Comprehensive child and newborn care" },
  { name: "Paediatric Surgery", slug: "paediatric-surgery", icon: <FaUserMd />, color: "#FB7185", desc: "Specialized surgical care for children" },
  { name: "Pulmonology", slug: "pulmonology", icon: <FaLungs />, color: "#818CF8", desc: "Respiratory and lung disease treatment" },
  { name: "Radiology", slug: "radiology", icon: <FaMicroscope />, color: "#C084FC", desc: "Advanced diagnostic imaging services" },
  { name: "Physical Medicine & Rehabilitation", slug: "rehab", icon: <FaWheelchair />, color: "#4ADE80", desc: "Physiotherapy and rehabilitation services" },
  { name: "Urology", slug: "urology", icon: <FaProcedures />, color: "#F59E0B", desc: "Urinary tract and urological treatments" },
];

// Mapping of department slug to custom image (if any)
const DEPT_IMAGE_MAP = {
  icu: icuImg,
};

const PAGE_SIZE = 9;

/* ════════════════════════════════════════
   SEO CONFIG
   Central place for title/description/canonical
   so every value used in <Helmet> and JSON-LD
   below stays in sync.
════════════════════════════════════════ */
const SITE_URL = "https://www.hindusthan.net";
const PAGE_URL = `${SITE_URL}/`;
const OG_IMAGE = new URL(hero3, `${SITE_URL}/`).toString();

const SEO_TITLE =
  "Hindusthan Hospital, Coimbatore | Multi-Speciality Hospital & 24/7 Emergency Care";
const SEO_DESCRIPTION =
  "Hindusthan Hospital, Coimbatore is a NABH-accredited multi-speciality hospital with 45+ specialist doctors across 21 departments, 200 + beds, 24/7 emergency and trauma care, ICU, robotic surgery and advanced diagnostics. Book an appointment online today.";
const SEO_KEYWORDS =
  "Hindusthan Hospital Coimbatore, multi speciality hospital Coimbatore, best hospital in Coimbatore, 24/7 emergency care, NABH accredited hospital, cardiology Coimbatore, orthopaedic hospital Coimbatore, ICU Coimbatore, robotic surgery Coimbatore, health checkup packages";

/* Hospital / MedicalOrganization structured data — tells search engines
   who we are, where we are, how to contact us, and what specialities
   we offer, enabling rich results (knowledge panel, sitelinks search box). */
const HOSPITAL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "name": "Hindusthan Hospital",
  "url": SITE_URL,
  "logo": `${SITE_URL}/logo.png`,
  "image": OG_IMAGE,
  "description": SEO_DESCRIPTION,
  "telephone": "+91-422-4327777",
  "email": "info@hindusthanhospital.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "addressCountry": "IN",
  },
  "medicalSpecialty": DEPARTMENTS.map((d) => d.name),
  "availableService": DEPARTMENTS.map((d) => ({
    "@type": "MedicalProcedure",
    "name": d.name,
    "description": d.desc,
  })),
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "150",
  },
  "sameAs": [],
};

/* Breadcrumb for the homepage (single-level, but keeps the schema
   consistent with inner pages that will extend this list). */
const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": PAGE_URL,
    },
  ],
};

/* ─────────────────────────────────────────
   Foot Lab Packages data (mirrors MHC.js)
───────────────────────────────────────── */
const FOOT_LAB_PACKAGES = [
  {
    title: "Foot Lab Package 1", tests: "3 Tests", price: "₹3,000",
    icon: <FaShoePrints />, color: "from-rose-500 to-pink-600", accent: "#E11D48",
    features: [
      "Biothesiometer Test",
      "ABI / TBI Doppler Test",
      "Fundus Scan"
    ],
  },
  {
    title: "Foot Lab Package 2", tests: "4 Tests", price: "₹5,000",
    icon: <FaNotesMedical />, color: "from-orange-500 to-amber-600", accent: "#EA580C",
    features: [
      "Biothesiometer Test",
      "ABI / TBI Doppler Test",
      "Fundus Scan",
      "Podia Scan"
    ],
  },
  {
    title: "Foot Lab Package 3", tests: "7 Tests", price: "₹7,500",
    icon: <FaHandHoldingMedical />, color: "from-emerald-500 to-teal-600", accent: "#059669",
    features: [
      "Biothesiometer Test",
      "ABI / TBI Doppler Test",
      "Fundus Scan",
      "Pedia Scan",
      "Cardiac Autonomic Neuropathy Test",
      "Medical Pedicure",
      "Neurostimulation"
    ],
  },
];

const MHC_PACKAGES = [
  { title: "Silver", tests: "40 Tests", price: "₹1,500", icon: <FaShieldAlt />, color: "from-slate-500 to-slate-700", accent: "#475569", features: ["Blood Grouping & Rh Typing", "RBS (Random Blood Sugar)", "Complete Blood Count", "LDL Cholesterol", "Serum Creatinine", "Total Cholesterol", "Triglycerides", "Urine Complete Analysis", "ECG", "Physician Consultation"] },
  { title: "Gold", tests: "56 Tests", price: "₹2,750", icon: <FaCrown />, color: "from-amber-400 to-yellow-600", accent: "#D97706", features: ["FBS", "PPBS", "Blood Urea", "Complete Blood Count", "Liver Function Test", "Lipid Profile", "Serum Creatinine", "TSH", "Urine Complete Analysis", "Chest PA", "ECG", "Physician Consultation"] },
  { title: "Platinum", tests: "45 Tests", price: "₹4,500", icon: <FaAward />, color: "from-blue-500 to-indigo-600", accent: "#2563EB", features: ["FBS", "PPBS", "HbA1c", "Liver Function Test", "Lipid Profile", "Renal Function Test", "TSH", "CBC", "Chest PA", "USG Abdomen", "ECG", "ECHO + Reporting"] },
  { title: "Diamond", tests: "65 Tests", price: "₹7,500", icon: <FaGem />, color: "from-cyan-500 to-blue-700", accent: "#0891B2", features: ["FBS", "PPBS", "Blood Grouping & Rh Typing", "CBC", "HbA1c", "Liver Profile", "Lipid Profile", "PSA (Total)", "Renal Function Test", "Serum Uric Acid", "Thyroid Profile (T3, T4, TSH)", "Urine Complete Analysis"] },
];

const CANCER_SCREENING_PACKAGES = [
  {
    title: "Premium Package Men",
    tests: "4 Tests",
    price: "₹2,000",
    originalPrice: "₹4,000",
    icon: <FaMale />,
    color: "from-indigo-500 to-blue-700",
    accent: "#4F46E5",
    features: [
      "PSA (Prostate-Specific Antigen)",
      "CHEST X-RAY",
      "ULTRASOUND SCAN (Abdomen)",
      "CA125 (MUC 16)",
      "Screening for Prostate, Lung, Colon, Skin, Mouth, Testicular & Thyroid Cancer",
      "Consultation by General Surgeon"
    ],
  },
  {
    title: "Premium Package Women",
    tests: "5 Tests",
    price: "₹3,500",
    originalPrice: "₹5,500",
    icon: <FaFemale />,
    color: "from-pink-500 to-rose-600",
    accent: "#DB2777",
    features: [
      "CA(125)",
      "PAP SMEAR",
      "X-RAY (CHEST)",
      "BREAST SCAN (Ultrasound)",
      "ULTRASOUND SCAN (Abdomen)",
      "Screening for Cervix, Mouth, Breast, Lung, Colon, Skin & Thyroid Cancer",
      "Consultation by General Surgeon / Gynecologist"
    ],
  },
  {
    title: "Optional Package (Men 50+ Yrs)",
    tests: "2 Tests",
    price: "₹650",
    originalPrice: "₹1,500",
    icon: <FaUserMd />,
    color: "from-amber-500 to-orange-600",
    accent: "#D97706",
    features: [
      "UROFLOW",
      "RESIDUAL URINE",
      "Recommended for Men Above 50 Years",
      "Consultation by Urologist"
    ],
  },
  {
    title: "Special Lung Cancer Package",
    tests: "2 Tests",
    price: "₹3,000",
    originalPrice: "₹5,000",
    icon: <FaLungs />,
    color: "from-teal-500 to-cyan-600",
    accent: "#0D9488",
    features: [
      "LDCT (Low-Dose CT)",
      "CO Monitor",
      "For Men & Women",
      "Consultation by Pulmonologist"
    ],
  },
];

const HEALTH_PACKAGE_TABS = [
  {
    id: "mhc",
    label: "MHC Packages",
    icon: <FaStethoscope className="text-sm shrink-0" />,
    activeClass: "bg-gradient-to-r from-[#B61B1F] to-[#7A1216] text-white shadow-lg",
    idleClass: "text-slate-600 hover:text-[#B61B1F]",
  },
  {
    id: "footlab",
    label: "Foot Lab Packages",
    icon: <FaShoePrints className="text-sm shrink-0" />,
    activeClass: "bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-lg",
    idleClass: "text-slate-600 hover:text-rose-600",
  },
  {
    id: "cancerscreening",
    label: "Cancer Screening",
    icon: <FaRibbon className="text-sm shrink-0" />,
    activeClass: "bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-lg",
    idleClass: "text-slate-600 hover:text-purple-600",
  },
];

function HomeHealthPackagesSection({ navigate }) {
  const [activeTab, setActiveTab] = useState("mhc");
  const packages =
    activeTab === "mhc"
      ? MHC_PACKAGES
      : activeTab === "cancerscreening"
        ? CANCER_SCREENING_PACKAGES
        : FOOT_LAB_PACKAGES;

  return (
    <section className="relative overflow-hidden bg-mist py-12 sm:py-24 lg:py-32">
      <div className="absolute inset-0 opacity-80"
        style={{ backgroundImage: "radial-gradient(circle at top left, rgba(182,27,31,0.10), transparent 32%), radial-gradient(circle at bottom right, rgba(15,44,106,0.10), transparent 35%)" }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-[clamp(1.6rem,6vw,3rem)]">
            Health <span className="text-[#B61B1F]">Packages</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-slate-600 sm:mt-4 sm:text-lg sm:leading-7">
            Choose a package that fits your wellness goals and enjoy a smoother, smarter preventive care experience.
          </p>

          {/* Tab switcher: full-width pill on mobile, inline on desktop */}
          <div className="mt-5 flex w-full flex-wrap sm:flex-nowrap rounded-2xl bg-white p-1 shadow-md border border-slate-200 sm:mt-8 sm:inline-flex sm:w-auto sm:p-1.5">
            {HEALTH_PACKAGE_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all duration-300 sm:flex-none sm:px-6 sm:py-2.5 sm:text-sm ${
                  activeTab === tab.id ? tab.activeClass : tab.idleClass
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Mobile: horizontal snap-scroll carousel */}
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
            {packages.map((pkg, i) => (
              <div
                key={i}
                onClick={() => navigate("/facilities/mhc")}
                className="snap-center shrink-0 w-[80vw] max-w-[300px] flex flex-col overflow-hidden rounded-2xl border shadow-md cursor-pointer active:scale-[0.98] transition-transform"
                style={{
                  background: `linear-gradient(180deg, ${pkg.accent}12 0%, #FFFFFF 38%)`,
                  borderColor: `${pkg.accent}35`,
                }}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${pkg.color}`} />
                <div className="p-4 flex items-center gap-3 border-b" style={{ borderColor: `${pkg.accent}1A` }}>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pkg.color} text-base text-white`}
                    style={{ boxShadow: `0 8px 18px -6px ${pkg.accent}75` }}
                  >
                    {pkg.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-ink truncate">{pkg.title}</h3>
                    <div className="flex items-center gap-1.5">
                      {pkg.originalPrice && (
                        <span className="text-slate-400 line-through text-xs font-medium">{pkg.originalPrice}</span>
                      )}
                      <span className="font-extrabold text-sm" style={{ color: pkg.accent }}>{pkg.price}</span>
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                    style={{ background: `${pkg.accent}18`, color: pkg.accent, border: `1px solid ${pkg.accent}30` }}
                  >
                    {pkg.tests}
                  </span>
                </div>
                <ul className="px-4 py-3 space-y-1.5 flex-1">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-700">
                      <span
                        className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: `${pkg.accent}1C`, color: pkg.accent }}
                      >
                        <FaCheckCircle className="text-[8px]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-3 border-t" style={{ borderColor: `${pkg.accent}1A` }}>
                  <button
                    className={`w-full rounded-xl bg-gradient-to-r ${pkg.color} py-2.5 text-xs font-bold text-white shadow active:opacity-80`}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Swipe hint — mobile only */}
          <p className="mt-2 text-center text-[11px] text-slate-400 md:hidden">
            ← Swipe to explore packages →
          </p>

          {/* Desktop grid */}
          <div className={`hidden md:grid gap-5 sm:gap-6 ${packages.length === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4"}`}>
            {packages.map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => navigate("/facilities/mhc")}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border p-5 transition-all duration-400 sm:rounded-[1.75rem] sm:p-7"
                style={{
                  background: `linear-gradient(180deg, ${pkg.accent}12 0%, #FFFFFF 36%)`,
                  borderColor: `${pkg.accent}35`,
                  boxShadow: `0 22px 55px -28px ${pkg.accent}55`,
                }}
              >
                <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${pkg.color}`} />
                <div className="mt-5 flex items-center justify-between gap-2 sm:mt-6">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${pkg.color} text-lg text-white transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12 sm:text-xl`}
                    style={{ boxShadow: `0 10px 24px -6px ${pkg.accent}75` }}
                  >
                    {pkg.icon}
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold"
                    style={{ background: `${pkg.accent}18`, color: pkg.accent, border: `1px solid ${pkg.accent}30` }}
                  >
                    {pkg.tests}
                  </span>
                </div>
                <div className="mt-4 sm:mt-5">
                  <h3 className="font-display text-xl font-bold text-ink transition-colors sm:text-2xl">{pkg.title}</h3>
                  <div className="mt-1.5 flex items-center gap-2">
                    {pkg.originalPrice && (
                      <span className="text-slate-400 line-through text-base font-semibold">{pkg.originalPrice}</span>
                    )}
                    <span className="font-display text-xl font-extrabold sm:text-2xl" style={{ color: pkg.accent }}>{pkg.price}</span>
                  </div>
                </div>
                <ul className="scrollbar-thin scrollbar-thumb-rose-200 scrollbar-track-transparent mt-5 max-h-44 flex-1 space-y-2 overflow-y-auto pr-2 sm:mt-6 sm:max-h-48">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span
                        className="mt-0.5 flex h-4 w-4 min-h-4 min-w-4 items-center justify-center rounded-full"
                        style={{ background: `${pkg.accent}1C`, color: pkg.accent }}
                      >
                        <FaCheckCircle className="text-[10px]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-6 w-full rounded-xl bg-gradient-to-r ${pkg.color} py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:mt-8`}
                >
                  Book Appointment
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 flex justify-center sm:mt-12">
          <Link to="/facilities/mhc" className="w-full sm:w-auto">
            <MagneticButton variant="primary" className="w-full justify-center sm:w-auto">
              View All Packages <FaArrowRight className="text-sm" />
            </MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  );
}


/* ════════════════════════════════════════
   HOME PAGE
════════════════════════════════════════ */
export default function Home() {
  const navigate = useNavigate();

  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    gender: "",
    department: "",
    doctor: "",
    date: "",
    message: ""
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookingChange = (e) => {
    setBookingForm({ ...bookingForm, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone) {
      alert("Please fill in required fields (Name and Phone Number)");
      return;
    }

    const message = `*Appointment Request (Home Page)*
👤 *Name*: ${bookingForm.name}
📱 *Phone*: ${bookingForm.phone}
📧 *Email*: ${bookingForm.email || "N/A"}
🎂 *Age*: ${bookingForm.age || "N/A"} | 🚻 *Gender*: ${bookingForm.gender || "N/A"}
🏥 *Department*: ${bookingForm.department || "General"}
👨‍⚕️ *Doctor*: ${bookingForm.doctor || "Any Available"}
📅 *Preferred Date*: ${bookingForm.date || "N/A"}
💬 *Symptoms/Notes*: ${bookingForm.message || "None"}`;

    window.open(`https://wa.me/919994159010?text=${encodeURIComponent(message)}`, "_blank");
    setBookingSuccess(true);
    setBookingForm({
      name: "", phone: "", email: "", age: "", gender: "", department: "", doctor: "", date: "",  message: ""
    });
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  const [specPage, setSpecPage] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [hoveredFacility, setHoveredFacility] = useState(null);
  const totalPages = Math.ceil(DEPARTMENTS.length / PAGE_SIZE);
  const currentDepts = DEPARTMENTS.slice(specPage * PAGE_SIZE, specPage * PAGE_SIZE + PAGE_SIZE);

  const heroSliderRef = useRef(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const desktopImages = [
    hero2,
    hero3,
    hero4,
  ];

  const mobileImages = [
    hero2Mobile,
    hero3Mobile,
    hero4Mobile,
  ];

  const heroImages = isMobile ? mobileImages : desktopImages;

  const heroSliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1000,
    fade: true,
    pauseOnHover: false,
    beforeChange: (_, next) => setHeroSlide(next),
  };

  return (
    <div className="relative overflow-x-hidden bg-paper font-body text-ink">

      {/* ════════ SEO — <head> tags & structured data ════════ */}
      <Helmet>
        {/* Primary meta tags */}
        <title>{SEO_TITLE}</title>
        <meta name="title" content={SEO_TITLE} />
        <meta name="description" content={SEO_DESCRIPTION} />
        <meta name="keywords" content={SEO_KEYWORDS} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="author" content="Hindusthan Hospital" />
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Coimbatore" />
        <link rel="canonical" href={PAGE_URL} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Hindusthan Hospital" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={PAGE_URL} />
        <meta name="twitter:title" content={SEO_TITLE} />
        <meta name="twitter:description" content={SEO_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        {/* Structured data (JSON-LD) */}
        <script type="application/ld+json">{JSON.stringify(HOSPITAL_SCHEMA)}</script>
        <script type="application/ld+json">{JSON.stringify(BREADCRUMB_SCHEMA)}</script>
      </Helmet>

      {/* ── GLOBAL AMBIENT FIELD ── */}
      <div className="fixed inset-0 -z-20 pointer-events-none">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#F3AEAE]/40 blur-[160px]" />
        <div className="absolute top-[40%] -right-60 h-[700px] w-[700px] rounded-full bg-[#A6C1EE]/40 blur-[180px]" />
        <div className="absolute bottom-0 left-[30%] h-[500px] w-[500px] rounded-full bg-[#EFDFB0]/30 blur-[150px]" />
      </div>

      {/* ════════ HERO ════════ */}
      {/* ════════ HERO ════════ */}
      {/* ════════ HERO ════════ */}
      {/* ════════ HERO ════════ */}
      <section className="relative w-full overflow-hidden">
        <div
          className="
    relative
    w-full
    h-[280px]
    sm:h-[360px]
    md:aspect-[1920/700]
    md:h-auto
  "
        >
          <Slider ref={heroSliderRef} {...heroSliderSettings} className="hero-slider absolute inset-0 h-full w-full">
            {heroImages.map((img, i) => (
              <div key={i} className="hero-slide-wrap outline-none">
                <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#EAF2FB] to-[#F8FAFC]">
                  <img
                    src={img}
                    alt={`Hindusthan Hospital Coimbatore — multi-speciality care and 24/7 emergency services, slide ${i + 1} of ${heroImages.length}`}
                    className="w-full h-full object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchpriority={i === 0 ? "high" : "auto"}
                  />
                </div>
              </div>
            ))}
          </Slider>

          {/* SEO — real H1 for the page. Kept visually unobtrusive (small,
      bottom-left, on the existing dark gradient) so it doesn't fight
      the hero imagery, but it is genuinely present in the DOM for
      search engines and screen readers, not display:none. */}


          {/* edge fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A1B33]/40 to-transparent sm:h-24" />

          {/* prev / next */}
          <div className="absolute right-3 top-3 z-30 flex gap-2 sm:right-5 sm:top-5">
            <button
              aria-label="Previous slide"
              onClick={() => heroSliderRef.current?.slickPrev()}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-black/50 sm:h-10 sm:w-10"
            >
              <FaChevronLeft className="text-xs sm:text-sm" />
            </button>
            <button
              aria-label="Next slide"
              onClick={() => heroSliderRef.current?.slickNext()}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-black/50 sm:h-10 sm:w-10"
            >
              <FaChevronRight className="text-xs sm:text-sm" />
            </button>
          </div>

          {/* dots */}
          <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-1.5 sm:bottom-5 sm:gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => heroSliderRef.current?.slickGoTo(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === heroSlide ? "22px" : "7px",
                  background: i === heroSlide ? "linear-gradient(90deg,#B61B1F,#C9962B)" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TRANSFORMING HEALTHCARE ════════ */}
      <section className="relative pt-6 pb-12 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              className="relative order-2 flex flex-col lg:order-1"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-[1.5rem] border-4 border-white shadow-[0_40px_100px_-35px_rgba(15,23,42,0.45)] sm:rounded-[2.5rem]">
                <img
                  src={healthcare}
                  alt="Hindusthan Hospital medical team providing patient-centred healthcare in Coimbatore"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.04]"
                />
              </div>

            </motion.div>

            <motion.div
              className="order-1 mt-8 lg:order-2 lg:mt-0"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >

              <h2 className="font-display text-[clamp(1.7rem,5vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-ink">
                Transforming healthcare
                <br />
                <span className="bg-gradient-to-r from-[#B61B1F] to-[#C9962B] bg-clip-text text-transparent">
                  for a better tomorrow
                </span>
              </h2>

              <ul className="mt-7 space-y-3.5 sm:mt-8 sm:space-y-4">
                {["24/7 Emergency & Trauma Care", "Advanced Robotic Surgery Units", "Comprehensive Diagnostic Services", "Patient-Centric Recovery Plans"].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-center gap-3 text-sm font-medium text-slate-700 sm:text-base"
                  >
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#EAF0FB] text-xs text-[#0F2C6A]">
                      <FaCheckCircle />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-9 sm:mt-10">
                <a href="https://www.hindusthan.net/about-us" target="_blank" rel="noopener noreferrer">
                  <MagneticButton variant="dark">
                    More About Us <FaArrowRight className="text-xs" />
                  </MagneticButton>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* ════════ MEDICAL SPECIALITIES ════════ */}
      <section id="specialities" className="relative overflow-hidden bg-ink py-16 sm:py-24 lg:py-32">
        {/* Glow ambient backdrops */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/4 top-0 h-[600px] w-[600px] rounded-full opacity-25 blur-[160px]"
            style={{ background: "radial-gradient(circle,#7A1216,transparent)" }}
          />
          <div
            className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full opacity-20 blur-[140px]"
            style={{ background: "radial-gradient(circle,#0F2C6A,transparent)" }}
          />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 sm:mb-16 lg:mb-20"
          >
            <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>

                <h2 className="font-display text-[clamp(1.9rem,7vw,3.75rem)] font-extrabold leading-[1] tracking-tight text-white">
                  Medical
                  <br />
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-[#E88585] via-[#F3AEAE] to-[#EFDFB0] bg-clip-text text-transparent">
                      Specialities
                    </span>
                    <span className="absolute -bottom-2 left-0 h-px w-full bg-gradient-to-r from-[#D65A5A] to-transparent" />
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base lg:text-right lg:text-lg">
                Specialized departments staffed by senior consultants, equipped with cutting-edge medical technology.
              </p>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={specPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              {currentDepts.map((dept, i) => (
                <motion.div
                  key={dept.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  onMouseEnter={() => setHovered(dept.slug)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 sm:p-8"
                    style={{
                      background: `linear-gradient(145deg, ${dept.color}0A 0%, rgba(255,255,255,0.025) 55%)`,
                      borderColor: hovered === dept.slug ? `${dept.color}70` : `${dept.color}24`,
                      boxShadow:
                        hovered === dept.slug
                          ? `0 20px 42px -12px ${dept.color}35, 0 0 0 1px ${dept.color}55`
                          : "none",
                    }}
                  >
                    {/* Top ambient glow */}
                    <div
                      className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-35"
                      style={{ background: dept.color }}
                    />

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-6 flex items-center justify-between">
                        <div
                          className="flex items-center justify-center rounded-2xl text-xl transition-all duration-500 group-hover:scale-110"
                          style={{
                            background: `${dept.color}1E`,
                            border: `1px solid ${dept.color}40`,
                            color: dept.color,
                            width: "2.75rem",
                            height: "2.75rem",
                            boxShadow:
                              hovered === dept.slug
                                ? `0 0 22px ${dept.color}45`
                                : `0 0 12px ${dept.color}1A`,
                          }}
                        >
                          {dept.icon}
                        </div>
                        <div
                          className="flex h-8 w-8 -translate-x-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                          style={{ background: `${dept.color}28`, color: dept.color }}
                        >
                          <FaArrowRight className="text-xs" />
                        </div>
                      </div>

                      <div>
                        <h3
                          className="font-display mb-1.5 text-base font-bold text-white transition-colors duration-300 sm:text-lg"
                          style={{ color: hovered === dept.slug ? dept.color : undefined }}
                        >
                          {dept.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-300/80 transition-colors duration-300 group-hover:text-slate-200">
                          {dept.desc}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                        <span
                          className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300"
                          style={{
                            background: `${dept.color}24`,
                            border: `1px solid ${dept.color}45`,
                            color: dept.color,
                          }}
                        >
                          View Department
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* pagination */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 sm:mt-14 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setSpecPage(i)} aria-label={`Page ${i + 1}`}>
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === specPage ? "36px" : "8px",
                      height: "8px",
                      background: i === specPage ? "linear-gradient(90deg,#B61B1F,#C9962B)" : "rgba(255,255,255,0.15)",
                    }}
                  />
                </button>
              ))}
              <span className="ml-3 text-sm text-slate-500">{specPage + 1} / {totalPages}</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSpecPage((p) => Math.max(0, p - 1))}
                disabled={specPage === 0}
                className="group flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
                style={{
                  borderColor: specPage === 0 ? "rgba(255,255,255,0.1)" : "rgba(182,27,31,0.4)",
                  background: specPage === 0 ? "rgba(255,255,255,0.03)" : "rgba(182,27,31,0.08)",
                }}
              >
                <FaChevronLeft className="text-sm text-white transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                onClick={() => setSpecPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={specPage === totalPages - 1}
                className="group flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
                style={{
                  borderColor: specPage === totalPages - 1 ? "rgba(255,255,255,0.1)" : "rgba(182,27,31,0.4)",
                  background: specPage === totalPages - 1 ? "rgba(255,255,255,0.03)" : "rgba(182,27,31,0.08)",
                }}
              >
                <FaChevronRight className="text-sm text-white transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ MEET OUR DOCTORS ════════ */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Left Side - Doctors Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative overflow-hidden rounded-[2rem] shadow-[0_35px_80px_-25px_rgba(15,23,42,0.35)]"
            >
              <img
                src={doctorTeams}
                alt="Team of specialist doctors and consultants at Hindusthan Hospital, Coimbatore"
                loading="lazy"
                className="w-full h-auto object-contain transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />


            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >


              <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-tight text-ink">
                Meet Our
                <br />
                <span className="text-[#B61B1F]">Expert Doctors</span>
              </h2>





              {/* Features */}
              <div className="mt-10 grid gap-5 sm:grid-cols-2">

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="text-lg font-bold text-ink">
                    Collaborative Healthcare
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Specialists from multiple disciplines work together to provide comprehensive treatment plans.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="text-lg font-bold text-ink">
                    Personalized Treatment
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Every patient receives customized care tailored to their unique health needs and goals.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h4 className="text-lg font-bold text-ink">
                    Ethical Medical Practice
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    We uphold the highest standards of integrity, transparency, and patient confidentiality.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/doctors")}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#B61B1F] to-[#7A1216] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-red-900/20 transition hover:from-[#9B171A] hover:to-[#630E12]"
                >
                  <span>View Doctors by Department</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => navigate("/appointment")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-xs sm:text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  <span>Book Consultation</span>
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ════════ OUR FACILITIES ════════ */}
      <section className="relative overflow-hidden bg-ink py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: "linear-gradient(rgba(182,27,31,0.35) 1px,transparent 1px),linear-gradient(90deg,rgba(182,27,31,0.35) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 text-center sm:mb-16"
          >

            <h2 className="font-display text-[clamp(1.6rem,6vw,3rem)] font-extrabold text-white">
              World-Class{" "}
              <span className="bg-gradient-to-r from-[#E88585] to-[#EFDFB0] bg-clip-text text-transparent">
                Facilities
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:mt-4 sm:text-lg">
              Your need for complete care — under one roof
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
            {[
              { icon: <FaAmbulance />, title: "24/7 Ambulance", desc: "Fleet of fully-equipped incubator and D Level ambulance with trained paramedics available round the clock", link: "/facilities/ambulance", accent: "#FB7185", gridClass: "lg:col-span-2" },
              { icon: <FaTint />, title: "Blood Bank", desc: "NABH-accredited blood bank with all blood groups and modern storage infrastructure.", link: "/facilities/blood-bank", accent: "#F43F5E", gridClass: "lg:col-span-2" },
              { icon: <FaBed />, title: "Rooms", desc: "Private, semi-private and general wards equipped with modern amenities for comfort.", link: "/facilities/rooms", accent: "#FBBF24", gridClass: "lg:col-span-2" },
              { icon: <FaPills />, title: "Pharmacy", desc: "In-house 24/7 pharmacy stocked with all medications and medical supplies.", link: "/facilities/pharmacy", accent: "#34D399", gridClass: "lg:col-span-2 lg:col-start-2" },
              { icon: <FaShieldAlt />, title: "Insurance & Cashless", desc: "Empanelled with major insurance providers and TPAs for seamless cashless hospitalization.", link: "/facilities/insurance", accent: "#38BDF8", gridClass: "sm:col-span-2 sm:max-w-[calc(50%-0.75rem)] sm:mx-auto lg:max-w-none lg:mx-0 lg:col-span-2 lg:col-start-4" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                onMouseEnter={() => setHoveredFacility(i)}
                onMouseLeave={() => setHoveredFacility(null)}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 sm:rounded-[1.75rem] sm:p-8 ${f.gridClass}`}
                style={{
                  background: `linear-gradient(145deg, ${f.accent}08 0%, rgba(255,255,255,0.025) 60%)`,
                  borderColor: hoveredFacility === i ? `${f.accent}70` : `${f.accent}24`,
                  boxShadow:
                    hoveredFacility === i
                      ? `0 20px 42px -12px ${f.accent}35, 0 0 0 1px ${f.accent}55`
                      : "none",
                }}
              >
                <div
                  className="pointer-events-none absolute left-0 top-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
                />
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-35"
                  style={{ background: f.accent }}
                />
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 sm:mb-6 sm:h-14 sm:w-14 sm:text-xl"
                  style={{
                    background: hoveredFacility === i ? `${f.accent}26` : `${f.accent}1A`,
                    border: `1px solid ${hoveredFacility === i ? `${f.accent}60` : `${f.accent}38`}`,
                    color: f.accent,
                    boxShadow: hoveredFacility === i ? `0 0 22px ${f.accent}45` : "none",
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  className="font-display mb-2.5 text-lg font-bold text-white transition-colors duration-300 sm:mb-3 sm:text-xl"
                  style={{ color: hoveredFacility === i ? f.accent : undefined }}
                >
                  {f.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-300/80 transition-colors duration-300 group-hover:text-slate-200 sm:mb-6">
                  {f.desc}
                </p>
                <Link
                  to={f.link}
                  className="mt-auto flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: f.accent }}
                >
                  Learn More <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ HEALTH PACKAGES ════════ */}
      <HomeHealthPackagesSection navigate={navigate} />

      {/* ════════ STATS ════════ */}
      {/* ════════ STATS ════════ */}
      <section className="relative overflow-hidden bg-ink py-14 sm:py-20">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "70px 70px",
          }} />
        <div className="pointer-events-none absolute left-1/3 top-0 h-[500px] w-[500px] rounded-full opacity-15 blur-[150px]"
          style={{ background: "radial-gradient(circle,#7A1216,transparent)" }} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col items-center text-center sm:mb-10">

            <h2 className="font-display text-xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Trusted Care, <span className="text-[#EFDFB0]">Measured in Results</span>
            </h2>
          </div>



          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: <FaUser />, value: 200000, suffix: "+", label: "Patients Treated", delay: 0 },
              { icon: <FaUserMd />, value: 45, suffix: "+", label: "Specialist Doctors", delay: 0.06 },
              { icon: <FaBed />, value: 200, suffix: "+", label: "Hospital Beds", delay: 0.12 },
            ].map((s, i) => <StatCard key={i} {...s} />)}
          </div>
        </div>
      </section>

      {/* ════════ WHY CHOOSE US (2) ════════ */}
      {/* ════════ WHY CHOOSE US (2) ════════ */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-[#EAF0FB] opacity-70 blur-3xl" />
          <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-[#F5E8C8] opacity-70 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* ── IMAGE BENTO ── */}
            {/* ── IMAGE GRID ── */}
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  {
                    img: why1,
                    alt: "NICU phototherapy unit at Hindusthan Hospital, Coimbatore",
                  },
                  {
                    img: why2,
                    alt: "Advanced radiology and diagnostic imaging suite at Hindusthan Hospital",
                  },
                  {
                    img: why3,
                    alt: "Radiology department scanning equipment at Hindusthan Hospital",
                  },
                  {
                    img: why4,
                    alt: "Intensive Care Unit (ICU) at Hindusthan Hospital, Coimbatore",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                    }}
                    className="group relative overflow-hidden rounded-[28px] shadow-xl"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-display text-sm font-bold text-white sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            {/* ── COPY + FEATURE GRID ── */}
            <div className="order-1 lg:order-2">

              <h2 className="font-display text-[clamp(1.6rem,6vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-ink">
                Redefining Healthcare
                <br />
                <span className="relative inline-block z-10">
                  Standards
                  <span className="absolute bottom-1.5 left-0 -z-10 h-3 w-full -skew-x-12 bg-[#EFDFB0]/60" />
                </span>
              </h2>
              <p className="mb-8 mt-5 text-[15px] leading-relaxed text-slate-600 sm:mb-10 sm:mt-6 sm:text-lg">
                We combine state-of-the-art technology with a human touch to provide the best possible care for you and your family.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {[
                  { title: "World-Class Doctors", icon: <FaUserMd />, desc: " Beautifully appointed Wards , Diagnostic and Therapeutic wings." },
                  { title: "24/7 Emergency", icon: <FaAmbulance />, desc: "Round-the-clock critical care support." },
                  { title: "Advanced Tech", icon: <FaMicroscope />, desc: "Cutting-edge diagnostic equipment." },
                  { title: "Advanced Hospital Beds", icon: <FaHandHoldingHeart />, desc: "Supporting modern medical care." },
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    whileHover={{ y: -6 }}
                    className="group relative overflow-hidden rounded-[1.25rem] border border-slate-100 bg-white p-5 shadow-[0_10px_35px_-18px_rgba(15,23,42,0.15)] transition-all duration-400 hover:border-[#F3AEAE] hover:shadow-[0_25px_50px_-18px_rgba(182,27,31,0.22)] sm:rounded-[1.5rem] sm:p-6"
                  >
                    <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#FDECEC] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDECEC] text-xl text-[#B61B1F] shadow-sm transition-colors duration-300 group-hover:bg-[#B61B1F] group-hover:text-white sm:mb-4 sm:h-14 sm:w-14 sm:text-2xl">
                      {feature.icon}
                    </div>
                    <h4 className="font-display relative mb-1.5 text-base font-bold text-ink transition-colors group-hover:text-[#B61B1F] sm:mb-2 sm:text-lg">
                      {feature.title}
                    </h4>
                    <p className="relative text-sm leading-relaxed text-slate-500">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ AWARDS & CERTIFICATIONS ════════ */}
      <section className="relative overflow-hidden bg-mist py-16 sm:py-24">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px,#B61B1F 1px,transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 text-center sm:mb-16"
          >

            <h2 className="font-display text-[clamp(1.6rem,6vw,3rem)] font-extrabold text-ink">
              Awards & <span className="text-[#B61B1F]">Certifications</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500 sm:mt-4 sm:text-lg">
              Recognised for excellence in patient care and clinical standards
            </p>
          </motion.div>
          <div className="mb-10 grid gap-4 sm:mb-14 sm:grid-cols-2 sm:gap-6">
            {[
              { icon: <FaMedal />, title: "NABH Accredited", desc: "National Accreditation Board for Hospitals & Healthcare Providers.", color: "from-[#D9B45B] to-[#C9962B]" },
              { icon: <FaTrophy />, title: "CAHO Certified", desc: "Certified for Quality Initiative for the Central Sterile Services Department (CSSD).", color: "from-[#B61B1F] to-[#8F1519]" },
            ].map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white p-6 text-center shadow-xl transition-transform duration-300 sm:rounded-[1.75rem] sm:p-8"
              >
                <div className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${award.color}`} />
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${award.color} text-xl text-white shadow-lg sm:h-16 sm:w-16 sm:text-2xl`}>
                  {award.icon}
                </div>
                <h3 className="font-display mb-2.5 text-base font-extrabold text-ink sm:mb-3 sm:text-lg">{award.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{award.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ════════ APPOINTMENT CTA ════════ */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#0F2C6A] via-[#7A1216] to-[#B61B1F] p-6 text-white shadow-2xl sm:rounded-[2.5rem] sm:p-10 md:p-14 lg:p-16"
          >
            <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-white opacity-10" />
            <div className="absolute bottom-0 left-0 h-40 w-40 -translate-x-1/3 translate-y-1/3 rounded-full bg-white opacity-10" />
            <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-center md:gap-10">
              <div>
                <h2 className="font-display text-[clamp(1.5rem,5.5vw,2.5rem)] font-extrabold leading-tight">
                  Ready to Prioritize Your Health?
                </h2>
                <p className="mb-6 mt-3 text-sm leading-relaxed text-white/90 sm:mb-8 sm:mt-4 sm:text-lg">
                  Book an appointment online easily and skip the queue. Your health is our top priority.
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <a href="tel:04224327777" className="flex items-center gap-2.5 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur">
                    <FaPhoneAlt className="text-sm" /><span className="text-sm font-semibold sm:text-base">0422 - 4327777</span>
                  </a>
                  <a href="mailto:info@hindusthanhospital.com" className="flex items-center gap-2.5 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur">
                    <FaEnvelope className="text-sm" /><span className="text-sm font-semibold sm:text-base">hindusthanreception@gmail.com</span>
                  </a>
                </div>
              </div>
              <div className="rounded-[1.5rem] bg-white p-5 text-ink shadow-2xl sm:rounded-[1.75rem] sm:p-7">
                <div className="mb-4 border-b border-slate-100 pb-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#B61B1F] inline-block"></span>
                    Book an Appointment
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Fill in patient details to schedule your consultation</p>
                </div>

                {bookingSuccess && (
                  <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-700 text-center animate-fadeIn">
                    ✅ Appointment request submitted! Our team will contact you shortly.
                  </div>
                )}

                <form onSubmit={handleBookingSubmit} className="space-y-3">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Patient Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={bookingForm.name}
                        onChange={handleBookingChange}
                        placeholder="Full Name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={bookingForm.phone}
                        onChange={handleBookingChange}
                        placeholder="10-digit Phone"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Email & Age/Gender */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={bookingForm.email}
                        onChange={handleBookingChange}
                        placeholder="Email ID"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Age</label>
                        <input
                          type="number"
                          name="age"
                          value={bookingForm.age}
                          onChange={handleBookingChange}
                          placeholder="Age"
                          min="1"
                          max="120"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Gender</label>
                        <select
                          name="gender"
                          value={bookingForm.gender}
                          onChange={handleBookingChange}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                        >
                          <option value="">Select</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Department & Doctor */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Department</label>
                      <select
                        name="department"
                        value={bookingForm.department}
                        onChange={handleBookingChange}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      >
                        <option value="">Select Department</option>
                        {[
                          "Anaesthesiology", "Cardiology", "Dermatology", "Dentistry", "Diabetology",
                          "Emergency Care", "ENT", "General Medicine", "General Surgery", "Gastroenterology",
                          "Internal Medicine", "ICU", "Neonatology", "Neuro & Vascular Surgery", "Nephrology",
                          "Obstetrics & Gynaecology", "Orthopaedics", "Rehabilitation", "Paediatrics",
                          "Paediatric Surgery", "Psychiatry", "Plastic Surgery", "Pulmonology", "Radiology",
                          "Surgical Oncology", "Urology"
                        ].map((dept) => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Doctor</label>
                      <input
                        type="text"
                        name="doctor"
                        value={bookingForm.doctor}
                        onChange={handleBookingChange}
                        placeholder="Doctor Name (Optional)"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Date</label>
                      <input
                        type="date"
                        name="date"
                        value={bookingForm.date}
                        onChange={handleBookingChange}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                      />
                    </div>
                    
                  </div>

                  {/* Symptoms / Notes */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Symptoms / Reason for Visit</label>
                    <textarea
                      name="message"
                      value={bookingForm.message}
                      onChange={handleBookingChange}
                      placeholder="Briefly describe symptoms or healthcare requirements..."
                      rows="2"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 transition focus:border-[#B61B1F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B61B1F]/20 sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-wine w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
                  >
                    Confirm & Book Appointment
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS ════════ */}
      <section className="relative overflow-hidden bg-mist py-12 sm:py-24">
        <div className="absolute top-20 left-0 h-72 w-72 rounded-full bg-[#FAD6D6] opacity-40 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-[#F5E8C8] opacity-40 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-16">
            <h2 className="font-display text-[clamp(1.5rem,6vw,3rem)] font-extrabold text-ink">
              Patient <span className="text-[#B61B1F]">Testimonials</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500 sm:mt-4 sm:text-lg">Real experiences from our valued patients</p>
          </div>
          {(() => {
            const testimonials = [
              { id: 1, name: "Nandhini Anandhan", rating: 5, text: "The doctors and nurses were extremely caring. The entire treatment process was smooth and professional." },
              { id: 2, name: "Saravanan Saro", rating: 4, text: "The hospital environment is very clean and the doctors explain everything clearly. Highly satisfied." },
              { id: 3, name: "Punitha", rating: 5, text: "We have trusted this hospital for years. Their expertise and compassion are truly commendable." },
              { id: 4, name: "Arun Kumar", rating: 4, text: "Emergency care response was quick and efficient. Staff handled everything calmly." },
              { id: 5, name: "Divya Lakshmi", rating: 5, text: "Excellent maternity care experience. Doctors ensured complete comfort." },
              { id: 6, name: "Ravi Prakash", rating: 3, text: "Advanced medical equipment and very experienced specialists." },
              { id: 7, name: "Keerthana", rating: 5, text: "Doctors made us feel confident and safe during the treatment." },
              { id: 8, name: "Manoj Kumar", rating: 5, text: "ICU care and post-treatment support were exceptional." },
              { id: 9, name: "Lakshmi Priya", rating: 4, text: "Very satisfied with pediatric services and friendly doctors." },
            ];
            const settings = {
              dots: true,
              arrows: false,
              infinite: true,
              autoplay: true,
              autoplaySpeed: 4000,
              speed: 700,
              slidesToShow: 3,
              slidesToScroll: 1,
              pauseOnHover: true,
              responsive: [
                { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
                {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                    centerPadding: "0px",
                    dots: true,
                  },
                },
              ],
            };
            return (
              <div className="testimonial-slider-wrap">
                <Slider {...settings}>
                  {testimonials.map((item, index) => (
                    <div key={item.id} className="px-2 sm:px-3">
                      <div className="relative flex flex-col bg-white rounded-2xl sm:rounded-[1.75rem] border border-slate-100 shadow-md p-5 sm:p-8 mx-1 my-3 sm:my-5 min-h-[220px] sm:min-h-[290px]">
                        {/* Big quote mark */}
                        <div className="text-[3rem] sm:text-[5rem] leading-none text-[#F3AEAE] font-serif select-none mb-1 sm:mb-2" aria-hidden="true">"</div>

                        {/* Stars */}
                        <div className="flex gap-1 mb-3">
                          {[...Array(item.rating)].map((_, i) => (
                            <FaStar key={i} className="text-base sm:text-lg text-[#C9962B]" />
                          ))}
                        </div>

                        {/* Review text */}
                        <p className="text-sm sm:text-base italic leading-relaxed text-slate-700 flex-1">{item.text}</p>

                        {/* Divider */}
                        <div className="mt-4 mb-3 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#B61B1F] to-[#C9962B]" />

                        {/* Name + initial avatar */}
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-gradient-to-br from-[#B61B1F] to-[#0F2C6A] flex items-center justify-center text-white font-bold text-base sm:text-lg shadow">
                            {item.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm sm:text-base text-[#0A1B33]">{item.name}</h4>
                            <p className="text-xs text-slate-400">Verified Patient</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ════════ LATEST NEWS & INSIGHTS ════════ */}
      <section className="relative overflow-hidden bg-slate-50/70 py-16 sm:py-24">
        <div className="absolute top-20 right-0 h-80 w-80 rounded-full bg-[#B61B1F]/5 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-80 w-80 rounded-full bg-[#0F2C6A]/5 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
            <div>

              <h2 className="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-extrabold leading-tight text-ink">
                Latest Hospital{" "}
                <span className="bg-gradient-to-r from-[#B61B1F] to-[#C9962B] bg-clip-text text-transparent">
                  News & Medical Insights
                </span>
              </h2>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Discover medical innovations, health tips, and official announcements from Hindusthan Hospitals
              </p>
            </div>

            <Link
              to="/news"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2C6A] px-6 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-[#B61B1F] hover:shadow-lg sm:text-sm"
            >
              Explore All Updates
              <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                id: 1,
                category: "Medical Breakthrough",
                date: "Nov 05, 2025",
                readTime: "3 min read",
                img: news1,
                title: "Longest Robotic Telesurgery Breakthrough in India",
                desc: "Hindusthan Hospitals successfully introduces next-generation robotic surgical systems for ultra-precise, minimally invasive procedures.",
                link: "/news"
              },
              {
                id: 2,
                category: "Community Health",
                date: "Oct 27, 2025",
                readTime: "2 min read",
                img: news2,
                title: "SWARNAM - Senior Citizen Wellness & Health Club Launched",
                desc: "Empowering senior citizens in Coimbatore with comprehensive preventive screenings, specialized geriatric care, and wellness sessions.",
                link: "/news"
              },
              {
                id: 3,
                category: "Expansion & Growth",
                date: "Oct 18, 2025",
                readTime: "4 min read",
                img: news3,
                title: "Inauguration of New Centre of Excellence @ Mettupalayam",
                desc: "Bringing world-class 24x7 emergency medical services, advanced diagnostics, and multi-speciality consultations to Mettupalayam.",
                link: "/mettupalayam"
              },
            ].map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#B61B1F]/20 hover:shadow-xl"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#0F2C6A] shadow-sm">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.readTime}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#B61B1F] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 line-clamp-3 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#B61B1F] transition-all group-hover:gap-3"
                    >
                      Read Full Article
                      <FaArrowRight className="text-[11px]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FOOTER TRANSITION ════════ */}
      <div className="relative h-12 w-full overflow-hidden bg-white sm:h-24" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 h-full w-full">
          <path d="M0,64 C240,120 480,0 720,32 C960,64 1200,112 1440,48 L1440,120 L0,120 Z" fill="#0A1B33" />
        </svg>
      </div>

      {/* ════════ GLOBAL STYLES ════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700;9..144,800&family=Inter:wght@400;500;600;700&display=swap');

        :root {
          --ink: #0A1B33;
          --paper: #F8FAFC;
          --mist: #EEF2F6;
          --wine-start: #8F1519;
          --wine-end: #B61B1F;
        }

        .bg-ink { background-color: var(--ink); }
        .text-ink { color: var(--ink); }
        .bg-paper { background-color: var(--paper); }
        .bg-mist { background-color: var(--mist); }
        .font-display { font-family: 'Fraunces', 'Inter', ui-sans-serif, system-ui, sans-serif; font-feature-settings: "ss01" on; }
        .font-body { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }

        .btn-wine {
          background-image: linear-gradient(135deg, var(--wine-start), var(--wine-end));
          box-shadow: 0 18px 40px -16px rgba(182,27,31,0.55);
        }
        .btn-wine:hover { box-shadow: 0 22px 50px -14px rgba(182,27,31,0.6); }

        @keyframes float     { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-25px)} }
        @keyframes floatSlow { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-40px)} }
        .animate-float      { animation:float 6s ease-in-out infinite; }
        .animate-float-slow { animation:floatSlow 10s ease-in-out infinite; }

        .pulse-trace {
          stroke-dasharray: 1400;
          stroke-dashoffset: 1400;
          animation: draw-pulse 5.5s ease-in-out infinite;
        }
        @keyframes draw-pulse {
          0%   { stroke-dashoffset: 1400; opacity: 0; }
          8%   { opacity: 1; }
          55%  { stroke-dashoffset: 0; opacity: 1; }
          75%  { opacity: 0; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }

        /* Hero slider — fixes react-slick's own wrapper divs so height/line-height
           behave under fade mode instead of collapsing or leaving a gap */
        .hero-slider,
        .hero-slider .slick-list,
        .hero-slider .slick-track,
        .hero-slider .slick-slide,
        .hero-slider .slick-slide > div {
          height: 100%;
        }
        .hero-slider .slick-slide { line-height: 0; }

        .slick-dots li button:before { font-size: 12px; color: #cbd5e1; }
        .slick-dots li.slick-active button:before { color: #B61B1F; }

        /* Testimonial slider fix — proper spacing below cards for dots */
        .testimonial-slider-wrap .slick-dots {
          bottom: -28px;
        }
        .testimonial-slider-wrap .slick-dots li button:before {
          font-size: 10px;
          color: #B0BEC5;
          opacity: 1;
        }
        .testimonial-slider-wrap .slick-dots li.slick-active button:before {
          color: #B61B1F;
          opacity: 1;
        }
        .testimonial-slider-wrap {
          padding-bottom: 40px;
        }

        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-thin::-webkit-scrollbar { width: 5px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background-color: #FAD6D6; border-radius: 999px; }

        :focus-visible {
          outline: 2px solid #B61B1F;
          outline-offset: 3px;
          border-radius: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

    </div>
  );
}