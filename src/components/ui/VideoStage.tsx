import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';

interface VideoStageProps {
  title: string;
  posterUrl: string;
  posterAlt: string;
  videoSrc?: string;
  videoDurationLabel?: string;
  externalDemoUrl?: string;
  externalDemoLabel?: string;
}

export function VideoStage({
  title,
  posterUrl,
  posterAlt,
  videoSrc,
  videoDurationLabel,
  externalDemoUrl,
  externalDemoLabel = 'Open Demonstration Folder',
}: VideoStageProps) {
  const [isActivated, setIsActivated] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasInteractiveDemo = Boolean(videoSrc || externalDemoUrl);

  useEffect(() => {
    if (isActivated && videoSrc && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Native controls remain available if playback requires another gesture.
      });
    }
  }, [isActivated, videoSrc]);

  return (
    <div className="group relative border border-charcoal/15 bg-sand">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
        {isActivated && videoSrc ? (
          <>
            <video
              ref={videoRef}
              className="h-full w-full bg-charcoal object-contain"
              controls
              playsInline
              preload="auto"
              poster={posterUrl}
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support embedded video playback.
            </video>
            <button
              type="button"
              onClick={() => setIsActivated(false)}
              aria-label={`Close video preview for ${title}`}
              className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-ivory/25 bg-charcoal/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ivory transition-colors hover:border-burnt hover:bg-burnt"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>Poster</span>
            </button>
          </>
        ) : (
          <img
            src={posterUrl}
            alt={posterAlt}
            loading="lazy"
            decoding="async"
            width={960}
            height={600}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        )}

        {/* Click-to-play preview trigger (never autoplays) */}
        {hasInteractiveDemo && !isActivated && (
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/55 via-charcoal/10 to-transparent p-3 sm:p-6">
            <button
              type="button"
              onClick={() => setIsActivated(true)}
              aria-label={`Play demonstration preview for ${title}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-ivory px-3.5 py-2 font-sans text-xs font-medium text-charcoal shadow-sm transition-colors hover:bg-burnt hover:text-ivory sm:gap-3 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-burnt text-ivory">
                <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
              </span>
              <span>
                Watch Demo Preview
                {videoDurationLabel ? ` · ${videoDurationLabel}` : ''}
              </span>
            </button>

            <span className="hidden font-mono text-[11px] uppercase tracking-[0.06em] text-ivory/90 sm:inline">
              Click to Play
            </span>
          </div>
        )}

        {/* External Drive fallback panel when no local MP4 is attached */}
        {isActivated && !videoSrc && externalDemoUrl && (
          <div
            role="region"
            aria-label={`${title} demonstration preview`}
            className="absolute inset-0 flex flex-col justify-between bg-charcoal/95 p-6 text-ivory sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ivory/15 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-burnt">
                  DEMONSTRATION PREVIEW · EXTERNAL REEL
                </p>
                <h4 className="mt-1 font-serif text-2xl sm:text-3xl">{title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setIsActivated(false)}
                aria-label={`Close demonstration preview for ${title}`}
                className="inline-flex h-8 w-8 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-burnt hover:text-burnt"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="my-auto max-w-md space-y-3 py-4">
              <p className="text-sm leading-relaxed text-ivory/85">
                Video demonstrations for this project are hosted in the shared Google Drive
                demonstration folder.
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-warm-grey">
                On-demand playback · Zero background streaming
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/15 pt-4">
              <a
                href={externalDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-burnt px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ivory transition-colors hover:bg-burnt-deep"
              >
                <span>{externalDemoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setIsActivated(false)}
                className="font-mono text-xs uppercase tracking-[0.08em] text-ivory/75 underline underline-offset-4 hover:text-ivory"
              >
                Return to Poster
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Caption strip below frame */}
      <div className="flex items-center justify-between border-t border-charcoal/10 bg-sand px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.05em] text-taupe-ink">
        <span>
          {hasInteractiveDemo
            ? 'Click-to-Play Video · No Autoplay'
            : 'Architecture Schematic'}
        </span>
        {externalDemoUrl ? (
          <a
            href={externalDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-sans text-xs font-medium normal-case tracking-normal text-burnt-deep underline decoration-burnt/50 underline-offset-4 hover:text-charcoal"
          >
            <span>Drive Demo</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        ) : (
          <span>{videoSrc ? 'On-Demand Video' : 'Static Overview'}</span>
        )}
      </div>
    </div>
  );
}
