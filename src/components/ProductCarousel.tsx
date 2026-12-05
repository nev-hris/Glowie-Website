import { useCallback, useEffect, useRef, useState } from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

type ProductCarouselProps = {
  isVisible: boolean; // the carousel can only be measured while the home page is showing
  onOrder: (productId: string) => void;
};

// Arrows on desktop, swipe + dots on phones
export default function ProductCarousel({ isVisible, onOrder }: ProductCarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Distance from one card to the next (card width + gap)
  function getCardStep(): number {
    const trackElement = track.current;
    const firstCard = trackElement?.querySelector("article");
    if (!trackElement || !firstCard) return 0;
    const gap = parseFloat(getComputedStyle(trackElement).columnGap) || 0;
    return firstCard.offsetWidth + gap;
  }

  // Greys out an arrow at the ends, and highlights the dot of the current card
  const updateControls = useCallback(() => {
    const trackElement = track.current;
    if (!trackElement) return;

    const maxScroll = trackElement.scrollWidth - trackElement.clientWidth;
    setCanGoBack(trackElement.scrollLeft > 1);
    setCanGoForward(trackElement.scrollLeft < maxScroll - 1);

    // At the very end, always highlight the last dot
    const atEnd = trackElement.scrollLeft >= maxScroll - 1;
    setActiveIndex(atEnd ? products.length - 1 : Math.round(trackElement.scrollLeft / getCardStep()));
  }, []);

  // Re-measure when the home page appears and whenever the window is resized
  useEffect(() => {
    if (isVisible) updateControls();
    window.addEventListener("resize", updateControls);
    return () => window.removeEventListener("resize", updateControls);
  }, [isVisible, updateControls]);

  function scrollByOneCard(direction: 1 | -1) {
    track.current?.scrollBy({ left: direction * getCardStep(), behavior: "smooth" });
  }

  function scrollToCard(index: number) {
    track.current?.scrollTo({ left: index * getCardStep(), behavior: "smooth" });
  }

  const arrowClassName =
    "grid size-[70px] shrink-0 place-items-center rounded-full border-[1.5px] border-cream-border bg-cream text-brown transition-[opacity,scale] duration-200 hover:scale-105 disabled:scale-100 disabled:opacity-40 max-md:size-[52px] max-sm:hidden";
  const arrowIconClassName = "size-[30px] stroke-[1.4] max-md:size-[22px]";

  return (
    <div className="px-4 pt-[1.4rem] pb-6 max-sm:px-0 max-sm:pt-4" aria-label="Our drinks">
      <div className="flex items-center justify-center gap-[clamp(1rem,4vw,3.5rem)]">
        <button className={arrowClassName} aria-label="Previous drinks" disabled={!canGoBack} onClick={() => scrollByOneCard(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={arrowIconClassName}>
            <path d="M15 4 7 12l8 8" />
          </svg>
        </button>

        {/* 1022px = exactly 4 cards (4 × 224px) + 3 gaps (3 × 42px) */}
        <div
          ref={track}
          onScroll={updateControls}
          className="no-scrollbar flex w-[1022px] max-w-full snap-x snap-mandatory gap-[42px] overflow-x-auto p-1 max-sm:w-full max-sm:scroll-pl-5 max-sm:gap-[14px] max-sm:overscroll-x-contain max-sm:px-5 max-sm:pt-[14px] max-sm:pb-2"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOrder={onOrder} />
          ))}
        </div>

        <button className={arrowClassName} aria-label="Next drinks" disabled={!canGoForward} onClick={() => scrollByOneCard(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={arrowIconClassName}>
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>
      </div>

      {/* Dots under the carousel (phones only). The current one becomes a longer pill */}
      <div className="mt-[0.8rem] hidden justify-center gap-2 max-sm:flex">
        {products.map((product, index) => (
          <button
            key={product.id}
            aria-label={`Show ${product.name}`}
            onClick={() => scrollToCard(index)}
            className={`h-2 rounded-[8px] transition-[width,background-color] duration-250 ${index === activeIndex ? "w-[22px] bg-brown" : "w-2 bg-cream-border"}`}
          />
        ))}
      </div>
    </div>
  );
}
