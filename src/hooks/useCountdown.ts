import { useState, useEffect, useCallback, useRef } from 'react';
import BackgroundTimer from 'react-native-background-timer';

interface UseCountdownOptions {
  initialSeconds: number;
  onTick?: (remainingSeconds: number) => void;
  onComplete?: () => void;
  enabled?: boolean;
  autoStart?: boolean;
}

interface UseCountdownReturn {
  remainingSeconds: number;
  progress: number;
  isRunning: boolean;
  isCompleted: boolean;
  start: () => void;
  pause: () => void;
  reset: (seconds?: number) => void;
  restart: (seconds?: number) => void;
}

export const useCountdown = ({
  initialSeconds,
  onTick,
  onComplete,
  enabled = true,
  autoStart = true,
}: UseCountdownOptions): UseCountdownReturn => {
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const timerIdRef = useRef<number | null>(null);
  const initialSecondsRef = useRef(initialSeconds);
  const onTickRef = useRef(onTick);
  const onCompleteRef = useRef(onComplete);
  const autoStartRef = useRef(autoStart);

  useEffect(() => {
    onTickRef.current = onTick;
    onCompleteRef.current = onComplete;
    initialSecondsRef.current = initialSeconds;
    autoStartRef.current = autoStart;
  }, [onTick, onComplete, initialSeconds, autoStart]);

  const clearTimer = useCallback(() => {
    if (timerIdRef.current !== null) {
      BackgroundTimer.clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, [clearTimer]);

  const start = useCallback(() => {
    if (isRunning || isCompleted || !enabled) return;

    setIsRunning(true);

    timerIdRef.current = BackgroundTimer.setInterval(() => {
      setRemainingSeconds(prev => {
        const newTime = prev - 1;

        onTickRef.current?.(newTime);

        if (newTime <= 0) {
          clearTimer();
          setIsRunning(false);
          setIsCompleted(true);
          onCompleteRef.current?.();
          return 0;
        }

        return newTime;
      });
    }, 1000);
  }, [isRunning, isCompleted, enabled, clearTimer]);

  const reset = useCallback(
    (seconds?: number) => {
      clearTimer();
      setIsRunning(false);
      setIsCompleted(false);
      const resetSeconds = seconds ?? initialSecondsRef.current;
      setRemainingSeconds(resetSeconds);
    },
    [clearTimer]
  );

  const restart = useCallback(
    (seconds?: number) => {
      const restartSeconds = seconds ?? initialSecondsRef.current;
      clearTimer();
      setIsCompleted(false);
      setIsRunning(true);
      setRemainingSeconds(restartSeconds);

      timerIdRef.current = BackgroundTimer.setInterval(() => {
        setRemainingSeconds(prev => {
          const newTime = prev - 1;

          onTickRef.current?.(newTime);

          if (newTime <= 0) {
            clearTimer();
            setIsRunning(false);
            setIsCompleted(true);
            onCompleteRef.current?.();
            return 0;
          }

          return newTime;
        });
      }, 1000);
    },
    [clearTimer]
  );

  useEffect(() => {
    if (autoStartRef.current && enabled && !isCompleted && !isRunning) {
      start();
    }

    return () => {
      clearTimer();
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const progress = remainingSeconds / initialSecondsRef.current;

  return {
    remainingSeconds,
    progress,
    isRunning,
    isCompleted,
    start,
    pause,
    reset,
    restart,
  };
};

export default useCountdown;
