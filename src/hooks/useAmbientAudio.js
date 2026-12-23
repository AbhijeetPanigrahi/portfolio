import { useState, useEffect, useRef, useCallback } from 'react';

const TRACKS = {
  light: '/assets/morning_audio.mp3',
  dark: '/assets/night_audio.mp3',
};

const TARGET_VOLUME = 0.35;

/**
 * Manages theme-synced ambient audio playback while respecting
 * browser autoplay restrictions and preventing overlapping track playback.
 */
export function useAmbientAudio(theme) {
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const audioRefs = useRef({
    light: null,
    dark: null,
  });
  const fadeFrameRef = useRef(null);
  const isSoundOnRef = useRef(isSoundOn);

  useEffect(() => {
    isSoundOnRef.current = isSoundOn;
  }, [isSoundOn]);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio, toVolume, durationMs = 450, onComplete) => {
      cancelFade();
      const fromVolume = audio.volume;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = progress * (2 - progress); // easeOutQuad
        audio.volume = Math.max(0, Math.min(1, fromVolume + (toVolume - fromVolume) * eased));

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onComplete?.();
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  // Initialize looped audio elements once
  useEffect(() => {
    const lightAudio = new Audio(TRACKS.light);
    lightAudio.loop = true;
    lightAudio.preload = 'metadata';
    lightAudio.volume = 0;

    const darkAudio = new Audio(TRACKS.dark);
    darkAudio.loop = true;
    darkAudio.preload = 'metadata';
    darkAudio.volume = 0;

    audioRefs.current = { light: lightAudio, dark: darkAudio };

    return () => {
      cancelFade();
      lightAudio.pause();
      darkAudio.pause();
    };
  }, [cancelFade]);

  // Synchronize active track whenever theme or sound state changes
  useEffect(() => {
    const active = audioRefs.current[theme];
    const inactive = audioRefs.current[theme === 'light' ? 'dark' : 'light'];
    if (!active || !inactive) return;

    // Pause inactive track cleanly
    if (!inactive.paused) {
      inactive.pause();
      inactive.volume = 0;
    }

    if (!isSoundOn) {
      if (!active.paused) {
        fadeVolume(active, 0, 250, () => {
          if (!isSoundOnRef.current) {
            active.pause();
          }
        });
      }
      return;
    }

    let cancelled = false;
    active.volume = 0;
    const playPromise = active.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (cancelled) return;
          setAutoplayBlocked(false);
          fadeVolume(active, TARGET_VOLUME, 500);
        })
        .catch(() => {
          if (cancelled) return;
          setAutoplayBlocked(true);
          setIsSoundOn(false);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [theme, isSoundOn, fadeVolume]);

  const toggleSound = useCallback(() => {
    setAutoplayBlocked(false);
    setIsSoundOn((prev) => !prev);
  }, []);

  return { isSoundOn, toggleSound, autoplayBlocked };
}
