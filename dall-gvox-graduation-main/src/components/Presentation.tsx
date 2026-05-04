import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Download,
  X,
} from "lucide-react";
import { SLIDES } from "./slides";

interface PresentationProps {
  onDownloadPptx: () => void;
  isExporting: boolean;
}

const BASE_W = 1600;
const BASE_H = 900;

export function Presentation({ onDownloadPptx, isExporting }: PresentationProps) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = SLIDES.length;
  const Active = SLIDES[index].Component;

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  /* keyboard nav */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") next(); // RTL: left = next
      else if (e.key === "ArrowRight") prev();
      else if (e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "PageUp") prev();
      else if (e.key === "Home") setIndex(0);
      else if (e.key === "End") setIndex(total - 1);
      else if (e.key === "g" || e.key === "G") setShowGrid((s) => !s);
      else if (e.key === "Escape") {
        setShowGrid(false);
        if (document.fullscreenElement) document.exitFullscreen();
      } else if (e.key === "f" || e.key === "F") toggleFullscreen();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, total]);

  /* responsive scaling */
  useEffect(() => {
    const recalc = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const s = Math.min(width / BASE_W, height / BASE_H);
      setScale(s);
    };
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-aldall-green-deep flex flex-col">
      {/* Toolbar */}
      {!isFullscreen && (
        <header className="shrink-0 h-14 px-5 flex items-center justify-between bg-aldall-green-deep/95 backdrop-blur border-b border-aldall-cream/10 z-30">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-aldall-gold flex items-center justify-center font-black text-aldall-green-deep">
              د
            </div>
            <div>
              <p className="text-sm font-bold text-aldall-cream leading-none">عرض تطبيق الدال</p>
              <p className="text-[10px] text-aldall-cream/60 mt-0.5">مشروع تخرج · ١٤٤٧هـ</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGrid(true)}
              className="px-3 h-9 rounded-lg bg-aldall-cream/10 hover:bg-aldall-cream/20 text-aldall-cream text-sm flex items-center gap-2 transition-colors"
              title="عرض الشبكة (G)"
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="hidden sm:inline">كل الشرائح</span>
            </button>
            <button
              onClick={onDownloadPptx}
              disabled={isExporting}
              className="px-3 h-9 rounded-lg bg-aldall-gold hover:bg-aldall-gold/90 text-aldall-green-deep font-semibold text-sm flex items-center gap-2 transition-colors disabled:opacity-60"
              title="تحميل PowerPoint"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{isExporting ? "جارٍ التحميل..." : "تحميل PPTX"}</span>
            </button>
            <button
              onClick={toggleFullscreen}
              className="h-9 w-9 rounded-lg bg-aldall-cream/10 hover:bg-aldall-cream/20 text-aldall-cream flex items-center justify-center transition-colors"
              title="ملء الشاشة (F)"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </header>
      )}

      {/* Slide stage */}
      <main
        ref={containerRef}
        className="flex-1 relative flex items-center justify-center bg-aldall-green-deep overflow-hidden"
      >
        <div
          className="relative shadow-2xl rounded-2xl overflow-hidden bg-background"
          style={{
            width: BASE_W,
            height: BASE_H,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <AnimatePresence mode="wait">
            <div key={index} className="absolute inset-0">
              <Active />
              {/* slide number overlay */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
                <div className="px-3 py-1 rounded-full bg-aldall-green-deep/40 backdrop-blur text-aldall-cream/80 text-xs font-mono">
                  {index + 1} / {total}
                </div>
              </div>
            </div>
          </AnimatePresence>
        </div>

        {/* Nav buttons */}
        <button
          onClick={next}
          disabled={index === total - 1}
          className="absolute right-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-aldall-cream/10 hover:bg-aldall-gold text-aldall-cream hover:text-aldall-green-deep flex items-center justify-center backdrop-blur transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20"
          aria-label="التالي"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={prev}
          disabled={index === 0}
          className="absolute left-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-aldall-cream/10 hover:bg-aldall-gold text-aldall-cream hover:text-aldall-green-deep flex items-center justify-center backdrop-blur transition-all disabled:opacity-30 disabled:cursor-not-allowed z-20"
          aria-label="السابق"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Fullscreen exit hint */}
        {isFullscreen && (
          <button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-aldall-cream/10 hover:bg-aldall-cream/20 text-aldall-cream flex items-center justify-center backdrop-blur z-30"
            title="خروج (Esc)"
          >
            <Minimize2 className="h-4 w-4" />
          </button>
        )}

        {/* Progress bar */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-aldall-cream/10 z-20">
          <div
            className="h-full bg-aldall-gold transition-all duration-500"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
      </main>

      {/* Grid overlay */}
      {showGrid && (
        <div className="fixed inset-0 z-50 bg-aldall-green-deep/95 backdrop-blur overflow-y-auto">
          <div className="sticky top-0 px-6 py-4 flex items-center justify-between bg-aldall-green-deep/80 backdrop-blur border-b border-aldall-cream/10 z-10">
            <h2 className="text-aldall-cream font-bold text-lg">كل الشرائح ({total})</h2>
            <button
              onClick={() => setShowGrid(false)}
              className="h-9 w-9 rounded-lg bg-aldall-cream/10 hover:bg-aldall-cream/20 text-aldall-cream flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 p-6">
            {SLIDES.map((s, i) => {
              const ThumbComp = s.Component;
              return (
                <button
                  key={s.key}
                  onClick={() => {
                    setIndex(i);
                    setShowGrid(false);
                  }}
                  className={`group relative rounded-xl overflow-hidden ring-2 transition-all ${
                    i === index ? "ring-aldall-gold" : "ring-aldall-cream/10 hover:ring-aldall-gold/60"
                  }`}
                >
                  <div className="aspect-video bg-background relative overflow-hidden">
                    <div
                      style={{
                        width: BASE_W,
                        height: BASE_H,
                        transform: "scale(0.2)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ThumbComp />
                    </div>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-aldall-green-deep to-transparent">
                    <div className="flex items-center justify-between">
                      <span className="text-aldall-cream text-sm font-bold">{s.title}</span>
                      <span className="text-aldall-gold text-xs font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="px-6 py-4 text-center text-aldall-cream/50 text-xs">
            استخدمي الأسهم للتنقل · F لملء الشاشة · G للشبكة · Esc للخروج
          </div>
        </div>
      )}
    </div>
  );
}
