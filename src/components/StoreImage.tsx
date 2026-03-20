"use client";

/* eslint-disable @next/next/no-img-element */

import type { ImgHTMLAttributes } from "react";
import { useState } from "react";

interface StoreImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export default function StoreImage({
  src,
  alt,
  fallbackSrc = "/placeholders/storefront.svg",
  onError,
  ...rest
}: StoreImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <img
      {...rest}
      src={hasFailed ? fallbackSrc : src}
      alt={alt}
      onError={(event) => {
        if (!hasFailed) {
          setHasFailed(true);
        }

        onError?.(event);
      }}
    />
  );
}
