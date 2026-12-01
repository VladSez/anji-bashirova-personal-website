"use client";

import { useInView } from "react-intersection-observer";
import { useCallback, useEffect, useRef } from "react";

interface VideoProps {
  src: string;
  fallbackImg: string;
  label: string;
}

export const Video = ({ src, fallbackImg, label }: VideoProps) => {
  const [inViewRef, inView] = useInView({
    threshold: 0.5,
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  const setRefs = useCallback(
    (node: HTMLVideoElement | null) => {
      // Ref's from useRef needs to have the node assigned to `current`
      videoRef.current = node;
      // Callback refs, like the one from `useInView`, is a function that takes the node as an argument
      inViewRef(node);
    },
    [inViewRef]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    // The video only starts downloading once it scrolls into view
    // (preload="none"), so it doesn't compete with images on first load.
    if (inView) {
      video.play().catch(() => {
        // Autoplay can be blocked (e.g. low-power mode); the poster stays visible.
      });
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <div className="relative">
      <div
        style={{
          paddingBottom: (2 / 2.67) * 100 + "%", // keeps aspect ratio
        }}
      />
      <video
        className="absolute top-0 left-0 w-full h-full cursor-pointer"
        muted
        loop
        playsInline
        preload="none"
        ref={setRefs}
        poster={fallbackImg}
        aria-label={label}
        onClick={(event) => {
          const video = event.currentTarget;
          if (video.paused) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }}
      >
        <source src={src} type="video/mp4" />
        <p> Sorry, your browser doesn&apos;t support embedded videos.</p>
      </video>
    </div>
  );
};
