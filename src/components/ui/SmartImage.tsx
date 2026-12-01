import { useState } from "react";
import { FALLBACK_IMAGE, type MediaImage } from "@/data/media";

interface SmartImageProps {
  image: MediaImage;
  /** Use the lighter `thumb` version (cards, grids). */
  useThumb?: boolean;
  /** Tailwind classes for the frame, e.g. an aspect ratio. */
  className?: string;
  imgClassName?: string;
  /** Set for above-the-fold hero images to optimise LCP (`eager` + `fetchPriority="high"`). */
  priority?: boolean;
  /** Override the alt text, or pass "" for purely decorative use. */
  alt?: string;
}

/**
 * Framed, cropped image with explicit dimensions (zero CLS), LCP priority
 * hints on hero media, lazy decoding below the fold, and automatic fallback.
 */
export default function SmartImage({
  image,
  useThumb = false,
  className = "",
  imgClassName = "",
  priority = false,
  alt,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const [failed, setFailed] = useState(false);
  const usingThumb = useThumb && Boolean(image.thumb);
  const source = failed ? FALLBACK_IMAGE : usingThumb ? image.thumb! : image.src;
  const imgWidth = usingThumb ? (image.thumbWidth ?? image.width) : image.width;
  const imgHeight = usingThumb ? (image.thumbHeight ?? image.height) : image.height;

  const priorityAttr = priority ? ({ fetchpriority: "high" } as Record<string, string>) : undefined;

  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      <img
        src={source}
        alt={alt ?? image.alt}
        width={imgWidth}
        height={imgHeight}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        {...priorityAttr}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true);
          setLoaded(true);
        }}
        ref={(node) => {
          if (node?.complete && node.naturalWidth > 0 && !loaded) setLoaded(true);
        }}
        style={{ objectPosition: failed ? "center" : image.focus }}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-base ease-editorial ${
          priority || loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
