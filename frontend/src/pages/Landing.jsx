import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck, BookOpen, Radio, CheckCircle2, BarChart3, Users2,
  Eye, Award, Bell, ArrowRight, PlayCircle, Star, ChevronDown,
} from "lucide-react";
import { useState } from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" },
  }),
};

const features = [
  { icon: ShieldCheck, title: "Secure Examination", desc: "Tamper-proof sessions with encrypted submissions and session locking." },
  { icon: BookOpen, title: "Question Bank", desc: "Organize MCQs, coding, and subjective questions by topic and difficulty." },
  { icon: Radio, title: "Live Exam Monitoring", desc: "Track candidates in real time as exams are in progress." },
  { icon: CheckCircle2, title: "Automatic Grading", desc: "Objective questions are graded instantly on submission." },
  { icon: BarChart3, title: "Result Analytics", desc: "Subject-wise breakdowns, rank lists, and performance trends." },
  { icon: Users2, title: "Role Based Access", desc: "Purpose-built views for admins, faculty, and students." },
  { icon: Eye, title: "AI Assisted Proctoring", desc: "Visual flagging of unusual activity during live exams." },
  { icon: Award, title: "Certificate Generation", desc: "Auto-issued, QR-verifiable certificates on completion." },
  { icon: Bell, title: "Notifications", desc: "Exam reminders and result alerts, delivered instantly." },
];

const stats = [
  { value: "10,000+", label: "Students" },
  { value: "500+", label: "Exams Conducted" },
  { value: "250+", label: "Faculty" },
  { value: "98%", label: "Accuracy" },
];

const testimonials = [
  { name: "Dr. Aparna Iyer", role: "Dean of Academics", quote: "EduSphere cut our exam administration time by more than half while giving us far better oversight." },
  { name: "Rohan Mehta", role: "Computer Science Faculty", quote: "Building a question bank and reusing it across sections is effortless now." },
  { name: "Sneha Kulkarni", role: "Final Year Student", quote: "The exam interface feels calm and clear, even under a countdown timer." },
];

const faqs = [
  { q: "Who can use EduSphere?", a: "Universities, colleges, and training institutions can onboard admins, faculty, and students under one platform." },
  { q: "Is exam data secure?", a: "Yes. Sessions are authenticated with JWT, and answers are only graded server-side, never exposed to the client." },
  { q: "Can faculty reuse questions across exams?", a: "Yes, the question bank is organized by subject, topic, and difficulty so questions can be reused freely." },
  { q: "Does it support negative marking?", a: "Yes, negative marking is configurable per question in the question bank." },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-5">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left">
        <span className="font-medium text-slate-900">{q}</span>
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} size={18} />
      </button>
      {open && <p className="mt-3 text-sm text-slate-600 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-20 pb-28 px-6 bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="absolute inset-0 -z-10 opacity-40" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, #bfdbfe 0, transparent 40%), radial-gradient(circle at 80% 0%, #dbeafe 0, transparent 35%)",
        }} />
        <div className="max-w-5xl mx-auto text-center">
          <motion.span initial="hidden" animate="visible" variants={fadeUp}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold tracking-wide mb-6 border border-brand-100">
            LEARN · ASSESS · ACHIEVE
          </motion.span>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
            className="font-display text-4xl sm:text-6xl font-bold text-slate-900 leading-[1.1]">
            Conduct online examinations,
            <br />
            <span className="gradient-text">smarter, faster, secure.</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Manage online examinations, students, faculty and results from one intelligent platform
            built for universities and institutions.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
            className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button onClick={() => navigate("/register")} className="text-base px-7 py-3.5">
              Get Started <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" className="text-base px-7 py-3.5">
              <PlayCircle size={18} /> Watch Demo
            </Button>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.div id="dashboard" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="max-w-5xl mx-auto mt-16">
          <div className="rounded-2xl border border-slate-200 shadow-2xl shadow-blue-100 overflow-hidden bg-white">
            <div className="h-10 bg-slate-100 flex items-center gap-1.5 px-4 border-b border-slate-200">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="p-6 grid grid-cols-4 gap-4 bg-slate-50">
              {stats.map((s) => (
                <div key={s.label} className="bg-white rounded-xl border border-slate-100 p-4 text-center shadow-sm">
                  <p className="font-display font-bold text-xl text-brand-700">{s.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{s.label}</p>
                </div>
              ))}
              <div className="col-span-4 grid grid-cols-3 gap-4 mt-2">
                <div className="col-span-2 bg-white rounded-xl border border-slate-100 p-5 h-40 flex items-end gap-2 shadow-sm">
                  {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-300" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm flex flex-col justify-center items-center">
                  <div className="h-20 w-20 rounded-full border-8 border-brand-100 border-t-brand-600" />
                  <p className="text-xs text-slate-500 mt-3">Pass Rate</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trusted by */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-6">Trusted by universities, institutions and companies</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-slate-400 font-display font-semibold text-lg">
            <span>Nexora University</span>
            <span>Bluepeak Institute</span>
            <span>Verto Labs</span>
            <span>Cliffside College</span>
            <span>Arcadia Tech</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">Everything an exam cell needs</h2>
            <p className="mt-3 text-slate-600">From question authoring to certificate issuance, every step is covered.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Card hover className="p-6 h-full">
                  <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1.5">{title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT / FACULTY EXPERIENCE */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="p-8">
            <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">Student Experience</span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-2 mb-4">Join, attempt, and track progress</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              {["Join scheduled exams instantly", "Attempt exams with autosave & timer", "View results and rank the moment they publish", "Download certificates on completion"].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-brand-600 mt-0.5 flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">Faculty Experience</span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-2 mb-4">Create, monitor, and publish</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              {["Build a reusable question bank", "Create and schedule exams in minutes", "Monitor students during live exams", "Publish results with one click"].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-brand-600 mt-0.5 flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold text-slate-900">Loved by academic teams</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6">
                <div className="flex gap-0.5 text-amber-400 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-10">Frequently asked questions</h2>
          <div>{faqs.map((f) => <FAQItem key={f.q} {...f} />)}</div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-brand-700 to-brand-500 text-center p-14 shadow-xl">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to modernize your examinations?</h2>
          <p className="text-blue-100 mb-8">Set up your institution on EduSphere in under a day.</p>
          <Button variant="secondary" className="mx-auto" onClick={() => navigate("/register")}>
            Get Started Free <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
