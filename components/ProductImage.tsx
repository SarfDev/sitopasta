"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export default function ProductImage({ src, alt, fill, sizes, className, priority, width, height }: ProductImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`bg-[#C4A882]/20 flex items-center justify-center ${fill ? "absolute inset-0" : ""} ${className || ""}`}
        style={!fill && width ? { width, height } : undefined}
      >
        <span className="text-[#C4A882]/60 text-xs text-center px-4">Immagine prodotto</span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        className={className}
        priority={priority}
        onError={() => setError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 400}
      height={height || 400}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}
