"use client";

import dynamic from "next/dynamic";

// ssr: false guarantees Swiper (and its internal new Date() call) is only
// ever evaluated in the browser, never during the server prerender.
const PhotoSwiper = dynamic(() => import("./PhotoSwiper"), {
  ssr: false,
  loading: () => (
    <div
      className="photo-swiper photo-swiper--placeholder"
      aria-hidden="true"
    />
  ),
});

export default function PhotoSwiperLoader() {
  return <PhotoSwiper />;
}
