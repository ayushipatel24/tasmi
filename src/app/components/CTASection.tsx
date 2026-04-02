import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="bg-black py-28 md:py-40 px-6">
      <div ref={ref} className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-badge liquid-glass">Begin</span>
        </motion.div>

        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl text-white mb-6"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: 'italic',
            letterSpacing: '-0.04em',
            lineHeight: '0.9',
          }}
        >
          Your next website
          <br />
          starts here.
        </motion.h2>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/70 max-w-md mx-auto mb-10"
          style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, fontSize: '1.05rem' }}
        >
          Book a free strategy call and explore what AI-powered design can become.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button className="liquid-glass-strong rounded-full px-8 py-3.5 flex items-center gap-2 text-white hover:bg-white/10 transition-colors duration-300">
            Book a Call
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="liquid-glass rounded-full px-8 py-3.5 flex items-center gap-2 text-white/80 font-light hover:text-white transition-colors duration-300">
            View Pricing
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
