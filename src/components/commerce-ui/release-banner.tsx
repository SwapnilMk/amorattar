'use client';

import React, { useEffect, useRef } from 'react';
import * as motion from 'framer-motion/client';
import Link from 'next/link';
import { gsap, ANIMATION_DEFAULTS, prefersReducedMotion } from '@/lib/gsap';

function ReleaseBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !bannerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bannerRef.current,
          start: ANIMATION_DEFAULTS.triggerStart,
          once: true
        }
      });

      tl.from(bannerRef.current, {
        y: 44,
        opacity: 0,
        duration: 0.7,
        ease: ANIMATION_DEFAULTS.ease
      }).from(
        '.release-banner-stagger',
        {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: ANIMATION_DEFAULTS.ease
        },
        '-=0.4'
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bannerRef}
      className='relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-[#273F4F] to-[#273F4F]/90 p-8 text-white shadow-xl'
    >
      {/* Animated background elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className='absolute -left-16 -top-16 h-32 w-32 rounded-full bg-[#F9CB43]'
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className='absolute right-10 top-5 h-12 w-12 rounded-full bg-[#F9CB43]'
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5
          }}
          className='absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[#F9CB43]'
        />
      </div>

      <div className='relative z-10 flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0'>
        <div>
          <p className='release-banner-stagger mb-2 inline-block rounded-full bg-[#F9CB43]/20 px-3 py-1 text-sm font-semibold tracking-wider backdrop-blur-sm'>
            NEW ARRIVALS
          </p>
          <h1 className='release-banner-stagger text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl'>
            Exotic <span className='text-[#F9CB43]'>Attars</span>
          </h1>
          <p className='release-banner-stagger mt-3 max-w-2xl text-sm text-white/80 md:text-base'>
            Discover our latest collection of handcrafted attars and perfumes,
            featuring rare oud blends and floral essences. Limited edition
            fragrances that tell your unique story.
          </p>
        </div>

        <div className='release-banner-stagger'>
          <Link href='/shop?category=attars'>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='group relative overflow-hidden rounded-full bg-[#F9CB43] px-8 py-3 font-medium text-[#273F4F] shadow-md transition-all hover:shadow-lg'
            >
              <motion.span
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.3 }}
                className='absolute inset-0 h-full w-1/2 bg-gradient-to-r from-white/20 via-transparent to-transparent'
              />
              Explore Attars
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
                className='ml-2 inline-block'
              >
                →
              </motion.span>
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ReleaseBanner;
