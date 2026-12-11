"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, MessageSquare, Copy, Check, Clock, CalendarCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Components/BrandIcons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "birukedjn@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      // Open email client with prefilled parameters
      const subject = encodeURIComponent(`Software Engineering Opportunity from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

      setTimeout(() => setSubmitted(false), 6000);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <section id="contact" className="relative w-full py-14 sm:py-20 bg-slate-950 text-white overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-20 right-6 z-50 bg-slate-900 border border-indigo-500/40 text-indigo-300 px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 text-sm font-mono"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Email copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-2 sm:space-y-3"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            Get In <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto px-2">
            Open to full-stack engineering contracts, backend .NET roles, and payment systems consulting with teams worldwide.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Direct Links & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" />
                <span>Contact Details</span>
              </h3>

              <div className="space-y-4 text-sm text-slate-300">
                {/* Email Card with 1-Click Copy */}
                <div
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all group cursor-pointer"
                  title="Click to copy email address"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleCopyEmail()}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-mono">Direct Email (Click to Copy)</div>
                      <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {emailAddress}
                      </div>
                    </div>
                  </div>

                  <button className="p-1.5 text-slate-400 group-hover:text-indigo-300" aria-label="Copy Email">
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <a
                  href="https://linkedin.com/in/birukdjn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all group"
                >
                  <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">LinkedIn Profile</div>
                    <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      linkedin.com/in/birukdjn
                    </div>
                  </div>
                </a>

                <a
                  href="https://github.com/birukdjn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all group"
                >
                  <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">GitHub Profile</div>
                    <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      github.com/birukdjn
                    </div>
                  </div>
                </a>

                <div className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg text-indigo-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Timezone Availability</div>
                    <div className="font-semibold text-white">
                      Addis Ababa, Ethiopia (UTC+3) • Full EU &amp; US East Coast Overlap
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Hire CTA Box */}
            <div className="bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-indigo-500/30 rounded-2xl p-6 space-y-3">
              <div className="flex items-center space-x-2 text-indigo-300 font-bold text-sm">
                <CalendarCheck className="w-4 h-4 text-emerald-400" />
                <span>Ready to Interview?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Looking for a senior-level software engineer to join your team? Send me an email or submit a message to schedule an initial interview call.
              </p>
              <a
                href={`mailto:${emailAddress}?subject=Technical%20Interview%20Request%20-%20Software%20Engineer`}
                className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Schedule Interview via Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5"
            >
              <h3 className="text-xl font-bold text-white mb-2">Send a Direct Message</h3>

              {submitted && (
                <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-emerald-300 text-sm flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Launching your email client to transmit this message... Thank you!</span>
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-email" className="block text-xs font-mono text-slate-400">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. sarah@company.com"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400">Message</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hello Biruk, I saw your portfolio and would like to discuss a software engineering opportunity..."
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/25 text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}