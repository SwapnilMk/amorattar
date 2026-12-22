'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { integralCF } from '@/styles/fonts';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from '@/components/ui/carousel';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { useIsClient, useMediaQuery } from 'usehooks-ts';

import ReviewCard from '@/components/common/ReviewCard';
import { Review } from '@/types/review.types';
import { toast } from 'sonner';
import {
  gsap,
  ScrollTrigger,
  ANIMATION_DEFAULTS,
  prefersReducedMotion
} from '@/lib/gsap';

const Reviews = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isClient = useIsClient();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('/api/reviews');
        if (!response.ok) throw new Error('Failed to fetch reviews');
        const data = await response.json();
        setReviews(data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        toast.error('Failed to fetch reviews');
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    if (
      prefersReducedMotion() ||
      !isClient ||
      loading ||
      reviews.length === 0 ||
      !sectionRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.reviews-title', {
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

      gsap.from('.reviews-carousel-wrap', {
        x: 60,
        opacity: 0,
        duration: 0.75,
        ease: ANIMATION_DEFAULTS.ease,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: ANIMATION_DEFAULTS.triggerStart,
          once: true
        }
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isClient, loading, reviews.length]);

  if (!isClient || loading) return null;
  if (reviews.length === 0) return null;

  return (
    <section ref={sectionRef} className='overflow-hidden'>
      <div className='reviews-carousel-wrap'>
        <Carousel
          setApi={setApi}
          opts={{
            align: 'center',
            loop: true
          }}
          className='relative mb-6 w-full md:mb-9'
        >
          <div className='relative mx-auto mb-6 flex max-w-frame items-end px-4 sm:items-center md:mb-10 xl:px-0'>
            <h2
              className={cn([
                integralCF.className,
                'reviews-title mr-auto text-[32px] capitalize leading-[36px] md:text-5xl'
              ])}
            >
              OUR HAPPY CUSTOMERS
            </h2>
            <div className='ml-2 flex items-center space-x-1'>
              <CarouselPrevious variant='ghost' className='text-2xl' disabled={false}>
                <FaArrowLeft />
              </CarouselPrevious>
              <CarouselNext variant='ghost' className='text-2xl' disabled={false}>
                <FaArrowRight />
              </CarouselNext>
            </div>
          </div>
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem
                key={review.id}
                className='w-full max-w-[358px] pl-5 sm:max-w-[400px]'
              >
                <ReviewCard
                  className='h-full'
                  data={review}
                  isDate={true}
                  blurChild={
                    reviews.length >= 6 && (
                      <div
                        className={cn([
                          isDesktop
                            ? (current + 1 === count
                                ? 0
                                : current + 1 > count
                                  ? 1
                                  : current + 1) === index &&
                              'backdrop-blur-[2px]'
                            : (current === count ? 0 : current) === index &&
                              'backdrop-blur-[2px]',
                          isDesktop
                            ? (current === 1
                                ? count - 2
                                : current === 2
                                  ? count - 1
                                  : current - 3) === index &&
                              'backdrop-blur-[2px]'
                            : (current === 1
                                ? count - 1
                                : current === 2
                                  ? 0
                                  : current - 2) === index &&
                              'backdrop-blur-[2px]',
                          'absolute right-0 top-0 z-10 h-full w-full bg-white/10'
                        ])}
                      />
                    )
                  }
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Reviews;
