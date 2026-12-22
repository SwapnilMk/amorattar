'use client';

// src/components/layout/FragranceStyle.tsx
import { cn } from '@/lib/utils';
import { integralCF } from '@/styles/fonts';
import React, { useEffect, useRef } from 'react';
import DressStyleCard from './DressStyleCard';
import { gsap, ANIMATION_DEFAULTS, prefersReducedMotion } from '@/lib/gsap';

const FragranceStyle = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.dress-style-title', {
        y: 44,
        opacity: 0,
        duration: ANIMATION_DEFAULTS.duration,
        ease: ANIMATION_DEFAULTS.ease,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: ANIMATION_DEFAULTS.triggerStart,
          once: true
        }
      });

      gsap.from('.dress-style-row', {
        y: 48,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: ANIMATION_DEFAULTS.ease,
        scrollTrigger: {
          trigger: '.dress-style-grid',
          start: ANIMATION_DEFAULTS.triggerStart,
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className='px-4 xl:px-0'>
      <section
        ref={sectionRef}
        className='mx-auto max-w-frame rounded-[40px] bg-[#F0F0F0] px-6 pb-6 pt-10 text-center md:p-[70px]'
      >
        <h2
          className={cn([
            integralCF.className,
            'dress-style-title mb-8 text-[32px] capitalize leading-[36px] text-[#273F4F] md:mb-14 md:text-5xl'
          ])}
        >
          Browse by Fragrance Style
        </h2>
        <div className='dress-style-grid'>
          <div className='dress-style-row mb-4 flex flex-col space-y-4 sm:mb-5 sm:flex-row sm:space-x-5 sm:space-y-0 md:h-[289px]'>
            <DressStyleCard
              title='Floral'
              url='/shop#floral'
              className="h-[190px] bg-[url('/images/fragrances/Floral.jpg')] bg-cover bg-center backdrop-blur-sm md:max-w-[260px] lg:max-w-[360px] xl:max-w-[407px]"
            />
            <DressStyleCard
              title='Woody'
              url='/shop#woody'
              className="h-[190px] bg-[url('/images/fragrances/Woody.jpg')] bg-cover bg-center backdrop-blur-sm md:max-w-[684px]"
            />
          </div>
          <div className='dress-style-row flex flex-col space-y-5 sm:flex-row sm:space-x-5 sm:space-y-0 md:h-[289px]'>
            <DressStyleCard
              title='Citrus'
              url='/shop#citrus'
              className="h-[190px] bg-[url('/images/fragrances/Citrus.jpg')] bg-cover bg-center backdrop-blur-sm md:max-w-[684px]"
            />
            <DressStyleCard
              title='Oriental'
              url='/shop#oriental'
              className="h-[190px] bg-[url('/images/fragrances/Oriental.jpg')] bg-cover bg-center backdrop-blur-sm md:max-w-[260px] lg:max-w-[360px] xl:max-w-[407px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FragranceStyle;
