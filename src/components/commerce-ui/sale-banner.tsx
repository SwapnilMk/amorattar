'use client';

import React, { useEffect, useRef } from 'react';
import * as motion from 'framer-motion/client';
import { gsap, ANIMATION_DEFAULTS, prefersReducedMotion } from '@/lib/gsap';

function SaleBanner() {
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
        '.sale-banner-stagger',
        {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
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
      className='relative overflow-hidden rounded-lg bg-gradient-to-r from-[#273F4F] to-[#273F4F]/90'
    >
      {/* Attar-themed background patterns */}
      <div className='absolute inset-0'>
        <svg
          className='absolute left-0 top-0 h-full w-full'
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
        >
          <circle cx='80%' cy='60%' r='100' fill='#F9CB43' fillOpacity='0.1' />
          <circle cx='50%' cy='20%' r='40' fill='#F9CB43' fillOpacity='0.1' />
          <path
            d='M0 20 L40 0 L40 40 Z'
            fill='#F9CB43'
            fillOpacity='0.1'
            transform='translate(20, 40)'
          />
          <path
            d='M0 20 L40 0 L40 40 Z'
            fill='#F9CB43'
            fillOpacity='0.1'
            transform='translate(460, 140) rotate(180)'
          />
        </svg>
      </div>

      <div className='relative z-10 px-6 py-8 md:px-10'>
        <div className='mx-auto max-w-4xl'>
          <div className='sale-banner-stagger mb-2 flex items-center justify-center'>
            <div className='rounded-full bg-[#F9CB43] bg-opacity-20 px-4 py-1 text-sm font-medium uppercase tracking-wider text-white backdrop-blur-sm'>
              Limited Time Offer
            </div>
          </div>

          <h2 className='sale-banner-stagger mb-3 text-center text-3xl font-extrabold uppercase tracking-wide text-white md:text-4xl lg:text-5xl'>
            Premium Attar Collection
          </h2>

          <div className='sale-banner-stagger mb-4 flex justify-center'>
            <div className='relative'>
              <div className='text-center text-5xl font-bold text-[#F9CB43] md:text-6xl'>
                25% OFF
              </div>
              <div className='absolute -right-6 -top-1 rotate-12 rounded-md border-2 border-[#F9CB43] bg-[#F9CB43] bg-opacity-20 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm'>
                EXCLUSIVE
              </div>
            </div>
          </div>

          <p className='sale-banner-stagger mb-6 text-center text-lg text-white text-opacity-90'>
            Discover our exquisite collection of traditional attars and modern
            perfumes. Each fragrance tells a unique story of ancient traditions
            and contemporary elegance.
          </p>

          <div className='sale-banner-stagger flex flex-col items-center justify-center space-y-3 sm:flex-row sm:space-x-4 sm:space-y-0'>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='rounded-md bg-[#F9CB43] px-6 py-3 font-medium text-[#273F4F] transition-all hover:bg-[#F9CB43]/90'
            >
              Shop Attar Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='rounded-md border border-white border-opacity-40 bg-transparent px-6 py-3 font-medium text-white transition-all hover:bg-white hover:bg-opacity-10'
            >
              View All Fragrances
            </motion.button>
          </div>

          <div className='sale-banner-stagger mt-4 text-center text-sm text-white text-opacity-80'>
            * Offer valid until August 31st. Cannot be combined with other
            promotions.
          </div>
        </div>
      </div>
    </div>
  );
}

export default SaleBanner;
