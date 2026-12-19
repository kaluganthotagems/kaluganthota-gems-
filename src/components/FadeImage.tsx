import { useState, useEffect, useRef } from "react";
import { cn } from "../lib/utils";

export function FadeImage({ className, src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || "Image unavailable"}
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100 text-xs text-ink-light px-4 text-center",
          className
        )}
      >
        <span>{alt || "Image unavailable"}</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={cn(
        "transition-all duration-500 ease-out",
        isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm",
        className
      )}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
