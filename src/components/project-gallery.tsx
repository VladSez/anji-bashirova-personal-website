"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  title: string;
  images: readonly StaticImageData[];
}

export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const altFor = (index: number) => `${title} - Image ${index + 1}`;

  const open = (index: number) => {
    setOpenIndex(index);
    setZoomed(false);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const go = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + delta + images.length) % images.length
      );
      setZoomed(false);
    },
    [images.length]
  );

  // Stop the page behind the viewer from scrolling while it is open.
  useEffect(() => {
    if (openIndex === null) return;
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, [openIndex]);

  const toggleZoom = (event: React.MouseEvent<HTMLImageElement>) => {
    if (zoomed) {
      setZoomed(false);
      return;
    }

    // Remember where the user clicked so the zoomed view centres on that spot.
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;
    setZoomed(true);

    requestAnimationFrame(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      scroller.scrollLeft = rx * scroller.scrollWidth - scroller.clientWidth / 2;
      scroller.scrollTop = ry * scroller.scrollHeight - scroller.clientHeight / 2;
    });
  };

  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      <div className="grid gap-8 justify-center pb-14">
        {images.map((image, index) => (
          <a
            key={index}
            href={image.src}
            target="_blank"
            rel="noopener"
            aria-label={`View ${altFor(index)} full screen`}
            className="rounded-lg w-full md:w-[800px] block relative cursor-zoom-in"
            onClick={(event) => {
              // Let cmd/ctrl/shift/middle-click open the original in a new tab.
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              event.preventDefault();
              open(index);
            }}
          >
            <Image
              src={image}
              alt={altFor(index)}
              placeholder="blur"
              // The first image is the LCP element; the rest lazy-load.
              preload={index === 0}
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </a>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${title} image viewer`}
        className="m-0 h-dvh w-dvw max-h-none max-w-none border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
        onClose={() => {
          setOpenIndex(null);
          setZoomed(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          if (event.key === "ArrowLeft") go(-1);
        }}
      >
        {current && openIndex !== null && (
          <div className="flex h-full select-none flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <span className="tabular-nums text-gray-600">
                {openIndex + 1} / {images.length}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={current.src}
                  target="_blank"
                  rel="noopener"
                  className="text-gray-600 hover:text-gray-900 hover:underline"
                >
                  Open original ↗
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="p-1 text-gray-900 hover:text-gray-600"
                  aria-label="Close image viewer"
                  autoFocus
                >
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              className={cn(
                "relative min-h-0 flex-1",
                zoomed
                  ? "overflow-auto"
                  : "flex items-center justify-center px-4 pb-4 sm:px-16"
              )}
              onClick={(event) => {
                // Clicking the empty area around the image closes the viewer.
                if (event.target === event.currentTarget) close();
              }}
            >
              <Image
                key={`${current.src}-${zoomed}`}
                src={current}
                alt={altFor(openIndex)}
                placeholder="blur"
                // Zoomed view shows the untouched original at full resolution.
                unoptimized={zoomed}
                sizes="100vw"
                onClick={toggleZoom}
                className={cn(
                  zoomed
                    ? "m-auto block max-w-none cursor-zoom-out"
                    : "h-auto max-h-full w-auto max-w-full cursor-zoom-in object-contain"
                )}
              />

              {/* Desktop: arrows float at the sides of the image. */}
              {images.length > 1 && !zoomed && (
                <>
                  <NavButton
                    direction="prev"
                    onClick={() => go(-1)}
                    className="absolute left-4 top-1/2 hidden -translate-y-1/2 sm:block"
                  />
                  <NavButton
                    direction="next"
                    onClick={() => go(1)}
                    className="absolute right-4 top-1/2 hidden -translate-y-1/2 sm:block"
                  />
                </>
              )}
            </div>

            {/* Mobile: arrows sit in a bar below the image so they don't cover it. */}
            {images.length > 1 && !zoomed && (
              <div className="flex items-center justify-center gap-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 sm:hidden">
                <NavButton direction="prev" onClick={() => go(-1)} />
                <NavButton direction="next" onClick={() => go(1)} />
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

function NavButton({
  direction,
  onClick,
  className,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
}) {
  const isPrev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Previous image" : "Next image"}
      className={cn(
        // The button only positions; the inner span scales so a
        // -translate-y-1/2 centering isn't overridden by the active transform.
        "group select-none rounded-full [-webkit-tap-highlight-color:transparent] focus-visible:outline-none",
        className
      )}
    >
      <span className="flex items-center justify-center rounded-full border border-gray-200 bg-white p-3 text-gray-900 shadow-md transition duration-150 ease-out hover:bg-gray-100 hover:shadow-lg group-active:scale-90 group-focus-visible:ring-2 group-focus-visible:ring-gray-900 motion-reduce:transition-none motion-reduce:group-active:scale-100">
      <svg
        className="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d={isPrev ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
        />
      </svg>
      </span>
    </button>
  );
}
