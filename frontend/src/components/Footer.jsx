
import {
  Coffee,
  Instagram,
  Facebook,
  ArrowUpRight,
  ArrowUp
} from "lucide-react";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const linkStyle =
    "transition-colors duration-300 hover:text-[#d4a56a] hover:translate-x-1 inline-block";

  return (
    <footer className="border-t border-white/10 bg-[#1b110c]">

      <div className="container-width grid gap-10 px-5 py-14 sm:py-16 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">

        {/* BRAND */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <Link
            to="/"
            className="inline-flex items-center gap-2 font-['Playfair_Display'] text-2xl font-bold"
          >
            <Coffee className="text-gold" size={29} />
            Brew <span className="text-gold">&</span> Bliss
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-[#b9aaa0]">
            A little pause, a better day. Thoughtfully sourced beans,
            carefully crafted cups, and moments worth slowing down for.
          </p>

          {/* SOCIAL LINKS */}
          <div className="mt-6 flex gap-3">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gold transition duration-300 hover:-translate-y-1 hover:border-[#d4a56a] hover:bg-[#d4a56a] hover:text-[#21150f]"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gold transition duration-300 hover:-translate-y-1 hover:border-[#d4a56a] hover:bg-[#d4a56a] hover:text-[#21150f]"
            >
              <Facebook size={18} />
            </a>

          </div>
        </motion.div>

        {/* EXPLORE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >

          <h4 className="mb-5 text-xs font-bold tracking-[.2em] text-gold">
            EXPLORE
          </h4>

          <div className="flex flex-col items-start gap-4 text-sm text-[#b9aaa0]">

            <Link to="/menu" className={linkStyle}>
              Our coffee
            </Link>

            <Link to="/#story" className={linkStyle}>
              Our story
            </Link>

            <Link to="/orders" className={linkStyle}>
              Your orders
            </Link>

            <Link to="/cart" className={linkStyle}>
              Shopping bag
            </Link>

          </div>
        </motion.div>

        {/* CONTACT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >

          <h4 className="mb-5 text-xs font-bold tracking-[.2em] text-gold">
            COME SAY HELLO
          </h4>

          <p className="text-sm leading-7 text-[#b9aaa0]">
            Made with care, served with warmth.
            <br />
            Monday – Sunday
            <br />
            8:00 AM – 9:00 PM
          </p>

          <a
            href="mailto:hello@brewandbliss.com"
            className="mt-4 inline-flex items-center gap-2 text-sm text-gold transition hover:gap-3"
          >
            Get in touch
            <ArrowUpRight size={15} />
          </a>

        </motion.div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">

        <div className="container-width flex flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:text-left">

          <p className="text-[11px] leading-6 text-[#b9aaa0] sm:text-xs">
            © {new Date().getFullYear()} Brew & Bliss.
            Crafted for coffee lovers.
          </p>

          <button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-gold transition duration-300 hover:-translate-y-1 hover:border-[#d4a56a]"
          >
            Back to top
            <ArrowUp size={14} />
          </button>

        </div>

      </div>

    </footer>
  );
}
