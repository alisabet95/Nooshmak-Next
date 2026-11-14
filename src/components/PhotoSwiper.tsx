//components/PhotoSwiper.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard, A11y, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import { photos } from "@/lib/photos";

export default function PhotoSwiper() {
  const [index, setIndex] = useState(0);

  return (
    <div className="photo-swiper">
      <div className="photo-swiper__frame-wrap">
        <Swiper
          modules={[Navigation, Keyboard, A11y, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          navigation={{ prevEl: ".nooshmak-prev", nextEl: ".nooshmak-next" }}
          keyboard={{ enabled: true }}
          a11y={{
            prevSlideMessage: "Previous photo",
            nextSlideMessage: "Next photo",
          }}
          onSlideChange={(swiper: SwiperType) => setIndex(swiper.activeIndex)}
          className="photo-swiper__inner"
        >
          {photos.map((photo, i) => (
            <SwiperSlide key={photo.src}>
              <div className="photo-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 420px"
                  className="photo-frame__img"
                  priority={i === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          className="nooshmak-prev photo-swiper__arrow photo-swiper__arrow--prev"
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          type="button"
          className="nooshmak-next photo-swiper__arrow photo-swiper__arrow--next"
          aria-label="Next photo"
        >
          ›
        </button>

        <div className="photo-swiper__counter" aria-live="polite">
          {index + 1} / {photos.length}
        </div>
      </div>

      <div
        className="photo-swiper__dots"
        role="tablist"
        aria-label="Choose photo"
      >
        {photos.map((_, i) => (
          <span
            key={i}
            className={`dot${i === index ? " dot--active" : ""}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
