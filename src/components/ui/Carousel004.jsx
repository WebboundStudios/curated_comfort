import React from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Autoplay, EffectCreative, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import { cn } from "../../utils/cn";

export const Carousel_004 = ({
  images = [],
  className,
  showPagination = true,
  showNavigation = false,
  loop = true,
  autoplay = true,
  autoplayDelay = 2800,
  spaceBetween = 0,
}) => {
  const formattedImages = images.map((img, idx) => {
    if (typeof img === "string") {
      return { src: img, alt: `TT Interiors Showcase ${idx + 1}` };
    }
    return img;
  });

  const css = `
  .Carousal_004 {
    width: 100%;
    height: 520px;
    padding-bottom: 45px !important;
  }

  @media (max-width: 640px) {
    .Carousal_004 {
      height: 380px;
    }
  }

  .Carousal_004 .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 320px;
    border-radius: 20px;
    overflow: hidden;
  }

  .Carousal_004 .swiper-pagination-bullet {
    background: #8C6D46;
    opacity: 0.4;
    transition: all 0.3s ease;
  }

  .Carousal_004 .swiper-pagination-bullet-active {
    background: #8C6D46;
    opacity: 1;
    width: 24px;
    border-radius: 4px;
    position: relative;
    overflow: hidden;
  }

  ${
    autoplay
      ? `
  /* Autoplay progress — the active bullet fills over the autoplay
     delay, so the pagination doubles as a countdown to the next slide */
  .Carousal_004 .swiper-pagination-bullet-active::after {
    content: '';
    position: absolute;
    inset: 0;
    background: #E8E2D8;
    opacity: 0.55;
    transform-origin: left;
    transform: scaleX(0);
    animation: Carousel004BulletFill ${autoplayDelay / 1000}s linear forwards;
  }

  @keyframes Carousel004BulletFill {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  `
      : ""
  }

  .Carousal_004 .swiper-button-next,
  .Carousal_004 .swiper-button-prev {
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    background: rgba(21, 20, 15, 0.55);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border: 1px solid rgba(232, 226, 216, 0.35);
    transition: background 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
  }

  .Carousal_004 .swiper-button-next:hover,
  .Carousal_004 .swiper-button-prev:hover {
    background: #8C6D46;
    border-color: #8C6D46;
    transform: translateY(-50%) scale(1.08);
  }

  .Carousal_004 .swiper-button-disabled {
    opacity: 0 !important;
    pointer-events: none;
  }
  `;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.2,
      }}
      role="region"
      aria-label="Image carousel"
      className={cn("relative w-full flex items-center justify-center overflow-hidden", className)}
    >
      <style>{css}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <Swiper
          spaceBetween={spaceBetween}
          autoplay={
            autoplay
              ? {
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                }
              : false
          }
          keyboard={{ enabled: true }}
          effect="creative"
          grabCursor={true}
          slidesPerView="auto"
          centeredSlides={true}
          loop={loop}
          pagination={
            showPagination
              ? {
                  clickable: true,
                }
              : false
          }
          navigation={
            showNavigation
              ? {
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }
              : false
          }
          className="Carousal_004"
          creativeEffect={{
            prev: {
              shadow: true,
              origin: "left center",
              translate: ["-10%", 0, -200],
              rotate: [0, 100, 0],
            },
            next: {
              origin: "right center",
              translate: ["10%", 0, -200],
              rotate: [0, -100, 0],
            },
          }}
          modules={[EffectCreative, Pagination, Autoplay, Keyboard, ...(showNavigation ? [Navigation] : [])]}
        >
          {formattedImages.map((image, index) => (
            <SwiperSlide key={index} className="shadow-2xl border border-[#E8E2D8]/50">
              <img
                className="h-full w-full object-cover scale-105 rounded-2xl luxury-image-filter"
                src={image.src}
                alt={image.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </SwiperSlide>
          ))}
          {showNavigation && (
            <div>
              <div
                className="swiper-button-next after:hidden flex items-center justify-center"
                role="button"
                aria-label="Next slide"
              >
                <ChevronRightIcon className="h-5 w-5 text-[#F7F5EE]" />
              </div>
              <div
                className="swiper-button-prev after:hidden flex items-center justify-center"
                role="button"
                aria-label="Previous slide"
              >
                <ChevronLeftIcon className="h-5 w-5 text-[#F7F5EE]" />
              </div>
            </div>
          )}
        </Swiper>
      </motion.div>
    </motion.div>
  );
};