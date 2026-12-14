import { useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  /** Load immediately (hero / above the fold). Default is lazy. */
  priority?: boolean;
  wrapperClassName?: string;
};

export function ImageWithSkeleton({
  className,
  wrapperClassName,
  src,
  alt,
  priority = false,
  ...props
}: Props) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink/5", wrapperClassName)}>
      {state === "loading" ? <div className="absolute inset-0 animate-pulse bg-ink/5" aria-hidden /> : null}
      {state === "error" ? (
        <div className="absolute inset-0 grid place-items-center text-ink-faint" aria-hidden>
          <ImageOff className="h-6 w-6" />
        </div>
      ) : null}
      <img
        {...props}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        ref={(node) => {
          if (node?.complete && node.naturalWidth > 0 && state === "loading") setState("loaded");
        }}
        onLoad={() => setState("loaded")}
        onError={() => setState("error")}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-300",
          state === "loaded" ? "opacity-100" : "opacity-0",
          className,
        )}
      />
    </div>
  );
}
