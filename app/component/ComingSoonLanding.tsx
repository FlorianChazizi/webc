import React, { FC } from "react";
import { motion } from "framer-motion";

// ComingSoonLanding.tsx
// Single-file React (TSX) component styled with Tailwind
// Default export a component you can drop into a Next.js or Vite + React app.

const ComingSoonLanding: FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full rounded-2xl bg-white/6 backdrop-blur-md border border-white/8 shadow-2xl p-10 md:p-16">
        {/* Logo / brand area */}
        <header className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold text-lg">
            FC
          </div>
          <div>
            <h1 className="text-white text-lg font-semibold">Florian Chazizi</h1>
            <p className="text-sm text-white/70">We&apos;ll be back online shortly</p>
          </div>
        </header>

        {/* Main message card */}
        <main className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">We will be back soon</h2>
          <p className="max-w-xl text-white/70">We&apos;re performing some maintenance to improve the experience. Thanks for your patience — we&apos;ll be back up shortly.</p>

          {/* Small animated indicator using framer-motion */}
          <motion.div
            aria-hidden
            className="flex items-center gap-2 mt-2"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {},
            }}
          >
            <motion.span
              className="w-3 h-3 rounded-full bg-white/80"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: 0 }}
            />
            <motion.span
              className="w-3 h-3 rounded-full bg-white/70"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.1, delay: 0.15 }}
            />
            <motion.span
              className="w-3 h-3 rounded-full bg-white/60"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.0, delay: 0.3 }}
            />
          </motion.div>

          {/* Optional small form to collect email (non-functional placeholder) */}
          {/* <form className="mt-4 w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email" className="sr-only">Email for updates</label>
            <div className="flex rounded-lg overflow-hidden border border-white/10">
              <input
                id="email"
                type="email"
                placeholder="Enter your email for updates"
                className="flex-1 px-4 py-3 bg-transparent text-white placeholder:text-white/40 focus:outline-none"
                aria-label="Email for updates"
              />
              <button
                type="submit"
                className="px-4 py-3 bg-white/8 hover:bg-white/12 text-white font-medium"
              >
                Notify me
              </button>
            </div>
            <p className="text-xs text-white/50 mt-2">We&apos;ll never share your email. This is just a placeholder form.</p>
          </form> */}
        </main>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Web Crafts Florian Chazizi — All rights reserved
        </footer>
      </div>
    </div>
  );
};

export default ComingSoonLanding;
