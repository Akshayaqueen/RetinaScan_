import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Eye, ArrowRight, Shield, Brain, Clock, Users, ChevronDown,
  Star, CheckCircle, Menu, X, Activity, Upload, FileText, Microscope,
  Mail, Phone, MapPin, Globe, MessageCircle, Code2, TrendingUp,
} from "lucide-react";
import { testimonials, faqData } from "../utils/data";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Landing() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                <Eye size={18} className="text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">Retina<span className="text-emerald-600">AI</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Features</a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900">How It Works</a>
              <a href="#testimonials" className="text-sm text-gray-600 hover:text-gray-900">Testimonials</a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900">FAQ</a>
              <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900">Contact</a>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => navigate("/login")} className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                Sign In
              </button>
              <button onClick={() => navigate("/login")} className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-sm transition-all">
                Get Started
              </button>
              <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
                {mobileMenu ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
        {mobileMenu && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="border-t border-gray-100 md:hidden">
            <div className="px-4 py-4 space-y-3">
              {["Features", "How It Works", "Testimonials", "FAQ", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setMobileMenu(false)}
                  className="block text-sm text-gray-600 hover:text-gray-900 py-2"
                >{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm text-blue-700 font-medium mb-6">
                <Activity size={14} />
                AI-Powered Diagnostics
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Detect Retinal Diseases with{" "}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">AI Precision</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                RetinaAI uses deep learning to analyze retinal scans with 97%+ accuracy. Early detection of diabetic retinopathy, glaucoma, and AMD.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => navigate("/login")} className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center gap-2">
                  Start Free Trial <ArrowRight size={18} />
                </button>
                <button onClick={() => navigate("/login")} className="px-6 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-gray-500">
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> HIPAA Compliant</div>
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> FDA Cleared</div>
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 97%+ Accuracy</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-emerald-100 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                      <Eye size={40} className="text-white" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">AI Retinal Analysis</p>
                    <p className="text-gray-500 mt-2">Real-time disease detection</p>
                    <div className="mt-6 flex justify-center gap-4">
                      <div className="px-4 py-2 bg-white/80 rounded-xl text-sm">
                        <span className="text-emerald-600 font-bold">97.3%</span>
                        <span className="text-gray-500 ml-1">Accuracy</span>
                      </div>
                      <div className="px-4 py-2 bg-white/80 rounded-xl text-sm">
                        <span className="text-blue-600 font-bold">30s</span>
                        <span className="text-gray-500 ml-1">Analysis</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Powerful Features for Modern Retina Care</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Everything you need to detect, monitor, and manage retinal diseases with AI-powered precision.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "AI-Powered Detection", desc: "Deep learning models trained on 2M+ retinal scans detect 15+ conditions with 97%+ accuracy." },
              { icon: Upload, title: "Instant Scan Upload", desc: "Drag & drop fundus and OCT images. Supports JPEG, PNG, and DICOM formats." },
              { icon: Microscope, title: "GradCAM Heatmaps", desc: "Visual explanations show exactly where the AI detected abnormalities in the retina." },
              { icon: TrendingUp, title: "Disease Progression", desc: "Track severity changes over time with interactive charts and trend analysis." },
              { icon: FileText, title: "Automated Reports", desc: "Generate comprehensive PDF reports with AI findings, predictions, and recommendations." },
              { icon: Shield, title: "HIPAA Compliant", desc: "Enterprise-grade security with end-to-end encryption. Fully HIPAA and GDPR compliant." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <f.icon size={24} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How AI Works */}
      <section id="how-it-works" className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How RetinaAI Works</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">From scan to diagnosis in minutes. Our streamlined pipeline delivers results fast.</p>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Upload Scan", desc: "Upload fundus or OCT images via drag & drop or DICOM import." },
              { step: "02", title: "AI Analysis", desc: "Our deep learning model analyzes the scan for abnormalities." },
              { step: "03", title: "Get Results", desc: "Receive DR grade, confidence score, and heatmap visualization." },
              { step: "04", title: "Take Action", desc: "Generate reports, track progression, and recommend treatment." },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center text-white font-bold text-xl">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Healthcare Professionals</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">See what ophthalmologists and retina specialists say about RetinaAI.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={16} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-gray-600 mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-sm font-semibold">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqData.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="text-sm font-medium text-gray-900">{faq.q}</span>
                  <ChevronDown size={18} className={`text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-4 pb-4"
                  >
                    <p className="text-sm text-gray-500">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Retina Care?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">Join 500+ healthcare facilities using RetinaAI to detect retinal diseases earlier and more accurately.</p>
            <button onClick={() => navigate("/login")} className="px-8 py-3.5 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all shadow-xl inline-flex items-center gap-2">
              Start Free Trial <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-gray-500">Have questions? Our team is here to help.</p>
          </motion.div>
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              { icon: Mail, label: "Email", value: "hello@retinaai.com" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, label: "Location", value: "San Francisco, CA" },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-blue-50 flex items-center justify-center">
                  <c.icon size={22} className="text-blue-600" />
                </div>
                <p className="text-sm text-gray-500">{c.label}</p>
                <p className="text-sm font-medium text-gray-900">{c.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                  <Eye size={16} className="text-white" />
                </div>
                <span className="font-bold text-white text-lg">RetinaAI</span>
              </div>
              <p className="text-sm">AI-powered retinal disease detection platform for modern healthcare.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "API", "Integrations"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Legal", links: ["Privacy", "Terms", "Security", "HIPAA"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-semibold text-white mb-4">{col.title}</h4>
                <div className="space-y-2">
                  {col.links.map((link, j) => (
                    <p key={j} className="text-sm cursor-pointer hover:text-white transition-colors">{link}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2026 RetinaAI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Globe size={18} className="cursor-pointer hover:text-white transition-colors" />
              <MessageCircle size={18} className="cursor-pointer hover:text-white transition-colors" />
              <Code2 size={18} className="cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
