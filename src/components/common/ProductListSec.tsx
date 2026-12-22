'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { integralCF } from '@/styles/fonts';
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from '@/components/ui/carousel';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import { Product } from '@/types/product.types';
import Link from 'next/link';
import {
  gsap,
  ScrollTrigger,
  ANIMATION_DEFAULTS,
  prefersReducedMotion
} from '@/lib/gsap';

type ProductListSecProps = {
  title: string;
  category?: string;
  viewAllLink?: string;
  products?: Product[];
  loading?: boolean;
};

const ProductListSec = ({
  title,
  category,
  viewAllLink,
  products: customProducts,
  loading: customLoading
}: ProductListSecProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(
    customLoading !== undefined ? customLoading : !customProducts
  );

  useEffect(() => {
    if (customLoading !== undefined) {
      setLoading(customLoading);
    }
  }, [customLoading]);

  useEffect(() => {
    if (customProducts && customProducts.length > 0) {
      setProducts(customProducts);
      if (customLoading === undefined) setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      if (customProducts && customProducts.length > 0) return;

      try {
        const url = category
          ? `/api/products?category=${category}`
          : '/api/products';
        const response = await fetch(url);
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        if (customLoading === undefined) setLoading(false);
      }
    };

    fetchProducts();
  }, [category, customProducts, customLoading]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || loading) return;

    const ctx = gsap.context(() => {
      gsap.from('.product-sec-title', {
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

      const items = gsap.utils.toArray<HTMLElement>('.product-sec-item');
      if (items.length > 0) {
        gsap.from(items, {
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: ANIMATION_DEFAULTS.ease,
          scrollTrigger: {
            trigger: '.product-sec-carousel',
            start: ANIMATION_DEFAULTS.triggerStart,
            once: true
          }
        });
      }
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [loading, products.length]);

  return (
    <section ref={sectionRef} className='mx-auto max-w-frame text-center'>
      <h2
        className={cn([
          integralCF.className,
          'product-sec-title mb-8 text-[32px] capitalize md:mb-14 md:text-5xl'
        ])}
      >
        {title}
      </h2>
      <div className='product-sec-carousel'>
        <Carousel
          opts={{
            align: 'start'
          }}
          className='mb-6 w-full md:mb-9'
        >
          <CarouselContent className='mx-4 items-stretch space-x-4 sm:space-x-5 xl:mx-0'>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <CarouselItem
                    key={index}
                    className='h-full w-full max-w-[198px] pl-0 sm:max-w-[295px]'
                  >
                    <ProductSkeleton />
                  </CarouselItem>
                ))
              : products.map((product) => (
                  <CarouselItem
                    key={product.id}
                    className='product-sec-item h-full w-full max-w-[198px] pl-0 sm:max-w-[295px]'
                  >
                    <ProductCard data={product} />
                  </CarouselItem>
                ))}
          </CarouselContent>
        </Carousel>
        {viewAllLink && (
          <div className='w-full px-4 text-center sm:px-0'>
            <Link
              href={viewAllLink}
              className='group relative inline-block w-full overflow-hidden rounded-full border border-black/10 px-[54px] py-4 text-sm font-medium text-black transition-all hover:bg-[#F9CB43] sm:w-[218px] sm:text-base'
            >
              <span className='relative z-10'>View All</span>
              <div className='absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0'></div>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductListSec;
