import { ImageIcon } from "lucide-react";

interface ImageSlotProps {
  label: string;
  hint?: string;
  src?: string;
  alt?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  rounded?: boolean;
  tone?: "light" | "dark";
}

const aspectClass = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

/**
 * Placeholder slot for screenshots from the live app.
 * Pass `src` to display an actual image, otherwise a labeled placeholder is shown.
 */
export function ImageSlot({
  label,
  hint,
  src,
  alt,
  aspect = "video",
  rounded = true,
  tone = "light",
}: ImageSlotProps) {
  if (src) {
    return (
      <div
        className={`relative w-full ${aspectClass[aspect]} ${
          rounded ? "rounded-2xl" : ""
        } overflow-hidden shadow-soft ring-1 ring-aldall-green/10 bg-aldall-cream flex items-center justify-center`}
      >
        <img src={src} alt={alt ?? label} className="h-full w-full object-contain" />
      </div>
    );
  }

  const isDark = tone === "dark";
  return (
    <div
      className={`relative w-full ${aspectClass[aspect]} ${
        rounded ? "rounded-2xl" : ""
      } overflow-hidden border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all hover:scale-[1.01] ${
        isDark
          ? "border-aldall-cream/30 bg-aldall-green-deep/40 text-aldall-cream/70"
          : "border-aldall-green/30 bg-aldall-cream/60 text-aldall-green/70"
      }`}
    >
      <ImageIcon className="h-10 w-10 opacity-60" strokeWidth={1.5} />
      <div className="text-center px-4">
        <p className="font-bold text-sm">{label}</p>
        {hint && <p className="text-xs mt-1 opacity-75">{hint}</p>}
        <p className="text-[10px] mt-2 font-mono opacity-50">
          [ ضعي لقطة الشاشة هنا ]
        </p>
      </div>
    </div>
  );
}
