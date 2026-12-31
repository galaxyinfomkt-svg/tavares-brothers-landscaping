'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, ImageIcon, ShieldCheck, Star } from 'lucide-react';
import { business, wp } from '@/lib/content';
import GHLForm from './GHLForm';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image — real landscaping work */}
      <div className="absolute inset-0">
        <Image
          src={wp('gl22140658868534')}
          alt="Professionally landscaped residential front yard with shrubs and manicured lawn by Tavares Brothers in Hudson, Massachusetts"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
      </div>

      {/* Content */}
      <div className="container-px relative z-10 grid items-center gap-12 pt-44 pb-16 max-lg:gap-7 max-lg:pt-40 max-lg:text-center lg:grid-cols-[1.1fr_minmax(380px,460px)] lg:gap-10 lg:pb-20">
        {/* Left: headline */}
        <div className="max-w-2xl max-lg:mx-auto">
          <motion.span
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sage backdrop-blur-sm max-lg:bg-sage max-lg:px-3.5 max-lg:py-1.5 max-lg:normal-case max-lg:tracking-normal max-lg:text-charcoal"
          >
            <ShieldCheck className="h-4 w-4" />
            Free Estimates · Licensed &amp; Insured · Since 1994
          </motion.span>

          <motion.h1
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
            className="mt-4 font-display text-[1.75rem] font-bold leading-[1.16] text-white sm:text-5xl lg:mt-6 lg:text-6xl lg:leading-tight"
          >
            <span className="max-lg:text-sage">Expert Landscaping Services</span> in Hudson, Massachusetts
          </motion.h1>

          <motion.p
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.24 }}
            className="mt-3 max-w-xl text-base leading-normal text-cream/90 max-lg:mx-auto max-lg:max-w-[460px] sm:text-xl lg:mt-6 lg:leading-relaxed"
          >
            Lawn care, gardening, commercial landscaping, and more — trusted by
            Hudson-area homeowners and businesses for over 25 years.
          </motion.p>

          <motion.div
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.36 }}
            className="mt-5 flex flex-col gap-2.5 max-lg:mx-auto max-lg:max-w-[460px] lg:mt-9 lg:flex-row lg:items-center lg:gap-4"
          >
            <a href={business.phoneHref} className="btn-primary min-h-[52px] max-lg:text-lg">
              <Phone className="h-4 w-4" />
              <span className="max-lg:hidden">Call</span> {business.phone}
            </a>
            <a href="#hero-form" className="btn-ghost min-h-[52px] max-lg:border-2 max-lg:text-base max-lg:normal-case lg:hidden">
              Get Your Free Estimate
            </a>
            <a href="#gallery" className="btn-ghost max-lg:hidden">
              <ImageIcon className="h-4 w-4" />
              View Our Work
            </a>
          </motion.div>

          <motion.div
            initial={{ y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-5 flex items-center gap-3 text-cream/85 max-lg:flex-wrap max-lg:justify-center max-lg:gap-1.5 lg:mt-9"
          >
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-sage text-sage" />
              ))}
            </div>
            <span className="text-sm font-medium">
              5.0 rating · Trusted across Hudson, Sudbury &amp; Marlborough
            </span>
          </motion.div>
        </div>

        {/* Right: native GHL form (transparent — no white card) */}
        <motion.div
          initial={{ y: 30 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
          className="w-full scroll-mt-28 lg:mt-24"
          id="hero-form"
        >
          <GHLForm instanceId="hero" title="Get a Free Estimate" height={440} />
        </motion.div>
      </div>
    </section>
  );
}
