"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, Send } from "lucide-react";
import RevealHeading from "@/components/RevealHeading";
import MagneticButton from "@/components/MagneticButton";

const EMAIL = "shriram1234v@gmail.com";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Please share a brief message (at least 8 characters).");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 bg-[#0A0A0A] pt-24 pb-12 text-[#F5F5F5] sm:pt-32"
    >
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="font-mono-tech mb-4 flex items-center gap-3 text-xs tracking-[0.2em] text-[#DC143C] uppercase">
          <span className="h-[1px] w-8 bg-[#DC143C]" />
          <span>05 / CONTACT</span>
        </div>

        <RevealHeading className="font-display max-w-4xl text-4xl leading-[0.96] font-extrabold tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-7xl">
          Let&apos;s build something that listens.
        </RevealHeading>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Email Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.18em] text-[#737373] uppercase">
                DIRECT CHANNEL
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                Open to research collaborations, embedded AI &amp; acoustic
                diagnostics, and software engineering opportunities.
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-[#0A0A0A] p-4">
                <span className="font-mono-tech block text-[10px] tracking-[0.18em] text-[#737373] uppercase">
                  PRIMARY EMAIL
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-mono-tech mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:text-[#DC143C] sm:text-base"
                >
                  <Mail className="h-4 w-4 text-[#DC143C]" />
                  <span>{EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                onClick={handleCopyEmail}
                dataCursor="copy"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#DC143C] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#F5F5F5] transition-colors hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC143C]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </div>

          {/* Contact Form Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-[#121212] p-7 sm:p-9 lg:col-span-7"
          >
            <div className="font-mono-tech mb-6 text-xs tracking-[0.18em] text-[#737373] uppercase">
              TRANSMIT MESSAGE
            </div>

            <div className="space-y-6">
              {/* Floating Label: Name */}
              <div className="relative">
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-4 pt-6 pb-2.5 text-sm text-[#F5F5F5] transition-colors outline-none focus:border-[#DC143C] focus:ring-2 focus:ring-[#DC143C]/25"
                />
                <label
                  htmlFor="contact-name"
                  className="font-mono-tech pointer-events-none absolute top-2 left-4 text-[10px] tracking-[0.14em] text-[#737373] uppercase transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#DC143C]"
                >
                  Your Name
                </label>
              </div>

              {/* Floating Label: Email */}
              <div className="relative">
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-4 pt-6 pb-2.5 text-sm text-[#F5F5F5] transition-colors outline-none focus:border-[#DC143C] focus:ring-2 focus:ring-[#DC143C]/25"
                />
                <label
                  htmlFor="contact-email"
                  className="font-mono-tech pointer-events-none absolute top-2 left-4 text-[10px] tracking-[0.14em] text-[#737373] uppercase transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#DC143C]"
                >
                  Email Address
                </label>
              </div>

              {/* Floating Label: Message */}
              <div className="relative">
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder=" "
                  className="peer w-full resize-none rounded-xl border border-white/15 bg-[#0A0A0A] px-4 pt-6 pb-2.5 text-sm text-[#F5F5F5] transition-colors outline-none focus:border-[#DC143C] focus:ring-2 focus:ring-[#DC143C]/25"
                />
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech pointer-events-none absolute top-2 left-4 text-[10px] tracking-[0.14em] text-[#737373] uppercase transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#DC143C]"
                >
                  Message / Project Brief
                </label>
              </div>

              {error && (
                <p
                  role="alert"
                  className="font-mono-tech text-xs text-[#E11D48]"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <p
                  role="status"
                  className="font-mono-tech rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300"
                >
                  Signal received — thank you for reaching out. You can also
                  email directly at {EMAIL}.
                </p>
              )}

              <MagneticButton
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5F5F5] transition-colors hover:border-[#DC143C] hover:bg-[#DC143C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC143C]"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </MagneticButton>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#737373] sm:flex-row">
          <p className="font-mono-tech">
            © 2026 Shriram V. Engineered with precision.
          </p>
          <p className="font-mono-tech tracking-[0.14em] uppercase">
            B.Tech AI &amp; DS • Tamil Nadu, India
          </p>
        </footer>
      </div>

      {/* Animated Toast Notification for Copy Email */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className="font-mono-tech fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-full border border-[#DC143C]/60 bg-[#0A0A0A]/95 px-5 py-3 text-xs font-medium tracking-[0.12em] text-[#F5F5F5] shadow-[0_16px_40px_-10px_rgba(220,20,60,0.5)] backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-[#DC143C]" />
            <span>COPIED: {EMAIL}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
