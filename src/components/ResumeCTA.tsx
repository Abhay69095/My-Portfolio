import { motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';

interface ResumeCTAProps {
  onOpenResume: () => void;
}

export default function ResumeCTA({ onOpenResume }: ResumeCTAProps) {
  return (
    <section className="bg-[#151515] text-[#FAFAF7] py-24 md:py-36 relative overflow-hidden">
      {/* Subtle Architectural Grid Lines */}
      <div className="absolute inset-0 opacity-10 architectural-grid pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Headline (Cols 1-8) */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-[#A34B32]" />
              <span className="text-xs font-mono-custom tracking-[0.25em] text-[#A34B32] uppercase font-semibold">
                AVAILABLE FOR HIRE & COLLABORATION
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95] font-sans-custom uppercase"
            >
              LET'S BUILD
              <br />
              <span className="font-serif-custom italic font-normal text-[#A34B32] lowercase">
                something
              </span>
              <br />
              USEFUL.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 md:mt-8 text-base md:text-lg text-neutral-400 font-sans-custom max-w-xl"
            >
              Open to opportunities in web development, software engineering and SAP ABAP / S/4HANA enterprise solutions.
            </motion.p>
          </div>

          {/* Action Buttons (Cols 9-12) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4"
          >
            <button
              onClick={onOpenResume}
              data-cursor="CV"
              className="group flex items-center justify-between px-8 py-5 bg-[#FAFAF7] text-[#111111] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] hover:text-[#FAFAF7] transition-all"
            >
              <span>VIEW RESUME</span>
              <ArrowUpRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <a
              href="#contact"
              data-cursor="TALK"
              className="group flex items-center justify-between px-8 py-5 border border-neutral-700 hover:border-[#FAFAF7] text-[#FAFAF7] font-mono-custom text-xs font-bold tracking-widest uppercase transition-all"
            >
              <span>CONTACT ME</span>
              <Mail className="w-4 h-4 text-[#A34B32] group-hover:text-[#FAFAF7] transition-colors" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
