'use client';

import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef } from 'react';
import { AnimatedGridPattern } from '@/components/ui/features/animated-grid-pattern';
import { gsap, ANIMATION_DEFAULTS, prefersReducedMotion } from '@/lib/gsap';

const Header = () => {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !headerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: ANIMATION_DEFAULTS.ease,
          duration: 0.75
        }
      });

      tl.from('.hero-title-line', {
        y: 48,
        opacity: 0,
        rotate: 2,
        stagger: 0.12
      })
        .from(
          '.hero-subtitle',
          {
            y: 28,
            opacity: 0,
            duration: 0.65
          },
          '-=0.45'
        )
        .from(
          '.hero-cta',
          {
            y: 24,
            opacity: 0,
            scale: 0.96,
            duration: 0.6
          },
          '-=0.4'
        )
        .from(
          '.hero-stat',
          {
            y: 24,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6
          },
          '-=0.35'
        )
        .from(
          '.hero-visual',
          {
            y: 40,
            opacity: 0,
            scale: 0.95,
            duration: 0.85
          },
          '-=0.65'
        );

      gsap.to('.hero-visual-parallax', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={headerRef} className='overflow-hidden bg-[#f5f5f5] pt-10 md:pt-20'>
      <div className='relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-[#f5f5f5]'>
        <AnimatedGridPattern
          numSquares={50}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className={cn(
            '[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]',
            'inset-x-0 inset-y-[-30%] h-[200%] skew-y-12'
          )}
        />
        <div className='mx-auto grid grid-cols-1 md:max-w-frame md:grid-cols-2 lg:grid-cols-2'>
          <section className='max-w-frame px-4'>
            <h2
              className={cn([
                'mb-5 flex flex-col text-4xl font-semibold leading-[1.2] lg:mb-8 lg:text-[58px]'
              ])}
            >
              <span className='hero-title-line bg-gradient-to-r from-[#273F4F] via-[#273F4F] to-[#273F4F] bg-clip-text leading-[1.2] text-transparent'>
                Discover Scents That
              </span>
              <span className='hero-title-line bg-gradient-to-r from-[#273F4F] via-[#273F4F] to-[#273F4F] bg-clip-text leading-[1.2] text-transparent'>
                Define Your Essence
              </span>
            </h2>
            <p className='hero-subtitle mb-6 max-w-[545px] text-sm text-black/60 lg:mb-8 lg:text-base'>
              Explore our exquisite range of attars and perfumes, handcrafted to
              capture your unique spirit and elevate every moment with timeless
              fragrance.
            </p>
            <div className='hero-cta'>
              <Link
                href='/shop'
                className='group relative mb-5 inline-block w-full overflow-hidden rounded-full bg-[#F9CB43] px-14 py-4 text-center font-semibold text-black transition-all duration-300 hover:bg-[#F9CB43]/90 hover:text-black md:mb-12 md:w-52'
              >
                <span className='relative z-10'>Shop Now</span>
                <div className='absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0'></div>
              </Link>
            </div>
            <div className='flex flex-wrap items-center justify-center sm:flex-nowrap md:mb-[116px] md:h-full md:max-h-11 md:justify-start md:space-x-3 lg:max-h-[52px] lg:space-x-6 xl:max-h-[68px] xl:space-x-8'>
              <div className='hero-stat flex flex-col'>
                <span className='text-2xl font-bold text-[#273F4F] md:text-xl lg:text-3xl xl:mb-2 xl:text-[40px]'>
                  <AnimatedCounter from={0} to={50} />+
                </span>
                <span className='text-nowrap text-xs text-black/60 xl:text-base'>
                  Premium Fragrances
                </span>
              </div>
              <Separator
                className='ml-6 h-12 bg-black/10 md:ml-0 md:h-full'
                orientation='vertical'
              />
              <div className='hero-stat ml-6 flex flex-col md:ml-0'>
                <span className='text-2xl font-bold text-[#273F4F] md:text-xl lg:text-3xl xl:mb-2 xl:text-[40px]'>
                  <AnimatedCounter from={0} to={1000} />+
                </span>
                <span className='text-nowrap text-xs text-black/60 xl:text-base'>
                  Scent Variations
                </span>
              </div>
              <Separator
                className='ml-6 hidden bg-black/10 sm:block sm:h-12 md:ml-0 md:h-full'
                orientation='vertical'
              />
              <div className='hero-stat mt-3 flex w-full flex-col text-center sm:ml-6 sm:mt-0 sm:w-auto sm:text-left md:ml-0'>
                <span className='text-2xl font-bold text-[#273F4F] md:text-xl lg:text-3xl xl:mb-2 xl:text-[40px]'>
                  <AnimatedCounter from={0} to={5000} />+
                </span>
                <span className='text-nowrap text-xs text-black/60 xl:text-base'>
                  Happy Customers
                </span>
              </div>
            </div>
          </section>
          <section className='hero-visual relative min-h-[448px] bg-cover bg-top bg-no-repeat md:min-h-[428px] md:px-4 xl:bg-[center_top_-1.6rem]'>
            <div className='hero-visual-parallax relative h-full min-h-[448px] w-full md:min-h-[428px]'>
              <Image
                priority
                src='/icons/big-star.svg'
                height={104}
                width={104}
                alt='big star'
                className='lg:max-h-max-w-24 absolute right-7 top-12 max-h-[76px] max-w-[76px] animate-[spin_4s_infinite] lg:max-w-24 xl:right-0 xl:max-h-[104px] xl:max-w-[104px]'
              />
              <Image
                priority
                src='/images/banner/banner.png'
                height={700}
                width={700}
                alt='attars'
                className='absolute left-1/2 top-1/2 max-h-[500px] max-w-[500px] -translate-x-1/2 -translate-y-1/2 animate-[float_3s_ease-in-out_infinite] md:max-h-[600px] md:max-w-[600px]'
              />
              <Image
                priority
                src='/icons/small-star.svg'
                height={56}
                width={56}
                alt='small star'
                className='absolute left-7 top-36 max-h-11 max-w-11 animate-[spin_3s_infinite] sm:top-64 md:left-0 md:top-44 md:max-h-14 md:max-w-14 lg:top-56'
              />
            </div>
          </section>
        </div>
      </div>
    </header>
  );
};

export default Header;
