"use client";

import { useCallback, useEffect, useState } from "react";
import { RotateCcw, Square, Volume2 } from "lucide-react";

interface VoicePlayerBarProps {
  badgeLabel: string;
  script: string;
  speakerNote?: string;
}

export function VoicePlayerBar({ badgeLabel, script, speakerNote }: VoicePlayerBarProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [speechSupported] = useState(
    () => typeof window !== "undefined" && "speechSynthesis" in window
  );

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const startSpeech = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = "id-ID";
    utterance.rate = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith("id"));
    if (idVoice) utterance.voice = idVoice;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setHasPlayed(true);
    };
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [script]);

  useEffect(() => {
    startSpeech();
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [startSpeech]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-bold text-[#7C3AED]">
          <Volume2 className="size-3.5" aria-hidden="true" />
          {badgeLabel}
        </span>

        {speechSupported && (
          <button
            type="button"
            onClick={isSpeaking ? stopSpeech : startSpeech}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {isSpeaking ? (
              <>
                <Square className="size-3 fill-current" aria-hidden="true" />
                Hentikan
              </>
            ) : (
              <>
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {hasPlayed ? "Putar Ulang" : "Putar Suara"}
              </>
            )}
          </button>
        )}
      </div>

      {/* Equalizer indicator */}
      <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
        <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
          <span
            className={`w-1 rounded-full bg-secondary ${isSpeaking ? "h-3.5 animate-pulse" : "h-1.5"}`}
          />
          <span
            className={`w-1 rounded-full bg-primary ${isSpeaking ? "h-2.5 animate-pulse" : "h-2"}`}
          />
          <span
            className={`w-1 rounded-full bg-secondary ${isSpeaking ? "h-3.5 animate-pulse" : "h-1"}`}
          />
        </span>
        <span>
          {isSpeaking ? "Sedang memutar penjelasan suara…" : (speakerNote ?? "Siap diputar ulang")}
        </span>
      </div>

      <blockquote className="rounded-xl border border-slate-200/80 bg-slate-50/85 p-3 text-xs leading-relaxed text-slate-700">
        “{script}”
      </blockquote>
    </div>
  );
}
