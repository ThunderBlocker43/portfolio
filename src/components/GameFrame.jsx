import { useEffect, useRef, useState } from "react";

class FullscreenManager {
    constructor({ onChange } = {}) {
        this.onChange = onChange ?? (() => {});
        this.container = null;
        this._boundChange = this._handleChange.bind(this);
    }

    init(container) {
        this.container = container;
        document.addEventListener("fullscreenchange", this._boundChange);
        document.addEventListener("webkitfullscreenchange", this._boundChange);
        // Initial sync
        this._handleChange();
    }

    async enter() {
        if (!this.container) return;
        try {
            if (this.container.requestFullscreen) {
                await this.container.requestFullscreen();
            } else if (this.container.webkitRequestFullscreen) {
                await this.container.webkitRequestFullscreen();
            }
        } catch {
            // no-op
        }
    }

    async exit() {
        try {
            if (document.exitFullscreen) {
                await document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                await document.webkitExitFullscreen();
            }
        } catch {
            // no-op
        }
    }

    async toggle() {
        const isFs = !!document.fullscreenElement || !!document.webkitFullscreenElement;
        if (isFs) return this.exit();
        return this.enter();
    }

    _handleChange() {
        const isFs = !!document.fullscreenElement || !!document.webkitFullscreenElement;
        this.onChange(isFs);
    }

    destroy() {
        document.removeEventListener("fullscreenchange", this._boundChange);
        document.removeEventListener("webkitfullscreenchange", this._boundChange);
        this.container = null;
    }
}

export default function GameFrame({ src, title, aspectRatio, className = "", thumbnail }) {
    const [started, setStarted] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [paused, setPaused] = useState(false);
    const [iframeKey, setIframeKey] = useState(0);
    const [iframeReady, setIframeReady] = useState(false);

    const containerRef = useRef(null);
    const iframeRef = useRef(null);
    const fsRef = useRef(null);

    useEffect(() => {
        fsRef.current = new FullscreenManager({
            onChange: (fs) => setIsFullscreen(fs)
        });
        fsRef.current.init(containerRef.current);

        return () => {
            fsRef.current?.destroy();
            fsRef.current = null;
        };
    }, []);

    const postToGame = (action) => {
        const frame = iframeRef.current;
        if (!frame || !frame.contentWindow) return;
        try {
            frame.contentWindow.postMessage({ type: `game:${action}` }, "*");
        } catch {
            // no-op
        }
    };

    const handleStart = () => {
        setStarted(true);
        setPaused(false);
        setIframeReady(false);
        // Do not post yet; wait for iframe onLoad.
    };

    const handlePause = () => {
        if (!started) return;
        setPaused(true);
        if (iframeReady) postToGame("pause");
    };

    const handleResume = () => {
        if (!started) return;
        setPaused(false);
        if (iframeReady) postToGame("resume");
    };

    const handleStop = () => {
        // Inform the game (if it listens), then reset iframe to actually stop.
        if (iframeReady) postToGame("stop");
        setPaused(false);
        setStarted(false);
        setIframeReady(false);
        // Bump key to unmount/remount iframe, guaranteeing a full reset.
        setIframeKey((k) => k + 1);
    };

    const toggleFullscreen = () => {
        fsRef.current?.toggle();
    };

    return (
        <div
            ref={containerRef}
            className={`relative rounded-xl overflow-hidden bg-black ${className}`}
            style={{ height: "100%", width: "auto", aspectRatio }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {!started && (
                <button
                    type="button"
                    onClick={handleStart}
                    className="group absolute inset-0 w-full h-full"
                    aria-label={`Start ${title}`}
                    title={`Start ${title}`}
                >
                    {thumbnail ? (
                        <img
                            src={thumbnail}
                            alt={`${title} thumbnail`}
                            className="absolute inset-0 w-full h-full object-cover"
                            loading="eager"
                            decoding="async"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.06),transparent_40%)] bg-gray-900" />
                    )}
                    <div className="relative z-10 flex items-center justify-center w-full h-full">
            <span className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/90 text-gray-900 font-semibold shadow-lg ring-1 ring-black/10 group-hover:scale-105 transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Start
            </span>
                    </div>
                </button>
            )}

            {started && (
                <iframe
                    key={iframeKey}
                    ref={iframeRef}
                    src={src}
                    className={`block w-full h-full border-none ${paused ? "pointer-events-none" : ""}`}
                    title={title}
                    loading="eager"
                    allow="autoplay; fullscreen; xr-spatial-tracking"
                    onLoad={() => {
                        setIframeReady(true);
                        // Ensure the game starts/respects current pause state once ready
                        postToGame(paused ? "pause" : "resume");
                    }}
                />
            )}

            {(hovered || isFullscreen) && started && (
                <div className="pointer-events-none absolute top-2 right-2 z-20 flex gap-2">
                    <button
                        type="button"
                        onClick={handleStop}
                        className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm shadow ring-1 ring-white/10 transition group"
                        aria-label="Stop"
                        title="Stop"
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            className="transition-colors group-hover:text-red-500"
                        >
                            <rect x="6" y="6" width="12" height="12" rx="1" />
                        </svg>
                    </button>
                    {!paused ? (
                        <button
                            type="button"
                            onClick={handlePause}
                            className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm shadow ring-1 ring-white/10 transition"
                            aria-label="Pause"
                            title="Pause"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <rect x="6" y="4" width="4" height="16" rx="1" />
                                <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResume}
                            className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm shadow ring-1 ring-white/10 transition"
                            aria-label="Resume"
                            title="Resume"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={toggleFullscreen}
                        className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm shadow ring-1 ring-white/10 transition"
                        aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                        title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                    >
                        {isFullscreen ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M9 3H5a2 2 0 0 0-2 2v4M21 9V5a2 2 0 0 0-2-2h-4M15 21h4a2 2 0 0 0 2-2v-4M3 15v4a2 2 0 0 0 2 2h4" />
                            </svg>
                        ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M15 3h6v6M9 21H3v-6M21 9l-7-7M3 15l7 7" />
                            </svg>
                        )}
                    </button>
                </div>
            )}

            {started && paused && (
                <button
                    type="button"
                    onClick={handleResume}
                    className="group absolute inset-0 w-full h-full"
                    aria-label="Resume"
                    title="Resume"
                >
                    <div className="absolute inset-0">
                        <div className="absolute inset-0 backdrop-blur-md" />
                        <div className="absolute inset-0 bg-black/30" />
                    </div>
                    <div className="relative z-10 flex items-center justify-center w-full h-full">
              <span className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/90 text-gray-900 font-semibold shadow-lg ring-1 ring-black/10 group-hover:scale-105 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Play
              </span>
                    </div>
                </button>
            )}
        </div>
    );
}