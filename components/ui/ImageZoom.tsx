"use client";

import Zoom from "react-medium-image-zoom";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageZoom({ src, alt, className = "" }: ImageZoomProps) {
  return (
    <Zoom>
      <img src={src} alt={alt} className={`cursor-zoom-in rounded-2xl object-cover ${className}`} />
    </Zoom>
  );
}
