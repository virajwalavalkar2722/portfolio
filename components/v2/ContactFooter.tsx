"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Instagram, Mail } from "lucide-react";
import { gsap } from "gsap";

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const MARQUEE_PHRASES = [
  "BUILDING THE FUTURE",
  "SHIPPING AT SCALE",
  "SOLVING REAL WORLD PROBLEMS",
  "CLEAN CODE. REAL IMPACT",
];
const REPEAT = 3;

const SOCIAL = [
  { icon: Github, href: "https://github.com/Viraj2722", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/viraj-walavalkar", label: "LinkedIn" },
  { icon: Twitter, href: "http://x.com/WalavalkarViraj", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com/_viiiraj_", label: "Instagram" },
  { icon: Mail, href: "mailto:virajwalavalkar90982@gmail.com", label: "Email" },
];

export default function ContactFooter() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<{ ok?: boolean; msg?: string }>({});
  const [sending, setSending] = useState(false);

  // HLS video setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const setup = async () => {
      const Hls = (await import("hls.js")).default;
      if (Hls.isSupported()) {
        const hls = new Hls({ startLevel: -1 });
        hls.loadSource(HLS_SRC);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = HLS_SRC;
        video.play().catch(() => {});
      }
    };
    setup();
  }, []);

  // GSAP marquee
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus({});
    try {
      const res = await fetch("https://formspree.io/f/xnnjpzaj", {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setStatus({ ok: true, msg: "Message sent! I'll get back to you soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({ ok: false, msg: "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Check your connection." });
    } finally {
      setSending(false);
    }
  };

  const inputBase: React.CSSProperties = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid hsl(0 0% 14%)",
    borderRadius: "12px",
    color: "hsl(0 0% 96%)",
    padding: "14px 18px",
    width: "100%",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="relative overflow-hidden pt-16 md:pt-24 pb-0"
        style={{ background: "hsl(0 0% 4%)" }}
      >
        {/* Background video (flipped) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
            style={{ transform: "translate(-50%, -50%) scaleY(-1)", opacity: 0.25 }}
          />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.65)" }} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at bottom, transparent 0%, hsl(0 0% 4%) 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="overflow-hidden mb-16 md:mb-20">
            <div ref={marqueeRef} className="flex whitespace-nowrap gap-0" style={{ display: "inline-flex" }}>
              {Array.from({ length: REPEAT }).map((_, repeatIdx) =>
                MARQUEE_PHRASES.map((phrase, phraseIdx) => (
                  <span
                    key={`${repeatIdx}-${phraseIdx}`}
                    className="text-4xl md:text-6xl lg:text-7xl flex-shrink-0"
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontStyle: "italic",
                      color:
                        phraseIdx % 2 === 0
                          ? "rgba(245,245,245,0.07)"
                          : "rgba(137,170,204,0.06)",
                      letterSpacing: "-0.02em",
                      marginRight: "clamp(32px, 4vw, 60px)",
                    }}
                  >
                    {phrase} <span style={{ opacity: 0.3, fontStyle: "normal" }}>•</span>
                  </span>
                ))
              )}
            </div>
          </div>

          {/* CTA Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <p
              className="text-xs uppercase tracking-[0.3em] mb-6"
              style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
            >
              GET IN TOUCH
            </p>
            <h2
              className="text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-8"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                color: "hsl(0 0% 96%)",
              }}
            >
              Let&apos;s build
              <br />
              <em style={{ opacity: 0.5 }}>something great</em>
            </h2>

            {/* Email CTA */}
            <div className="relative group gradient-border-ring rounded-full inline-flex">
              <a
                href="mailto:virajwalavalkar90982@gmail.com"
                className="relative rounded-full text-sm px-8 py-4 inline-flex items-center gap-2 transition-all duration-200 group-hover:scale-105"
                style={{
                  background: "hsl(0 0% 96%)",
                  color: "hsl(0 0% 4%)",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 4%)";
                  (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 96%)";
                  (e.currentTarget as HTMLElement).style.border = "1px solid hsl(0 0% 20%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 96%)";
                  (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 4%)";
                  (e.currentTarget as HTMLElement).style.border = "none";
                }}
              >
                <Mail size={16} />
                virajwalavalkar90982@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-20"
          >
            <div
              className="p-6 md:p-10 rounded-3xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid hsl(0 0% 12%)",
                backdropFilter: "blur(12px)",
              }}
            >
              <h3
                className="text-2xl md:text-3xl mb-8"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  color: "hsl(0 0% 96%)",
                }}
              >
                Send a message
              </h3>

              {status.msg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 px-4 py-3 rounded-xl text-sm"
                  style={{
                    background: status.ok
                      ? "rgba(34,197,94,0.08)"
                      : "rgba(239,68,68,0.08)",
                    border: `1px solid ${status.ok ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`,
                    color: status.ok ? "#4ade80" : "#f87171",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {status.msg}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-xs uppercase tracking-[0.15em] mb-2"
                      style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
                    >
                      Name
                    </label>
                    <input
                      id="v2-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      required
                      style={inputBase}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(137,170,204,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "hsl(0 0% 14%)")}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs uppercase tracking-[0.15em] mb-2"
                      style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
                    >
                      Email
                    </label>
                    <input
                      id="v2-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      style={inputBase}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(137,170,204,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "hsl(0 0% 14%)")}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-xs uppercase tracking-[0.15em] mb-2"
                    style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
                  >
                    Subject
                  </label>
                  <input
                    id="v2-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="What's on your mind?"
                    required
                    style={inputBase}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(137,170,204,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "hsl(0 0% 14%)")}
                  />
                </div>

                <div>
                  <label
                    className="block text-xs uppercase tracking-[0.15em] mb-2"
                    style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="v2-message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                    style={{ ...inputBase, resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(137,170,204,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "hsl(0 0% 14%)")}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative rounded-full text-sm px-8 py-4 flex items-center justify-center gap-2 font-medium mt-2 transition-opacity"
                  style={{
                    background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                    color: "white",
                    fontFamily: "'Inter', sans-serif",
                    opacity: sending ? 0.7 : 1,
                    cursor: sending ? "not-allowed" : "pointer",
                    border: "none",
                  }}
                >
                  {sending ? (
                    <>
                      <div
                        style={{
                          width: 16,
                          height: 16,
                          border: "2px solid rgba(255,255,255,0.4)",
                          borderTopColor: "white",
                          borderRadius: "50%",
                          animation: "v2-spin 0.7s linear infinite",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer Bar */}
        <div
          className="relative z-10 border-t"
          style={{ borderColor: "hsl(0 0% 10%)" }}
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
            {/* Left — copyright */}
            <p
              className="text-xs z-10"
              style={{ color: "hsl(0 0% 40%)", fontFamily: "'Inter', sans-serif" }}
            >
              © {new Date().getFullYear()} Viraj Walavalkar. All rights reserved.
            </p>

            {/* Center — socials (absolutely centered on sm+ to prevent uneven offsets) */}
            <div className="flex items-center gap-5 sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-0">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Viraj Walavalkar on ${label}`}
                  style={{ color: "hsl(0 0% 40%)", transition: "color 0.2s ease" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "hsl(0 0% 96%)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "hsl(0 0% 40%)")
                  }
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Right — availability */}
            <div className="flex items-center gap-2 z-10 sm:mr-16">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{
                  background: "#4ade80",
                  boxShadow: "0 0 6px #4ade80",
                }}
              />
              <span
                className="text-xs"
                style={{ color: "hsl(0 0% 60%)", fontFamily: "'Inter', sans-serif" }}
              >
                Available for projects
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
